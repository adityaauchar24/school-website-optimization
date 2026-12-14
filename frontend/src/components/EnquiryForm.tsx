import { useState, type FormEvent } from 'react';
import { Loader2, CheckCircle2, AlertCircle, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { classOptions } from '../data/siteData';
import { useEnquiry } from '../hooks/useEnquiry';

interface FormData {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  classApplying: string;
  message: string;
  website: string; // honeypot
}

const initialData: FormData = {
  parentName: '',
  email: '',
  phone: '',
  studentName: '',
  classApplying: '',
  message: '',
  website: '',
};

const trustPoints = [
  { icon: ShieldCheck, text: 'Your phone number is hashed at rest — never stored in plain text.' },
  { icon: Sparkles, text: 'A member of our admissions team responds within one working day.' },
];

export default function EnquiryForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const { status, error, fieldErrors, send, reset } = useEnquiry();

  function validate(): boolean {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (!formData.parentName.trim()) next.parentName = 'Parent name is required.';
    if (!formData.email.trim()) next.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = 'Enter a valid email.';
    if (!formData.phone.trim()) next.phone = 'Phone is required.';
    else if (!/^[+\d][\d\s-]{7,19}$/.test(formData.phone)) next.phone = 'Enter a valid phone.';
    if (!formData.studentName.trim()) next.studentName = "Student's name is required.";
    if (!formData.classApplying) next.classApplying = 'Select a class.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    const result = await send({
      parentName: formData.parentName,
      email: formData.email,
      phone: formData.phone,
      studentName: formData.studentName,
      classApplying: formData.classApplying,
      message: formData.message,
      website: formData.website,
    });
    if (result) setFormData(initialData);
  }

  function handleChange(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  const fieldError = (name: keyof FormData) => errors[name] ?? fieldErrors[name]?.[0];

  if (status === 'success') {
    return (
      <div
        role="status"
        className="relative overflow-hidden rounded-3xl border border-green-200 bg-gradient-to-br from-green-50 via-white to-emerald-50 p-10 text-center shadow-sm animate-fade-in-up"
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="text-green-600" size={36} aria-hidden="true" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-green-900 sm:text-3xl">
          Thank you — your enquiry is on its way
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-green-800">
          Our admissions team has been notified and will reach out within one working day.
          This is a demonstration backend; no real school is monitoring this inbox.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-0 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm lg:grid-cols-5">
      <aside
        aria-hidden="true"
        className="relative hidden lg:col-span-2 lg:flex lg:flex-col lg:justify-between lg:bg-brand-navy lg:p-8 lg:text-white"
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: 'url("/images/photo-1726390424945-6c4a40aa8ec6.avif")', backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/95 via-brand-navy/80 to-brand-navy/60" />

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
            Admissions Enquiry
          </p>
          <h2 className="mt-3 font-serif text-2xl font-bold leading-snug">
            Begin your daughter&rsquo;s journey with us
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-200">
            Tell us a little about your family and the grade you&rsquo;re considering. Our team will
            guide you through the next steps personally.
          </p>
        </div>

        <ul className="relative mt-8 space-y-4">
          {trustPoints.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-sm text-gray-100">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10">
                <Icon size={15} className="text-brand-gold" aria-hidden="true" />
              </span>
              <span className="leading-relaxed">{text}</span>
            </li>
          ))}
        </ul>
      </aside>

      <div className="p-6 sm:p-8 lg:col-span-3 lg:p-10">
        <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-busy={status === 'loading'}>
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={(e) => handleChange('website', e.target.value)}
            />
          </div>

          <div className="lg:hidden">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
              Admissions Enquiry
            </p>
            <h2 className="mt-2 font-serif text-xl font-bold text-brand-navy">
              Begin your daughter&rsquo;s journey with us
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {([
              ['parentName', 'Parent / Guardian Name', 'text', 'Jane Doe', 'name'],
              ['email', 'Email Address', 'email', 'jane@example.com', 'email'],
              ['phone', 'Phone Number', 'tel', '+91 98765 43210', 'tel'],
              ['studentName', "Student's Name", 'text', 'Aanya Doe', 'name'],
            ] as const).map(([name, label, type, placeholder, autoComplete]) => {
              const err = fieldError(name);
              return (
                <div key={name}>
                  <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-gray-700">
                    {label} <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id={name}
                    name={name}
                    type={type}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={(e) => handleChange(name, e.target.value)}
                    aria-invalid={!!err}
                    aria-describedby={err ? `${name}-error` : undefined}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:outline-none focus:ring-2 ${
                      err
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 focus:border-brand-navy focus:ring-brand-navy/20'
                    }`}
                  />
                  {err && (
                    <p id={`${name}-error`} className="mt-1.5 text-xs text-red-600">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div>
            <label htmlFor="classApplying" className="mb-1.5 block text-sm font-medium text-gray-700">
              Class Applying For <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id="classApplying"
              name="classApplying"
              value={formData.classApplying}
              onChange={(e) => handleChange('classApplying', e.target.value)}
              aria-invalid={!!fieldError('classApplying')}
              aria-describedby={fieldError('classApplying') ? 'classApplying-error' : undefined}
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-gray-900 transition focus:outline-none focus:ring-2 ${
                fieldError('classApplying')
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-gray-300 focus:border-brand-navy focus:ring-brand-navy/20'
              }`}
            >
              <option value="">Select a class</option>
              {classOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            {fieldError('classApplying') && (
              <p id="classApplying-error" className="mt-1.5 text-xs text-red-600">
                {fieldError('classApplying')}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-gray-700">
              Message <span className="text-gray-400">(optional)</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Anything you'd like us to know — preferred start date, interests, questions…"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              className="w-full resize-y rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
            />
          </div>

          {status === 'error' && error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-navy/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  <Send size={16} aria-hidden="true" />
                  Submit Enquiry
                </>
              )}
            </button>
            <p className="text-xs text-gray-500">
              Fields marked <span className="text-red-600">*</span> are required.
            </p>
          </div>

          <p className="text-xs leading-relaxed text-gray-500">
            By submitting, you consent to your enquiry being stored for follow-up. Phone numbers are
            hashed at rest. See our{' '}
            <a href="/privacy" className="font-medium text-brand-navy underline decoration-brand-gold/60 underline-offset-2 hover:text-brand-gold">
              privacy notice
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}