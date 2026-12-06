import type { Metadata } from "next";
import {
  BentoHowItWorks,
  FaqCtaSection,
  HeroSection,
  LenderSecuritySection,
  NetVsGrossSection,
  ProofBar,
} from "@/components/marketing";
import {
  OPEN_GRAPH_IMAGES,
  SITE_NAME,
  SITE_TAGLINE,
  TWITTER_IMAGES,
} from "@/lib/site";
import { buildLandingJsonLdList, serializeJsonLd } from "@/lib/structured-data";

const HOME_TITLE = `${SITE_NAME} — ${SITE_TAGLINE}`;
const HOME_DESCRIPTION =
  "Gabungkan rekap pendapatan dari semua platform, hitung pendapatan bersih setelah biaya operasional, dan bagikan laporan hanya dengan persetujuan Anda.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: OPEN_GRAPH_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: TWITTER_IMAGES,
  },
};

export default function LandingPage() {
  const jsonLdItems = buildLandingJsonLdList();

  return (
    <div>
      {jsonLdItems.map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
        />
      ))}
      <HeroSection />
      <ProofBar />
      <BentoHowItWorks />
      <NetVsGrossSection />
      <LenderSecuritySection />
      <FaqCtaSection />
    </div>
  );
}
