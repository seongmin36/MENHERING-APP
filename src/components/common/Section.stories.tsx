import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Section } from '@/components/common/Section';

const meta = {
  title: 'Atoms/Section',
  component: Section,
  parameters: { layout: 'padded' },
  args: { children: '카드 내용' },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ShadowSm: Story = { args: { shadow: 'sm' } };

export const ShadowCustom: Story = { args: { shadow: 'custom' } };

export const ShadowMd: Story = { args: { shadow: 'md' } };

export const Bordered: Story = { args: { isBorder: true } };

export const BorderedWithShadow: Story = { args: { isBorder: true, shadow: 'md' } };

// 실사용에서 p-0으로 패딩을 죽이고 내부에서 다시 잡는 조합이 잦다 (MenuRow, StatCard)
export const PaddingOverridden: Story = {
  args: { shadow: 'sm', className: 'p-0', children: <div className="p-4">직접 패딩</div> },
};

export const LongContent: Story = {
  args: {
    shadow: 'sm',
    children: '긴 내용이 들어갔을 때 줄바꿈과 최대 너비가 유지되는지 확인한다. '.repeat(6),
  },
};
