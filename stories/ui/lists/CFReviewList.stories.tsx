import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFReviewList } from '@/components/ui/lists/CFReviewList';
import type { Review } from '@/components/ui/lists/CFReviewList';

const meta = {
  title: 'UI/Lists/CFReviewList',
  component: CFReviewList,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFReviewList>;

export default meta;
type Story = StoryObj<typeof meta>;

const reviews: Review[] = [
  { id: 1, author: '김*준', rating: 5, date: '2024.04.20', content: '사이즈가 딱 맞고 착화감이 정말 좋습니다. 디자인도 사진과 똑같아요. 강력 추천드립니다!', productName: '에어맥스 2024', verified: true, images: ['https://picsum.photos/seed/rev1a/200/200', 'https://picsum.photos/seed/rev1b/200/200'] },
  { id: 2, author: '이*영', rating: 4, date: '2024.04.18', content: '전반적으로 만족스럽습니다. 다만 발볼이 약간 좁은 편이라 넓은 발이신 분들은 한 사이즈 크게 주문하시길 권장합니다.', productName: '에어맥스 2024', verified: true },
  { id: 3, author: '박*현', rating: 5, date: '2024.04.15', content: '배송이 빠르고 포장도 꼼꼼하게 되어있었습니다. 신발 퀄리티가 가격 대비 훌륭합니다.', productName: '에어맥스 2024', verified: false, images: ['https://picsum.photos/seed/rev3a/200/200'] },
  { id: 4, author: '최*서', rating: 3, date: '2024.04.12', content: '디자인은 마음에 드는데 쿠셔닝이 생각보다 약한 편입니다. 장시간 착용 시 발이 좀 피곤합니다.', productName: '에어맥스 2024', verified: true },
  { id: 5, author: '정*민', rating: 5, date: '2024.04.10', content: '두 번째 구매입니다. 전번에도 만족했는데 이번에도 역시 좋습니다. 색상이 실물이 더 예뻐요.', productName: '에어맥스 2024', verified: true, images: ['https://picsum.photos/seed/rev5a/200/200', 'https://picsum.photos/seed/rev5b/200/200', 'https://picsum.photos/seed/rev5c/200/200'] },
];

const baseArgs = { reviews: [] };

export const Default: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[600px]">
      <CFReviewList reviews={reviews} />
    </div>
  ),
};

export const WithProductName: Story = {
  args: baseArgs,
  name: '상품명 표시 (마이페이지 형태)',
  render: () => (
    <div className="w-[600px]">
      <CFReviewList reviews={reviews} showProductName />
    </div>
  ),
};

export const Empty: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[600px]">
      <CFReviewList reviews={[]} />
    </div>
  ),
};
