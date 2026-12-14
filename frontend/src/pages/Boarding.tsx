import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import { ShieldAlert, Users, PhoneCall, Shirt, HeartPulse, Coffee, CheckCircle2 } from 'lucide-react';

const features = [
  {
    title: 'Four-sharing rooms',
    description: 'Boarding houses with four-sharing rooms as described in public campus information.',
    icon: Users,
  },
  {
    title: 'Secure communication',
    description: 'Video-calling and telephone facilities to stay connected with families.',
    icon: PhoneCall,
  },
  {
    title: 'Laundry & ironing',
    description: 'On-site laundry and washing machines, plus ironing facilities.',
    icon: Shirt,
  },
  {
    title: 'First-aid & hot water',
    description: 'First-aid essentials and hot water bags available in the boarding houses.',
    icon: HeartPulse,
  },
  {
    title: 'Dining & routines',
    description: 'Structured meals, study hours, and house routines typical of residential life.',
    icon: Coffee,
  },
  {
    title: 'Pastoral support',
    description: 'Guidance and care to support students\' well-being away from home.',
    icon: CheckCircle2,
  }
];

export default function Boarding() {
  return (
    <>
      <SEO
        title="Boarding Life — Demo School Website"
        description="Publicly described boarding features for a Dehradun girls' boarding school. Demonstration only."
        canonicalPath="/boarding"
        ogImage="/images/StockCake-Vintage_dormitory_life-3162706-standard.png"
      />
      
      <PageHero
        eyebrow="Residential Life"
        title="A home away from home"
        subtitle="Publicly described boarding features and amenities."
        breadcrumb="Boarding Life"
        imageSrc="/images/StockCake-Vintage_dormitory_life-3162706-standard.png"
        imageAlt="Dormitory interior"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Intro Section - Split Layout */}
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionTitle
                eyebrow="The Experience"
                title="Structured, supportive, and safe"
                description="Boarding life at a residential school typically combines structured study hours, house routines, meals, sports and pastoral support. This demo does not invent specific routines, house names or staffing ratios beyond what is publicly stated."
                align="left"
              />
              
              <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">
                <div className="flex items-start gap-3">
                  <ShieldAlert size={20} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-amber-900">Important Notice</h3>
                    <p className="mt-1 text-sm leading-relaxed text-amber-800">
                      Parents considering boarding should verify current room-sharing arrangements, communication policies, weekend routines and medical support directly with the school.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              {/* Decorative background element */}
              <div className="absolute -inset-4 rounded-3xl bg-brand-gold/10 blur-2xl" aria-hidden="true" />
              
              <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
                <img
                  src="/images/StockCake-Vintage_dormitory_life-3162706-standard.png"
                  alt="Placeholder image representing residential boarding accommodation"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-72 w-full object-cover sm:h-96"
                />
                <div className="bg-white p-4 text-center">
                  <p className="text-xs text-gray-500">Illustrative image — not the actual dormitory</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-20">
            <SectionTitle
              eyebrow="Amenities"
              title="What boarding includes"
              description="The school's public campus page describes the following features."
              align="center"
            />
            
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:shadow-xl animate-fade-in-up"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    {/* Top accent line */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-gold to-brand-gold-dark transition-transform duration-500 group-hover:scale-x-100"
                    />
                    
                    <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy/5 text-brand-navy transition-all duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold group-hover:scale-110">
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    
                    <h3 className="font-serif text-xl font-semibold text-brand-navy">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">
                      {feature.description}
                    </p>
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