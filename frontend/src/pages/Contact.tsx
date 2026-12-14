import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import EnquiryForm from '../components/EnquiryForm';
import { schoolInfo } from '../data/siteData';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact & Enquiry — Demo School Website"
        description="Contact details and a validated enquiry form connected to a demo backend API."
        canonicalPath="/contact"
        ogImage="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
      />
      
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation"
        subtitle="We're here to answer your questions and guide you through the admissions process."
        breadcrumb="Contact Us"
        imageSrc="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
        imageAlt="Campus establishing shot"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            
            {/* Left Column: Contact Info */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 animate-fade-in-up">
                <SectionTitle
                  eyebrow="Get in touch"
                  title="Contact Information"
                  description="These contact details are publicly listed by the school. This demo is not the school’s official website."
                  align="left"
                />

                <div className="mt-10 space-y-6">
                  
                  {/* Address Card */}
                  <div className="group flex items-start gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-gold/40 hover:shadow-md">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                      <MapPin size={24} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-brand-navy">Campus Location</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        {schoolInfo.address}
                      </p>
                    </div>
                  </div>

                  {/* Phone Card */}
                  <a href={`tel:${schoolInfo.phone.replace(/[^+\d]/g, '')}`} className="group flex items-start gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-gold/40 hover:shadow-md">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                      <Phone size={24} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-brand-navy">Phone</h3>
                      <p className="mt-2 text-sm text-gray-600">{schoolInfo.phone}</p>
                    </div>
                  </a>

                  {/* Email Card */}
                  <a href={`mailto:${schoolInfo.email}`} className="group flex items-start gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-gold/40 hover:shadow-md">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold">
                      <Mail size={24} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-brand-navy">Email</h3>
                      <p className="mt-2 text-sm text-gray-600">{schoolInfo.email}</p>
                    </div>
                  </a>

                </div>

                {/* Office Hours Note */}
                <div className="mt-8 rounded-2xl bg-brand-cream/50 p-6 border border-brand-gold/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock size={18} className="text-brand-gold" aria-hidden="true" />
                    <h3 className="font-semibold text-brand-navy">Admissions Office</h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Available Monday to Friday, 9:00 AM – 4:00 PM. We aim to respond to all enquiries within one working day.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Enquiry Form */}
            <div className="lg:col-span-7 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl sm:p-10">
                <SectionTitle
                  eyebrow="Enquiry"
                  title="Send us a message"
                  description="The form below validates input and connects to a demo backend API."
                  align="left"
                />
                
                <div className="mt-8">
                  <EnquiryForm />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}