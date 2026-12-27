type Avatar = {
  backdrop: string;
  skin: string;
  hair: string;
  shirt: string;
  /** Hair behind the head, then hair in front of the forehead. */
  back?: string;
  front: string;
  glasses?: boolean;
  beard?: boolean;
};

// Illustrated on purpose: these stand for the community, not specific people.
const AVATARS: Avatar[] = [
  {
    backdrop: "#ff8051",
    skin: "#c98a5e",
    hair: "#1c1512",
    shirt: "#f7f3ee",
    front: "M12 18c-1-7 3-11 8-11s9 4 8 11c-1-3-3-4.500-5-5-3 1-7 1-9 .5-1 1-2 2.500-2 4.500Z",
    glasses: true,
  },
  {
    backdrop: "#d9ff63",
    skin: "#f0c3a0",
    hair: "#5b2f1c",
    shirt: "#000000",
    back: "M10 31c-1-6 0-10 0-14 0-6 4-10 10-10s10 4 10 10c0 4 1 8 0 14Z",
    front: "M12.500 18c0-5 3-8 7.500-8s7.500 3 7.500 8c-3-.5-6-2.500-8-5-1 2.500-4 4.500-7 5Z",
  },
  {
    backdrop: "#b9d4ff",
    skin: "#7d4f34",
    hair: "#120d0b",
    shirt: "#ff4d00",
    front: "M12 17c-.5-6 3-9.500 8-9.500s8.500 3.500 8 9.500c-1-2.500-2-4-3-4.500-3-.8-7-.8-10 0-1 .5-2 2-3 4.500Z",
    beard: true,
  },
  {
    backdrop: "#ffd0dc",
    skin: "#a86b45",
    hair: "#18110e",
    shirt: "#2f4bff",
    back: "M20 4c7 0 12 5 12 12 0 5-3 9-6 10H14c-3-1-6-5-6-10C8 9 13 4 20 4Z",
    front: "M12.500 17c0-4 3-7 7.500-7s7.500 3 7.500 7c-2-2.500-5-3.500-7.500-3.500s-5.500 1-7.500 3.500Z",
  },
  {
    backdrop: "#ffd873",
    skin: "#eab68e",
    hair: "#2a1d17",
    shirt: "#1f6b4f",
    front: "M12 18c-2-6 1-11 7-11.500 6-.5 10 4 9 11.500-1-2-2-3.500-2.500-5-4 .5-8-.5-10-2-.5 3-2 5-3.500 7Z",
  },
];

function Face({ avatar }: { avatar: Avatar }) {
  const { backdrop, skin, hair, shirt, back, front, glasses, beard } = avatar;
  return (
    <svg viewBox="0 0 40 40" className="size-full">
      <rect width="40" height="40" fill={backdrop} />
      {back && <path d={back} fill={hair} />}
      <path d="M6 42c0-8 6-12 14-12s14 4 14 12Z" fill={shirt} />
      <path d="M16.500 24h7v6.500a3.500 3.500 0 0 1-7 0Z" fill={skin} />
      <ellipse cx="20" cy="19" rx="7.500" ry="8.800" fill={skin} />
      {beard && (
        <path d="M12.600 19c.6 6 3 9.500 7.400 9.500s6.800-3.500 7.400-9.500c-1 2-2.400 3-4 3h-6.800c-1.600 0-3-1-4-3Z" fill={hair} />
      )}
      <path d={front} fill={hair} />
      <g fill="#1a1210">
        <circle cx="17" cy="19" r=".95" />
        <circle cx="23" cy="19" r=".95" />
      </g>
      <path
        d="M17.300 23.300c1.500 1.500 3.900 1.500 5.400 0"
        fill="none"
        stroke={beard ? "#fff" : "#1a1210"}
        strokeWidth="1"
        strokeLinecap="round"
      />
      {glasses && (
        <path
          d="M14.200 19a2.700 2.700 0 1 0 5.400 0 2.700 2.700 0 1 0-5.400 0M20.400 19a2.700 2.700 0 1 0 5.400 0 2.700 2.700 0 1 0-5.400 0M19.600 18.700h.8"
          fill="none"
          stroke="#1a1210"
          strokeWidth=".8"
        />
      )}
    </svg>
  );
}

export default function LearnerStack({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div aria-hidden="true" className="flex shrink-0 -space-x-2.5">
        {AVATARS.map((avatar) => (
          <span
            key={avatar.backdrop}
            className="size-10 shrink-0 overflow-hidden rounded-full ring-2 ring-[#eee9e3]"
          >
            <Face avatar={avatar} />
          </span>
        ))}
      </div>
      <p className="text-base font-semibold text-black">1000+ learners</p>
    </div>
  );
}
