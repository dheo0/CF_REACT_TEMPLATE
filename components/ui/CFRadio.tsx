import { InputHTMLAttributes } from "react";

interface CFRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function CFRadio({ label, checked, onChange, disabled, className = "", ...props }: CFRadioProps) {
  return (
    <label className={`inline-flex items-center gap-3 ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          {...props}
        />
        <div
          className={`w-12 h-6 rounded-full transition-colors duration-200 ${
            checked ? "bg-green-500" : "bg-gray-300"
          }`}
        />
        <div
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
            checked ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </div>
      {label && (
        <span className="text-sm text-gray-700 select-none">{label}</span>
      )}
    </label>
  );
}
