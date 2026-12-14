import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import { Calendar, Clock, MapPin, ShieldAlert, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Event {
  date: string;
  title: string;
  description: string;
  category: 'Sports' | 'Academic' | 'Cultural' | 'Community';
}

// SAMPLE DATA — placeholder events
const events: Event[] = [
  { date: 'TBA', title: 'Annual Sports Day', description: 'Placeholder event. Date and details to be confirmed.', category: 'Sports' },
  { date: 'TBA', title: 'Science Exhibition', description: 'Placeholder event. Date and details to be confirmed.', category: 'Academic' },
  { date: 'TBA', title: 'Cultural Festival', description: 'Placeholder event. Date and details to be confirmed.', category: 'Cultural' },
  { date: 'TBA', title: 'Parent–Teacher Meeting', description: 'Placeholder event. Date and details to be confirmed.', category: 'Community' },
];

export default function Events() {
  return (
    <>
      <SEO
        title="Events — Demo School Website"
        description="Sample upcoming events for demonstration. All dates and details are placeholders."
        canonicalPath="/events"
        ogImage="/images/photo-1727926498576-d2dd095aa117.avif"
      />
      
      <PageHero
        eyebrow="School Calendar"
        title="Upcoming Events"
        subtitle="Stay updated with the latest activities and important dates."
        breadcrumb="Events"
        imageSrc="/images/photo-1727926498576-d2dd095aa117.avif"
        imageAlt="Open campus grounds"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="mb-12 flex flex-col items-center text-center">
            <SectionTitle
              eyebrow="What's happening"
              title="Mark your calendar"
              description="These are placeholder events for demonstration purposes. Real dates and details will be published here."
              align="center"
            />
          </div>

          <div className="space-y-6">
            {events.map((event, i) => (
              <div
                key={event.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/40 hover:shadow-xl sm:flex-row animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Left: Date Block */}
                <div className="flex w-full shrink-0 flex-col items-center justify-center bg-brand-navy p-6 text-white sm:w-40 sm:border-r sm:border-white/10">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                    Date
                  </span>
                  <span className="mt-1 font-serif text-3xl font-bold">
                    {event.date}
                  </span>
                </div>

                {/* Right: Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-gold/10 px-2.5 py-1 text-xs font-semibold text-brand-gold">
                      <Calendar size={12} aria-hidden="true" />
                      {event.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Clock size={12} aria-hidden="true" />
                      Time TBA
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <MapPin size={12} aria-hidden="true" />
                      Campus
                    </span>
                  </div>
                  
                  <h2 className="font-serif text-xl font-semibold text-brand-navy">
                    {event.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {event.description}
                  </p>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                    <span className="text-sm font-semibold text-gray-400 group-hover:text-brand-gold transition-colors duration-300">
                      Details coming soon
                    </span>
                  </div>
                </div>
                
                {/* Decorative gold line on left edge for hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-gold transition-transform duration-300 group-hover:scale-y-100"
                />
              </div>
            ))}
          </div>

          {/* Warning / Disclaimer */}
          <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <ShieldAlert size={24} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-amber-900">Placeholder Calendar</h3>
                  <p className="mt-1 text-sm leading-relaxed text-amber-800">
                    All events currently show "TBA" as dates. This page demonstrates the layout and structure.
                  </p>
                </div>
              </div>
              <Link
                to="/contact"
                className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-amber-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-950"
              >
                Contact Us <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}