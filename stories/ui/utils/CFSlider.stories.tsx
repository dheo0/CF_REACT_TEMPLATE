'use client';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { CFSlider } from '@/components/ui/utils/CFSlider';

const meta = {
  title: 'UI/Utils/CFSlider',
  component: CFSlider,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

const baseArgs = { defaultValue: 40 };

export const Default: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-80">
      <CFSlider defaultValue={40} />
    </div>
  ),
};

export const WithLabel: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-80">
      <CFSlider label="볼륨" defaultValue={60} />
    </div>
  ),
};

export const CustomRange: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-80">
      <CFSlider label="가격 범위" min={10000} max={100000} step={5000} defaultValue={50000} />
    </div>
  ),
};

export const Disabled: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-80">
      <CFSlider label="비활성화" defaultValue={30} disabled />
    </div>
  ),
};

export const WithoutValue: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-80">
      <CFSlider label="밝기" defaultValue={70} showValue={false} />
    </div>
  ),
};

export const ProductFilter: Story = {
  args: baseArgs,
  render: () => {
    const [price, setPrice] = useState(50000);
    const [rating, setRating] = useState(3);
    return (
      <div className="w-80 flex flex-col gap-6 p-4 border border-gray-200 rounded-xl">
        <p className="text-sm font-semibold text-gray-700">상품 필터</p>
        <CFSlider
          label="최대 가격"
          min={0}
          max={200000}
          step={10000}
          defaultValue={price}
          onChange={setPrice}
        />
        <p className="text-xs text-gray-400 -mt-4">₩{price.toLocaleString()} 이하</p>
        <CFSlider
          label="최소 평점"
          min={1}
          max={5}
          step={0.5}
          defaultValue={rating}
          onChange={setRating}
        />
        <p className="text-xs text-gray-400 -mt-4">★ {rating} 이상</p>
      </div>
    );
  },
};
