import type { ReactNode } from "react";
import GlassScene, { glass } from "./glass-scene";
import styles from "./chat-scene.module.css";

function Phone({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className={`${glass} ${className} absolute top-[6px] h-[164px] w-[92px] rounded-[20px]`}>
      <span className="absolute left-1/2 top-2 h-1 w-7 -translate-x-1/2 rounded-full bg-black/20" />
      <span className="absolute left-3 top-[22px] size-4 rounded-full bg-black/20" />
      <span className="absolute left-[34px] top-[28px] h-1.5 w-8 rounded-full bg-black/15" />
      {children}
    </div>
  );
}

const Line = ({ className }: { className: string }) => <span className={`${className} h-1 rounded-full`} />;
const sent = "absolute grid h-[28px] w-[54px] content-center gap-1.5 px-2.5";

/** A message goes phone to server to phone, gets its ticks, and is answered. */
export default function ChatScene() {
  return (
    <GlassScene>
      <svg viewBox="0 0 260 176" fill="none" className="absolute inset-0 overflow-visible" stroke="#000" strokeOpacity=".28" strokeWidth="1.75" strokeDasharray="4 6" strokeLinecap="round">
        <path d="M92 68C108 68 112 88 130 88S152 68 168 68M92 132C108 132 112 88 130 88S152 132 168 132" />
      </svg>

      <span className={`${styles.message} h-[14px] w-[22px] rounded-[5px] bg-[#ff4d00] shadow-[0_4px_12px_rgb(0_0_0/0.2)]`} />
      <span className={`${styles.reply} h-[14px] w-[22px] rounded-[5px] bg-black shadow-[0_4px_12px_rgb(0_0_0/0.2)]`} />

      <Phone className="left-0">
        <span className={`${styles.write} ${sent} right-2.5 top-[48px] origin-bottom-right rounded-xl rounded-br-[3px] bg-[#ff4d00]`}>
          <Line className="w-full bg-black/60" />
          <Line className="w-2/3 bg-black/60" />
        </span>
        <svg viewBox="0 0 20 10" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${styles.ticks} absolute right-3 top-[81px] h-2.5 w-5`}>
          <path d="M2 5.5 4.5 8 10 2M9 7.5 9.5 8 15 2" stroke="currentColor" />
        </svg>
        <span className={`${styles.answered} ${sent} left-2.5 top-[112px] origin-bottom-left rounded-xl rounded-bl-[3px] bg-black`}>
          <Line className="w-3/4 bg-white/60" />
        </span>
      </Phone>

      <div className={`${glass} absolute left-[108px] top-[66px] grid size-[44px] place-items-center rounded-xl`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-6 text-black/75">
          <rect x="3.5" y="4" width="17" height="7" rx="2" />
          <rect x="3.5" y="13" width="17" height="7" rx="2" />
          <path d="M7 7.500h.01M7 16.500h.01" />
        </svg>
      </div>

      <Phone className="right-0">
        <span className={`${styles.arrived} ${sent} left-2.5 top-[48px] origin-bottom-left rounded-xl rounded-bl-[3px] bg-[#ff4d00]`}>
          <Line className="w-full bg-black/60" />
          <Line className="w-2/3 bg-black/60" />
        </span>
        <span className={`${styles.typing} absolute right-3 top-[121px] flex gap-1`}>
          <span className="size-1.5 rounded-full bg-black/45" />
          <span className="size-1.5 rounded-full bg-black/45" />
          <span className="size-1.5 rounded-full bg-black/45" />
        </span>
        <span className={`${styles.answer} ${sent} right-2.5 top-[112px] origin-bottom-right rounded-xl rounded-br-[3px] bg-black`}>
          <Line className="w-3/4 bg-white/60" />
        </span>
      </Phone>
    </GlassScene>
  );
}
