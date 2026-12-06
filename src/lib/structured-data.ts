import { FAQ_ITEMS, type FaqItem } from "../data/faq";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "./site";

const SCHEMA_CONTEXT = "https://schema.org";

export function buildWebSiteJsonLd() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    inLanguage: "id-ID",
    description: SITE_DESCRIPTION,
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Organization",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    description: SITE_DESCRIPTION,
  };
}

export function buildWebApplicationJsonLd() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebApplication",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    inLanguage: "id-ID",
    description: SITE_DESCRIPTION,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "IDR",
    },
  };
}

export function buildFaqPageJsonLd(items: readonly FaqItem[] = FAQ_ITEMS) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.pertanyaan,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.jawaban,
      },
    })),
  };
}

export function buildLandingJsonLdList() {
  return [
    buildWebSiteJsonLd(),
    buildOrganizationJsonLd(),
    buildWebApplicationJsonLd(),
    buildFaqPageJsonLd(),
  ] as const;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
