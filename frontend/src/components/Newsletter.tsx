import { useState, type FormEvent } from 'react';
import { Loader2, Mail, CheckCircle2, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
import { subscribeNewsletter } from '../lib/api';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const showInlineValidation = email.length > 0 && !isValidEmail;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidEmail) {
      setError('Please enter a valid email address.');
      setStatus('error');
      return;
    }
    setStatus('loading');
    setError(null);
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setError('Could not subscribe right now. Please try again.');
    }
  }

  function handleReset() {
    setStatus('idle');
    setError(null);
    setEmail('');
  }

  /* ---------- Success state ---------- */
  if (status === 'success') {
    return (
      <div
        role="status"
        className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-5 animate-fade-in-up"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 size={20} className="text-emerald-600" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-emerald-900">
              You&rsquo;re subscribed
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-emerald-800">
              Thanks for joining our demo newsletter. No real emails will be sent — this is a
              demonstration project.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-900 focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
            >
              Subscribe another email
              <ArrowRight size={12} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Form state ---------- */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-2.5"
      aria-busy={status === 'loading'}
    >
      {/* Eyebrow */}
      <div className="flex items-center gap-1.5 text-2xs font-semibold uppercase tracking-[0.15em] text-brand-gold">
        <Sparkles size={11} aria-hidden="true" />
        <span>Stay informed</span>
      </div>

      {/* Input + button */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <div className="relative flex-1">
          <Mail
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
              if (status === 'error') setStatus('idle');
            }}
            disabled={status === 'loading'}
            className={`w-full rounded-xl border bg-white/95 py-2.5 pl-10 pr-3 text-sm text-brand-navy placeholder:text-gray-400 transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-70 ${
              showInlineValidation || status === 'error'
                ? 'border-red-300 focus:border-red-400 focus:ring-red-200'
                : 'border-white/20 focus:border-brand-gold focus:ring-brand-gold/30'
            }`}
            aria-invalid={!!error || showInlineValidation}
            aria-describedby={error ? 'newsletter-error' : undefined}
          />
          {status === 'loading' && (
            <Loader2
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-brand-gold"
              aria-hidden="true"
            />
          )}
        </div>

        <button
          type="submit"
          disabled={status === 'loading' || !isValidEmail}
          className="group inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-gold px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand-gold"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              Subscribing…
            </>
          ) : (
            <>
              Subscribe
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </>
          )}
        </button>
      </div>

      {/* Error */}
      {status === 'error' && error && (
        <div
          id="newsletter-error"
          role="alert"
          className="flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50/80 px-3 py-2 text-xs text-red-700"
        >
          <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Inline validation hint (only when typing an invalid email) */}
      {showInlineValidation && status !== 'error' && (
        <p className="text-2xs text-red-300">
          Keep typing — that doesn&rsquo;t look like a valid email yet.
        </p>
      )}

      {/* Privacy note */}
      {!showInlineValidation && status !== 'error' && (
        <p className="text-2xs leading-relaxed text-gray-400">
          No spam. Unsubscribe anytime. This is a demo — no real emails are sent.
        </p>
      )}
    </form>
  );
}