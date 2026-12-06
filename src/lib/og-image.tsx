import { ImageResponse } from "next/og";
import { BIAYA_BULANAN, PENDAPATAN_BULANAN } from "@/data";
import { formatBulan, formatRupiah } from "@/lib/format";
import { hitungBersih, rataRata } from "@/lib/income";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_IMAGE_CONTENT_TYPE = "image/png";

export const OG_IMAGE_ALT =
  "Slipin — Laporan pendapatan bersih terverifikasi untuk pekerja gig";

/*
 * Nilai warna hex di berkas ini mencerminkan token desain pada src/styles/tokens.css
 * karena ImageResponse (Satori) tidak membaca variabel CSS. Pengecualian aturan hex
 * hanya berlaku pada pembangkit gambar konvensi Next.js ini.
 */
const PALETTE = {
  bg: "#faf9f7",
  surface: "#ffffff",
  champagneTint: "#f6f1e7",
  navy: "#111c33",
  navySoft: "#1d2b4a",
  ink2: "#364158",
  ink3: "#525e75",
  gold: "#c9a45e",
  goldLight: "#ebd9ae",
  goldInk: "#7a5c22",
  border: "#e3dfd7",
} as const;

export function createSlipinShareImage(): ImageResponse {
  const bersihSeri = PENDAPATAN_BULANAN.map((p, idx) => ({
    label: formatBulan(p.bulan).split(" ")[0],
    bersih: hitungBersih(p, BIAYA_BULANAN[idx]),
  }));

  const rataBersih = Math.round(rataRata(bersiNilai(bersihSeri)));
  const maxBersih = Math.max(...bersihSeri.map((d) => d.bersih), 1);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        backgroundColor: PALETTE.bg,
        color: PALETTE.navy,
        fontFamily: "sans-serif",
      }}
    >
      {/* Blok jangkar Ink Navy di sisi kiri */}
      <div
        style={{
          width: 410,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: PALETTE.navy,
          color: PALETTE.bg,
          padding: "52px 44px",
          borderRight: `3px solid ${PALETTE.gold}`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                backgroundColor: PALETTE.navySoft,
                border: `2px solid ${PALETTE.gold}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: PALETTE.goldLight,
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              S
            </div>
            <span
              style={{
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: PALETTE.bg,
              }}
            >
              Slipin
            </span>
          </div>

          <div
            style={{
              width: 72,
              height: 2,
              backgroundColor: PALETTE.gold,
              display: "flex",
            }}
          />

          <span
            style={{
              fontSize: 22,
              lineHeight: 1.45,
              color: PALETTE.goldLight,
              fontWeight: 500,
            }}
          >
            Laporan pendapatan bersih untuk pekerja gig
          </span>
        </div>

        {/* Kartu ringkas rata-rata dan 6 batang bersih Jun-Nov 2026 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            backgroundColor: PALETTE.navySoft,
            borderRadius: 18,
            border: `1px solid ${PALETTE.gold}`,
            padding: "22px 24px",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 15, color: PALETTE.goldLight }}>
              Bersih rata-rata · Jun–Nov 2026
            </span>
            <span style={{ fontSize: 30, fontWeight: 700, color: PALETTE.bg }}>
              {formatRupiah(rataBersih)}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              height: 112,
              paddingTop: 10,
              gap: 10,
            }}
          >
            {bersihSeri.map((item, index) => {
              const barH = Math.max(
                26,
                Math.round((item.bersih / maxBersih) * 78)
              );
              const isLatest = index === bersihSeri.length - 1;
              return (
                <div
                  key={item.label}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: barH,
                      borderRadius: 6,
                      backgroundColor: isLatest
                        ? PALETTE.goldLight
                        : PALETTE.gold,
                      display: "flex",
                    }}
                  />
                  <span style={{ fontSize: 13, color: PALETTE.bg }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sisi kanan Pearl White dengan judul utama maksimal dua baris */}
      <div
        style={{
          flex: 1,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 2,
              backgroundColor: PALETTE.gold,
              display: "flex",
            }}
          />
          <span
            style={{
              fontSize: 20,
              color: PALETTE.goldInk,
              fontWeight: 600,
            }}
          >
            Ringkasan bersih berbasis persetujuan
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              color: PALETTE.navy,
            }}
          >
            <span>Penghasilan Anda nyata.</span>
            <span style={{ color: PALETTE.goldInk }}>
              Buktikan dengan satu laporan.
            </span>
          </div>

          <span
            style={{
              fontSize: 23,
              lineHeight: 1.45,
              color: PALETTE.ink2,
            }}
          >
            Gabungkan catatan multi-platform, kurangi biaya operasional, dan
            kendalikan izin akses kapan saja.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${PALETTE.border}`,
            paddingTop: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: PALETTE.champagneTint,
              border: `1px solid ${PALETTE.gold}`,
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 17,
              fontWeight: 600,
              color: PALETTE.navy,
            }}
          >
            Dokumen A4 terverifikasi · Kendali privasi penuh
          </div>
          <span style={{ fontSize: 17, color: PALETTE.ink3 }}>
            slipin-azure.vercel.app
          </span>
        </div>
      </div>
    </div>,
    {
      ...OG_IMAGE_SIZE,
    }
  );
}

function bersiNilai(list: readonly { bersih: number }[]): number[] {
  return list.map((item) => item.bersih);
}
