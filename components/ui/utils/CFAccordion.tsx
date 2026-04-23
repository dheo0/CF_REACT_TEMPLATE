"use client";

import { ReactNode, useState } from "react";

interface AccordionItem {
  key: string;
  title: string;
  children: ReactNode;
}

interface CFAccordionProps {
  items: AccordionItem[];
  multiple?: boolean;
}

export function CFAccordion({ items, multiple = false }: CFAccordionProps) {
  const [openKeys, setOpenKeys] = useState<Set<string>>(new Set());

  const toggle = (key: string) => {
    setOpenKeys((prev) => {
      const next = new Set(multiple ? prev : []);
      prev.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  return (
    <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden">
      {items.map(({ key, title, children }) => {
        const open = openKeys.has(key);
        return (
          <div key={key}>
            <button
              onClick={() => toggle(key)}
              className="flex items-center justify-between w-full px-5 py-4 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <span>{title}</span>
              <span className={`text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
                ▾
              </span>
            </button>
            <div className={`overflow-hidden transition-all duration-200 ${open ? "max-h-96" : "max-h-0"}`}>
              <div className="px-5 py-4 text-sm text-gray-600 bg-gray-50 border-t border-gray-100">
                {children}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
