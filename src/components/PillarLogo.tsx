import React from "react";

interface PillarLogoProps {
  compact?: boolean;
}

export function PillarLogo({ compact = false }: PillarLogoProps) {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="9"
          fill="#111512"
          stroke="#25C96F"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M12 10H23.5C27.6421 10 31 13.134 31 17C31 20.866 27.6421 24 23.5 24H17.5V30H12V10ZM17.5 19.2H23.2C24.5807 19.2 25.6 18.215 25.6 17C25.6 15.785 24.5807 14.8 23.2 14.8H17.5V19.2Z"
          fill="#FFFFFF"
        />
        <circle cx="14.75" cy="28.5" r="3" fill="#25C96F" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="flex items-center gap-1.5">
          <span className="font-display text-xl font-semibold tracking-wider text-white">
            PILLAR
          </span>
          <span className="font-display text-xl font-semibold tracking-wider text-[#25c96f]">
            IPTV
          </span>
          <span className="rounded bg-[#25c96f]/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#25c96f] border border-[#25c96f]/30">
            UK
          </span>
        </span>
      </span>
    </span>
  );
}
