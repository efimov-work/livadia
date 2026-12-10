/// <reference types="react/canary" />

'use client';

import { usePathname } from 'next/navigation';
import { ViewTransition, type ReactNode } from 'react';

export default function PageTransition({ children }: { children: ReactNode }) {
    const path = usePathname();
    const variant = path === '/' ? 'livadia-home' : 'livadia-page';

    return (
        <ViewTransition name={variant} key={path} enter={variant} exit={variant} share={variant} default="none">
            <div className="page-content">{children}</div>
        </ViewTransition>
    );
}
