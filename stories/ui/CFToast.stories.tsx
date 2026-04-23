'use client';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFToast } from '@/components/ui/CFToast';
import { CFButton } from '@/components/ui/CFButton';
import { useToastStore } from '@/lib/store/toast';

const meta = {
  title: 'UI/CFToast',
  component: CFToast,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFToast>;

export default meta;
type Story = StoryObj<typeof meta>;

function ToastDemo() {
  const { push } = useToastStore();
  return (
    <div className="p-8 flex flex-col gap-3 items-start">
      <p className="text-sm text-gray-500 mb-2">버튼을 눌러 토스트 알림을 확인하세요 (3초 후 자동 소멸)</p>
      <CFButton variant="primary" onClick={() => push('상품이 장바구니에 담겼습니다.', 'success')}>
        Success 토스트
      </CFButton>
      <CFButton variant="danger" onClick={() => push('결제에 실패했습니다. 다시 시도해주세요.', 'error')}>
        Error 토스트
      </CFButton>
      <CFButton variant="secondary" onClick={() => push('재고가 5개 남았습니다.', 'warning')}>
        Warning 토스트
      </CFButton>
      <CFButton variant="ghost" onClick={() => push('배송 정보가 업데이트됐습니다.', 'info')}>
        Info 토스트
      </CFButton>
      <CFToast />
    </div>
  );
}

export const Interactive: Story = {
  render: () => <ToastDemo />,
};
