import { Link } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  Home,
  Trophy,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Building2,
  Home,
  Trophy,
};

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  /** Optional link target — renders a "Learn more" affordance. */
  href?: string;
  /** Optional decorative image URL (e.g. /images/campus.webp). */
  imageSrc?: string;
  /** Optional alt text for the image. */
  imageAlt?: string;
  /** 1-based index used to stagger the entrance animation. */
  index?: number;
}

export default function FeatureCard({
  title,
  description,
  icon,
  href,
  imageSrc,
  imageAlt,
  index = 0,
}: FeatureCardProps) {
  const Icon = iconMap[icon] ?? BookOpen;
  const animationDelay = `${Math.min(index * 80, 480)}ms`;

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/20 hover:shadow-xl focus-within:-translate-y-1 focus-within:shadow-xl animate-fade-in-up"
      style={{ animationDelay }}
    >
      {/* Decorative gold corner accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-16 w-16 translate-x-8 -translate-y-8 rotate-45 bg-brand-gold/10 transition-transform duration-500 group-hover:translate-x-6 group-hover:-translate-y-6"
      />

      {/* Optional image strip */}
      {imageSrc && (
        <div className="relative h-36 overflow-hidden bg-gray-100">
          <img
            src={imageSrc}
            alt={imageAlt ?? ''}
            width={600}
            height={300}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/40 via-transparent to-transparent" />
        </div>
      )}

      <div className="relative flex flex-1 flex-col p-6">
        {/* Icon badge */}
        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-navy to-brand-navy/80 text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
          <Icon size={22} aria-hidden="true" />
        </div>

        <h3 className="font-serif text-lg font-semibold leading-snug text-brand-navy">
          {title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
          {description}
        </p>

        {href && (
          <Link
            to={href}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-gold focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-brand-gold/60 focus-visible:ring-offset-2"
            aria-label={`Learn more about ${title}`}
          >
            Learn more
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        )}
      </div>

      {/* Bottom accent line that grows on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-gold to-brand-navy transition-transform duration-500 group-hover:scale-x-100"
      />
    </article>
  );
}