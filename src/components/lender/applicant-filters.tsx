"use client";

import { Download, RotateCcw, Search } from "lucide-react";
import { Button, Card, Field, Input, Select } from "@/components/ui";
import {
  FILTER_RENTANG_BERSIH_OPTIONS,
  FILTER_STATUS_OPTIONS,
  FILTER_TANGGAL_AKSES_OPTIONS,
  type FilterRentangBersih,
  type FilterStatusPemohon,
  type FilterTanggalAkses,
} from "@/lib/lender";
import type { LenderDemoMode } from "./types";

export interface ApplicantFiltersProps {
  kueri: string;
  status: FilterStatusPemohon;
  rentangBersih: FilterRentangBersih;
  tanggalAkses: FilterTanggalAkses;
  demoMode: LenderDemoMode;
  hasilCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  isLoading: boolean;
  onChangeKueri: (val: string) => void;
  onChangeStatus: (val: FilterStatusPemohon) => void;
  onChangeRentangBersih: (val: FilterRentangBersih) => void;
  onChangeTanggalAkses: (val: FilterTanggalAkses) => void;
  onChangeDemoMode: (mode: LenderDemoMode) => void;
  onResetFilters: () => void;
  onExportCsv: () => void;
}

export function ApplicantFilters({
  kueri,
  status,
  rentangBersih,
  tanggalAkses,
  demoMode,
  hasilCount,
  totalCount,
  hasActiveFilters,
  isLoading,
  onChangeKueri,
  onChangeStatus,
  onChangeRentangBersih,
  onChangeTanggalAkses,
  onChangeDemoMode,
  onResetFilters,
  onExportCsv,
}: ApplicantFiltersProps) {
  return (
    <Card
      as="h2"
      title="Saring daftar pemohon"
      description={`Menampilkan ${hasilCount} dari ${totalCount} pemohon yang sesuai kriteria.`}
      action={
        <div className="flex flex-wrap items-center gap-2">
          {hasActiveFilters ? (
            <Button
              type="button"
              variant="secondary"
              size="md"
              leadingIcon={<RotateCcw size={16} strokeWidth={1.5} />}
              onClick={onResetFilters}
              data-test="btn-reset-lender-filters"
            >
              Reset filter
            </Button>
          ) : null}

          <Button
            type="button"
            variant="primary"
            size="md"
            leadingIcon={<Download size={16} strokeWidth={1.5} />}
            disabled={isLoading || hasilCount === 0}
            onClick={onExportCsv}
            data-test="btn-export-lender-csv"
          >
            Ekspor CSV (simulasi)
          </Button>
        </div>
      }
      data-test="lender-filters-card"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Field label="Cari nama samaran, kota, atau jenis">
            <Input
              type="search"
              value={kueri}
              onChange={(event) => onChangeKueri(event.target.value)}
              placeholder="Contoh: Medan atau KPR"
              prefix={<Search aria-hidden="true" size={16} strokeWidth={1.5} />}
              data-test="lender-search-input"
            />
          </Field>
        </div>

        <div className="lg:col-span-2">
          <Field label="Status verifikasi">
            <Select
              value={status}
              onChange={(event) =>
                onChangeStatus(event.target.value as FilterStatusPemohon)
              }
              data-test="lender-filter-status"
            >
              {FILTER_STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="lg:col-span-2">
          <Field label="Bersih rata-rata">
            <Select
              value={rentangBersih}
              onChange={(event) =>
                onChangeRentangBersih(event.target.value as FilterRentangBersih)
              }
              data-test="lender-filter-income"
            >
              {FILTER_RENTANG_BERSIH_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="lg:col-span-2">
          <Field label="Tanggal akses">
            <Select
              value={tanggalAkses}
              onChange={(event) =>
                onChangeTanggalAkses(event.target.value as FilterTanggalAkses)
              }
              data-test="lender-filter-date"
            >
              {FILTER_TANGGAL_AKSES_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="lg:col-span-2">
          <Field label="Tampilan demo">
            <Select
              value={demoMode}
              onChange={(event) =>
                onChangeDemoMode(event.target.value as LenderDemoMode)
              }
              data-test="lender-demo-mode"
            >
              <option value="normal">Normal (12 pemohon)</option>
              <option value="loading">Memuat data</option>
              <option value="empty">Daftar kosong</option>
            </Select>
          </Field>
        </div>
      </div>
    </Card>
  );
}
