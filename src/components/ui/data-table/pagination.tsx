import type { RefObject } from "react";
import { Button } from "../button";

export function DataTablePagination({
  totalPages,
  startIndex,
  endIndex,
  totalCount,
  isFirstPage,
  isLastPage,
  prevButtonRef,
  nextButtonRef,
  onPrevPage,
  onNextPage,
}: {
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalCount: number;
  isFirstPage: boolean;
  isLastPage: boolean;
  prevButtonRef: RefObject<HTMLButtonElement | null>;
  nextButtonRef: RefObject<HTMLButtonElement | null>;
  onPrevPage: () => void;
  onNextPage: () => void;
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Paginasi tabel"
      className="mt-4 flex flex-wrap items-center justify-between gap-3"
    >
      <p className="text-ink-2 text-sm tabular-nums">
        Menampilkan {startIndex + 1}-{endIndex} dari {totalCount}
      </p>
      <div className="flex items-center gap-2">
        <Button
          ref={prevButtonRef}
          variant="secondary"
          size="md"
          disabled={isFirstPage}
          onClick={onPrevPage}
        >
          Sebelumnya
        </Button>
        <Button
          ref={nextButtonRef}
          variant="secondary"
          size="md"
          disabled={isLastPage}
          onClick={onNextPage}
        >
          Berikutnya
        </Button>
      </div>
    </nav>
  );
}
