import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFLoading } from '@/components/ui/CFLoading';

const meta = {
  title: 'UI/CFLoading',
  component: CFLoading,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof CFLoading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: { size: 'sm' },
};

export const Medium: Story = {
  args: { size: 'md' },
};

export const Large: Story = {
  args: { size: 'lg' },
};

export const FullScreen: Story = {
  args: { size: 'lg', fullScreen: true },
  parameters: { layout: 'fullscreen' },
};
