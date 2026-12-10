import Link from 'next/link';
import { NAV } from '@/lib/content';
import { guideGroups, guidePath } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/seo';

export const metadata = guideMetadata('/site-map', 'Карта сайта | Новая Ливадия', 'Разделы сайта и статьи гида покупателя «Новой Ливадии».');

export default function SiteMapPage() {
    return (
        <main id="main" className="container sitemap-page">
            <nav className="page-crumbs" aria-label="Путь к странице">
                <Link href="/">Главная</Link><span aria-current="page">Карта сайта</span>
            </nav>
            <h1>Карта сайта</h1>
            <div className="sitemap-grid">
                <section>
                    <h2>Разделы</h2>
                    <ul className="resource-links">{NAV.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
                </section>
                {guideGroups.map((group) => (
                    <section key={group.id}>
                        <h2>{group.title}</h2>
                        <ul className="resource-links">{group.articles.map((article) => <li key={article.slug}><Link href={guidePath(article.slug)}>{article.title}</Link></li>)}</ul>
                    </section>
                ))}
            </div>
        </main>
    );
}
