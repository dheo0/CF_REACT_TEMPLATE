import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { CFSelect } from '@/components/ui/CFSelect';

const sizeOptions = [
  { label: 'S (Small)', value: 'S' },
  { label: 'M (Medium)', value: 'M' },
  { label: 'L (Large)', value: 'L' },
  { label: 'XL (Extra Large)', value: 'XL' },
];

const meta = {
  title: 'UI/CFSelect',
  component: CFSelect,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onChange: fn() },
} satisfies Meta<typeof CFSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options: sizeOptions,
    placeholder: '사이즈를 선택하세요',
  },
};

export const WithDefaultValue: Story = {
  args: {
    options: sizeOptions,
    defaultValue: 'M',
  },
};

export const Disabled: Story = {
  args: {
    options: sizeOptions,
    defaultValue: 'L',
    disabled: true,
  },
};
