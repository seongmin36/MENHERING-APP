# 조성민(seongmin36) 작업 기록 — 멘헤링(menhering-app)

> 이 문서는 `git log` 기준으로 추적한 개인 기여 전체 기록입니다.
> 기준 브랜치: `develop` / 추출 시점: 2026-08-01
> 대상 커밋: `git log --author="조성민" --author="seongmin36"` (squash 머지 기준 19건)

---

## 1. 요약

| 항목           | 값                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------- |
| 커밋 수        | **19건** (squash 머지 기준, 팀 전체 70건 중 27%)                                                  |
| 작업 기간      | **2026-06-25 ~ 2026-08-01** (약 5주)                                                              |
| 변경 라인      | **+11,126 / −5,491** (전체)<br>**+7,194 / −705** (`package-lock.json` 제외)                       |
| 건드린 파일    | **141개** (고유 경로 기준)                                                                        |
| 신규 생성 파일 | **112개**                                                                                         |
| 연결된 이슈/PR | #2 #3 #4 #5 #7 #11 #34 #40 #45 #47 #49 #59 #60 #73 #75 #78 #83 #85 #93 #100 #104 #105 #107        |
| 계정           | `조성민 <202721995+seongmin36@users.noreply.github.com>`<br>`seongmin36 <whtjdals3625@gmail.com>` |

### 담당 영역

팀 내에서 **서버/API 인프라 + 마이페이지 도메인 + 오답노트 도메인 + 친구 기능 + 빌드/배포 환경**을 맡았습니다.

```
[인프라 레이어]  프로젝트 초기 세팅 · CI/CD · Git Hook · 공용 API 응답 포맷 · api-client · query-keys · PWA
[도메인 레이어]  마이페이지 · 오답노트(목록/다시풀기/결과) · 친구 추가 · 로그아웃
[DB 레이어]      오답노트 복습 보상 RPC · 친구 기능 마이그레이션(RPC 5종 + RLS 재정의 + 트리거)
[문서 레이어]    README · 컨벤션 문서 · API 명세서(오답노트/마이페이지) · .agents/api-convention
```

---

## 2. 전체 타임라인

