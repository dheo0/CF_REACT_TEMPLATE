import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFArticleList } from '@/components/ui/lists/CFArticleList';
import type { Article } from '@/components/ui/lists/CFArticleList';

const meta = {
  title: 'UI/Lists/CFArticleList',
  component: CFArticleList,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFArticleList>;

export default meta;
type Story = StoryObj<typeof meta>;

const articles: Article[] = [
  { id: 1, title: '2024 봄/여름 스니커즈 트렌드 총정리', excerpt: '올해 가장 핫한 스니커즈 스타일은 무엇일까요? 패션위크에서 포착한 트렌드를 정리했습니다.', image: 'https://picsum.photos/seed/art1/800/450', category: '트렌드', author: '김패션', date: '2024.04.20', readTime: 5 },
  { id: 2, title: '발 건강을 지키는 올바른 신발 선택법', excerpt: '잘못된 신발 선택이 발과 무릎에 미치는 영향과 나에게 맞는 신발 고르는 팁을 알려드립니다.', image: 'https://picsum.photos/seed/art2/800/450', category: '건강', author: '이건강', date: '2024.04.18', readTime: 7 },
  { id: 3, title: '한정판 콜라보 스니커즈 발매 일정 안내', excerpt: '이번 달 발매 예정인 한정판 콜라보 스니커즈 목록과 응모 방법을 확인하세요.', image: 'https://picsum.photos/seed/art3/800/450', category: '한정판', author: '박한정', date: '2024.04.15', readTime: 3 },
  { id: 4, title: '신발 관리의 모든 것: 소재별 케어 방법', excerpt: '가죽, 스웨이드, 메쉬 등 소재에 따른 올바른 신발 관리 방법을 상세히 알려드립니다.', image: 'https://picsum.photos/seed/art4/800/450', category: '케어', author: '최케어', date: '2024.04.12', readTime: 6 },
  { id: 5, title: '러닝화 선택 가이드: 입문자를 위한 완벽 정리', excerpt: '처음 러닝을 시작하는 분들을 위한 러닝화 선택 기준과 추천 제품을 소개합니다.', image: 'https://picsum.photos/seed/art5/800/450', category: '러닝', author: '정러닝', date: '2024.04.10', readTime: 8 },
  { id: 6, title: '지속가능한 패션: 친환경 신발 브랜드 5선', excerpt: '환경을 생각하는 소비자를 위한 친환경 신발 브랜드와 대표 제품을 소개합니다.', image: 'https://picsum.photos/seed/art6/800/450', category: '친환경', author: '강환경', date: '2024.04.08', readTime: 4 },
];

const baseArgs = { articles: [] };

export const ListView: Story = {
  args: baseArgs,
  name: '리스트 뷰',
  render: () => (
    <div className="w-[600px]">
      <CFArticleList articles={articles} view="list" />
    </div>
  ),
};

export const GridViewTwoColumns: Story = {
  args: baseArgs,
  name: '그리드 뷰 — 2열',
  render: () => (
    <div className="w-[720px]">
      <CFArticleList articles={articles} view="grid" columns={2} />
    </div>
  ),
};

export const GridViewThreeColumns: Story = {
  args: baseArgs,
  name: '그리드 뷰 — 3열',
  render: () => (
    <div className="w-[900px]">
      <CFArticleList articles={articles} view="grid" columns={3} />
    </div>
  ),
};

export const Empty: Story = {
  args: baseArgs,
  render: () => <CFArticleList articles={[]} />,
};
