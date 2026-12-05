import { Upload } from "lucide-react";
import { Button, Card, Field, Input, Select, Textarea } from "@/components/ui";
import type { ButtonSize, ButtonVariant } from "@/components/ui";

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

export function ButtonSection() {
  return (
    <section aria-labelledby="heading-button" className="space-y-6">
      <div>
        <h2
          id="heading-button"
          className="tracking-heading text-ink text-2xl font-medium"
        >
          Button
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Empat varian dalam ukuran sedang (44 px di mobile, 40 px di desktop)
          dan besar (48 px).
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
  );
}

export function FormControlsSection() {
  return (
    <section aria-labelledby="heading-form" className="space-y-6">
      <div>
        <h2
          id="heading-form"
          className="tracking-heading text-ink text-2xl font-medium"
        >
          Field, Input, Select, dan Textarea
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Kontrol formulir bertinggi minimal 44 px dengan label terhubung, teks
          bantuan, dan pesan kesalahan.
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
  );
}
