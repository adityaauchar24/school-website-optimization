import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import { schoolInfo } from '../data/siteData';
import { BookOpen, Globe2, FlaskConical, CheckCircle2, ShieldAlert } from 'lucide-react';

const programmes = [
  {
    title: 'CBSE Pathway',
    description:
      'The school is affiliated with the Central Board of Secondary Education (Affiliation No. 3530348). This demo page describes the CBSE pathway only in general terms; consult the school for the current subject offerings and academic calendar.',
    icon: BookOpen,
  },
  {
    title: 'Cambridge International',
    description:
      'Public sources list Cambridge International as an additional affiliation. This demo does not claim specific Cambridge subject offerings; verify directly with the school.',
    icon: Globe2,
  },
  {
    title: 'Learning Facilities',
    description:
      'Publicly described facilities include science, computer and innovation laboratories, an expansive library, dedicated activity blocks, an auditorium and an amphitheatre.',
    icon: FlaskConical,
  },
];

export default function Academics() {
  return (
    <>
      <SEO
        title="Academics — Demo School Website"
        description="Publicly available affiliation and facility information for a Dehradun girls' boarding school."
        canonicalPath="/academics"
        ogImage="/images/photo-1726390424945-6c4a40aa8ec6.avif"
      />
      
      <PageHero
        eyebrow="Academics"
        title="Academic Programmes"
        subtitle="Publicly available affiliation and facility information."
        breadcrumb="Academics"
        imageSrc="/images/photo-1726390424945-6c4a40aa8ec6.avif"
        imageAlt="Library and learning space"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            
            {/* Left: Intro Text */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <SectionTitle
                  eyebrow="Curriculum"
                  title="Two pathways, one standard of excellence"
                  description="This page summarises publicly available affiliation and facility information. It does not list specific subjects, timetables or results beyond what is publicly disclosed."
                  align="left"
                />
                
                <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-sm">
                  <div className="aspect-[4/3] w-full bg-gray-200">
                    <img
                      src="/images/photo-1726390424945-6c4a40aa8ec6.avif"
                      alt="Illustrative academic setting"
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <p className="text-xs text-gray-500">Illustrative image — not the actual campus</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Programme Cards */}
            <div className="lg:col-span-7">
              <div className="space-y-6">
                {programmes.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.title}
                      className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:shadow-xl animate-fade-in-up"
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      {/* Gold accent bar on the left */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-gold transition-transform duration-300 group-hover:scale-y-100"
                      />

                      <div className="flex items-start gap-5">
                        {/* Icon Badge */}
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                          <Icon size={28} aria-hidden="true" />
                        </span>

                        <div>
                          <h3 className="font-serif text-xl font-semibold text-brand-navy">
                            {p.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-gray-600">
                            {p.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Affiliation Summary Band */}
          <div className="mt-16 overflow-hidden rounded-3xl bg-brand-navy text-white shadow-xl animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="grid md:grid-cols-2">
              {/* Left: Summary */}
              <div className="p-8 sm:p-12">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Official Affiliation
                </p>
                <h2 className="font-serif text-2xl font-bold sm:text-3xl">
                  Verified Board Information
                </h2>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 text-brand-gold" aria-hidden="true" />
                    <span className="text-sm text-gray-200">{schoolInfo.affiliation}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 text-brand-gold" aria-hidden="true" />
                    <span className="text-sm text-gray-200">Admission range: {schoolInfo.admissionRange}</span>
                  </li>
                </ul>
              </div>

              {/* Right: Disclaimer */}
              <div className="border-t border-white/10 bg-brand-navy-light p-8 sm:p-12 md:border-l md:border-t-0">
                <div className="flex items-start gap-3">
                  <ShieldAlert size={20} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">Important Note</h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-300">
                      This demo does not reproduce fee structures, internal academic calendars or board result tables.
                      Those are available on the school's official public disclosure page.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}