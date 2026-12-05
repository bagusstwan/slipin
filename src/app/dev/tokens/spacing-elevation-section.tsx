import { SPACING_STEPS } from "./scale-data";

export function SpacingElevationSection() {
  return (
    <section className="mt-16 space-y-6" aria-labelledby="heading-spasi">
      <div>
        <h2
          id="heading-spasi"
          className="tracking-heading text-ink text-2xl font-medium"
        >
          Spasi, radius, elevasi, dan gerak
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Semua ukuran spasi mengikuti kelipatan 4 px; dua level elevasi;
          transisi hover 120 ms.
        </p>
      </div>

      <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
        <h3 className="text-ink text-base font-medium">Grid spasi 4 px</h3>
        <div className="mt-4 space-y-3">
          {SPACING_STEPS.map((step) => (
            <div key={step.token} className="flex items-center gap-4">
              <span className="text-ink-3 w-24 font-mono text-xs tabular-nums">
                {step.token}
              </span>
              <div className={`bg-primary h-3 rounded-sm ${step.boxClass}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border-border-strong bg-surface rounded-sm border p-6">
          <p className="text-ink-3 font-mono text-xs">rounded-sm (4 px)</p>
          <p className="text-ink mt-1 text-sm">Input dan lencana</p>
        </div>
        <div className="border-border-strong bg-surface rounded-md border p-6">
          <p className="text-ink-3 font-mono text-xs">rounded-md (8 px)</p>
          <p className="text-ink mt-1 text-sm">Kartu dan tombol</p>
        </div>
        <div className="border-border-strong bg-surface rounded-lg border p-6">
          <p className="text-ink-3 font-mono text-xs">rounded-lg (12 px)</p>
          <p className="text-ink mt-1 text-sm">Modal dan panel dialog</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div
          data-elevation="e1"
          className="border-border bg-surface shadow-e1 rounded-md border p-6"
        >
          <p className="text-ink-3 font-mono text-xs">shadow-e1</p>
          <p className="text-ink mt-1 text-sm">
            Kartu permukaan dengan garis batas 1 px dan bayangan 1 px.
          </p>
        </div>
        <div
          data-elevation="e2"
          className="border-border bg-surface shadow-e2 rounded-lg border p-6"
        >
          <p className="text-ink-3 font-mono text-xs">shadow-e2</p>
          <p className="text-ink mt-1 text-sm">
            Menu mengambang, popover, dan jendela modal.
          </p>
        </div>
      </div>

      <div
        id="fokus"
        className="border-border bg-surface shadow-e1 flex flex-wrap items-center gap-4 rounded-md border p-6"
      >
        <button
          type="button"
          data-focus-demo="button"
          className="bg-primary duration-fast ease-standard hover:bg-primary-hover min-h-11 rounded-md px-4 py-2 text-sm font-medium text-white transition-colors"
        >
          Simpan perubahan (hover 120 ms)
        </button>
        <a
          href="#fokus"
          data-focus-demo="link"
          className="text-primary duration-fast ease-standard hover:text-primary-hover inline-flex min-h-11 items-center rounded-sm px-2 text-sm font-medium transition-colors"
        >
          Tautan uji fokus keyboard
        </a>
      </div>
    </section>
  );
}
