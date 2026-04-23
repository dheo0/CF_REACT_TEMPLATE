import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFProductGrid } from '@/components/ui/lists/CFProductGrid';
import type { Product } from '@/components/ui/lists/CFProductGrid';

const meta = {
  title: 'UI/Lists/CFProductGrid',
  component: CFProductGrid,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFProductGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

const products: Product[] = [
  { id: 1, name: '에어맥스 2024 한정판 스니커즈', price: 129000, originalPrice: 180000, image: 'https://picsum.photos/seed/prod1/400/400', badge: '한정판', rating: 4.5, reviewCount: 128 },
  { id: 2, name: '클래식 러닝화 블랙 에디션', price: 89000, image: 'https://picsum.photos/seed/prod2/400/400', rating: 4, reviewCount: 56 },
  { id: 3, name: '캐주얼 슬립온 화이트', price: 65000, originalPrice: 75000, image: 'https://picsum.photos/seed/prod3/400/400', badge: '세일', rating: 3.5, reviewCount: 32 },
  { id: 4, name: '등산화 고어텍스 방수', price: 210000, originalPrice: 250000, image: 'https://picsum.photos/seed/prod4/400/400', badge: 'NEW', rating: 5, reviewCount: 14 },
  { id: 5, name: '데일리 로퍼 브라운', price: 78000, image: 'https://picsum.photos/seed/prod5/400/400', rating: 4, reviewCount: 91 },
  { id: 6, name: '샌들 여름 컬렉션', price: 45000, originalPrice: 55000, image: 'https://picsum.photos/seed/prod6/400/400', badge: '세일', rating: 4, reviewCount: 204 },
];

const baseArgs = { products: [] };

export const TwoColumns: Story = {
  args: baseArgs,
  render: () => <CFProductGrid products={products} columns={2} />,
};

export const ThreeColumns: Story = {
  args: baseArgs,
  render: () => <CFProductGrid products={products} columns={3} />,
};

export const FourColumns: Story = {
  args: baseArgs,
  render: () => <CFProductGrid products={products} columns={4} />,
};

export const Empty: Story = {
  args: baseArgs,
  render: () => <CFProductGrid products={[]} />,
};
