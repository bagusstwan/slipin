import type { Metadata } from "next";
import { DetailStates } from "@/components/lender-detail/detail-states";

export const metadata: Metadata = {
  title: "Pemohon Tidak Ditemukan",
  robots: {
    index: false,
    follow: false,
  },
  alternates: null,
};

export default function PembiayaanNotFoundPage() {
  return <DetailStates detail={{ statusAkses: "tidak_ditemukan" }} />;
}
