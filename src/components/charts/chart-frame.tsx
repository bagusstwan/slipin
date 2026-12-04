"use client";

import { BarChart3 } from "lucide-react";
import {
  useEffect,
  useId,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import {
  Button,
  Card,
  DataTable,
  EmptyState,
  Skeleton,
  type DataTableColumn,
} from "@/components/ui";
import { cn } from "@/lib/cn";

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

export function useElementWidth(ref: RefObject<Element | null>): number {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const updateWidth = () => {
      const nextWidth = Math.round(node.getBoundingClientRect().width);
      setWidth((prev) => (prev === nextWidth ? prev : nextWidth));
    };

    const rafId = requestAnimationFrame(updateWidth);

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateWidth);
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", updateWidth);
      };
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      const measured = entry
        ? Math.round(entry.contentRect.width)
        : Math.round(node.getBoundingClientRect().width);
      setWidth((prev) => (prev === measured ? prev : measured));
    });
    observer.observe(node);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [ref]);

  return width;
}

export function useRevealOnce(
  ref: RefObject<Element | null>,
  enabled = true
): {
  revealed: boolean;
  reducedMotion: boolean;
} {
  const reducedMotion = useReducedMotion();
  const [intersected, setIntersected] = useState(false);

  useEffect(() => {
    if (!enabled || reducedMotion || intersected) {
      return;
    }
    const node = ref.current;
    if (!node) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() => setIntersected(true));
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIntersected(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, [enabled, intersected, reducedMotion, ref]);

  return {
    revealed: reducedMotion || intersected,
    reducedMotion,
  };
}

export interface ChartFrameProps<T> {
  title: string;
  summary: string;
  tableColumns: readonly DataTableColumn<T>[];
  tableRows: readonly T[];
  getRowKey?: (row: T, index: number) => string;
  tableCaption?: string;
  loading?: boolean;
  height?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function ChartFrame<T>({
  title,
  summary,
  tableColumns,
  tableRows,
  getRowKey = (_, index) => String(index),
  tableCaption,
  loading = false,
  height = 260,
  emptyTitle = "Belum ada data pendapatan",
  emptyDescription = "Unggah rekap mingguan Anda agar grafik dan ringkasan dapat ditampilkan.",
  emptyAction,
  className,
  children,
}: ChartFrameProps<T>) {
  const [showTable, setShowTable] = useState(false);
  const contentId = useId();
  const isEmpty = tableRows.length === 0;

  return (
    <Card className={cn("w-full", className)}>
      <div className="mb-4 flex min-h-11 flex-wrap items-center justify-between gap-2">
        <h3 className="tracking-heading text-ink text-lg font-medium">
          {title}
        </h3>
        {!loading && !isEmpty ? (
          <Button
            type="button"
            variant="ghost"
            size="md"
            aria-controls={contentId}
            aria-pressed={showTable}
            onClick={() => setShowTable((prev) => !prev)}
          >
            {showTable ? "Lihat sebagai grafik" : "Lihat sebagai tabel"}
          </Button>
        ) : (
          <span className="h-11 sm:h-10" aria-hidden="true" />
        )}
      </div>

      <div id={contentId}>
        {loading ? (
          <div style={{ height }}>
            <Skeleton
              variant="block"
              label={`Memuat ${title}`}
              className="h-full w-full"
            />
          </div>
        ) : isEmpty ? (
          <EmptyState
            icon={<BarChart3 size={32} strokeWidth={1.5} />}
            title={emptyTitle}
            description={emptyDescription}
            action={emptyAction}
          />
        ) : showTable ? (
          <DataTable
            data={tableRows}
            columns={tableColumns}
            getRowKey={getRowKey}
            caption={tableCaption ?? title}
            pageSize={Math.max(1, tableRows.length)}
          />
        ) : (
          <div>{children}</div>
        )}
      </div>

      {loading ? (
        <div className="mt-4 flex min-h-5 items-center">
          <Skeleton variant="line" label="Memuat ringkasan" className="w-3/4" />
        </div>
      ) : !isEmpty ? (
        <p className="text-ink-2 mt-4 text-sm">{summary}</p>
      ) : null}
    </Card>
  );
}
