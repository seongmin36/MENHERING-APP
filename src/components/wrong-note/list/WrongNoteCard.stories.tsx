import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { WrongNoteCard } from '@/components/wrong-note/list/WrongNoteCard';
import type { WrongNoteItem } from '@/types/wrong-note';

const baseItem: WrongNoteItem = {
  id: '11111111-1111-4111-8111-111111111111',
  level: '초급',
  stage: 3,
  label: 'JavaScript',
  question: 'let과 const의 차이로 옳은 것은?',
  options: [
    { number: 1, text: 'let은 재할당이 가능하다', state: 'correct' },
    { number: 2, text: 'const는 재할당이 가능하다', state: 'my_wrong' },
    { number: 3, text: '둘 다 호이스팅되지 않는다', state: 'neutral' },
    { number: 4, text: '둘 다 함수 스코프를 가진다', state: 'neutral' },
  ],
  reviewStatus: '미복습',
  createdAt: '2026-08-19T02:10:00+00:00',
  explanation: 'const는 재할당이 불가능합니다.',
};

const meta = {
  title: 'Organisms/WrongNoteCard',
  component: WrongNoteCard,
  parameters: { layout: 'padded', nextjs: { appDirectory: true } },
  args: { item: baseItem },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WrongNoteCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// 미복습 — '다시 풀기' 버튼이 노출된다
export const Unreviewed: Story = {};

// 복습완료 — 버튼이 사라지고 배지가 바뀐다
export const Reviewed: Story = {
  args: { item: { ...baseItem, reviewStatus: '복습완료' } },
};

export const UnknownSubject: Story = {
  args: { item: { ...baseItem, label: 'Svelte' } },
};

export const LongQuestion: Story = {
  args: {
    item: {
      ...baseItem,
      question:
        '다음 중 이벤트 루프의 동작에 대한 설명으로 옳지 않은 것을 고르시오. 마이크로태스크 큐와 매크로태스크 큐의 처리 순서를 고려해야 합니다.',
    },
  },
};

export const LongOptions: Story = {
  args: {
    item: {
      ...baseItem,
      options: baseItem.options.map((option) => ({
        ...option,
        text: `${option.text} — 보기가 길어졌을 때 줄바꿈이 정상 동작하는지 확인합니다`,
      })),
    },
  },
};

// 보기가 2개뿐인 OX형 문항
export const TwoOptions: Story = {
  args: { item: { ...baseItem, options: baseItem.options.slice(0, 2) } },
};

// 방금 기록된 오답 — 상대시간이 '방금'으로 표기되는지
export const JustCreated: Story = {
  args: { item: { ...baseItem, createdAt: new Date().toISOString() } },
};
