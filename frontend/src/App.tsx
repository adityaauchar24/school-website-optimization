import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Loader2 } from 'lucide-react';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Academics = lazy(() => import('./pages/Academics'));
const Campus = lazy(() => import('./pages/Campus'));
const Boarding = lazy(() => import('./pages/Boarding'));
const Activities = lazy(() => import('./pages/Activities'));
const Admissions = lazy(() => import('./pages/Admissions'));
const Contact = lazy(() => import('./pages/Contact'));
const Faculty = lazy(() => import('./pages/Faculty'));
const Events = lazy(() => import('./pages/Events'));
const FAQ = lazy(() => import('./pages/FAQ'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * ScrollToTop
 * Ensures the page scrolls to the top when navigating between routes.
 * Without this, clicking a footer link on the homepage would load the next page
 * at the exact same scroll depth.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant', // Use 'instant' to avoid smooth-scrolling all the way up on page change
    });
  }, [pathname]);

  return null;
}

/**
 * PageLoader
 * A premium, branded loading state that matches the site's aesthetic.
 */
function PageLoader() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-brand-cream px-4">
      <div className="relative flex h-20 w-20 items-center justify-center">
        {/* Pulsing background circle */}
        <div className="absolute inset-0 animate-ping rounded-full bg-brand-gold/20 opacity-75" />
        
        {/* Static circle with icon */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xl ring-1 ring-gray-100">
          <Loader2 size={28} className="animate-spin text-brand-navy" aria-hidden="true" />
        </div>
      </div>
      
      <p className="mt-8 animate-pulse text-sm font-semibold uppercase tracking-[0.2em] text-brand-navy/60">
        Loading
      </p>
    </div>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/campus" element={<Campus />} />
            <Route path="/boarding" element={<Boarding />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/events" element={<Events />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
}