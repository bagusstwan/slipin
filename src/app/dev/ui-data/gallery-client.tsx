"use client";

import { DataTableSection } from "./datatable-section";
import { DialogAndToastSection } from "./dialog-toast-section";
import { StatAndSkeletonSections } from "./stat-skeleton-section";
import { StepperAndDropzoneSections } from "./stepper-dropzone-section";

export function UiDataGalleryClient() {
  return (
    <div className="mt-12 space-y-12">
      <StatAndSkeletonSections />
      <StepperAndDropzoneSections />
      <DialogAndToastSection />
      <DataTableSection />
    </div>
  );
}
