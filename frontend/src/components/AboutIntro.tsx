import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const highlights = [
  'CBSE and Cambridge International pathways',
  'Approximately 40-acre residential campus in Dehradun',
  'Admissions from Grade IV to XII',
  'Boarding houses with structured pastoral care',
];

export default function AboutIntro() {
  return (
    <section
      aria-labelledby="about-intro-heading"
      className="relative overflow-hidden py-20 sm:py-24"
      style={{
        background:
          'linear-gradient(180deg, #fdfbf4 0%, #fcf9ee 55%, #ffffff 100%)',
      }}
    >
      {/* Subtle gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 50% at 50% 45%, rgba(201,154,46,0.04) 0%, transparent 70%)',
        }}
      />
      {/* Faint dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(201,154,46,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Edge-to-edge container — no max-width, minimal side padding */}
      <div className="relative w-full px-2 sm:px-4 lg:px-40">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">

          {/* ---------- LEFT: text column — starts at left edge ---------- */}
          <div className="order-1 animate-fade-in-up lg:col-span-5">
            <p className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3.5 py-1.5 text-2xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              <span className="h-1 w-1 rounded-full bg-brand-gold" />
              About This Demo
            </p>

            <h2
              id="about-intro-heading"
              className="font-serif text-3xl font-semibold leading-[1.12] text-brand-navy sm:text-4xl lg:text-[2.5rem]"
            >
              Built for Performance, SEO and Accessibility
            </h2>

            <p className="mt-5 text-base leading-relaxed text-gray-600">
              Every page is implemented with semantic HTML, lazy-loaded routes,
              responsive layouts and accessible components. The design is inspired
              by a premium boarding school website but uses only publicly available
              facts and clearly labelled placeholders.
            </p>

            <ul className="mt-7 space-y-4">
              {highlights.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${120 + i * 80}ms` }}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-sage/10">
                    <CheckCircle2
                      size={16}
                      className="text-brand-sage"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[15px] font-medium leading-relaxed text-gray-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-brand-navy-light hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
              >
                Learn more about this project
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          {/* ---------- RIGHT: image column — ends at right edge ---------- */}
          <div
            className="order-2 animate-fade-in-up lg:col-span-7"
            style={{ animationDelay: '200ms' }}
          >
            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-gray-100 shadow-lg">
              <img
                src="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
                alt="Illustrative campus view used as a placeholder"
                width={1400}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-[360px] w-full object-cover sm:h-[440px] lg:h-[520px]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}