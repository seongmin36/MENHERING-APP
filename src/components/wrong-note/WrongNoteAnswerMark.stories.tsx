import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { WrongNoteAnswerMark } from '@/components/wrong-note/WrongNoteAnswerMark';

const meta = {
  title: 'Atoms/WrongNoteAnswerMark',
  component: WrongNoteAnswerMark,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof WrongNoteAnswerMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Correct: Story = { name: '정답', args: { state: 'correct' } };

export const MyWrong: Story = { name: '내 답(오답)', args: { state: 'my_wrong' } };

// neutral은 null을 반환한다 — 렌더 결과가 비어야 정상
export const Neutral: Story = { name: 'neutral(렌더 안 함)', args: { state: 'neutral' } };
