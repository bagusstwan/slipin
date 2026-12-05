import {
  Button,
  Card,
  Field,
  Input,
  Select,
  Textarea,
  Toggle,
} from "@/components/ui";

export function KeyboardFocusSection() {
  return (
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
            <Textarea data-test="kbd-textarea" placeholder="Catatan tambahan" />
          </Field>
          <div>
            <Toggle label="Izin akses aktif" data-test="kbd-toggle" />
          </div>
        </div>
      </Card>
    </section>
  );
}
