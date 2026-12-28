export const SEO_DEFAULTS = {
  home: {
    title: 'Adil Hussain — Software Engineer',
    description:
      'Adil Hussain is a Software Engineer at Darun Tech Private Limited in Sylhet, Bangladesh, building multi-tenant SaaS web platforms and applied AI systems.',
    canonical: 'https://www.adilhussa1n.online/',
    robots:
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  about: {
    title: 'About Adil Hussain — Software Engineer',
    description:
      'Biography, work experience, education, and technical skills of Adil Hussain, Software Engineer at Darun Tech Private Limited and Leading University graduate.',
    canonical: 'https://www.adilhussa1n.online/about',
    robots:
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  notFound: {
    title: '404 — Page Not Found | Adil Hussain',
    description:
      "The page you requested could not be found on Adil Hussain's portfolio.",
    canonical: null,
    robots: 'noindex, nofollow',
  },
};

function upsertMeta(selector, attributes) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => {
      if (key !== 'content') {
        el.setAttribute(key, value);
      }
    });
    document.head.appendChild(el);
  }
  el.setAttribute('content', attributes.content);
}

export function applyPageSEO({
  title,
  description,
  canonical = null,
  robots = SEO_DEFAULTS.home.robots,
}) {
  if (typeof document === 'undefined') return;

  if (title) {
    document.title = title;
    upsertMeta('meta[name="title"]', { name: 'title', content: title });
    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: title,
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: title,
    });
  }

  if (description) {
    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: description,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description,
    });
  }

  if (robots) {
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots });
    upsertMeta('meta[name="googlebot"]', {
      name: 'googlebot',
      content: robots,
    });
    upsertMeta('meta[name="bingbot"]', { name: 'bingbot', content: robots });
  }

  const existingCanonical = document.head.querySelector('link[rel="canonical"]');
  if (canonical) {
    if (existingCanonical) {
      existingCanonical.setAttribute('href', canonical);
    } else {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', canonical);
      document.head.appendChild(link);
    }
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonical,
    });
    upsertMeta('meta[name="twitter:url"]', {
      name: 'twitter:url',
      content: canonical,
    });
  } else if (existingCanonical) {
    existingCanonical.remove();
  }
}
