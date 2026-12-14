import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ImageOff } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: 'Campus' | 'Learning' | 'Residential' | 'Sports';
}

const images: GalleryImage[] = [
  {
    src: '/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg',
    alt: 'School campus buildings surrounded by greenery — placeholder photograph',
    caption: 'Campus overview',
    category: 'Campus',
  },
  {
    src: '/images/photo-1726390424945-6c4a40aa8ec6.avif',
    alt: 'Library and learning space — placeholder photograph',
    caption: 'Learning spaces',
    category: 'Learning',
  },
  {
    src: '/images/download.jfif',
    alt: 'Open campus grounds and lawns — placeholder photograph',
    caption: 'Open grounds',
    category: 'Campus',
  },
  {
    src: '/images/StockCake-Vintage_dormitory_life-3162706-standard.png',
    alt: 'Boarding house dormitory with bunk beds — placeholder photograph',
    caption: 'Boarding houses',
    category: 'Residential',
  },
  {
    src: '/images/photo-1745778000988-5f9d9e94f88a.avif',
    alt: 'Sports facilities and playing field — placeholder photograph',
    caption: 'Sports facilities',
    category: 'Sports',
  },
  {
    src: '/images/photo-1779262477802-00c41a540b5e.avif',
    alt: 'Academic building on campus — placeholder photograph',
    caption: 'Academic blocks',
    category: 'Learning',
  },
];

const categories: Array<GalleryImage['category'] | 'All'> = [
  'All',
  'Campus',
  'Learning',
  'Residential',
  'Sports',
];

/* Track which images failed to load so the UI can fall back gracefully. */
function useImageFallbacks(sources: string[]) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Preload each image; mark failures so tiles can render a branded fallback.
    sources.forEach((src) => {
      const img = new Image();
      img.onerror = () => {
        console.warn(`[Gallery] Failed to load image: ${src}`);
        setFailed((prev) => ({ ...prev, [src]: true }));
      };
      img.src = src;
    });
  }, [sources]);

  return failed;
}

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryImage['category'] | 'All'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const failed = useImageFallbacks(images.map((img) => img.src));

  const visible = filter === 'All' ? images : images.filter((img) => img.category === filter);
  const lightboxImage = lightboxIndex !== null ? visible[lightboxIndex] : null;

  const close = useCallback(() => setLightboxIndex(null), []);

  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % visible.length));
  }, [visible.length]);

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
  }, [visible.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, close, next, prev]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [filter]);

  return (
    <div>
      {/* Filter chips */}
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter gallery by category"
      >
        {categories.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={active}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 ${
                active
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'border border-gray-300 bg-white text-gray-600 hover:border-brand-navy hover:text-brand-navy'
              }`}
            >
              {cat}
            </button>
          );
        })}
        <p className="ml-auto text-xs text-gray-500">
          {visible.length} {visible.length === 1 ? 'image' : 'images'}
        </p>
      </div>

      {/* Masonry-inspired grid */}
      <div className="grid auto-rows-[14rem] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((img, i) => {
          const spans = [
            'sm:col-span-2 sm:row-span-2',
            'lg:col-span-1 lg:row-span-1',
            'lg:col-span-1 lg:row-span-1',
            'lg:col-span-2 lg:row-span-1',
            'lg:col-span-1 lg:row-span-2',
            'lg:col-span-1 lg:row-span-1',
          ];
          const spanClass = spans[i % spans.length];
          const isFailed = failed[img.src];

          return (
            <figure
              key={img.src}
              className={`group relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl focus-within:shadow-xl animate-fade-in-up ${spanClass}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`Open image: ${img.caption}`}
                className="block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold"
              >
                {isFailed ? (
                  /* Fallback: branded tile so there is never an empty slot */
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-brand-navy via-brand-navy/90 to-brand-sage/80 p-4 text-center">
                    <ImageOff size={28} className="mb-2 text-white/60" aria-hidden="true" />
                    <p className="text-sm font-semibold text-white">{img.caption}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-white/60">
                      {img.category}
                    </p>
                    <p className="mt-2 break-all text-[9px] text-white/40">{img.src}</p>
                  </div>
                ) : (
                  <>
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      onError={() => {
                        console.warn(`[Gallery] Failed to load image: ${img.src}`);
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                        {img.category}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-white">{img.caption}</p>
                    </div>
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-navy opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                      <ZoomIn size={16} aria-hidden="true" />
                    </span>
                  </>
                )}
              </button>
            </figure>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.caption}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-navy/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <X size={22} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <figure
            className="relative max-h-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {failed[lightboxImage.src] ? (
              <div className="flex h-80 w-full flex-col items-center justify-center bg-gradient-to-br from-brand-navy via-brand-navy/90 to-brand-sage/80 p-8 text-center">
                <ImageOff size={48} className="mb-4 text-white/60" aria-hidden="true" />
                <p className="font-serif text-xl font-semibold text-white">{lightboxImage.caption}</p>
                <p className="mt-2 break-all text-xs text-white/60">{lightboxImage.src}</p>
                <p className="mt-4 text-xs text-white/50">
                  Image file is missing on disk. Check the browser console for the exact filename.
                </p>
              </div>
            ) : (
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                width={1600}
                height={1000}
                className="max-h-[80vh] w-auto object-contain"
              />
            )}
            <figcaption className="bg-white px-5 py-3 text-sm text-gray-700">
              <span className="mr-2 inline-block rounded-full bg-brand-navy/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-navy">
                {lightboxImage.category}
              </span>
              {lightboxImage.caption}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1 text-xs text-white backdrop-blur">
            {(lightboxIndex ?? 0) + 1} / {visible.length}
          </p>
        </div>
      )}
    </div>
  );
}