"use client";

import { ReactNode, useState } from "react";

interface TabItem {
  key: string;
  label: string;
  children: ReactNode;
  disabled?: boolean;
}

interface CFTabsProps {
  items: TabItem[];
  defaultActiveKey?: string;
}

export function CFTabs({ items, defaultActiveKey }: CFTabsProps) {
  const [active, setActive] = useState(defaultActiveKey ?? items[0]?.key);
  const current = items.find((t) => t.key === active);

  return (
    <div>
      <div className="flex border-b border-gray-200">
        {items.map(({ key, label, disabled }) => (
          <button
            key={key}
            disabled={disabled}
            onClick={() => setActive(key)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px
              ${active === key
                ? "border-blue-600 text-blue-600"
                : disabled
                ? "border-transparent text-gray-300 cursor-not-allowed"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="pt-4">{current?.children}</div>
    </div>
  );
}
