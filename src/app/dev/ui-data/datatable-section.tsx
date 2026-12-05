"use client";

import { useState } from "react";
import { Button, DataTable } from "@/components/ui";
import { DAFTAR_PEMOHON } from "@/data";
import type { PemohonPembiayaan } from "@/data";
import { PEMOHON_COLUMNS } from "./gallery-data";

export function DataTableSection() {
  const [pemohonRows, setPemohonRows] =
    useState<readonly PemohonPembiayaan[]>(DAFTAR_PEMOHON);

  return (
    <section aria-labelledby="heading-datatable" className="space-y-6">
      <div>
        <h2
          id="heading-datatable"
          className="tracking-heading text-ink text-2xl font-medium"
        >
          DataTable
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Tabel pemohon dengan pengurutan kolom angka dan tanggal serta paginasi
          lima baris per halaman.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          size="md"
          data-test="empty-table-data"
          onClick={() => setPemohonRows([])}
        >
          Kosongkan data
        </Button>
        <Button
          variant="secondary"
          size="md"
          data-test="restore-table-data"
          onClick={() => setPemohonRows(DAFTAR_PEMOHON)}
        >
          Pulihkan data
        </Button>
      </div>

      <div className="space-y-8" data-test="datatable-pemohon">
        <DataTable
          data={pemohonRows}
          columns={PEMOHON_COLUMNS}
          getRowKey={(row) => row.id}
          caption="Daftar pemohon portal pembiayaan"
          pageSize={5}
          emptyState={{
            title: "Daftar pemohon dikosongkan",
            description:
              "Klik Pulihkan data untuk menampilkan kembali seluruh pemohon.",
            action: (
              <Button
                variant="secondary"
                size="md"
                onClick={() => setPemohonRows(DAFTAR_PEMOHON)}
              >
                Pulihkan data
              </Button>
            ),
          }}
        />

        <div data-test="datatable-kosong">
          <DataTable
            data={[]}
            columns={PEMOHON_COLUMNS}
            getRowKey={(row) => row.id}
            caption="Daftar pemohon kosong"
            emptyState={{
              title: "Belum ada pemohon sesuai filter",
              description:
                "Ubah rentang pendapatan atau reset pencarian untuk melihat daftar pemohon.",
              action: (
                <Button variant="secondary" size="md">
                  Reset filter
                </Button>
              ),
            }}
          />
        </div>
      </div>
    </section>
  );
}
