"use client";

import { ReactNode, useEffect } from "react";

interface CFModalProps {
  open: boolean;
  title?: string;
  onClose: () => void;
  onConfirm?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function CFModal({ open, title, onClose, onConfirm, children, footer }: CFModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="text-base font-semibold text-gray-900">{title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
          </div>
        )}
        <div className="px-6 py-4">{children}</div>
        {(footer ?? onConfirm) && (
          <div className="flex justify-end gap-2 px-6 py-4 border-t">
            {footer ?? (
              <>
                <button onClick={onClose} className="px-4 py-2 text-sm rounded border border-gray-300 hover:bg-gray-100">취소</button>
                <button onClick={onConfirm} className="px-4 py-2 text-sm rounded bg-blue-600 text-white hover:bg-blue-700">확인</button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
