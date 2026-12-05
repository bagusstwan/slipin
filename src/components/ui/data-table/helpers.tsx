import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import type { ReactNode } from "react";
import type {
  DataTableColumn,
  DataTableSortDirection,
  DataTableSortType,
  SortState,
} from "./types";

export function compareValues(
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

export function sortTableRows<T>(
  data: readonly T[],
  columns: readonly DataTableColumn<T>[],
  sort: SortState | null
): readonly T[] {
  if (!sort || data.length === 0) {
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
}

export function renderSortIcon(direction: DataTableSortDirection): ReactNode {
  switch (direction) {
    case "ascending":
      return <ArrowUp aria-hidden="true" size={16} strokeWidth={1.5} />;
    case "descending":
      return <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} />;
    case "none":
      return <ArrowUpDown aria-hidden="true" size={16} strokeWidth={1.5} />;
  }
}

export function sortAnnouncement(direction: DataTableSortDirection): string {
  switch (direction) {
    case "ascending":
      return ", urut naik";
    case "descending":
      return ", urut turun";
    case "none":
      return ", belum diurutkan";
  }
}
