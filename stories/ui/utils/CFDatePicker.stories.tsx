'use client';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { CFDatePicker } from '@/components/ui/utils/CFDatePicker';
import type { DateFormat } from '@/components/ui/utils/CFDatePicker';

const meta = {
  title: 'UI/Utils/CFDatePicker',
  component: CFDatePicker,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    format: {
      control: 'select',
      options: ['YYYY-MM-DD', 'YYYYMMDD', 'YYYY.MM.DD'],
    },
  },
} satisfies Meta<typeof CFDatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

function DatePickerDemo({
  format,
  initialValue,
  minDate,
  maxDate,
}: {
  format?: DateFormat;
  initialValue?: Date;
  minDate?: Date;
  maxDate?: Date;
}) {
  const [date, setDate] = useState<Date | undefined>(initialValue);
  return (
    <div className="flex flex-col gap-4 items-start" style={{ minHeight: 340 }}>
      <CFDatePicker value={date} onChange={setDate} format={format} minDate={minDate} maxDate={maxDate} />
      <p className="text-sm text-gray-400">
        선택된 날짜: <span className="text-gray-700 font-medium">{date?.toLocaleDateString("ko-KR") ?? "없음"}</span>
      </p>
    </div>
  );
}

export const FormatDash: Story = {
  args: {},
  name: 'YYYY-MM-DD',
  render: () => <DatePickerDemo format="YYYY-MM-DD" />,
};

export const FormatCompact: Story = {
  args: {},
  name: 'YYYYMMDD',
  render: () => <DatePickerDemo format="YYYYMMDD" />,
};

export const FormatDot: Story = {
  args: {},
  name: 'YYYY.MM.DD',
  render: () => <DatePickerDemo format="YYYY.MM.DD" />,
};

export const WithPreselected: Story = {
  args: {},
  render: () => <DatePickerDemo format="YYYY-MM-DD" initialValue={new Date(2026, 3, 23)} />,
};

export const DisablePast: Story = {
  args: {},
  name: '오늘 이전 선택 불가 (minDate=오늘)',
  render: () => <DatePickerDemo format="YYYY-MM-DD" minDate={new Date()} />,
};

export const DisableFuture: Story = {
  args: {},
  name: '오늘 이후 선택 불가 (maxDate=오늘)',
  render: () => <DatePickerDemo format="YYYY-MM-DD" maxDate={new Date()} />,
};

export const DateRangeLimit: Story = {
  args: {},
  name: '기간 제한 (이번달만 선택 가능)',
  render: () => {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return <DatePickerDemo format="YYYY-MM-DD" minDate={firstDay} maxDate={lastDay} />;
  },
};

export const AllFormats: Story = {
  args: {},
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 3, 23));
    return (
      <div className="flex flex-col gap-6" style={{ minHeight: 340 }}>
        <p className="text-sm text-gray-500">같은 날짜를 포맷별로 비교합니다. 날짜 클릭 후 input 값을 확인하세요.</p>
        {(["YYYY-MM-DD", "YYYYMMDD", "YYYY.MM.DD"] as DateFormat[]).map((fmt) => (
          <div key={fmt} className="flex items-center gap-4">
            <span className="text-xs text-gray-400 w-28">{fmt}</span>
            <CFDatePicker value={date} onChange={setDate} format={fmt} />
          </div>
        ))}
      </div>
    );
  },
};
