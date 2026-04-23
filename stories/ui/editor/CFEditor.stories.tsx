'use client';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { CFEditor } from '@/components/ui/editor/CFEditor';
import { CFEditorViewer } from '@/components/ui/editor/CFEditorViewer';

const meta = {
  title: 'UI/Editor/CFEditor',
  component: CFEditor,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

const baseArgs = {};

const sampleMarkdown = `# 제목 1

**굵은 텍스트**와 *기울임 텍스트*를 사용할 수 있습니다.

## 목록

- 항목 1
- 항목 2
  - 중첩 항목

## 코드

\`\`\`javascript
const greet = (name) => \`안녕하세요, \${name}!\`;
\`\`\`

## 표

| 이름 | 가격 | 수량 |
|------|------|------|
| 상품 A | ₩10,000 | 5 |
| 상품 B | ₩25,000 | 3 |

> 인용구 텍스트입니다.
`;

export const Default: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-full">
      <CFEditor placeholder="내용을 입력하세요..." />
    </div>
  ),
};

export const WithInitialContent: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-full">
      <CFEditor value={sampleMarkdown} height="500px" />
    </div>
  ),
};

export const TallHeight: Story = {
  args: baseArgs,
  render: () => (
    <div className="w-full">
      <CFEditor height="600px" placeholder="긴 본문을 작성하세요..." />
    </div>
  ),
};

export const WithViewer: Story = {
  args: baseArgs,
  name: '에디터 + 뷰어 동시 확인',
  render: () => {
    const [markdown, setMarkdown] = useState(sampleMarkdown);
    return (
      <div className="flex flex-col gap-6 w-full">
        <div>
          <p className="text-sm font-semibold text-gray-500 mb-2">✏️ 에디터</p>
          <CFEditor value={markdown} height="360px" onChange={setMarkdown} />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-500 mb-2">👁️ 뷰어 (실시간 반영)</p>
          <div className="border border-gray-200 rounded-lg p-4">
            <CFEditorViewer value={markdown} />
          </div>
        </div>
      </div>
    );
  },
};

export const ViewerOnly: Story = {
  args: baseArgs,
  name: '뷰어 단독 사용',
  render: () => (
    <div className="border border-gray-200 rounded-lg p-6 w-full">
      <CFEditorViewer value={sampleMarkdown} />
    </div>
  ),
};
