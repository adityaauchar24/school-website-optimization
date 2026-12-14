import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Phone,
  ArrowRight,
  ChevronDown,
  Search,
  Sparkles,
  Command as CommandIcon,
  Info,
  GraduationCap,
  Users,
  Heart,
  Trophy,
  Home as HomeIcon,
  BookOpen,
  Calendar,
  HelpCircle,
  Image as ImageIcon,
  Shield,
  type LucideIcon,
} from 'lucide-react';
import { schoolInfo } from '../data/siteData';

interface NavGroup {
  label: string;
  items: { to: string; label: string; icon: LucideIcon; description?: string }[];
}

const navGroups: NavGroup[] = [
  {
    label: 'About',
    items: [
      { to: '/about', label: 'About Us', icon: Info, description: 'Purpose of this demo' },
      { to: '/faculty', label: 'Faculty', icon: Users, description: 'Educators (placeholders)' },
      { to: '/gallery', label: 'Gallery', icon: ImageIcon, description: 'Campus photos' },
    ],
  },
  {
    label: 'Academics',
    items: [
      { to: '/academics', label: 'Academics', icon: BookOpen, description: 'CBSE & Cambridge' },
      { to: '/admissions', label: 'Admissions', icon: GraduationCap, description: 'Grade IV–XII' },
      { to: '/events', label: 'Events', icon: Calendar, description: 'Upcoming dates' },
    ],
  },
  {
    label: 'Life',
    items: [
      { to: '/campus', label: 'Campus', icon: HomeIcon, description: '40-acre grounds' },
      { to: '/boarding', label: 'Boarding', icon: Heart, description: 'Residential life' },
      { to: '/activities', label: 'Sports & Activities', icon: Trophy, description: 'Co-curricular' },
    ],
  },
  {
    label: 'Connect',
    items: [
      { to: '/contact', label: 'Contact Us', icon: Phone, description: 'Reach the team' },
      { to: '/faq', label: 'FAQ', icon: HelpCircle, description: 'Common questions' },
      { to: '/privacy', label: 'Privacy', icon: Shield, description: 'Data notice' },
    ],
  },
];

const flatNav = navGroups.flatMap((g) => g.items);
const ANNOUNCEMENT_KEY = 'eg-announcement-dismissed-v1';

