import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import FeatureCard from '../components/FeatureCard';
import StatsBar from '../components/StatsBar';
import Testimonials from '../components/Testimonials';
import AboutIntro from '../components/AboutIntro';
import { features, schoolInfo } from '../data/siteData';

export default function Home() {
  return (
    <>
      <SEO
        title="Ecole Globale Demo — Girls' Boarding School Website"
        description="A performance- and SEO-optimised React demonstration inspired by a Dehradun girls' boarding school. Not affiliated with the school."
        canonicalPath="/"
        ogImage="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
      />

      <Hero
        title="A Demonstration Website for a Girls' Boarding School in Dehradun"
        subtitle="This React application is an internship assignment inspired by the public information architecture of Ecole Globale International Girls' School. It is not affiliated with the school."
        imageSrc="/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg"
        imageAlt="Illustrative campus view used as a placeholder hero image"
      />

      <StatsBar />

      <AboutIntro />

      {/* Features Section */}
      <section className="bg-brand-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="What This Demo Covers"
            title="Core Areas of the Assignment"
            description="The implementation focuses on the improvement areas specified in the brief: speed, technical SEO, on-page SEO, responsive design, accessibility and Core Web Vitals readiness."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                href={feature.href}
                imageSrc={feature.imageSrc}
                imageAlt={`Illustration for ${feature.title}`}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Bottom CTA Section */}
      <section className="relative overflow-hidden bg-brand-navy py-20 sm:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/photo-1727926498576-d2dd095aa117.avif"
            alt=""
            className="h-full w-full object-cover opacity-20"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/50" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 animate-fade-in-up">
          <span className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-gold backdrop-blur-sm">
            <Sparkles size={12} aria-hidden="true" />
            Ready to explore?
          </span>
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Experience the future of learning
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            Use the contact page to try the validated enquiry form. Submissions go to the demo backend.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-gold px-8 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-brand-gold-dark hover:shadow-xl"
            >
              Start Your Enquiry
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              View Admissions
            </Link>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:flex-row sm:items-center">
            <ShieldAlert size={24} className="shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-amber-900">Important Notice</h3>
              <p className="mt-1 text-sm leading-relaxed text-amber-800">
                {schoolInfo.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}