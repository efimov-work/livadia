'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { CONTACTS, NAV } from '@/lib/content';

export default function Header() {
    const pathname = usePathname().replace(/\/$/, '') || '/';
    const [open, setOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);
    const menu = useRef<HTMLDivElement>(null);
    const home = pathname === '/';

    useEffect(() => {
        document.body.classList.toggle('menu-locked', open);
        if (open) menu.current?.querySelector('a')?.focus();
        return () => document.body.classList.remove('menu-locked');
    }, [open]);

    useEffect(() => {
        const media = matchMedia('(min-width: 1101px)');
        const close = () => {
            if (media.matches) setOpen(false);
        };
        media.addEventListener('change', close);
        return () => media.removeEventListener('change', close);
    }, []);

    function onKeyDown(event: React.KeyboardEvent) {
        if (event.key === 'Escape' && open) {
            setOpen(false);
            toggle.current?.focus();
        }
        if (event.key !== 'Tab' || !open) return;
        const links = menu.current?.querySelectorAll<HTMLAnchorElement>('a');
        const first = links?.[0];
        const last = links?.[links.length - 1];
        if (event.shiftKey && document.activeElement === toggle.current) {
            event.preventDefault();
            last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            toggle.current?.focus();
        } else if (!event.shiftKey && document.activeElement === toggle.current && first) {
            event.preventDefault();
            first.focus();
        }
    }

    const links = NAV.map((item) => (
        <Link key={item.href} href={item.href}
            aria-current={pathname === item.href ? 'page' : item.href === '/guide' && pathname.startsWith('/guide/') ? 'location' : undefined}
            onClick={() => setOpen(false)}>
            {item.label}
        </Link>
    ));

    return (
        <div className="header-shell" onKeyDown={onKeyDown}>
            <header className={home ? 'header' : 'header header-inner'} id="header">
                <Link className="brand" href="/" aria-label="Новая Ливадия. Главная" onClick={() => setOpen(false)}>
                    <img src={asset('/assets/brand/livadia-logo.svg')} alt="" width="356" height="65" />
                </Link>
                <nav className="desktop-nav" aria-label="Основная навигация">{links}</nav>
                <a className="header-phone" href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
                <button
                    ref={toggle}
                    className="menu-toggle"
                    aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen(!open)}
                >
                    <span /><span />
                </button>
            </header>
            <div className="scroll-line" aria-hidden="true" />
            <div ref={menu} className="mobile-menu" id="mobile-menu" hidden={!open}>
                <nav aria-label="Мобильная навигация">{links}</nav>
                <div className="mobile-menu-bottom">
                    <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
                    <Link className="button button-olive" href="/contacts#viewing" onClick={() => setOpen(false)}>Записаться на просмотр</Link>
                </div>
            </div>
        </div>
    );
}
