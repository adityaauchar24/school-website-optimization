import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import { schoolInfo } from '../data/siteData';
import { CheckCircle2, ShieldAlert, MapPin, Phone, Mail, Award, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <>
      <SEO
        title="About This Demo — Ecole Globale Inspired Website"
        description="Explains the purpose of this demonstration project and the factual basis for the school information shown."
        canonicalPath="/about"
        ogImage="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
      />
      
      <PageHero
        eyebrow="Our Story"
        title="About This Demonstration"
        subtitle="Understanding the purpose, the facts, and the boundaries of this project."
        breadcrumb="About Us"
        imageSrc="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
        imageAlt="Campus establishing shot"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            
            {/* Left Column: Narrative Text */}
            <div className="lg:col-span-7">
              <SectionTitle
                eyebrow="Transparency"
                title="A demonstration, not an official site"
                description="Built for an internship assignment to showcase React, performance, and accessibility."
                align="left"
              />

              <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-gray-700">
                <p>
                  This website is a frontend development assignment. It is <strong>not</strong> the official website of
                  Ecole Globale International Girls' School and is not affiliated with the school in any way.
                </p>
                <p>
                  The school facts displayed on this demo — including the school name, address, contact details,
                  affiliation information, admission range and campus description — are drawn from publicly available
                  sources such as the school's mandatory public disclosure page, contact page and public campus description.
                  No proprietary source code, internal data or unverified statistics have been copied.
                </p>
                
                {/* Pull-out block: Verified Facts */}
                <div className="my-8 rounded-2xl border border-brand-gold/20 bg-brand-cream/50 p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-brand-navy">
                    <CheckCircle2 size={20} className="text-brand-gold" aria-hidden="true" />
                    Verified Public Information
                  </h3>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    <li className="flex items-start gap-3">
                      <MapPin size={16} className="mt-0.5 shrink-0 text-brand-navy" aria-hidden="true" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Address</span>
                        <span className="text-sm text-gray-800">{schoolInfo.address}</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone size={16} className="mt-0.5 shrink-0 text-brand-navy" aria-hidden="true" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Phone</span>
                        <span className="text-sm text-gray-800">{schoolInfo.phone}</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Mail size={16} className="mt-0.5 shrink-0 text-brand-navy" aria-hidden="true" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Email</span>
                        <span className="text-sm text-gray-800">{schoolInfo.email}</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Award size={16} className="mt-0.5 shrink-0 text-brand-navy" aria-hidden="true" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Affiliation</span>
                        <span className="text-sm text-gray-800">{schoolInfo.affiliation}</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <p>
                  Testimonials shown on the Home page are clearly marked as placeholders. Images are illustrative
                  placeholders and are not photographs of the actual campus unless explicitly stated.
                </p>
              </div>
            </div>

            {/* Right Column: Image & Disclaimer Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                {/* Image Card */}
                <div className="overflow-hidden rounded-3xl border border-gray-200 bg-gray-100 shadow-sm">
                  <img
                    src="/images/photo-1726390424945-6c4a40aa8ec6.avif"
                    alt="Illustrative library interior, used as a placeholder"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="h-64 w-full object-cover sm:h-80"
                  />
                  <div className="bg-white p-4 text-center">
                    <p className="text-xs text-gray-500">
                      Illustrative image — not the actual campus
                    </p>
                  </div>
                </div>

                {/* Disclaimer Alert */}
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-1 shrink-0 text-amber-600" size={24} aria-hidden="true" />
                    <div>
                      <h3 className="font-serif text-lg font-bold text-amber-900">Important Notice</h3>
                      <p className="mt-2 text-sm leading-relaxed text-amber-800">
                        {schoolInfo.disclaimer}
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
      <section className="bg-brand-navy py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <BookOpen size={32} className="mx-auto mb-4 text-brand-gold" aria-hidden="true" />
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">See the code behind this demo</h2>
          <p className="mt-3 text-gray-300">
            Explore the technical implementation, SEO strategy, and performance features.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-gold px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-gold-dark"
          >
            View on GitHub
          </a>
        </div>
      </section>
    </>
  );
}