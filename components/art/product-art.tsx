import { useId, type ReactNode } from "react";

import type { ProductArt as ProductArtSpec } from "@/lib/menu";
import { cn } from "@/lib/utils";

type ArtProps = {
  className?: string;
  label?: string;
};

function a11y(label?: string) {
  return label ? { role: "img" as const, "aria-label": label } : { "aria-hidden": true as const };
}

const BUBBLES = [
  [92, 128, 14, 5],
  [146, 150, 18, 6],
  [104, 212, 16, 5],
  [150, 226, 11, 4],
] as const;

const SPECKLES = [
  [84, 122],
  [101, 134],
  [137, 117],
  [158, 129],
  [79, 158],
  [92, 192],
  [149, 201],
  [110, 228],
  [133, 239],
  [154, 172],
] as const;

const ICE_CUBES = [
  { x: 78, y: 104, size: 24, rotate: "rotate(-14 90 116)" },
  { x: 112, y: 110, size: 22, rotate: "rotate(10 123 121)" },
  { x: 142, y: 104, size: 23, rotate: "rotate(22 153.5 115.5)" },
] as const;

function Cup({ id, className, label, children }: ArtProps & { id: string; children: ReactNode }) {
  const clipId = `${id}-cup`;
  return (
    <svg viewBox="0 0 240 280" className={cn("h-auto overflow-visible", className)} {...a11y(label)}>
      <defs>
        <clipPath id={clipId}>
          <path d="M60.5 87 L179.5 87 L163.3 245.6 Q162.8 249.5 158.5 249.5 L81.5 249.5 Q77.2 249.5 76.7 245.6 Z" />
        </clipPath>
      </defs>
      <ellipse cx="120" cy="256" rx="68" ry="8" fill="#000" fillOpacity="0.04" />
      <ellipse cx="120" cy="254.5" rx="48" ry="4.5" fill="#000" fillOpacity="0.08" />
      <g clipPath={`url(#${clipId})`}>
        <rect x="50" y="80" width="140" height="180" fill="#fff" fillOpacity="0.55" />
        {children}
        <path d="M66 90 L74 90 L87.5 244 L82 244 Z" fill="#fff" fillOpacity="0.32" />
        <path d="M170.5 94 L174 94 L160.5 240 L158.8 240 Z" fill="#fff" fillOpacity="0.22" />
      </g>
      <path
        d="M58 84 L182 84 L165.6 246.5 Q165 252 159.5 252 L80.5 252 Q75 252 74.4 246.5 Z"
        fill="none"
        stroke="#000"
        strokeOpacity="0.12"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <g fill="#141414" style={{ fontFamily: "var(--font-montserrat), ui-sans-serif, sans-serif" }}>
        <text x="120" y="166" textAnchor="middle" fontSize="15" fontWeight="500" textLength="72" lengthAdjust="spacing">
          PROTEIN
        </text>
        <rect x="130" y="170.4" width="26" height="9.6" rx="4.8" fill="none" stroke="#141414" strokeWidth="0.9" />
        <text x="143" y="177.5" textAnchor="middle" fontSize="5.4" fontWeight="500" textLength="12.5" lengthAdjust="spacing">
          LAB
        </text>
      </g>
      <path d="M61 79 C 84 69.5, 156 69.5, 179 79 Z" fill="#fff" fillOpacity="0.92" stroke="#000" strokeOpacity="0.12" />
      <rect x="54" y="78" width="132" height="9" rx="4.5" fill="#fff" stroke="#000" strokeOpacity="0.14" />
      <path d="M58.5 85.2 L181.5 85.2" stroke="#000" strokeOpacity="0.06" />
      <line x1="131" y1="80" x2="143.5" y2="7" stroke="#141414" strokeWidth="7.5" strokeLinecap="round" />
      <line x1="129.4" y1="74" x2="141.4" y2="10" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function SmoothieCup({
  liquid,
  speckle,
  className,
  label,
}: ArtProps & { liquid: readonly [string, string, string]; speckle: string }) {
  const id = `art${useId().replace(/:/g, "")}`;
  const liquidId = `${id}-liquid`;
  return (
    <Cup id={id} className={className} label={label}>
      <defs>
        <linearGradient id={liquidId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={liquid[0]} />
          <stop offset="0.45" stopColor={liquid[1]} />
          <stop offset="1" stopColor={liquid[2]} />
        </linearGradient>
      </defs>
      <rect x="50" y="101" width="140" height="160" fill={`url(#${liquidId})`} />
      <g fill="#fff" fillOpacity="0.1">
        {BUBBLES.map(([cx, cy, rx, ry]) => (
          <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} />
        ))}
      </g>
      <g fill={speckle} fillOpacity="0.16">
        {SPECKLES.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.1" />
        ))}
      </g>
      <ellipse cx="120" cy="101" rx="60" ry="3.2" fill="#fff" fillOpacity="0.38" />
    </Cup>
  );
}

