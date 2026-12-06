import { describe, expect, it } from "vitest";
import { FAQ_ITEMS } from "../data/faq";
import {
  buildFaqPageJsonLd,
  buildLandingJsonLdList,
  buildOrganizationJsonLd,
  buildWebApplicationJsonLd,
  buildWebSiteJsonLd,
  serializeJsonLd,
} from "./structured-data";

describe("structured-data JSON-LD builders", () => {
  it("serializes and roundtrip-parses all landing schemas cleanly", () => {
    const schemas = buildLandingJsonLdList();
    expect(schemas).toHaveLength(4);

    for (const schema of schemas) {
      const json = serializeJsonLd(schema);
      expect(json.includes("<")).toBe(false);
      const parsed = JSON.parse(json) as Record<string, unknown>;
      expect(parsed["@context"]).toBe("https://schema.org");
      expect(typeof parsed["@type"]).toBe("string");
    }
  });

  it("builds WebSite schema with canonical root URL and Indonesian language", () => {
    const site = buildWebSiteJsonLd();
    expect(site["@type"]).toBe("WebSite");
    expect(site.name).toBe("Slipin");
    expect(site.url).toMatch(/^https:\/\/.+\/$/);
    expect(site.inLanguage).toBe("id-ID");
  });

  it("builds Organization schema without invented contacts or sameAs links", () => {
    const org = buildOrganizationJsonLd() as Record<string, unknown>;
    expect(org["@type"]).toBe("Organization");
    expect(org.logo).toMatch(/\/icon\.svg$/);
    expect(org).not.toHaveProperty("sameAs");
    expect(org).not.toHaveProperty("telephone");
    expect(org).not.toHaveProperty("email");
  });

  it("builds WebApplication schema with IDR zero offer and no fake ratings", () => {
    const app = buildWebApplicationJsonLd() as Record<string, unknown>;
    expect(app["@type"]).toBe("WebApplication");
    expect(app.applicationCategory).toBe("FinanceApplication");
    expect(app.operatingSystem).toBe("Web");
    expect(app.offers).toEqual({
      "@type": "Offer",
      price: "0",
      priceCurrency: "IDR",
    });
    expect(app).not.toHaveProperty("aggregateRating");
    expect(app).not.toHaveProperty("review");
  });

  it("builds FAQPage matching FAQ_ITEMS count and exact answer copy", () => {
    const faq = buildFaqPageJsonLd();
    expect(faq["@type"]).toBe("FAQPage");
    expect(faq.mainEntity).toHaveLength(FAQ_ITEMS.length);

    FAQ_ITEMS.forEach((item, index) => {
      const entity = faq.mainEntity[index];
      expect(entity["@type"]).toBe("Question");
      expect(entity.name).toBe(item.pertanyaan);
      expect(entity.acceptedAnswer["@type"]).toBe("Answer");
      expect(entity.acceptedAnswer.text).toBe(item.jawaban);
    });
  });

  it("escapes raw angle brackets to prevent script tag breakout", () => {
    const escaped = serializeJsonLd({
      text: "</script><script>alert(1)</script>",
    });
    expect(escaped).not.toContain("<");
    expect(escaped).toContain("\\u003c");
    expect(JSON.parse(escaped)).toEqual({
      text: "</script><script>alert(1)</script>",
    });
  });
});
