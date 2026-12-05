import { TYPE_SCALE } from "./scale-data";

export function TypographySection() {
  return (
    <section className="mt-16 space-y-6" aria-labelledby="heading-tipografi">
      <div>
        <h2
          id="heading-tipografi"
          className="tracking-heading text-ink text-2xl font-medium"
        >
          Tipografi dan skala ukuran
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          IBM Plex Sans untuk antarmuka, IBM Plex Mono untuk angka dan kode,
          serta IBM Plex Serif khusus aksen judul editorial.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
          <p className="text-ink-3 text-xs font-medium">IBM Plex Sans</p>
          <p className="text-ink mt-2 font-sans text-lg font-normal">
            Bobot 400 untuk isi bacaan utama
          </p>
          <p className="text-ink-2 mt-1 font-sans text-base font-medium">
            Bobot 500 untuk judul bagian dan kontrol
          </p>
          <p className="text-ink-2 mt-1 font-sans text-sm font-semibold">
            Bobot 600 untuk penekanan terbatas
          </p>
        </div>
        <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
          <p className="text-ink-3 text-xs font-medium">IBM Plex Serif</p>
          <p className="tracking-heading text-ink mt-2 font-serif text-xl font-medium">
            Sampel judul editorial halaman publik
          </p>
          <p className="text-ink-3 mt-2 text-xs">
            Bobot 500, tidak dipakai di dalam shell aplikasi pekerja.
          </p>
        </div>
        <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
          <p className="text-ink-3 text-xs font-medium">IBM Plex Mono</p>
          <p className="text-ink mt-2 font-mono text-xl font-medium tabular-nums">
            Rp 3.710.000
          </p>
          <p className="text-ink-3 mt-2 font-mono text-xs">
            Kode verifikasi: SLP-2026-11-0482
          </p>
        </div>
      </div>

      <div className="divide-border border-border bg-surface shadow-e1 divide-y rounded-md border">
        {TYPE_SCALE.map((row) => (
          <div
            key={row.size}
            className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-baseline sm:gap-6 sm:px-6"
          >
            <div className="text-ink-3 w-36 shrink-0 font-mono text-xs tabular-nums">
              {row.spec} · {row.role}
            </div>
            <p
              data-scale={row.size}
              className={`text-ink min-w-0 break-words ${row.className}`}
            >
              {row.sample}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
          <p className="text-ink text-sm font-medium">
            Angka dengan tabular-nums
          </p>
          <div className="text-ink mt-3 space-y-1 font-sans text-lg tabular-nums">
            <p>Rp 3.710.000</p>
            <p>Rp 1.111.111</p>
            <p>Rp 2.888.888</p>
          </div>
        </div>
        <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
          <p className="text-ink text-sm font-medium">
            Angka tanpa tabular-nums (proporsional)
          </p>
          <div className="text-ink mt-3 space-y-1 font-sans text-lg">
            <p>Rp 3.710.000</p>
            <p>Rp 1.111.111</p>
            <p>Rp 2.888.888</p>
          </div>
        </div>
      </div>
    </section>
  );
}