| #   | 날짜 (KST)       | 커밋      | 제목                                              | 유형     | 변경량        |
| --- | ---------------- | --------- | ------------------------------------------------- | -------- | ------------- |
| 1   | 2026-06-25 17:51 | `b38e264` | Initial commit                                    | init     | +145          |
| 2   | 2026-06-30 12:46 | `2706337` | 프로젝트 초기 개발 환경 설정 (#2)                 | chore    | +1442 / −32   |
| 3   | 2026-07-01 11:01 | `d229a99` | add project team readme (#4)                      | chore    | +454 / −2     |
| 4   | 2026-07-01 11:27 | `de5fcb8` | readme 프로필 url 수정 (#7)                       | docs     | +3 / −3       |
| 5   | 2026-07-01 15:12 | `7fc31f0` | Sections 공용 컴포넌트 구현 (#11)                 | feat     | +104          |
| 6   | 2026-07-08 12:14 | `3c662dc` | 마이페이지 퍼블리싱 (#34)                         | feat     | +1076         |
| 7   | 2026-07-09 11:21 | `111c794` | 마이페이지 오답노트 문제·결과 화면 퍼블리싱 (#40) | feat     | +785 / −86    |
| 8   | 2026-07-09 17:46 | `2441060` | 마이페이지 부가 화면(설정, 친구 추가) 구현 (#45)  | feat     | +1008 / −71   |
| 9   | 2026-07-13 15:28 | `ddd0465` | 서버 초기 세팅 (#47)                              | init     | +357 / −60    |
| 10  | 2026-07-14 15:33 | `567fce4` | 공용 API 응답 포맷 도입 (#59)                     | feat     | +125 / −17    |
| 11  | 2026-07-15 18:53 | `2e7e940` | 오답노트 API 구현 및 화면 연동 (#73)              | feat     | +1095 / −176  |
| 12  | 2026-07-16 15:45 | `89ef250` | 로그아웃 supabase auth 연동 (#75)                 | feat     | +40 / −2      |
| 13  | 2026-07-20 17:44 | `cc7beb5` | 마이페이지 정보 api 연동 (#83)                    | feat     | +495 / −154   |
| 14  | 2026-07-20 17:44 | `53cb79a` | 오답노트 결과화면 api 연동 (#85)                  | feat     | +211 / −37    |
| 15  | 2026-07-21 10:16 | `0a2e27a` | PWA 도입 (serwist/turbopack) (#93)                | chore    | +2665 / −4723 |
| 16  | 2026-07-22 10:17 | `ae2a3c7` | 하단 푸터 추가 패딩 (#104)                        | style    | +1 / −11      |
| 17  | 2026-07-22 12:03 | `6414f24` | 친구추가 기능 API 연동 (#100)                     | feat     | +1065 / −105  |
| 18  | 2026-07-23 11:16 | `bac5b41` | 마이페이지 QA 리팩토링 (#107)                     | refactor | +45 / −11     |
| 19  | 2026-08-01 02:36 | `80b5dd9` | update readme logo                                | chore    | +10 / −1      |

**작업 흐름 요약**

```
6월 4주    ── 저장소 생성
6월 5주    ── 개발 환경(CI·Husky·commitlint·ESLint·Prettier) 구축
7월 1주    ── 팀 README/컨벤션 문서 + 공용 Section 컴포넌트
7월 2주    ── 마이페이지 / 오답노트 / 설정·친구추가 UI 퍼블리싱 (mock 기반)
7월 3주    ── 서버 인프라(TanStack Query·api-client·Zod·proxy) → 공용 응답 포맷 → 오답노트 API
7월 4주    ── 마이페이지·오답노트 결과 실데이터 연동 → PWA 도입 → 친구 API(DB 마이그레이션 포함)
7월 5주    ── QA 리팩토링(경합·애니메이션·LCP)
```

---

## 3. 커밋별 상세 기록

### 1) `b38e264` — Initial commit (2026-06-25)

저장소 최초 생성. `.gitignore`(143줄), `README.md` 스텁.

---

### 2) `2706337` — chore: 프로젝트 초기 개발 환경 설정 (#2) (#3) (2026-06-30)

팀 전체가 올라탈 개발 환경 기반을 세팅했습니다.

**세부 커밋**

- `chore: husky, lint-staged, commitlint git hook 설정 (#2)`
- `chore: github actions ci 워크플로우 추가 (#2)`
- `chore: ci checkout 자격 증명 보관 비활성화 및 security 워크플로우 생성 (#2)`
- `chore: npm audit 레벨 critical로 조정 (#2)`

**생성 파일**

| 파일                             | 내용                                                                 |
| -------------------------------- | -------------------------------------------------------------------- |
| `.github/workflows/ci.yml`       | push/PR(`develop`,`main`) 시 ESLint → typecheck → Prettier 검사      |
| `.github/workflows/security.yml` | `npm audit --audit-level critical --omit=dev`, 매주 월요일 cron 포함 |
| `.husky/pre-commit`              | `npx lint-staged` + `npm run typecheck`                              |
| `.husky/commit-msg`              | `commitlint --edit` (커밋 컨벤션 강제)                               |
| `commitlint.config.mjs`          | `type-enum` 8종 커스텀, `header-max-length: 120`                     |
| `.prettierrc`, `.prettierignore` | 포맷터 설정                                                          |
| `eslint.config.mjs`              | `import/order` 규칙 + default export 금지 규칙(+45줄)                |

**의도한 설계 포인트**

- `type-enum`을 팀 컨벤션(`feat/fix/hotfix/style/refactor/chore/docs/init`)에 맞춰 커스텀 → 컨벤션 문서와 툴링이 어긋나지 않게 함
- `header-max-length`를 120으로 완화 → 커밋 규칙이 `유형: 설명 (#이슈번호)` 형태라 기본 100자로는 부족
- CI checkout에 `persist-credentials: false` → 워크플로우 스텝에 GitHub 토큰이 남지 않도록 차단
- `npm audit` 레벨을 `critical`로 조정 → moderate 취약점으로 CI가 상시 red가 되는 것 방지

---

### 3) `d229a99` — chore: add project team readme (#4) (#5) (2026-07-01)

- `README.md` +218줄: 프로젝트 소개, 팀원 표, 기술 스택, 폴더 구조, 데이터 모델
- `docs/convention/README.md` +238줄 신규: Git Flow, 커밋/브랜치 컨벤션, 코드 스타일, 리뷰 프로세스를 한 문서로 정리

> 이 문서가 이후 `.agents/*/SKILLS.md`로 분화되어 `CLAUDE.md`가 참조하는 팀 컨벤션 소스가 됩니다.

### 4) `de5fcb8` — [Docs] readme 프로필 url 수정 (#7) (2026-07-01)

팀원 프로필 URL 오타 수정 (+3 / −3).

---

### 5) `7fc31f0` — [Feat] Sections 공용 컴포넌트 구현 (#11) (2026-07-01)

**세부 커밋**

- `chore: 디자인 토큰 추가 (cream, shadow-custom)`
- `chore: cn 유틸리티 함수 추가 (clsx + tailwind-merge)`
- `feat: section 공용 컴포넌트 확장 (shadow, border states props)`

**생성 파일**

- `src/lib/cn.ts` — `clsx` + `tailwind-merge` 조합 유틸. 이후 프로젝트 전역에서 className 병합 표준으로 사용
- `src/components/common/Section.tsx` — shadow/border 상태를 prop으로 받는 공용 섹션 래퍼
- `src/app/test/page.tsx` — 컴포넌트 확인용 테스트 페이지
- `src/app/globals.css` — 디자인 토큰(cream, shadow-custom) 추가

---

### 6) `3c662dc` — [Feat] 마이페이지 퍼블리싱 (#34) (2026-07-08)

마이페이지 화면 전체를 mock 기반으로 퍼블리싱. **+1,076줄 (순수 신규)**

**컴포넌트 (신규 11개)**

| 파일                                | 역할                                   |
| ----------------------------------- | -------------------------------------- |
| `mypage/MyPageScreen.tsx`           | 마이페이지 최상위 조립                 |
| `mypage/ProfileSection.tsx`         | 프로필(아바타·닉네임·레벨·기분)        |
| `mypage/LearningStatsSection.tsx`   | 학습 통계 차트 섹션                    |
| `mypage/StatCard.tsx`               | 통계 카드(연속학습·완료문제·정답률 등) |
| `mypage/FriendsSection.tsx`         | 친구 랭킹/추가 진입 섹션               |
| `mypage/MenuRow.tsx`                | 메뉴 행(오답노트·설정·로그아웃)        |
| `mypage/IconSlot.tsx`               | 아이콘 슬롯 공용                       |
| `wrong-note/WrongNoteScreen.tsx`    | 오답노트 목록 화면                     |
| `wrong-note/WrongNoteCard.tsx`      | 오답 카드                              |
| `wrong-note/WrongNoteFilterBar.tsx` | 필터 바(전체/미복습/복습완료)          |
| `wrong-note/WrongNoteOptionRow.tsx` | 보기 행                                |
| `wrong-note/WrongNoteStatsRow.tsx`  | 상단 통계 행                           |

**타입/목데이터**

- `types/mypage/model.ts` + `types/mypage/index.ts` — `Profile`, `StatCardItem`, `StatCardVariant`, `ChartBar`, `MenuItem`, `FriendItem` 등
- `types/wrong-note/model.ts` + `index.ts` — `WrongNoteItem`, `WrongNoteOption`, `WrongNoteFilter`
- `mocks/mypage.mock.ts`, `mocks/wrong-note.mock.ts`
- `app/globals.css` +77줄 — 마이페이지 디자인 토큰(colors, shadow-card)

> **구조 결정**: 도메인 타입을 `types/<domain>/model.ts`(정의) + `index.ts`(재export)로 분리하는 패턴을 여기서 처음 도입 → 이후 `structure-convention/SKILLS.md`에 팀 표준으로 문서화됨

---

### 7) `111c794` — [Feat] 마이페이지 오답노트 문제 및 결과 화면 퍼블리싱 (#40) (2026-07-09)

오답노트를 "목록"에서 "다시 풀기 → 결과"까지 확장. **26개 세부 커밋**이 squash된 큰 작업.

**신규 화면 구조**

```
src/components/wrong-note/
├── list/          (기존 파일 이동)
│   ├── WrongNoteScreen.tsx / WrongNoteCard.tsx / WrongNoteFilterBar.tsx
│   ├── WrongNoteOptionRow.tsx / WrongNoteStatsRow.tsx
├── detail/        (신규 — 다시 풀기)
│   ├── WrongNoteDetailScreen.tsx      (107줄)
│   ├── WrongNoteDetailOptionRow.tsx   (68줄)
│   ├── WrongNoteExplanationCard.tsx   (해설 카드)
│   ├── WrongNoteProgressBar.tsx       (진행바)
│   └── WrongNoteSolveToast.tsx        (정답/오답 즉시 공개 토스트)
├── result/        (신규 — 결과)
│   ├── WrongNoteResultScreen.tsx      (84줄)
│   ├── WrongNoteResultStatsCard.tsx
│   ├── WrongNoteResultMoodCard.tsx
│   └── WrongNoteResultStreakCard.tsx
└── WrongNoteAnswerMark.tsx / WrongNoteSubjectTags.tsx (공용)
```

**상태 관리**

- `src/stores/wrong-note-store.ts` 신규 — Zustand로 배치 풀이 상태(첫 시도 정답 여부 맵) 관리
- 배치 다시 풀기 시작 시 이전 정답 기록 초기화 로직 포함

**라우트**

- `app/mypage/wrong-note/[id]/page.tsx` (다시 풀기 상세)
- `app/mypage/wrong-note/result/page.tsx` (결과)

**리팩토링 항목**

- 오답 카드/보기 행의 공통 상수·컴포넌트 추출
- 기분 아이콘 매핑을 `constants/mood.ts`로 분리
- 폴더 구조를 `detail/`·`list/`로 재편 + import 경로 일괄 수정
- 불필요한 타입 단언(`as`) 제거 및 옵셔널 필드 정합성 수정 → 코드 스타일 컨벤션의 "`as`로 덮어쓰지 말고 원본 타입 정의를 고칠 것" 규칙 준수

**공용 컴포넌트 정리**

- `Header.tsx` 뒤로가기/X 버튼 사이즈 조정
- 오답 노트에 공용 `Button`·`Section` 컴포넌트 적용

---

### 8) `2441060` — [Feat] 마이페이지 부가 화면(설정, 친구 추가) 구현 (#45) (2026-07-09)

**신규 화면 2개 + 바텀시트**

| 파일                                    | 라인 | 내용                                   |
| --------------------------------------- | ---- | -------------------------------------- |
| `mypage/settings/SettingsScreen.tsx`    | 83   | 설정 화면 최상위                       |
| `mypage/settings/SettingsToggleRow.tsx` | 48   | 알림/사운드/화면 토글 행               |
| `mypage/settings/SettingsInfoRow.tsx`   | 44   | 정보 표시 행(버전 등)                  |
| `mypage/settings/FontSizeControl.tsx`   | 42   | 글자 크기 3단(small/medium/large) 선택 |
| `mypage/friends/FriendAddScreen.tsx`    | 57   | 친구 추가 화면                         |
| `mypage/friends/FriendCodeCard.tsx`     | 38   | 내 친구 코드 카드                      |
| `mypage/friends/FriendRequestCard.tsx`  | 42   | 받은 친구 요청 카드                    |
| `mypage/friends/FriendSearchInput.tsx`  | 21   | 검색 입력                              |
| `mypage/logout/LogoutSheet.tsx`         | 216  | 로그아웃 바텀 시트                     |

**로그아웃 바텀 시트 (216줄)** — 핸들 드래그로 닫기(80px 임계값), body 스크롤 잠금 처리를 직접 구현.

**구조 개선**

- `FriendsSection`의 정적 리스트를 `FriendRow`로 분리 → `ranking`/`add` 항목만 버튼으로 전환해 라우팅 지원
- 설정 아이콘을 emoji 대신 `lucide-react`로 통일 (`SETTINGS_ICON` 상수)
- `constants/mypage-settings.ts`, `types/mypage/settings.ts`, `mocks/mypage-settings.mock.ts` 신규

**남긴 TODO**

```
TODO: 로그아웃 확인 시 실제 인증 연동 필요 (현재는 홈 이동만 처리)
```

→ 이후 `89ef250`에서 실제 Supabase Auth로 연결됩니다.

---

### 9) `ddd0465` — [init] 서버 초기 세팅 (#47) (#49) (2026-07-13)

**프로젝트 서버 레이어 전체를 최초로 구축한 커밋.** 이후 모든 팀원의 API 작업이 이 기반 위에서 이루어집니다.

**세부 커밋 11건**

```
chore: setup core server modules
chore: 환경변수 파일 추적 금지
feat: tanstack query provider 세팅
feat: 공통 api client(public/private fetch) 작성
feat: query key factory 작성
feat: zod 스키마 폴더 구조 세팅
feat: 헬스체크 route handler 및 확인용 훅 추가
docs: 서버/api 컨벤션 문서 작성 및 보강
feat: query 재시도 전략 개선 및 401 리다이렉트 경로 수정
feat: supabase 세션 기반 라우트 보호 프록시 추가
docs: coderabbit 리뷰 반영 및 프록시 컨벤션 문서 추가
```

**핵심 산출물**

**① `src/app/providers.tsx` — TanStack Query Provider**

기본 옵션을 한 곳에서만 관리하는 단일 지점으로 설계.

```ts
queries: { staleTime: 1000 * 60, retry: queryRetry }
mutations: { retry: false }
```

`queryRetry`는 4xx를 즉시 포기하도록 분기 — 주석에 남긴 설계 의도:

> 4xx(잘못된 요청·권한 없음·없는 리소스)는 같은 요청을 다시 보내도 결과가 같으므로 즉시 포기한다.
> `ApiError`를 name·필드 존재 여부로 덕타이핑하지 않고 `instanceof`로 판별한다 — 덕타이핑은 필드명이
> 어긋나도(과거 `statusCode`를 `status`로 봤다) 타입 검사를 통과해버려, 가드가 조용히 죽어 있었다.

**② `src/lib/api-client.ts` — 공통 fetch 래퍼**

`coreFetch` 하나 위에 두 개의 얇은 래퍼를 노출하는 구조:

| 함수           | 401 처리          | 캐시             | 용도                        |
| -------------- | ----------------- | ---------------- | --------------------------- |
| `publicFetch`  | 리다이렉트 없음   | 기본값           | 로그인·회원가입·헬스체크    |
| `privateFetch` | `/login`으로 이동 | `cache:no-store` | 마이페이지·오답노트·친구 등 |

> boolean 플래그를 호출부마다 넘기는 방식(실수하기 쉬움)을 의도적으로 피하고, 옵션을 미리 채운 래퍼로 분리

**③ `src/lib/query-keys.ts` — Query key factory**

도메인별 계층 구조로, 하위 키가 상위 키를 스프레드하는 형태. 컴포넌트/훅이 배열을 직접 쓰지 못하게 강제.

**④ `src/proxy.ts` — Supabase 세션 기반 라우트 보호**

Next.js 16의 `middleware.ts` → `proxy.ts` 전환 컨벤션을 따라 작성. 이후 팀 전체가 공개 경로를 여기에 등록하는 단일 지점이 됨.

- `PUBLIC_PATHS`(정확히 일치) / `PUBLIC_PREFIXES`(접두사) 이원 구조
- 비로그인 시 `/login?next=<원래 경로>`로 리다이렉트 (쿼리스트링까지 보존)
- `withSessionCookies()` — 리다이렉트 응답에도 갱신된 세션 쿠키를 옵션째 전달 (path·sameSite·secure 유실 방지)
- `authCheckFailed` 분기 — 네트워크 오류로 인증 확인 자체가 실패한 경우엔 로그인으로 튕기지 않고 통과 (일시적 Supabase 도달 실패가 로그인 유저를 로그아웃시키는 것 방지, 실제 데이터는 RLS가 보호)
- `matcher`에서 정적 자산 제외 — 제외하지 않으면 Live2D 에셋(model3.json/moc3/텍스처) 요청마다 `getUser()` 네트워크 호출이 붙음

**⑤ 헬스체크 + 스키마 구조**

- `app/api/health/route.ts`, `schemas/health.schema.ts`, `hooks/health/use-health-check.ts`
- 이 3개 파일이 이후 "새 엔드포인트 추가 체크리스트"의 레퍼런스 예시가 됨

**⑥ 문서화**

- `.agents/api-convention/SKILLS.md` **신규 작성 (+116줄)** — 아키텍처 개요, TanStack Query Provider, api-client, query key factory, Zod 스키마, Route Handler 패턴, 새 엔드포인트 체크리스트
- `.agents/code-style-convention/SKILLS.md`, `structure-convention/SKILLS.md`, `supabase-convention/SKILLS.md`, `.agents/README.md` 보강
- `.gitignore`에 환경변수 파일 추적 금지 추가

---

### 10) `567fce4` — feat: 공용 API 응답 포맷(statusCode/message/data) 도입 (#59) (#60) (2026-07-14)

성공/실패 응답을 **한 가지 모양**으로 통일. 클라이언트는 항상 같은 형태만 파싱하고, 성공/실패는 HTTP status로 구분.

**생성 파일**

```
src/schemas/api-response.schema.ts   ApiResponseSchema(dataSchema) / ErrorResponseSchema
src/lib/api-error.ts                 ApiError 클래스 + toErrorResult()
src/lib/api-response.ts              toSuccessResult()
```

**설계**

| 상황 | 스키마                          | `data`                              |
| ---- | ------------------------------- | ----------------------------------- |
| 성공 | `ApiResponseSchema(dataSchema)` | 도메인 스키마로 검증된 실제 응답 값 |
| 실패 | `ErrorResponseSchema`           | 추가 정보 없으면 `null`             |

- `toSuccessResult`/`toErrorResult` 모두 `{ body, status }`를 반환 → Route Handler에서 `NextResponse.json(body, { status })`에 바로 꽂아 쓰는 형태로 통일
- `coreFetch`가 성공 시 `ApiResponseSchema(schema).parse()` 후 `data`만 꺼내 반환 → **훅/컴포넌트는 감싸는 형태를 전혀 몰라도 됨**
- 실패 시 `ErrorResponseSchema` 검증 후 `ApiError` throw → 호출부는 `error instanceof ApiError`로만 좁힘
- `.agents/api-convention/SKILLS.md`에 공용 응답 포맷 섹션 +53줄 추가

---

### 11) `2e7e940` — [Feat] 오답노트 API 구현 및 화면 연동 (#73) (2026-07-15)

퍼블리싱된 오답노트 화면을 **mock → 실 API**로 전환. **+1,095 / −176**

**세부 커밋 11건**

```
fix: wrong-note route path
feat: db schema 정의 및 기존 mock용 model 스키마 수정
feat: common function from timestamp format to dayAgo
feat: 오답노트 route handler 및 api 문서 추가
feat: 오답노트 tanstack query 훅 및 query key 추가
feat: 오답노트 화면을 실제 api 연동으로 전환
fix: 오답노트 mutation 및 페이지네이션 에러 핸들링 추가
refactor: 컴포넌트 로딩 상태 spinner로 변경
fix: 오답노트 복습 상태 값을 db 한글(미복습/복습완료) 기준으로 수정
feat: 오답노트 과목 라벨 색상 12종 추가
style: 누락된 스타일 추가 및 버튼 hover 색상 변경
```

**Route Handler**

`src/app/api/wrong-note/route.ts` (243줄)

- **GET** — 커서 기반 페이지네이션
  - `limit + 1`개를 조회해 `hasNextPage` 판정 후 잘라내는 방식
  - `created_at` 기준 내림차순, 커서는 `lt('created_at', cursor)`
  - N+1 방지: 페이지 내 `question_id`를 `[...new Set()]`으로 유니크화 → `.in()` 단일 쿼리 → `Map`으로 조인
  - `total`/`unreviewed` 카운트는 `Promise.all`로 병렬 조회, `reviewed = total - unreviewed`로 파생
- **POST** — 오답 기록 생성
  - 보기 텍스트에서 정답 인덱스를 역산(`findIndex`)
  - **정답을 오답으로 기록하는 요청을 400으로 거부** (데이터 오염 방지)
  - `upsert(..., { onConflict: 'user_id,question_id' })` → 같은 문제 재도전 시 갱신

`src/app/api/wrong-note/[id]/route.ts` (151줄) — GET 단건 조회, PATCH 복습 완료 처리. `id`를 `z.uuid()`로 선검증.

**TanStack Query 훅 4종**

| 훅                             | 종류               | 특징                                                  |
| ------------------------------ | ------------------ | ----------------------------------------------------- |
| `use-wrong-note-list`          | `useInfiniteQuery` | `nextCursor === null`이면 마지막 페이지, PAGE_SIZE 10 |
| `use-wrong-note-item`          | `useQuery`         | 상세(다시 풀기) 단건                                  |
| `use-record-wrong-answer`      | `useMutation`      | 오답 기록 생성 → `wrongNote.all` 무효화               |
| `use-mark-wrong-note-reviewed` | `useMutation`      | 복습 완료 전환                                        |

**Zod 스키마** — `src/schemas/wrong-note.schema.ts` (68줄)

`OptionState`(`my_wrong`/`correct`/`neutral`), `ReviewStatus`(`미복습`/`복습완료`), `QuestionLevel`(입문~전문가) 등 enum + DTO 7종. 모든 타입을 `z.infer`로 파생.

**유틸**

- `src/lib/wrong-note/build-wrong-note-options.ts` — 보기 4개 + 사용자 선택으로 `OptionState` 계산 (GET 목록/상세 양쪽에서 재사용)
- `src/lib/date/format-relative-time.ts` — ISO datetime → `방금 전`/`n분 전`/`n시간 전`/`n일 전`/`n주 전`

**문서**

- `docs/api/wrong-note.md` **+315줄** — API 명세서 신규 작성

**정리 작업**

- `mocks/wrong-note.mock.ts` −69줄 (mock 제거)
- `types/wrong-note/db.ts` 신규 (DB row 타입), `model.ts`는 스키마 파생 타입 재사용하도록 축소
- 과목 라벨 색상 12종을 `constants/wrong-note.ts`에 추가, `globals.css` +32줄

---

### 12) `89ef250` — feat: 로그아웃 supabase auth 연동 (#75) (#78) (2026-07-16)

`2441060`에서 남긴 TODO 해소.

`src/hooks/auth/use-logout.ts` 신규:

```ts
supabase.auth.signOut()
  → queryClient.clear()      // 이전 유저 캐시 잔존 방지
  → router.push(ROUTES.LOGIN)
  → router.refresh()         // 서버 컴포넌트 세션 상태 갱신
```

---

### 13) `cc7beb5` — [Feat] 마이페이지 정보 api 연동 (#83) (2026-07-20)

마이페이지 전체를 실데이터로 전환. **세부 커밋 14건**

**Route Handler** — `src/app/api/mypage/route.ts` (160줄)

- `user_progress` / `users` / `sessions` / `get_avatar_status` RPC를 **`Promise.all`로 4개 병렬 조회**
- 각 결과를 Zod `safeParse`로 개별 검증 → 실패해도 전체가 죽지 않고 기본값으로 폴백(`DEFAULT_NAME = '멘헤링이'`, `DEFAULT_DIFFICULTY = '입문'`)하며 `console.error`로 원인만 남김
- `moodValue`는 `Math.round(Math.min(100, Math.max(0, ...)))` + `Number.isFinite` 가드로 방어
- 정답률은 `toPercent(correct, total)` — 0 나눗셈 가드 포함

**주간 차트 로직** — `buildWeekdayChart()`

주석에 남긴 결정 근거:

> 요일별 `correct_count` **합계**. 평균으로 나누면 실데이터가 적은 지금 같은 상황에서 값이 0 근처로
> 뭉개져 차트(0~100 고정 스케일)에 막대가 거의 안 보이게 된다 — 합계 그대로 쓴다.

**공용 유틸 신규**

| 파일                  | 내용                                                                     |
| --------------------- | ------------------------------------------------------------------------ |
| `src/lib/level.ts`    | `getLevelInfo(xp)` — XP 500당 1레벨 고정 공식을 한 곳에 집약             |
| `src/lib/date/kst.ts` | `getKstDayStart` / `getKstWeekStart`(월요일 기준) / `getKstWeekdayLabel` |

> KST 오프셋 연산을 UTC 밀리초 기준으로 처리해 서버 타임존에 의존하지 않게 설계

**컴포넌트 재배치**

- `components/quiz/QuizAvatarRing.tsx` → **`components/common/AvatarRing.tsx`** 로 이동
  - `imageSrc`/`imageAlt`를 옵셔널 prop으로 추가해 quiz/mypage 양쪽 재사용
  - `components/quiz/gauge-constants.ts` → `components/common/gauge-constants.ts`
  - 영향받는 5개 파일(`learning/[lessonId]/result/page.tsx`, `test/quiz/page.tsx`, `HappinessGauge.tsx`, `QuizTimeoutModal.tsx`, `constants/mood.ts`) import 경로 일괄 수정
- `ProfileSection`의 정적 그라데이션 원형 테두리를 `AvatarRing`으로 교체, `moodValue`로 진행률 arc를 실제 데이터로 채움

**스키마 설계** — `src/schemas/mypage.schema.ts`

`ProfileSummary` / `StatsSummary` / `ChartBar` / `MyPageSummary`.
주석으로 경계를 명시:

> `"일"`/`"회"`/`"%"` 같은 표시용 단위, 문구는 컴포넌트에서 조립 X

**차트 UX 개선 (같은 PR 내 후속 커밋)**

- 학습 통계 차트 스케일·표시 수정 및 **일별/주별 토글 제거** → 단일 chart 구조로 통합
- `LearningStatsSection.tsx` 84줄 → 대폭 단순화
- `docs/api/mypage.md` **+131줄** 신규 작성 후, 단일 chart 구조로 갱신

---

### 14) `53cb79a` — [Feat] 오답노트 결과화면 api 연동 (#85) (2026-07-20)

오답노트 "다시 풀기" 결과 화면의 보상(XP·기분·스트릭)을 실데이터로 전환.

**DB 마이그레이션** — `supabase/migrations/20260719120000_wrong_note_review_reward.sql` (92줄)

`apply_wrong_note_review_reward(p_wrong_answer_id uuid)` RPC 신규 (`security definer`, `search_path = public`).

**중복 지급 방지 설계 (핵심)**

```sql
update wrong_answers
  set review_status = '복습완료', reviewed_at = now()
  where id = ... and user_id = ... and review_status = '미복습';  -- ← WHERE절로 원자 판정
get diagnostics v_updated_rows = row_count;
v_rewarded := v_updated_rows > 0;
```

> `review_status`가 실제로 `'미복습' → '복습완료'`로 **전환되는 순간에만** 보상을 준다.
> 이미 복습 완료된 행을 다시 호출해도(멱등 재시도 등) 중복 지급되지 않도록 UPDATE의 WHERE에
> 조건을 걸고, 실제로 행이 바뀌었는지(ROW_COUNT)로 판정한다.

**보상 수치와 근거 (주석에 명시)**

| 항목   | 값   | 근거                                            |
| ------ | ---- | ----------------------------------------------- |
| XP     | +10  | 퀴즈 스테이지 첫 클리어의 문제당 10 환산과 맞춤 |
| 기분   | +1   | 퀴즈 정답당 +2의 절반 — 새 학습보다 낮은 가중치 |
| 스트릭 | 갱신 | 출석 신호라 퀴즈와 동일하게 매번 갱신           |

**알려진 한계를 문서화** (주석):

> ⚠️ 한 문제를 "복습 완료 → (나중에 같은 문제를 다시 틀림) → 다시 복습 완료"로 반복하면 보상을 다시
> 받을 수 있다. 막으려면 별도 이력 컬럼이 필요한데, 일부러 여러 번 틀려야 하는 구조라 실익이 낮아
> 지금은 방지하지 않는다.

**권한 제어**

```sql
revoke execute on function apply_wrong_note_review_reward(uuid) from public;
grant  execute on function apply_wrong_note_review_reward(uuid) to authenticated;
```

**Route Handler 변경** — `PATCH /api/wrong-note/[id]`

- 복습완료 전환 + 보상 지급을 **RPC 하나로 원자 처리** (나누면 동시 요청 시 중복 지급 위험)
- 마이그레이션 미반영 상황을 별도 처리: `PGRST202`/`42883`(함수가 스키마 캐시에 없음)을 404가 아닌 **500 + 전용 메시지**로 구분

**클라이언트**

- `use-mark-wrong-note-reviewed`에 `avatarStatus.all` 캐시 무효화 추가 (복습 시 실제로 `mood_value`가 바뀌므로)
- `wrong-note-store.ts`에 `applyReviewReward` 액션 추가 — 배치 누적 로직:
  ```
  moodBefore : 배치 첫 보상에서만 기록  (state.moodBefore ?? reward.moodValueBefore)
  moodAfter  : 항상 최신값으로 갱신
  totalXpEarned : 누적 합산
  ```

---

### 15) `0a2e27a` — chore: PWA 도입 (next-pwa 대신 serwist/turbopack 연동) (#93) (2026-07-21)

**세부 커밋 5건 — 각각이 하나의 문제 해결 기록**

#### ① 패키지 교체: `ducanh2912/next-pwa` → `@serwist/turbopack`

> Next.js 16은 dev/build 모두 **turbopack이 기본값**이라, webpack 플러그인 방식인
> `ducanh2912/next-pwa`는 서비스워커를 생성하지 못한다. turbopack을 정식 지원하는
> `serwist/turbopack`으로 교체했다 (`serwist/next`는 여전히 webpack 전용이라 대상에서 제외).

#### ② 서비스워커 연동

- `next.config.ts`를 `withSerwist`로 래핑
- `src/app/sw.ts` (33줄) 작성 — `defaultCache` 런타임 캐싱, `skipWaiting`, `clientsClaim`, `navigationPreload`, `/~offline` 폴백
- **turbopack은 webpack 플러그인을 못 쓰므로**, 서비스워커를 정적 파일로 미리 만드는 대신
  `app/serwist/[path]/route.ts` **route handler로 요청마다 동적 서빙**
  - `revision`을 `git rev-parse HEAD`로 생성해 배포마다 precache 무효화
  - `useNativeEsbuild: true` → `esbuild`를 devDependency로 추가
- `layout.tsx`에 `SerwistProvider` 등록

#### ③ Manifest + 아이콘

- `src/app/manifest.ts` — Next.js가 자동으로 `/manifest.webmanifest` 라우트를 생성
- `public/icons/icon-192.png`, `icon-512.png` — 디자인 자산 미확정이라 기존 마스코트(`red-panda.png`) 리사이즈 임시본 (교체 필요 명시)
- `manifest.ts`도 예약 파일이므로 `eslint.config.mjs`의 `import/no-default-export` 예외 목록에 추가 + `.agents/code-style-convention/SKILLS.md` 갱신

#### ④ 오프라인 폴백 + 공개 경로 등록

`src/app/~offline/page.tsx` 신규. 동시에 `proxy.ts`의 `PUBLIC_PATHS`/`PUBLIC_PREFIXES`에 `/~offline`, `/manifest.webmanifest`, `/serwist` 등록.

> 등록하지 않으면 비로그인 상태에서 이 경로들이 `/login`으로 리다이렉트되어,
> **서비스워커가 오프라인 폴백으로 로그인 페이지를 캐싱해버리는** 문제가 생긴다.

#### ⑤ dev 모드 500 에러 해결

> `next dev`(turbopack)에서 `/login` 접속 시 500 발생. 로그를 보니 `SerwistProvider`가 페이지 컴파일과
> 동시에 `/serwist/sw.js`를 fetch하면서, turbopack의 온디맨드 컴파일 캐시(한 번에 하나의 write만 허용)에
> 두 요청이 경합해 ENOENT/compaction 오류로 이어졌다.

→ `next-pwa` 계열이 항상 dev에서 서비스워커를 꺼두던 것과 같은 이유로, `disable` prop으로 프로덕션에서만 등록.

#### ⑥ `package-lock.json` 재생성

> CI(node 20, npm 10)에서 `npm ci`가 "package.json과 lock file이 동기화되지 않음(`@swc/helpers` 누락)"으로
> 실패했다. 로컬 npm(11)으로 설치/제거를 반복하면서 lock file에 불일치가 생긴 것으로 보인다.
> `node_modules`/`package-lock.json`을 지우고 새로 설치한 뒤, **로컬에서도 `npm ci`로 재현·검증**했다.

→ `package-lock.json` +7,293 / −4,723 (커밋 전체 변경량의 대부분)

---

### 16) `ae2a3c7` — style: 하단 푸터 추가 패딩 (#104) (#105) (2026-07-22)

`Footer.tsx` 패딩 조정 + `package-lock.json` 잔여 정리 (−10줄).

---

### 17) `6414f24` — [Feat] 친구추가 기능 API 연동 (#100) (2026-07-22)

**단일 커밋 기준 최대 규모 작업. +1,065 / −105, 세부 커밋 9건, DB 마이그레이션 389줄 포함.**

#### DB 마이그레이션 — `supabase/migrations/20260721120000_friend_add_screen.sql` (389줄, 17KB)

작업 전 REST 스키마 조회로 기존 컬럼 존재를 실제 확인하고, **컬럼 추가 없이** 기존 스키마 위에서 구현.

**1) 레벨 계산 함수 `calc_character_level(p_xp)`**

> Lv.N 표시는 별도 컬럼으로 저장하지 않고 `user_progress.xp`에서 **매번 계산**한다.
> 레벨을 컬럼으로 저장하면 XP가 갱신될 때마다 같이 갱신해야 하고, 하나를 빠뜨리면 화면 레벨이
> 실제 XP와 어긋나는 정합성 버그가 생긴다 — `user_level_progress`를 레벨별로 분리해야 했던
> 이유와 같은 함정이라 계산식 하나로 통일해 원천 차단한다.

**2) `friends` RLS 전면 재정의 — 발견한 보안 결함 2건**

기존에 대시보드로 수동 생성된 **정책 8개**(한글/영문 중복)를 `pg_policies` 조회로 확인하고 전부 제거.

| 발견한 결함             | 내용                                                                                                                                                                                                                                                                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **자기 요청 자기 수락** | `friends_update_target`이 `with_check` 없이 `qual`만 `(friend_id = auth.uid() OR user_id = auth.uid())`였음. UPDATE에서 `with_check` 생략 시 Postgres가 `qual`을 그대로 재사용하므로, **요청을 보낸 사람(user_id)도 스스로 status를 '수락'으로 바꿀 수 있었음** (수신자 전용이어야 함) |
| **'대기중' 우회**       | insert 정책 2개가 status 값을 전혀 검사하지 않아, **'대기중'을 건너뛰고 바로 '수락' 상태로 즉시 친구를 만들거나 자기 자신에게 요청**하는 것이 막혀 있지 않았음                                                                                                                         |

→ 8개를 모두 제거하고 **select 정책 1개만** 남김. insert/update/delete는 전부 RPC(`security definer`)로만 가능하도록 강제.

> 이 프로젝트의 다른 모든 테이블(`user_level_progress` 등)은 RLS를 select만 열고 쓰기는 전부 RPC로
> 강제하는 패턴이라, `friends`만 테이블 직접 쓰기가 열려 있으면 위 검증들이 Supabase REST를
> 직접 호출하는 경로에서 통째로 우회된다.

**3) 유니크 인덱스 2개 — TOCTOU 경합 차단**

| 인덱스                          | 목적                                                               |
| ------------------------------- | ------------------------------------------------------------------ |
| `friends_user_id_friend_id_key` | `(user_id, friend_id)` 정확히 같은 방향 중복 차단 + 조회 쿼리 성능 |
| **`friends_pair_key`**          | `least/greatest` 기준 — **방향 무관** 유니크                       |

> `(A,B)`/`(B,A)`는 방향만 다를 뿐 같은 두 사람 관계인데, 기존 인덱스는 이걸 다른 키로 봐서
> **두 사람이 동시에 서로에게 요청을 보내면 반대 방향 '대기중' 행이 동시에 생기는 걸 못 막는다**
> (둘 다 SELECT 시점엔 서로를 못 보고 통과 — TOCTOU 경합).

**4) RPC 5종**

| 함수                                             | 역할                                                                                                                                                                                            |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `get_my_friend_code()`                           | 내 친구 코드 조회                                                                                                                                                                               |
| `search_friend_candidates(p_keyword)`            | 닉네임/친구코드 검색 + **관계 상태를 서버가 확정해 함께 반환** (`NONE`/`PENDING_SENT`/`PENDING_RECEIVED`/`FRIEND`) — 클라이언트가 직접 계산하면 다른 요청의 성공/실패에 따라 화면 상태가 어긋남 |
| `send_friend_request(p_target_user_id)`          | 요청 생성. **"확인 후 삽입"이 아니라 INSERT를 바로 시도하고 `friends_pair_key` 충돌 여부로 판정** — 유니크 인덱스 충돌 검사 자체가 DB 레벨에서 원자적이라 경합이 성립하지 않음                  |
| `respond_friend_request(p_request_id, p_action)` | 수락/거절. `WHERE status='대기중'`을 직접 걸어 이중 처리 구조적 차단 (`fix_level_progress_race.sql`과 동일 패턴)                                                                                |
| `get_pending_friend_requests()`                  | 받은 요청 목록 (배지 카운트 + 카드 리스트 겸용)                                                                                                                                                 |

**커스텀 SQLSTATE 규약 준수** — `avatar_inventory_purchase.sql`이 세운 규약을 그대로 따름:

| 코드    | 의미                                                                | HTTP 매핑 |
| ------- | ------------------------------------------------------------------- | --------- |
| `28000` | 미인증                                                              | 401       |
| `22023` | 자기 자신에게 요청                                                  | 400       |
| `PT409` | 이미 친구/대기 중                                                   | 409       |
| `PT404` | 이미 처리됐거나 없는 요청 (**이 프로젝트에 없던 코드라 신규 정의**) | 404       |

또한 `20260714171814_avatar_status_auth_error.sql` 규약에 따라 `anon`에게도 EXECUTE를 명시적으로 부여:

> `anon` 롤이 함수 진입 자체를 못 하면(`42501 permission denied`) route의 `28000 → 401` 매핑이 비껴가
> `privateFetch`의 `/login` 리다이렉트가 조용히 깨진다 — 함수 본체 첫 줄에서 바로 raise하므로
> anon이 실제 데이터에 도달하는 일은 없다.

**5) `friend_code` 자동 생성 트리거 + 기존 유저 백필**

> 지금까지 이 컬럼을 채우는 주체가 아무데도 없어 **전부 null**이었다.

- `generate_friend_code()` — 4자-4자 형식(예: `7F3K-Q9XZ`). **헷갈리는 `0/O`, `1/I/L`을 알파벳에서 제외** (사람이 직접 불러주거나 타이핑하는 코드이므로)
- `set_friend_code()` + `trg_users_set_friend_code` 트리거 — `avatar_status_autocreate.sql`과 동일한 이유로 트리거 사용: "모든 유저는 friend_code를 정확히 하나 갖는다"는 불변식을 생성 경로와 무관하게 보장
- 기존 유저 백필 UPDATE (없는 것만 채움, 멱등)
- 백필 시 READ COMMITTED 문장 스냅샷 한계를 인지하고, 코드 공간(약 33⁸ ≈ 3.9조) 대비 대상 수가 작아 실질 위험이 없음을 주석으로 근거화. 겹치면 유니크 인덱스가 **조용히 성공하는 대신 에러로 드러나게** 함
- 트리거 전용 함수는 직접 실행 권한 회수

#### Route Handler 4개

| 경로                         | 메서드    | 파일                            |
| ---------------------------- | --------- | ------------------------------- |
| `/api/friends/my-code`       | GET       | `my-code/route.ts` (35줄)       |
| `/api/friends/search`        | GET       | `search/route.ts` (71줄)        |
| `/api/friends/requests`      | GET, POST | `requests/route.ts` (119줄)     |
| `/api/friends/requests/[id]` | PATCH     | `requests/[id]/route.ts` (64줄) |

**에러 매핑 설계** — 던진 메시지를 그대로 신뢰하지 않고 **SQLSTATE 코드로 매핑**:

```ts
const SEND_ERROR_MAP: Record<string, { status: number; message: string }> = {
  '22023': { status: 400, message: '자신에게는 친구 요청을 보낼 수 없습니다.' },
  PT409: { status: 409, message: '이미 친구이거나 대기 중인 요청이 있습니다.' },
};
```

> 원인 메시지가 바뀌어도 노출 문구를 route가 통제한다 (`avatar/actions.ts`의 `BUY_ERROR_MESSAGE`와 동일 규약).

**타입 안전성 처리** (주석):

> `Database` 타입 생성이 없어 supabase-js가 `rpc()` 반환 타입을 추론하지 못한다(`.returns()`가
> 신뢰할 수 없는 유니온 타입을 만든다). RPC 반환 shape를 직접 명시한 행 타입으로 받는다.

`my-code`는 DB 값을 그대로 믿지 않고 `MyFriendCodeSchema`로 **런타임 검증** (타입 단언 대신).

#### 스키마 — `src/schemas/friend.schema.ts` (65줄)

`SearchFriendsQuerySchema`로 검색어 최소 길이(2자)를 **Route Handler 단일 지점에서** 검증. DB 함수는 이 검증을 중복하지 않음.

#### 훅 5종 — `src/hooks/friends/`

| 훅                            | 특징                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------ |
| `use-my-friend-code`          | `useQuery`                                                                                       |
| `use-friend-search`           | `enabled: trimmed.length >= 2` 로 불필요 요청 차단                                               |
| `use-pending-friend-requests` | 배지 카운트 + 목록 겸용                                                                          |
| `use-send-friend-request`     | 성공 시 `friends.all` 전체 무효화 (검색 결과의 `requestStatus`와 받은 요청 목록 양쪽이 영향받음) |
| `use-respond-friend-request`  | 동일                                                                                             |

`queryKeys.friends`에 `myCode`/`search`/`requests` 팩토리 추가.

#### 화면 연동

- `FriendAddScreen.tsx` — 목데이터 제거, 실제 훅으로 검색/요청/코드 연동
- `FriendSearchResultCard.tsx` **신규 (52줄)** — 검색 결과 카드 (이전엔 렌더링 자체가 없었음)
- `FriendCodeCard.tsx` — 복사 버튼에 "복사됨" 상태 + 컬러 반전 트랜지션
- `MyPageScreen.tsx` — 친구 추가 배지를 `usePendingFriendRequests()`의 **실제 받은 요청 수**로 연동 (기존엔 mock 값 `2` 고정). 친구 랭킹은 미출시라 mock 유지
- `mocks/mypage-settings.mock.ts` — 미참조가 된 `MOCK_MY_FRIEND_CODE`, `MOCK_FRIEND_REQUESTS` 제거

#### 문서

`README.md` +163 / −105 — 기술 스택 표에 실사용 라이브러리 뱃지 반영(Shadcn/UI 등 미사용 항목 정리), 폴더 구조를 현재 구조(`schemas`/`hooks(friends,mypage)`/`docs`/`api`)로 갱신, 구현 완료된 오답노트·친구추가를 "MVP 이후 확장"에서 "포함 항목"으로 이동, 레퍼런스에 말해보카(epop.ai) 추가.

---

### 18) `bac5b41` — [Refactor] 마이페이지 QA 리팩토링 (#107) (2026-07-23)

QA 피드백 4건을 반영.

**① 오답노트 재풀이 제출 시 라우팅 경합 수정**

- 정답 시 복습 완료 mutation이 끝나기 전엔 다음/제출 버튼을 로딩 상태로 차단
- `onSuccess`에서 `invalidateQueries`의 **Promise를 반환**해 mutation의 settle 시점 자체가 캐시 무효화 완료를 포함하게 함

  > 그렇지 않으면 화면 전환이 무효화보다 먼저 끝나 목록이 새로고침 전까지 예전 상태로 보이는 경합이 생긴다.

- 문제→문제, 결과→목록 전환을 `push` 대신 **`replace`** 로 변경 → 배치 도중 뒤로가기 시 이미 답한 문제로 되돌아가지 않게 함

**② 학습 통계 차트 애니메이션**

`motion.div`로 막대별 순차 딜레이 fill-up 애니메이션 적용.

**③ `prefers-reduced-motion` 반영**

접근성 — 모션 감소 설정 시 애니메이션 비활성화.

**④ 마이페이지 아바타 이미지 LCP 최적화**

- `AvatarRing`의 fill 이미지에 `sizes` 추가 (고정 픽셀 크기 기준)
- `priority` prop을 신규로 받게 하고, **실제로 LCP에 잡히는 마이페이지 `ProfileSection`에만** 적용
  - 다른 사용처는 `useHero`라 이 `Image` 브랜치를 타지 않거나 모달/테스트 페이지라 제외

---

### 19) `80b5dd9` — chore: update readme logo (2026-08-01)

`docs/images/logo.png` 제거 → `docs/images/menhering-logo.svg`(벡터)로 교체, README 참조 갱신.

---

## 4. 도메인별 산출물 인벤토리

### 4-1. 서버/API 인프라 (팀 전체가 사용)

```
src/app/providers.tsx                    TanStack Query Provider + queryRetry 전략
src/lib/api-client.ts                    coreFetch / publicFetch / privateFetch
src/lib/api-error.ts                     ApiError 클래스 + toErrorResult()
src/lib/api-response.ts                  toSuccessResult()
src/lib/query-keys.ts                    도메인별 query key factory
src/schemas/api-response.schema.ts       ApiResponseSchema / ErrorResponseSchema
src/schemas/health.schema.ts             헬스체크 스키마
src/app/api/health/route.ts              레퍼런스 Route Handler
src/hooks/health/use-health-check.ts     레퍼런스 훅
src/proxy.ts                             Supabase 세션 기반 라우트 보호
```

### 4-2. 오답노트 도메인

```
[API]
src/app/api/wrong-note/route.ts             GET(커서 페이지네이션) / POST(오답 기록)
src/app/api/wrong-note/[id]/route.ts        GET(단건) / PATCH(복습완료+보상 RPC)

[스키마·타입·상태]
src/schemas/wrong-note.schema.ts            DTO 7종 + enum 3종
src/types/wrong-note/{model,db,index}.ts
src/stores/wrong-note-store.ts              배치 풀이 상태 + 보상 누적
src/constants/wrong-note.ts                 과목 라벨 색상 12종

[훅]
src/hooks/wrong-note/use-wrong-note-list.ts          useInfiniteQuery
src/hooks/wrong-note/use-wrong-note-item.ts
src/hooks/wrong-note/use-record-wrong-answer.ts
src/hooks/wrong-note/use-mark-wrong-note-reviewed.ts

[유틸]
src/lib/wrong-note/build-wrong-note-options.ts
src/lib/date/format-relative-time.ts

[컴포넌트 — 16개]
src/components/wrong-note/list/     5개
src/components/wrong-note/detail/   5개
src/components/wrong-note/result/   4개
src/components/wrong-note/          2개 (AnswerMark, SubjectTags)

[라우트]
src/app/mypage/wrong-note/page.tsx
src/app/mypage/wrong-note/[id]/page.tsx
src/app/mypage/wrong-note/result/page.tsx

[DB]
supabase/migrations/20260719120000_wrong_note_review_reward.sql

[문서]
docs/api/wrong-note.md   (315줄)
```

### 4-3. 마이페이지 도메인

```
[API]  src/app/api/mypage/route.ts
[스키마] src/schemas/mypage.schema.ts
[타입]  src/types/mypage/{model,settings,index}.ts
[훅]   src/hooks/mypage/use-mypage-summary.ts
[유틸]  src/lib/level.ts, src/lib/date/kst.ts
[상수]  src/constants/mypage-settings.ts, src/constants/mood.ts
[컴포넌트 — 14개]
  mypage/            MyPageScreen, ProfileSection, LearningStatsSection,
                     StatCard, FriendsSection, MenuRow, IconSlot
  mypage/settings/   SettingsScreen, SettingsToggleRow, SettingsInfoRow, FontSizeControl
  mypage/logout/     LogoutSheet
  common/            AvatarRing, gauge-constants (quiz→common 이동)
[라우트] src/app/mypage/{page,settings,friends/add}.tsx + layout 2개
[문서]  docs/api/mypage.md (131줄)
```

### 4-4. 친구 기능

```
[API]  src/app/api/friends/{my-code,search,requests,requests/[id]}/route.ts
[스키마] src/schemas/friend.schema.ts
[훅]   src/hooks/friends/use-{my-friend-code,friend-search,pending-friend-requests,
                             send-friend-request,respond-friend-request}.ts
[컴포넌트] mypage/friends/{FriendAddScreen,FriendCodeCard,FriendRequestCard,
                          FriendSearchInput,FriendSearchResultCard}.tsx
[DB]   supabase/migrations/20260721120000_friend_add_screen.sql  (RPC 5 + RLS + 트리거)
```

### 4-5. 인증

```
src/hooks/auth/use-logout.ts
```

### 4-6. PWA / 빌드 · 배포

```
src/app/manifest.ts                  Web App Manifest
src/app/sw.ts                        서비스워커 (캐싱 + push + notificationclick)
src/app/serwist/[path]/route.ts      서비스워커 동적 서빙 route handler
src/app/~offline/page.tsx            오프라인 폴백
public/icons/icon-{192,512}.png
next.config.ts                       withSerwist 래핑
eslint.config.mjs                    manifest.ts default export 예외
.github/workflows/ci.yml             Lint · Type · Format
.github/workflows/security.yml       npm audit (주간 cron 포함)
.husky/{pre-commit,commit-msg}
commitlint.config.mjs
```

### 4-7. 문서

```
README.md                                 프로젝트 소개·팀·기술스택·폴더구조·데이터모델
docs/convention/README.md                 팀 컨벤션 통합 문서 (238줄)
docs/api/wrong-note.md                    오답노트 API 명세 (315줄)
docs/api/mypage.md                        마이페이지 API 명세 (131줄)
docs/images/menhering-logo.svg
.agents/api-convention/SKILLS.md          API/서버 상태 컨벤션 (신규 작성)
.agents/{code-style,structure,supabase}-convention/SKILLS.md   (보강)
.agents/README.md
```

---

## 5. 해결한 주요 기술 문제 모음

| #   | 문제                                                  | 원인                                                                                                                                            | 해결                                                                                                  |
| --- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1   | **친구 요청 TOCTOU 경합**                             | `send_friend_request`가 SELECT로 확인 후 INSERT. 두 사람이 동시에 서로에게 요청 시 양쪽 다 통과                                                 | `least/greatest` 기반 `friends_pair_key` 유니크 인덱스 추가 → INSERT 시도 자체의 원자성으로 판정      |
| 2   | **`friends` RLS로 검증 우회 가능**                    | `with_check` 없는 UPDATE 정책 → 요청 발신자가 자기 요청을 자기가 수락 가능. INSERT 정책이 status 미검사 → '대기중' 건너뛰고 즉시 친구 생성 가능 | 기존 정책 8개 제거, select 1개만 남기고 쓰기는 전부 `security definer` RPC로 강제                     |
| 3   | **복습 보상 중복 지급 위험**                          | 상태 전환과 보상 지급이 분리되면 동시 요청 시 중복                                                                                              | 단일 RPC로 통합 + `UPDATE ... WHERE review_status='미복습'` + `ROW_COUNT`로 원자 판정                 |
| 4   | **친구 요청 이중 수락/거절**                          | SELECT 후 별도 UPDATE 구조                                                                                                                      | `WHERE status='대기중'`을 UPDATE 절에 직접 삽입                                                       |
| 5   | **Next 16 turbopack에서 PWA 미작동**                  | `ducanh2912/next-pwa`가 webpack 플러그인 전용                                                                                                   | `@serwist/turbopack` + route handler 동적 서빙 방식으로 전환                                          |
| 6   | **dev 모드 `/login` 500 에러**                        | `SerwistProvider`의 `/serwist/sw.js` fetch와 페이지 컴파일이 turbopack 온디맨드 캐시(단일 write)에서 경합 → ENOENT                              | `disable` prop으로 프로덕션에서만 서비스워커 등록                                                     |
| 7   | **오프라인 폴백에 로그인 페이지가 캐싱됨**            | `/~offline`이 proxy 가드에 걸려 `/login`으로 리다이렉트된 응답이 캐싱                                                                           | `proxy.ts`의 `PUBLIC_PATHS`/`PUBLIC_PREFIXES`에 `/~offline`, `/manifest.webmanifest`, `/serwist` 등록 |
| 8   | **CI `npm ci` 실패**                                  | 로컬 npm 11로 설치/제거 반복 → lock file에 `@swc/helpers` 불일치                                                                                | lock file 재생성 후 로컬에서 `npm ci`로 재현·검증                                                     |
| 9   | **4xx 재시도 가드가 조용히 죽어 있음**                | `ApiError`를 필드 존재 여부로 덕타이핑 → 필드명 불일치(`statusCode` vs `status`)가 타입 검사를 통과                                             | `instanceof ApiError`로 판별하도록 변경                                                               |
| 10  | **오답노트 제출 후 목록이 옛 상태로 보임**            | 화면 전환이 `invalidateQueries`보다 먼저 완료                                                                                                   | `onSuccess`에서 무효화 Promise를 반환해 mutation settle에 포함                                        |
| 11  | **배치 재풀이 중 뒤로가기 시 답한 문제 재노출**       | `router.push`로 히스토리 누적                                                                                                                   | `router.replace`로 전환                                                                               |
| 12  | **일시적 Supabase 장애가 로그인 유저를 로그아웃시킴** | 인증 확인 실패를 곧바로 미인증으로 간주                                                                                                         | `authCheckFailed` 분기 추가 — 확인 실패 시 통과시키고 RLS에 위임                                      |
| 13  | **정적 자산마다 세션 확인 네트워크 호출**             | proxy `matcher`가 모든 경로 매칭                                                                                                                | `_next/static`, `live2d/`, 이미지·폰트·오디오·`moc3` 확장자를 matcher에서 제외                        |
| 14  | **주간 차트 막대가 거의 안 보임**                     | 평균 집계 + 0~100 고정 스케일 → 데이터가 적어 0 근처로 뭉개짐                                                                                   | 합계 집계로 변경                                                                                      |
| 15  | **오답노트 목록 N+1 쿼리**                            | 항목마다 question 조회                                                                                                                          | `question_id` 유니크화 → `.in()` 단일 쿼리 → `Map` 조인                                               |
| 16  | **레벨 표시가 실제 XP와 어긋날 위험**                 | 레벨을 컬럼으로 저장하면 XP 갱신 지점마다 동기화 필요                                                                                           | `calc_character_level(xp)` 계산 함수로 통일, 저장하지 않음                                            |
| 17  | **`friend_code`가 전부 null**                         | 컬럼은 있으나 채우는 주체가 없었음                                                                                                              | 생성 트리거 + 기존 유저 백필(멱등) + 유니크 인덱스                                                    |
| 18  | **마이그레이션 미반영 시 404로 오인**                 | RPC 부재를 "리소스 없음"으로 처리                                                                                                               | `PGRST202`/`42883`을 500 + 전용 메시지로 분기                                                         |
| 19  | **마이페이지 아바타 LCP 지연**                        | fill 이미지에 `sizes`/`priority` 없음                                                                                                           | `sizes` 추가 + 실제 LCP 대상(`ProfileSection`)에만 `priority` 적용                                    |

---

## 6. 코드 컨벤션 준수 기록

작업 전반에서 팀 컨벤션(`.agents/`)을 준수했으며, 일부는 직접 작성했습니다.

| 규칙                                         | 준수 사례                                                                                             |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `export function` 사용 (default export 지양) | 모든 컴포넌트·훅·유틸. Next 예약 파일(`page`/`layout`/`manifest`)만 예외 처리 후 ESLint에 명시        |
| `any` 금지                                   | RPC 반환처럼 타입 추론이 안 되는 지점도 `any` 대신 명시적 행 인터페이스(`FriendCandidateRow` 등) 정의 |
| 타입 단언(`as`) 최소화                       | "불필요한 타입 단언(as) 제거 및 옵셔널 필드 정합성 수정" 커밋으로 원본 타입 정의를 먼저 수정          |
| 인라인 스타일 금지                           | Tailwind CSS + 디자인 토큰(`globals.css`)만 사용                                                      |
| 커밋 컨벤션 `유형: 상세설명 (#이슈번호)`     | 19건 전부 준수 + `commitlint`로 도구 강제                                                             |
| 브랜치 → PR → squash 머지                    | 전 작업이 이슈 기반 PR로 진행 (CodeRabbit 리뷰 반영 커밋 다수)                                        |
| `schemas/`를 단일 소스로 `z.infer` 파생      | `wrong-note`/`mypage`/`friend` 스키마 전부 해당. `types/`에 중복 정의하지 않음                        |
| 복잡한 로직에 의도/근거 주석                 | SQL 마이그레이션, proxy, providers, mypage route 등에 결정 근거를 상세히 기록                         |

---

## 7. 기여 통계 요약

**파일 유형별 신규 생성 (112개)**

| 유형                                                                  | 개수    |
| --------------------------------------------------------------------- | ------- |
| 컴포넌트 (`src/components/**/*.tsx`)                                  | 34      |
| App Router 파일 (`page`/`layout`/`route`/`manifest`/`sw`/`providers`) | 22      |
| 유틸·상수·스토어·목데이터 (`lib`/`constants`/`stores`/`mocks`)        | 16      |
| 훅 (`use-*.ts`)                                                       | 12      |
| 스키마 / 타입 (`schemas`/`types`)                                     | 11      |
| 설정 (CI·husky·commitlint·gitignore)                                  | 6       |
| 문서 (`.md`)                                                          | 5       |
| 에셋 (png/svg)                                                        | 4       |
| DB 마이그레이션 (`.sql`)                                              | 2       |
| **합계**                                                              | **112** |

**커밋 유형 분포**

```
feat      9건  ████████████████████
chore     5건  ███████████
init      2건  ████
docs      1건  ██
style     1건  ██
refactor  1건  ██
```

**변경량 상위 파일 (churn = 추가 + 삭제, lock 파일 제외)**

| 라인 | 파일                                                         |
| ---- | ------------------------------------------------------------ |
| 391  | `README.md`                                                  |
| 389  | `supabase/migrations/20260721120000_friend_add_screen.sql`   |
| 315  | `docs/api/wrong-note.md`                                     |
| 266  | `src/components/mypage/MyPageScreen.tsx`                     |
| 243  | `src/app/api/wrong-note/route.ts`                            |
| 238  | `docs/convention/README.md`                                  |
| 216  | `src/components/mypage/logout/LogoutSheet.tsx`               |
| 216  | `src/app/globals.css`                                        |
| 211  | `src/app/api/wrong-note/[id]/route.ts`                       |
| 209  | `src/components/mypage/LearningStatsSection.tsx`             |
| 186  | `src/components/wrong-note/detail/WrongNoteDetailScreen.tsx` |
| 169  | `.agents/api-convention/SKILLS.md`                           |
| 160  | `src/app/api/mypage/route.ts`                                |

---

## 8. 재현 방법

이 문서의 데이터는 아래 명령으로 재생성할 수 있습니다.

```bash
# 커밋 목록 + 전체 메시지
git log --author="seongmin36" --author="조성민" --author="whtjdals3625" \
  --pretty=format:'%h|%ad|%s%n%b' --date=iso --all

# 커밋별 파일 변경 통계
git log --author="seongmin36" --author="조성민" --author="whtjdals3625" \
  --stat --all

# 총 변경량
git log --author="seongmin36" --author="조성민" --author="whtjdals3625" \
  --pretty=tformat: --numstat --all \
  | awk '{add+=$1; del+=$2} END {printf "+%d / -%d\n", add, del}'

# 신규 생성 파일 목록
git log --author="seongmin36" --author="조성민" --author="whtjdals3625" \
  --diff-filter=A --name-only --pretty=tformat: --all | sort -u
```

> 참고: 이 저장소는 **squash 머지**를 사용하므로, 커밋 1건이 실제로는 여러 개의 세부 커밋(PR 내 작업 단위)을 담고 있습니다. 본문의 "세부 커밋" 항목이 그 원본 단위입니다.
