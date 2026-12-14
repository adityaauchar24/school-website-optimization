import { Link } from 'react-router-dom';
import { ArrowRight, FileText, ClipboardCheck, Award, Phone, Mail, ShieldAlert } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import { schoolInfo } from '../data/siteData';

const steps = [
  {
    title: 'Registration',
    description:
      'The school’s public admission procedure states that registration begins with a registration form, the prescribed fee and documents including a birth certificate, photographs, Aadhar card and the last exam progress report.',
    icon: FileText,
  },
  {
    title: 'Assessment and Interaction',
    description:
      'Publicly described assessment covers English, Science and Mathematics, followed by an interaction with the family. The admission committee makes the final decision.',
    icon: ClipboardCheck,
  },
  {
    title: 'Offer and Enrolment',
    description:
      'Seats are offered in order of merit following assessment. This demo does not reproduce fee amounts or guarantee any outcome.',
    icon: Award,
  },
];

export default function Admissions() {
  return (
    <>
      <SEO
        title="Admissions — Demo School Website"
        description="Publicly described admission procedure for Grade IV to XII. Demonstration only."
        canonicalPath="/admissions"
        ogImage="/images/photo-1727926498576-d2dd095aa117.avif"
      />
      
      <PageHero
        eyebrow="Admissions"
        title="Your journey starts here"
        subtitle="A transparent overview of our publicly described admission procedure."
        breadcrumb="Admissions"
        imageSrc="/images/photo-1727926498576-d2dd095aa117.avif"
        imageAlt="Open campus grounds"
        facts={[
          { label: 'Entry Grades', value: 'IV – XII' },
          { label: 'Curriculum', value: 'CBSE & Cambridge' },
          { label: 'Decision', value: 'Merit based' },
        ]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            
            {/* Left: Sticky Steps Timeline */}
            <div className="lg:col-span-7">
              <SectionTitle
                eyebrow="Process"
                title="Three steps to enrolment"
                description="Based on the school's publicly described admission procedure. Fee amounts are deliberately omitted because publicly available figures vary across sources."
                align="left"
              />
              
              <div className="mt-10 space-y-0">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isLast = index === steps.length - 1;
                  
                  return (
                    <div key={step.title} className="group relative flex gap-6 pb-10">
                      {/* Vertical Timeline Line */}
                      {!isLast && (
                        <div className="absolute left-6 top-14 bottom-0 w-px bg-gray-200" aria-hidden="true" />
                      )}

                      {/* Icon/Number */}
                      <div className="relative flex flex-col items-center">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand-navy bg-white text-brand-navy transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-gold text-xs font-bold text-white shadow-sm ring-2 ring-white">
                          {index + 1}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="pt-1">
                        <h3 className="font-serif text-xl font-semibold text-brand-navy">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Key Facts Panel */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                
                <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
                  <div className="bg-brand-navy px-6 py-5">
                    <h3 className="font-serif text-xl font-semibold text-white">Key Facts</h3>
                  </div>
                  <div className="p-6 sm:p-8 space-y-5">
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Admission Range</span>
                      <span className="mt-1 block text-sm text-gray-900">{schoolInfo.admissionRange}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-5">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Affiliation</span>
                      <span className="mt-1 block text-sm text-gray-900">{schoolInfo.affiliation}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-5">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Contact</span>
                      <div className="mt-2 space-y-2">
                        <a href={`tel:${schoolInfo.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-2 text-sm text-brand-navy hover:underline">
                          <Phone size={14} aria-hidden="true" /> {schoolInfo.phone}
                        </a>
                        <a href={`mailto:${schoolInfo.email}`} className="flex items-center gap-2 text-sm text-brand-navy hover:underline">
                          <Mail size={14} aria-hidden="true" /> {schoolInfo.email}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-6 sm:p-8 border-t border-gray-100">
                    <div className="flex items-start gap-3">
                      <ShieldAlert size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                      <p className="text-xs leading-relaxed text-gray-600">
                        This is a demonstration page. Always confirm admission requirements, dates and fees directly with the school.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-brand-navy py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Ready to apply?
          </h2>
          <p className="mt-4 text-gray-300">
            Start your application process by reaching out to our admissions team.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gold px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-gold-dark hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              Try the Demo Enquiry Form <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={`tel:${schoolInfo.phone.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              <Phone size={16} aria-hidden="true" /> Call Admissions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}