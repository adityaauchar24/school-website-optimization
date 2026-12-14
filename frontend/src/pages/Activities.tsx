import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import {
  Waves,
  Target,
  CircleDot,
  Activity,
  Zap,
  Swords,
  Circle,
  Trophy,
  ShieldAlert,
} from 'lucide-react';

const sports = [
  { name: 'Swimming pool', icon: Waves },
  { name: 'Shooting range', icon: Target },
  { name: 'Tennis', icon: CircleDot },
  { name: 'Horse riding', icon: Activity },
  { name: 'Skating', icon: Zap },
  { name: 'Martial arts', icon: Swords },
  { name: 'Basketball', icon: Circle },
  { name: 'Football', icon: Trophy },
];

export default function Activities() {
  return (
    <>
      <SEO
        title="Sports & Activities — Demo School Website"
        description="Publicly listed sports and extracurricular opportunities. Demonstration only."
        canonicalPath="/activities"
        ogImage="/images/photo-1745778000988-5f9d9e94f88a.avif"
      />
      
      <PageHero
        eyebrow="Sports & Activities"
        title="Beyond the classroom"
        subtitle="Publicly described sports facilities and extracurricular opportunities."
        breadcrumb="Sports"
        imageSrc="/images/photo-1745778000988-5f9d9e94f88a.avif"
        imageAlt="Sports facilities and playing field"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Intro + Image */}
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionTitle
                eyebrow="Co-curricular"
                title="A wide range of disciplines"
                description="The following sports and facilities are mentioned in publicly available descriptions. This demo does not claim coaching standards, competition results or availability for every grade."
                align="left"
              />
              
              <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert size={20} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-amber-900">
                    <strong>Note:</strong> Facility and activity lists are drawn from public descriptions and may change. Confirm directly with the school.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gray-200 shadow-lg">
              <img
                src="/images/photo-1745778000988-5f9d9e94f88a.avif"
                alt="Placeholder image representing sports facilities"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-64 w-full object-cover sm:h-80 lg:h-[400px]"
              />
            </div>
          </div>

          {/* Sports Grid */}
          <div className="mt-20">
            <h3 className="mb-8 font-serif text-2xl font-semibold text-brand-navy">
              Available Disciplines
            </h3>
            
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {sports.map((sport, i) => {
                const Icon = sport.icon;
                return (
                  <div
                    key={sport.name}
                    className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:shadow-lg animate-fade-in-up"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {/* Decorative top accent */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-gold transition-transform duration-500 group-hover:scale-x-100"
                    />
                    
                    <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy transition-all duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold group-hover:scale-110">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    
                    <span className="text-sm font-semibold text-gray-800 transition-colors duration-300 group-hover:text-brand-navy">
                      {sport.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}