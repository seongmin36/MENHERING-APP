import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { StatCard } from '@/components/mypage/StatCard';

const meta = {
  title: 'Molecules/StatCard',
  component: StatCard,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div className="w-28">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ContinuousLearning: Story = {
  args: { value: '7일', label: '연속 학습', variant: 'continuous_learning' },
};

export const CompletedLearning: Story = {
  args: { value: '24', label: '완료한 학습', variant: 'completed_learning' },
};

export const TotalLearning: Story = {
  args: { value: '132', label: '총 학습', variant: 'total_learning' },
};

export const TotalExp: Story = {
  args: { value: '4,820', label: '총 경험치', variant: 'total_exp' },
};

export const CorrectRate: Story = {
  args: { value: '87%', label: '정답률', variant: 'correct_rate' },
};

// 값이 0이거나 아직 학습 이력이 없는 신규 유저
export const ZeroValue: Story = {
  args: { value: '0', label: '연속 학습', variant: 'continuous_learning' },
};

// 자릿수가 커졌을 때 카드가 깨지지 않는지
export const LongValue: Story = {
  args: { value: '1,234,567', label: '총 경험치', variant: 'total_exp' },
};
