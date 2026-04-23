"use client";

import { useEffect, useRef, useState } from "react";

export type DateFormat = "YYYY-MM-DD" | "YYYYMMDD" | "YYYY.MM.DD";

interface CFDatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  format?: DateFormat;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
}

const DAYS = ["일", "월", "화", "수", "목", "금", "토"];
const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

function formatDate(date: Date, format: DateFormat): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  switch (format) {
    case "YYYYMMDD":   return `${y}${m}${d}`;
    case "YYYY.MM.DD": return `${y}.${m}.${d}`;
    default:           return `${y}-${m}-${d}`;
  }
}

// 시간을 제거한 날짜 비교용 정규화
function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function CFDatePicker({
  value,
  onChange,
  format = "YYYY-MM-DD",
  placeholder = "날짜를 선택하세요",
  minDate,
  maxDate,
}: CFDatePickerProps) {
  const today = new Date();
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(value?.getFullYear() ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(value?.getMonth() ?? today.getMonth());

  useEffect(() => {
    if (value) {
      setViewYear(value.getFullYear());
      setViewMonth(value.getMonth());
    }
  }, [value]);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, []);

  const isDisabled = (day: number): boolean => {
    const target = new Date(viewYear, viewMonth, day);
    if (minDate && target < startOfDay(minDate)) return true;
    if (maxDate && target > startOfDay(maxDate)) return true;
    return false;
  };

  // 이전 달 전체가 minDate 이전이면 이동 불가
  const isPrevMonthDisabled = (): boolean => {
    if (!minDate) return false;
    const lastDayOfPrevMonth = new Date(viewYear, viewMonth, 0);
    return lastDayOfPrevMonth < startOfDay(minDate);
  };

  // 다음 달 전체가 maxDate 이후이면 이동 불가
  const isNextMonthDisabled = (): boolean => {
    if (!maxDate) return false;
    const firstDayOfNextMonth = new Date(viewYear, viewMonth + 1, 1);
    return firstDayOfNextMonth > startOfDay(maxDate);
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else setViewMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else setViewMonth((m) => m + 1);
  };

  const handleSelectDay = (day: number) => {
    if (isDisabled(day)) return;
    onChange?.(new Date(viewYear, viewMonth, day));
    setOpen(false);
  };

  const isSelected = (day: number) =>
    value !== undefined &&
    value.getFullYear() === viewYear &&
    value.getMonth() === viewMonth &&
    value.getDate() === day;

  const isToday = (day: number) =>
    today.getFullYear() === viewYear &&
    today.getMonth() === viewMonth &&
    today.getDate() === day;

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const prevDisabled = isPrevMonthDisabled();
  const nextDisabled = isNextMonthDisabled();

  return (
    <div ref={containerRef} className="relative inline-block">
      <input
        readOnly
        value={value ? formatDate(value, format) : ""}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        className="w-44 border border-gray-300 rounded-lg px-3 py-2 text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />

      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 w-72 bg-white border border-gray-200 rounded-xl shadow-lg p-4 select-none">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              onMouseDown={(e) => e.preventDefault()}
              onClick={prevMonth}
              disabled={prevDisabled}
              className="w-7 h-7 flex items-center justify-center rounded-full text-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100 disabled:hover:bg-transparent text-gray-500"
            >
              ‹
            </button>
            <span className="text-sm font-semibold text-gray-800">{viewYear}년 {MONTHS[viewMonth]}</span>
            <button
              onMouseDown={(e) => e.preventDefault()}
              onClick={nextMonth}
              disabled={nextDisabled}
              className="w-7 h-7 flex items-center justify-center rounded-full text-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100 disabled:hover:bg-transparent text-gray-500"
            >
              ›
            </button>
          </div>

          {/* Day labels */}
          <div className="grid grid-cols-7 mb-1">
            {DAYS.map((d) => (
              <div
                key={d}
                className={`text-center text-xs font-medium py-1 ${d === "일" ? "text-red-400" : d === "토" ? "text-blue-400" : "text-gray-400"}`}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-y-1">
            {cells.map((day, i) => {
              if (!day) return <div key={`empty-${i}`} />;
              const col = i % 7;
              const disabled = isDisabled(day);
              const colorClass = col === 0 ? "text-red-500" : col === 6 ? "text-blue-500" : "text-gray-700";
              return (
                <button
                  key={day}
                  disabled={disabled}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSelectDay(day)}
                  className={`flex items-center justify-center h-8 w-8 mx-auto text-sm rounded-full transition-colors
                    ${disabled
                      ? "text-gray-300 cursor-not-allowed line-through"
                      : isSelected(day)
                      ? "bg-blue-600 text-white font-semibold"
                      : isToday(day)
                      ? `border border-blue-500 font-semibold ${colorClass}`
                      : `${colorClass} hover:bg-gray-100`
                    }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
