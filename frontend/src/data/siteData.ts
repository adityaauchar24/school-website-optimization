import {
  Info,
  Users,
  Image as ImageIcon,
  BookOpen,
  GraduationCap,
  Calendar,
  Home as HomeIcon,
  Heart,
  Trophy,
  Phone,
  HelpCircle,
  Shield,
  GraduationCap as GradCap,
  Trees,
  BookOpenCheck,
  Layers,
  type LucideIcon,
} from 'lucide-react';

/* ============================================================
   1. School Info
   ============================================================ */

export const schoolInfo = {
  name: "Ecole Globale International Girls' School",
  shortName: "Ecole Globale",
  address: "Village Horawalla, Chakrata Road, Near Sahaspur, Dehradun, Uttarakhand 248197",
  phone: "+91-9557291888",
  email: "ecoleglobale@gmail.com",
  affiliation: "CBSE (Affiliation No. 3530348) and Cambridge International",
  admissionRange: "Grade IV to XII",
  campusSize: "Approximately 40 acres",
  disclaimer:
    "This is a demonstration website created for an internship assignment. It is not affiliated with, endorsed by, or operated by Ecole Globale International Girls' School. All school facts are drawn from publicly available information; testimonials and imagery are placeholders or sample content and should be replaced before any real use.",
} as const;

/* ============================================================
   2. Site Config (used by SEO and nav)
   ============================================================ */

export const siteConfig = {
  siteUrl: import.meta.env.VITE_SITE_URL ?? 'https://your-demo-domain.example',
  twitterHandle: '@ecoleglobale', // placeholder
  defaultOgImage: '/images/pexels-mohammad-rashid-raza-439663678-37145891.jpg',
} as const;

