'use client';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { CFModal } from '@/components/ui/CFModal';
import { CFButton } from '@/components/ui/CFButton';

const meta = {
  title: 'UI/CFModal',
  component: CFModal,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFModal>;

export default meta;
type Story = StoryObj<typeof meta>;

function ModalDemo({ title, withConfirm = false }: { title?: string; withConfirm?: boolean }) {
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    console.log("return");
    setOpen(false);
  };

  return (
    <div>
      <CFButton onClick={() => setOpen(true)}>모달 열기</CFButton>
      <CFModal
        open={open}
        title={title}
        onClose={() => setOpen(false)}
        onConfirm={withConfirm ? handleConfirm : undefined}
      >
        <p className="text-sm text-gray-600">
          주문을 취소하시겠습니까? 취소 후에는 복구할 수 없습니다.
        </p>
      </CFModal>
    </div>
  );
}

const modalBaseArgs = { open: false, onClose: () => {}, children: null };

export const Default: Story = {
  args: modalBaseArgs,
  render: () => <ModalDemo title="주문 취소" withConfirm />,
};

export const WithoutTitle: Story = {
  args: modalBaseArgs,
  render: () => <ModalDemo withConfirm />,
};

export const WithoutFooter: Story = {
  args: modalBaseArgs,
  render: () => <ModalDemo title="안내" />,
};
