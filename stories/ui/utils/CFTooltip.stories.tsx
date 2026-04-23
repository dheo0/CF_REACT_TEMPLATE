import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFTooltip } from '@/components/ui/utils/CFTooltip';
import { CFButton } from '@/components/ui/CFButton';
import { CFBadge } from '@/components/ui/CFBadge';

const meta = {
  title: 'UI/Utils/CFTooltip',
  component: CFTooltip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
  },
} satisfies Meta<typeof CFTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

const baseArgs = { content: '툴팁 내용', children: null };

export const Top: Story = {
  args: baseArgs,
  render: () => (
    <CFTooltip content="위쪽 툴팁입니다" position="top">
      <CFButton variant="secondary">위 (기본)</CFButton>
    </CFTooltip>
  ),
};

export const Bottom: Story = {
  args: baseArgs,
  render: () => (
    <CFTooltip content="아래쪽 툴팁입니다" position="bottom">
      <CFButton variant="secondary">아래</CFButton>
    </CFTooltip>
  ),
};

export const Left: Story = {
  args: baseArgs,
  render: () => (
    <CFTooltip content="왼쪽 툴팁입니다" position="left">
      <CFButton variant="secondary">왼쪽</CFButton>
    </CFTooltip>
  ),
};

export const Right: Story = {
  args: baseArgs,
  render: () => (
    <CFTooltip content="오른쪽 툴팁입니다" position="right">
      <CFButton variant="secondary">오른쪽</CFButton>
    </CFTooltip>
  ),
};

export const AllPositions: Story = {
  args: baseArgs,
  render: () => (
    <div className="grid grid-cols-2 gap-6 p-12">
      {(['top', 'bottom', 'left', 'right'] as const).map((pos) => (
        <CFTooltip key={pos} content={`${pos} 툴팁`} position={pos}>
          <CFButton variant="secondary" size="sm">{pos}</CFButton>
        </CFTooltip>
      ))}
    </div>
  ),
};

export const OnBadge: Story = {
  args: baseArgs,
  render: () => (
    <div className="flex gap-4">
      <CFTooltip content="결제가 정상 처리되었습니다">
        <CFBadge variant="success">결제완료</CFBadge>
      </CFTooltip>
      <CFTooltip content="현재 재고가 없습니다" position="bottom">
        <CFBadge variant="danger">품절</CFBadge>
      </CFTooltip>
      <CFTooltip content="한정 수량 상품입니다" position="right">
        <CFBadge variant="warning">한정판</CFBadge>
      </CFTooltip>
    </div>
  ),
};
