import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CFImageSlider } from '@/components/ui/utils/CFImageSlider';

const meta = {
  title: 'UI/Utils/CFImageSlider',
  component: CFImageSlider,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFImageSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleImages = [
  {
    src: 'https://picsum.photos/seed/slide1/800/400',
    alt: '슬라이드 1',
    caption: '첫 번째 슬라이드 — 캡션 텍스트 예시',
  },
  {
    src: 'https://picsum.photos/seed/slide2/800/400',
    alt: '슬라이드 2',
    caption: '두 번째 슬라이드 — 캡션 텍스트 예시',
  },
  {
    src: 'https://picsum.photos/seed/slide3/800/400',
    alt: '슬라이드 3',
    caption: '세 번째 슬라이드 — 캡션 텍스트 예시',
  },
  {
    src: 'https://picsum.photos/seed/slide4/800/400',
    alt: '슬라이드 4',
  },
];

const baseArgs = { images: [] };

export const Default: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={sampleImages} />
    </div>
  ),
};

export const AutoPlay: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={sampleImages} autoPlay interval={2500} />
    </div>
  ),
};

export const WithControls: Story = {
  args: baseArgs,
  name: '재생/정지 버튼 (정지 상태로 시작)',
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={sampleImages} showControls interval={2000} />
    </div>
  ),
};

export const WithControlsAutoPlay: Story = {
  args: baseArgs,
  name: '재생/정지 버튼 (재생 상태로 시작)',
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={sampleImages} showControls autoPlay interval={2000} />
    </div>
  ),
};

export const WithoutDots: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={sampleImages} showDots={false} />
    </div>
  ),
};

export const WithoutArrows: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={sampleImages} showArrows={false} />
    </div>
  ),
};

export const MinimalControls: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={sampleImages} showArrows={false} showDots={false} autoPlay />
    </div>
  ),
};

export const SingleImage: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={[sampleImages[0]]} />
    </div>
  ),
};

export const TallHeight: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-[640px]">
      <CFImageSlider images={sampleImages} height="480px" autoPlay />
    </div>
  ),
};
