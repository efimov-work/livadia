import Link from 'next/link';
import { asset } from '@/lib/asset';
import { CONTACTS } from '@/lib/content';
import { guideBySlug, guidePath } from '@/lib/guide';
import { buildJsonLd } from '@/lib/seo';

const sections = [
    { id: 'apartments', href: '/apartments', title: 'Квартиры и планировки', text: 'Четыре примера планировок из презентации, от студии до трёхкомнатной квартиры.', image: 'two-bedroom.webp' },
    { id: 'architecture', href: '/about', title: 'Архитектура и галерея', text: 'Фасады, панорамные окна, террасы и виды из комплекса.', image: 'complex-day.webp' },
    { id: 'infrastructure', href: '/infrastructure', title: 'Территория и сервис', text: 'Парк, инфинити-бассейн, детские пространства и подземный паркинг по проекту.', image: 'park.webp' },
    { id: 'location', href: '/location', title: 'Расположение', text: 'Адрес, маршруты в Ялту, к Ливадийскому дворцу и морю.', image: 'sea-view.webp' }
] as const;

const featured = ['kupit-kvartiru', 'ceny', 'sroki-stroitelstva'];

export default function Page() {
    return (
        <main id="main">
            <section className="hero home-hero" aria-labelledby="hero-title">
                <div className="hero-media">
                    <img src={asset('/assets/images/hero.webp')} alt="Визуализация жилых корпусов «Новой Ливадии» на закате" width="1923" height="1083" fetchPriority="high" data-parallax="0.08" />
                </div>
                <div className="hero-veil" />
                <div className="brand-geometry" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                <div className="container hero-inner">
                    <div className="hero-heading">
                        <p className="hero-kicker" data-hero>Жилой комплекс в Ялте</p>
                        <h1 id="hero-title"><span data-hero>Новая Ливадия</span></h1>
                        <p className="hero-lead" data-hero>Квартиры в Виноградном, рядом с Ливадийским дворцом.</p>
                        <div className="hero-actions" data-hero>
                            <Link className="button button-olive" href="/apartments">Смотреть планировки <span aria-hidden="true">↗</span></Link>
                            <Link className="hero-more" href="/contacts#viewing">Записаться на просмотр</Link>
                        </div>
                    </div>
                    <div className="hero-bottom" data-hero>
                        <p>пгт Виноградное, Объездная дорога, 6</p>
                        <a className="scroll-cue" href="#about" aria-label="Перейти к разделам сайта"><span /></a>
                        <p>Визуализация проекта</p>
                    </div>
                </div>
            </section>

            <section className="container home-sections flow-section" id="about" aria-labelledby="about-title">
                <div className="section-heading" data-reveal>
                    <h2 id="about-title">О комплексе</h2>
                    <p>Сравните планировки, проверьте расположение и уточните условия покупки по нужному корпусу.</p>
                </div>
                <div className="route-grid">
                    {sections.map((section) => (
                        <Link key={section.id} id={section.id} href={section.href} className="route-card" data-reveal>
                            <img src={asset(`/assets/images/${section.image}`)} alt="" loading="lazy" decoding="async" />
                            <div className="route-card-copy">
                                <h3>{section.title}</h3>
                                <p>{section.text}</p>
                                <span aria-hidden="true">↗</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="flow-feature" aria-labelledby="purchase-title">
                <div className="container flow-feature-grid">
                    <div data-reveal>
                        <h2 id="purchase-title">Покупка и документы</h2>
                        <p>Проверьте сроки выбранного корпуса, способы оплаты и документы застройщика.</p>
                        <Link className="button button-olive" href="/purchase">Как купить квартиру <span aria-hidden="true">↗</span></Link>
                    </div>
                    <img src={asset('/assets/images/terrace.webp')} alt="Визуализация террасы с видом на море" width="1920" height="1080" loading="lazy" decoding="async" />
                </div>
            </section>

            <section className="container flow-section home-guide" aria-labelledby="guide-title">
                <div className="section-heading" data-reveal>
                    <h2 id="guide-title">Гид покупателя</h2>
                    <Link className="text-link" href="/guide">Все статьи <span aria-hidden="true">↗</span></Link>
                </div>
                <ul className="article-links">
                    {featured.map((slug) => {
                        const article = guideBySlug.get(slug)!;
                        return <li key={slug}><Link href={guidePath(slug)}><strong>{article.title}</strong><span>{article.description}</span></Link></li>;
                    })}
                </ul>
            </section>

            <section className="home-contact" id="contact" aria-labelledby="contact-title">
                <div className="container section-heading">
                    <div><h2 id="contact-title">Офис продаж</h2><address>{CONTACTS.address}</address></div>
                    <Link className="button button-blue" href="/contacts#viewing">Записаться на просмотр <span aria-hidden="true">↗</span></Link>
                </div>
            </section>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }} />
        </main>
    );
}
