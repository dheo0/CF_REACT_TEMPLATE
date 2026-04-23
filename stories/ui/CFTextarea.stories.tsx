import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { CFTextarea } from '@/components/ui/CFTextarea';

const meta = {
  title: 'UI/CFTextarea',
  component: CFTextarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onChange: fn() },
} satisfies Meta<typeof CFTextarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: '내용을 입력하세요',
    rows: 4,
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: '상품 문의 내용을 입력합니다.\n자세히 작성해 주세요.',
    rows: 5,
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: '수정 불가 내용',
    rows: 3,
    disabled: true,
  },
};
