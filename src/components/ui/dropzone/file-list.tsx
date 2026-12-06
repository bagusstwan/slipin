import { CheckCircle2, FileText, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatFileSize, STATUS_LABEL, type DropzoneFile } from "./helpers";

export function DropzoneFileList({
  files,
  onRemove,
  disabled = false,
}: {
  files: readonly DropzoneFile[];
  onRemove: (id: string) => void;
  disabled?: boolean;
}) {
  if (files.length === 0) {
    return null;
  }

  return (
    <ul className="space-y-3" aria-label="Daftar berkas unggahan">
      {files.map((file) => {
        const clamped = Math.min(Math.max(Math.round(file.progress), 0), 100);
        return (
          <li
            key={file.id}
            className="border-border bg-surface shadow-e1 rounded-md border p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <span
                  aria-hidden="true"
                  className="bg-surface-sunk text-ink-2 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm"
                >
                  {file.status === "selesai" ? (
                    <CheckCircle2
                      size={16}
                      strokeWidth={1.5}
                      className="text-success"
                    />
                  ) : (
                    <FileText size={16} strokeWidth={1.5} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-ink truncate text-sm font-medium">
                    {file.name}
                  </p>
                  <p className="text-ink-3 mt-0.5 font-mono text-xs tabular-nums">
                    {formatFileSize(file.size)} · {STATUS_LABEL[file.status]} (
                    {clamped}%)
                  </p>
                  {file.errorMessage ? (
                    <p className="text-danger mt-1 text-xs font-medium">
                      {file.errorMessage}
                    </p>
                  ) : null}
                </div>
              </div>

              <button
                type="button"
                disabled={disabled}
                tabIndex={disabled ? -1 : undefined}
                onClick={() => onRemove(file.id)}
                aria-label={`Hapus ${file.name}`}
                className="text-ink-2 duration-fast ease-standard hover:bg-surface-sunk hover:text-ink inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md transition-colors disabled:pointer-events-none disabled:opacity-60"
              >
                <X aria-hidden="true" size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div
              role="progressbar"
              aria-label={`Progres ${file.name}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={clamped}
              className="border-control-border bg-surface-sunk mt-3 h-2 w-full overflow-hidden rounded-sm border"
            >
              <div
                className={cn(
                  "duration-panel ease-standard h-full transition-[width]",
                  file.status === "gagal" ? "bg-danger" : "bg-primary"
                )}
                style={{ width: `${clamped}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
