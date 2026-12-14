import { GraduationCap, Trees, BookOpenCheck, Layers, Users, type LucideIcon } from 'lucide-react';

interface StatCard {
  value: string;
  label: string;
  subLabel: string;
  detail: string;
  icon: LucideIcon;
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

export default function StatsBar() {
  return (
    <section aria-label="Key facts at a glance" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1600px] px-2 sm:px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-2">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.label}
                href={card.href}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-gold/40 hover:shadow-xl sm:p-8"
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-navy/5 text-brand-navy transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                  <Icon size={32} aria-hidden="true" />
                </div>
                <span className="font-serif text-4xl font-bold leading-none text-brand-navy sm:text-5xl">
                  {card.value}
                </span>
                <span className="mt-4 text-lg font-bold text-brand-navy">
                  {card.label}
                </span>
                <span className="mt-1 text-sm text-gray-500">
                  {card.subLabel}
                </span>
                <span className="mt-3 text-base font-semibold text-brand-navy">
                  {card.detail}
                </span>
                <span className="mt-auto pt-6 text-sm font-bold text-brand-gold transition-colors group-hover:text-brand-navy">
                  View more
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}