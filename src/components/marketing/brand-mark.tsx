export function SlipinMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className={inverted ? "shrink-0 text-white" : "text-primary shrink-0"}
    >
      <rect
        x="3"
        y="4"
        width="14"
        height="16"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M7 9.5H13M7 13H11"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect
        x="13"
        y="8"
        width="8"
        height="12"
        rx="2.5"
        className={
          inverted
            ? "fill-primary stroke-accent"
            : "fill-accent-soft stroke-accent"
        }
        strokeWidth="1.5"
      />
    </svg>
  );
}
