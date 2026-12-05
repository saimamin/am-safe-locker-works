import type { Metadata } from "next";
import type { Product, SiteSettings } from "./types";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  image = "/products/10-FOR-WEB-02.jpg",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const url = `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  return {
    title,
    description,
    keywords: [
      "AM Safe & Works",
      "bank lockers Pakistan",
      "cash safe manufacturer",
      "strong room door",
      "fireproof safe",
      "Gujranwala safe factory",
      ...keywords,
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "AM Safe & Works",
      url,
      title,
      description,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function buildOrganizationJsonLd(settings: SiteSettings) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.brandName,
    description: settings.aboutBody,
    url: siteUrl,
    logo: `${siteUrl}/assets/logo.svg`,
    email: settings.email,
    telephone: settings.phones[0] || "+923071724246",
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: "Gujranwala",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    sameAs: [settings.facebook].filter(Boolean),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
  };
}

export function buildWebsiteJsonLd(settings: SiteSettings) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.brandName,
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildProductJsonLd({
  product,
  categoryName,
  settings,
}: {
  product: Product;
  categoryName?: string;
  settings: SiteSettings;
}) {
  const siteUrl = getSiteUrl();
  const productUrl = `${siteUrl}/products/${product.slug}`;
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `${siteUrl}${product.image}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription || product.description,
    image: [imageUrl],
    category: categoryName || "Security Equipment",
    brand: {
      "@type": "Brand",
      name: settings.brandName,
    },
    manufacturer: {
      "@type": "Organization",
      name: settings.brandName,
    },
    url: productUrl,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "PKR",
      price: product.price ? String(product.price) : "0",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: settings.brandName,
      },
    },
  };
}

export function buildFaqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
