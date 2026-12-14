import type { VehicleArtKind } from "@/content/types";

/**
 * Stylised side-profile illustrations used until the client supplies real
 * fleet photographs. Illustrations avoid showing a specific make or model,
 * so the site never implies a vehicle that is not in the fleet.
 */

type Shape = {
  body: string;
  windows: string[];
  wheels: [number, number];
  headlight: [number, number, number, number];
  stripe?: [number, number, number];
  label: string;
};

const shapes: Record<VehicleArtKind, Shape> = {
  hatchback: {
    body: "M60 104 L62 84 Q66 74 80 72 L118 70 L146 48 Q152 44 162 44 L222 44 Q236 44 244 56 L256 76 Q262 80 262 90 L262 104 Q262 108 258 108 L64 108 Q60 108 60 104 Z",
    windows: [
      "M124 70 L150 50 L190 50 L190 70 Z",
      "M196 50 L222 50 Q232 50 238 60 L244 70 L196 70 Z",
    ],
    wheels: [96, 226],
    headlight: [62, 80, 12, 6],
    label: "hatchback car",
  },
  sedan: {
    body: "M40 100 L42 86 Q46 78 60 76 L104 72 L136 50 Q142 46 152 46 L206 46 Q216 46 224 54 L244 72 L270 76 Q280 78 280 88 L280 102 Q280 108 274 108 L46 108 Q40 108 40 100 Z",
    windows: [
      "M112 72 L140 52 L176 52 L176 72 Z",
      "M182 52 L204 52 Q212 52 218 58 L232 72 L182 72 Z",
    ],
    wheels: [84, 236],
    headlight: [42, 82, 14, 6],
    label: "sedan car",
  },
  suv: {
    body: "M40 102 L40 80 Q42 72 52 70 L88 68 L108 42 Q112 36 122 36 L240 36 Q254 36 260 48 L272 68 Q280 72 280 82 L280 102 Q280 108 274 108 L46 108 Q40 108 40 102 Z",
    windows: [
      "M96 68 L114 42 L160 42 L160 68 Z",
      "M166 42 L208 42 L208 68 L166 68 Z",
      "M214 42 L238 42 Q248 42 254 52 L262 68 L214 68 Z",
    ],
    wheels: [86, 238],
    headlight: [41, 76, 14, 7],
    label: "SUV",
  },
  mpv: {
    body: "M34 102 L34 84 Q36 75 48 73 L78 70 L110 40 Q116 34 128 34 L248 34 Q264 34 270 46 L280 70 Q286 74 286 84 L286 102 Q286 108 280 108 L40 108 Q34 108 34 102 Z",
    windows: [
      "M88 70 L114 42 L156 42 L156 70 Z",
      "M162 42 L206 42 L206 70 L162 70 Z",
      "M212 42 L246 42 Q258 42 262 52 L270 70 L212 70 Z",
    ],
    wheels: [82, 242],
    headlight: [35, 78, 16, 7],
    stripe: [34, 286, 88],
    label: "seven-seater MPV",
  },
  luxury: {
    body: "M28 100 L30 88 Q34 79 52 77 L104 72 L140 48 Q148 43 160 43 L214 43 Q228 43 238 52 L262 72 L282 76 Q292 79 292 89 L292 102 Q292 108 286 108 L34 108 Q28 108 28 100 Z",
    windows: [
      "M114 72 L144 50 L184 50 L184 72 Z",
      "M190 50 L212 50 Q222 50 230 57 L248 72 L190 72 Z",
    ],
    wheels: [80, 246],
    headlight: [30, 84, 16, 5],
    stripe: [30, 290, 92],
    label: "premium sedan",
  },
  tempo: {
    body: "M20 104 L20 62 Q20 52 30 48 L58 42 L76 22 Q80 18 90 18 L290 18 Q300 18 300 28 L300 104 Q300 108 296 108 L24 108 Q20 108 20 104 Z",
    windows: [
      "M64 44 L82 24 L102 24 L102 46 Z",
      "M110 26 H148 V54 H110 Z",
      "M154 26 H192 V54 H154 Z",
      "M198 26 H236 V54 H198 Z",
      "M242 26 H290 V54 H242 Z",
    ],
    wheels: [66, 254],
    headlight: [21, 66, 14, 8],
    stripe: [20, 300, 74],
    label: "Tempo Traveller van",
  },
  urbania: {
    body: "M18 104 L18 70 Q20 58 34 54 L60 48 L90 22 Q96 18 106 18 L288 18 Q302 18 302 32 L302 104 Q302 108 298 108 L22 108 Q18 108 18 104 Z",
    windows: ["M74 48 L98 26 L292 26 L292 52 L74 52 Z"],
    wheels: [70, 252],
    headlight: [19, 72, 18, 6],
    stripe: [18, 302, 80],
    label: "Force Urbania style van",
  },
  bus: {
    body: "M10 104 L10 26 Q10 14 22 14 L298 14 Q310 14 310 26 L310 104 Q310 108 306 108 L14 108 Q10 108 10 104 Z",
    windows: [
      "M14 22 H44 V66 H14 Z",
      "M54 24 H94 V58 H54 Z",
      "M100 24 H140 V58 H100 Z",
      "M146 24 H186 V58 H146 Z",
      "M192 24 H232 V58 H192 Z",
      "M238 24 H302 V58 H238 Z",
    ],
    wheels: [62, 258],
    headlight: [11, 84, 14, 8],
    stripe: [10, 310, 70],
    label: "mini bus",
  },
};

export function VehicleArt({
  kind,
  className = "",
  tone = "dark",
}: {
  kind: VehicleArtKind;
  className?: string;
  /** "dark" for dark backgrounds, "light" for light cards */
  tone?: "dark" | "light";
}) {
  const s = shapes[kind];
  const body = kind === "luxury" ? "#2b5259" : "var(--color-leaf)";
  const glass = tone === "dark" ? "var(--color-lime)" : "#e8efc0";
  const tyre = tone === "dark" ? "#081a1d" : "var(--color-ink)";
  const road = tone === "dark" ? "rgb(255 255 255 / 0.35)" : "rgb(16 41 46 / 0.25)";

  return (
    <svg viewBox="0 0 320 140" className={className} role="img" aria-label={`Illustration of a ${s.label}`}>
      <ellipse cx="160" cy="124" rx="140" ry="6" fill="rgb(0 0 0 / 0.18)" />
      <line
        x1="0"
        y1="134"
        x2="320"
        y2="134"
        stroke={road}
        strokeWidth="2"
        strokeDasharray="10 14"
        strokeLinecap="round"
      />
      <path d={s.body} fill={body} />
      <path d={s.body} fill="url(#rv-sheen)" opacity="0.35" />
      {s.stripe ? (
        <rect x={s.stripe[0]} y={s.stripe[2]} width={s.stripe[1] - s.stripe[0]} height="4" fill="var(--color-lime)" opacity="0.55" />
      ) : null}
      {s.windows.map((d) => (
        <path key={d} d={d} fill={glass} />
      ))}
      <rect x={s.headlight[0]} y={s.headlight[1]} width={s.headlight[2]} height={s.headlight[3]} rx="3" fill="#fff7c2" />
      {s.wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="108" r="18" fill={tyre} />
          <circle cx={cx} cy="108" r="8.5" fill="#c9cfc4" />
          <circle cx={cx} cy="108" r="3" fill={tyre} />
        </g>
      ))}
      <defs>
        <linearGradient id="rv-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
