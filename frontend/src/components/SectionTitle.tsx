import { Sparkles } from 'lucide-react';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionTitleProps) {
  const isCenter = align === 'center';
  
  // Alignment classes
  const containerClass = isCenter
    ? 'mx-auto text-center flex flex-col items-center'
    : 'text-left flex flex-col items-start';
  
  // The gold accent line below the title
  const flourishClass = isCenter
    ? 'mx-auto origin-center'
    : 'origin-left';

  return (
    <div className={`max-w-3xl ${containerClass}`}>
      {/* Eyebrow Chip */}
      {eyebrow && (
        <div 
          className="mb-3 animate-title-stagger" 
          style={{ animationDelay: '0ms' }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-2xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            <Sparkles size={10} aria-hidden="true" />
            {eyebrow}
          </span>
        </div>
      )}

      {/* Main Title */}
      <h2 
        className="font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-brand-navy sm:text-4xl lg:text-[2.75rem] animate-title-stagger"
        style={{ animationDelay: '80ms' }}
      >
        {title}
      </h2>

      {/* Gold Flourish Line */}
      <div 
        className={`mt-5 h-[2px] w-12 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold/10 animate-title-stagger ${flourishClass}`}
        style={{ animationDelay: '160ms' }}
        aria-hidden="true"
      />

      {/* Description */}
      {description && (
        <p 
          className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 animate-title-stagger"
          style={{ animationDelay: '240ms' }}
        >
          {description}
        </p>
      )}
    </div>
  );
}