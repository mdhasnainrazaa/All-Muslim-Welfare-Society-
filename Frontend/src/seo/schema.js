import { organisation } from "../data/organisation";
import { SITE_URL, SITE_NAME, SITE_SHORT_NAME, toAbsoluteUrl } from "../config/seo";

function getVerifiedSocialUrls() {
  return Object.values(organisation.social || {})
    .map((entry) => entry?.url)
    .filter((url) => typeof url === "string" && /^https?:\/\//i.test(url));
}

export function buildOrganizationSchema() {
  const sameAs = getVerifiedSocialUrls();
  return {
    "@context": "https://schema.org",
    "@type": ["NGO", "Organization"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`
    },
    description: organisation.description,
    areaServed: {
      "@type": "Country",
      name: "India"
    },
    knowsAbout: organisation.focusAreas.map((area) => area.title),
    ...(sameAs.length > 0 ? { sameAs } : {})
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: SITE_URL,
    inLanguage: ["en", "hi", "ur"],
    publisher: {
      "@id": `${SITE_URL}/#organization`
    }
  };
}

export function buildWebPageSchema({ type = "WebPage", title, description, path = "/" }) {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: title,
    description,
    url: `${SITE_URL}${normalizedPath}`,
    isPartOf: {
      "@id": `${SITE_URL}/#website`
    },
    about: {
      "@id": `${SITE_URL}/#organization`
    }
  };
}

export function buildBreadcrumbSchema(items = []) {
  const list = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`
    },
    ...items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 2,
      name: entry.label,
      ...(entry.path ? { item: `${SITE_URL}${entry.path.startsWith("/") ? entry.path : `/${entry.path}`}` } : {})
    }))
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list
  };
}

export function buildArticleSchema(article) {
  if (!article) return null;
  const articleUrl = `${SITE_URL}/news/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    image: [toAbsoluteUrl(article.image)],
    author: {
      "@type": "Person",
      name: article.author?.name || SITE_NAME
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`
      }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl
    },
    inLanguage: article.language || "en"
  };
}

export function buildFaqSchema(faqs = []) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}
