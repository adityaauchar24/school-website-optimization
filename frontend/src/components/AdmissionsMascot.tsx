import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, X, Bell, MessageCircle } from 'lucide-react';

/**
 * Floating notification widget — bottom-right corner.
 * Shows a pulsing bell icon; click or hover expands a bubble with
 * the "Admissions open for Grade IV–XII" message and a Learn more link.
 * Dismissible; persists via localStorage.
 */
export default function AdmissionsMascot() {
  const [dismissed, setDismissed] = useState(false);
  const [open, setOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  useEffect(() => {
    try {
      if (localStorage.getItem('admissions-widget-dismissed') === '1') {
        setDismissed(true);
      }
    } catch {
      /* no-op */
    }
  }, []);

  useEffect(() => {
    if (dismissed) return;
    // Auto-open once after a short delay so users see it
    const t = window.setTimeout(() => setOpen(true), 2500);
    return () => window.clearTimeout(t);
  }, [dismissed]);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem('admissions-widget-dismissed', '1');
    } catch {
      /* no-op */
    }
  };

  const handleOpen = () => {
    setOpen((v) => !v);
    setHasUnread(false);
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3"
      aria-live="polite"
      aria-atomic="true"
    >
      {/* -------- Expanded bubble -------- */}
      {open && (
        <div
          role="dialog"
          aria-label="Admissions notification"
          className="w-[320px] origin-bottom-right rounded-2xl border border-brand-gold/30 bg-white p-4 shadow-2xl animate-bubble-in"
        >
          {/* Top row */}
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gold to-brand-gold-dark text-white shadow-md">
              <GraduationCap size={20} aria-hidden="true" />
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-brand-navy">
                  Admissions Open
                </p>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">
                Now accepting applications for Grade IV–XII for the upcoming academic year.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss notification"
              className="rounded p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <X size={14} />
            </button>
          </div>

          {/* Footer */}
          <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-navy px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
            >
              Learn more →
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs font-medium text-gray-500 transition-colors hover:text-brand-navy"
            >
              Not now
            </button>
          </div>
        </div>
      )}

      {/* -------- Bell trigger button -------- */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label={open ? 'Close admissions notification' : 'Open admissions notification'}
        aria-expanded={open}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-navy to-brand-navy-light text-white shadow-xl ring-1 ring-white/10 transition-all duration-300 hover:scale-110 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
      >
        {/* Pulsing gold halo behind the button */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-brand-gold/40 animate-ping-slow"
        />
        {/* Inner static ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full ring-2 ring-brand-gold/50"
        />
        {/* Icon */}
        {open ? (
          <MessageCircle size={24} aria-hidden="true" className="relative z-10" />
        ) : (
          <Bell size={24} aria-hidden="true" className="relative z-10" />
        )}

        {/* Unread badge */}
        {hasUnread && !open && (
          <span
            className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-[10px] font-bold text-white shadow-sm ring-2 ring-white"
            aria-hidden="true"
          >
            1
          </span>
        )}

        {/* Tooltip on hover */}
        {!open && (
          <span
            className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-brand-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100"
            aria-hidden="true"
          >
            Admissions Open
          </span>
        )}
      </button>
    </div>
  );
}