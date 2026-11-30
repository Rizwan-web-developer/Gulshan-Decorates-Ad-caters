import { BUSINESS_INFO, PageRoute } from '../data/siteData';

interface PageSeoMeta {
  title: string;
  description: string;
}

const PAGE_SEO: Record<PageRoute, PageSeoMeta> = {
  '/': {
    title: 'Gulshan Decorators & Caterers | Wedding Decorators & Catering in Karachi',
    description:
      'Luxury Pakistani wedding decoration, Mehndi & Walima setups, event management, and traditional catering in Gulshan-e-Iqbal, Karachi. Contact +92 313 2422049.',
  },
  '/about': {
    title: 'About Us | Gulshan Decorators & Caterers – Event Management Karachi',
    description:
      'Learn how Gulshan Decorators & Caterers combines bespoke wedding stage styling, floral concepts, and authentic Pakistani catering in Karachi.',
  },
  '/services': {
    title: 'Our Services | Wedding Stage Decoration & Catering Services Karachi',
    description:
      'Explore wedding decoration, Mehndi setups, Barat & Walima stages, Pakistani catering, birthday parties, and corporate event arrangements in Karachi.',
  },
  '/gallery': {
    title: 'Event Gallery | Stage, Floral & Catering Concepts – Karachi',
    description:
      'Browse sample wedding stage, Mehndi, Barat, Walima, floral entrance, and catering showcase concepts by Gulshan Decorators & Caterers.',
  },
  '/videos': {
    title: 'Video Showcase | Gulshan Decorators & Caterers Karachi',
    description:
      'Explore event transformation previews, stage setup highlights, and catering presentations from Gulshan Decorators & Caterers.',
  },
  '/events': {
    title: 'Our Events | Wedding, Mehndi, Walima & Family Celebrations Karachi',
    description:
      'Discover editorial event experiences crafted for weddings, Mehndi nights, Barat & Walima receptions, birthdays, and family gatherings in Karachi.',
  },
  '/contact': {
    title: `Contact Us | ${BUSINESS_INFO.name} – Gulshan-e-Iqbal, Karachi`,
    description:
      'Visit Shop #1, Memon Arcade, Gulshan 13-B, Karachi or contact +92 313 2422049 on phone and WhatsApp for wedding decoration and catering quotes.',
  },
};

export function updatePageSeo(route: PageRoute) {
  const meta = PAGE_SEO[route] || PAGE_SEO['/'];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', `${window.location.origin}${route}`);
}
