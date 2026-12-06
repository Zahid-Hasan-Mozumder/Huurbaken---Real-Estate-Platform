import { useId } from "react";

export interface HuurbakenLogoProps {
  variant?: "default" | "light";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CONFIG = {
  sm: { markWidth: 34, markHeight: 30, textClass: "text-[1.25rem]", gapClass: "gap-2" },
  md: { markWidth: 42, markHeight: 37, textClass: "text-[1.5rem]", gapClass: "gap-2.5" },
  lg: { markWidth: 56, markHeight: 50, textClass: "text-[2rem]", gapClass: "gap-3" },
} as const;

export function HuurbakenLogo({
  variant = "default",
  showWordmark = true,
  size = "md",
  className = "",
}: HuurbakenLogoProps) {
  const uid = useId().replace(/:/g, "");
  const backMaskId = `hb-back-${uid}`;
  const townhouseMaskId = `hb-townhouse-${uid}`;

  const structureFill = variant === "light" ? "#FAF9F5" : "#13382B";
  const swooshFill = variant === "light" ? "#D9A842" : "#C8942E";
  const textColor = variant === "light" ? "text-canvas" : "text-forest-900";
  const { markWidth, markHeight, textClass, gapClass } = SIZE_CONFIG[size];

  return (
    <span
      className={`inline-flex items-center select-none ${gapClass} ${className}`}
      aria-label="Huurbaken"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 180 160"
        width={markWidth}
        height={markHeight}
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <mask id={backMaskId}>
            <rect width="180" height="160" fill="#FFFFFF" />
            <rect x="76" y="45" width="12" height="28" rx="1.5" fill="#000000" />
            <polygon points="106,27 134,39.5 134,90 106,90" fill="#000000" />
            <path d="M57 39 L121 100 L121 132 L16 132 L16 94 Z" fill="#000000" />
            <path d="M110 71 L136 58 L163 69 L163 112 L110 118 Z" fill="#000000" />
          </mask>
          <mask id={townhouseMaskId}>
            <rect width="180" height="160" fill="#FFFFFF" />
            <polygon points="128,81.5 137.5,80.5 137.5,89.5 128,90.5" fill="#000000" />
            <polygon points="141.5,80 151,79 151,88 141.5,89" fill="#000000" />
            <polygon points="128,94 137.5,93 137.5,102 128,103" fill="#000000" />
            <polygon points="141.5,92.5 151,91.5 151,100.5 141.5,101.5" fill="#000000" />
          </mask>
        </defs>

        <g mask={`url(#${backMaskId})`}>
          <path
            d="M68 32 C68 30.8 68.7 29.8 69.8 29.2 L99 14.8 C100.3 14.1 101.8 14.1 103.1 14.7 L140.2 31.4 C141.3 31.9 142 33 142 34.2 L142 86 L68 86 Z"
            fill={structureFill}
          />
        </g>

        <g fill={structureFill}>
          <polygon points="110,35.5 118.5,39.3 118.5,48.8 110,45" />
          <polygon points="122,40.9 130.5,44.7 130.5,54.2 122,50.4" />
          <polygon points="110,50.8 118.5,54.6 118.5,64.1 110,60.3" />
          <polygon points="122,56.2 130.5,60 130.5,69.5 122,65.7" />
        </g>

        <g mask={`url(#${townhouseMaskId})`}>
          <path
            d="M114 75.5 C114 74.2 114.8 73.1 116 72.6 L135.2 64.2 C136.3 63.7 137.5 63.7 138.6 64.1 L156.6 70.9 C157.8 71.4 158.6 72.5 158.6 73.8 L158.6 104.5 C144 105.6 129.5 108.4 114 113.5 Z"
            fill={structureFill}
          />
        </g>

        <path
          d="M55.2 47.6 C56.4 46.5 58.2 46.5 59.4 47.6 L116.8 102 C117.7 102.9 117.4 104.5 116.2 105 C107.6 108 99.6 111.1 92.2 114.4 C90.9 115 89.5 114 89.5 112.6 L89.5 94.4 L57.3 63.9 L34.8 85 L34.8 128.4 C34.8 129.8 33.4 130.7 32.1 130.2 C28.2 128.7 25.2 126.9 23.1 124.8 C22.5 124.2 22.2 123.4 22.2 122.5 L22.2 93.6 L11.8 93.6 C9.9 93.6 9 91.3 10.3 90 Z"
          fill={structureFill}
        />

        <g fill={structureFill}>
          <rect x="48" y="88" width="10.5" height="10.5" rx="1.6" />
          <rect x="61.5" y="88" width="10.5" height="10.5" rx="1.6" />
          <rect x="48" y="101.5" width="10.5" height="10.5" rx="1.6" />
          <rect x="61.5" y="101.5" width="10.5" height="10.5" rx="1.6" />
        </g>

        <path
          d="M16.5 116.5 C16.2 129.2 25.8 135.4 41.2 134.8 C64.8 133.9 94.5 120.2 124.5 112.4 C140.2 108.3 154.5 106.8 164.5 107.6 C153.2 109.2 138.8 113.5 121.8 120.2 C93.5 131.4 64.2 146.5 39.2 147.2 C21.8 147.7 12.6 135.8 15.8 116.5 Z"
          fill={swooshFill}
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-extrabold tracking-[-0.03em] leading-none ${textClass} ${textColor}`}
        >
          Huurbaken
        </span>
      )}
    </span>
  );
}
