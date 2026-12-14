import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import FAQAccordion, { type FAQItem } from '../components/FAQAccordion';
import { MessageCircle, Mail, Phone, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs: FAQItem[] = [
  {
    q: 'Is this the official school website?',
    a: 'No. This is a demonstration project built for a web development internship assignment. It is not affiliated with, endorsed by, or operated by any real school.',
  },
  {
    q: 'Where do the school facts on this site come from?',
    a: 'School name, address, contact details, affiliation and admission range are drawn from publicly available official pages. Facility descriptions come from the school’s public campus page. No internal or proprietary information is used.',
  },
  {
    q: 'How is the enquiry form stored?',
    a: 'Enquiries are stored in a SQLite database (PostgreSQL in production) with phone numbers hashed via bcrypt. No data leaves the deployment except an optional admin email notification if SMTP is configured.',
  },
  {
    q: 'How can I deploy this project?',
    a: 'The frontend deploys to Vercel or Netlify with the included config files. The backend deploys to Render, Railway, Fly.io or any Node host, with a managed PostgreSQL database attached.',
  },
];

export default function FAQ() {
  return (
    <>
      <SEO
        title="FAQ — Demo School Website"
        description="Frequently asked questions about this demonstration school website, its data sources and its privacy posture."
        canonicalPath="/faq"
        ogImage="/images/photo-1727926498576-d2dd095aa117.avif"
        faq={faqs.map(f => ({ question: f.q, answer: f.a }))}
      />
      
      <PageHero
        eyebrow="Help Center"
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about this project, its data, and its implementation."
        breadcrumb="FAQ"
        imageSrc="/images/photo-1727926498576-d2dd095aa117.avif"
        imageAlt="Campus grounds"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            
            {/* Left Column: Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-8 animate-fade-in-up">
                <SectionTitle
                  eyebrow="Got Questions?"
                  title="We're here to help"
                  description="If you can't find the answer you're looking for, please reach out to our team."
                  align="left"
                />

                <div className="rounded-3xl border border-gray-200 bg-brand-cream/50 p-6 shadow-sm sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy text-brand-gold mb-4">
                    <MessageCircle size={24} aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-brand-navy">Still need help?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    Our admissions and support team is available to answer any specific questions you might have.
                  </p>
                  
                  <div className="mt-6 space-y-3">
                    <Link
                      to="/contact"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-light"
                    >
                      <Mail size={16} aria-hidden="true" /> Contact Us
                    </Link>
                    <a
                      href="tel:+919557291888"
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-gray-50"
                    >
                      <Phone size={16} aria-hidden="true" /> Call Admissions
                    </a>
                  </div>
                </div>

                {/* Disclaimer Note */}
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <div className="flex items-start gap-3">
                    <ShieldAlert size={20} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-amber-900">
                      <strong>Note:</strong> This is a demonstration project. No real data is processed or stored beyond the demo backend.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Accordion */}
            <div className="lg:col-span-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="rounded-3xl border border-gray-200 bg-white p-2 shadow-sm">
                {/* Assuming FAQAccordion is styled nicely, we just wrap it */}
                <FAQAccordion items={faqs} />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}