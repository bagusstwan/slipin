"use client";

import {
  AlertTriangle,
  Download,
  Info,
  Printer,
  Share2,
  ShieldOff,
} from "lucide-react";
import { useId } from "react";
import { Button, Card, Field, Select, Toggle } from "@/components/ui";
import { cn } from "@/lib/cn";
import { PILIHAN_PERIODE, type PilihanPeriode } from "@/lib/period";
import { ActiveShareCard } from "./active-share-card";
import type { DemoReportMode, TautanAktifState } from "./types";

export interface SettingsPanelProps {
  periode: PilihanPeriode;
  sertakanPlatform: boolean;
  sertakanBiaya: boolean;
  sertakanSimulasi: boolean;
  demoMode: DemoReportMode;
  cukupData: boolean;
  isPreparingPdf: boolean;
  tautanAktif: TautanAktifState | null;
  onChangePeriode: (periode: PilihanPeriode) => void;
  onTogglePlatform: (checked: boolean) => void;
  onToggleBiaya: (checked: boolean) => void;
  onToggleSimulasi: (checked: boolean) => void;
  onChangeDemoMode: (mode: DemoReportMode) => void;
  onDownloadPdf: () => void;
  onPrintReport: () => void;
  onOpenShareModal: () => void;
  onRevokeAccess: () => void;
  onSimulateExpiry: () => void;
}

export function SettingsPanel({
  periode,
  sertakanPlatform,
  sertakanBiaya,
  sertakanSimulasi,
  demoMode,
  cukupData,
  isPreparingPdf,
  tautanAktif,
  onChangePeriode,
  onTogglePlatform,
  onToggleBiaya,
  onToggleSimulasi,
  onChangeDemoMode,
  onDownloadPdf,
  onPrintReport,
  onOpenShareModal,
  onRevokeAccess,
  onSimulateExpiry,
}: SettingsPanelProps) {
  const periodRadioName = useId();
  const hasActiveLink = tautanAktif?.status === "Aktif";

  return (
    <div data-print-hide="true" className="space-y-6">
      <Card
        as="h3"
        title="Pengaturan laporan"
        description="Sesuaikan cakupan bulan dan komponen yang tampil pada dokumen."
      >
        <div className="space-y-5">
          <fieldset className="space-y-2">
            <legend className="text-ink text-sm font-medium">
              Periode laporan
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {PILIHAN_PERIODE.map((bulan) => {
                const selected = periode === bulan;
                return (
                  <label
                    key={bulan}
                    data-test={`report-period-${bulan}`}
                    className={cn(
                      "duration-fast ease-standard focus-within:ring-primary inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-offset-1",
                      selected
                        ? "border-primary bg-primary text-ink-inverse"
                        : "border-control-border bg-surface text-ink hover:bg-surface-sunk"
                    )}
                  >
                    <input
                      type="radio"
                      name={`period-${periodRadioName}`}
                      value={String(bulan)}
                      checked={selected}
                      onChange={() => onChangePeriode(bulan)}
                      className="sr-only"
                    />
                    <span>{bulan} bulan</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="border-border space-y-2 border-t pt-4">
            <p className="text-ink text-sm font-medium">Isi yang disertakan</p>
            <div className="flex flex-col gap-1">
              <Toggle
                checked={sertakanPlatform}
                onCheckedChange={onTogglePlatform}
                label="Rincian per platform"
                data-test="toggle-report-platform"
              />
              <Toggle
                checked={sertakanBiaya}
                onCheckedChange={onToggleBiaya}
                label="Sertakan biaya"
                data-test="toggle-report-expense"
              />
              <Toggle
                checked={sertakanSimulasi}
                onCheckedChange={onToggleSimulasi}
                label="Sertakan simulasi"
                data-test="toggle-report-simulation"
              />
            </div>
          </div>

          <div className="border-border border-t pt-4">
            <Field label="Tampilan pratinjau">
              <Select
                value={demoMode}
                onChange={(event) =>
                  onChangeDemoMode(event.target.value as DemoReportMode)
                }
                data-test="select-report-demo-mode"
              >
                <option value="normal">Normal (6 bulan tersedia)</option>
                <option value="insufficient">Data belum cukup</option>
              </Select>
            </Field>
          </div>

          <div className="border-border space-y-3 border-t pt-4">
            {!cukupData ? (
              <div
                role="alert"
                data-test="reports-disabled-reason"
                className="border-warning bg-warning-soft text-warning-ink flex items-start gap-2 rounded-sm border px-3 py-2.5 text-xs leading-relaxed"
              >
                <AlertTriangle
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0"
                />
                <span>
                  Tombol Unduh PDF, Cetak, dan Bagikan dinonaktifkan karena data
                  yang tersedia masih kurang dari 3 bulan catatan.
                </span>
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <Button
                type="button"
                variant="primary"
                size="md"
                leadingIcon={<Download size={16} strokeWidth={1.5} />}
                loading={isPreparingPdf}
                disabled={!cukupData}
                onClick={onDownloadPdf}
                data-test="btn-download-pdf"
                className="w-full"
              >
                {isPreparingPdf ? "Menyiapkan PDF..." : "Unduh PDF"}
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="md"
                leadingIcon={<Printer size={16} strokeWidth={1.5} />}
                disabled={!cukupData}
                onClick={onPrintReport}
                data-test="btn-print-report"
                className="w-full"
              >
                Cetak
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="md"
                leadingIcon={<Share2 size={16} strokeWidth={1.5} />}
                disabled={!cukupData}
                onClick={onOpenShareModal}
                data-test="btn-open-share-modal"
                className="w-full"
              >
                Bagikan tautan
              </Button>

              <Button
                type="button"
                variant="danger"
                size="md"
                leadingIcon={<ShieldOff size={16} strokeWidth={1.5} />}
                disabled={!cukupData || !hasActiveLink}
                onClick={onRevokeAccess}
                data-test="btn-revoke-toolbar"
                className="w-full"
              >
                Cabut akses
              </Button>
            </div>
          </div>

          <p className="border-border bg-surface-sunk text-ink-3 flex items-start gap-2 rounded-sm border px-3 py-2 text-xs leading-relaxed">
            <Info
              aria-hidden="true"
              size={16}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0"
            />
            <span>Pratinjau: perubahan tidak tersimpan antarhalaman.</span>
          </p>
        </div>
      </Card>

      {tautanAktif ? (
        <ActiveShareCard
          tautanAktif={tautanAktif}
          onSimulateExpiry={onSimulateExpiry}
          onRevokeAccess={onRevokeAccess}
        />
      ) : null}
    </div>
  );
}
