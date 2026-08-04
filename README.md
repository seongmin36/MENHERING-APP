<p align="center">
  <img src="docs/images/menhering-logo.svg" alt="MENHERING 로고" width="200"/>
</p>

# MENHERING App Frontend

**감정형 마스코트와 함께하는 게임형 학습 PWA | 팀명 '멘헤라'**

> 이 저장소는 팀 프로젝트 **MENHERING**의 개인 포크입니다.
> 팀 원본 저장소는 [`MENHERING/menhering-app`](https://github.com/MENHERING/menhering-app)이며,
> 이 README는 **제가 직접 맡은 작업 위주로** 재구성했습니다. 팀 전체 관점의 문서는 원본 저장소를 참고해 주세요.

<br/>

<div>

## 🌊 MENHERING : 학습하고, 교감하고, 꾸미고, 성장하세요

> **사용자 참여도에 따라 감정이 변하는 마스코트 아바타와 게임형 학습 시스템을 결합한 설치형 모바일 학습 PWA**의 프론트엔드 저장소입니다.

</div>

<br/>

<div>

## 📌 MENHERING은 이런 서비스예요

MENHERING은 **학습 참여도에 따라 마스코트의 감정 상태가 실시간으로 변화하는** 모바일 우선 PWA 학습 앱입니다. "학습을 의무가 아니라, 감정적으로 교감하는 놀이처럼" 만드는 것을 목표로 합니다.

- **소셜 로그인**: Google · Kakao OAuth로 진입 장벽 없이 시작
- **레벨 테스트**: 온보딩에서 실제 문제로 자가 레벨을 배정
- **게임형 학습**: 레벨별 스테이지 맵 · 5문제/문제당 1분 제한 · 정답 시 점프 연출
- **감정형 마스코트**: Live2D 아바타의 기분 수치가 학습·미접속에 따라 오르내림
- **아바타 커스터마이징**: 색상 · 캐릭터 · 닉네임 · 성격 설정
- **오답노트**: 오답 자동 기록 → 다시 풀기 → 복습 보상(XP·기분·스트릭)
- **친구**: 친구 코드/닉네임 검색, 요청 보내기·수락·거절, 랭킹
- **마이페이지**: 프로필, 학습 통계 차트, 설정, 로그아웃

> "학습을 의무가 아니라, 감정적으로 교감하는 놀이처럼 지속할 수 있는 경험"

</div>

<br/>

<div>

## 🚀 로컬 실행

```bash
npm install
cp .env.local.example .env.local   # Supabase 키 채우기
npm run dev
# http://localhost:3000
```

**서버 없이 확인 가능한 기능:**

- 스플래시 · 로그인 화면 UI
- 공통 컴포넌트(Header / Footer / Button / Section)
- Live2D 마스코트 렌더링

**백엔드(Supabase) 필요:**

- 소셜 로그인 및 세션 기반 라우트 보호
- 학습 스테이지 · 문제 풀이 · XP/기분 보상
- 오답노트 (기록 · 목록 · 다시 풀기 · 복습 보상)
- 마이페이지 통계 · 친구 검색/요청

> **PWA 서비스워커는 프로덕션 빌드에서만 등록됩니다.** (`npm run build && npm start`)
> dev 모드에서 켜두면 turbopack 온디맨드 컴파일과 경합해 500이 발생합니다 — 자세한 내용은 아래 [PWA 섹션](#pwa-도입--next-pwa에서-serwistturbopack으로)에 정리했습니다.

</div>

<br/>

<div>

## 📚 세부 문서

이 README는 **작업 서사와 설계 판단** 중심입니다. 엔드포인트 단위 스펙과 세부 규칙은 아래 문서로 분리해 두었습니다.

| 문서                                            | 내용                                                              |
| ----------------------------------------------- | ----------------------------------------------------------------- |
| [작업 로그](./docs/work-log-seongmin36.md)      | 커밋 19건 단위의 상세 기록 · 도메인별 산출물 인벤토리 · 기여 통계 |
| [마이페이지 API 명세](./docs/api/mypage.md)     | 엔드포인트 · 요청/응답 스키마 · 에러 코드                         |
| [오답노트 API 명세](./docs/api/wrong-note.md)   | 목록/상세/기록/복습 완료 엔드포인트 스펙                          |
| [세부 규칙 README](./docs/convention/README.md) | 협업 방식 · 코드 스타일 세부 규칙                                 |
| [팀 컨벤션 (`.agents/`)](./.agents)             | Git · 코드 스타일 · 구조 · Supabase · API 컨벤션                  |
| [Live2D 가이드](./docs/live2d)                  | 마스코트 모델 스펙 · 프론트 렌더링 연동 가이드                    |

</div>

<br/>

---

<div>

## 🙋‍♂️ 조성민 [@seongmin36](https://github.com/seongmin36)

프로젝트 초기 세팅과 **서버/API 인프라 전체**를 구축하고, 그 위에서 **마이페이지 · 오답노트 · 친구 추가** 세 도메인을 퍼블리싱부터 실데이터 연동까지 담당했습니다. 마지막으로 PWA 전환까지 맡았습니다.

이번 프로젝트의 개인적인 목표는 **"뒤에 들어올 사람이 같은 고민을 반복하지 않는 레이어를 만드는 것"** 이었습니다. 응답 포맷·fetch 래퍼·쿼리 키·검증 스키마를 팀에서 가장 먼저 고정해, 이후 네 명의 API 작업이 전부 같은 형태로 쌓이게 했습니다. 그 과정에서 마주친 문제와 판단을 각 섹션에 정리했습니다.

**기여 요약** — 커밋 19건(팀 전체 70건 중 27%) · 신규 파일 112개 · `+7,194 / −705` (lock 파일 제외)
자세한 커밋 단위 기록은 [작업 로그 문서](./docs/work-log-seongmin36.md)에 별도로 정리했습니다.

---

### 프로젝트 기반 설정 & CI 파이프라인

> `Husky` `lint-staged` `commitlint` `GitHub Actions` `ESLint import/order`

[`#3`](https://github.com/MENHERING/menhering-app/pull/3) · [`#5`](https://github.com/MENHERING/menhering-app/pull/5) · [`#11`](https://github.com/MENHERING/menhering-app/pull/11)

공용 `Section` 컴포넌트의 `shadow`(sm/md/custom) · `isBorder` 조합 5종 — 개발 전용 테스트 페이지(`app/test`)에서 케이스별로 검증했습니다. ([#11](https://github.com/MENHERING/menhering-app/pull/11))

<img src="https://github.com/user-attachments/assets/5ddfbbd2-cfe0-4f73-9626-371cf2d1a94c" width="420" alt="Section Case 1"/>
<img src="https://github.com/user-attachments/assets/9d6ed1a0-e2b0-48c2-9145-8f86df74e64d" width="420" alt="Section Case 2"/>
<img src="https://github.com/user-attachments/assets/8cdaa3c8-d784-43fc-89bb-d5be5ed1f0bd" width="420" alt="Section Case 3"/>
<img src="https://github.com/user-attachments/assets/ea35c065-fd1b-49ba-bf32-bf0d2d21b517" width="420" alt="Section Case 4"/>
<img src="https://github.com/user-attachments/assets/09bf585f-ce82-492f-b92a-6087866c2d48" width="420" alt="Section Case 5"/>

팀 개발의 기초 공사에 해당하는 파트입니다. 4명이 각자 브랜치로 작업하는 구조에서 **"컨벤션 문서는 있는데 아무도 안 지키는 상태"** 를 만들지 않는 것이 목표였습니다. 문서와 툴링을 같이 세팅해 규칙을 사람이 아니라 도구가 강제하도록 만들었습니다.

**커밋 컨벤션을 도구로 강제하기**

팀 컨벤션은 `유형: 상세설명 (#이슈번호)` 형식인데, `@commitlint/config-conventional` 기본값은 이 팀의 유형 목록(`hotfix`, `init` 등)을 모르고 헤더 길이도 100자로 제한합니다. 이슈 번호까지 붙는 형식에서는 한글 설명이 조금만 길어져도 걸립니다.

```js
// commitlint.config.mjs — 문서의 규칙과 도구의 규칙을 정확히 일치시킴
const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // 팀 컨벤션 문서의 커밋 유형 8종을 그대로 옮김
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'hotfix', 'style', 'refactor', 'chore', 'docs', 'init'],
    ],
    'subject-empty': [2, 'never'],
    'type-empty': [2, 'never'],
    // 헤더 최대 길이 완화 (이슈번호 포함 형식이라 기본 100자로는 부족)
    'header-max-length': [2, 'always', 120],
  },
};
```

**pre-commit에 typecheck를 넣은 이유**

`lint-staged`는 스테이징된 파일만 검사하므로, A 파일을 고쳐서 B 파일의 타입이 깨진 경우를 잡지 못합니다. 커밋 시점에 `tsc --noEmit`을 전체 실행해 타입 오류가 develop에 올라가는 것을 막았습니다.

```bash
# .husky/pre-commit
npx lint-staged      # 스테이징 파일: eslint --fix + prettier --write
npm run typecheck    # 전체 프로젝트: 타입 깨짐이 커밋에 섞이지 않도록
```

**CI 워크플로우 2종**

| 워크플로우     | 트리거                         | 검사                                          |
| -------------- | ------------------------------ | --------------------------------------------- |
| `ci.yml`       | push/PR (`develop`, `main`)    | ESLint → `tsc --noEmit` → `prettier --check`  |
| `security.yml` | push/PR + **매주 월요일 cron** | `npm audit --audit-level critical --omit=dev` |

두 가지 결정을 의도적으로 내렸습니다.

- **`persist-credentials: false`** — `actions/checkout`은 기본적으로 워크플로우 실행 내내 Git 자격 증명을 남겨둡니다. 우리 CI는 push를 하지 않으므로 남길 이유가 없어 껐습니다.
- **`--audit-level critical`** — moderate까지 잡으면 transitive 의존성 경고로 CI가 상시 red가 되고, 그러면 팀원들이 CI 결과를 아예 안 보게 됩니다. **"빨간불이 뜨면 진짜 문제"** 인 상태를 유지하는 쪽을 택했습니다.

> **교훈** — 컨벤션은 문서로 합의하는 게 아니라 도구로 강제해야 지켜진다. 그리고 경고를 남발하는 CI는 없는 CI와 같다.

---

### 서버/API 인프라 구축 — 공용 응답 포맷과 api-client

> `TanStack Query` `Zod` `Next.js Route Handler`

[`#49`](https://github.com/MENHERING/menhering-app/pull/49) · [`#60`](https://github.com/MENHERING/menhering-app/pull/60)

<!-- 📸 PR #49 리뷰 코멘트에 있던 헬스체크 검증 캡처입니다. 원래 이 섹션엔 이미지 자리가 없었는데,
     레이어가 실제로 도는 걸 보여주는 유일한 증거라 추가했습니다. 불필요하면 이 블록만 지우세요. -->

<a href="https://github.com/MENHERING/menhering-app/pull/49"><img src="https://github.com/user-attachments/assets/8c00f15e-9da5-4314-adc3-4738bdd5ad40" width="520px;" alt="/api/health 응답 검증"/></a>

> (#49) 공용 응답 포맷을 처음 태운 `/api/health` 실제 응답

팀에서 아직 아무도 API를 붙이지 않은 시점에, **이후 모든 팀원의 API 작업이 올라탈 레이어**를 먼저 설계했습니다. 4명이 각자 다른 방식으로 fetch를 짜기 시작하면 나중에 통일 비용이 훨씬 커지기 때문입니다.

**설계 — 응답 포맷을 한 가지로 고정**

성공이든 실패든 `{ statusCode, message, data }` 한 형태로 통일하고, 성공/실패 구분은 HTTP status로만 합니다. 클라이언트는 항상 같은 모양을 파싱하면 됩니다.

```ts
// lib/api-client.ts — coreFetch 하나 위에 목적이 다른 래퍼 두 개
async function coreFetch<T>(url, schema, { redirectOn401 = true, ...init }) {
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init.headers },
  });

  if (res.status === 401 && redirectOn401 && typeof window !== 'undefined') {
    window.location.href = '/login';
    return new Promise(() => {}); // 리다이렉트 중 후속 렌더를 막기 위해 영원히 pending
  }

  if (!res.ok) {
    const { statusCode, message, data } = ErrorResponseSchema.parse(await res.json());
    throw new ApiError(statusCode, message, data);
  }

  // 래핑을 여기서 벗겨 반환 → 훅/컴포넌트는 도메인 타입만 받는다
  const { data } = ApiResponseSchema(schema).parse(await res.json());
  return data;
}

export function publicFetch<T>(url, schema, init?) {
  return coreFetch(url, schema, { ...init, redirectOn401: false });
}
export function privateFetch<T>(url, schema, init?) {
  return coreFetch(url, schema, { cache: 'no-store', redirectOn401: true, ...init });
}
```

**boolean 플래그를 호출부에 넘기지 않은 이유** — `coreFetch(url, schema, { isPrivate: true })` 형태로 두면 호출부마다 플래그를 정확히 넘겨야 하고, 하나만 틀려도 인증이 필요한 API가 조용히 401을 무시하게 됩니다. 옵션을 미리 채운 얇은 래퍼 두 개로 나눠 **"이름을 고르는 것만으로 정책이 결정되도록"** 했습니다.

**삽질 — 4xx 재시도 가드가 조용히 죽어 있었다**

TanStack Query의 기본 재시도는 4xx에도 동작합니다. 400(잘못된 요청)이나 404(없는 리소스)는 같은 요청을 다시 보내도 결과가 같으므로 즉시 포기해야 하는데, 가드를 넣었는데도 여전히 재시도가 돌고 있었습니다.

원인은 에러 객체를 **덕타이핑**으로 판별한 것이었습니다.

```ts
// Before — 타입 술어(type predicate)로 덕타이핑
function isApiError(error: unknown): error is { name: 'ApiError'; status: number } {
  return (
    // ...
    error.name === 'ApiError' &&
    'status' in error && // ← ApiError의 실제 필드는 statusCode다
    typeof error.status === 'number' //   즉 이 검사는 항상 false
  );
}

if (isApiError(error)) {
  if (error.status >= 400 && error.status < 500) return false; // 도달하지 않는 코드
}

// After — instanceof로 판별하면 필드명이 실제 클래스와 대조된다
export function queryRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof ApiError && error.statusCode >= 400 && error.statusCode < 500) return false;
  return failureCount < 1;
}
```

`error is { name: 'ApiError'; status: number }`라고 **내가 직접 선언한 타입**이라, TypeScript는 `status`가 실제 `ApiError`에 없다는 사실을 알 방법이 없습니다. `'status' in error`가 항상 `false`가 되어 `isApiError`는 어떤 에러에도 `true`를 반환하지 않고, 그 안의 조건문은 **한 번도 실행되지 않는 죽은 코드**가 됩니다. 컴파일 에러도, 런타임 에러도, 경고도 없습니다.

이 경험이 팀 컨벤션의 **"타입 단언(`as`)은 최소화"** 규칙을 문서에 넣은 계기가 됐습니다.

> **교훈** — `as`는 "컴파일러야 믿어줘"라는 뜻이고, 그 믿음이 틀렸을 때 알려줄 사람은 아무도 없다. 클래스로 표현할 수 있는 것은 `instanceof`로 판별해야 오타가 타입 검사에 걸린다.

**Route Handler 패턴 고정**

`toSuccessResult` / `toErrorResult`가 둘 다 `{ body, status }`를 반환하도록 만들어, 모든 Route Handler가 같은 모양이 되게 했습니다.

```ts
export async function GET() {
  try {
    if (!user) throw new ApiError(401, '로그인이 필요합니다.');

    const { body, status } = toSuccessResult(MyPageSummarySchema, summary);
    return NextResponse.json(body, { status });
  } catch (error) {
    const { body, status } = toErrorResult(error); // ApiError가 아니면 500으로 정규화
    return NextResponse.json(body, { status });
  }
}
```

이 패턴과 헬스체크 예시(`/api/health` + `health.schema.ts` + `use-health-check.ts`)를 `.agents/api-convention/SKILLS.md`에 **"새 엔드포인트 추가 체크리스트"** 로 문서화해, 이후 팀원들이 같은 형태로 API를 추가할 수 있게 했습니다.

> 실제 엔드포인트별 요청/응답 스펙은 [마이페이지 API 명세](./docs/api/mypage.md) · [오답노트 API 명세](./docs/api/wrong-note.md)에 분리해 두었습니다.

---

### 마이페이지 — 퍼블리싱부터 실데이터 연동까지

> `TanStack Query` `Zod` `Motion` `KST 날짜 유틸`

[`#34`](https://github.com/MENHERING/menhering-app/pull/34) · [`#45`](https://github.com/MENHERING/menhering-app/pull/45) · [`#83`](https://github.com/MENHERING/menhering-app/pull/83) · [`#107`](https://github.com/MENHERING/menhering-app/pull/107)

| <img src="https://github.com/user-attachments/assets/f0f8f0db-5b46-4362-a508-b04454bfded2" width="260" alt="마이페이지 메인"/> | <img src="https://github.com/user-attachments/assets/68bda0a4-b316-422e-b5f4-302f2ae93af7" width="260" alt="학습 통계·친구 섹션"/> | <img src="https://github.com/user-attachments/assets/e7e9d81a-866d-44d6-a944-92290f327a86" width="260" alt="설정 화면"/> |
| :----------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------: |
|                          마이페이지 메인 ([#34](https://github.com/MENHERING/menhering-app/pull/34))                           |                         학습 통계 · 친구 섹션 ([#34](https://github.com/MENHERING/menhering-app/pull/34))                          |                          설정 화면 ([#45](https://github.com/MENHERING/menhering-app/pull/45))                           |

**로그아웃 바텀시트** — 드래그로 닫기 제스처 ([#45](https://github.com/MENHERING/menhering-app/pull/45))

https://github.com/user-attachments/assets/bc1c6387-2c54-4992-b9d4-58ea1381c57a

프로필 · 학습 통계 차트 · 설정 · 친구 진입 · 로그아웃까지 마이페이지 전체를 설계·구현했습니다. mock 기반 퍼블리싱(#34, #45) → 실 API 연동(#83) → QA 리팩토링(#107) 순으로 3단계에 걸쳐 완성했습니다.

**Route Handler — 부분 실패를 전체 실패로 만들지 않기**

마이페이지는 `user_progress` · `users` · `sessions` · `avatar_status` 네 곳의 데이터를 한 화면에 모읍니다. 이걸 순차 조회하면 느리고, 하나가 실패하면 화면 전체가 죽습니다.

`Promise.all`로 병렬 조회하고, 각 결과를 **개별적으로** `safeParse`한 뒤 실패한 것만 기본값으로 폴백시켰습니다.

```ts
const [progressResult, userResult, sessionsResult, moodResult] = await Promise.all([
  supabase.from('user_progress').select('stage, xp, streak, level').eq('user_id', user.id).maybeSingle(),
  supabase.from('users').select('nickname').eq('id', user.id).maybeSingle(),
  supabase.from('sessions').select('correct_count, total_count, created_at').eq('user_id', user.id),
  supabase.rpc('get_avatar_status').maybeSingle(),
]);

// 각각 독립적으로 검증 → 하나가 깨져도 나머지는 살린다
const progress = MyPageProgressRowSchema.safeParse(progressResult.data);
const userRow  = UserRowSchema.safeParse(userResult.data);

// 닉네임 조회만 실패하면 '멘헤링이'로 폴백하고 통계는 정상 노출
name: userRow.success ? userRow.data.nickname : DEFAULT_NAME,
```

`moodValue`도 DB 값을 그대로 믿지 않고 `Number.isFinite` 가드 + `0~100` 클램프를 거칩니다. 서버가 내려주는 값이라도 화면을 깨뜨릴 수 있는 값은 경계에서 막는다는 원칙입니다.

**KST 유틸 — 서버 타임존에 의존하지 않기**

"오늘"과 "이번 주 월요일"의 기준이 서버 타임존에 따라 달라지면 스트릭과 차트가 어긋납니다. `Date`의 로컬 타임존 메서드를 쓰지 않고, UTC 밀리초에 KST 오프셋을 직접 더해 계산했습니다.

```ts
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

// KST 기준 해당 날 0시(UTC Date). 서버가 어느 타임존이든 같은 결과.
export function getKstDayStart(reference: Date = new Date()): Date {
  const inKst = reference.getTime() + KST_OFFSET_MS;
  const kstMidnight = Math.floor(inKst / MS_PER_DAY) * MS_PER_DAY;
  return new Date(kstMidnight - KST_OFFSET_MS);
}
```

---

### 오답노트 — 목록 · 다시 풀기 · 복습 보상

> `useInfiniteQuery` `Zustand` `커서 페이지네이션` `Zod`

[`#40`](https://github.com/MENHERING/menhering-app/pull/40) · [`#73`](https://github.com/MENHERING/menhering-app/pull/73) · [`#85`](https://github.com/MENHERING/menhering-app/pull/85) · [`#107`](https://github.com/MENHERING/menhering-app/pull/107)

<img src="https://github.com/user-attachments/assets/b5cf991c-b8de-4054-8e37-2f1368350eb9" width="280" alt="오답노트 목록"/>

<sub>오답노트 목록 — 과목·복습 상태 필터, 하단 일괄 풀이 ([#34](https://github.com/MENHERING/menhering-app/pull/34))</sub>

**다시 풀기 → 정답 즉시 공개 → 결과 화면** ([#40](https://github.com/MENHERING/menhering-app/pull/40))

https://github.com/user-attachments/assets/ffc8be57-fc89-46f3-987d-ceb194a12a83

**API 연동 검증** ([#73](https://github.com/MENHERING/menhering-app/pull/73))

| <img src="https://github.com/user-attachments/assets/3c3a05d8-a8a1-4451-b788-dc7fa1df4f79" width="440" alt="오답노트 목록 API 응답"/> | <img src="https://github.com/user-attachments/assets/e18c3a0a-62bb-480f-8195-83a531aa8a0d" width="440" alt="DevTools 네트워크 확인"/> |
| :-----------------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------: |
|                                                             목록 API 응답                                                             |                                                           DevTools 네트워크                                                           |

틀린 문제를 자동으로 기록하고, 배치로 다시 풀어 복습 보상(XP · 기분 · 스트릭)을 받는 전체 플로우를 구현했습니다. 컴포넌트 16개 · Route Handler 2개 · 훅 4개 규모입니다.

**커서 페이지네이션 + N+1 제거**

`offset` 기반 페이지네이션은 목록 중간에 새 오답이 추가되면 페이지 경계가 밀려 같은 항목이 두 번 보입니다. `created_at` 커서 방식으로 구현했고, **다음 페이지 존재 여부는 `limit + 1`개를 조회해 판정**합니다(별도 count 쿼리 불필요).

```ts
let query = supabase
  .from('wrong_answers')
  .select('id, question_id, selected_answer, review_status, created_at')
  .eq('user_id', user.id)
  .order('created_at', { ascending: false })
  .limit(limit + 1); // 1개 더 가져와서 hasNextPage 판정

if (cursor) query = query.lt('created_at', cursor);

const hasNextPage = wrongAnswers.length > limit;
const page = hasNextPage ? wrongAnswers.slice(0, limit) : wrongAnswers;

// N+1 방지: 항목마다 questions를 조회하지 않고 유니크 id로 한 번에 가져와 Map 조인
const questionIds = [...new Set(page.map((row) => row.question_id))];
const { data: questions } = await supabase.from('questions').select('...').in('id', questionIds);
const questionMap = new Map(questions.map((q) => [q.id, q]));
```

**POST에서 "정답을 오답으로 기록"을 막기**

클라이언트가 보낸 `selectedAnswer`를 그대로 믿으면, 버그나 조작으로 정답이 오답노트에 쌓일 수 있습니다. 서버에서 보기 텍스트로 정답 인덱스를 역산해 검증합니다.

```ts
const correctAnswer = optionTexts.findIndex((text) => text === question.answer) + 1;
if (correctAnswer === 0) throw new ApiError(500, '문제의 정답 데이터가 올바르지 않습니다.');
if (selectedAnswer === correctAnswer)
  throw new ApiError(400, '정답을 오답으로 기록할 수 없습니다.');
```

**보상 수치를 임의로 정하지 않기**

복습 보상은 **XP +10 · 기분 +1**로 정했습니다. 숫자를 그냥 고른 게 아니라 기존 학습 보상과 맞췄습니다 — XP는 퀴즈 스테이지 첫 클리어의 문제당 10과 동일하게, 기분은 퀴즈 정답당 +2의 절반으로 뒀습니다. **복습은 새 학습보다 가중치가 낮아야 한다**는 기준을 세우고 거기에 맞춘 값입니다.

**삽질 — 제출했는데 목록이 예전 상태로 보인다**

QA에서 "복습 완료했는데 목록에 여전히 미복습으로 뜬다, 새로고침하면 정상"이라는 피드백을 받았습니다.

`onSuccess`에서 `invalidateQueries`를 **호출만 하고 반환하지 않은 것**이 원인이었습니다. mutation은 `onSuccess` 콜백이 끝나면 즉시 settle 처리되므로, 무효화가 완료되기 전에 화면 전환이 먼저 끝납니다.

```ts
// After — invalidateQueries의 Promise를 반환해 mutation settle에 무효화 완료를 포함시킨다
onSuccess: () => {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.wrongNote.all }),
    // 복습 완료 시 avatar_status.mood_value도 실제로 바뀌므로 같이 무효화
    queryClient.invalidateQueries({ queryKey: queryKeys.avatarStatus.all }),
  ]);
},
```

같은 QA에서 **배치 도중 뒤로가기를 누르면 이미 답한 문제로 되돌아가는** 문제도 나와, 문제→문제 / 결과→목록 전환을 `router.push` 대신 `replace`로 바꿨습니다.

**마이그레이션 미반영을 404로 오인하지 않기**

RPC를 새로 추가했을 때 배포 환경에 마이그레이션이 아직 안 올라갔다면, supabase-js는 "함수가 스키마 캐시에 없음" 오류를 냅니다. 이걸 뭉뚱그려 404로 처리하면 **"오답 기록이 없습니다"** 라는 완전히 엉뚱한 메시지가 뜹니다.

```ts
if (error) {
  // PGRST202/42883 = 함수가 스키마 캐시에 없음(마이그레이션 미반영). 404 아니라 500으로 구분.
  if (error.code === 'PGRST202' || error.code === '42883') {
    throw new ApiError(500, '오답노트 복습 보상 기능이 아직 배포되지 않았습니다.');
  }
  throw new ApiError(404, '존재하지 않는 오답 기록입니다.');
}
```

> **교훈** — 사용자에게 보이는 오류 메시지는 원인과 1:1로 맞아야 한다. "기록이 없습니다"와 "아직 배포되지 않았습니다"를 같은 404로 뭉개면, 디버깅하는 사람이 엉뚱한 곳을 파게 된다.

---

### 친구 추가 — 검색 · 요청 · 수락까지 전 구간 연동

> `Next.js Route Handler` `TanStack Query` `Zod` `낙관적 UI 무효화`

[`#100`](https://github.com/MENHERING/menhering-app/pull/100)

<!-- 📸 PR #100(API 연동)에는 첨부가 하나도 없어, 아래 1장은 퍼블리싱 PR #45 본문 캡처입니다.
     실데이터 연동 후 화면(검색 결과 / 받은 요청 배지) 캡처가 생기면 여기 아래에 추가하면 됩니다. -->

<img src="https://github.com/user-attachments/assets/6b1e064e-21a3-41cc-b33c-e2325b14e50b" width="280" alt="친구 추가 화면"/>

<sub>친구 추가 — 내 친구 코드 복사, 닉네임/코드 검색, 받은 요청 수락·거절 ([#45](https://github.com/MENHERING/menhering-app/pull/45))</sub>

단일 PR 기준 가장 큰 작업입니다. Route Handler 4개 · 훅 5개 · 컴포넌트 5개 · Zod 스키마까지 프론트 전 구간을 연동했습니다.

**관계 상태를 클라이언트에서 계산하지 않는다**

검색 결과 카드의 버튼은 상대와의 관계에 따라 4가지로 갈립니다 — `NONE`(요청 가능) / `PENDING_SENT`(내가 보냄) / `PENDING_RECEIVED`(상대가 보냄) / `FRIEND`.

이걸 클라이언트에서 조합해 판단하면, 다른 요청의 성공·실패 타이밍에 따라 **버튼 상태가 실제 관계와 어긋납니다.** 서버가 `requestStatus`를 확정해 내려주고, 화면은 그 값만 보고 렌더링하도록 했습니다.

```ts
// app/api/friends/search/route.ts — 서버가 확정한 관계 상태를 그대로 내려준다
const items: FriendCandidate[] = rows.map((row) => ({
  userId: row.user_id,
  nickname: row.nickname,
  friendCode: row.friend_code,
  level: row.level,
  requestStatus: row.request_status, // NONE | PENDING_SENT | PENDING_RECEIVED | FRIEND
}));

const { body, status } = toSuccessResult(FriendCandidateListSchema, items);
```

**삽질 — `rpc()` 반환 타입이 신뢰할 수 없는 유니온으로 추론된다**

Supabase의 `Database` 타입을 생성해두지 않은 상태라, `supabase.rpc()`의 반환 타입이 제대로 잡히지 않았습니다. `.returns<T>()`를 붙여도 엉뚱한 유니온 타입이 나왔습니다.

`any`로 덮으면 컨벤션 위반이고 런타임 오류도 못 잡습니다. **RPC가 돌려주는 행의 모양을 인터페이스로 직접 명시**하고, 응답은 Zod 스키마로 한 번 더 검증하도록 했습니다.

```ts
interface FriendCandidateRow {
  user_id: string;
  nickname: string;
  friend_code: string;
  level: number;
  request_status: FriendCandidate['requestStatus'];
}

// Database 타입 생성이 없어 supabase-js가 rpc() 반환 타입을 추론하지 못한다
// (.returns()가 신뢰할 수 없는 유니온 타입을 만든다). 행 타입을 직접 명시한다.
const rows: FriendCandidateRow[] = data;
```

**에러 메시지는 Route가 통제한다**

DB에서 올라오는 원인 메시지를 그대로 사용자에게 노출하면, 내부 구현이 새어 나가고 문구도 통제할 수 없습니다. 에러 **코드**를 사용자 메시지로 매핑하는 표를 Route에 두고, 원인 메시지가 바뀌어도 화면 문구는 그대로 유지되게 했습니다.

```ts
// app/api/friends/requests/route.ts
const SEND_ERROR_MAP: Record<string, { status: number; message: string }> = {
  '22023': { status: 400, message: '자신에게는 친구 요청을 보낼 수 없습니다.' },
  PT409: { status: 409, message: '이미 친구이거나 대기 중인 요청이 있습니다.' },
};
```

미인증은 `28000`을 401로 매핑해, `privateFetch`가 `/login`으로 보내는 공통 흐름에 그대로 태웠습니다.

**수락·거절 후 화면 4곳을 한 번에 맞추기**

요청을 수락하면 받은 요청 목록 · 배지 카운트 · 검색 결과 버튼 · 친구 목록이 전부 바뀌어야 합니다. 개별로 갱신하면 하나씩 빠뜨리게 되어, `queryKeys.friends.all` 하나를 무효화해 **하위 키가 전부 함께 갱신되도록** 쿼리 키를 계층으로 설계했습니다.

```ts
export function useRespondFriendRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ requestId, action }: RespondFriendRequestInput) =>
      privateFetch(`/api/friends/requests/${requestId}`, FriendRequestActionResultSchema, {
        method: 'PATCH',
        body: JSON.stringify({ action }),
      }),
    // friends 하위(검색·받은 요청·배지·내 코드)를 한 번에 무효화
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.friends.all }),
  });
}
```

> **교훈** — 화면이 여러 개 얽힌 기능일수록, 상태를 클라이언트에서 조합하지 않고 **서버가 확정한 값 하나를 받아 그리는 쪽**이 훨씬 안전하다.

> **DB 레이어에 대해** — 이 기능의 RLS 정책과 RPC(SQL)는 AI 도구의 도움을 받아 작성했습니다. 위 내용은 제가 직접 설계·구현한 프론트엔드 및 Route Handler 범위로 한정해 적었습니다.

---

### PWA 도입 — next-pwa에서 serwist/turbopack으로

> `Serwist` `Turbopack` `Service Worker` `Web App Manifest`

[`#93`](https://github.com/MENHERING/menhering-app/pull/93)

<!-- 📸 PR #93에는 첨부가 없어 캡처가 없습니다. 나중에 찍으면 여기에 3장 넣으면 됩니다:
     홈 화면 추가(설치) 프롬프트 / 설치 후 standalone 실행 / 오프라인 폴백 페이지 -->

모바일 우선 학습 앱이라 설치형 경험이 필요했습니다. 이 작업은 **삽질의 연속**이었고, 각각이 하나의 커밋으로 남아 있습니다.

**삽질 — 패키지가 아예 동작하지 않았다**

처음에 `@ducanh2912/next-pwa`를 설치했는데 서비스워커가 생성되지 않았습니다. 원인은 **Next.js 16부터 dev/build 모두 turbopack이 기본**이라는 것이었습니다. `next-pwa` 계열은 webpack 플러그인으로 동작하므로 turbopack에서는 훅이 걸리지 않습니다.

`@serwist/next`도 확인해봤지만 **여전히 webpack 전용**이라 후보에서 제외했고, turbopack을 정식 지원하는 `@serwist/turbopack`으로 교체했습니다.

**삽질 — turbopack에서는 서비스워커를 정적 파일로 못 만든다**

webpack 플러그인이 빌드 시점에 `sw.js`를 뱉어주던 방식을 쓸 수 없으므로, **route handler로 요청마다 동적 서빙**하는 구조를 택했습니다.

```ts
// app/serwist/[path]/route.ts
const revision =
  spawnSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf-8' }).stdout ?? crypto.randomUUID();

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } = createSerwistRoute(
  {
    additionalPrecacheEntries: [{ url: '/~offline', revision }], // 커밋 해시로 배포마다 precache 무효화
    swSrc: 'src/app/sw.ts',
    useNativeEsbuild: true, // 이 옵션 때문에 esbuild를 devDependency로 추가
  },
);
```

**삽질 — 오프라인 폴백에 로그인 페이지가 캐싱됐다**

`/~offline` 페이지를 만들고 폴백으로 지정했는데, 오프라인 상태에서 **로그인 화면이 뜨는** 현상이 발생했습니다.

서비스워커가 `/~offline`을 미리 캐싱할 때 비로그인 상태로 요청하는데, `proxy.ts`의 가드가 이 경로를 `/login`으로 리다이렉트했고 **그 리다이렉트 결과가 오프라인 폴백으로 캐싱**된 것이었습니다.

```ts
// /~offline: 서비스워커가 오프라인 폴백으로 미리 캐싱해두는 페이지라, 비로그인 상태에서
// 캐싱되면 이 페이지가 아니라 /login 리다이렉트가 캐싱되어버린다.
const PUBLIC_PATHS = new Set(['/', '/login', '/~offline', '/manifest.webmanifest', ...]);
// /serwist: 서비스워커 스크립트 서빙 경로. 비로그인 상태에서도 등록·갱신되어야 한다.
const PUBLIC_PREFIXES = ['/auth', '/api/health', '/serwist'];
```

**삽질 — dev 모드에서 `/login`이 500을 뱉었다**

`next dev`로 `/login`에 접속하면 500이 발생했습니다. 로그를 보니 `SerwistProvider`가 **페이지 컴파일과 동시에** `/serwist/sw.js`를 fetch하면서, turbopack의 온디맨드 컴파일 캐시(한 번에 하나의 write만 허용)에 두 요청이 경합해 ENOENT/compaction 오류로 이어지고 있었습니다.

`next-pwa` 계열이 늘 dev에서 서비스워커를 꺼두던 이유가 바로 이것이라는 걸 뒤늦게 이해했고, `disable` prop으로 프로덕션에서만 등록하도록 바꿨습니다. 프로덕션 빌드는 라우트가 이미 컴파일돼 있어 이 레이스가 발생하지 않습니다.

**삽질 — CI에서 `npm ci`가 깨졌다**

패키지 교체 과정에서 로컬 npm 11로 설치/제거를 반복했더니 lock file에 `@swc/helpers` 불일치가 생겨, CI(node 20 / npm 10)에서 `npm ci`가 실패했습니다. `node_modules`와 `package-lock.json`을 지우고 새로 설치한 뒤 **로컬에서도 `npm ci`로 재현·검증**하고 나서야 올렸습니다.

> **교훈** — "라이브러리가 동작하지 않는다"의 원인이 라이브러리가 아니라 **번들러 전환**일 수 있다. 그리고 dev에서만 나는 500은 대체로 내 코드가 아니라 dev 서버의 컴파일 파이프라인과의 경합이다.

---

### 📎 부록 — 이 프로젝트에서 세운 원칙

| 원칙                                      | 적용 사례                                                                                         |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **상태는 서버가 확정하고 화면은 그린다**  | 친구 관계 상태(`requestStatus`)를 서버가 계산해 내려주고, 클라이언트는 조합하지 않음              |
| **검증 지점은 하나만 둔다**               | 응답 포맷은 `toSuccessResult`/`toErrorResult` 하나로, 쿼리 키는 `queryKeys` 팩토리로만            |
| **DB 값도 경계에서 검증한다**             | `moodValue` 클램프, 오답 기록 시 서버에서 정답 인덱스를 역산해 재검증                             |
| **부분 실패를 전체 실패로 만들지 않는다** | 마이페이지 4개 소스를 개별 `safeParse` + 폴백 처리                                                |
| **오류 메시지는 원인과 1:1로 맞춘다**     | 스키마 캐시 누락(`PGRST202`)을 404가 아닌 500으로 분리, 친구 요청 에러는 코드→문구 매핑 표로 통제 |

</div>

<br/>

---

<div>

## 🙋‍♀️ 함께한 팀

MENHERING은 4인 프론트엔드 팀 프로젝트입니다. 위 기록은 그중 제가 맡은 범위이며, 나머지 도메인(홈 · 학습 · 아바타 · 랭킹 · 사운드 등)은 팀원들이 담당했습니다.

| <a href="https://github.com/dew2314"><img src="https://avatars.githubusercontent.com/u/145005522?v=4" width="120px;" alt=""/></a> | <a href="https://github.com/ParkSiYeol3"><img src="https://avatars.githubusercontent.com/u/162967437?v=4" width="120px;" alt=""/></a> | <a href="https://github.com/Hyejinjin-An"><img src="https://avatars.githubusercontent.com/u/115617565?v=4" width="120px;" alt=""/></a> | <a href="https://github.com/seongmin36"><img src="https://avatars.githubusercontent.com/u/202721995?v=4" width="120px;" alt=""/></a> |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 강이슬 (팀장)                                                                                                                     | 박시열                                                                                                                                | 안혜진                                                                                                                                 | 조성민                                                                                                                               |

</div>

<br/>

<div>

## 📚 레퍼런스

- [Duolingo](https://ko.duolingo.com/) — 게이미피케이션 학습 경험 레퍼런스
- [싸다보카](https://ssadavoca.com/) — 단어 학습 앱 UX 레퍼런스
- [말해보카](https://epop.ai/ko) — AI 기반 맞춤 난이도·자동 복습 게이미피케이션 영어 학습 레퍼런스

</div>

<!--
  ┌──────────────────────────────────────────────────────────────────────────┐
  │  📌 이 문서의 원칙 — git blame으로 확인한 "내가 쓴 코드"만 남긴다          │
  │                                                                          │
  │   proxy.ts(4/67줄) · supabase/middleware.ts(0/74) · AvatarRing(9/123)은   │
  │   대부분 팀원 코드라 관련 서술을 전부 삭제했습니다.                         │
  │   새 내용을 추가할 땐 아래로 저자부터 확인하세요:                           │
  │     git blame --line-porcelain <파일> | grep '^author ' | sort | uniq -c   │
  │                                                                          │
  │  📸 캡처가 없는 자리 (PR에 첨부가 아예 없었음)                             │
  │   · 친구 추가 — 닉네임/코드 검색 결과, 받은 요청 배지 (#100)               │
  │   · PWA — 설치 프롬프트 / standalone 실행 / 오프라인 폴백 (#93)            │
  │                                                                          │
  │  💡 캡처를 추가할 때                                                       │
  │   - 모바일 우선 앱이므로 Chrome DevTools 디바이스 모드(390x844) 권장        │
  │   - GitHub 이슈/PR 입력창에 드래그 → 생성되는                              │
  │     https://github.com/user-attachments/assets/... URL 사용                │
  │   - 세로 스크린샷은 한 줄에 3장까지, width="260" 기준                       │
  │   - 가로 캡처는 한 줄에 2장까지, width="440" 기준                           │
  │   - 영상은 <img>/<video> 없이 URL만 한 줄로 두면 플레이어로 렌더링됨        │
  └──────────────────────────────────────────────────────────────────────────┘
-->
