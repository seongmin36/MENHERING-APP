import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { WrongNoteFilterBar } from '@/components/wrong-note/list/WrongNoteFilterBar';

const meta = {
  title: 'Organisms/WrongNoteFilterBar',
  component: WrongNoteFilterBar,
  parameters: { layout: 'padded' },
  args: {
    onChange: fn(),
    activeFilter: 'all',
    stats: { total: 24, unreviewed: 9, reviewed: 15 },
    labels: ['JavaScript', 'React', 'CSS'],
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WrongNoteFilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllSelected: Story = {};

export const UnreviewedSelected: Story = { args: { activeFilter: '미복습' } };

export const ReviewedSelected: Story = { args: { activeFilter: '복습완료' } };

export const SubjectSelected: Story = { args: { activeFilter: 'React' } };

// 오답이 아직 없어 동적 라벨이 비어 있는 상태 (고정 3칩만)
export const NoLabels: Story = {
  args: { labels: [], stats: { total: 0, unreviewed: 0, reviewed: 0 } },
};

// 라벨 12종 전체 — 가로 스크롤로 넘어가는지
export const ManyLabelsOverflow: Story = {
  args: {
    labels: [
      'HTML',
      'CSS',
      'JavaScript',
      '비동기',
      'TypeScript',
      'Git',
      '브라우저',
      'React',
      '상태관리',
      'Next.js',
      '폼',
      '테스팅',
    ],
  },
};

export const ClickChangesFilter: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: /미복습/ }));
    await expect(args.onChange).toHaveBeenCalledWith('미복습');
  },
};

// 키보드만으로 필터를 이동/선택할 수 있어야 한다
export const KeyboardNavigable: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: /전체/ })).toHaveFocus();

    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect(args.onChange).toHaveBeenCalledWith('미복습');
  },
};
