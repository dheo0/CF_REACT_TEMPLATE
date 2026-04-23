'use client';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { CFInput } from '@/components/ui/CFInput';
import {
  koreanOnly,
  numberOnly,
  koreanEnglishOnly,
  required,
  email,
  minLength,
  combine,
} from '@/lib/validators/inputValidators';

const meta = {
  title: 'UI/CFInput',
  component: CFInput,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    inputType: {
      control: 'select',
      options: ['text', 'password', 'number', 'email'],
    },
  },
} satisfies Meta<typeof CFInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { inputType: 'text', defaultValue: '' },
};

export const WithDefaultValue: Story = {
  args: { inputType: 'text', defaultValue: '기본 입력값' },
};

export const Password: Story = {
  args: { inputType: 'password', defaultValue: 'secret' },
};

export const Number: Story = {
  args: { inputType: 'number', defaultValue: '42' },
};

export const WithMaxLength: Story = {
  args: { inputType: 'text', maxLength: 20, placeholder: '20자 이내로 입력하세요' },
};

export const WithErrorMessage: Story = {
  args: {
    inputType: 'text',
    defaultValue: '',
    errorMessage: '필수 입력 항목입니다.',
  },
};

export const WithMaxLengthAndError: Story = {
  args: {
    inputType: 'text',
    defaultValue: '이미입력된값',
    maxLength: 10,
    errorMessage: '올바른 형식으로 입력해주세요.',
  },
};

export const ValidationOnChange: Story = {
  args: {},
  render: () => {
    const [value, setValue] = useState('');
    const [error, setError] = useState('');

    const handleChange = (val: string) => {
      setValue(val);
      if (!val) {
        setError('이메일을 입력해주세요.');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setError('올바른 이메일 형식이 아닙니다.');
      } else {
        setError('');
      }
    };

    return (
      <div className="w-72">
        <CFInput
          inputType="email"
          placeholder="이메일을 입력하세요"
          errorMessage={error}
          onChange={handleChange}
        />
      </div>
    );
  },
};

export const MaxLengthWithValidation: Story = {
  args: {},
  render: () => {
    const [value, setValue] = useState('');
    const [error, setError] = useState('');

    const handleChange = (val: string) => {
      setValue(val);
      if (val.length < 2) {
        setError('2자 이상 입력해주세요.');
      } else {
        setError('');
      }
    };

    return (
      <div className="w-72">
        <CFInput
          placeholder="닉네임 (2~10자)"
          maxLength={10}
          errorMessage={error}
          onChange={handleChange}
        />
      </div>
    );
  },
};

export const KoreanOnly: Story = {
  args: {},
  render: () => (
    <div className="w-72">
      <CFInput placeholder="한글만 입력하세요" validator={koreanOnly} />
    </div>
  ),
};

export const NumberOnly: Story = {
  args: {},
  render: () => (
    <div className="w-72">
      <CFInput placeholder="숫자만 입력하세요" inputType="text" validator={numberOnly} />
    </div>
  ),
};

export const KoreanEnglishOnly: Story = {
  args: {},
  render: () => (
    <div className="w-72">
      <CFInput placeholder="한글, 영문만 입력하세요" validator={koreanEnglishOnly} />
    </div>
  ),
};

export const CombinedValidators: Story = {
  args: {},
  name: 'combine — 필수 + 이메일',
  render: () => (
    <div className="w-72">
      <CFInput
        inputType="email"
        placeholder="이메일을 입력하세요"
        validator={combine(required, email)}
      />
    </div>
  ),
};

export const KoreanWithMinLength: Story = {
  args: {},
  name: 'combine — 한글 + 최소 2자',
  render: () => (
    <div className="w-72">
      <CFInput
        placeholder="한글 이름 (2자 이상)"
        maxLength={10}
        validator={combine(koreanOnly, minLength(2))}
      />
    </div>
  ),
};
