import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Toast } from '@/components/common/Toast';

const meta = {
  title: 'Molecules/Toast',
  component: Toast,
  parameters: { layout: 'fullscreen' },
  args: {
    isOpen: true,
    message: '저장했어요',
    onClose: fn(),
    // 스토리에서는 자동 닫힘을 꺼야 스냅샷·검사 중 사라지지 않는다
    duration: 0,
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {};

export const Error: Story = {
  args: { variant: 'error', message: '네트워크 연결을 확인해 주세요' },
};

export const Dismissible: Story = { args: { dismissible: true } };

export const LongMessage: Story = {
  args: { message: '아주 긴 안내 문구가 들어갔을 때 토스트가 화면 밖으로 나가지 않아야 합니다' },
};

export const Closed: Story = { args: { isOpen: false } };

// 성공은 role="status"(정중한 안내), 에러는 role="alert"(즉시 안내)
export const SuccessUsesStatusRole: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('status')).toHaveTextContent('저장했어요');
  },
};

export const ErrorUsesAlertRole: Story = {
  args: { variant: 'error', message: '네트워크 연결을 확인해 주세요' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('alert')).toBeInTheDocument();
  },
};

export const DismissCallsOnClose: Story = {
  args: { dismissible: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: '닫기' }));
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
};
