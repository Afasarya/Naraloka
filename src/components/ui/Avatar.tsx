import React from "react";

interface AvatarProps {
  nama: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = { sm: 32, md: 40, lg: 56 };
const fontSizeMap = { sm: "12px", md: "14px", lg: "20px" };

// Deterministic color based on name
function getAvatarColor(nama: string): string {
  const colors = [
    "#53ACBB", "#0E2B49", "#1750B0", "#61E2BD",
    "#47B960", "#3B82F9", "#FFAC0D", "#ED68BC",
  ];
  let hash = 0;
  for (let i = 0; i < nama.length; i++) {
    hash = nama.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function getInitials(nama: string): string {
  return nama
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Avatar({ nama, size = "md", className = "" }: AvatarProps) {
  const px = sizeMap[size];
  const bg = getAvatarColor(nama);

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full flex-shrink-0 ${className}`}
      style={{
        width: px,
        height: px,
        backgroundColor: bg,
        color: "#fff",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: fontSizeMap[size],
      }}
      aria-label={nama}
    >
      {getInitials(nama)}
    </div>
  );
}
