"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import {
  renderSortIcon,
  sortAnnouncement,
  sortTableRows,
} from "./data-table/helpers";
import { DataTablePagination } from "./data-table/pagination";
import type {
  DataTableAlign,
  DataTableColumn,
  DataTableEmptyState,
  DataTableProps,
  DataTableSortDirection,
  DataTableSortType,
  SortState,
} from "./data-table/types";
import { EmptyState } from "./empty-state";

export type {
  DataTableAlign,
  DataTableColumn,
  DataTableEmptyState,
  DataTableProps,
  DataTableSortDirection,
  DataTableSortType,
};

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
  getRowClassName,
  regionLabel,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState | null>(null);
  const [page, setPage] = useState(1);
  const regionRef = useRef<HTMLDivElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const pendingFocusRef = useRef<"prev" | "next" | "region" | null>(null);

  const sortedData = useMemo(
    () => sortTableRows(data, columns, sort),
    [columns, data, sort]
  );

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

  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(sortedData.length / safePageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  useEffect(() => {
    const target = pendingFocusRef.current;
    if (!target) {
      return;
    }
    pendingFocusRef.current = null;
    if (target === "prev" && !isFirstPage) {
      prevButtonRef.current?.focus();
    } else if (target === "next" && !isLastPage) {
      nextButtonRef.current?.focus();
    } else {
      regionRef.current?.focus();
    }
  }, [currentPage, isFirstPage, isLastPage]);

  function handlePrevPage() {
    const nextPage = Math.max(1, currentPage - 1);
    if (nextPage <= 1 && document.activeElement === prevButtonRef.current) {
      pendingFocusRef.current = nextPage >= totalPages ? "region" : "next";
    }
    setPage(nextPage);
  }

  function handleNextPage() {
    const nextPage = Math.min(totalPages, currentPage + 1);
    if (
      nextPage >= totalPages &&
      document.activeElement === nextButtonRef.current
    ) {
      pendingFocusRef.current = nextPage <= 1 ? "region" : "prev";
    }
    setPage(nextPage);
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

  const startIndex = (currentPage - 1) * safePageSize;
  const endIndex = Math.min(startIndex + safePageSize, sortedData.length);
  const pageRows = sortedData.slice(startIndex, endIndex);

  return (
    <div className={cn("w-full", className)}>
      <div
        ref={regionRef}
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
                  sort?.columnId === column.id ? sort.direction : "none";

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
            {pageRows.map((row, index) => {
              const rowClassName = getRowClassName?.(row);
              return (
                <tr
                  key={getRowKey(row, startIndex + index)}
                  className={cn(
                    "border-border duration-fast ease-standard h-12 border-b transition-colors last:border-b-0",
                    rowClassName ?? "bg-surface hover:bg-bg"
                  )}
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
              );
            })}
          </tbody>
        </table>
      </div>

      <DataTablePagination
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalCount={sortedData.length}
        isFirstPage={isFirstPage}
        isLastPage={isLastPage}
        prevButtonRef={prevButtonRef}
        nextButtonRef={nextButtonRef}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
      />
    </div>
  );
}
