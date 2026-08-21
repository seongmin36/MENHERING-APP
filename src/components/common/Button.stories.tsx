import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Button } from '@/components/common/Button';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  parameters: { layout: 'centered' },
  args: { children: '다음', onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Outline: Story = { args: { variant: 'outline' } };
export const Ghost: Story = { args: { variant: 'ghost' } };

export const SizeSm: Story = { args: { size: 'sm', children: '수락' } };
export const SizeMd: Story = { args: { size: 'md', children: '취소' } };
export const SizeLg: Story = { args: { size: 'lg', children: '저장하기' } };

export const Disabled: Story = { args: { disabled: true } };
export const FullWidth: Story = { args: { isFullWidth: true }, parameters: { layout: 'padded' } };

// isLoading이면 children이 Spinner로 교체된다 — 버튼의 접근 가능한 이름이 바뀐다
export const Loading: Story = { args: { isLoading: true, children: '저장하기' } };

export const LoadingSecondary: Story = {
  args: { isLoading: true, variant: 'secondary', children: '직접 다시 고르기' },
};

// 로딩 중에는 클릭이 막혀야 한다 (중복 제출 방지)
export const LoadingBlocksClick: Story = {
  args: { isLoading: true, children: '저장하기' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    await expect(button).toBeDisabled();
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// 로딩 중에도 버튼이 무엇을 하는 버튼인지 알 수 있어야 한다
export const LoadingKeepsAccessibleName: Story = {
  args: { isLoading: true, children: '저장하기' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('button', { name: /저장하기/ })).toBeInTheDocument();
  },
};

export const KeyboardActivates: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalled();
  },
};
