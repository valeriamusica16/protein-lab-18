import { Logo } from "@/components/brand/logo";
import { SITE } from "@/lib/site";

const MAIN_ROADS = [
  { d: "M-20 210 L640 180", width: 22 },
  { d: "M-20 400 L640 380", width: 14 },
  { d: "M120 -20 L160 520", width: 14 },
  { d: "M300 -20 L330 520", width: 24 },
  { d: "M470 -20 L500 520", width: 14 },
  { d: "M-20 300 L640 290", width: 10 },
];

const SIDE_STREETS = ["M210 -20 L235 520", "M390 -20 L410 520", "M-20 60 L640 30", "M-20 460 L640 450"];

export function MapIllustration() {
  return (
    <div className="relative h-full min-h-80 overflow-hidden rounded-2xl bg-studio">
      <svg
        viewBox="0 0 600 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <rect width="600" height="480" fill="#f1f0ec" />
        <path
          d="M-20 120 C 120 150, 180 60, 320 90 S 520 40, 640 70"
          fill="none"
          stroke="#e2e4e3"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <rect x="40" y="250" width="150" height="110" rx="18" fill="#e8e7e1" />
        <rect x="430" y="300" width="130" height="140" rx="18" fill="#e8e7e1" />
        <g fill="none" stroke="#fff" strokeLinecap="round">
          {MAIN_ROADS.map((road) => (
            <path key={road.d} d={road.d} strokeWidth={road.width} />
          ))}
        </g>
        <g fill="none" stroke="#fafaf8" strokeWidth="5" strokeLinecap="round">
          {SIDE_STREETS.map((street) => (
            <path key={street} d={street} />
          ))}
        </g>
        <path
          d="M300 -20 L330 520"
          fill="none"
          stroke="#121212"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
        <circle cx="318" cy="240" r="72" fill="#121212" fillOpacity="0.04" />
        <circle cx="318" cy="240" r="40" fill="#121212" fillOpacity="0.06" />
      </svg>
      <div className="absolute top-[50%] left-[53%] -translate-x-1/2 -translate-y-full">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3 rounded-2xl bg-foreground py-2.5 pr-4 pl-3 text-background shadow-xl">
            <Logo className="text-[0.8rem]" />
            <span className="h-7 w-px bg-background/20" aria-hidden="true" />
            <span className="text-[0.7rem] leading-tight whitespace-nowrap text-background/70">
              {SITE.address}
              <span className="block">{SITE.town}</span>
            </span>
          </div>
          <span className="-mt-1.5 size-3.5 rotate-45 bg-foreground" aria-hidden="true" />
        </div>
      </div>
      <span className="eyebrow absolute bottom-4 left-4 rounded-full bg-background/85 px-3 py-1 text-[0.55rem] text-muted-foreground backdrop-blur">
        Mapa ilustrativo
      </span>
    </div>
  );
}
