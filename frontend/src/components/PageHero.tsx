import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Sparkles, ArrowLeft, type LucideIcon } from 'lucide-react';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumb: string;
  /** Optional background image URL. Falls back to a rich navy gradient if absent. */
  imageSrc?: string;
  /** Alt text for the background image. Pass "" to mark decorative. */
  imageAlt?: string;
  /** Optional Lucide icon rendered beside the eyebrow chip. */
  icon?: LucideIcon;
  /** Optional list of "quick facts" shown in the right-hand glass card on desktop. */
  facts?: { label: string; value: string }[];
  /** Show a "Back" pill to the left of the breadcrumb. Useful for deep pages. */
  showBack?: boolean;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  imageSrc,
  imageAlt,
  icon: Icon,
  facts,
  showBack = false,
}: PageHeroProps) {
  const navigate = useNavigate();
  const hasFacts = facts && facts.length > 0;

  return (
    <section
      className="relative isolate overflow-hidden bg-brand-navy text-white"
      aria-labelledby="page-hero-title"
    >
      {/* ---------------- Background layers ---------------- */}
      <div className="absolute inset-0 -z-10">
        {imageSrc && (
          <img
            src={imageSrc}
            alt={imageAlt ?? ''}
            width={1920}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover opacity-35 animate-hero-drift"
          />
        )}

        {/* Left-to-right navy sweep — keeps left column text legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/92 to-brand-navy/45" />
        {/* Bottom fade into next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-brand-navy" />
        {/* Vignette for depth */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 80% at 50% 40%, transparent 45%, rgba(10,30,56,0.7) 100%)',
          }}
        />

        {/* Ambient orbs (animated drift) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-8 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl animate-orb-drift"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-brand-sage/20 blur-3xl animate-orb-drift"
          style={{ animationDelay: '6s' }}
        />

        {/* Subtle grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        {/* Film grain via inline SVG */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          }}
        />
      </div>

      {/* ---------------- Content ---------------- */}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div
          className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-12 ${
            hasFacts ? '' : 'max-w-4xl'
          }`}
        >
          {/* Left column */}
          <div className={hasFacts ? 'lg:col-span-7' : 'lg:col-span-12'}>
            {/* Breadcrumb row with optional back pill */}
            <div
              className="flex flex-wrap items-center gap-3 animate-page-fade"
              style={{ animationDelay: '0ms' }}
            >
              {showBack && (
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="group inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-2xs font-medium uppercase tracking-[0.15em] text-white/70 backdrop-blur transition hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                  aria-label="Go back"
                >
                  <ArrowLeft
                    size={11}
                    aria-hidden="true"
                    className="transition-transform group-hover:-translate-x-0.5"
                  />
                  Back
                </button>
              )}

              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs text-gray-300 sm:text-sm"
              >
                <Link
                  to="/"
                  className="rounded transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  Home
                </Link>
                <ChevronRight size={12} aria-hidden="true" className="text-gray-500" />
                <span className="font-medium text-brand-gold" aria-current="page">
                  {breadcrumb}
                </span>
              </nav>
            </div>

            {/* Eyebrow chip */}
            {eyebrow && (
              <div
                className="mt-6 animate-page-fade"
                style={{ animationDelay: '80ms' }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-2xs font-semibold uppercase tracking-[0.2em] text-brand-gold backdrop-blur">
                  {Icon ? (
                    <Icon size={11} aria-hidden="true" />
                  ) : (
                    <Sparkles size={10} aria-hidden="true" />
                  )}
                  {eyebrow}
                </span>
              </div>
            )}

            {/* Title */}
            <h1
              id="page-hero-title"
              className="mt-5 font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.015em] sm:text-5xl lg:text-[3.75rem] animate-page-fade"
              style={{ animationDelay: '160ms' }}
            >
              {title}
            </h1>

            {/* Subtitle */}
            {subtitle && (
              <p
                className="mt-5 max-w-2xl text-base leading-relaxed text-gray-200 sm:text-lg animate-page-fade"
                style={{ animationDelay: '260ms' }}
              >
                {subtitle}
              </p>
            )}

            {/* Shimmering gold underline accent */}
            <div
              className="mt-8 h-[3px] w-24 animate-page-fade"
              style={{ animationDelay: '380ms' }}
            >
              <div
                className="h-full w-full rounded-full animate-shimmer-sweep"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, rgba(201,154,46,0.15) 0%, #c99a2e 35%, #f0d283 50%, #c99a2e 65%, rgba(201,154,46,0.15) 100%)',
                  backgroundSize: '200% 100%',
                }}
              />
            </div>
          </div>

          {/* Right column: glass facts card */}
          {hasFacts && (
            <div
              className="hidden lg:col-span-5 lg:block animate-page-fade"
              style={{ animationDelay: '420ms' }}
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-3xl bg-brand-gold/10 blur-2xl"
                />
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <p className="text-2xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                      At a glance
                    </p>
                    <span className="h-1 w-8 rounded-full bg-brand-gold/60" />
                  </div>
                  <dl className="mt-5 space-y-4">
                    {facts!.map((f) => (
                      <div
                        key={f.label}
                        className="flex items-start justify-between gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0"
                      >
                        <dt className="text-xs uppercase tracking-wider text-white/60">
                          {f.label}
                        </dt>
                        <dd className="text-right text-sm font-semibold text-white">
                          {f.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-2xs leading-relaxed text-white/60">
                    Demo facts — verify with the school before relying on them.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile facts (stacked below text) */}
        {hasFacts && (
          <div
            className="mt-8 grid gap-3 sm:grid-cols-2 lg:hidden animate-page-fade"
            style={{ animationDelay: '420ms' }}
          >
            {facts!.map((f) => (
              <div
                key={f.label}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur"
              >
                <p className="text-2xs uppercase tracking-wider text-white/50">
                  {f.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{f.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}