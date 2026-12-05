"use client";

import { RotateCcw } from "lucide-react";
import { Button, Card, Field, Input, Select } from "@/components/ui";
import type { JenisPembiayaan } from "@/data/types";
import { JENIS_PEMBIAYAAN_OPTIONS } from "@/lib/simulation-view";
import type { SimulationErrors } from "./types";

export interface InputPanelProps {
  jenisPembiayaan: JenisPembiayaan;
  pokokRaw: string;
  tenorRaw: string;
  bungaRaw: string;
  errors: SimulationErrors;
  onChangeJenis: (jenis: JenisPembiayaan) => void;
  onChangePokok: (value: string) => void;
  onChangeTenor: (value: string) => void;
  onChangeBunga: (value: string) => void;
  onReset: () => void;
}

export function InputPanel({
  jenisPembiayaan,
  pokokRaw,
  tenorRaw,
  bungaRaw,
  errors,
  onChangeJenis,
  onChangePokok,
  onChangeTenor,
  onChangeBunga,
  onReset,
}: InputPanelProps) {
  return (
    <Card
      as="h3"
      title="Parameter simulasi"
      description="Ubah angka untuk menguji kemampuan cicilan terhadap pendapatan bersih Anda."
    >
      <div className="space-y-4">
        <Field label="Jenis pembiayaan">
          <Select
            value={jenisPembiayaan}
            onChange={(event) =>
              onChangeJenis(event.target.value as JenisPembiayaan)
            }
            data-test="sim-jenis"
          >
            {JENIS_PEMBIAYAAN_OPTIONS.map((jenis) => (
              <option key={jenis} value={jenis}>
                {jenis}
              </option>
            ))}
          </Select>
        </Field>

        <Field
          label="Nominal pembiayaan"
          hint="Contoh batas: Rp 1 sampai Rp 5.000.000.000."
          error={errors.pokok}
        >
          <Input
            type="text"
            inputMode="numeric"
            prefix="Rp"
            value={pokokRaw}
            onChange={(event) => onChangePokok(event.target.value)}
            data-test="sim-pokok"
            className="font-mono tabular-nums"
          />
        </Field>

        <Field
          label="Tenor"
          hint="Jangka waktu pelunasan antara 1 hingga 360 bulan."
          error={errors.tenor}
        >
          <Input
            type="text"
            inputMode="numeric"
            suffix="bulan"
            value={tenorRaw}
            onChange={(event) => onChangeTenor(event.target.value)}
            data-test="sim-tenor"
            className="font-mono tabular-nums"
          />
        </Field>

        <Field
          label="Suku bunga per tahun (perkiraan, bukan penawaran)"
          hint="Angka perkiraan bunga tahunan (0% sampai 48%). Isi 0 untuk simulasi tanpa bunga."
          error={errors.bunga}
        >
          <Input
            type="text"
            inputMode="decimal"
            suffix={<span className="whitespace-nowrap">% / thn</span>}
            value={bungaRaw}
            onChange={(event) => onChangeBunga(event.target.value)}
            data-test="sim-bunga"
            className="font-mono tabular-nums"
          />
        </Field>

        <div className="border-border border-t pt-4">
          <Button
            type="button"
            variant="secondary"
            size="md"
            leadingIcon={<RotateCcw size={16} strokeWidth={1.5} />}
            onClick={onReset}
            data-test="btn-reset-sim"
          >
            Gunakan skenario contoh
          </Button>
        </div>
      </div>
    </Card>
  );
}
