"use client";

import { useToastStore } from "@/lib/store/toast";

const typeClass = {
  success: "bg-green-600",
  error: "bg-red-600",
  warning: "bg-yellow-500",
  info: "bg-blue-600",
};

export function CFToast() {
  const { toasts, remove } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(({ id, message, type }) => (
        <div
          key={id}
          className={`flex items-center justify-between gap-4 px-4 py-3 rounded shadow-lg text-white text-sm min-w-60 ${typeClass[type]}`}
        >
          <span>{message}</span>
          <button
            onClick={() => remove(id)}
            className="text-white/80 hover:text-white leading-none"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
