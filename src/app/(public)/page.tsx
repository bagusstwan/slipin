import type { Metadata } from "next";
import {
  BentoHowItWorks,
  FaqCtaSection,
  HeroSection,
  LenderSecuritySection,
  NetVsGrossSection,
  ProofBar,
} from "@/components/marketing";

export const metadata: Metadata = {
  title: "Beranda | Slipin",
  description:
    "Gabungkan rekap pendapatan dari semua platform, hitung pendapatan bersih setelah biaya operasional, dan bagikan laporan hanya dengan persetujuan Anda.",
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
