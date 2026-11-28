"use client";

import { useEffect, useState } from "react";

interface ResponsiveCanvasProps {
  designWidth?: number;
  designHeight?: number;
  children: React.ReactNode;
}

export default function ResponsiveCanvas({
  designWidth = 1920,
  designHeight = 14392,
  children,
}: ResponsiveCanvasProps) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      setScale(Math.min(1, vw / designWidth));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [designWidth]);

  return (
    <div
      className="w-full flex justify-center overflow-hidden bg-white"
      style={{ height: `${designHeight * scale}px` }}
    >
      <main
        className="relative bg-white shrink-0 origin-top"
        style={{
          width: `${designWidth}px`,
          height: `${designHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        {children}
      </main>
    </div>
  );
}
