import { Download, FileCheck2, Info, ShieldCheck } from "lucide-react";
import { Badge, Button, Card, StatusBadge, Toggle } from "@/components/ui";
import type { StatusVerifikasiPemohon } from "@/data/types";

const STATUS_LIST: StatusVerifikasiPemohon[] = [
  "Terverifikasi",
  "Menunggu",
  "Perlu tinjauan",
  "Dicabut",
];

export function ToggleSection() {
  return (
    <section aria-labelledby="heading-toggle" className="space-y-6">
      <div>
        <h2
          id="heading-toggle"
          className="tracking-heading text-ink text-2xl font-medium"
        >
          Toggle
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Sakelar dengan label teks aktif atau nonaktif dan area sentuh minimal
          44 x 44 px.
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
  );
}

export function BadgeAndCardSections() {
  return (
    <>
      <section aria-labelledby="heading-badge" className="space-y-6">
        <div>
          <h2
            id="heading-badge"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Badge dan StatusBadge
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Tinggi 24 px, radius 12 px, selalu menampilkan ikon dan teks dengan
            kontras minimal 4,5:1.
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
    </>
  );
}
