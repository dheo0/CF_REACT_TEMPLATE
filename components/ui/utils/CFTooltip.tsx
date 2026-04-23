"use client";

import { ReactNode, useState } from "react";

type TooltipPosition = "top" | "bottom" | "left" | "right";

interface CFTooltipProps {
  content: string;
  position?: TooltipPosition;
  children: ReactNode;
}

const wrapperClass: Record<TooltipPosition, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

const arrowClass: Record<TooltipPosition, string> = {
  top: "top-full left-1/2 -translate-x-1/2 border-t-gray-800 border-x-transparent border-b-transparent",
  bottom: "bottom-full left-1/2 -translate-x-1/2 border-b-gray-800 border-x-transparent border-t-transparent",
  left: "left-full top-1/2 -translate-y-1/2 border-l-gray-800 border-y-transparent border-r-transparent",
  right: "right-full top-1/2 -translate-y-1/2 border-r-gray-800 border-y-transparent border-l-transparent",
};

export function CFTooltip({ content, position = "top", children }: CFTooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div className={`absolute z-50 whitespace-nowrap pointer-events-none ${wrapperClass[position]}`}>
          <div className="bg-gray-800 text-white text-xs rounded-md px-2.5 py-1.5 shadow">
            {content}
          </div>
          <div className={`absolute border-4 ${arrowClass[position]}`} />
        </div>
      )}
    </div>
  );
}
