import Link from "next/link";
import { SlipinMark } from "./brand-mark";

export function Footer() {
  return (
    <footer className="luxury-navy-band border-border relative z-20 border-t">
      <div className="luxury-hairline" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8">
        <div className="border-border mb-10 flex flex-col justify-between gap-4 border-b pb-8 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="tracking-heading text-ink inline-flex min-h-11 items-center gap-2.5 self-start rounded-sm font-serif text-xl font-semibold lg:min-h-0"
          >
            <SlipinMark inverted />
            <span>Slipin</span>
          </Link>
          <p className="text-ink-2 text-sm">
            Ringkasan penghasilan bersih terverifikasi atas persetujuan pekerja.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <nav
            aria-label="Navigasi kaki"
            className="grid grid-cols-1 gap-8 sm:col-span-2 sm:grid-cols-2"
          >
            <div className="space-y-3">
              <h2 className="text-ink text-sm font-medium">Produk</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/#how-it-works"
                    className="text-ink-2 duration-fast ease-standard hover:text-accent-ink inline-flex min-h-11 items-center transition-colors lg:min-h-0"
                  >
                    Cara kerja
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#security"
                    className="text-ink-2 duration-fast ease-standard hover:text-accent-ink inline-flex min-h-11 items-center transition-colors lg:min-h-0"
                  >
                    Keamanan dan kendali
                  </Link>
                </li>
                <li>
                  <Link
                    href="/for-lenders"
                    className="text-ink-2 duration-fast ease-standard hover:text-accent-ink inline-flex min-h-11 items-center transition-colors lg:min-h-0"
                  >
                    Untuk pembiayaan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sign-in"
                    className="text-ink-2 duration-fast ease-standard hover:text-accent-ink inline-flex min-h-11 items-center transition-colors lg:min-h-0"
                  >
                    Masuk ke Slipin
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-ink text-sm font-medium">Perusahaan</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/for-lenders#business-model"
                    className="text-ink-2 duration-fast ease-standard hover:text-accent-ink inline-flex min-h-11 items-center transition-colors lg:min-h-0"
                  >
                    Model kerja sama
                  </Link>
                </li>
                <li>
                  <Link
                    href="/lender"
                    className="text-ink-2 duration-fast ease-standard hover:text-accent-ink inline-flex min-h-11 items-center transition-colors lg:min-h-0"
                  >
                    Portal pembiayaan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/app"
                    className="text-ink-2 duration-fast ease-standard hover:text-accent-ink inline-flex min-h-11 items-center transition-colors lg:min-h-0"
                  >
                    Ringkasan pekerja
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          <div className="space-y-3">
            <h2 className="text-ink text-sm font-medium">Hukum</h2>
            <p className="text-ink-2 text-sm">
              Slipin belum berbadan hukum dan belum bermitra dengan Gojek, Grab,
              Maxim, atau lembaga keuangan mana pun.
            </p>
            <p className="text-sm">
              <Link
                href="/#security"
                className="text-ink-2 duration-fast ease-standard hover:text-accent-ink inline-flex min-h-11 items-center underline underline-offset-4 transition-colors lg:min-h-0"
              >
                Prinsip persetujuan data
              </Link>
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-ink text-sm font-medium">Kontak</h2>
            <p className="text-ink-2 text-sm">
              Masukan dan diskusi lewat{" "}
              <a
                href="https://github.com/bagusstwan/slipin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-2 duration-fast ease-standard hover:text-accent-ink underline underline-offset-4 transition-colors"
              >
                GitHub proyek ini
              </a>
              .
            </p>
          </div>
        </div>

        <div className="border-border mt-10 border-t pt-6">
          <p className="text-ink-3 text-xs">
            Pratinjau produk. Data yang tampil adalah data ilustrasi.
          </p>
        </div>
      </div>
    </footer>
  );
}
