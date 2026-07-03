"use client";

import React, { useRef, useCallback } from "react";

/* ---- Standard Text Input ---- */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || `input-${label?.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-semibold"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-4 py-3 rounded-xl border text-base transition-colors outline-none ${
          error
            ? "border-[var(--color-danger-600)] bg-[var(--color-danger-100)]"
            : "border-[var(--color-neutral-300)] bg-white focus:border-[var(--color-primary-600)]"
        } ${className}`}
        style={{ fontFamily: "var(--font-body)" }}
        {...props}
      />
      {error && (
        <p className="text-xs" style={{ color: "var(--color-danger-600)" }}>
          {error}
        </p>
      )}
      {helperText && !error && (
        <p className="text-xs" style={{ color: "var(--color-neutral-500)" }}>
          {helperText}
        </p>
      )}
    </div>
  );
}

/* ---- PIN Input (4 digits) ---- */
interface PinInputProps {
  length?: number;
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
}

export function PinInput({ length = 4, value, onChange, error }: PinInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = useCallback(
    (index: number, digit: string) => {
      if (!/^\d?$/.test(digit)) return;
      const newValue = [...value];
      newValue[index] = digit;
      onChange(newValue);
      // Auto-focus next
      if (digit && index < length - 1) {
        refs.current[index + 1]?.focus();
      }
    },
    [value, onChange, length]
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent) => {
      if (e.key === "Backspace" && !value[index] && index > 0) {
        refs.current[index - 1]?.focus();
      }
    },
    [value]
  );

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-3">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[i] || ""}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            aria-label={`PIN digit ${i + 1}`}
            className={`w-16 h-16 text-center text-2xl font-bold rounded-2xl border-2 outline-none transition-all ${
              error
                ? "border-[var(--color-danger-600)] bg-[var(--color-danger-100)]"
                : value[i]
                ? "border-[var(--color-primary-600)] bg-[var(--color-nara-light)]"
                : "border-[var(--color-neutral-300)] bg-white focus:border-[var(--color-primary-600)]"
            }`}
            style={{ fontFamily: "var(--font-display)", color: "var(--color-primary-700)" }}
          />
        ))}
      </div>
      {error && (
        <p className="text-sm" style={{ color: "var(--color-danger-600)", fontFamily: "var(--font-body)" }}>
          {error}
        </p>
      )}
    </div>
  );
}
