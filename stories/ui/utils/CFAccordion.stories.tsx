import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFAccordion } from '@/components/ui/utils/CFAccordion';

const meta = {
  title: 'UI/Utils/CFAccordion',
  component: CFAccordion,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFAccordion>;

export default meta;
type Story = StoryObj<typeof meta>;

const faqItems = [
  {
    key: 'delivery',
    title: '배송은 얼마나 걸리나요?',
    children: '일반 배송은 결제 완료 후 2~3 영업일 내 출고되며, 출고 후 1~2일 내 수령 가능합니다.',
  },
  {
    key: 'return',
    title: '반품/교환은 어떻게 하나요?',
    children: '수령 후 7일 이내에 고객센터로 연락해 주시면 안내해 드립니다. 단, 착용 흔적이 있는 경우 반품이 불가합니다.',
  },
  {
    key: 'size',
    title: '사이즈 선택이 어렵습니다.',
    children: '평소 신으시는 신발 사이즈로 선택하시면 됩니다. 발볼이 넓으신 분은 한 사이즈 크게 선택하시는 것을 권장합니다.',
  },
  {
    key: 'payment',
    title: '결제 수단은 무엇이 있나요?',
    children: '신용카드, 체크카드, 계좌이체, 카카오페이, 네이버페이를 지원합니다.',
  },
];

const baseArgs = { items: [] };

export const SingleOpen: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[520px]">
      <CFAccordion items={faqItems} />
    </div>
  ),
};

export const MultipleOpen: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[520px]">
      <p className="text-xs text-gray-400 mb-3">여러 항목을 동시에 열 수 있습니다</p>
      <CFAccordion items={faqItems} multiple />
    </div>
  ),
};
