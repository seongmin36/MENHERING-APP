import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, within } from 'storybook/test';

import { FriendSearchInput } from '@/components/mypage/friends/FriendSearchInput';

const meta = {
  title: 'Molecules/FriendSearchInput',
  component: FriendSearchInput,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FriendSearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: { value: '', onChange: () => {} },
};

export const WithNickname: Story = {
  args: { value: '멘헤라', onChange: () => {} },
};

export const WithFriendCode: Story = {
  args: { value: 'A1B2C3D4', onChange: () => {} },
};

// 긴 입력이 컨테이너를 밀어내지 않는지 (min-w-0 flex-1 검증)
export const Overflow: Story = {
  args: { value: '아주아주아주긴닉네임을입력했을때레이아웃이깨지지않아야한다', onChange: () => {} },
};

// 입력할 때마다 onChange가 상위로 전달되는지 (검색 디바운스의 입력단)
export const TypingCallsOnChange: Story = {
  args: { value: '', onChange: () => {} },
  render: function Render() {
    const [value, setValue] = useState('');

    return <FriendSearchInput value={value} onChange={setValue} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox');

    await userEvent.type(input, '판다');
    await expect(input).toHaveValue('판다');
  },
};
