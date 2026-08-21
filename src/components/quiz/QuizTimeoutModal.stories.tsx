import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { QuizTimeoutModal } from '@/components/quiz/QuizTimeoutModal';

const meta = {
  title: 'Organisms/QuizTimeoutModal',
  component: QuizTimeoutModal,
  parameters: { layout: 'fullscreen' },
  args: { onRetry: fn(), onLeave: fn() },
} satisfies Meta<typeof QuizTimeoutModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RetryCallsHandler: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: '다시 도전하기' }));
    await expect(args.onRetry).toHaveBeenCalledTimes(1);
  },
};

export const LeaveCallsHandler: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: '스테이지 나가기' }));
    await expect(args.onLeave).toHaveBeenCalledTimes(1);
  },
};

// 백드롭 클릭으로 닫을 수 있다면 키보드로도 닫을 수 있어야 한다
export const EscapeClosesModal: Story = {
  play: async ({ args }) => {
    await userEvent.keyboard('{Escape}');
    await expect(args.onLeave).toHaveBeenCalled();
  },
};

// 열렸을 때 포커스가 다이얼로그 안으로 들어와야 한다
export const FocusMovesIntoDialog: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dialog = canvas.getByRole('dialog');

    await expect(dialog).toContainElement(document.activeElement as HTMLElement);
  },
};
