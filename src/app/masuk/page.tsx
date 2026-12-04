import type { Metadata } from "next";
import Link from "next/link";
import { SignInFlow } from "@/components/auth";
import { SkipLink } from "@/components/shell";
import { Card } from "@/components/ui";

export const metadata: Metadata = {
  title: "Masuk — Slipin",
  description:
    "Masuk ke prototype Slipin sebagai pekerja gig atau petugas pembiayaan menggunakan verifikasi OTP simulasi.",
};

export default function MasukPage() {
  return (
    <div className="bg-bg flex min-h-dvh flex-col">
      <SkipLink />

      <header className="border-border bg-surface border-b">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="tracking-heading text-ink rounded-sm font-serif text-xl font-medium"
          >
            Slipin
          </Link>
        </div>
      </header>

      <main
        id="konten"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 outline-none sm:px-8 lg:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SignInFlow />
          </div>

          <aside className="lg:col-span-5">
            <Card title="Tentang akses prototype">
              <div className="text-ink-2 space-y-3 text-sm">
                <p>
                  Setelah verifikasi OTP selesai, Anda diarahkan sesuai peran
                  yang dipilih:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <span className="text-ink font-medium">Pekerja</span> menuju
                    ringkasan penghasilan bersih, unggah rekap, biaya, simulasi
                    cicilan, laporan, dan kontrol privasi di{" "}
                    <span className="font-mono text-xs">/app</span>.
                  </li>
                  <li>
                    <span className="text-ink font-medium">
                      Petugas pembiayaan
                    </span>{" "}
                    menuju portal contoh berisi daftar pemohon yang telah
                    menyetujui akses di{" "}
                    <span className="font-mono text-xs">/pembiayaan</span>.
                  </li>
                </ul>
                <p className="border-border text-ink-3 border-t pt-3 text-xs">
                  Catatan prototype: proses ini disimulasikan di peramban, tidak
                  mengirim SMS sungguhan, dan tidak menyimpan sesi akun.
                </p>
              </div>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
