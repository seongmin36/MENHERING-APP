import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { WrongNoteStatsRow } from '@/components/wrong-note/list/WrongNoteStatsRow';

const meta = {
  title: 'Molecules/WrongNoteStatsRow',
  component: WrongNoteStatsRow,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WrongNoteStatsRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { stats: { total: 24, unreviewed: 9, reviewed: 15 } },
};

// 오답이 하나도 없는 신규 유저
export const Empty: Story = {
  args: { stats: { total: 0, unreviewed: 0, reviewed: 0 } },
};

export const AllReviewed: Story = {
  args: { stats: { total: 24, unreviewed: 0, reviewed: 24 } },
};

export const NoneReviewed: Story = {
  args: { stats: { total: 24, unreviewed: 24, reviewed: 0 } },
};

// 자릿수가 커졌을 때 3칸 그리드가 유지되는지
export const LargeNumbers: Story = {
  args: { stats: { total: 12345, unreviewed: 6789, reviewed: 5556 } },
};
