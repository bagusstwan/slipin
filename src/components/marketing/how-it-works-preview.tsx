"use client";

import { Badge, Card, Dropzone, type DropzoneFile } from "@/components/ui";
import { HASIL_BACA_OCR } from "@/data";
import { formatTanggal } from "@/lib/format";

const STATIC_DROPZONE_FILES: readonly DropzoneFile[] = HASIL_BACA_OCR.slice(
  0,
  2
).map((item, idx) => ({
  id: item.id,
  name: `rekap-${item.platform}-${item.tanggal}.png`,
  size: (idx + 1) * 380_000,
  progress: 100,
  status: "selesai",
}));

export function StaticDropzonePreview() {
  return (
    <Card className="bg-surface-sunk/85 border-border p-4 shadow-none sm:p-5">
      <div aria-hidden="true" inert className="pointer-events-none select-none">
        <Dropzone
          files={STATIC_DROPZONE_FILES}
          onFilesAdded={() => {}}
          onRemove={() => {}}
          disabled
          label="Contoh area unggah rekap mingguan"
        />
      </div>
      <p className="sr-only">
        Pratinjau unggah rekap {STATIC_DROPZONE_FILES.length} berkas contoh:
        selesai dibaca.
      </p>
    </Card>
  );
}

export function StaticApprovalPreview({
  lembaga,
  dataDilihat,
  masaBerlaku,
}: {
  lembaga: string;
  dataDilihat: string;
  masaBerlaku: string;
}) {
  return (
    <Card className="border-border bg-surface-sunk/85 space-y-4 p-5 shadow-none sm:p-6">
      <div className="bg-champagne-tint border-border-strong flex flex-wrap items-center justify-between gap-2 rounded-md border px-3.5 py-2.5">
        <p className="text-ink text-sm font-medium">{lembaga}</p>
        <Badge tone="success">Aktif</Badge>
      </div>
      <p className="text-ink-2 text-sm">{dataDilihat}</p>
      <p className="text-ink-3 border-border border-t pt-3 font-mono text-xs">
        Berlaku hingga {formatTanggal(masaBerlaku)} · Dapat dicabut kapan saja
      </p>
    </Card>
  );
}
