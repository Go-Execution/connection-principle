import React from "react";

export function CrystalQueenMark({
  className = "w-11 h-11",
}: {
  className?: string;
}) {
  return (
    <img
      src="/images/your-move-logo.webp"
      alt="YOUR MOVE Queen Chess Logo"
      width={128}
      height={128}
      loading="eager"
      decoding="sync"
      className={`rounded-full object-contain select-none shadow-[0_0_18px_-4px_rgba(201,164,76,0.45)] ${className}`}
    />
  );
}

export function CrystalDiamondRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A44C]/40 to-[#C9A44C]/60" />
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C9A44C]" fill="none">
        <polygon
          points="12,2 20,12 12,22 4,12"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(201,164,76,0.18)"
        />
        <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
        <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C9A44C]/40 to-[#C9A44C]/60" />
    </div>
  );
}
