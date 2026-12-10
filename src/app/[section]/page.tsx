import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ApartmentShowcase from '@/components/ApartmentShowcase';
import Infrastructure from '@/components/Infrastructure';
import PhotoGallery from '@/components/PhotoGallery';
import { asset } from '@/lib/asset';
import { CONTACTS } from '@/lib/content';
import { guideBySlug, guidePath } from '@/lib/guide';
import { sources } from '@/lib/guide/model';
import { guideMetadata } from '@/lib/guide/seo';
import { sections, type SectionSlug } from '@/lib/sections';
import { absolute, SITE_NAME } from '@/lib/seo';

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(sections).map((section) => ({ section }));
}

async function getSection(params: Props['params']) {
    const { section } = await params;
    if (!Object.hasOwn(sections, section)) notFound();
    return section as SectionSlug;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const slug = await getSection(params);
    const section = sections[slug];
    const title = `${section.title} | ${SITE_NAME}`;
    const url = absolute(`/assets/images/${section.image}`);
    const metadata = guideMetadata(`/${slug}`, title, section.description);
    const images = [{ url, alt: section.alt }];
    return {
        ...metadata,
        openGraph: { ...metadata.openGraph, type: 'website', images },
        twitter: { ...metadata.twitter, card: 'summary_large_image', images }
    };
}

function GuideLinks({ slugs }: { slugs: string[] }) {
    return (
        <section className="container flow-section related-guides">
            <h2>Гид покупателя</h2>
            <ul className="article-links">
                {slugs.map((slug) => {
                    const article = guideBySlug.get(slug)!;
                    return <li key={slug}><Link href={guidePath(slug)}><strong>{article.title}</strong><span>{article.description}</span></Link></li>;
                })}
            </ul>
        </section>
    );
}

function ApartmentsPage() {
    return (
        <>
            <ApartmentShowcase />
            <GuideLinks slugs={['ceny', 'terrasa', 'white-box', 'vid-na-more']} />
        </>
    );
}

function AboutPage() {
    return (
        <>
            <section className="container flow-section detail-copy" id="architecture">
                <h2>Архитектура</h2>
                <div>
                    <p>Панорамное остекление, террасы и лоджии задают внешний вид корпусов. Ориентация окон и вид зависят от корпуса, этажа и расположения квартиры.</p>
                    <p>Концепцию разработали под руководством архитектора Филиппа Никандрова. В портфолио девелопера опубликованы сведения о проекте и команде.</p>
                    <a className="text-link" href={sources.developer.url}>Карточка проекта у девелопера <span aria-hidden="true">↗</span></a>
                </div>
            </section>
            <section className="container flow-section gallery-section" aria-labelledby="gallery-title">
                <h2 id="gallery-title">Визуализации комплекса</h2>
                <PhotoGallery photos={[
                    { path: '/assets/images/complex-day.webp', title: 'Корпуса днём' },
                    { path: '/assets/images/complex-sunset.webp', title: 'Корпуса на закате' },
                    { path: '/assets/images/architecture.webp', title: 'Фасады и остекление' },
                    { path: '/assets/images/entrance.webp', title: 'Входная группа' },
                    { path: '/assets/images/lobby.webp', title: 'Лобби' },
                    { path: '/assets/images/terrace.webp', title: 'Терраса' }
                ]} />
            </section>
            <GuideLinks slugs={['arhitektura', 'vid-na-more', 'sroki-stroitelstva']} />
        </>
    );
}

function InfrastructurePage() {
    return (
        <>
            <Infrastructure />
            <section className="container flow-section detail-copy">
                <h2>Пляжи и трансфер</h2>
                <div>
                    <p>В материалах проекта предусмотрены пляжная инфраструктура и трансфер. Узнайте у отдела продаж, какие площадки доступны, откуда отправляется транспорт и как меняется график по сезонам.</p>
                    <Link className="text-link" href="/guide/plyazhi">Пляжи и маршрут к воде <span aria-hidden="true">↗</span></Link>
                </div>
            </section>
            <GuideLinks slugs={['landshaftnyy-park', 'parking', 'servis', 's-detmi']} />
        </>
    );
}

