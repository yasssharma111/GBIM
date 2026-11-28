import React from "react";
import { ArrowUpRight } from "lucide-react";

interface PillButtonProps {
  label: string;
  variant?: "light" | "dark" | "solid";
  width?: number;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export default function PillButton({
  label,
  variant = "light",
  width,
  onClick,
  className = "",
  style = {},
}: PillButtonProps) {
  const isDark = variant === "dark";
  const isSolid = variant === "solid";

  const borderColor = isSolid
    ? "#b62e28"
    : isDark
      ? "rgba(255, 255, 255, 0.55)"
      : "#b62e28";

  const textColor = isSolid ? "#FFFFFF" : isDark ? "#FFFFFF" : "#b62e28";
  const bgColor = isSolid ? "#b62e28" : "transparent";
  const circleBorder = isSolid
    ? "rgba(255, 255, 255, 0.7)"
    : borderColor;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative inline-flex items-center justify-between transition-all duration-200 hover:scale-[1.01] cursor-pointer ${className}`}
      style={{
        height: "64px",
        width: width ? `${width}px` : "auto",
        minWidth: "220px",
        paddingLeft: "28px",
        paddingRight: "0px",
        borderRadius: "32px",
        border: `1px solid ${borderColor}`,
        backgroundColor: bgColor,
        color: textColor,
        fontFamily: "var(--font-poppins), sans-serif",
        fontWeight: 400,
        fontSize: "19px",
        ...style,
      }}
    >
      <span className="pr-5 whitespace-nowrap">{label}</span>
      <span
        className="flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#b62e28] group-hover:border-[#b62e28] group-hover:text-white"
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "32px",
          border: `1px solid ${circleBorder}`,
          marginRight: "-1px",
        }}
      >
        <ArrowUpRight size={20} strokeWidth={1.6} aria-hidden="true" />
      </span>
    </button>
  );
}
