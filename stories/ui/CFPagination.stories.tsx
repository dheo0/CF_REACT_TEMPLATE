'use client';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { CFPagination } from '@/components/ui/CFPagination';

const meta = {
  title: 'UI/CFPagination',
  component: CFPagination,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFPagination>;

export default meta;
type Story = StoryObj<typeof meta>;

function PaginationDemo({ total, pageSize }: { total: number; pageSize?: number }) {
  const [current, setCurrent] = useState(1);
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-gray-500">현재 페이지: {current}</p>
      <CFPagination
        current={current}
        total={total}
        pageSize={pageSize}
        onChange={setCurrent}
      />
    </div>
  );
}

const paginationBaseArgs = { current: 1, total: 0, onChange: () => {} };

export const Default: Story = {
  args: paginationBaseArgs,
  render: () => <PaginationDemo total={100} pageSize={10} />,
};

export const FewPages: Story = {
  args: paginationBaseArgs,
  render: () => <PaginationDemo total={30} pageSize={10} />,
};

export const LargeDataset: Story = {
  args: paginationBaseArgs,
  render: () => <PaginationDemo total={500} pageSize={20} />,
};
