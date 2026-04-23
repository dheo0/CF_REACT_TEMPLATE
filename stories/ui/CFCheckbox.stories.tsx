import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { CFCheckbox } from '@/components/ui/CFCheckbox';

const meta = {
  title: 'UI/CFCheckbox',
  component: CFCheckbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onChange: fn() },
} satisfies Meta<typeof CFCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: '이용약관에 동의합니다' },
};

export const Checked: Story = {
  args: { label: '마케팅 수신 동의 (선택)', defaultChecked: true },
};

export const Disabled: Story = {
  args: { label: '필수 약관 동의 (자동 체크)', checked: true, disabled: true },
};
