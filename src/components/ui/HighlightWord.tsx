import React from "react";

interface HighlightWordProps {
  children: React.ReactNode;
  rotate?: number;
  bgColor?: string;
  textColor?: string;
  paddingX?: number;
}

export default function HighlightWord({
  children,
  rotate = -2.96,
  bgColor = "#b62e28",
  textColor = "#ffffff",
  paddingX = 16,
}: HighlightWordProps) {
  return (
    <span
      className="relative inline-block align-baseline"
      style={{
        padding: `4px ${paddingX}px`,
        margin: "0 4px",
        transform: `rotate(${rotate}deg)`,
        backgroundColor: bgColor,
        color: textColor,
        fontFamily: "var(--font-poppins), sans-serif",
        fontWeight: 300,
        lineHeight: "60px",
        boxShadow: "0px 8px 24px rgba(182, 46, 40, 0.18)",
      }}
    >
      {children}
    </span>
  );
}
