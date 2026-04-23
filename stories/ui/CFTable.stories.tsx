import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFTable } from '@/components/ui/CFTable';
import { CFBadge } from '@/components/ui/CFBadge';

const meta = {
  title: 'UI/CFTable',
  component: CFTable,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFTable>;

export default meta;
type Story = StoryObj<typeof meta>;

interface Order {
  id: number;
  product: string;
  amount: number;
  status: string;
  date: string;
}

const orders: Order[] = [
  { id: 1, product: '운동화 모델 A (270mm)', amount: 89000, status: '결제완료', date: '2024-04-20' },
  { id: 2, product: '운동화 모델 B (265mm)', amount: 75000, status: '배송준비중', date: '2024-04-21' },
  { id: 3, product: '운동화 모델 C (275mm)', amount: 102000, status: '배송중', date: '2024-04-22' },
];

const tableBaseArgs = { columns: [], data: [] };

export const Default: Story = {
  args: tableBaseArgs,
  render: () => (
    <CFTable
      columns={[
        { key: 'id', header: '주문번호' },
        { key: 'product', header: '상품명' },
        { key: 'amount', header: '금액', render: (v) => `₩${Number(v).toLocaleString()}` },
        { key: 'date', header: '주문일' },
      ]}
      data={orders}
    />
  ),
};

export const WithBadge: Story = {
  args: tableBaseArgs,
  render: () => (
    <CFTable
      columns={[
        { key: 'id', header: '주문번호' },
        { key: 'product', header: '상품명' },
        { key: 'amount', header: '금액', render: (v) => `₩${Number(v).toLocaleString()}` },
        {
          key: 'status',
          header: '상태',
          render: (v) => {
            const map: Record<string, 'success' | 'warning' | 'info'> = {
              결제완료: 'success',
              배송준비중: 'warning',
              배송중: 'info',
            };
            return <CFBadge variant={map[String(v)] ?? 'default'}>{String(v)}</CFBadge>;
          },
        },
      ]}
      data={orders}
    />
  ),
};

export const Empty: Story = {
  args: tableBaseArgs,
  render: () => (
    <CFTable
      columns={[
        { key: 'id', header: '주문번호' },
        { key: 'product', header: '상품명' },
      ]}
      data={[]}
      emptyMessage="주문 내역이 없습니다."
    />
  ),
};
