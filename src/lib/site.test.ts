import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  SITE_DESCRIPTION,
  SITE_HOST,
  SITE_NAME,
  SITE_URL,
} from "./site";

describe("site configuration", () => {
  it("menyediakan SITE_HOST tanpa protokol dan deskripsi 150-160 karakter", () => {
    expect(SITE_URL).toBe("https://slipin-azure.vercel.app");
    expect(SITE_HOST).toBe("slipin-azure.vercel.app");
    expect(SITE_HOST).not.toMatch(/^https?:\/\//);
    expect(SITE_NAME).toBe("Slipin");
    expect(SITE_DESCRIPTION.length).toBeGreaterThanOrEqual(150);
    expect(SITE_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("mengembalikan URL akar yang bersih untuk string kosong maupun '/'", () => {
    expect(absoluteUrl("/")).toBe("https://slipin-azure.vercel.app/");
    expect(absoluteUrl("")).toBe("https://slipin-azure.vercel.app/");
  });

  it("menangani path tanpa garis miring awal secara konsisten", () => {
    expect(absoluteUrl("for-lenders")).toBe(
      "https://slipin-azure.vercel.app/for-lenders"
    );
    expect(absoluteUrl("lender/pmh-01")).toBe(
      "https://slipin-azure.vercel.app/lender/pmh-01"
    );
  });

  it("tidak menghasilkan garis miring ganda pada path", () => {
    const built = absoluteUrl("//for-lenders///");
    expect(built).toBe("https://slipin-azure.vercel.app/for-lenders");
    expect(built.replace(/^https?:\/\//, "")).not.toContain("//");
  });
});
