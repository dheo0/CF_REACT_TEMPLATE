import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFRankingList } from '@/components/ui/lists/CFRankingList';
import type { RankingItem } from '@/components/ui/lists/CFRankingList';

const meta = {
  title: 'UI/Lists/CFRankingList',
  component: CFRankingList,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFRankingList>;

export default meta;
type Story = StoryObj<typeof meta>;

const items: RankingItem[] = [
  { id: 1, rank: 1, name: '에어맥스 2024 한정판', price: 129000, image: 'https://picsum.photos/seed/rank1/200/200', trend: 'up', trendValue: 2 },
  { id: 2, rank: 2, name: '클래식 러닝화 블랙', price: 89000, image: 'https://picsum.photos/seed/rank2/200/200', trend: 'same' },
  { id: 3, rank: 3, name: '캐주얼 슬립온 화이트', price: 65000, image: 'https://picsum.photos/seed/rank3/200/200', trend: 'down', trendValue: 1 },
  { id: 4, rank: 4, name: '등산화 고어텍스', price: 210000, image: 'https://picsum.photos/seed/rank4/200/200', trend: 'new' },
  { id: 5, rank: 5, name: '데일리 로퍼 브라운', price: 78000, image: 'https://picsum.photos/seed/rank5/200/200', trend: 'up', trendValue: 3 },
  { id: 6, rank: 6, name: '샌들 여름 컬렉션', price: 45000, image: 'https://picsum.photos/seed/rank6/200/200', trend: 'down', trendValue: 2 },
  { id: 7, rank: 7, name: '부츠 윈터 에디션', price: 158000, image: 'https://picsum.photos/seed/rank7/200/200', trend: 'new' },
  { id: 8, rank: 8, name: '스포츠 샌들 그레이', price: 52000, image: 'https://picsum.photos/seed/rank8/200/200', trend: 'same' },
  { id: 9, rank: 9, name: '첼시 부츠 블랙', price: 135000, image: 'https://picsum.photos/seed/rank9/200/200', trend: 'up', trendValue: 1 },
  { id: 10, rank: 10, name: '아동 운동화 핑크', price: 48000, image: 'https://picsum.photos/seed/rank10/200/200', trend: 'down', trendValue: 3 },
];

const baseArgs = { items: [] };

export const Default: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[480px]">
      <CFRankingList items={items} />
    </div>
  ),
};

export const TopFive: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[480px]">
      <CFRankingList items={items.slice(0, 5)} />
    </div>
  ),
};

export const Empty: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[480px]">
      <CFRankingList items={[]} />
    </div>
  ),
};
