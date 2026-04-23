import { InputHTMLAttributes } from "react";

interface CFCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  label: string;
  onChange?: (checked: boolean) => void;
}

export function CFCheckbox({ label, onChange, className = "", ...props }: CFCheckboxProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.checked);
  };

  return (
    <label className={`inline-flex items-center gap-2 cursor-pointer select-none ${className}`}>
      <input
        type="checkbox"
        className="w-4 h-4 accent-blue-600 cursor-pointer disabled:cursor-not-allowed"
        onChange={handleChange}
        {...props}
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );
}
