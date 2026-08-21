import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { MenuRow } from '@/components/mypage/MenuRow';

const meta = {
  title: 'Molecules/MenuRow',
  component: MenuRow,
  parameters: { layout: 'padded' },
  args: { onClick: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MenuRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Note: Story = {
  args: { icon: 'note', title: '오답노트', description: '틀린 문제를 다시 풀어봐요' },
};

export const Setting: Story = {
  args: { icon: 'setting', title: '설정' },
};

export const Logout: Story = {
  args: { icon: 'logout', title: '로그아웃' },
};

// onClick이 없으면 button이 아니라 div로 렌더된다 (비대화형 행)
export const NonInteractive: Story = {
  args: { icon: 'note', title: '읽기 전용 행', description: '클릭 불가', onClick: undefined },
};

export const WithTrailing: Story = {
  args: {
    icon: 'note',
    title: '오답노트',
    description: '틀린 문제를 다시 풀어봐요',
    trailing: (
      <span className="bg-coral-accent rounded-full px-2 py-0.5 text-[10px] font-bold text-white">
        12
      </span>
    ),
  },
};

export const LongTitleAndDescription: Story = {
  args: {
    icon: 'setting',
    title: '아주 긴 메뉴 제목이 들어갔을 때 줄바꿈 처리',
    description: '설명도 길어졌을 때 min-w-0 flex-1이 제대로 동작하는지 확인하는 케이스입니다',
  },
};

export const ClickCallsHandler: Story = {
  args: { icon: 'note', title: '오답노트', description: '틀린 문제를 다시 풀어봐요' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: /오답노트/ }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
