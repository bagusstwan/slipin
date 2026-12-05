"use client";

import { useRef, useState } from "react";
import { Button, Card, Dropzone, Stepper } from "@/components/ui";
import type { DropzoneFile } from "@/components/ui";
import { INITIAL_FILES, STEPPER_STEPS } from "./gallery-data";

export function StepperAndDropzoneSections() {
  const [step, setStep] = useState(2);
  const [files, setFiles] = useState<DropzoneFile[]>(INITIAL_FILES);
  const fileCounterRef = useRef(0);

  function handleFilesAdded(incoming: File[]) {
    setFiles((prev) => [
      ...prev,
      ...incoming.map((file) => {
        fileCounterRef.current += 1;
        return {
          id: `upload-${fileCounterRef.current}`,
          name: file.name,
          size: file.size,
          progress: 40,
          status: "memproses" as const,
        };
      }),
    ]);
  }

  function handleRemoveFile(id: string) {
    setFiles((prev) => prev.filter((item) => item.id !== id));
  }

  function simulateProgress() {
    setFiles((prev) =>
      prev.map((item) => {
        const nextProgress = Math.min(100, item.progress + 35);
        return {
          ...item,
          progress: nextProgress,
          status: nextProgress === 100 ? "selesai" : "memproses",
        };
      })
    );
  }

  return (
    <>
      <section aria-labelledby="heading-stepper" className="space-y-6">
        <div>
          <h2
            id="heading-stepper"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Stepper
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Alur tiga langkah unggahan sumber data dengan ringkasan ringkas pada
            ponsel.
          </p>
        </div>

        <Card>
          <div className="space-y-6">
            <Stepper steps={STEPPER_STEPS} currentStep={step} />
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="secondary"
                size="md"
                disabled={step <= 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                Langkah sebelumnya
              </Button>
              <Button
                variant="primary"
                size="md"
                disabled={step >= STEPPER_STEPS.length}
                onClick={() =>
                  setStep((s) => Math.min(STEPPER_STEPS.length, s + 1))
                }
              >
                Langkah berikutnya
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <section aria-labelledby="heading-dropzone" className="space-y-6">
        <div>
          <h2
            id="heading-dropzone"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Dropzone
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Validasi tipe JPG, PNG, atau PDF maksimal 10 MB serta daftar progres
            berkas.
          </p>
        </div>

        <Card
          title="Unggahan rekap mingguan"
          as="h3"
          action={
            <Button
              variant="secondary"
              size="md"
              onClick={simulateProgress}
              data-test="simulate-progress"
            >
              Simulasikan progres
            </Button>
          }
        >
          <Dropzone
            files={files}
            onFilesAdded={handleFilesAdded}
            onRemove={handleRemoveFile}
          />
        </Card>
      </section>
    </>
  );
}
