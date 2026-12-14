import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { ShieldCheck, Database, Clock, Mail, ShieldAlert, FileText } from 'lucide-react';

const sections = [
  {
    id: 'collect',
    title: 'What we collect',
    icon: FileText,
    content: (
      <p>
        When you submit the enquiry form, we store the parent name, email, hashed phone number, last four
        phone digits, student name, class and optional message. We also store a hashed version of your IP
        address and a truncated user-agent string for abuse prevention.
      </p>
    ),
  },
  {
    id: 'storage',
    title: 'How we store it',
    icon: Database,
    content: (
      <p>
        Phone numbers are hashed with bcrypt before storage. Raw IP addresses are never stored — only a
        SHA-256 hash. Data lives in a SQLite database for this demo; a production deployment should use a
        managed PostgreSQL instance with encryption at rest.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'Retention',
    icon: Clock,
    content: (
      <p>
        Enquiry records are retained for demonstration purposes until you delete the database file. For real
        use, define a retention period and a deletion process.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: Mail,
    content: (
      <p>
        This is a demonstration project with no data controller. Do not submit real personal information.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Notice — Demo School Website"
        description="How this demonstration site handles enquiry and newsletter data."
        canonicalPath="/privacy"
        robots={['noindex', 'follow']} // Usually, privacy policies are indexable, but for a demo, noindex is safer.
      />
      
      <PageHero
        eyebrow="Legal"
        title="Privacy Notice"
        subtitle="How we handle data in this demonstration project."
        breadcrumb="Privacy"
        imageSrc="/images/photo-1727926498576-d2dd095aa117.avif"
        imageAlt="Campus grounds"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            
            {/* Left: Sticky Table of Contents */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 space-y-6 animate-fade-in-up">
                <div className="rounded-3xl border border-gray-200 bg-brand-cream/50 p-6">
                  <h3 className="font-serif text-lg font-semibold text-brand-navy mb-4">
                    On this page
                  </h3>
                  <ul className="space-y-3">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-brand-gold"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-gray-300 transition-colors group-hover:bg-brand-gold" />
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
                  <div className="flex items-start gap-3">
                    <ShieldAlert size={20} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-amber-900">
                      <strong>Demo Notice:</strong> This is a frontend and backend demonstration. Do not submit real personal data.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-8">
              <div className="space-y-12 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <div key={section.id} id={section.id} className="scroll-mt-32">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <h2 className="font-serif text-2xl font-semibold text-brand-navy">
                          {section.title}
                        </h2>
                      </div>
                      <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed sm:prose-base">
                        {section.content}
                      </div>
                    </div>
                  );
                })}

                {/* Privacy Summary Block */}
                <div className="mt-12 rounded-2xl border border-brand-gold/20 bg-brand-cream/50 p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <ShieldCheck size={28} className="shrink-0 text-brand-gold" aria-hidden="true" />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-brand-navy">Privacy First</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-700">
                        We take data security seriously. Even in this demo, we use industry-standard practices like bcrypt hashing and SHA-256 for IP anonymization to ensure no sensitive information is exposed.
                      </p>
                    </div>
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