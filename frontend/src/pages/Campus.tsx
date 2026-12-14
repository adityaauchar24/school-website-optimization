import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import { ShieldAlert, Trees, BookOpen, Home, Activity, Coffee, Tent } from 'lucide-react';

const facilities = [
  { name: 'Science, computer and innovation laboratories', icon: BookOpen, colSpan: 'lg:col-span-2' },
  { name: 'Expansive library', icon: BookOpen, colSpan: 'lg:col-span-1' },
  { name: 'Dedicated activity blocks, auditorium and amphitheatre', icon: Activity, colSpan: 'lg:col-span-1' },
  { name: 'Infirmary and spacious dining hall', icon: Coffee, colSpan: 'lg:col-span-2' },
  { name: 'Extensive playing fields and sporting arenas', icon: Tent, colSpan: 'lg:col-span-1' },
  { name: 'Landscaped gardens, lakes and tree-lined avenues', icon: Trees, colSpan: 'lg:col-span-1' },
  { name: 'Boarding houses with four-sharing rooms', icon: Home, colSpan: 'lg:col-span-1' },
];

export default function Campus() {
  return (
    <>
      <SEO
        title="Campus & Facilities — Demo School Website"
        description="Publicly described campus and facilities for a Dehradun girls' boarding school. Demonstration only."
        canonicalPath="/campus"
        ogImage="/images/photo-1779262477802-00c41a540b5e.avif"
      />
      
      <PageHero
        eyebrow="Campus & Facilities"
        title="A 40-Acre Residential Campus"
        subtitle="Facility descriptions based on the school's public campus page."
        breadcrumb="Campus"
        imageSrc="/images/photo-1779262477802-00c41a540b5e.avif"
        imageAlt="Campus grounds and buildings"
        facts={[
          { label: 'Size', value: '~40 acres' },
          { label: 'Boarding', value: '4-sharing' },
          { label: 'Location', value: 'Dehradun' },
        ]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Featured Image */}
          <div className="relative -mt-20 mb-16 overflow-hidden rounded-3xl border border-gray-200 shadow-2xl animate-fade-in-up">
            <img
              src="/images/photo-1779262477802-00c41a540b5e.avif"
              alt="Illustrative image representing campus grounds and buildings"
              width={1400}
              height={600}
              loading="lazy"
              decoding="async"
              className="h-64 w-full object-cover sm:h-96 lg:h-[500px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 sm:p-10">
              <span className="inline-block rounded-full bg-brand-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                The Grounds
              </span>
              <p className="mt-3 max-w-md text-lg font-medium text-white drop-shadow-md">
                Expansive outdoor spaces designed for learning and recreation.
              </p>
            </div>
          </div>

          {/* Intro */}
          <div className="mx-auto max-w-3xl text-center">
            <SectionTitle
              eyebrow="Facilities"
              title="Everything you need to thrive"
              description="Source basis: publicly described campus and facilities information. Verify all details with the school before relying on them."
              align="center"
            />
          </div>

          {/* Bento Box Grid */}
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {facilities.map((facility, i) => {
              const Icon = facility.icon;
              return (
                <div
                  key={facility.name}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:bg-white hover:shadow-lg animate-fade-in-up ${facility.colSpan}`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-navy shadow-sm transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-serif text-lg font-semibold leading-snug text-brand-navy">
                      {facility.name}
                    </h3>
                  </div>
                  
                  {/* Decorative bottom accent */}
                  <span
                    aria-hidden="true"
                    className="mt-6 block h-1 w-8 origin-left scale-x-50 rounded-full bg-brand-gold transition-transform duration-300 group-hover:scale-x-100"
                  />
                </div>
              );
            })}

            {/* Disclaimer Card */}
            <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-amber-200 bg-amber-50 p-6 lg:col-span-3">
              <div className="flex items-start gap-4">
                <ShieldAlert size={24} className="shrink-0 text-amber-600" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-amber-900">Verification Note</h3>
                  <p className="mt-1 text-sm leading-relaxed text-amber-800">
                    These facility descriptions are drawn from the school's public campus page. They may change over time. Always verify current amenities directly with the school.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}