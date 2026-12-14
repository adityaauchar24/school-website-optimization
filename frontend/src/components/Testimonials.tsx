import { Quote, Star } from 'lucide-react';
import { sampleTestimonials } from '../data/siteData';

/** Generate a two-letter monogram from an author's name (e.g. "Jane Doe" → "JD"). */
function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      {/* Decorative background orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-brand-gold/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-brand-sage/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center animate-title-stagger">
          <p className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-2xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            <span className="h-1 w-1 rounded-full bg-brand-gold" />
            Voices
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
          >
            What Families Say
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-gray-600">
            These are placeholder testimonials for demonstration only.
            Replace with consented, verified quotes before any real use.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {sampleTestimonials.map((t, i) => (
            <figure
              key={t.author}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:shadow-xl animate-slide-up-fade"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              {/* Top gold accent line */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-gold to-brand-gold-dark transition-transform duration-500 group-hover:scale-x-100"
              />

              {/* Decorative quote mark */}
              <span
                aria-hidden="true"
                className="absolute right-6 top-5 text-brand-gold/15 transition-colors duration-300 group-hover:text-brand-gold/25"
              >
                <Quote size={56} strokeWidth={1.5} />
              </span>

              {/* Stars */}
              <div className="relative mb-4 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={14}
                    aria-hidden="true"
                    className="fill-brand-gold text-brand-gold"
                  />
                ))}
                <span className="ml-2 text-2xs font-semibold uppercase tracking-wider text-gray-400">
                  Placeholder
                </span>
              </div>

              {/* Quote text */}
              <blockquote className="relative text-[15px] leading-relaxed text-gray-700">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                {/* Monogram avatar */}
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-navy to-brand-navy-light font-serif text-sm font-bold text-brand-gold-light shadow-sm"
                >
                  {initials(t.author)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-brand-navy">
                    {t.author}
                  </p>
                  <p className="truncate text-xs text-gray-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Footnote */}
        <p className="mt-12 text-center text-xs text-gray-500">
          Placeholder content only · not real testimonials from real families
        </p>
      </div>
    </section>
  );
}