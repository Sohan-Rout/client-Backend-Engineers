import type { CSSProperties } from "react";
import GlassScene, { glass } from "./glass-scene";
import styles from "./failover-scene.module.css";

const ROUTES = {
  top: "M38 88H76C120 88 120 28 166 28H196",
  middle: "M38 88H196",
  bottom: "M38 88H76C120 88 120 148 166 148H196",
};

// Nothing is sent to the middle server while it is down.
const REQUESTS: { route: keyof typeof ROUTES; at: number; still?: boolean }[] = [
  { route: "top", at: 0 },
  { route: "middle", at: 0.6 },
  { route: "bottom", at: 1.2 },
  { route: "top", at: 2.8, still: true },
  { route: "bottom", at: 3.5, still: true },
  { route: "top", at: 4.2 },
  { route: "bottom", at: 4.9 },
  { route: "middle", at: 6.2 },
];

function Server({ className = "", failing = false }: { className?: string; failing?: boolean }) {
  return (
    <div className={`${className} ${failing ? styles.failing : ""} absolute left-[166px]`}>
      <div className={`${glass} flex h-[46px] w-[94px] items-center gap-2.5 rounded-xl px-3`}>
        <span className={`${failing ? styles.lamp : "bg-black"} grid size-[22px] shrink-0 place-items-center rounded-md`}>
          {failing && (
            <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" className={`${styles.cross} size-3`}>
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          )}
        </span>
        <span className="grid grow gap-1.5">
          <span className="h-1.5 rounded-full bg-black/25" />
          <span className="h-1.5 w-2/3 rounded-full bg-black/15" />
        </span>
      </div>
    </div>
  );
}

/** One of three servers goes down, and requests flow around it until it is back. */
export default function FailoverScene() {
  return (
    <GlassScene>
      <svg viewBox="0 0 260 176" fill="none" className="absolute inset-0 overflow-visible" stroke="#000" strokeOpacity=".28" strokeWidth="1.75" strokeDasharray="4 6" strokeLinecap="round">
        <path d={ROUTES.top} />
        <path d={ROUTES.middle} className={styles.cut} />
        <path d={ROUTES.bottom} />
      </svg>

      {/* Before the panels, so the glass blurs requests as they arrive. */}
      {REQUESTS.map(({ route, at, still }) => (
        <span
          key={at}
          style={{ offsetPath: `path("${ROUTES[route]}")`, animationDelay: `${at}s` } as CSSProperties}
          className={`${styles.request} ${still ? styles.still : ""} size-[18px] rounded-md bg-black shadow-[0_4px_12px_rgb(0_0_0/0.25)]`}
        />
      ))}

      <div className={`${glass} absolute left-0 top-[50px] grid h-[76px] w-[76px] place-items-center rounded-2xl`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-9 text-black/75">
          <path d="M3 12h5M8 12c5 0 4-7 9-7h3M8 12h12M8 12c5 0 4 7 9 7h3" />
        </svg>
      </div>
      <Server className="top-[5px]" />
      <Server className="top-[65px]" failing />
      <Server className="top-[125px]" />
    </GlassScene>
  );
}
