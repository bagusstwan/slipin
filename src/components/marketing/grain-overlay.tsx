export function GrainOverlay() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full opacity-[0.02]"
    >
      <defs>
        <filter id="slipin-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <pattern
          id="slipin-grain-tile"
          width="160"
          height="160"
          patternUnits="userSpaceOnUse"
        >
          <rect width="160" height="160" filter="url(#slipin-grain)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#slipin-grain-tile)" />
    </svg>
  );
}
