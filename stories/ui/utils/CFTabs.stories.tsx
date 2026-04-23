import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFTabs } from '@/components/ui/utils/CFTabs';
import { CFBadge } from '@/components/ui/CFBadge';

const meta = {
  title: 'UI/Utils/CFTabs',
  component: CFTabs,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const baseArgs = { items: [] };

export const Default: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[480px]">
      <CFTabs
        items={[
          { key: 'info', label: '상품 정보', children: <p className="text-sm text-gray-600">상품에 대한 상세 설명이 표시됩니다.</p> },
          { key: 'review', label: '리뷰 (24)', children: <p className="text-sm text-gray-600">고객 리뷰 목록이 표시됩니다.</p> },
          { key: 'qna', label: 'Q&A', children: <p className="text-sm text-gray-600">상품 문의 내역이 표시됩니다.</p> },
        ]}
      />
    </div>
  ),
};

export const WithDisabled: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[480px]">
      <CFTabs
        defaultActiveKey="shipping"
        items={[
          { key: 'shipping', label: '배송 정보', children: <p className="text-sm text-gray-600">배송 관련 안내 사항입니다.</p> },
          { key: 'return', label: '교환/반품', children: <p className="text-sm text-gray-600">교환 및 반품 안내입니다.</p> },
          { key: 'coupon', label: '쿠폰', children: <p className="text-sm text-gray-600">쿠폰 안내입니다.</p>, disabled: true },
        ]}
      />
    </div>
  ),
};

export const ProductDetail: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[480px]">
      <CFTabs
        items={[
          {
            key: 'detail',
            label: '상세 정보',
            children: (
              <div className="space-y-2">
                <div className="flex gap-4 text-sm">
                  <span className="w-20 text-gray-400">모델명</span>
                  <span className="text-gray-700">운동화 모델 A</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="w-20 text-gray-400">사이즈</span>
                  <span className="text-gray-700">230 ~ 290mm</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="w-20 text-gray-400">소재</span>
                  <span className="text-gray-700">메쉬, 합성 가죽</span>
                </div>
              </div>
            ),
          },
          {
            key: 'review',
            label: '리뷰',
            children: (
              <div className="space-y-3">
                {[
                  { name: '김*혁', rating: '★★★★★', text: '착화감이 정말 좋습니다!' },
                  { name: '이*진', rating: '★★★★☆', text: '디자인이 예쁘고 가볍습니다.' },
                ].map((r) => (
                  <div key={r.name} className="border-b pb-3 last:border-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{r.name}</span>
                      <span className="text-yellow-400 text-xs">{r.rating}</span>
                    </div>
                    <p className="text-sm text-gray-600">{r.text}</p>
                  </div>
                ))}
              </div>
            ),
          },
          {
            key: 'qna',
            label: 'Q&A',
            children: (
              <div className="text-sm text-gray-500 py-4 text-center">
                <CFBadge variant="info">준비중</CFBadge>
              </div>
            ),
          },
        ]}
      />
    </div>
  ),
};
