export const CONTACTS = {
    phone: '8 800 533 87 52',
    phoneHref: 'tel:+78005338752',
    email: 'info@newlivadia.ru',
    address: 'Республика Крым, г. Ялта, пгт. Виноградное, ул. Объездная дорога, 6',
    mapHref: 'https://yandex.ru/maps/?text=Ялта%2C%20Виноградное%2C%20Объездная%20дорога%2C%206',
    official: 'https://newlivadia.ru/',
    policy: 'https://newlivadia.ru/static/docs/%D0%9F%D0%BE%D0%BB%D0%B8%D1%82%D0%B8%D0%BA%D0%B0%20%D0%BA%D0%BE%D0%BD%D1%84%D0%B8%D0%B4%D0%B5%D0%BD%D1%86%D0%B8%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D1%81%D1%82%D0%B8%20%D0%B2%20%D0%BE%D1%82%D0%BD%D0%BE%D1%88%D0%B5%D0%BD%D0%B8%D0%B8%20%D0%BE%D0%B1%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%BA%D0%B8%20%D0%9F%D0%94.pdf'
};

export const NAV = [
    { href: '/', label: 'Главная' },
    { href: '/apartments', label: 'Квартиры' },
    { href: '/about', label: 'О комплексе' },
    { href: '/infrastructure', label: 'Инфраструктура' },
    { href: '/location', label: 'Расположение' },
    { href: '/purchase', label: 'Покупка' },
    { href: '/guide', label: 'Гид покупателя' },
    { href: '/contacts', label: 'Контакты' }
] as const;

export const INFRASTRUCTURE = [
    {
        title: 'Ландшафтный парк',
        text: 'Терапевтический сад, места для пикников, беседки и гамаки. Смотровые площадки открывают виды на Ялту.',
        image: '/assets/images/park.webp',
        alt: 'Ландшафтный парк среди зелени на территории комплекса'
    },
    {
        title: 'Бассейн и спа',
        text: 'Инфинити-бассейн, спа-центр, терренкуры, площадки для йоги с видом на море и теннисный корт.',
        image: '/assets/images/pool.webp',
        alt: 'Инфинити-бассейн с видом на море и горы'
    },
    {
        title: 'Детские пространства',
        text: 'Игровой и верёвочный парки на свежем воздухе, крытые игровые комнаты для занятий в любую погоду.',
        image: '/assets/images/park-walk.webp',
        alt: 'Прогулочные дорожки и детские пространства в парке'
    },
    {
        title: 'Панорамный ресторан',
        text: 'В концепции заявлен ресторан с винотекой и террасой.',
        image: '/assets/images/restaurant.webp',
        alt: 'Терраса панорамного ресторана на закате'
    },
    {
        title: 'Лобби и сервис',
        text: 'Управляющая компания перечисляет консьерж-сервис и услуги для резидентов. Актуальные условия уточняйте у отдела продаж.',
        image: '/assets/images/lobby.webp',
        alt: 'Лобби с панорамными окнами и зоной отдыха'
    },
    {
        title: 'Подземный паркинг',
        text: 'Двухуровневый паркинг и отдельные кладовые. Для покупки проверьте номер места, уровень и условия доступа.',
        image: '/assets/images/parking.webp',
        alt: 'Подземный паркинг жилого комплекса'
    }
];

export const APARTMENTS = [
    {
        title: 'Студия',
        size: '24,79 до 25,06 м²',
        text: 'Открытая планировка для отпуска, поездок в Ялту или аренды.',
        image: '/assets/images/studio.webp',
        plan: '/assets/images/plan-studio.webp',
        alt: 'Светлая студия с панорамным окном'
    },
    {
        title: 'Однокомнатная',
        size: '31,47 до 31,91 м²',
        text: 'Отдельная спальня и кухня-гостиная для жизни у моря.',
        image: '/assets/images/one-bedroom.webp',
        plan: '/assets/images/plan-one-bedroom.webp',
        alt: 'Интерьер однокомнатной квартиры в светлых тонах'
    },
    {
        title: 'Двухкомнатная',
        size: '46,3 до 51,7 м²',
        text: 'Функциональное пространство для семьи и работы из дома.',
        image: '/assets/images/two-bedroom.webp',
        plan: '/assets/images/plan-two-bedroom.webp',
        alt: 'Гостиная двухкомнатной квартиры с панорамными окнами'
    },
    {
        title: 'Трёхкомнатная',
        size: '90,29 до 147,29 м²',
        text: 'Семейные планировки. Наличие террасы и её площадь уточняйте по лоту.',
        image: '/assets/images/three-bedroom.webp',
        plan: '/assets/images/plan-three-bedroom.webp',
        alt: 'Просторная гостиная трёхкомнатной квартиры'
    }
];
