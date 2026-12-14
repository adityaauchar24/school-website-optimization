import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import { ShieldAlert, Mail, BookOpen, Star } from 'lucide-react';

interface FacultyMember {
  name: string;
  role: string;
  department: string;
  bio: string;
}

// SAMPLE DATA — not real individuals at any school.
const faculty: FacultyMember[] = [
  { name: 'Sample Faculty A', role: 'Head of Science', department: 'Science', bio: 'Placeholder biography for demonstration. Replace with consented real content.' },
  { name: 'Sample Faculty B', role: 'Head of Mathematics', department: 'Mathematics', bio: 'Placeholder biography for demonstration. Replace with consented real content.' },
  { name: 'Sample Faculty C', role: 'Head of Languages', department: 'Languages', bio: 'Placeholder biography for demonstration. Replace with consented real content.' },
  { name: 'Sample Faculty D', role: 'Head of Sports', department: 'Physical Education', bio: 'Placeholder biography for demonstration. Replace with consented real content.' },
];

// Helper to get initials
function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

export default function Faculty() {
  return (
    <>
      <SEO
        title="Faculty — Demo School Website"
        description="Sample faculty profiles for demonstration only. Replace with verified, consented information before any real use."
        canonicalPath="/faculty"
        ogImage="/images/photo-1726390424945-6c4a40aa8ec6.avif"
      />
      
      <PageHero
        eyebrow="Our Team"
        title="Meet the Educators"
        subtitle="The profiles below are placeholders and do not represent real individuals."
        breadcrumb="Faculty"
        imageSrc="/images/photo-1726390424945-6c4a40aa8ec6.avif"
        imageAlt="Library and learning space"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="mx-auto max-w-3xl text-center mb-16 animate-fade-in-up">
            <SectionTitle
              eyebrow="Dedicated Professionals"
              title="Passionate about teaching"
              description="Our faculty members bring a wealth of experience and a commitment to student success."
              align="center"
            />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {faculty.map((member, i) => (
              <article
                key={member.name}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-gold/40 hover:shadow-xl animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Top decorative accent */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-gold to-brand-gold-dark transition-transform duration-500 group-hover:scale-x-100"
                />

                {/* Avatar Monogram */}
                <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand-navy to-brand-navy-light font-serif text-3xl font-bold text-brand-gold shadow-lg transition-transform duration-500 group-hover:scale-110">
                  {getInitials(member.name)}
                  {/* Small department badge */}
                  <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold text-white shadow-sm ring-4 ring-white">
                    <Star size={12} className="fill-current" aria-hidden="true" />
                  </span>
                </div>

                {/* Info */}
                <div className="text-center">
                  <h2 className="font-serif text-xl font-semibold text-brand-navy">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-gold">
                    {member.role}
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-gray-500">
                    <BookOpen size={12} aria-hidden="true" />
                    {member.department} Dept.
                  </div>
                </div>

                {/* Bio */}
                <p className="mt-4 text-center text-sm leading-relaxed text-gray-600">
                  {member.bio}
                </p>

                {/* Hover Contact Action */}
                <div className="mt-6 flex justify-center border-t border-gray-100 pt-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <button type="button" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-gold">
                    <Mail size={16} aria-hidden="true" /> Contact
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Warning / Disclaimer */}
          <div className="mt-16 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-start gap-4">
              <ShieldAlert size={24} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-lg font-semibold text-amber-900">Placeholder Profiles</h3>
                <p className="mt-1 text-sm leading-relaxed text-amber-800">
                  All faculty profiles on this page are placeholders for demonstration purposes. They do not represent real individuals, roles, or biographies. Before any real-world use, replace this data with consented, verified information from the school.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}