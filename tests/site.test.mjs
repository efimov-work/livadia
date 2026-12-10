import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const out = resolve(import.meta.dirname, '..', 'out');
const read = (file) => readFileSync(resolve(out, file), 'utf8');
const html = existsSync(resolve(out, 'index.html')) ? read('index.html') : '';
const sections = ['apartments', 'about', 'infrastructure', 'location', 'purchase', 'contacts', 'guide', 'site-map'];

test('home links to all exported sections with page-specific canonical URLs', () => {
    assert.ok(html.length > 10000, 'Run npm run export before tests');
    assert.match(html, /<h1[^>]*>[\s\S]*Новая Ливадия[\s\S]*<\/h1>/);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /canonical/);
    for (const route of sections) {
        assert.match(html, new RegExp(`href="[^"]*/${route}/"`), `Missing link to ${route}`);
        const page = read(`${route}/index.html`);
        assert.equal([...page.matchAll(/<h1[\s>]/g)].length, 1, `Wrong title count on ${route}`);
        assert.match(page, new RegExp(`<link rel="canonical" href="[^"]*/${route}/"`));
    }
    assert.ok(existsSync(resolve(out, 'robots.txt')));
    assert.ok(existsSync(resolve(out, 'manifest.webmanifest')));
});

test('HTML and XML sitemaps link to the same thirty articles', () => {
    const map = read('site-map/index.html');
    const xml = read('sitemap.xml');
    const slugs = [...new Set([...map.matchAll(/href="[^"]*\/guide\/([a-z\d-]+)\/"/g)].map((match) => match[1]))];
    assert.equal(slugs.length, 30);
    for (const slug of slugs) {
        assert.match(xml, new RegExp(`<loc>[^<]*/guide/${slug}/</loc>`));
        const article = read(`guide/${slug}/index.html`);
        assert.match(article, /aria-label="Содержание статьи"/);
        assert.match(article, /"@type":"Article"/);
        assert.match(article, /Источники/);
    }
});

test('all referenced site images exist in the export', () => {
    const documents = [html, ...sections.map((route) => read(`${route}/index.html`))];
    const images = [...new Set(documents.flatMap((doc) => [...doc.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+\.(?:webp|jpg|png|svg))"/g)].map((match) => match[1])))];
    assert.ok(images.length >= 16);
    for (const image of images) {
        const local = image.slice(image.indexOf('/assets/') + 1);
        assert.ok(existsSync(resolve(out, local)), `Missing ${image}`);
    }
});

test('contacts and portfolio measurements remain available', () => {
    assert.doesNotMatch(html, /—/);
    assert.match(html, /8 800 533 87 52/);
    assert.match(read('apartments/index.html'), /24,79 до 25,06/);
    assert.match(read('apartments/index.html'), /90,29 до 147,29/);
    assert.match(read('purchase/index.html'), /50468/);
    assert.match(read('purchase/index.html'), /60791/);
    assert.match(read('contacts/index.html'), /mailto:info@newlivadia.ru/);
});
