"use client";

import React from "react";

/* ---- Linear Progress Bar ---- */
interface ProgressBarProps {
  value: number; // 0-100
  size?: "sm" | "md" | "lg";
  color?: string;
  bgColor?: string;
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

const heightMap = { sm: "4px", md: "8px", lg: "12px" };

export function ProgressBar({
  value,
  size = "md",
  color = "var(--color-primary-600)",
  bgColor = "var(--color-neutral-200)",
  showLabel = false,
  animated = true,
  className = "",
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height: heightMap[size], backgroundColor: bgColor }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${clamped}%`,
            backgroundColor: color,
            transition: animated ? "width 0.6s ease-out" : "none",
          }}
        />
      </div>
      {showLabel && (
        <span
          className="text-sm font-semibold whitespace-nowrap"
          style={{ color: "var(--color-primary-700)", fontFamily: "var(--font-display)", minWidth: "40px" }}
        >
          {clamped}%
        </span>
      )}
    </div>
  );
}

/* ---- Circular Progress (Ring) ---- */
interface CircularProgressProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  showLabel?: boolean;
  className?: string;
}

export function CircularProgress({
  value,
  size = 48,
  strokeWidth = 4,
  color = "var(--color-primary-600)",
  bgColor = "var(--color-neutral-200)",
  showLabel = true,
  className = "",
}: CircularProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 0.6s ease-out",
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%",
          }}
        />
      </svg>
      {showLabel && (
        <span
          className="absolute text-xs font-bold"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
        >
          {clamped}%
        </span>
      )}
    </div>
  );
}
