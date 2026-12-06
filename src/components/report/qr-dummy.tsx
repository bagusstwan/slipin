export interface QrDummyProps {
  matriks: boolean[][];
  kodeVerifikasi: string;
}

export function QrDummy({ matriks, kodeVerifikasi }: QrDummyProps) {
  const ukuran = matriks.length;

  return (
    <div className="flex items-start gap-3">
      <div className="border-border-strong bg-surface shrink-0 rounded-sm border p-1.5">
        <svg
          role="img"
          aria-label="QR ilustrasi (dummy), tidak dapat dipindai"
          data-test="report-qr-dummy"
          width={76}
          height={76}
          viewBox={`0 0 ${ukuran} ${ukuran}`}
          shapeRendering="crispEdges"
          className="block h-19 w-19"
        >
          <title>QR ilustrasi (dummy), tidak dapat dipindai</title>
          <rect
            x={0}
            y={0}
            width={ukuran}
            height={ukuran}
            fill="var(--surface)"
          />
          {matriks.map((baris, r) =>
            baris.map((aktif, c) =>
              aktif ? (
                <rect
                  key={`${r}-${c}`}
                  x={c}
                  y={r}
                  width={1}
                  height={1}
                  fill="var(--ink)"
                />
              ) : null
            )
          )}
        </svg>
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-ink-2 text-xs font-medium">Kode verifikasi</p>
        <p
          data-test="report-verification-code"
          className="text-ink font-mono text-xs font-medium break-all"
        >
          {kodeVerifikasi}
        </p>
        <p className="text-ink-3 text-xs leading-snug">
          QR ilustrasi (dummy), tidak dapat dipindai. Hanya untuk demonstrasi
          tampilan dokumen.
        </p>
      </div>
    </div>
  );
}
