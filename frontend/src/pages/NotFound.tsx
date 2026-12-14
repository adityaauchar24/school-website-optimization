import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Search, Compass } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="404 — Page Not Found"
        description="The page you are looking for does not exist."
        canonicalPath="/404"
        robots={['noindex', 'nofollow']}
      />
      
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-brand-navy px-4 py-20 text-center">
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0" aria-hidden="true">
          {/* Faint grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          {/* Ambient glow orbs */}
          <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-brand-gold/10 blur-3xl" />
          <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-brand-sage/15 blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-2xl animate-fade-in-up">
          
          {/* Animated 404 */}
          <div className="relative mx-auto mb-8 flex justify-center">
            <span className="font-serif text-[120px] font-bold leading-none tracking-tighter text-white/5 sm:text-[180px]">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-brand-gold/10 backdrop-blur-sm ring-1 ring-brand-gold/30">
                <Compass size={48} className="text-brand-gold animate-pulse-soft" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Text Content */}
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Lost in the halls?
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-gray-300">
            The page you're looking for doesn't exist, was removed, or is temporarily unavailable. Let's get you back on track.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-gold px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-brand-gold-dark hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              <Home size={18} aria-hidden="true" />
              Back to Home
            </Link>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <ArrowLeft size={18} aria-hidden="true" />
              Go Back
            </button>
          </div>

          {/* Helpful Links */}
          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Popular Destinations
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-gray-300">
              <Link to="/about" className="hover:text-brand-gold hover:underline">About Us</Link>
              <span className="text-gray-600">•</span>
              <Link to="/admissions" className="hover:text-brand-gold hover:underline">Admissions</Link>
              <span className="text-gray-600">•</span>
              <Link to="/contact" className="hover:text-brand-gold hover:underline">Contact</Link>
              <span className="text-gray-600">•</span>
              <Link to="/faq" className="hover:text-brand-gold hover:underline">FAQ</Link>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}