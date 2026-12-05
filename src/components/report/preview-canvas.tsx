"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";
import type { DataLaporanPendapatan } from "@/lib/report";
import { DocumentPage, type ReportZoomLevel } from "./document-page";

export interface PreviewCanvasProps {
  laporan: DataLaporanPendapatan;
  zoom: ReportZoomLevel;
  onZoomChange: (zoom: ReportZoomLevel) => void;
}

const ZOOM_OPTIONS: readonly { value: ReportZoomLevel; label: string }[] = [
  { value: "100", label: "100%" },
  { value: "75", label: "75%" },
];

export function PreviewCanvas({
  laporan,
  zoom,
  onZoomChange,
}: PreviewCanvasProps) {
  const groupName = useId();

  return (
    <div
      data-report-preview-shell="true"
      className="border-border bg-surface-sunk rounded-md border p-3 sm:p-5"
    >
      <div
        data-print-hide="true"
        className="mb-4 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <h3 className="text-ink text-sm font-medium">
            Pratinjau dokumen (A4)
          </h3>
          <p className="text-ink-3 text-xs">
            Tampilan kertas A4 siap cetak atau dibagikan melalui tautan.
          </p>
        </div>

        <fieldset className="border-border bg-surface flex items-center gap-1 rounded-md border p-1">
          <legend className="sr-only">Zoom</legend>
          <span
            aria-hidden="true"
            className="text-ink-3 px-2 text-xs font-medium"
          >
            Zoom
          </span>
          {ZOOM_OPTIONS.map((option) => {
            const active = zoom === option.value;
            return (
              <label
                key={option.value}
                data-test={`report-zoom-${option.value}`}
                className={cn(
                  "duration-fast ease-standard focus-within:ring-primary inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm px-3 text-xs font-medium transition-colors focus-within:ring-2 focus-within:ring-offset-1",
                  active
                    ? "bg-primary text-ink-inverse"
                    : "text-ink-2 hover:bg-surface-sunk hover:text-ink"
                )}
              >
                <input
                  type="radio"
                  name={`zoom-${groupName}`}
                  value={option.value}
                  checked={active}
                  onChange={() => onZoomChange(option.value)}
                  className="sr-only"
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </fieldset>
      </div>

      <div data-report-canvas="true" className="overflow-x-auto pb-1">
        <DocumentPage laporan={laporan} zoom={zoom} />
      </div>
    </div>
  );
}
