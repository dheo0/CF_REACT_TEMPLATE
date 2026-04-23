'use client';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { CFRadio } from '@/components/ui/CFRadio';

const meta = {
  title: 'UI/CFRadio',
  component: CFRadio,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CFRadio>;

export default meta;
type Story = StoryObj<typeof meta>;

function RadioDemo({ label, initialChecked = false, disabled = false }: { label?: string; initialChecked?: boolean; disabled?: boolean }) {
  const [checked, setChecked] = useState(initialChecked);
  return (
    <CFRadio
      label={label}
      checked={checked}
      onChange={setChecked}
      disabled={disabled}
    />
  );
}

export const Off: Story = {
  args: { checked: false, onChange: () => {} },
  render: () => <RadioDemo label="알림 설정" initialChecked={false} />,
};

export const On: Story = {
  args: { checked: true, onChange: () => {} },
  render: () => <RadioDemo label="알림 설정" initialChecked={true} />,
};

export const WithoutLabel: Story = {
  args: { checked: false, onChange: () => {} },
  render: () => <RadioDemo initialChecked={false} />,
};

export const Disabled: Story = {
  args: { checked: false, onChange: () => {} },
  render: () => <RadioDemo label="수정 불가 항목" initialChecked={false} disabled />,
};

export const DisabledOn: Story = {
  args: { checked: true, onChange: () => {} },
  render: () => <RadioDemo label="수정 불가 항목 (활성)" initialChecked={true} disabled />,
};

export const SettingsList: Story = {
  args: { checked: false, onChange: () => {} },
  render: () => {
    const [settings, setSettings] = useState({
      pushNotification: true,
      emailNotification: false,
      smsNotification: false,
      darkMode: true,
    });

    const toggle = (key: keyof typeof settings) =>
      setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

    return (
      <div className="w-72 divide-y divide-gray-100 border border-gray-200 rounded-lg overflow-hidden">
        {[
          { key: 'pushNotification', label: '푸시 알림' },
          { key: 'emailNotification', label: '이메일 알림' },
          { key: 'smsNotification', label: 'SMS 알림' },
          { key: 'darkMode', label: '다크 모드' },
        ].map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between px-4 py-3 bg-white">
            <span className="text-sm text-gray-700">{label}</span>
            <CFRadio
              checked={settings[key as keyof typeof settings]}
              onChange={() => toggle(key as keyof typeof settings)}
            />
          </div>
        ))}
      </div>
    );
  },
};