/* ---------------- Command palette ---------------- */

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return flatNav;
    return flatNav.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.description ?? '').toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((i) => (i + 1) % Math.max(results.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((i) => (i - 1 + results.length) % Math.max(results.length, 1));
      } else if (e.key === 'Enter' && results[active]) {
        navigate(results[active].to);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, active, navigate, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-brand-navy/60 p-4 pt-[10vh] backdrop-blur-sm animate-nav-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-nav-slide"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3.5">
          <Search size={18} className="text-gray-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            placeholder="Jump to any page…"
            className="flex-1 bg-transparent text-sm text-brand-navy placeholder:text-gray-400 focus:outline-none"
          />
          <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-2xs font-medium text-gray-500 sm:inline">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-gray-500">No matches.</p>
          ) : (
            results.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.to}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => { navigate(item.to); onClose(); }}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    active === i ? 'bg-brand-gold/10' : 'hover:bg-gray-50'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      active === i ? 'bg-brand-gold text-white' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-medium text-brand-navy">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="block text-xs text-gray-500">
                        {item.description}
                      </span>
                    )}
                  </span>
                  {active === i && (
                    <ArrowRight size={14} className="text-brand-gold" aria-hidden="true" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Main navbar ---------------- */

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const location = useLocation();
  const groupTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(ANNOUNCEMENT_KEY) === '1';
      setAnnouncementVisible(!dismissed);
    } catch {
      setAnnouncementVisible(true);
    }
  }, []);

  const dismissAnnouncement = useCallback(() => {
    setAnnouncementVisible(false);
    try {
      localStorage.setItem(ANNOUNCEMENT_KEY, '1');
    } catch {
      /* no-op */
    }
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, pct)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setOpenGroup(null);
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!openGroup) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-mega-menu]')) setOpenGroup(null);
    };
    window.addEventListener('mousedown', onClick);
    return () => window.removeEventListener('mousedown', onClick);
  }, [openGroup]);

  const handleGroupEnter = (label: string) => {
    if (groupTimer.current) window.clearTimeout(groupTimer.current);
    setOpenGroup(label);
  };

  const handleGroupLeave = () => {
    if (groupTimer.current) window.clearTimeout(groupTimer.current);
    groupTimer.current = window.setTimeout(() => setOpenGroup(null), 150);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Announcement strip — same insets so its content aligns with header */}
      {announcementVisible && (
        <div className="relative z-50 bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-navy text-white animate-nav-slide">
          <div className="mx-auto flex max-w-none items-center justify-between gap-3 px-6 py-1.5 sm:px-8 lg:pl-[18rem] lg:pr-12 xl:pr-[12rem]">
            <p className="group flex items-center gap-2 text-xs sm:text-sm">
              <Sparkles size={13} className="text-brand-gold animate-pulse-soft" aria-hidden="true" />
              <span className="text-white/90">
                Admissions open for Grade IV–XII ·{' '}
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-0.5 font-semibold text-brand-gold underline-offset-2 hover:underline"
                >
                  Learn more
                  <ArrowRight
                    size={11}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </span>
            </p>
            <button
              type="button"
              onClick={dismissAnnouncement}
              aria-label="Dismiss announcement"
              className="rounded p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <X size={13} />
            </button>
          </div>
        </div>
      )}

      {/*
        Main header.
        lg (1024px+): 18rem (288px ≈ 3 inches) left inset, 3rem (48px) right inset
        xl (1280px+): left stays 288px, right grows to 12rem (192px ≈ 2 inches)
        Below lg: 24–32px padding on both sides
      */}
      <header
        className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'border-brand-navy/10 shadow-md' : 'border-brand-navy/5 shadow-sm'
        }`}
      >
        <div
          className={`mx-auto flex max-w-none items-center justify-between px-6 py-3.5 transition-all duration-300 sm:px-8 sm:py-4 lg:pl-[14rem] lg:pr-12 xl:pr-[12rem] ${
            scrolled ? 'lg:py-2.5' : ''
          }`}
        >
          {/* ==================== LOGO ==================== */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3 focus:outline-none focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-4"
            aria-label="Ecole Globale — Home"
          >
            <span className="relative flex shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-xl bg-gradient-to-br from-brand-gold via-brand-gold-light to-brand-gold-dark opacity-80 transition-all duration-300 group-hover:opacity-100 ${
                  scrolled ? 'h-10 w-10' : 'h-12 w-12'
                }`}
              />
              <span
                className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-navy to-brand-navy-light shadow-md ring-1 ring-white/10 transition-all duration-300 group-hover:ring-brand-gold/40 ${
                  scrolled ? 'h-9 w-9' : 'h-11 w-11'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:animate-crest-shine group-hover:opacity-100"
                />
                <span
                  className={`relative font-serif font-bold leading-none text-brand-gold-light transition-all duration-300 group-hover:-rotate-2 ${
                    scrolled ? 'text-lg' : 'text-xl'
                  }`}
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                  aria-hidden="true"
                >
                  E
                </span>
              </span>
            </span>

            <span className="flex flex-col leading-none">
              <span
                className={`font-serif font-semibold text-brand-navy transition-all duration-300 ${
                  scrolled ? 'text-[17px]' : 'text-lg sm:text-[21px]'
                }`}
                style={{ letterSpacing: '-0.01em' }}
              >
                {schoolInfo.shortName}
              </span>
              <span
                className={`flex items-center gap-1.5 text-[9.5px] font-medium uppercase tracking-[0.22em] text-gray-500 transition-all duration-300 ${
                  scrolled ? 'hidden opacity-0' : 'mt-1 opacity-100'
                }`}
              >
                <span>Dehradun</span>
                <span aria-hidden="true" className="text-brand-gold/60">◆</span>
                <span>Est. CBSE</span>
              </span>
            </span>
          </Link>

          {/* ==================== RIGHT SIDE: nav + actions ==================== */}
          <div className="flex items-center gap-6">
            <nav
              className="hidden items-center gap-0.5 xl:flex"
              aria-label="Main navigation"
            >
              <NavLink
                to="/"
                end
                className="group relative rounded px-3.5 py-2 text-[15px] font-medium text-gray-700 transition-colors hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
              >
                {({ isActive }) => (
                  <span className="flex flex-col items-center">
                    Home
                    <span
                      aria-hidden="true"
                      className={`mt-1 h-[2px] w-full rounded-full bg-brand-gold transition-all duration-300 ${
                        isActive
                          ? 'scale-x-100 opacity-100'
                          : 'scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-40'
                      }`}
                    />
                  </span>
                )}
              </NavLink>

              {navGroups.map((group) => {
                const isOpen = openGroup === group.label;
                const groupActive = group.items.some((i) => i.to === location.pathname);

                return (
                  <div
                    key={group.label}
                    data-mega-menu
                    className="relative"
                    onMouseEnter={() => handleGroupEnter(group.label)}
                    onMouseLeave={handleGroupLeave}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenGroup(isOpen ? null : group.label)}
                      className={`group relative flex items-center gap-1 rounded px-3.5 py-2 text-[15px] font-medium transition-colors hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 ${
                        groupActive ? 'text-brand-navy' : 'text-gray-700'
                      }`}
                    >
                      <span className="flex flex-col items-center">
                        {group.label}
                        <span
                          aria-hidden="true"
                          className={`mt-1 h-[2px] w-full rounded-full bg-brand-gold transition-all duration-300 ${
                            groupActive
                              ? 'scale-x-100 opacity-100'
                              : 'scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-40'
                          }`}
                        />
                      </span>
                      <ChevronDown
                        size={13}
                        aria-hidden="true"
                        className={`ml-0.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2 animate-nav-slide">
                        <div className="overflow-hidden rounded-xl border border-brand-navy/10 bg-white shadow-xl">
                          <ul className="p-2">
                            {group.items.map((item) => {
                              const Icon = item.icon;
                              const active = item.to === location.pathname;
                              return (
                                <li key={item.to}>
                                  <NavLink
                                    to={item.to}
                                    className={`flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${
                                      active ? 'bg-brand-gold/10' : 'hover:bg-brand-cream'
                                    }`}
                                  >
                                    <span
                                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                        active
                                          ? 'bg-brand-gold text-white'
                                          : 'bg-brand-cream-dark text-brand-navy'
                                      }`}
                                    >
                                      <Icon size={15} aria-hidden="true" />
                                    </span>
                                    <span className="flex-1">
                                      <span className="block text-sm font-semibold text-brand-navy">
                                        {item.label}
                                      </span>
                                      {item.description && (
                                        <span className="block text-xs text-gray-500">
                                          {item.description}
                                        </span>
                                      )}
                                    </span>
                                  </NavLink>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <span
              aria-hidden="true"
              className="hidden h-7 w-px bg-gray-200 xl:block"
            />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-sm text-gray-600 transition-colors hover:border-brand-navy/30 hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 md:flex"
                aria-label="Open quick navigation (Ctrl K)"
              >
                <Search size={14} aria-hidden="true" />
                <span className="hidden lg:inline">Search</span>
                <kbd className="hidden items-center gap-0.5 rounded border border-gray-200 bg-brand-cream px-1.5 py-0.5 text-2xs font-medium text-gray-500 lg:inline-flex">
                  <CommandIcon size={9} aria-hidden="true" />K
                </kbd>
              </button>

              <Link
                to="/admissions"
                className="group hidden items-center gap-1.5 rounded-full bg-gradient-to-br from-brand-navy to-brand-navy-light px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-navy/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 sm:inline-flex"
              >
                Apply Now
                <ArrowRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

              <button
                type="button"
                className="rounded-lg p-2 text-brand-navy transition-colors hover:bg-brand-cream xl:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold-dark shadow-[0_0_8px_rgba(201,154,46,0.5)] transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </header>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col bg-brand-cream xl:hidden animate-nav-fade"
        >
          <div className="flex items-center justify-between border-b border-brand-navy/10 bg-white px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-gold via-brand-gold-light to-brand-gold-dark">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-brand-navy to-brand-navy-light font-serif text-sm font-bold text-brand-gold-light">
                  E
                </span>
              </span>
              <span className="font-serif text-lg font-semibold text-brand-navy">
                {schoolInfo.shortName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-2 text-brand-navy hover:bg-brand-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-4">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `mb-2 flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-navy text-white'
                    : 'bg-white text-brand-navy hover:bg-gray-50'
                }`
              }
            >
              Home
              <HomeIcon size={16} aria-hidden="true" />
            </NavLink>

            {navGroups.map((group, gi) => (
              <div
                key={group.label}
                className="mb-3 overflow-hidden rounded-xl border border-brand-navy/10 bg-white animate-nav-slide"
                style={{ animationDelay: `${gi * 40}ms` }}
              >
                <p className="border-b border-brand-navy/5 px-4 py-2 text-2xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  {group.label}
                </p>
                <ul>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.to}>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 text-base font-medium transition-colors ${
                              isActive
                                ? 'bg-brand-gold/10 text-brand-navy'
                                : 'text-gray-700 hover:bg-brand-cream'
                            }`
                          }
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-cream-dark text-brand-navy">
                            <Icon size={15} aria-hidden="true" />
                          </span>
                          <span className="flex-1">{item.label}</span>
                          <ArrowRight size={14} className="text-gray-300" aria-hidden="true" />
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="space-y-2 border-t border-brand-navy/10 bg-white px-4 py-4">
            <button
              type="button"
              onClick={() => { setPaletteOpen(true); setOpen(false); }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <Search size={15} aria-hidden="true" /> Quick search
            </button>
            <a
              href={`tel:${schoolInfo.phone.replace(/[^+\d]/g, '')}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <Phone size={15} aria-hidden="true" /> Call admissions
            </a>
            <Link
              to="/admissions"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-brand-navy to-brand-navy-light px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              Apply Now <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}