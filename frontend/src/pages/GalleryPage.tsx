import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import Gallery from '../components/Gallery';
import { ShieldAlert, Image as ImageIcon, Sparkles } from 'lucide-react';

export default function GalleryPage() {
  return (
    <>
      <SEO
        title="Gallery — Demo School Website"
        description="Placeholder gallery images demonstrating layout and lazy loading. Not real school photographs."
        canonicalPath="/gallery"
        ogImage="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
      />
      
      <PageHero
        eyebrow="Visual Tour"
        title="Campus Gallery"
        subtitle="Illustrative placeholders — not real school photographs."
        breadcrumb="Gallery"
        imageSrc="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
        imageAlt="Campus establishing shot"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Intro Section */}
          <div className="mx-auto max-w-3xl text-center mb-16 animate-fade-in-up">
            <SectionTitle
              eyebrow="Explore the Grounds"
              title="A glimpse of campus life"
              description="Browse through our gallery to see the learning spaces, residential areas, and sports facilities. Note: these are placeholder images for demonstration."
              align="center"
            />
          </div>

          {/* Gallery Container */}
          <div className="relative rounded-3xl border border-gray-200 bg-white p-4 shadow-xl sm:p-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            {/* Decorative background element */}
            <div className="absolute -inset-4 rounded-3xl bg-brand-gold/5 blur-2xl" aria-hidden="true" />
            
            <div className="relative overflow-hidden rounded-2xl bg-gray-50">
              <Gallery />
            </div>
          </div>

          {/* Warning / Disclaimer */}
          <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-start gap-4">
              <ShieldAlert size={24} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-lg font-semibold text-amber-900">Placeholder Images</h3>
                <p className="mt-1 text-sm leading-relaxed text-amber-800">
                  The images displayed in this gallery are illustrative placeholders sourced from stock photo libraries. They do not depict the actual Ecole Globale campus, students, or facilities. Before any real-world use, replace these with licensed photographs of the actual school.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}