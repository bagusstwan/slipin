"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./button";
import { EmptyState } from "./empty-state";

export type DataTableAlign = "left" | "right";
export type DataTableSortType = "string" | "number" | "date";
export type DataTableSortDirection = "none" | "ascending" | "descending";

export interface DataTableColumn<T> {
  id: string;
  header: string;
  accessor?: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  align?: DataTableAlign;
  sortable?: boolean;
  sortType?: DataTableSortType;
  sortValue?: (row: T) => string | number;
}

export interface DataTableEmptyState {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export interface DataTableProps<T> {
  data: readonly T[];
  columns: readonly DataTableColumn<T>[];
  getRowKey: (row: T, index: number) => string;
  caption: string;
  captionHidden?: boolean;
  pageSize?: number;
  emptyState?: DataTableEmptyState;
  regionLabel?: string;
  className?: string;
}

interface SortState {
  columnId: string;
  direction: Exclude<DataTableSortDirection, "none">;
}

function compareValues(
  a: string | number,
  b: string | number,
  sortType: DataTableSortType
): number {
  if (sortType === "number") {
    return Number(a) - Number(b);
  }
  const strA = String(a);
  const strB = String(b);
  if (sortType === "date") {
    return strA < strB ? -1 : strA > strB ? 1 : 0;
  }
  return strA.localeCompare(strB, "id");
}

function renderSortIcon(direction: DataTableSortDirection): ReactNode {
  switch (direction) {
    case "ascending":
      return <ArrowUp aria-hidden="true" size={16} strokeWidth={1.5} />;
    case "descending":
      return <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} />;
    case "none":
      return <ArrowUpDown aria-hidden="true" size={16} strokeWidth={1.5} />;
  }
}

function sortAnnouncement(direction: DataTableSortDirection): string {
  switch (direction) {
    case "ascending":
      return ", urut naik";
    case "descending":
      return ", urut turun";
    case "none":
      return ", belum diurutkan";
  }
}

export function DataTable<T>({
  data,
  columns,
  getRowKey,
  caption,
  captionHidden = true,
  pageSize = 5,
  emptyState = {
    title: "Belum ada data",
    description: "Data akan tampil di sini setelah tersedia.",
  },
  regionLabel,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState | null>(null);
  const [page, setPage] = useState(1);

  const sortedData = useMemo(() => {
    if (!sort) {
      return data;
    }
    const column = columns.find((col) => col.id === sort.columnId);
    if (!column) {
      return data;
    }
    const extractor = column.sortValue ?? column.accessor;
    if (!extractor) {
      return data;
    }
    const inferredType: DataTableSortType =
      column.sortType ??
      (typeof extractor(data[0]) === "number" ? "number" : "string");

    const copied = [...data];
    copied.sort((rowA, rowB) => {
      const cmp = compareValues(extractor(rowA), extractor(rowB), inferredType);
      return sort.direction === "ascending" ? cmp : -cmp;
    });
    return copied;
  }, [columns, data, sort]);

  function handleSort(columnId: string) {
    setPage(1);
    setSort((prev) => {
      if (!prev || prev.columnId !== columnId) {
        return { columnId, direction: "ascending" };
      }
      if (prev.direction === "ascending") {
        return { columnId, direction: "descending" };
      }
      return null;
    });
  }

  if (data.length === 0) {
    return (
      <div className={className}>
        <EmptyState
          icon={emptyState.icon}
          title={emptyState.title}
          description={emptyState.description}
          action={emptyState.action}
        />
      </div>
    );
  }

  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(sortedData.length / safePageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const startIndex = (currentPage - 1) * safePageSize;
  const endIndex = Math.min(startIndex + safePageSize, sortedData.length);
  const pageRows = sortedData.slice(startIndex, endIndex);

  return (
    <div className={cn("w-full", className)}>
      <div
        role="region"
        tabIndex={0}
        aria-label={regionLabel ?? caption}
        className="border-border bg-surface shadow-e1 relative w-full overflow-x-auto rounded-md border"
      >
        <table className="w-full border-collapse text-left">
          <caption
            className={cn(
              captionHidden
                ? "sr-only"
                : "border-border text-ink border-b px-4 py-3 text-left text-sm font-medium"
            )}
          >
            {caption}
          </caption>
          <thead className="bg-surface-sunk">
            <tr>
              {columns.map((column) => {
                const direction: DataTableSortDirection =
                  sort?.columnId === column.id
                    ? sort.direction
                    : column.sortable
                      ? "none"
                      : "none";

                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={column.sortable ? direction : undefined}
                    data-col-id={column.id}
                    className={cn(
                      "border-border text-ink-2 h-12 border-b px-4 text-xs font-medium whitespace-nowrap",
                      column.align === "right" && "text-right"
                    )}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(column.id)}
                        className={cn(
                          "text-ink-2 duration-fast ease-standard hover:text-ink relative inline-flex min-h-11 items-center gap-1.5 rounded-sm font-medium transition-colors",
                          column.align === "right" && "ml-auto flex-row-reverse"
                        )}
                      >
                        <span>{column.header}</span>
                        {renderSortIcon(direction)}
                        <span className="sr-only">
                          {sortAnnouncement(direction)}
                        </span>
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row, index) => (
              <tr
                key={getRowKey(row, startIndex + index)}
                className="border-border bg-surface duration-fast ease-standard hover:bg-bg h-12 border-b transition-colors last:border-b-0"
              >
                {columns.map((column) => {
                  const content = column.render
                    ? column.render(row)
                    : column.accessor
                      ? column.accessor(row)
                      : null;
                  return (
                    <td
                      key={column.id}
                      data-cell-col={column.id}
                      className={cn(
                        "text-ink h-12 px-4 py-2 text-sm whitespace-nowrap",
                        column.align === "right" && "text-right tabular-nums"
                      )}
                    >
                      {content}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <nav
        aria-label="Paginasi tabel"
        className="mt-4 flex flex-wrap items-center justify-between gap-3"
      >
        <p className="text-ink-2 text-sm tabular-nums">
          Menampilkan {startIndex + 1}-{endIndex} dari {sortedData.length}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Sebelumnya
          </Button>
          <Button
            variant="secondary"
            size="md"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Berikutnya
          </Button>
        </div>
      </nav>
    </div>
  );
}
