import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFBadge } from '@/components/ui/CFBadge';

const meta = {
  title: 'UI/CFBadge',
  component: CFBadge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'danger', 'info'],
    },
  },
} satisfies Meta<typeof CFBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: 'default', children: '일반' },
};

export const Success: Story = {
  args: { variant: 'success', children: '결제완료' },
};

export const Warning: Story = {
  args: { variant: 'warning', children: '배송준비중' },
};

export const Danger: Story = {
  args: { variant: 'danger', children: '품절' },
};

export const Info: Story = {
  args: { variant: 'info', children: '신상품' },
};

export const AllVariants: Story = {
  args: { children: '' },
  render: () => (
    <div className="flex gap-2">
      <CFBadge variant="default">일반</CFBadge>
      <CFBadge variant="success">결제완료</CFBadge>
      <CFBadge variant="warning">배송준비중</CFBadge>
      <CFBadge variant="danger">품절</CFBadge>
      <CFBadge variant="info">신상품</CFBadge>
    </div>
  ),
};
