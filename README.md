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

## 💻 기술 스택

| **역할**             | **종류**                                                                                                                                                                                                           | **선정 이유**                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| Framework            | <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white">                                                                                                      | App Router의 Route Handler로 API 레이어까지 한 프레임워크에 통합, 별도 백엔드 서버 없이 Supabase와 직접 연동       |
| Programming Language | <img src="https://img.shields.io/badge/typescript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>                                                                                                    | `any` 금지 컨벤션과 함께 API 응답·폼·상태 전반의 오류를 컴파일 시점에 차단                                         |
| Styling              | <img src="https://img.shields.io/badge/tailwindcss-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">                                                                                                   | 인라인 스타일 금지 컨벤션 하에 디자인 토큰(`globals.css`) + 유틸리티 클래스로 일관된 UI 구현                       |
| Backend / DB         | <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white">                                                                                                         | 인증·데이터·RLS·`SECURITY DEFINER` RPC를 한 플랫폼에서 처리, 동시성 제어를 DB 레벨로 내릴 수 있음                  |
| State Management     | <img src="https://img.shields.io/badge/TanStackQuery-FF4154?style=for-the-badge&logo=reactquery&logoColor=white"> <img src="https://img.shields.io/badge/Zustand-433E38?style=for-the-badge">                      | 서버 상태는 TanStack Query의 캐싱·무효화로, 오답노트 배치 풀이 같은 클라이언트 상태는 Zustand로 역할 분리          |
| Validation           | <img src="https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white">                                                                                                                   | Route Handler(응답 검증)와 `zodResolver`(폼 검증) 양쪽이 참조하는 **단일 소스**, `z.infer`로 타입 파생해 중복 제거 |
| Character            | <img src="https://img.shields.io/badge/PixiJS-E91E63?style=for-the-badge"> <img src="https://img.shields.io/badge/Live2D_Cubism-FF6B9D?style=for-the-badge">                                                       | 감정형 마스코트의 2D 실시간 렌더링·모션 표현                                                                       |
| PWA                  | <img src="https://img.shields.io/badge/Serwist-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white">                                                                                                               | Next.js 16의 기본 번들러가 turbopack이라, webpack 전용인 `next-pwa` 대신 turbopack을 정식 지원하는 유일한 선택지   |
| Animation            | <img src="https://img.shields.io/badge/Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white">                                                                                                             | 선언형 API로 차트 fill-up·화면 전환을 일관된 패턴으로 구현, `prefers-reduced-motion` 대응 용이                     |
| Formatting           | <img src="https://img.shields.io/badge/eslint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white"> <img src="https://img.shields.io/badge/prettier-000000?style=for-the-badge&logo=prettier&logoColor=F7B93E"> | `import/order` 자동 정렬 + Husky/lint-staged로 커밋 시점에 강제, CI에서 재검증                                     |
| Package Manager      | <img src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white">                                                                                                                   | `package-lock.json` + `npm ci` 기반으로 CI와 로컬의 의존성 버전을 정확히 일치시킴                                  |

</div>

<br/>

<div>

## 📂 핵심 구조

```
src/
├── app/                      # Next.js App Router
│   ├── api/                  # Route Handler (friends / mypage / wrong-note / health …)
│   ├── (auth)/ · auth/       # 로그인, OAuth 콜백
│   ├── home/ · learning/ · avatar/ · mypage/
│   ├── serwist/[path]/       # PWA 서비스워커 동적 서빙
│   └── sw.ts · manifest.ts   # 서비스워커 · Web App Manifest
├── components/               # 도메인별 UI (common / mypage / wrong-note / quiz …)
├── hooks/<domain>/           # TanStack Query 훅 (use-*.ts)
├── lib/
│   ├── api-client.ts         # publicFetch / privateFetch 공통 래퍼
│   ├── api-error.ts          # ApiError · toErrorResult
│   ├── api-response.ts       # toSuccessResult (공용 응답 포맷)
│   └── query-keys.ts         # 도메인별 쿼리 키 팩토리
├── schemas/                  # Zod 스키마 (단일 소스, z.infer로 타입 파생)
├── stores/                   # Zustand 클라이언트 상태
├── types/<domain>/           # model.ts(정의) + index.ts(재export)
└── proxy.ts                  # 세션 기반 라우트 보호 (Next 16, 구 middleware.ts)

supabase/migrations/          # 스키마·RLS·RPC 마이그레이션
```

> API 레이어는 **`schemas` → `Route Handler` → `api-client` → `hooks` → `컴포넌트`** 한 방향으로만 흐릅니다. 컴포넌트는 응답 래핑 형태(`{ statusCode, message, data }`)를 전혀 몰라도 되고, 쿼리 키를 직접 배열로 작성하지 않습니다.

</div>

<br/>

<div>

## 🗂️ 데이터 모델 (요약)

Supabase 기반으로 다음 테이블을 중심으로 구성합니다. 이 중 `wrong_answers` · `friends` · `user_progress` · `avatar_status`가 제가 직접 다룬 테이블입니다.