/* ============================================================
   3. Navigation — flat list for Footer
   ============================================================ */

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Academics", to: "/academics" },
  { label: "Campus", to: "/campus" },
  { label: "Boarding", to: "/boarding" },
  { label: "Sports", to: "/activities" },
  { label: "Admissions", to: "/admissions" },
  { label: "Faculty", to: "/faculty" },
  { label: "Events", to: "/events" },
  { label: "FAQ", to: "/faq" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

/* ============================================================
   4. Navigation — grouped (used by Navbar mega-menu)
   ============================================================ */

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  description?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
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

/* ============================================================
   5. Features (used on Home page)
   ============================================================ */

export const features = [
  {
    title: "Academic Programmes",
    description:
      "Dual curriculum pathways with CBSE and Cambridge International, supported by science, computer and innovation laboratories.",
    icon: "BookOpen",
    href: "/academics",
    imageSrc: "/images/photo-1726390424945-6c4a40aa8ec6.avif",
  },
  {
    title: "Campus & Facilities",
    description:
      "A 40-acre campus with library, auditorium, amphitheatre, infirmary, dining hall and extensive playing fields.",
    icon: "Building2",
    href: "/campus",
    imageSrc: "/images/photo-1779262477802-00c41a540b5e.avif",
  },
  {
    title: "Boarding Life",
    description:
      "Four-sharing boarding houses with structured routines, pastoral care, laundry facilities and secure communication with families.",
    icon: "Home",
    href: "/boarding",
    imageSrc: "/images/StockCake-Vintage_dormitory_life-3162706-standard.png",
  },
  {
    title: "Sports & Activities",
    description:
      "Swimming, shooting, tennis, horse riding, skating, martial arts, basketball, football and a wide co-curricular programme.",
    icon: "Trophy",
    href: "/activities",
    imageSrc: "/images/photo-1745778000988-5f9d9e94f88a.avif",
  },
] as const;

/* ============================================================
   6. Stats (used by StatsBar — the 5 big cards)
   ============================================================ */

export interface StatCard {
  value: string;
  label: string;
  subLabel: string;
  detail: string;
  icon: LucideIcon;
  href?: string;
}

export const stats: StatCard[] = [
  {
    value: 'IV–XII',
    label: 'Admission Range',
    subLabel: 'Grades offered',
    detail: 'Boarding available',
    icon: GradCap,
    href: '/admissions',
  },
  {
    value: '~40',
    label: 'Acre Campus',
    subLabel: 'Residential grounds',
    detail: 'Dehradun',
    icon: Trees,
    href: '/campus',
  },
  {
    value: 'CBSE',
    label: '+ Cambridge',
    subLabel: 'Dual curriculum',
    detail: 'Two pathways',
    icon: BookOpenCheck,
    href: '/academics',
  },
  {
    value: '8',
    label: 'Demo Pages',
    subLabel: 'Portfolio routes',
    detail: 'Home + 7 inner',
    icon: Layers,
    href: '/gallery',
  },
  {
    value: '20+',
    label: 'Faculty & Staff',
    subLabel: 'Dedicated team',
    detail: 'Pastoral care',
    icon: Users,
    href: '/faculty',
  },
];

/* ============================================================
   7. Testimonials (used on Home page)
   ============================================================ */

export const sampleTestimonials = [
  {
    quote:
      "Sample testimonial for demonstration only. Replace with a verified, consented testimonial before any real use.",
    author: "Placeholder Parent",
    role: "Parent, Grade 7",
  },
  {
    quote:
      "This testimonial is placeholder content. It does not represent a real person or a verified statement from the school.",
    author: "Placeholder Alumna",
    role: "Alumna",
  },
] as const;

/* ============================================================
   8. FAQ Items (used on FAQ page and for JSON-LD schema)
   ============================================================ */

export interface FAQItem {
  q: string;
  a: string;
}

export const faqItems: FAQItem[] = [
  {
    q: 'Is this the official school website?',
    a: 'No. This is a demonstration project built for a web development internship assignment. It is not affiliated with, endorsed by, or operated by any real school.',
  },
  {
    q: 'Where do the school facts on this site come from?',
    a: 'School name, address, contact details, affiliation and admission range are drawn from publicly available official pages. Facility descriptions come from the school’s public campus page. No internal or proprietary information is used.',
  },
  {
    q: 'How is the enquiry form stored?',
    a: 'Enquiries are stored in a SQLite database (PostgreSQL in production) with phone numbers hashed via bcrypt. No data leaves the deployment except an optional admin email notification if SMTP is configured.',
  },
  {
    q: 'How can I deploy this project?',
    a: 'The frontend deploys to Vercel or Netlify with the included config files. The backend deploys to Render, Railway, Fly.io or any Node host, with a managed PostgreSQL database attached.',
  },
];

/* ============================================================
   9. Faculty Members (used on Faculty page)
   ============================================================ */

export interface FacultyMember {
  name: string;
  role: string;
  bio: string;
}

export const facultyMembers: FacultyMember[] = [
  {
    name: 'Sample Faculty A',
    role: 'Head of Science',
    bio: 'Placeholder biography for demonstration. Replace with consented real content.',
  },
  {
    name: 'Sample Faculty B',
    role: 'Head of Mathematics',
    bio: 'Placeholder biography for demonstration. Replace with consented real content.',
  },
  {
    name: 'Sample Faculty C',
    role: 'Head of Languages',
    bio: 'Placeholder biography for demonstration. Replace with consented real content.',
  },
  {
    name: 'Sample Faculty D',
    role: 'Head of Sports',
    bio: 'Placeholder biography for demonstration. Replace with consented real content.',
  },
];

/* ============================================================
   10. Upcoming Events (used on Events page)
   ============================================================ */

export interface SchoolEvent {
  date: string;
  title: string;
  description: string;
}

export const upcomingEvents: SchoolEvent[] = [
  { date: 'TBA', title: 'Annual Sports Day', description: 'Placeholder event. Date and details to be confirmed.' },
  { date: 'TBA', title: 'Science Exhibition', description: 'Placeholder event. Date and details to be confirmed.' },
  { date: 'TBA', title: 'Cultural Festival', description: 'Placeholder event. Date and details to be confirmed.' },
  { date: 'TBA', title: 'Parent–Teacher Meeting', description: 'Placeholder event. Date and details to be confirmed.' },
];

/* ============================================================
   11. Enquiry form class options
   ============================================================ */

export const classOptions = [
  "Grade IV",
  "Grade V",
  "Grade VI",
  "Grade VII",
  "Grade VIII",
  "Grade IX",
  "Grade X",
  "Grade XI",
  "Grade XII",
] as const;