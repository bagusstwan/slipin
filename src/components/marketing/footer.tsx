import Link from "next/link";
import { SlipinMark } from "./brand-mark";

export function Footer() {
  return (
    <footer className="border-accent/40 bg-primary border-t text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8">
        <div className="border-accent/25 mb-10 flex flex-col justify-between gap-4 border-b pb-8 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="tracking-heading inline-flex min-h-11 items-center gap-2.5 self-start rounded-sm font-serif text-xl font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
          >
            <SlipinMark inverted />
            <span>Slipin</span>
          </Link>
          <p className="text-accent-soft text-sm">
            Ringkasan penghasilan bersih terverifikasi atas persetujuan pekerja.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-white">Produk</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-accent-soft duration-fast ease-standard inline-flex min-h-11 items-center transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
                >
                  Cara kerja
                </Link>
              </li>
              <li>
                <Link
                  href="/#security"
                  className="text-accent-soft duration-fast ease-standard inline-flex min-h-11 items-center transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
                >
                  Keamanan dan kendali
                </Link>
              </li>
              <li>
                <Link
                  href="/for-lenders"
                  className="text-accent-soft duration-fast ease-standard inline-flex min-h-11 items-center transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
                >
                  Untuk pembiayaan
                </Link>
              </li>
              <li>
                <Link
                  href="/sign-in"
                  className="text-accent-soft duration-fast ease-standard inline-flex min-h-11 items-center transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
                >
                  Masuk prototype
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-medium text-white">Perusahaan</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/for-lenders#business-model"
                  className="text-accent-soft duration-fast ease-standard inline-flex min-h-11 items-center transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
                >
                  Model kerja sama
                </Link>
              </li>
              <li>
                <Link
                  href="/lender"
                  className="text-accent-soft duration-fast ease-standard inline-flex min-h-11 items-center transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
                >
                  Portal contoh pembiayaan
                </Link>
              </li>
              <li>
                <Link
                  href="/app"
                  className="text-accent-soft duration-fast ease-standard inline-flex min-h-11 items-center transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
                >
                  Ringkasan pekerja
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-medium text-white">Hukum</h2>
            <p className="text-accent-soft text-sm">
              Prototype tugas kuliah tanpa entitas komersial. Tidak terhubung ke
              Gojek, Grab, Maxim, atau lembaga keuangan mana pun.
            </p>
            <p className="text-sm">
              <Link
                href="/#security"
                className="text-accent-soft duration-fast ease-standard inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
              >
                Prinsip persetujuan data
              </Link>
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-medium text-white">Kontak</h2>
            <p className="text-accent-soft text-sm">
              Tim penyusun Slipin (proyek mata kuliah Teknopreneur). Belum
              menerima pengajuan kemitraan produksi.
            </p>
          </div>
        </div>

        <div className="border-accent/25 mt-10 border-t pt-6">
          <p className="text-accent-soft text-xs">
            Prototype untuk tugas kuliah Teknopreneur. Semua data adalah data
            contoh.
          </p>
        </div>
      </div>
    </footer>
  );
}
