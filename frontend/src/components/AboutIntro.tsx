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
      {/* Extremely subtle gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 50% at 50% 45%, rgba(201,154,46,0.04) 0%, transparent 70%)',
        }}
      />
      {/* Very faint dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(201,154,46,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ---------- Left: text + checklist ---------- */}
          <div className="animate-fade-in-up">
            <p className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-brand-gold/30 bg-white/80 px-3 py-1 text-2xs font-semibold uppercase tracking-[0.2em] text-brand-gold backdrop-blur-sm">
              <span className="h-1 w-1 rounded-full bg-brand-gold" />
              About This Demo
            </p>

            <h2
              id="about-intro-heading"
              className="font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Built for Performance, SEO and Accessibility
            </h2>

            <p className="mt-5 text-base leading-relaxed text-gray-600">
              Every page is implemented with semantic HTML, lazy-loaded routes,
              responsive layouts and accessible components. The design is inspired
              by a premium boarding school website but uses only publicly available
              facts and clearly labelled placeholders.
            </p>

            <ul className="mt-7 space-y-3.5">
              {highlights.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${120 + i * 80}ms` }}
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-sage"
                    aria-hidden="true"
                  />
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

          {/* ---------- Right: image card ---------- */}
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm transition-shadow duration-300 hover:shadow-md">
              <img
                src="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
                alt="Illustrative campus view used as a placeholder"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-72 w-full object-cover sm:h-[26rem]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}