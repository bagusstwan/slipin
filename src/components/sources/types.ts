import type { StepperStep } from "@/components/ui";
import type { HasilBacaOCR, PlatformId, PlatformInfo } from "@/data/types";

export type SourceStep = 1 | 2 | 3;

export const SOURCE_STEPS: readonly StepperStep[] = [
  { id: "platform", label: "Pilih platform" },
  { id: "unggah", label: "Unggah tangkapan layar" },
  { id: "tinjau", label: "Tinjau hasil baca" },
];

export interface SourcesClientProps {
  platforms: readonly PlatformInfo[];
  initialOcrRows: readonly HasilBacaOCR[];
}

export interface SourcePlatformOption extends PlatformInfo {
  id: PlatformId;
}
