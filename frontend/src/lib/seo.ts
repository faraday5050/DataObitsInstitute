const SITE_URL = "https://dataobits.com.ng";

export type SeoConfig = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, any> | Record<string, any>[];
};

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(data?: Record<string, any> | Record<string, any>[]) {
  document.head.querySelectorAll('script[data-seo-jsonld="true"]').forEach((n) => n.remove());
  if (!data) return;
  const arr = Array.isArray(data) ? data : [data];
  arr.forEach((obj) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.seoJsonld = "true";
    script.textContent = JSON.stringify(obj);
    document.head.appendChild(script);
  });
}

export function applySeo(cfg: SeoConfig) {
  const url = `${SITE_URL}${cfg.path === "/" ? "/" : cfg.path}`;
  const image = cfg.image || `${SITE_URL}/doi-hero-dashboard.png.png`;

  document.title = cfg.title;
  setMeta('meta[name="description"]', "name", "description", cfg.description);
  setMeta('meta[name="robots"]', "name", "robots", "index, follow");

  setLink("canonical", url);

  setMeta('meta[property="og:title"]', "property", "og:title", cfg.title);
  setMeta('meta[property="og:description"]', "property", "og:description", cfg.description);
  setMeta('meta[property="og:url"]', "property", "og:url", url);
  setMeta('meta[property="og:type"]', "property", "og:type", cfg.type || "website");
  setMeta('meta[property="og:image"]', "property", "og:image", image);

  setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
  setMeta('meta[name="twitter:title"]', "name", "twitter:title", cfg.title);
  setMeta('meta[name="twitter:description"]', "name", "twitter:description", cfg.description);
  setMeta('meta[name="twitter:image"]', "name", "twitter:image", image);

  setJsonLd(cfg.jsonLd);
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const data: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${input.path}` },
    image: input.image || `${SITE_URL}/doi-hero-dashboard.png.png`,
    author: { "@type": "Organization", name: "Data Obits Institute" },
    publisher: {
      "@type": "Organization",
      name: "Data Obits Institute",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
  };
  if (input.datePublished) data.datePublished = input.datePublished;
  if (input.dateModified) data.dateModified = input.dateModified;
  return data;
}
