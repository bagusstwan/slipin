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
    <Card className="p-4 sm:p-5">
      <div aria-hidden="true" className="pointer-events-none select-none">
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
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-ink text-sm font-medium">{lembaga}</p>
        <Badge tone="success">Aktif</Badge>
      </div>
      <p className="text-ink-2 text-xs">{dataDilihat}</p>
      <p className="text-ink-3 text-xs">
        Berlaku hingga {formatTanggal(masaBerlaku)} · Dapat dicabut kapan saja
      </p>
    </Card>
  );
}
