"use client";

import { Calculator } from "lucide-react";
import { useState } from "react";
import { Button, Card, Field, Input } from "@/components/ui";
import type { AsumsiPerkiraanBensin } from "@/data/asumsiBiaya";
import {
  MAX_HARGA_BBM_PERKIRAAN,
  MAX_JARAK_PERKIRAAN_KM,
  MAX_KONSUMSI_PERKIRAAN,
  perkirakanBensin,
  validasiAngkaPerkiraan,
} from "@/lib/expense";
import { formatRupiah } from "@/lib/format";

export interface AutoEstimatorProps {
  asumsi: AsumsiPerkiraanBensin;
  onApply: (estimatedRupiah: number) => void;
}

export function AutoEstimator({ asumsi, onApply }: AutoEstimatorProps) {
  const [jarakRaw, setJarakRaw] = useState(String(asumsi.jarakKmPerBulan));
  const [konsumsiRaw, setKonsumsiRaw] = useState(
    String(asumsi.konsumsiKmPerLiter)
  );
  const [hargaRaw, setHargaRaw] = useState(String(asumsi.hargaPerLiter));

  const jarakCheck = validasiAngkaPerkiraan(jarakRaw, {
    label: "Jarak tempuh",
    batasMaks: MAX_JARAK_PERKIRAAN_KM,
  });
  const konsumsiCheck = validasiAngkaPerkiraan(konsumsiRaw, {
    label: "Konsumsi kendaraan",
    harusLebihDariNol: true,
    batasMaks: MAX_KONSUMSI_PERKIRAAN,
  });
  const hargaCheck = validasiAngkaPerkiraan(hargaRaw, {
    label: "Perkiraan harga BBM",
    batasMaks: MAX_HARGA_BBM_PERKIRAAN,
  });

  const allValid =
    jarakCheck.valid &&
    konsumsiCheck.valid &&
    hargaCheck.valid &&
    jarakCheck.value !== null &&
    konsumsiCheck.value !== null &&
    hargaCheck.value !== null;

  const hasilPerkiraan = allValid
    ? perkirakanBensin(
        jarakCheck.value as number,
        konsumsiCheck.value as number,
        hargaCheck.value as number
      )
    : null;

  return (
    <Card
      as="h3"
      title="Perkirakan otomatis"
      description="Bantuan hitungan cepat untuk baris bensin / pengisian daya (perkiraan, bukan angka pasti)."
      data-test="auto-estimator-card"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field
            label="Jarak tempuh per bulan"
            error={jarakCheck.error ?? undefined}
          >
            <Input
              type="text"
              inputMode="decimal"
              suffix="km"
              value={jarakRaw}
              onChange={(event) => setJarakRaw(event.target.value)}
              data-test="estimator-jarak"
              className="font-mono tabular-nums"
            />
          </Field>

          <Field
            label="Konsumsi kendaraan"
            error={konsumsiCheck.error ?? undefined}
          >
            <Input
              type="text"
              inputMode="decimal"
              suffix="km/l"
              value={konsumsiRaw}
              onChange={(event) => setKonsumsiRaw(event.target.value)}
              data-test="estimator-konsumsi"
              className="font-mono tabular-nums"
            />
          </Field>

          <Field
            label="Perkiraan harga BBM"
            error={hargaCheck.error ?? undefined}
          >
            <Input
              type="text"
              inputMode="decimal"
              prefix="Rp"
              suffix="/l"
              value={hargaRaw}
              onChange={(event) => setHargaRaw(event.target.value)}
              data-test="estimator-harga"
              className="font-mono tabular-nums"
            />
          </Field>
        </div>

        <div className="border-border bg-surface-sunk flex flex-col gap-3 rounded-sm border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <Calculator
              aria-hidden="true"
              size={18}
              strokeWidth={1.5}
              className="text-accent-ink mt-0.5 shrink-0"
            />
            <div>
              <p className="text-ink-2 text-xs">
                Hasil hitungan bensin (perkiraan, bukan angka pasti)
              </p>
              <p
                data-test="estimator-result"
                className="text-ink font-mono text-base font-medium tabular-nums"
              >
                {hasilPerkiraan !== null ? formatRupiah(hasilPerkiraan) : "-"}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="md"
            disabled={hasilPerkiraan === null}
            onClick={() => {
              if (hasilPerkiraan !== null) {
                onApply(hasilPerkiraan);
              }
            }}
            data-test="btn-apply-estimator"
          >
            Terapkan perkiraan
          </Button>
        </div>
      </div>
    </Card>
  );
}
