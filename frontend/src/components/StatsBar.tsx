import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Trees,
  BookOpenCheck,
  Layers,
  Users,
  Star,
  MapPin,
  ArrowRight,
} from 'lucide-react';

interface StatCard {
  value: string;
  label: string;
  subLabel: string;
  detail: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  href?: string;
}

const cards: StatCard[] = [
  {
    value: 'IV–XII',
    label: 'Admission Range',
    subLabel: 'Grades offered',
    detail: 'Boarding available',
    icon: GraduationCap,
    href: '/admissions',
  },
  {
    value: '~40',
    label: 'Acre Campus',
    subLabel: 'Residential grounds',
    detail: 'Dehradun',
    icon: Trees,
    href: '/campus',
  },
  {
    value: 'CBSE',
    label: '+ Cambridge',
    subLabel: 'Dual curriculum',
    detail: 'Two pathways',
    icon: BookOpenCheck,
    href: '/academics',
  },
  {
    value: '8',
    label: 'Demo Pages',
    subLabel: 'Portfolio routes',
    detail: 'Home + 7 inner',
    icon: Layers,
    href: '/gallery',
  },
  {
    value: '20+',
    label: 'Faculty & Staff',
    subLabel: 'Dedicated team',
    detail: 'Pastoral care',
    icon: Users,
    href: '/faculty',
  },
];

function Rating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          aria-hidden="true"
          className={i < value ? 'fill-brand-gold text-brand-gold' : 'text-gray-300'}
        />
      ))}
    </div>
  );
}

export default function StatsBar() {
  const [active, setActive] = useState<number>(0);

  return (
    <section
      aria-label="Key facts at a glance"
      className="relative bg-white py-16 sm:py-24"
    >
      {/* 
        Container: max-w-[1600px] allows the cards to stretch very wide.
        On very large screens, px-4 gives a tiny margin so they don't touch the edge.
      */}
      <div className="mx-auto max-w-[1600px] px-2 sm:px-4">
        
        {/* Header row */}
        <div className="mb-10 flex items-end justify-between gap-4 px-2 sm:px-4">
          <div>
            <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-2xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              <span className="h-1 w-1 rounded-full bg-brand-gold" />
              At a glance
            </p>
            <h2 className="font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
              Four facts, one campus
            </h2>
          </div>
          <Link
            to="/about"
            className="hidden text-sm font-semibold text-brand-navy underline-offset-4 hover:underline sm:inline-block"
          >
            Learn more <ArrowRight size={12} className="inline" aria-hidden="true" />
          </Link>
        </div>

        {/* 
          Grid: gap-1 (4px) between cards on large screens means they almost touch,
          maximizing their individual width. 
        */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-2">
          {cards.map((card, i) => {
            const Icon = card.icon;
            const isActive = active === i;

            return (
              <div
                key={card.label}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-300 ${
                  isActive
                    ? 'z-10 -translate-y-2 border-brand-gold shadow-2xl ring-4 ring-brand-gold/20'
                    : 'border-gray-200 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg'
                }`}
              >
                {/* 
                  Icon band: h-48 (192px) is massive. 
                  The icon is h-24 w-24 (96px) with a size={40} icon inside.
                */}
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-navy via-brand-navy to-brand-navy-light">
                  {/* Gold radial glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,154,46,0.25),transparent_65%)]"
                  />
                  {/* Faint grid overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                      backgroundSize: '40px 40px',
                    }}
                  />
                  {/* Huge icon chip */}
                  <span
                    className={`relative flex h-24 w-24 items-center justify-center rounded-3xl transition-all duration-500 ${
                      isActive
                        ? 'scale-110 bg-brand-gold text-brand-navy shadow-xl shadow-brand-gold/50'
                        : 'bg-white/10 text-brand-gold-light group-hover:scale-105'
                    }`}
                  >
                    <Icon size={44} aria-hidden="true" />
                  </span>
                  {/* Shine sweep on active */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 ${
                      isActive ? 'animate-shine-bar opacity-100' : ''
                    }`}
                  />
                </div>

                {/* Body — big text, generous padding */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  {/* Massive value */}
                  <p className="font-serif text-4xl font-bold leading-none text-brand-navy sm:text-5xl">
                    {card.value}
                  </p>

                  {/* Rating */}
                  <div className="mt-4">
                    <Rating value={5} />
                  </div>

                  {/* Big label */}
                  <h3 className="mt-3 text-lg font-bold text-brand-navy">
                    {card.label}
                  </h3>

                  {/* Sub-label */}
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
                    <MapPin size={14} aria-hidden="true" />
                    {card.subLabel}
                  </p>

                  {/* Detail */}
                  <p className="mt-1.5 text-base font-semibold text-brand-navy">
                    {card.detail}
                  </p>

                  {/* Big Button */}
                  <div className="mt-auto pt-8">
                    {card.href ? (
                      <Link
                        to={card.href}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 px-6 py-3 text-sm font-bold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 ${
                          isActive
                            ? 'border-brand-gold bg-brand-gold text-white hover:bg-brand-gold-dark'
                            : 'border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white'
                        }`}
                      >
                        View more
                      </Link>
                    ) : (
                      <span className="inline-flex w-full items-center justify-center rounded-xl border-2 border-gray-200 px-6 py-3 text-sm font-bold text-gray-400">
                        View more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <p className="mt-10 px-2 text-center text-xs text-gray-500 sm:px-4 sm:text-left">
          Demonstration facts · verify with the school before relying on them.
        </p>
      </div>
    </section>
  );
}