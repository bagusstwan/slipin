import type { ReactNode } from "react";

export type DataTableAlign = "left" | "right";
export type DataTableSortType = "string" | "number" | "date";
export type DataTableSortDirection = "none" | "ascending" | "descending";

export type DataTableCellValue = string | number | null | undefined;

export interface DataTableColumn<T> {
  id: string;
  header: string;
  accessor?: (row: T) => DataTableCellValue;
  render?: (row: T) => ReactNode;
  align?: DataTableAlign;
  sortable?: boolean;
  sortType?: DataTableSortType;
  sortValue?: (row: T) => DataTableCellValue;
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
  getRowClassName?: (row: T) => string | undefined;
  regionLabel?: string;
  className?: string;
}

export interface SortState {
  columnId: string;
  direction: Exclude<DataTableSortDirection, "none">;
}
