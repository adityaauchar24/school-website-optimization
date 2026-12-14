import { useEffect } from 'react';

/* ---------------- Types ---------------- */

type RobotsDirective =
  | 'index'
  | 'noindex'
  | 'follow'
  | 'nofollow'
  | 'noarchive'
  | 'nosnippet';

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface SEOProps {
  /** Page title. Used for <title>, og:title, twitter:title. */
  title: string;
  /** Meta description. Used for description, og:description, twitter:description. */
  description: string;
  /** Path relative to the site root (e.g. "/about"). Appended to SITE_URL for canonical + og:url. */
  canonicalPath?: string;
  /** Absolute or site-relative URL to a social image. Relative paths are auto-prefixed with SITE_URL. */
  ogImage?: string;
  /** Alt text for the social image. */
  ogImageAlt?: string;
  /** Open Graph type. */
  ogType?: 'website' | 'article' | 'profile';
  /** Robots directives. Defaults to ['index', 'follow']. */
  robots?: RobotsDirective[];
  /** Twitter @handle for the site (e.g. "@ecoleglobale"). */
  twitterSite?: string;
  /** Twitter @handle for the author. */
  twitterCreator?: string;
  /** Optional breadcrumb trail. Renders JSON-LD BreadcrumbList. */
  breadcrumbs?: BreadcrumbItem[];
  /** Optional FAQ items. Renders JSON-LD FAQPage. */
  faq?: FAQItem[];
  /** Optional additional JSON-LD objects to inject as an @graph. */
  structuredData?: Record<string, unknown>[];
}

/* ---------------- Helpers ---------------- */

const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined) ??
  'https://your-demo-domain.example';

const SITE_NAME = 'Ecole Globale';

const DATA_ATTR = 'data-seo';

function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = SITE_URL.replace(/\/+$/, '');
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${path}`;
}

function ensureMeta(
  attr: 'name' | 'property',
  key: string,
  content: string | undefined
) {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    el.setAttribute(DATA_ATTR, 'true');
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function ensureLink(
  rel: string,
  href: string,
  extra?: Record<string, string>
) {
  let el = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]${extra ? Object.entries(extra).map(([k, v]) => `[${k}="${v}"]`).join('') : ''}`
  );
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    el.setAttribute(DATA_ATTR, 'true');
    if (extra) {
      Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeTag(el: Element | null) {
  if (el && el.parentNode) el.parentNode.removeChild(el);
}

/* ---------------- Structured data helpers ---------------- */

function buildBreadcrumbLD(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

function buildFaqLD(items: FAQItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function buildWebSiteLD(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
  };
}

/* ---------------- Component ---------------- */

export default function SEO({
  title,
  description,
  canonicalPath = '/',
  ogImage,
  ogImageAlt,
  ogType = 'website',
  robots = ['index', 'follow'],
  twitterSite,
  twitterCreator,
  breadcrumbs,
  faq,
  structuredData,
}: SEOProps) {
  useEffect(() => {
    if (typeof document === 'undefined' || !document.head) return;

    const canonicalUrl = absoluteUrl(canonicalPath);
    const imageUrl = ogImage ? absoluteUrl(ogImage) : undefined;

    /* --- Core --- */
    document.title = title;

    ensureMeta('name', 'description', description);
    ensureMeta('name', 'robots', robots.join(', '));

    /* --- Canonical --- */
    ensureLink('canonical', canonicalUrl);

    /* --- Open Graph --- */
    ensureMeta('property', 'og:site_name', SITE_NAME);
    ensureMeta('property', 'og:title', title);
    ensureMeta('property', 'og:description', description);
    ensureMeta('property', 'og:url', canonicalUrl);
    ensureMeta('property', 'og:type', ogType);
    if (imageUrl) {
      ensureMeta('property', 'og:image', imageUrl);
      ensureMeta('property', 'og:image:width', '1200');
      ensureMeta('property', 'og:image:height', '630');
      if (ogImageAlt) ensureMeta('property', 'og:image:alt', ogImageAlt);
    }

    /* --- Twitter --- */
    ensureMeta('name', 'twitter:card', 'summary_large_image');
    ensureMeta('name', 'twitter:title', title);
    ensureMeta('name', 'twitter:description', description);
    if (twitterSite) ensureMeta('name', 'twitter:site', twitterSite);
    if (twitterCreator) ensureMeta('name', 'twitter:creator', twitterCreator);
    if (imageUrl) {
      ensureMeta('name', 'twitter:image', imageUrl);
      if (ogImageAlt) ensureMeta('name', 'twitter:image:alt', ogImageAlt);
    }

    /* --- JSON-LD structured data --- */
    const ldBlocks: Record<string, unknown>[] = [buildWebSiteLD()];

    if (breadcrumbs && breadcrumbs.length > 0) {
      ldBlocks.push(buildBreadcrumbLD(breadcrumbs));
    }
    if (faq && faq.length > 0) {
      ldBlocks.push(buildFaqLD(faq));
    }
    if (structuredData && structuredData.length > 0) {
      ldBlocks.push(...structuredData);
    }

    // Inject each block as its own <script type="application/ld+json">
    const scripts = ldBlocks.map((block) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute(DATA_ATTR, 'true');
      script.textContent = JSON.stringify(block);
      document.head.appendChild(script);
      return script;
    });

    /* --- Cleanup on unmount --- */
    return () => {
      scripts.forEach(removeTag);
    };
  }, [
    title,
    description,
    canonicalPath,
    ogImage,
    ogImageAlt,
    ogType,
    robots,
    twitterSite,
    twitterCreator,
    breadcrumbs,
    faq,
    structuredData,
  ]);

  return null;
}