import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { CFButton } from '@/components/ui/CFButton';

const meta = {
  title: 'UI/CFButton',
  component: CFButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof CFButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: 'primary', size: 'md', children: '확인' },
};

export const Secondary: Story = {
  args: { variant: 'secondary', size: 'md', children: '취소' },
};

export const Danger: Story = {
  args: { variant: 'danger', size: 'md', children: '삭제' },
};

export const Ghost: Story = {
  args: { variant: 'ghost', size: 'md', children: '더보기' },
};

export const Loading: Story = {
  args: { variant: 'primary', size: 'md', loading: true, children: '처리중' },
};

export const Disabled: Story = {
  args: { variant: 'primary', size: 'md', disabled: true, children: '비활성화' },
};

export const Small: Story = {
  args: { variant: 'primary', size: 'sm', children: '작은 버튼' },
};

export const Large: Story = {
  args: { variant: 'primary', size: 'lg', children: '큰 버튼' },
};
