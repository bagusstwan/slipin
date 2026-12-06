import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LenderDetailClient } from "@/components/lender-detail/lender-detail-client";
import { Card, Skeleton } from "@/components/ui";
import {
  BIAYA_BULANAN,
  DAFTAR_PEMOHON,
  DAFTAR_PIHAK_AKSES,
  DAFTAR_PLATFORM,
  DEMO_TODAY,
  KONSISTENSI_PEKERJA,
  PENDAPATAN_BULANAN,
  SKENARIO_SIMULASI_DEFAULT,
} from "@/data";
import { susunDetailPemohon } from "@/lib/lender-detail";

export function generateStaticParams() {
  return DAFTAR_PEMOHON.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const pemohon = DAFTAR_PEMOHON.find((item) => item.id === id);
  if (!pemohon) {
    return {
      title: "Pemohon Tidak Ditemukan",
      robots: {
        index: false,
        follow: false,
      },
      alternates: null,
    };
  }
  return {
    title: `Detail Pemohon ${pemohon.namaSamar}`,
    robots: {
      index: false,
      follow: false,
    },
    alternates: null,
  };
}

async function LenderDetailLoader({ id }: { id: string }) {
  const lembagaNama = DAFTAR_PIHAK_AKSES[0]?.lembaga ?? "Lembaga Pembiayaan A";
  const detail = susunDetailPemohon({
    id,
    daftarPemohon: DAFTAR_PEMOHON,
    daftarPlatform: DAFTAR_PLATFORM,
    pendapatanPekerjaUtama: PENDAPATAN_BULANAN,
    biayaPekerjaUtama: BIAYA_BULANAN,
    konsistensiUtama: KONSISTENSI_PEKERJA,
    skenarioSimulasi: SKENARIO_SIMULASI_DEFAULT,
    tanggalHariIni: DEMO_TODAY,
  });

  if (detail.statusAkses === "tidak_ditemukan") {
    notFound();
  }

  return <LenderDetailClient detail={detail} lembagaNama={lembagaNama} />;
}

export default async function PembiayaanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const terdaftar = DAFTAR_PEMOHON.some((item) => item.id === id);
  if (!terdaftar) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <Card title="Memuat detail pemohon">
          <div className="space-y-3">
            <Skeleton variant="line" label="Memuat ringkasan pemohon" />
            <Skeleton variant="block" label="Memuat grafik" className="h-56" />
          </div>
        </Card>
      }
    >
      <LenderDetailLoader id={id} />
    </Suspense>
  );
}
