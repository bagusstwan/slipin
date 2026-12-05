"use client";

import { StepTransition } from "@/components/motion";
import { Stepper } from "@/components/ui";
import { PlatformPicker } from "./platform-picker";
import { ReviewStep } from "./review-step";
import { SOURCE_STEPS, type SourcesClientProps } from "./types";
import { UploadStep } from "./upload-step";
import { useSourceFlow } from "./use-source-flow";

export function SourcesClient({
  platforms,
  initialOcrRows,
}: SourcesClientProps) {
  const flow = useSourceFlow(initialOcrRows);

  return (
    <div className="space-y-8">
      <div role="status" aria-live="polite" className="sr-only">
        {flow.stepAnnouncement}
      </div>

      <Stepper
        steps={SOURCE_STEPS}
        currentStep={flow.step}
        label="Tahapan unggah sumber data"
      />

      <StepTransition key={flow.step}>
        {flow.step === 1 ? (
          <PlatformPicker
            platforms={platforms}
            selected={flow.selectedPlatforms}
            focusHeading={flow.shouldFocusHeading}
            onHeadingFocused={flow.handleHeadingFocused}
            onToggle={flow.togglePlatform}
            onNext={() => flow.navigateToStep(2, "Unggah tangkapan layar")}
          />
        ) : flow.step === 2 ? (
          <UploadStep
            platforms={platforms}
            selectedPlatforms={flow.selectedPlatforms}
            filesByPlatform={flow.filesByPlatform}
            hasFailedReads={flow.hasFailedReads}
            hasSuccessReads={flow.hasSuccessReads}
            isProcessingReads={flow.isProcessingReads}
            focusHeading={flow.shouldFocusHeading}
            onHeadingFocused={flow.handleHeadingFocused}
            onAddFiles={flow.addFilesForPlatform}
            onRemoveFile={flow.removeFileForPlatform}
            onRetryFailed={flow.retryFailedReads}
            onBack={() => flow.navigateToStep(1, "Pilih platform")}
            onNext={() => flow.navigateToStep(3, "Tinjau hasil baca")}
          />
        ) : (
          <ReviewStep
            rows={flow.filteredOcrRows}
            platforms={platforms}
            usesFallbackRows={flow.usesFallbackOcrRows}
            focusHeading={flow.shouldFocusHeading}
            onHeadingFocused={flow.handleHeadingFocused}
            onUpdateAmount={flow.updateRowAmount}
            onUpdateDate={flow.updateRowDate}
            onBack={() => flow.navigateToStep(2, "Unggah tangkapan layar")}
            onSave={flow.handleSaveToSummary}
          />
        )}
      </StepTransition>
    </div>
  );
}
