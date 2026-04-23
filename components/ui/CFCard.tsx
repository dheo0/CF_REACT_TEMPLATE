import { ReactNode } from "react";

interface CFCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function CFCard({ title, children, className = "" }: CFCardProps) {
  return (
    <div className={`bg-white border border-gray-200 rounded-lg shadow-sm ${className}`}>
      {title && (
        <div className="px-5 py-4 border-b">
          <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        </div>
      )}
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}
