import React from "react";

interface CardProps {
  children: React.ReactNode;
  variant?: "default" | "elevated" | "outlined";
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

const paddingMap = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-6",
};

export function Card({
  children,
  variant = "default",
  interactive = false,
  padding = "md",
  className = "",
  style,
  onClick,
}: CardProps) {
  const classes = [
    "card",
    variant === "elevated" ? "card-elevated" : "",
    interactive ? "card-interactive cursor-pointer" : "",
    paddingMap[padding],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} style={style} onClick={onClick} role={onClick ? "button" : undefined} tabIndex={onClick ? 0 : undefined}>
      {children}
    </div>
  );
}
