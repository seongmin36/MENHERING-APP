import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { FriendSearchResultCard } from '@/components/mypage/friends/FriendSearchResultCard';
import type { FriendCandidate } from '@/schemas/friend.schema';

const baseCandidate: FriendCandidate = {
  userId: '22222222-2222-4222-8222-222222222222',
  nickname: '판다러버',
  friendCode: 'A1B2C3D4',
  characterType: 'red_panda',
  colorTheme: 'coral',
  level: 12,
  requestStatus: 'NONE',
};

const meta = {
  title: 'Organisms/FriendSearchResultCard',
  component: FriendSearchResultCard,
  parameters: { layout: 'padded' },
  args: { candidate: baseCandidate, onSendRequest: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FriendSearchResultCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// 서버가 내려준 requestStatus 4종을 그대로 화면 상태로 매핑한다
export const None: Story = { name: 'NONE — 요청 보내기', args: {} };

export const PendingSent: Story = {
  name: 'PENDING_SENT — 요청됨',
  args: { candidate: { ...baseCandidate, requestStatus: 'PENDING_SENT' } },
};

export const PendingReceived: Story = {
  name: 'PENDING_RECEIVED — 요청 받음',
  args: { candidate: { ...baseCandidate, requestStatus: 'PENDING_RECEIVED' } },
};

export const AlreadyFriend: Story = {
  name: 'FRIEND — 친구',
  args: { candidate: { ...baseCandidate, requestStatus: 'FRIEND' } },
};

// 요청 전송 중 — 버튼이 로딩 상태로 잠긴다
export const Sending: Story = { args: { isSending: true } };

export const LongNickname: Story = {
  args: { candidate: { ...baseCandidate, nickname: '아주아주긴닉네임을가진사용자입니다' } },
};

export const HighLevel: Story = {
  args: { candidate: { ...baseCandidate, level: 999 } },
};

export const SendRequestCallsHandler: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: /요청 보내기/ }));
    await expect(args.onSendRequest).toHaveBeenCalledTimes(1);
  },
};
