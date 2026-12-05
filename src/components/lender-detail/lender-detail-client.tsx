"use client";

import {
  ArrowLeft,
  BadgeCheck,
  Info,
  MessageSquarePlus,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Button, StatusBadge, useToast } from "@/components/ui";
import type { StatusVerifikasiPemohon } from "@/data/types";
import { formatTanggal } from "@/lib/format";
import { AttentionFlagsCard } from "./attention-flags-card";
import { DetailStates } from "./detail-states";
import { MonthlyAndSources } from "./monthly-and-sources";
import { RequestDataModal } from "./request-data-modal";
import { SummaryAndChart } from "./summary-and-chart";
import type { LenderDetailClientProps } from "./types";

export function LenderDetailClient({ detail }: LenderDetailClientProps) {
  const { showToast } = useToast();
  const [statusOverride, setStatusOverride] =
    useState<StatusVerifikasiPemohon | null>(null);
  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const [lastRequestedNote, setLastRequestedNote] = useState<string | null>(
    null
  );
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  if (detail.statusAkses !== "aktif") {
    return <DetailStates detail={detail} />;
  }

  const currentStatus = statusOverride ?? detail.pemohon.status;
  const isVerified = currentStatus === "Terverifikasi";

  function handleMarkVerified() {
    if (isVerified) {
      return;
    }
    setStatusOverride("Terverifikasi");
    setLiveAnnouncement(
      `Status pemohon ${detail.statusAkses === "aktif" ? detail.pemohon.namaSamar : ""} diperbarui menjadi Terverifikasi.`
    );
    showToast({
      variant: "success",
      title: "Pemohon ditandai terverifikasi",
      description:
        "Status tinjauan diperbarui menjadi Terverifikasi untuk sesi ini.",
    });
  }

  function handleSubmitRequest(pesan: string) {
    setIsRequestOpen(false);
    setStatusOverride("Menunggu");
    setLastRequestedNote(pesan);
    setLiveAnnouncement("Permintaan data tambahan telah dikirim ke pemohon.");
    showToast({
      variant: "success",
      title: "Permintaan data tambahan dikirim",
      description:
        "Catatan permintaan tercatat sementara pada sesi prototype ini.",
    });
  }

  return (
    <div className="space-y-6">
      <p role="status" aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </p>

      <div>
        <Button
          href="/lender"
          variant="ghost"
          size="md"
          leadingIcon={<ArrowLeft size={16} strokeWidth={1.5} />}
          data-test="btn-back-to-lender-list"
          className="-ml-2"
        >
          Kembali ke daftar pemohon
        </Button>
      </div>

      <div
        role="note"
        data-test="detail-consent-banner"
        className="border-info bg-info-soft text-ink flex flex-wrap items-center gap-2.5 rounded-md border px-4 py-3 text-sm"
      >
        <ShieldCheck
          aria-hidden="true"
          size={18}
          strokeWidth={1.5}
          className="text-info shrink-0"
        />
        <span>
          Anda melihat data ini atas persetujuan pemohon, berlaku sampai{" "}
          <strong className="font-medium">
            {formatTanggal(detail.pemohon.batasAkses)}
          </strong>
          .
        </span>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1
              data-test="lender-detail-heading"
              className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
            >
              Detail pemohon {detail.pemohon.namaSamar}
            </h1>
            <StatusBadge
              status={currentStatus}
              data-test="detail-status-badge"
            />
          </div>
          <p className="text-ink-2 text-sm">
            {detail.pemohon.kota} · {detail.pemohon.jenisPembiayaan} · periode{" "}
            {detail.labelPeriode} · akses diberikan{" "}
            {formatTanggal(detail.pemohon.tanggalAkses)}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button
            type="button"
            variant="primary"
            size="md"
            leadingIcon={<BadgeCheck size={16} strokeWidth={1.5} />}
            disabled={isVerified}
            onClick={handleMarkVerified}
            data-test="btn-mark-verified"
          >
            {isVerified ? "Sudah terverifikasi" : "Tandai terverifikasi"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            leadingIcon={<MessageSquarePlus size={16} strokeWidth={1.5} />}
            onClick={() => setIsRequestOpen(true)}
            data-test="btn-request-additional-data"
          >
            Minta data tambahan
          </Button>
        </div>
      </div>

      {lastRequestedNote ? (
        <div
          role="status"
          data-test="detail-request-sent-note"
          className="border-border bg-champagne-tint text-ink rounded-md border px-4 py-3 text-sm"
        >
          <p className="font-medium">Permintaan data tambahan tercatat</p>
          <p className="text-ink-2 mt-0.5 text-xs">{lastRequestedNote}</p>
        </div>
      ) : null}

      <SummaryAndChart detail={detail} />

      <AttentionFlagsCard tandaPerhatian={detail.tandaPerhatian} />

      <MonthlyAndSources detail={detail} />

      <p className="border-border bg-surface-sunk text-ink-2 flex items-start gap-2 rounded-sm border px-3.5 py-2.5 text-xs leading-relaxed">
        <Info
          aria-hidden="true"
          size={16}
          strokeWidth={1.5}
          className="mt-0.5 shrink-0"
        />
        <span>
          Prototype: perubahan status verifikasi dan permintaan data tambahan
          hanya berlaku pada sesi ini dan tidak tersimpan antarhalaman.
        </span>
      </p>

      <RequestDataModal
        open={isRequestOpen}
        namaSamar={detail.pemohon.namaSamar}
        onClose={() => setIsRequestOpen(false)}
        onSubmitMessage={handleSubmitRequest}
      />
    </div>
  );
}