| 테이블              | 설명                                            |
| ------------------- | ----------------------------------------------- |
| users               | 유저 기본 정보 (닉네임, 친구 코드 등)           |
| avatars             | 아바타 커스터마이징 데이터                      |
| avatar_status       | 감정 수치 및 마지막 업데이트 시각               |
| user_progress       | 배정 레벨 기준 현재 스테이지, 경험치, 출석 정보 |
| user_level_progress | 레벨별 독립 스테이지 진행도                     |
| sessions            | 학습 세션 기록                                  |
| wrong_answers       | 오답 노트 데이터                                |
| questions           | 문제 데이터                                     |
| rankings            | 랭킹 집계 데이터                                |
| friends             | 친구 요청/수락 관계 데이터 (대기중/수락/거절)   |
| settings            | 사용자별 사운드 설정                            |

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

이번 프로젝트의 개인적인 목표는 **"동시성 문제를 애플리케이션이 아니라 DB 레벨에서 구조적으로 차단하는 것"** 이었습니다. Supabase를 쓰면 RLS와 RPC로 검증 지점을 내릴 수 있는데, 이걸 제대로 쓰지 않으면 클라이언트가 REST를 직접 호출하는 경로에서 모든 검증이 통째로 우회된다는 걸 작업 중에 실제로 발견했습니다. 그 과정에서 마주친 구조적 문제와 해결을 각 섹션에 정리했습니다.

**기여 요약** — 커밋 19건(팀 전체 70건 중 27%) · 신규 파일 112개 · `+7,194 / −705` (lock 파일 제외)
자세한 커밋 단위 기록은 [작업 로그 문서](./docs/work-log-seongmin36.md)에 별도로 정리했습니다.

---

### 프로젝트 기반 설정 & CI 파이프라인

> `Husky` `lint-staged` `commitlint` `GitHub Actions` `ESLint import/order`

