import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { WrongNoteSubjectTags } from '@/components/wrong-note/WrongNoteSubjectTags';

const meta = {
  title: 'Atoms/WrongNoteSubjectTags',
  component: WrongNoteSubjectTags,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof WrongNoteSubjectTags>;

export default meta;
type Story = StoryObj<typeof meta>;

export const JavaScript: Story = { args: { label: 'JavaScript' } };

export const React_: Story = { args: { label: 'React' } };

export const Korean: Story = { name: '한글 라벨(비동기)', args: { label: '비동기' } };

export const NextJs: Story = { name: 'Next.js', args: { label: 'Next.js' } };

// SUBJECT_STYLE에 없는 라벨 → DEFAULT_SUBJECT_STYLE로 폴백되는지
export const UnknownLabelFallback: Story = { args: { label: 'Svelte' } };

// label은 스키마상 max(50). 칩이 깨지지 않는지 확인
export const MaxLengthLabel: Story = { args: { label: '가'.repeat(50) } };

export const EmptyLabel: Story = { args: { label: '' } };
