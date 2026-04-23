import { ChangeEvent, useState } from "react";
import type { InputValidator } from "@/lib/validators/inputValidators";

interface CFInputProps {
  inputType?: string;
  defaultValue?: string;
  placeholder?: string;
  maxLength?: number;
  errorMessage?: string;
  validator?: InputValidator | InputValidator[];
  onChange?: (value: string) => void;
}

export function CFInput({
  inputType = "text",
  defaultValue = "",
  placeholder = "placeholder",
  maxLength,
  errorMessage,
  validator,
  onChange,
}: CFInputProps) {
  const [value, setValue] = useState(defaultValue);
  const [validationError, setValidationError] = useState<string | undefined>();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const validators = validator
      ? Array.isArray(validator) ? validator : [validator]
      : [];

    // 1단계: filter — 허용되지 않는 문자 제거
    let val = validators.reduce(
      (v, vd) => vd.filter?.(v) ?? v,
      e.target.value
    );

    // 2단계: validate — 오류 메시지 결정
    let error: string | undefined;
    for (const vd of validators) {
      error = vd.validate?.(val);
      if (error) break;
    }

    setValue(val);
    setValidationError(error);
    onChange?.(val);
  };

  const displayError = errorMessage ?? validationError;
  const isAtLimit = maxLength !== undefined && value.length >= maxLength;

  return (
    <div className="flex flex-col gap-1">
      <input
        type={inputType}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={handleChange}
        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors
          ${displayError
            ? "border-red-400 focus:ring-red-300"
            : "border-gray-300 focus:ring-blue-500"
          }`}
      />
      {(displayError || maxLength !== undefined) && (
        <div className="flex justify-between items-center px-1">
          <span className="text-xs text-red-500">{displayError ?? ""}</span>
          {maxLength !== undefined && (
            <span className={`text-xs tabular-nums ${isAtLimit ? "text-red-500 font-medium" : "text-gray-400"}`}>
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
