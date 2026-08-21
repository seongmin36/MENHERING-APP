'use client';

import { useEffect, useRef } from 'react';

import { Clock, X } from 'lucide-react';

import { QuizAvatarRing } from '@/components/common/AvatarRing';
import { Button } from '@/components/common/Button';

interface QuizTimeoutModalProps {
  onRetry: () => void;
  onLeave: () => void;
}

export function QuizTimeoutModal({ onRetry, onLeave }: QuizTimeoutModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  // onLeave가 매 렌더 새 함수로 와도 Esc 리스너를 재등록하지 않도록 ref로 최신 참조만 유지.
  const onLeaveRef = useRef(onLeave);
  useEffect(() => {
    onLeaveRef.current = onLeave;
  }, [onLeave]);

  // 열릴 때 포커스를 다이얼로그로 옮기고, 백드롭 클릭과 동일하게 Esc로도 닫을 수 있게 한다.
  // (백드롭 클릭만 지원하면 키보드 사용자는 모달에서 빠져나올 수단이 없다)
  useEffect(() => {
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onLeaveRef.current();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
      {/* 백드롭: 클릭 시 나가기. div의 onClick 대신 button으로 두어 키보드로도 도달 가능하게 한다. */}
      <button
        type="button"
        aria-label="닫기"
        onClick={onLeave}
        className="absolute inset-0 bg-black/40"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quiz-timeout-title"
        tabIndex={-1}
        className="relative flex w-full max-w-[350px] flex-col items-center gap-4 rounded-3xl bg-white p-6 text-center outline-none"
      >
        <button
          type="button"
          onClick={onLeave}
          aria-label="닫기"
          className="text-brown-soft absolute top-4 right-4"
        >
          <X size={20} aria-hidden />
        </button>

        <QuizAvatarRing
          size={112}
          happinessPercent={20}
          badge={
            <span className="bg-coral flex size-8 items-center justify-center rounded-full">
              <Clock size={16} className="text-white" aria-hidden />
            </span>
          }
        />

        <div>
          <p
            id="quiz-timeout-title"
            className="text-ink flex items-center justify-center gap-1.5 text-lg font-bold"
          >
            <Clock size={18} className="text-coral" aria-hidden />
            시간 초과
          </p>
          <p className="text-brown-soft mt-1 text-sm leading-6">
            문제를 다시 풀어볼까요?
            <br />
            진행 상황은 저장되지 않아요
          </p>
        </div>

        <Button variant="primary" size="lg" isFullWidth onClick={onRetry}>
          다시 도전하기
        </Button>

        <button type="button" onClick={onLeave} className="text-brown-soft text-sm font-semibold">
          스테이지 나가기
        </button>
      </div>
    </div>
  );
}
