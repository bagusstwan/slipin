"use client";

import { formatRupiah } from "@/lib/format";
import { ConsiderationsCard } from "./considerations-card";
import { InputPanel } from "./input-panel";
import { ResultPanel } from "./result-panel";
import type { SimulationClientProps } from "./types";
import { useSimulation } from "./use-simulation";

export function SimulationClient({
  bersihRataRata,
  defaultSkenario,
}: SimulationClientProps) {
  const sim = useSimulation({ bersihRataRata, defaultSkenario });

  return (
    <div className="space-y-6">
      <p role="status" aria-live="polite" className="sr-only">
        {sim.liveAnnouncement}
      </p>

      <div>
        <h2
          data-test="sim-heading"
          className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
        >
          Simulasi cicilan aman
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Ukur kemampuan cicilan terhadap pendapatan bersih rata-rata 6 bulan (
          {formatRupiah(bersihRataRata)} per bulan) dengan ambang zona Aman
          (&le;30%), Waspada (31-40%), dan Berisiko (&gt;40%).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <InputPanel
            jenisPembiayaan={sim.jenisPembiayaan}
            pokokRaw={sim.pokokRaw}
            tenorRaw={sim.tenorRaw}
            bungaRaw={sim.bungaRaw}
            errors={sim.errors}
            onChangeJenis={sim.setJenisPembiayaan}
            onChangePokok={sim.updatePokok}
            onChangeTenor={sim.updateTenor}
            onChangeBunga={sim.updateBunga}
            onReset={sim.resetToDefault}
          />
        </div>

        <div className="space-y-6 lg:col-span-7">
          <ResultPanel
            bersihRataRata={bersihRataRata}
            summary={sim.summary}
            includeInReport={sim.includeInReport}
            onSaveSimulation={sim.handleSaveSimulation}
            onToggleInclude={sim.handleToggleIncludeInReport}
          />

          <ConsiderationsCard summary={sim.summary} />
        </div>
      </div>
    </div>
  );
}
