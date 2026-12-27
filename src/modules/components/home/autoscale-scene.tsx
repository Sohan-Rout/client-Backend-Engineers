import type { CSSProperties } from "react";
import GlassScene, { glass } from "./glass-scene";
import styles from "./autoscale-scene.module.css";

const BARS = [22, 34, 47, 60, 73, 86];
const step = (index: number) => ({ "--step": index }) as CSSProperties;

/** Traffic climbs, and a server switches on for each step up. */
export default function AutoscaleScene() {
  return (
    <GlassScene>
      <div className={`${glass} absolute left-0 top-[14px] h-[148px] w-[122px] rounded-2xl p-3`}>
        <p className="text-sm font-semibold leading-5 text-black/75">Traffic</p>
        <div className="absolute inset-x-3 bottom-3 flex h-[86px] items-end justify-between">
          {BARS.map((height, index) => (
            <span
              key={height}
              style={{ height, ...step(index) }}
              className={`${styles.bar} w-3 rounded-[4px] ${index === BARS.length - 1 ? "bg-[#ff4d00]" : "bg-black/80"}`}
            />
          ))}
        </div>
      </div>

      <div className={`${glass} absolute left-[138px] top-[14px] h-[148px] w-[122px] rounded-2xl p-3`}>
        <p className="text-sm font-semibold leading-5 text-black/75">Servers</p>
        <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2">
          {BARS.map((height, index) => (
            <span key={height} className="h-[24px] rounded-md bg-black/8">
              <span
                style={step(index)}
                className={`${styles.server} flex size-full items-center gap-1.5 rounded-md px-2 ${index === BARS.length - 1 ? "bg-[#ff4d00]" : "bg-black"}`}
              >
                <span className="size-1.5 rounded-full bg-[#d9ff63]" />
                <span className="h-1 grow rounded-full bg-white/35" />
              </span>
            </span>
          ))}
        </div>
      </div>
    </GlassScene>
  );
}