function LocationPage() {
    return (
        <>
            <section className="container flow-section detail-copy">
                <h2>Как добраться</h2>
                <div>
                    <address>{CONTACTS.address}</address>
                    <p>Для поездки на показ введите в навигатор адрес офиса продаж. Если планируете ходить к морю пешком, проверьте маршрут с учётом спуска и обратного подъёма.</p>
                    <a className="button button-blue" href={CONTACTS.mapHref}>Открыть Яндекс Карты <span aria-hidden="true">↗</span></a>
                </div>
            </section>
            <figure className="container location-figure">
                <img src={asset('/assets/images/presentation-map.webp')} alt="Карта комплекса, Ливадийского дворца, центра Ялты и берега из презентации" width="2200" height="1238" loading="lazy" />
                <figcaption>Карта окружения из презентации проекта</figcaption>
            </figure>
            <GuideLinks slugs={['adres', 'transport', 'do-morya', 'livadiyskiy-dvorec']} />
        </>
    );
}

function PurchasePage() {
    return (
        <>
            <section className="container flow-section detail-copy">
                <h2>Как купить квартиру</h2>
                <div>
                    <ol>
                        <li>Выберите корпус, этаж и номер квартиры в каталоге застройщика.</li>
                        <li>Получите расчёт для подходящего способа оплаты. Сравните полную оплату, рассрочку и ипотеку по итоговой сумме.</li>
                        <li>Откройте документы по нужному корпусу. Сверьте срок передачи, площадь и отделку с предложением.</li>
                    </ol>
                    <div className="detail-actions">
                        <button className="button button-blue" type="button" data-request="Цены и условия покупки">Запросить условия <span aria-hidden="true">↗</span></button>
                        <a className="text-link" href={sources.purchase.url}>Способы покупки у застройщика <span aria-hidden="true">↗</span></a>
                    </div>
                </div>
            </section>
            <section className="container flow-section detail-copy">
                <h2>Документы и сроки</h2>
                <div>
                    <p>Сроки строительства и передачи различаются по объектам. Проверьте дату последнего обновления в карточке нужного дома.</p>
                    <ul className="resource-links">
                        {[sources.documents, sources.firstStage, sources.secondStage, sources.progress].map((source) => (
                            <li key={source.url}><a href={source.url}>{source.name} <span aria-hidden="true">↗</span></a></li>
                        ))}
                    </ul>
                </div>
            </section>
            <GuideLinks slugs={['kupit-kvartiru', 'ceny', 'sroki-stroitelstva', 'ddu-eskrou']} />
        </>
    );
}

function ContactsPage() {
    return (
        <section className="container flow-section detail-copy" id="viewing">
            <h2>Офис продаж в Ялте</h2>
            <div>
                <address>{CONTACTS.address}</address>
                <p className="contact-channels">
                    <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
                    <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
                </p>
                <p>Для записи уточните удобный день и интересующий формат квартиры. Запрос через сайт откроется в вашем почтовом приложении.</p>
                <div className="detail-actions">
                    <button className="button button-blue" type="button" data-request="Запись на просмотр">Запросить просмотр <span aria-hidden="true">↗</span></button>
                    <a className="text-link" href={CONTACTS.mapHref}>Построить маршрут <span aria-hidden="true">↗</span></a>
                </div>
                <a className="text-link" href="https://newlivadia.ru/contact">Контакты на сайте застройщика <span aria-hidden="true">↗</span></a>
            </div>
        </section>
    );
}

const content = {
    apartments: ApartmentsPage, about: AboutPage, infrastructure: InfrastructurePage,
    location: LocationPage, purchase: PurchasePage, contacts: ContactsPage
};

export default async function SectionPage({ params }: Props) {
    const slug = await getSection(params);
    const section = sections[slug];
    const Content = content[slug];

    return (
        <main id="main" className="interior-page">
            <section className="page-hero" aria-labelledby="page-title">
                <div className="container page-hero-grid">
                    <div>
                        <nav className="page-crumbs" aria-label="Путь к странице">
                            <Link href="/">Главная</Link><span aria-current="page">{section.title}</span>
                        </nav>
                        <h1 id="page-title">{section.title}</h1>
                        <p>{section.description}</p>
                    </div>
                    <img src={asset(`/assets/images/${section.image}`)} alt={section.alt} fetchPriority="high" />
                </div>
            </section>
            <Content />
        </main>
    );
}
