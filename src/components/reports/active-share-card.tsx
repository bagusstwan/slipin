"use client";

import { Ban, CheckCircle2, Clock, ShieldOff } from "lucide-react";
import type { ReactNode } from "react";
import { Badge, Button, Card } from "@/components/ui";
import type { StatusAkses } from "@/data/types";
import { formatTanggal } from "@/lib/format";
import type { TautanAktifState } from "./types";

const STATUS_BADGE_MAP: Record<
  StatusAkses,
  { tone: "success" | "warning" | "danger"; icon: ReactNode }
> = {
  Aktif: {
    tone: "success",
    icon: <CheckCircle2 size={14} strokeWidth={1.5} />,
  },
  Kedaluwarsa: {
    tone: "warning",
    icon: <Clock size={14} strokeWidth={1.5} />,
  },
  Dicabut: {
    tone: "danger",
    icon: <Ban size={14} strokeWidth={1.5} />,
  },
};

export interface ActiveShareCardProps {
  tautanAktif: TautanAktifState;
  onSimulateExpiry: () => void;
  onRevokeAccess: () => void;
}

export function ActiveShareCard({
  tautanAktif,
  onSimulateExpiry,
  onRevokeAccess,
}: ActiveShareCardProps) {
  return (
    <Card
      as="h3"
      title="Tautan aktif"
      description="Tautan berbagi yang dibuat pada sesi ini."
      data-test="active-share-card"
    >
      <div className="space-y-3 text-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-ink font-medium">{tautanAktif.lembaga}</p>
            <p
              data-test="active-share-expiry"
              className="text-ink-2 mt-0.5 text-xs"
            >
              Berlaku {tautanAktif.masaBerlakuLabel} (sampai{" "}
              {formatTanggal(tautanAktif.tanggalBerakhirIso)})
            </p>
          </div>
          <Badge
            tone={STATUS_BADGE_MAP[tautanAktif.status].tone}
            icon={STATUS_BADGE_MAP[tautanAktif.status].icon}
            data-test="active-share-status"
          >
            {tautanAktif.status}
          </Badge>
        </div>

        {tautanAktif.status === "Aktif" ? (
          <div className="border-border flex flex-col gap-2 border-t pt-3">
            <Button
              type="button"
              variant="secondary"
              size="md"
              leadingIcon={<Clock size={16} strokeWidth={1.5} />}
              onClick={onSimulateExpiry}
              data-test="btn-simulate-expiry"
              className="w-full"
            >
              Pratinjau: simulasikan kedaluwarsa
            </Button>
            <Button
              type="button"
              variant="danger"
              size="md"
              leadingIcon={<ShieldOff size={16} strokeWidth={1.5} />}
              onClick={onRevokeAccess}
              data-test="btn-revoke-active-card"
              className="w-full"
            >
              Cabut akses
            </Button>
          </div>
        ) : null}
      </div>
    </Card>
  );
}