export function LatteCup({
  foam,
  coffee,
  base,
  className,
  label,
}: ArtProps & { foam: string; coffee: string; base: string }) {
  const id = `art${useId().replace(/:/g, "")}`;
  const latteId = `${id}-latte`;
  return (
    <Cup id={id} className={className} label={label}>
      <defs>
        <linearGradient id={latteId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={foam} />
          <stop offset="0.3" stopColor={foam} />
          <stop offset="0.66" stopColor={coffee} />
          <stop offset="1" stopColor={coffee} />
        </linearGradient>
      </defs>
      <rect x="50" y="101" width="140" height="160" fill={`url(#${latteId})`} />
      <path
        d="M66 152 C 86 140, 102 162, 122 149 S 160 142, 178 156"
        fill="none"
        stroke={coffee}
        strokeOpacity="0.45"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M50 214 C 74 204, 96 222, 120 212 S 166 206, 190 214 L190 262 L50 262 Z" fill={base} />
      <path
        d="M50 207 C 76 199, 98 215, 122 206 S 168 200, 190 207"
        fill="none"
        stroke={base}
        strokeOpacity="0.3"
        strokeWidth="6"
      />
      <ellipse cx="120" cy="101" rx="60" ry="3.2" fill="#fff" fillOpacity="0.5" />
      {ICE_CUBES.map((cube) => (
        <rect
          key={cube.x}
          x={cube.x}
          y={cube.y}
          width={cube.size}
          height={cube.size}
          rx="4.5"
          fill="#fff"
          fillOpacity="0.22"
          stroke="#fff"
          strokeOpacity="0.85"
          strokeWidth="1.2"
          transform={cube.rotate}
        />
      ))}
    </Cup>
  );
}

const WAFFLE_COLORS = {
  date: { crust: "#C98F45", body: "#E2B36A", line: "#F2D59E" },
  choco: { crust: "#6E452F", body: "#8B5E44", line: "#A97B5F" },
} as const;

const GRID_X = [69, 95.5, 122, 148.5];
const GRID_Y = [97, 123.5, 150, 176.5];

function BananaSlice({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#F6E6B4" stroke="#E5CB86" strokeWidth="1.6" />
      <circle cx={cx} cy={cy} r={r * 0.45} fill="none" stroke="#E9D59C" strokeWidth="1" />
      <circle cx={cx - 1.6} cy={cy - 1} r="0.9" fill="#BFA05A" />
      <circle cx={cx + 1.6} cy={cy - 1} r="0.9" fill="#BFA05A" />
      <circle cx={cx} cy={cy + 1.7} r="0.9" fill="#BFA05A" />
    </g>
  );
}

function heartPath(size: number) {
  return `M0 ${-size} C ${1.1 * size} ${-size}, ${1.15 * size} ${0.4 * size}, 0 ${1.1 * size} C ${-1.15 * size} ${0.4 * size}, ${-1.1 * size} ${-size}, 0 ${-size} Z`;
}

function Strawberry({ x, y, rotate, size }: { x: number; y: number; rotate: number; size: number }) {
  const seeds = [
    [-size / 4, -size / 6],
    [size / 4, -size / 12],
    [0, size / 4],
    [-size / 6, (5 * size) / 12],
    [(5 * size) / 24, (11 * size) / 24],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={heartPath(size)} fill="#DC4F48" />
      <path d={heartPath(size * 0.68)} fill="#F28C82" fillOpacity="0.85" />
      {seeds.map(([cx, cy]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="0.9" ry="1.3" fill="#FFE6A6" />
      ))}
    </g>
  );
}

function Blueberry({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#394878" />
      <circle cx={cx - 0.32 * r} cy={cy - 0.34 * r} r={0.28 * r} fill="#fff" fillOpacity="0.45" />
      <circle cx={cx + 0.15 * r} cy={cy + 0.1 * r} r={0.22 * r} fill="#242F55" />
    </g>
  );
}

const GRANOLA = [
  [108, 140, 3.4, "#B9844A"],
  [116, 132, 2.6, "#9C6A34"],
  [126, 138, 3.8, "#B9844A"],
  [118, 148, 2.8, "#9C6A34"],
  [132, 128, 2.4, "#B9844A"],
  [102, 164, 3, "#9C6A34"],
  [124, 166, 2.4, "#B9844A"],
  [144, 186, 2.8, "#9C6A34"],
  [86, 136, 2.2, "#B9844A"],
  [160, 160, 2.6, "#9C6A34"],
] as const;

const NIBS = [
  [92, 146, 20],
  [108, 160, -30],
  [124, 150, 45],
  [140, 162, 10],
  [156, 150, -15],
  [100, 178, 60],
  [118, 184, -40],
  [136, 180, 25],
  [150, 136, 70],
  [84, 164, -10],
  [128, 134, 35],
  [162, 172, -55],
] as const;

function DateToppings() {
  return (
    <g>
      {GRANOLA.map(([cx, cy, r, fill]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={fill} />
      ))}
      <BananaSlice cx={96} cy={126} r={12.5} />
      <BananaSlice cx={120} cy={116} r={12.5} />
      <BananaSlice cx={88} cy={154} r={11.5} />
      <Strawberry x={142} y={140} rotate={22} size={13} />
      <Strawberry x={152} y={170} rotate={-18} size={12} />
      <Strawberry x={112} y={178} rotate={40} size={11} />
      <Blueberry cx={128} cy={158} r={6.5} />
      <Blueberry cx={138} cy={186} r={6} />
      <Blueberry cx={106} cy={146} r={6} />
      <Blueberry cx={164} cy={148} r={6.5} />
      <Blueberry cx={94} cy={182} r={5.5} />
      <g transform="translate(150 116)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse key={angle} cx="0" cy="-6" rx="3.6" ry="6" fill="#F2C84B" transform={`rotate(${angle})`} />
        ))}
        <circle r="3.4" fill="#E08A2E" />
      </g>
    </g>
  );
}

