import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUp, ArrowRight } from 'lucide-react';
import { schoolInfo, navLinks } from '../data/siteData';
import Newsletter from './Newsletter';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const half = Math.ceil(navLinks.length / 2);
  const navColumns = [navLinks.slice(0, half), navLinks.slice(half)];

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/10 bg-brand-navy text-gray-300">
      {/* Decorative gradient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-brand-sage/20 blur-3xl"
      />

      {/* Top accent line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-brand-navy via-brand-gold to-brand-sage"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
              aria-label="Home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-gold to-amber-700 font-serif text-lg font-bold text-white shadow-sm">
                E
              </span>
              <span className="font-serif text-lg font-semibold text-white">
                {schoolInfo.shortName}
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-gray-300">
              Demonstration website for a web development internship assignment.
              Not affiliated with the school.
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs leading-relaxed text-gray-400">
                <strong className="font-semibold text-gray-200">Disclaimer:</strong>{' '}
                {schoolInfo.disclaimer}
              </p>
            </div>
          </div>

          {/* Pages — two compact columns */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-2 lg:col-span-3"
          >
            <h3 className="col-span-2 text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            {navColumns.map((column, colIdx) => (
              <ul key={colIdx} className="space-y-2">
                {column.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1.5 text-sm text-gray-300 transition-colors hover:text-brand-gold focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-brand-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                    >
                      <ArrowRight
                        size={12}
                        aria-hidden="true"
                        className="-ml-3 opacity-0 transition-all duration-200 group-hover:ml-0 group-hover:opacity-100"
                      />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                <span className="leading-relaxed">{schoolInfo.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${schoolInfo.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-2 text-gray-300 transition-colors hover:text-brand-gold focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-brand-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  <Phone size={16} className="shrink-0 text-brand-gold" aria-hidden="true" />
                  <span>{schoolInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${schoolInfo.email}`}
                  className="flex items-center gap-2 break-all text-gray-300 transition-colors hover:text-brand-gold focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-brand-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  <Mail size={16} className="shrink-0 text-brand-gold" aria-hidden="true" />
                  <span>{schoolInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Newsletter
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-gray-400">
              Demo subscription — stored in the backend newsletter table.
              No real emails are sent.
            </p>
            <div className="mt-4">
              <Newsletter />
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Demo project. Built for educational purposes only.
          </p>
          <div className="flex items-center gap-5 text-xs">
            <Link
              to="/privacy"
              className="text-gray-400 transition-colors hover:text-white focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-brand-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              Privacy Notice
            </Link>
            <Link
              to="/faq"
              className="text-gray-400 transition-colors hover:text-white focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-brand-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              FAQ
            </Link>
            <span className="text-gray-500">Not affiliated</span>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold text-white shadow-lg transition-all duration-300 hover:bg-amber-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </footer>
  );
}