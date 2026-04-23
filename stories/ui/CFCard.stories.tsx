import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFCard } from '@/components/ui/CFCard';
import { CFBadge } from '@/components/ui/CFBadge';
import { CFButton } from '@/components/ui/CFButton';

const meta = {
  title: 'UI/CFCard',
  component: CFCard,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: '주문 정보',
    children: <p className="text-sm text-gray-600">주문번호: ORD-20240423-001</p>,
  },
};

export const WithoutTitle: Story = {
  args: {
    children: <p className="text-sm text-gray-600">타이틀 없는 카드 형태입니다.</p>,
  },
};

export const ProductCard: Story = {
  args: { children: null },
  render: () => (
    <CFCard className="w-64">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-gray-800">운동화 모델 A</span>
          <CFBadge variant="success">재고있음</CFBadge>
        </div>
        <p className="text-sm text-gray-500">사이즈: 270mm</p>
        <p className="text-lg font-bold text-blue-600">₩89,000</p>
        <CFButton size="sm">장바구니 담기</CFButton>
      </div>
    </CFCard>
  ),
};
