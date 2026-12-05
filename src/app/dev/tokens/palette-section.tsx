import { SWATCH_GROUPS } from "./scale-data";

export function PaletteSection() {
  return (
    <section className="mt-12 space-y-8" aria-labelledby="heading-palet">
      <div>
        <h2
          id="heading-palet"
          className="tracking-heading text-ink text-2xl font-medium"
        >
          Palet warna
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Semua komponen hanya dapat mengakses warna dari token berikut.
        </p>
      </div>

      <div className="space-y-8">
        {SWATCH_GROUPS.map((group) => (
          <div key={group.title} className="space-y-3">
            <div>
              <h3 className="text-ink text-lg font-medium">{group.title}</h3>
              <p className="text-ink-2 text-sm">{group.description}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <div
                  key={item.token}
                  className="border-border bg-surface shadow-e1 overflow-hidden rounded-md border"
                >
                  <div
                    className={`px-4 py-5 text-sm font-medium ${item.bgClass} ${item.textClass} ${item.borderClass ?? ""}`}
                  >
                    {item.sample}
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-3 text-xs">
                    <span className="text-ink font-mono">{item.token}</span>
                    <span className="text-ink-3 font-mono">{item.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
