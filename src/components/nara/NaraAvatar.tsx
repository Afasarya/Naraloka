import React from "react";

interface NaraAvatarProps {
  size?: number;
  className?: string;
}

/**
 * NARA AI tutor avatar — a friendly robot/star character in teal.
 * SVG-based, no emoji.
 */
export function NaraAvatar({ size = 48, className = "" }: NaraAvatarProps) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full flex-shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #53ACBB 0%, #0E2B49 100%)",
      }}
    >
      <svg
        width={size * 0.6}
        height={size * 0.6}
        viewBox="0 0 32 32"
        fill="none"
      >
        {/* Robot head */}
        <rect x="6" y="10" width="20" height="16" rx="4" fill="white" />
        {/* Antenna */}
        <line x1="16" y1="10" x2="16" y2="5" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="4" r="2.5" fill="#61E2BD" />
        {/* Eyes */}
        <circle cx="12" cy="17" r="2.5" fill="#53ACBB" />
        <circle cx="20" cy="17" r="2.5" fill="#53ACBB" />
        {/* Eye highlights */}
        <circle cx="13" cy="16" r="0.8" fill="white" />
        <circle cx="21" cy="16" r="0.8" fill="white" />
        {/* Smile */}
        <path d="M12 21.5C12 21.5 14 23.5 16 23.5C18 23.5 20 21.5 20 21.5" stroke="#53ACBB" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