function ChocoToppings() {
  return (
    <g>
      <BananaSlice cx={94} cy={122} r={12.5} />
      <BananaSlice cx={116} cy={113} r={12.5} />
      <BananaSlice cx={139} cy={112} r={12.5} />
      <BananaSlice cx={160} cy={121} r={12} />
      <path
        d="M70 152 C 90 138, 102 172, 122 156 S 152 140, 172 162"
        fill="none"
        stroke="#3B2214"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M78 182 C 96 168, 110 198, 130 182 S 156 170, 168 186"
        fill="none"
        stroke="#3B2214"
        strokeOpacity="0.85"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {NIBS.map(([cx, cy, angle]) => (
        <rect
          key={`${cx}-${cy}`}
          x={cx - 2.4}
          y={cy - 1.8}
          width="4.8"
          height="3.6"
          rx="0.8"
          fill="#2E1A10"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}
    </g>
  );
}

export function WafflePlate({ variant, className, label }: ArtProps & { variant: "date" | "choco" }) {
  const colors = WAFFLE_COLORS[variant];
  return (
    <svg viewBox="0 0 240 280" className={cn("h-auto overflow-visible", className)} {...a11y(label)}>
      <circle cx="124" cy="154" r="104" fill="#000" fillOpacity="0.05" />
      <circle cx="120" cy="148" r="104" fill="#fff" stroke="#000" strokeOpacity="0.08" />
      <circle cx="120" cy="148" r="84" fill="none" stroke="#000" strokeOpacity="0.05" />
      <g transform="rotate(-9 120 148)">
        <rect x="56" y="84" width="128" height="128" rx="24" fill={colors.crust} />
        <rect x="60" y="88" width="120" height="120" rx="21" fill={colors.body} />
        {GRID_Y.flatMap((y) =>
          GRID_X.map((x) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="20.5"
              height="20.5"
              rx="4.5"
              fill={colors.crust}
              fillOpacity="0.55"
              stroke={colors.line}
              strokeOpacity="0.35"
            />
          )),
        )}
      </g>
      {variant === "date" ? <DateToppings /> : <ChocoToppings />}
    </svg>
  );
}

export function ProductArt({ art, className, label }: ArtProps & { art: ProductArtSpec }) {
  if (art.kind === "smoothie") {
    return <SmoothieCup liquid={art.liquid} speckle={art.speckle} className={className} label={label} />;
  }
  if (art.kind === "latte") {
    return <LatteCup foam={art.foam} coffee={art.coffee} base={art.base} className={className} label={label} />;
  }
  return <WafflePlate variant={art.variant} className={className} label={label} />;
}

const FRAMES = {
  card: {
    cup: "bottom-[2%] w-[84%] sm:bottom-[3%] sm:w-[42%]",
    waffle: "top-1/2 w-[94%] -translate-y-[52%] sm:w-[60%]",
  },
  phone: {
    cup: "-bottom-1 w-24 sm:w-28",
    waffle: "top-1/2 w-32 -translate-y-1/2 sm:w-36",
  },
  thumb: {
    cup: "-bottom-1 w-[78%]",
    waffle: "top-1/2 w-[112%] -translate-y-1/2",
  },
  hero: {
    cup: "bottom-[4%] w-[46%] max-w-72 sm:w-[40%]",
    waffle: "top-1/2 w-[78%] max-w-[26rem] -translate-y-1/2",
  },
} as const;

export function FramedProductArt({
  art,
  frame,
  className,
  artClassName,
  label,
}: ArtProps & { art: ProductArtSpec; frame: keyof typeof FRAMES; artClassName?: string }) {
  const position = art.kind === "waffle" ? FRAMES[frame].waffle : FRAMES[frame].cup;
  return (
    <div className={cn("absolute left-1/2 -translate-x-1/2", position, className)}>
      <ProductArt art={art} label={label} className={cn("w-full", artClassName)} />
    </div>
  );
}