[`#3`](https://github.com/MENHERING/menhering-app/pull/3) · [`#5`](https://github.com/MENHERING/menhering-app/pull/5) · [`#11`](https://github.com/MENHERING/menhering-app/pull/11)

<!-- 📸 PR #11 본문의 공용 Section 컴포넌트 케이스별 렌더 결과 5종입니다.
     (PR 본문 표의 2번째 열은 이슈 #8의 디자인 레퍼런스를 재사용한 것이라 여기선 뺐습니다) -->

| <a href="https://github.com/MENHERING/menhering-app/pull/11"><img src="https://github.com/user-attachments/assets/5ddfbbd2-cfe0-4f73-9626-371cf2d1a94c" width="150px;" alt="Section Case 1"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/11"><img src="https://github.com/user-attachments/assets/9d6ed1a0-e2b0-48c2-9145-8f86df74e64d" width="150px;" alt="Section Case 2"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/11"><img src="https://github.com/user-attachments/assets/8cdaa3c8-d784-43fc-89bb-d5be5ed1f0bd" width="150px;" alt="Section Case 3"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/11"><img src="https://github.com/user-attachments/assets/ea35c065-fd1b-49ba-bf32-bf0d2d21b517" width="150px;" alt="Section Case 4"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/11"><img src="https://github.com/user-attachments/assets/09bf585f-ce82-492f-b92a-6087866c2d48" width="150px;" alt="Section Case 5"/></a> |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (#11) Case 1                                                                                                                                                                                      | Case 2                                                                                                                                                                                            | Case 3                                                                                                                                                                                            | Case 4                                                                                                                                                                                            | Case 5                                                                                                                                                                                            |

<sub>공용 `Section` 컴포넌트의 `shadow`(sm/md/custom) · `isBorder` 조합 5종 — 개발 전용 테스트 페이지(`app/test`)에서 케이스별로 검증</sub>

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

### proxy.ts — 세션 기반 라우트 보호

> `Supabase SSR` `Next.js 16 proxy` `Route Guard`

[`#49`](https://github.com/MENHERING/menhering-app/pull/49) · [`#78`](https://github.com/MENHERING/menhering-app/pull/78)

<!-- 📸 PR #78(supabase auth 로그아웃 처리) 본문 캡처 2장입니다. 여기도 원래 이미지 자리가 없었는데,
     이 섹션이 다루는 '세션 쿠키'가 실제로 붙고 떨어지는 걸 보여주는 자료라 붙였습니다. -->

| <a href="https://github.com/MENHERING/menhering-app/pull/78"><img src="https://github.com/user-attachments/assets/895aba5d-2e5f-44f4-894c-ba58f1b750a3" width="330px;" alt="로그인 시 세션 쿠키 저장"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/78"><img src="https://github.com/user-attachments/assets/a5ff5d9c-8656-4197-b5e0-596347b93c79" width="330px;" alt="로그아웃 시 세션 쿠키 제거"/></a> |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (#78) 로그인 시 세션 쿠키 저장                                                                                                                                                                              | (#78) 로그아웃 시 세션 쿠키 제거                                                                                                                                                                              |

Next.js 16부터 기존 `middleware.ts`가 `src/proxy.ts`로 대체됐습니다. 세션 쿠키 갱신은 `lib/supabase/middleware.ts`의 `updateSession()`에 두고, `proxy.ts`는 **"통과시킬지 로그인으로 보낼지"** 판단만 하도록 역할을 나눴습니다.

**리다이렉트 시에도 쿠키를 옵션째 넘기기**

```ts
// 리다이렉트 응답에도 갱신된 세션 쿠키를 넘긴다.
// path·sameSite·secure 등이 빠지면 쿠키가 의도와 다르게 설정되므로 옵션째로 옮긴다.
function withSessionCookies(from: NextResponse, to: NextResponse) {
  from.cookies.getAll().forEach((cookie) => to.cookies.set(cookie));
  return to;
}
```

**삽질 — 일시적 Supabase 장애가 로그인 유저를 로그아웃시킨다**

`getUser()`가 네트워크 오류로 실패하면 `user`는 `null`입니다. 이걸 그대로 "미인증"으로 처리하면, Supabase에 순간적으로 도달하지 못한 것만으로 **멀쩡히 로그인한 유저가 `/login`으로 튕겨나가고 진행 중이던 Server Action이 깨집니다.**

"인증 실패"와 "인증 확인 실패"를 구분해야 한다는 결론에 도달했습니다.

```ts
const { supabaseResponse, user, authCheckFailed } = await updateSession(request);

// authCheckFailed(네트워크 오류로 인증 확인 자체가 실패)면 로그인으로 튕기지 않고 통과시킨다.
// 실제 데이터 접근은 RLS가 보호하므로 통과시켜도 안전하다.
if (!user && !authCheckFailed && !isPublicPath(pathname)) {
  const loginUrl = new URL('/login', request.nextUrl.origin);
  // 로그인 후 원래 가려던 경로로 되돌려보내기 위해 보관 (쿼리스트링까지 함께)
  loginUrl.searchParams.set('next', `${pathname}${request.nextUrl.search}`);
  return withSessionCookies(supabaseResponse, NextResponse.redirect(loginUrl));
}
```

통과시켜도 안전한 근거는 **RLS**입니다. 프록시는 UX를 위한 1차 가드일 뿐이고, 실제 데이터 보호는 DB가 담당하므로 여기서 관대해져도 보안 구멍이 생기지 않습니다.

**삽질 — Live2D 에셋이 매 요청마다 세션 확인에 막힌다**

`matcher`를 좁히지 않으면 정적 파일 요청 하나하나에 `getUser()`(네트워크 왕복)가 붙습니다. Live2D 모델은 `model3.json` · `moc3` · 텍스처를 여러 개 동시에 로드하므로 체감 지연이 컸습니다.

```ts
export const config = {
  // 정적 자산은 세션 갱신·가드가 불필요하므로 제외한다.
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|live2d/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|json|moc3|moc|woff2?|ttf|otf|mp3|wav|m4a)$).*)',
  ],
};
```

> **교훈** — 라우트 가드는 "막는 것"보다 **"언제 막지 말아야 하는가"** 를 정의하는 게 더 어렵다. 네트워크 실패를 인증 실패와 같이 취급하면 장애가 로그아웃으로 증폭된다.

---

### 마이페이지 — 퍼블리싱부터 실데이터 연동까지

> `TanStack Query` `Zod` `Motion` `KST 날짜 유틸`

[`#34`](https://github.com/MENHERING/menhering-app/pull/34) · [`#45`](https://github.com/MENHERING/menhering-app/pull/45) · [`#83`](https://github.com/MENHERING/menhering-app/pull/83) · [`#107`](https://github.com/MENHERING/menhering-app/pull/107)

<!-- 📸 아래 4칸 중 3칸은 PR #34 / #45 본문에서 가져온 실제 첨부입니다.
     '설정 화면' 옆 로그아웃은 이미지가 아니라 <video>(PR #45 본문)라 태그가 다릅니다.
     실 API 연동(#83) 시점의 학습 통계 차트 단독 스크린샷은 PR에 없어서,
     퍼블리싱 당시 마이페이지 하단(통계·친구 섹션) 캡처로 대체했습니다. 교체 원하시면 주세요. -->

| <a href="https://github.com/MENHERING/menhering-app/pull/34"><img src="https://github.com/user-attachments/assets/f0f8f0db-5b46-4362-a508-b04454bfded2" width="160px;" alt="마이페이지 메인"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/34"><img src="https://github.com/user-attachments/assets/68bda0a4-b316-422e-b5f4-302f2ae93af7" width="160px;" alt="학습 통계·친구 섹션"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/45"><img src="https://github.com/user-attachments/assets/e7e9d81a-866d-44d6-a944-92290f327a86" width="160px;" alt="설정 화면"/></a> | <video src="https://github.com/user-attachments/assets/bc1c6387-2c54-4992-b9d4-58ea1381c57a" width="160" controls></video> |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| (#34) 마이페이지 메인                                                                                                                                                                              | (#34) 학습 통계 · 친구 섹션                                                                                                                                                                            | (#45) 설정 화면                                                                                                                                                                              | (#45) 로그아웃 바텀시트                                                                                                    |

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

**삽질 — 주간 차트에 막대가 거의 안 보인다**

요일별 학습량 차트를 **요일별 평균**으로 집계했는데, 실제 화면에서 막대가 바닥에 붙어 거의 보이지 않았습니다.

차트 스케일은 `0~100` 고정인데, 개발 중 실데이터가 하루 1~2세션 수준이라 평균을 내면 값이 한 자릿수로 뭉개졌습니다. 스케일을 동적으로 바꾸는 방법도 검토했지만, 그러면 **"데이터가 적을 때 오히려 막대가 커 보이는"** 반대 방향의 왜곡이 생깁니다.

```ts
// 요일별 correct_count 합계. 평균으로 나누면 실데이터가 적은 지금 같은 상황에서 값이 0 근처로
// 뭉개져 차트(0~100 고정 스케일)에 막대가 거의 안 보이게 된다 — 합계 그대로 쓴다.
function buildWeekdayChart(rows): ChartBarData[] {
  const sums = new Map<string, number>();
  for (const row of rows) {
    const label = getKstWeekdayLabel(new Date(row.created_at));
    sums.set(label, (sums.get(label) ?? 0) + (row.correct_count ?? 0));
  }
  return WEEKDAY_OUTPUT_ORDER.map((label) => ({ label, value: sums.get(label) ?? 0 }));
}
```

같은 맥락에서 **일별/주별 토글도 제거**했습니다. 데이터가 충분히 쌓이지 않은 상태에서 두 축을 제공하면 둘 다 빈약해 보이기만 해서, 단일 chart 구조로 통합하는 게 낫다고 판단했습니다.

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

**AvatarRing — quiz에서 common으로 승격**

학습 결과 화면의 아바타 링(`QuizAvatarRing`)과 마이페이지 프로필의 원형 테두리가 사실상 같은 것을 다르게 만들고 있었습니다. `components/common/AvatarRing`으로 옮기고 `imageSrc`/`imageAlt`를 옵셔널 prop으로 추가해 양쪽에서 재사용하도록 통합했습니다. 마이페이지 프로필은 정적 그라데이션 테두리를 이 컴포넌트로 교체하면서, 링의 진행률 arc가 **실제 기분 수치(`moodValue`)** 로 채워지게 됐습니다.

**QA 리팩토링 — LCP와 접근성**

<!-- 📸 이미지/영상 필요 (선택): 차트 fill-up 애니메이션 GIF 또는 영상
     영상은 아래처럼 URL만 한 줄로 두면 GitHub이 자동으로 플레이어를 렌더링합니다.
     https://github.com/user-attachments/assets/여기에-영상-ID -->

- **차트 애니메이션** — `motion.div`로 막대별 순차 딜레이 fill-up 적용
- **`prefers-reduced-motion` 반영** — 기기의 '동작 줄이기' 설정 시 애니메이션 생략
- **LCP 최적화** — `AvatarRing`의 fill 이미지에 `sizes`를 추가하고 `priority`를 **prop으로 새로 받게** 했습니다. 중요한 건 이걸 아무 데나 켜지 않은 것입니다. 다른 사용처는 `useHero`라 이 `Image` 브랜치를 타지 않거나 모달/테스트 페이지라, **실제로 LCP에 잡히는 마이페이지 `ProfileSection`에만** 적용했습니다.

> **교훈** — `priority`는 "중요한 이미지에 붙이는 것"이 아니라 **"LCP 후보에만 붙이는 것"** 이다. 남발하면 프리로드가 경쟁해서 오히려 느려진다.

---

### 오답노트 — 목록 · 다시 풀기 · 복습 보상

> `useInfiniteQuery` `Zustand` `Supabase RPC` `커서 페이지네이션`

[`#40`](https://github.com/MENHERING/menhering-app/pull/40) · [`#73`](https://github.com/MENHERING/menhering-app/pull/73) · [`#85`](https://github.com/MENHERING/menhering-app/pull/85) · [`#107`](https://github.com/MENHERING/menhering-app/pull/107)

<!-- 📸 PR #34 / #40 / #73 첨부에서 가져왔습니다.
     '다시 풀기 → 정답 즉시 공개 → 결과 화면'은 PR #40 본문의 영상 하나에 전부 담겨 있어서
     스틸 3장 대신 영상 1개로 합쳤습니다. 3·4번째 칸은 #73의 API 연동 검증 캡처입니다.
     복습 보상(#85) 결과 화면 스틸이 따로 필요하면 주세요. -->

| <a href="https://github.com/MENHERING/menhering-app/pull/34"><img src="https://github.com/user-attachments/assets/b5cf991c-b8de-4054-8e37-2f1368350eb9" width="160px;" alt="오답노트 목록"/></a> | <video src="https://github.com/user-attachments/assets/ffc8be57-fc89-46f3-987d-ceb194a12a83" width="160" controls></video> | <a href="https://github.com/MENHERING/menhering-app/pull/73"><img src="https://github.com/user-attachments/assets/3c3a05d8-a8a1-4451-b788-dc7fa1df4f79" width="220px;" alt="오답노트 목록 API 응답"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/73"><img src="https://github.com/user-attachments/assets/e18c3a0a-62bb-480f-8195-83a531aa8a0d" width="220px;" alt="DevTools 네트워크 확인"/></a> |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (#34) 오답노트 목록                                                                                                                                                                              | (#40) 다시 풀기 → 정답 공개 → 결과                                                                                         | (#73) 목록 API 응답                                                                                                                                                                                       | (#73) DevTools 검증                                                                                                                                                                                       |

틀린 문제를 자동으로 기록하고, 배치로 다시 풀어 복습 보상(XP · 기분 · 스트릭)을 받는 전체 플로우를 구현했습니다. 컴포넌트 16개 · Route Handler 2개 · 훅 4개 · 마이그레이션 1개 규모입니다.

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

**삽질 — 복습 보상이 중복 지급될 수 있었다**

처음엔 "① `review_status`를 복습완료로 UPDATE → ② XP·기분·스트릭 지급"을 Route Handler에서 두 단계로 처리했습니다. 이 구조는 같은 요청이 동시에 두 번 들어오면(더블 탭, 네트워크 재시도) 양쪽 다 ①을 통과한 뒤 ②를 두 번 실행합니다.

해결은 **두 작업을 하나의 RPC로 합치고, 전환 자체를 UPDATE의 WHERE 조건으로 판정**하는 것이었습니다.

```sql
-- review_status가 '미복습'일 때만 '복습완료'로 전환한다 (WHERE절 조건으로 원자적 판정)
update wrong_answers
  set review_status = '복습완료', reviewed_at = now()
  where id = p_wrong_answer_id and user_id = v_user_id and review_status = '미복습';

get diagnostics v_updated_rows = row_count;
v_rewarded := v_updated_rows > 0;   -- 실제로 행이 바뀐 쪽만 보상을 받는다

if v_rewarded then
  update user_progress set xp = xp + v_xp_reward, ... ;
  update avatar_status set mood_value = least(100, greatest(0, mood_value + v_mood_gain)), ... ;
end if;
```

동시에 들어온 두 요청 중 **먼저 커밋한 쪽만 `ROW_COUNT = 1`** 이 되고, 나머지는 `0`이 되어 보상 분기를 타지 않습니다. "확인 후 처리"가 아니라 "처리 결과로 판정"하는 형태라 경합 자체가 성립하지 않습니다.

보상 수치도 근거를 남겼습니다 — **XP +10**(퀴즈 스테이지 첫 클리어의 문제당 10과 동일), **기분 +1**(퀴즈 정답당 +2의 절반, 새 학습보다 낮은 가중치). 그리고 막지 못한 한계도 주석으로 명시했습니다.

```sql
-- ⚠️ 한 문제를 "복습 완료 → (나중에 같은 문제를 다시 틀림) → 다시 복습 완료"로 반복하면
-- 보상을 다시 받을 수 있다. 막으려면 별도 이력 컬럼이 필요한데, 일부러 여러 번 틀려야
-- 하는 구조라 실익이 낮아 지금은 방지하지 않는다.
```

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

> **교훈** — 동시성은 애플리케이션 코드에서 "확인 후 실행"으로 막을 수 없다. DB가 원자적으로 판정할 수 있는 형태(WHERE 조건, 유니크 인덱스)로 문제를 옮겨야 경합이 아예 성립하지 않는다.

---

### 친구 추가 — RLS 결함 발견과 TOCTOU 경합 차단

> `Supabase RLS` `SECURITY DEFINER RPC` `유니크 인덱스` `커스텀 SQLSTATE`

[`#100`](https://github.com/MENHERING/menhering-app/pull/100)

<!-- 📸 PR #100(API 연동)에는 첨부가 하나도 없습니다. 아래 1장은 퍼블리싱 PR #45 본문 캡처입니다.
     ⚠️ 실데이터 연동 후 화면(검색 결과 / 받은 요청 배지)은 캡처가 어디에도 없어서 자리를 비워 뒀습니다.
     아래 두 칸 src="" 에 URL만 넣어주시면 됩니다. -->

| <a href="https://github.com/MENHERING/menhering-app/pull/45"><img src="https://github.com/user-attachments/assets/6b1e064e-21a3-41cc-b33c-e2325b14e50b" width="200px;" alt="친구 추가 화면"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/100"><img src="" width="200px;" alt="사용자 검색"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/100"><img src="" width="200px;" alt="받은 요청"/></a> |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| (#45) 친구 추가 · 내 친구 코드                                                                                                                                                                    | (#100) 닉네임/코드 검색                                                                                          | (#100) 받은 요청 · 배지 연동                                                                                   |

단일 PR 기준 가장 큰 작업입니다(`+1,065 / −105`, 마이그레이션 389줄). **컬럼은 이미 설계돼 있는데 아무도 채우지 않고 있던 상태**에서 시작해, RLS 재정의 · RPC 5종 · 트리거 · 백필까지 DB 레이어를 통째로 세웠습니다.

**🚨 삽질 1 — 기존 RLS 정책에 구멍이 두 개 있었다**

작업 전 `pg_policies`를 조회해보니, `friends` 테이블에 **마이그레이션 파일 없이 대시보드로 만들어진 정책이 8개**(한글/영문 이름으로 중복된 select/insert/update/delete 4종) 있었습니다. 그중 두 가지가 실제 취약점이었습니다.

**① 요청 보낸 사람이 자기 요청을 스스로 수락할 수 있었다**

```sql
-- friends_update_target (기존): with_check 없이 qual만 정의
qual: (friend_id = auth.uid() OR user_id = auth.uid())
-- with_check: (없음)
```

Postgres는 UPDATE 정책에서 `with_check`가 생략되면 **`qual`을 그대로 재사용**합니다. `qual`에 `user_id = auth.uid()`(= 요청을 보낸 사람)가 포함돼 있으니, 수신자만 할 수 있어야 하는 `status = '수락'` 변경을 **발신자가 자기 자신에게 실행할 수 있었습니다.**

**② '대기중'을 건너뛰고 즉시 친구가 될 수 있었다**

insert 정책 2개가 `status` 값을 전혀 검사하지 않았습니다. 클라이언트가 Supabase REST로 `{ user_id: 나, friend_id: 상대, status: '수락' }`을 직접 INSERT하면 **상대의 동의 없이 친구 관계가 성립**합니다. 자기 자신에게 요청하는 것도 막혀 있지 않았습니다.

이 두 가지의 공통 원인은 **테이블 직접 쓰기가 열려 있다는 것**이었습니다. RPC에 아무리 검증을 넣어도 REST를 직접 호출하면 전부 우회됩니다.

```sql
-- 이 프로젝트의 다른 모든 테이블은 RLS를 select만 열고 쓰기는 전부 RPC(security definer)로
-- 강제하는 패턴이라, friends만 테이블 직접 쓰기가 열려 있으면 위 검증들이 통째로 우회된다.
-- 기존 8개를 전부 지우고 select 1개만 남긴다 — insert/update/delete는 RPC로만 가능하다.
drop policy if exists "friends_update_target" on public.friends;
drop policy if exists "friends_insert_own"    on public.friends;
-- ... (총 8개 제거)

create policy "본인 관련 친구 요청 조회" on public.friends
  for select to authenticated
  using (user_id = auth.uid() or friend_id = auth.uid());
```

**🚨 삽질 2 — 두 사람이 동시에 서로에게 요청하면 양쪽 다 통과한다 (TOCTOU)**

`send_friend_request`를 처음엔 이렇게 짰습니다.

```sql
-- Before — "확인 후 삽입" 패턴
select ... into v_existing from friends
  where (user_id = me and friend_id = target) or (user_id = target and friend_id = me);
if found then raise exception ... using errcode = 'PT409'; end if;
insert into friends (...) values (...);
```

A와 B가 **동시에** 서로에게 요청을 보내면, 두 트랜잭션 모두 SELECT 시점에는 상대의 행을 아직 보지 못합니다(READ COMMITTED). 둘 다 검사를 통과하고 각각 INSERT에 성공해, `(A,B)`와 `(B,A)` 두 개의 '대기중' 행이 동시에 생깁니다.

기존 `(user_id, friend_id)` 유니크 인덱스로는 막을 수 없습니다. **방향이 포함된 키**라 `(A,B)`와 `(B,A)`를 서로 다른 키로 보기 때문입니다.

```sql
-- least/greatest로 방향을 지워, 같은 두 사람이면 항상 같은 키가 되게 한다
create unique index if not exists friends_pair_key
  on public.friends (least(user_id, friend_id), greatest(user_id, friend_id));
```

그리고 로직을 **"확인 후 삽입"에서 "삽입 시도 후 결과로 판정"으로** 뒤집었습니다.

```sql
-- INSERT를 바로 시도하고 그 성패(충돌 여부)로 판단한다.
-- 유니크 인덱스 충돌 검사 자체가 DB 레벨에서 원자적이라 경합이 성립하지 않는다.
insert into friends (user_id, friend_id, status)
values (v_user_id, p_target_user_id, '대기중')
on conflict (least(user_id, friend_id), greatest(user_id, friend_id))
do update set
  user_id = excluded.user_id,      -- 재요청 시 이번 발신자 기준으로 방향도 새로 맞춘다
  friend_id = excluded.friend_id,
  status = '대기중',
  updated_at = now()
where friends.status = '거절'      -- 거절 이력이 있을 때만 재요청 허용
returning * into v_row;

-- 충돌한 기존 행이 '거절'이 아니면(이미 '대기중'이거나 '수락') where절이 막아 갱신도 반환도
-- 안 되므로 found가 false다 — 이 경우만 충돌로 본다.
if not found then
  raise exception '이미 친구이거나 대기 중인 요청이 있습니다.' using errcode = 'PT409';
end if;
```

`do nothing`이 아니라 `do update ... where status = '거절'`인 이유는 **거절당한 뒤 다시 요청하는 경우를 허용**하기 위해서입니다. 이때 `user_id`/`friend_id`를 `excluded` 값으로 덮어써 방향까지 이번 발신자 기준으로 맞춥니다. 반대로 이미 '대기중'이거나 '수락'이면 `where`절이 막아 아무것도 반환되지 않고, 그 `not found`가 곧 충돌 신호가 됩니다.

**RPC 5종과 SQLSTATE 규약**

| 함수                                 | 역할                                                       |
| ------------------------------------ | ---------------------------------------------------------- |
| `get_my_friend_code()`               | 내 친구 코드 조회                                          |
| `search_friend_candidates(keyword)`  | 닉네임/코드 검색 + **관계 상태를 서버가 확정해 함께 반환** |
| `send_friend_request(target_id)`     | 요청 생성 (위 유니크 인덱스로 경합 차단)                   |
| `respond_friend_request(id, action)` | 수락/거절 — `WHERE status='대기중'`으로 이중 처리 차단     |
| `get_pending_friend_requests()`      | 받은 요청 목록 (배지 카운트 + 카드 리스트 겸용)            |

`search_friend_candidates`가 관계 상태(`NONE` / `PENDING_SENT` / `PENDING_RECEIVED` / `FRIEND`)를 **서버에서 계산해 내려주는** 이유는, 클라이언트가 직접 계산하면 다른 요청의 성공/실패 타이밍에 따라 버튼 상태가 실제 관계와 어긋나기 때문입니다.

에러는 던져진 메시지를 신뢰하지 않고 **SQLSTATE 코드로 매핑**했습니다. 원인 메시지가 바뀌어도 사용자에게 노출되는 문구는 Route가 통제합니다.

```ts
const SEND_ERROR_MAP: Record<string, { status: number; message: string }> = {
  '22023': { status: 400, message: '자신에게는 친구 요청을 보낼 수 없습니다.' },
  PT409: { status: 409, message: '이미 친구이거나 대기 중인 요청이 있습니다.' },
};
```

**`anon`에게도 EXECUTE를 부여한 이유** — 미인증 시 RPC는 `errcode 28000`으로 raise하고, Route가 이를 401로 매핑해 `privateFetch`가 `/login`으로 보냅니다. 그런데 `anon`이 **함수 진입 자체를 못 하면** `42501 permission denied`가 나와 이 매핑이 비껴가고, 리다이렉트가 조용히 깨집니다. 함수 본체 첫 줄에서 바로 raise하므로 anon이 실제 데이터에 도달하는 일은 없습니다.

**friend_code — 전부 null이던 컬럼 채우기**

`users.friend_code`는 스키마에 있었지만 **채우는 주체가 아무 데도 없어 전원 null**이었습니다. `avatar_status` 자동 생성과 같은 이유로 트리거를 택했습니다 — 가입 경로가 여러 개여도 "모든 유저는 friend_code를 정확히 하나 갖는다"는 불변식이 깨지지 않습니다.

```sql
-- 형식은 4자-4자(예: 7F3K-Q9XZ). 헷갈리는 0/O, 1/I/L은 알파벳에서 빼서
-- 사람이 직접 불러주거나 타이핑해도 헷갈리지 않게 했다.
create trigger trg_users_set_friend_code before insert or update on public.users
  for each row execute function public.set_friend_code();
```

기존 유저는 멱등 UPDATE로 백필하고, 백필 도중 코드가 겹칠 가능성은 유니크 인덱스로 최종 차단했습니다 — 겹치면 **마이그레이션이 조용히 성공하는 대신 에러로 드러납니다.**

**레벨은 저장하지 않고 계산한다**

친구 카드에 `Lv.N`을 표시해야 했는데, 컬럼으로 저장하면 XP가 갱신되는 모든 지점에서 레벨도 같이 갱신해야 하고 하나만 빠뜨려도 화면 레벨이 실제 XP와 어긋납니다. `calc_character_level(xp)` 함수 하나로 통일해 정합성 버그를 원천 차단했습니다.

> **교훈** — RLS는 "켜져 있다"가 아니라 **"무엇을 허용하는가"** 로 봐야 한다. `with_check` 없는 UPDATE 정책처럼, 켜져 있어도 의도와 다르게 열려 있는 경우가 있다. 그리고 대시보드로 만든 정책은 마이그레이션 파일에 남지 않아 아무도 리뷰하지 않는다.

---

### PWA 도입 — next-pwa에서 serwist/turbopack으로

> `Serwist` `Turbopack` `Service Worker` `Web App Manifest`

[`#93`](https://github.com/MENHERING/menhering-app/pull/93)

<!-- ⚠️ PR #93에는 첨부가 하나도 없어서 3칸 모두 비어 있습니다. 유일하게 캡처가 필요한 섹션입니다.
     📸 필요 (2~3장): 홈 화면 추가(설치) 프롬프트 / 설치 후 standalone 실행 / 오프라인 폴백 페이지
     src="" 안에만 URL 넣어주시면 됩니다. -->

| <a href="https://github.com/MENHERING/menhering-app/pull/93"><img src="" width="200px;" alt="설치 프롬프트"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/93"><img src="" width="200px;" alt="standalone 실행"/></a> | <a href="https://github.com/MENHERING/menhering-app/pull/93"><img src="" width="200px;" alt="오프라인 폴백"/></a> |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| (#93) 홈 화면에 추가                                                                                              | (#93) 설치 후 실행                                                                                                  | (#93) 오프라인 폴백                                                                                               |

모바일 우선 학습 앱이라 설치형 경험이 필요했습니다. 이 작업은 **삽질 4연타**였고, 각각이 하나의 커밋으로 남아 있습니다.

**① 패키지가 아예 동작하지 않았다**

처음에 `@ducanh2912/next-pwa`를 설치했는데 서비스워커가 생성되지 않았습니다. 원인은 **Next.js 16부터 dev/build 모두 turbopack이 기본**이라는 것이었습니다. `next-pwa` 계열은 webpack 플러그인으로 동작하므로 turbopack에서는 훅이 걸리지 않습니다.

`@serwist/next`도 확인해봤지만 **여전히 webpack 전용**이라 후보에서 제외했고, turbopack을 정식 지원하는 `@serwist/turbopack`으로 교체했습니다.

**② turbopack에서는 서비스워커를 정적 파일로 못 만든다**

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

**③ 오프라인 폴백에 로그인 페이지가 캐싱됐다**

`/~offline` 페이지를 만들고 폴백으로 지정했는데, 오프라인 상태에서 **로그인 화면이 뜨는** 현상이 발생했습니다.

서비스워커가 `/~offline`을 미리 캐싱할 때 비로그인 상태로 요청하는데, `proxy.ts`의 가드가 이 경로를 `/login`으로 리다이렉트했고 **그 리다이렉트 결과가 오프라인 폴백으로 캐싱**된 것이었습니다.

```ts
// /~offline: 서비스워커가 오프라인 폴백으로 미리 캐싱해두는 페이지라, 비로그인 상태에서
// 캐싱되면 이 페이지가 아니라 /login 리다이렉트가 캐싱되어버린다.
const PUBLIC_PATHS = new Set(['/', '/login', '/~offline', '/manifest.webmanifest', ...]);
// /serwist: 서비스워커 스크립트 서빙 경로. 비로그인 상태에서도 등록·갱신되어야 한다.
const PUBLIC_PREFIXES = ['/auth', '/api/health', '/serwist'];
```

**④ dev 모드에서 `/login`이 500을 뱉었다**

`next dev`로 `/login`에 접속하면 500이 발생했습니다. 로그를 보니 `SerwistProvider`가 **페이지 컴파일과 동시에** `/serwist/sw.js`를 fetch하면서, turbopack의 온디맨드 컴파일 캐시(한 번에 하나의 write만 허용)에 두 요청이 경합해 ENOENT/compaction 오류로 이어지고 있었습니다.

`next-pwa` 계열이 늘 dev에서 서비스워커를 꺼두던 이유가 바로 이것이라는 걸 뒤늦게 이해했고, `disable` prop으로 프로덕션에서만 등록하도록 바꿨습니다. 프로덕션 빌드는 라우트가 이미 컴파일돼 있어 이 레이스가 발생하지 않습니다.

**⑤ 덤 — CI에서 `npm ci`가 깨졌다**

패키지 교체 과정에서 로컬 npm 11로 설치/제거를 반복했더니 lock file에 `@swc/helpers` 불일치가 생겨, CI(node 20 / npm 10)에서 `npm ci`가 실패했습니다. `node_modules`와 `package-lock.json`을 지우고 새로 설치한 뒤 **로컬에서도 `npm ci`로 재현·검증**하고 나서야 올렸습니다.

> **교훈** — "라이브러리가 동작하지 않는다"의 원인이 라이브러리가 아니라 **번들러 전환**일 수 있다. 그리고 dev에서만 나는 500은 대체로 내 코드가 아니라 dev 서버의 컴파일 파이프라인과의 경합이다.

---

### 📎 부록 — 이 프로젝트에서 세운 원칙

| 원칙                                      | 적용 사례                                                                                                |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **동시성은 DB로 내린다**                  | 복습 보상(`WHERE` + `ROW_COUNT`), 친구 요청(방향 무관 유니크 인덱스), 요청 수락(`WHERE status='대기중'`) |
| **검증 지점은 하나만 둔다**               | 검색어 최소 길이는 Zod 스키마에서만(DB 함수는 중복 검증 안 함), 레벨은 계산 함수 하나로만                |
| **DB 값도 경계에서 검증한다**             | `moodValue` 클램프, `friend_code`를 `as` 대신 Zod로 런타임 검증                                          |
| **부분 실패를 전체 실패로 만들지 않는다** | 마이페이지 4개 소스 개별 `safeParse` + 폴백, proxy의 `authCheckFailed` 통과                              |
| **한계는 숨기지 말고 주석으로 남긴다**    | 복습 보상 재획득 가능 케이스, friend_code 백필의 스냅샷 한계와 근거                                      |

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
  │  📸 이미지 현황 — PR·이슈 전수 조사로 수집                                │
  │     출처: github.com/MENHERING/menhering-app (이 저장소는 포크라 PR 없음) │
  │                                                                          │
  │  ⬜ 비어 있는 자리 (5개) — 해당 PR·이슈에 첨부가 아예 없음                 │
  │   · 친구 추가   2 — 닉네임/코드 검색 결과 / 받은 요청 배지   (#100)       │
  │   · PWA         3 — 설치 프롬프트 / standalone / 오프라인 폴백 (#93)      │
  │   · (선택) 마이페이지 QA — 차트 fill-up 애니메이션 GIF/영상               │
  │                                                                          │
  │  💡 캡처를 채우려면                                                       │
  │   - 모바일 우선 앱이므로 Chrome DevTools 디바이스 모드(390x844) 권장       │
  │   - GitHub 이슈/PR 입력창에 드래그 → 생성되는                              │
  │     https://github.com/user-attachments/assets/... URL을 src=""에 넣기    │
  │   - 표 안 이미지는 width="200px"(3칸) 기준으로 맞춰뒀습니다                │
  │   - 영상은 <img>가 아니라 <video src="..." controls></video> 로 넣습니다   │
  └──────────────────────────────────────────────────────────────────────────┘
-->
