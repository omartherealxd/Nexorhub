import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { galleryImages } from '@/content';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((cur) => (cur === null ? null : (cur + dir + galleryImages.length) % galleryImages.length)),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, close, step]);

  const spanClass = (span: string) => {
    if (span === 'tall') return 'row-span-2 aspect-[3/4] sm:aspect-auto';
    if (span === 'wide') return 'sm:col-span-2 aspect-[16/9]';
    return 'aspect-square';
  };

  const current = lightbox !== null ? galleryImages[lightbox] : null;

  return (
    <section id="gallery" className="relative py-24 lg:py-36">
      <div className="container-nx">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <p className="section-kicker"><span>04 — Gallery</span></p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
                Visual <span className="text-ember">records.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="max-w-sm">
            <p className="text-sm leading-[1.8] text-mute">
              Interface screenshots, concepts and development previews — collected as the brand
              grows. Select any image to enlarge it.
            </p>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:auto-rows-[minmax(180px,1fr)]">
            {galleryImages.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightbox(i)}
                className={`image-sheen group relative overflow-hidden rounded-2xl border border-white/[0.09] transition-colors duration-500 hover:border-ember/40 ${spanClass(img.span)}`}
                aria-label={`Enlarge: ${img.caption}`}
              >
                <SmartImage
                  src={img.src}
                  alt={img.caption}
                  className="absolute inset-0 h-full w-full"
                  imgClassName={`${img.src.includes('/icon/') ? '!object-contain bg-[#050505] p-8' : ''} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
                    {img.caption}
                  </span>
                  <Expand className="h-4 w-4 text-ember" />
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/95 p-4 backdrop-blur-sm sm:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-line text-white transition-colors hover:border-ember hover:text-ember"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink-900/70 text-white transition-colors hover:border-ember hover:text-ember sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink-900/70 text-white transition-colors hover:border-ember hover:text-ember sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <figure className="max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-850">
              <SmartImage src={current.src} alt={current.caption} className="absolute inset-0" imgClassName={current.src.includes('/icon/') ? '!object-contain bg-[#050505] p-10' : ''} eager />
            </div>
            <figcaption className="mt-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                {current.caption}
              </span>
              <span className="font-mono text-[11px] tracking-[0.2em] text-white/35">
                {(lightbox ?? 0) + 1} / {galleryImages.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
