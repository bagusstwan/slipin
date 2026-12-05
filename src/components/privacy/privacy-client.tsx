"use client";

import { AccessTable } from "./access-table";
import { AccessTimeline } from "./access-timeline";
import { DataManagement } from "./data-management";
import { DeleteDialog } from "./delete-dialog";
import { RevokeDialog } from "./revoke-dialog";
import type { PrivacyClientProps } from "./types";
import { usePrivacyState } from "./use-privacy-state";

export function PrivacyClient(props: PrivacyClientProps) {
  const state = usePrivacyState(props);

  return (
    <div className="space-y-6">
      <p role="status" aria-live="polite" className="sr-only">
        {state.liveAnnouncement}
      </p>

      <div>
        <h2
          data-test="privacy-heading"
          className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
        >
          Persetujuan dan privasi
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Atur lembaga yang dapat melihat laporan Anda, pantau kapan tautan
          dibuka, dan unduh atau hapus salinan data pribadi.
        </p>
      </div>

      <AccessTable
        daftarAkses={state.daftarAkses}
        onRevokeClick={state.openRevokeDialog}
        onRestoreDemo={state.handleRestoreDemoData}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <AccessTimeline
            riwayat={state.riwayatAkses}
            onRestoreDemo={state.handleRestoreDemoData}
          />
        </div>

        <div className="lg:col-span-5">
          <DataManagement
            isDataDeleted={state.isDataDeleted}
            onExportData={state.handleExportData}
            onOpenDeleteModal={state.openDeleteModal}
            onRestoreDemo={state.handleRestoreDemoData}
          />
        </div>
      </div>

      <RevokeDialog
        target={state.revokeTarget}
        onClose={state.closeRevokeDialog}
        onConfirm={state.confirmRevokeAccess}
      />

      <DeleteDialog
        open={state.isDeleteModalOpen}
        onClose={state.closeDeleteModal}
        onConfirmDelete={state.confirmDeleteAllData}
      />
    </div>
  );
}
