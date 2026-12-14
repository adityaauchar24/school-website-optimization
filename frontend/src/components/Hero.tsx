import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
}

export default function Hero({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  primaryCta = { label: 'Explore Admissions', to: '/admissions' },
  secondaryCta = { label: 'Contact Us', to: '/contact' },
}: HeroProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      className="relative isolate overflow-hidden bg-brand-navy text-white"
      aria-label="Introduction"
    >
      {/* ---------- Background ---------- */}
      <div className="absolute inset-0 -z-10">
        <img
          src={imageSrc}
          alt={imageAlt}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover opacity-50 animate-hero-drift"
        />
        {/* Left-to-right sweep keeps the headline readable without flattening the photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-brand-navy/20" />
        {/* Bottom fade blends into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-brand-navy" />
      </div>

      {/* ---------- Content ---------- */}
      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="animate-hero-in" style={{ animationDelay: '0ms' }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-brand-gold backdrop-blur-sm">
              <ShieldCheck size={12} aria-hidden="true" />
              Demonstration · Not Affiliated
            </span>
          </div>

          {/* Headline — serif, generous line-height, tighter weight for editorial feel */}
          <h1
            className="mt-7 font-serif text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.01em] sm:text-5xl lg:text-[3.75rem] animate-hero-in"
            style={{ animationDelay: '120ms' }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          <p
            className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-[17px] animate-hero-in"
            style={{ animationDelay: '240ms' }}
          >
            {subtitle}
          </p>

          {/* CTAs */}
          <div
            className="mt-10 flex flex-wrap items-center gap-3 animate-hero-in"
            style={{ animationDelay: '360ms' }}
          >
            <Link
              to={primaryCta.to}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber-900/20 transition-all duration-300 hover:bg-amber-700 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              {primaryCta.label}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              to={secondaryCta.to}
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white/95 transition-all duration-300 hover:border-white/50 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              {secondaryCta.label}
            </Link>
          </div>

          {/* Footnote — replaces the dense glass card with one small, honest line */}
          <p
            className="mt-10 max-w-md text-xs leading-relaxed text-white/50 animate-hero-in"
            style={{ animationDelay: '480ms' }}
          >
            Grades IV–XII · CBSE and Cambridge International · Dehradun, Uttarakhand
          </p>
        </div>

        {/* Scroll cue */}
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
        >
          <ChevronDown
            size={20}
            className={`text-white/40 transition-all duration-500 ${
              scrolled ? 'translate-y-1 opacity-30' : 'animate-hero-float'
            }`}
          />
        </div>
      </div>

      {/* ---------- Bottom accent ---------- */}
      <div
        aria-hidden="true"
        className="relative h-px w-full bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent"
      />
    </section>
  );
}