'use client';

import { useRef, useState } from 'react';
import { asset } from '@/lib/asset';

type Photo = { path: string; title: string };

export default function PhotoGallery({ photos }: { photos: readonly Photo[] }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLAnchorElement | null>(null);
    const [index, setIndex] = useState(0);
    const photo = photos[index];

    function step(direction: number) {
        setIndex((current) => (current + direction + photos.length) % photos.length);
    }

    return (
        <>
            <div className="photo-grid">
                {photos.map((item, position) => (
                    <a key={item.path} href={asset(item.path)} aria-label={`Увеличить: ${item.title}`}
                        onClick={(event) => {
                            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
                            event.preventDefault();
                            trigger.current = event.currentTarget;
                            setIndex(position);
                            dialog.current.showModal();
                        }}>
                        <img src={asset(item.path)} alt="" loading="lazy" decoding="async" />
                        <span>{item.title}</span>
                    </a>
                ))}
            </div>
            <dialog ref={dialog} className="photo-dialog" aria-label="Просмотр изображений"
                onClose={() => trigger.current?.focus({ preventScroll: true })}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
                onKeyDown={(event) => {
                    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                    event.preventDefault();
                    step(event.key === 'ArrowLeft' ? -1 : 1);
                }}>
                <div className="photo-viewer">
                    <button type="button" className="photo-close" aria-label="Закрыть просмотр" onClick={() => dialog.current?.close()}>×</button>
                    <figure>
                        <img src={asset(photo.path)} alt={photo.title} />
                        <figcaption aria-live="polite">{photo.title} · {index + 1} из {photos.length}</figcaption>
                    </figure>
                    <div className="photo-controls">
                        <button type="button" aria-label="Предыдущее изображение" onClick={() => step(-1)}>←</button>
                        <button type="button" aria-label="Следующее изображение" onClick={() => step(1)}>→</button>
                    </div>
                </div>
            </dialog>
        </>
    );
}
