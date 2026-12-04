import type { Metadata } from "next";
import { Download, FileCheck2, Info, ShieldCheck, Upload } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Field,
  Input,
  Select,
  StatusBadge,
  Textarea,
  Toggle,
} from "@/components/ui";
import type { ButtonSize, ButtonVariant } from "@/components/ui";
import type { StatusVerifikasiPemohon } from "@/data/types";

export const metadata: Metadata = {
  title: "Galeri Komponen UI — Slipin",
  robots: {
    index: false,
    follow: false,
  },
};

const BUTTON_VARIANTS: { id: ButtonVariant; label: string }[] = [
  { id: "primary", label: "Primary" },
  { id: "secondary", label: "Secondary" },
  { id: "ghost", label: "Ghost" },
  { id: "danger", label: "Danger" },
];

const BUTTON_SIZES: { id: ButtonSize; label: string }[] = [
  { id: "md", label: "Sedang (md)" },
  { id: "lg", label: "Besar (lg)" },
];

const STATUS_LIST: StatusVerifikasiPemohon[] = [
  "Terverifikasi",
  "Menunggu",
  "Perlu tinjauan",
  "Dicabut",
];

export default function UiGalleryPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <header className="border-border border-b pb-8">
        <p className="text-ink-3 text-sm font-medium">Komponen Dasar Slipin</p>
        <h1 className="tracking-heading text-ink mt-2 font-serif text-4xl font-medium">
          Galeri komponen antarmuka dasar
        </h1>
        <p className="measure text-ink-2 mt-3 text-base">
          Katalog internal untuk memverifikasi ukuran target sentuh, kontras
          warna, status error, dan navigasi keyboard pada komponen dasar.
        </p>
      </header>

      <div className="mt-12 space-y-12">
        <section aria-labelledby="heading-button" className="space-y-6">
          <div>
            <h2
              id="heading-button"
              className="tracking-heading text-ink text-2xl font-medium"
            >
              Button
            </h2>
            <p className="measure text-ink-2 mt-1 text-sm">
              Empat varian dalam ukuran sedang (44 px di mobile, 40 px di
              desktop) dan besar (48 px).
            </p>
          </div>

          <Card title="Varian dan ukuran">
            <div className="space-y-6">
              {BUTTON_SIZES.map((sizeItem) => (
                <div key={sizeItem.id} className="space-y-3">
                  <h3 className="text-ink-2 text-sm font-medium">
                    {sizeItem.label}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3">
                    {BUTTON_VARIANTS.map((variantItem) => (
                      <Button
                        key={`${sizeItem.id}-${variantItem.id}`}
                        variant={variantItem.id}
                        size={sizeItem.id}
                        data-test={`btn-${sizeItem.id}-${variantItem.id}`}
                      >
                        {variantItem.label}
                      </Button>
                    ))}
                    <Button
                      variant="primary"
                      size={sizeItem.id}
                      leadingIcon={<Upload size={16} strokeWidth={1.5} />}
                    >
                      Dengan ikon
                    </Button>
                    <Button
                      variant="secondary"
                      size={sizeItem.id}
                      href="/app"
                      data-test={
                        sizeItem.id === "md" ? "btn-link-md" : "btn-link-lg"
                      }
                    >
                      Tautan aplikasi
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="State disabled dan loading">
            <div className="flex flex-wrap items-center gap-3">
              {BUTTON_VARIANTS.map((variantItem) => (
                <Button
                  key={`disabled-${variantItem.id}`}
                  variant={variantItem.id}
                  disabled
                >
                  {variantItem.label} nonaktif
                </Button>
              ))}
              <Button variant="primary" loading data-test="btn-loading">
                Menyimpan laporan
              </Button>
              <Button variant="secondary" loading size="lg">
                Memuat data
              </Button>
            </div>
          </Card>
        </section>

        <section aria-labelledby="heading-form" className="space-y-6">
          <div>
            <h2
              id="heading-form"
              className="tracking-heading text-ink text-2xl font-medium"
            >
              Field, Input, Select, dan Textarea
            </h2>
            <p className="measure text-ink-2 mt-1 text-sm">
              Kontrol formulir bertinggi minimal 44 px dengan label terhubung,
              teks bantuan, dan pesan kesalahan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card title="Input" as="h3">
              <div className="space-y-4">
                <Field label="Nama lengkap" hint="Sesuai kartu identitas">
                  <Input
                    data-test="input-default"
                    placeholder="Andi Saputra"
                    defaultValue="Andi Saputra"
                  />
                </Field>

                <Field
                  label="Biaya bensin bulanan"
                  hint="Masukkan angka dalam rupiah tanpa tanda titik"
                >
                  <Input
                    data-test="input-prefix"
                    prefix="Rp"
                    inputMode="numeric"
                    placeholder="730000"
                  />
                </Field>

                <Field
                  label="Nominal cicilan"
                  error="Nominal cicilan tidak boleh negatif"
                >
                  <Input
                    data-test="input-error"
                    prefix="Rp"
                    inputMode="numeric"
                    defaultValue="-150000"
                  />
                </Field>

                <Field label="Kota domisili" required={false}>
                  <Input disabled defaultValue="Medan" />
                </Field>
              </div>
            </Card>

            <Card title="Select dan Textarea" as="h3">
              <div className="space-y-4">
                <Field
                  label="Jenis pembiayaan"
                  hint="Menentukan simulasi rasio cicilan"
                >
                  <Select data-test="select-default" defaultValue="kpr">
                    <option value="kpr">KPR (Kredit Pemilikan Rumah)</option>
                    <option value="kur">KUR (Kredit Usaha Rakyat)</option>
                    <option value="motor">Pembiayaan kendaraan</option>
                    <option value="lainnya">Lainnya</option>
                  </Select>
                </Field>

                <Field
                  label="Sumber platform utama"
                  error="Pilih minimal satu platform pendapatan"
                >
                  <Select data-test="select-error" defaultValue="">
                    <option value="" disabled>
                      Pilih platform
                    </option>
                    <option value="gojek">Gojek</option>
                    <option value="grab">Grab</option>
                    <option value="maxim">Maxim</option>
                  </Select>
                </Field>

                <Field label="Periode laporan" required={false}>
                  <Select disabled defaultValue="6">
                    <option value="6">6 bulan terakhir</option>
                  </Select>
                </Field>

                <Field
                  label="Catatan biaya operasional"
                  required={false}
                  hint="Contoh: ganti oli dan kampas rem bulan November"
                >
                  <Textarea
                    data-test="textarea-default"
                    placeholder="Tulis rincian singkat biaya operasional"
                  />
                </Field>

                <Field
                  label="Alasan pencabutan akses"
                  error="Tulis alasan singkat pencabutan akses"
                >
                  <Textarea data-test="textarea-error" defaultValue="" />
                </Field>

                <Field label="Catatan terkunci" required={false}>
                  <Textarea disabled defaultValue="Data hanya untuk baca" />
                </Field>
              </div>
            </Card>
          </div>
        </section>

        <section aria-labelledby="heading-toggle" className="space-y-6">
          <div>
            <h2
              id="heading-toggle"
              className="tracking-heading text-ink text-2xl font-medium"
            >
              Toggle
            </h2>
            <p className="measure text-ink-2 mt-1 text-sm">
              Sakelar dengan label teks aktif atau nonaktif dan area sentuh
              minimal 44 x 44 px.
            </p>
          </div>

          <Card>
            <div className="flex flex-wrap items-center gap-6">
              <Toggle
                defaultChecked
                label="Bagikan rincian biaya"
                data-test="toggle-aktif"
              />
              <Toggle
                defaultChecked={false}
                label="Sertakan simulasi KPR"
                data-test="toggle-nonaktif"
              />
              <Toggle
                defaultChecked
                disabled
                label="Persetujuan wajib"
                data-test="toggle-disabled"
              />
            </div>
          </Card>
        </section>

        <section aria-labelledby="heading-badge" className="space-y-6">
          <div>
            <h2
              id="heading-badge"
              className="tracking-heading text-ink text-2xl font-medium"
            >
              Badge dan StatusBadge
            </h2>
            <p className="measure text-ink-2 mt-1 text-sm">
              Tinggi 24 px, radius 12 px, selalu menampilkan ikon dan teks
              dengan kontras minimal 4,5:1.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card title="StatusBadge pemohon" as="h3">
              <div className="flex flex-wrap items-center gap-3">
                {STATUS_LIST.map((status) => (
                  <StatusBadge
                    key={status}
                    status={status}
                    data-test={`status-${status.toLowerCase().replace(/\s+/g, "-")}`}
                  />
                ))}
              </div>
            </Card>

            <Card title="Badge generik (5 tone)" as="h3">
              <div className="flex flex-wrap items-center gap-3">
                <Badge
                  tone="neutral"
                  icon={<FileCheck2 size={16} strokeWidth={1.5} />}
                  data-test="badge-neutral"
                >
                  Netral
                </Badge>
                <Badge
                  tone="success"
                  icon={<ShieldCheck size={16} strokeWidth={1.5} />}
                  data-test="badge-success"
                >
                  Stabil
                </Badge>
                <Badge
                  tone="warning"
                  icon={<Info size={16} strokeWidth={1.5} />}
                  data-test="badge-warning"
                >
                  Waspada
                </Badge>
                <Badge
                  tone="danger"
                  icon={<Info size={16} strokeWidth={1.5} />}
                  data-test="badge-danger"
                >
                  Berisiko
                </Badge>
                <Badge
                  tone="info"
                  icon={<Info size={16} strokeWidth={1.5} />}
                  data-test="badge-info"
                >
                  Informasi
                </Badge>
              </div>
            </Card>
          </div>
        </section>

        <section aria-labelledby="heading-card" className="space-y-6">
          <div>
            <h2
              id="heading-card"
              className="tracking-heading text-ink text-2xl font-medium"
            >
              Card
            </h2>
            <p className="measure text-ink-2 mt-1 text-sm">
              Permukaan kartu dengan batas 1 px, radius 8 px, dan elevasi e1.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card
              title="Ringkasan pendapatan"
              description="Periode Jun-Nov 2026 dari 3 platform"
              as="h3"
              action={
                <Button
                  variant="secondary"
                  size="md"
                  leadingIcon={<Download size={16} strokeWidth={1.5} />}
                >
                  Unduh PDF
                </Button>
              }
            >
              <p className="text-ink font-mono text-2xl font-medium tabular-nums">
                Rp 3.370.000
              </p>
              <p className="text-ink-2 mt-1 text-sm">
                Rata-rata pendapatan bersih per bulan
              </p>
            </Card>

            <Card>
              <p className="text-ink text-sm font-medium">Card tanpa header</p>
              <p className="measure text-ink-2 mt-2 text-sm">
                Digunakan untuk blok ringkas yang tidak membutuhkan judul dan
                garis pemisah bagian atas.
              </p>
            </Card>
          </div>
        </section>

        <section aria-labelledby="heading-keyboard" className="space-y-6">
          <div>
            <h2
              id="heading-keyboard"
              className="tracking-heading text-ink text-2xl font-medium"
            >
              Urutan fokus keyboard
            </h2>
            <p className="measure text-ink-2 mt-1 text-sm">
              Gunakan tombol Tab untuk berpindah antar kontrol berurutan, serta
              Spasi atau Enter untuk mengubah status Toggle.
            </p>
          </div>

          <Card>
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" data-test="kbd-btn">
                  Unggah rekap pendapatan
                </Button>
                <Button variant="secondary" href="/app" data-test="kbd-link">
                  Buka ringkasan
                </Button>
              </div>
              <div className="space-y-4">
                <Field label="Cari pemohon">
                  <Input data-test="kbd-input" placeholder="Nama atau kota" />
                </Field>
                <Field label="Nominal patokan">
                  <Input
                    data-test="kbd-input-prefix"
                    prefix="Rp"
                    inputMode="numeric"
                    placeholder="1000000"
                  />
                </Field>
                <Field label="Filter status">
                  <Select data-test="kbd-select" defaultValue="semua">
                    <option value="semua">Semua status</option>
                    <option value="terverifikasi">Terverifikasi</option>
                    <option value="menunggu">Menunggu</option>
                  </Select>
                </Field>
              </div>
              <Field label="Catatan singkat" required={false}>
                <Textarea
                  data-test="kbd-textarea"
                  placeholder="Catatan tambahan"
                />
              </Field>
              <div>
                <Toggle label="Izin akses aktif" data-test="kbd-toggle" />
              </div>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
