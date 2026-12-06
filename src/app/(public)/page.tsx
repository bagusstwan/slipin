import type { Metadata } from "next";
import {
  BentoHowItWorks,
  FaqCtaSection,
  HeroSection,
  LenderSecuritySection,
  NetVsGrossSection,
  ProofBar,
} from "@/components/marketing";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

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
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function LandingPage() {
  return (
    <div>
      <HeroSection />
      <ProofBar />
      <BentoHowItWorks />
      <NetVsGrossSection />
      <LenderSecuritySection />
      <FaqCtaSection />
    </div>
  );
}
