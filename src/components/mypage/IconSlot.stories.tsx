import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { IconSlot } from '@/components/mypage/IconSlot';

const meta = {
  title: 'Atoms/IconSlot',
  component: IconSlot,
  parameters: { layout: 'centered' },
  // 빈 슬롯이라 그대로면 보이지 않는다. 크기 확인을 위해 배경을 준다
  args: { className: 'bg-cream-toggle rounded' },
} satisfies Meta<typeof IconSlot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sm: Story = { args: { size: 'sm' } };

export const Md: Story = { args: { size: 'md' } };

export const Lg: Story = { args: { size: 'lg' } };

export const Xl: Story = { args: { size: 'xl' } };
