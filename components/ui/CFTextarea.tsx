import { TextareaHTMLAttributes } from "react";

interface CFTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  onChange?: (value: string) => void;
}

export function CFTextarea({ onChange, placeholder = "placeholder", className = "", ...props }: CFTextareaProps) {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className="form-item">
      <textarea
        className={`w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed resize-y ${className}`}
        placeholder={placeholder}
        onChange={handleChange}
        {...props}
      />
    </div>
  );
}
