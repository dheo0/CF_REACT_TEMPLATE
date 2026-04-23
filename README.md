# CF React Template

Next.js 14 App Router 기반의 공통 UI 컴포넌트 라이브러리입니다.  
Tailwind CSS, Zustand, Storybook을 활용하며 전자상거래 및 웹진 형태의 서비스에 최적화되어 있습니다.

## 기술 스택

| 항목 | 버전 |
|------|------|
| Next.js | 14 (App Router) |
| React | 18 |
| TypeScript | 5 |
| Tailwind CSS | 3 |
| Zustand | 5 |
| Storybook | 10 |
| Prisma | 7 |
| Stripe | 22 |

## 시작하기

```bash
# 패키지 설치
npm install

# 개발 서버 실행 (http://localhost:3000)
npm run dev

# Storybook 실행 (http://localhost:6006)
npm run storybook

# 테스트 실행
npm run test

# E2E 테스트 실행
npm run test:e2e

# DB 마이그레이션
npm run db:migrate
```

---

## 컴포넌트 목록

### Form 입력 (`components/ui/`)

#### CFInput
텍스트 입력 컴포넌트. 글자수 제한, 유효성 검사, 경고 메시지를 지원합니다.

```tsx
import { CFInput } from "@/components/ui";
import { koreanOnly, combine, minLength } from "@/lib/validators/inputValidators";

<CFInput placeholder="이름을 입력하세요" />
<CFInput maxLength={20} />
<CFInput errorMessage="필수 입력 항목입니다." />
<CFInput validator={koreanOnly} />
<CFInput validator={combine(koreanOnly, minLength(2))} maxLength={10} />
```

| prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `inputType` | `string` | `"text"` | input type 속성 |
| `defaultValue` | `string` | `""` | 초기값 |
| `placeholder` | `string` | `"placeholder"` | 플레이스홀더 |
| `maxLength` | `number` | — | 최대 글자수 (카운터 표시) |
| `errorMessage` | `string` | — | 외부 오류 메시지 |
| `validator` | `InputValidator \| InputValidator[]` | — | 유효성 검사기 |

---

#### CFButton
4가지 variant와 3가지 size를 지원하는 버튼 컴포넌트입니다.

```tsx
import { CFButton } from "@/components/ui";

<CFButton variant="primary">확인</CFButton>
<CFButton variant="danger" loading>삭제 중</CFButton>
<CFButton size="sm" disabled>비활성화</CFButton>
```

| prop | 타입 | 기본값 |
|------|------|--------|
| `variant` | `"primary" \| "secondary" \| "danger" \| "ghost"` | `"primary"` |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `loading` | `boolean` | `false` |

---

#### CFSelect
옵션 배열 방식의 드롭다운 컴포넌트입니다.

```tsx
import { CFSelect } from "@/components/ui";

<CFSelect
  options={[{ label: "S", value: "S" }, { label: "M", value: "M" }]}
  placeholder="사이즈 선택"
  onChange={(value) => console.log(value)}
/>
```

---

#### CFTextarea
여러 줄 텍스트 입력 컴포넌트입니다.

```tsx
import { CFTextarea } from "@/components/ui";

<CFTextarea placeholder="내용을 입력하세요" rows={5} />
```

---

#### CFCheckbox
라벨 일체형 체크박스 컴포넌트입니다.

```tsx
import { CFCheckbox } from "@/components/ui";

<CFCheckbox label="이용약관에 동의합니다" onChange={(checked) => console.log(checked)} />
```

---

#### CFRadio
아이폰 스타일 토글 스위치 컴포넌트입니다.

```tsx
import { CFRadio } from "@/components/ui";

<CFRadio label="알림 설정" checked={checked} onChange={setChecked} />
```

---

### Feedback / 상태 (`components/ui/`)

#### CFBadge
5가지 상태 색상을 지원하는 뱃지 컴포넌트입니다.

```tsx
import { CFBadge } from "@/components/ui";

<CFBadge variant="success">결제완료</CFBadge>
<CFBadge variant="danger">품절</CFBadge>
<CFBadge variant="warning">배송준비중</CFBadge>
<CFBadge variant="info">신상품</CFBadge>
```

---

#### CFLoading
로딩 스피너 컴포넌트입니다. 전체 화면 오버레이를 지원합니다.

```tsx
import { CFLoading } from "@/components/ui";

<CFLoading size="md" />
<CFLoading size="lg" fullScreen />
```

---

#### CFToast
Zustand 스토어 기반 토스트 알림 컴포넌트입니다. 3초 후 자동 소멸됩니다.

```tsx
// 레이아웃에 CFToast 배치
import { CFToast } from "@/components/ui";
<CFToast />

// 어디서든 호출
import { useToastStore } from "@/lib/store/toast";
const { push } = useToastStore();
push("장바구니에 담겼습니다.", "success");
push("결제 실패", "error");
```

---

### Layout / 데이터 (`components/ui/`)

#### CFModal
ESC 키 닫기, footer 슬롯, onConfirm 콜백을 지원하는 모달 컴포넌트입니다.

```tsx
import { CFModal } from "@/components/ui";

<CFModal
  open={open}
  title="주문 취소"
  onClose={() => setOpen(false)}
  onConfirm={() => { console.log("confirmed"); setOpen(false); }}
>
  <p>정말 취소하시겠습니까?</p>
</CFModal>
```

---

#### CFCard
title 슬롯을 지원하는 카드 컨테이너입니다.

```tsx
import { CFCard } from "@/components/ui";

<CFCard title="주문 정보">
  <p>내용</p>
</CFCard>
```

---

#### CFTable
Generic 타입과 커스텀 render 함수를 지원하는 테이블 컴포넌트입니다.

```tsx
import { CFTable } from "@/components/ui";

<CFTable
  columns={[
    { key: "name", header: "상품명" },
    { key: "price", header: "가격", render: (v) => `₩${Number(v).toLocaleString()}` },
  ]}
  data={products}
  emptyMessage="상품이 없습니다."
/>
```

---

#### CFPagination
전체 건수와 페이지 크기 기반의 페이지네이션 컴포넌트입니다.

```tsx
import { CFPagination } from "@/components/ui";

<CFPagination current={page} total={100} pageSize={10} onChange={setPage} />
```

---

### Utils (`components/ui/utils/`)

#### CFDatePicker
input 포커스 시 달력이 표시되는 날짜 선택 컴포넌트입니다.

```tsx
import { CFDatePicker } from "@/components/ui/utils";

<CFDatePicker
  format="YYYY-MM-DD"
  onChange={(date) => console.log(date)}
  minDate={new Date()}       // 오늘 이전 선택 불가
  maxDate={new Date(2025, 11, 31)}
/>
```

| prop | 타입 | 기본값 |
|------|------|--------|
| `format` | `"YYYY-MM-DD" \| "YYYYMMDD" \| "YYYY.MM.DD"` | `"YYYY-MM-DD"` |
| `minDate` | `Date` | — |
| `maxDate` | `Date` | — |

---

#### CFTabs
언더라인 탭 네비게이션 컴포넌트입니다.

```tsx
import { CFTabs } from "@/components/ui/utils";

<CFTabs
  items={[
    { key: "info", label: "상품 정보", children: <div>내용</div> },
    { key: "review", label: "리뷰", children: <div>리뷰</div>, disabled: false },
  ]}
/>
```

---

#### CFAccordion
슬라이드 애니메이션 아코디언 컴포넌트입니다. 단일/복수 열기 모드를 지원합니다.

```tsx
import { CFAccordion } from "@/components/ui/utils";

<CFAccordion
  multiple
  items={[
    { key: "1", title: "배송 안내", children: <p>내용</p> },
    { key: "2", title: "교환/반품", children: <p>내용</p> },
  ]}
/>
```

---

#### CFTooltip
4방향 툴팁 컴포넌트입니다. 화살표 포함, 호버 시 표시됩니다.

```tsx
import { CFTooltip } from "@/components/ui/utils";

<CFTooltip content="설명 텍스트" position="top">
  <CFButton>버튼</CFButton>
</CFTooltip>
```

---

#### CFSlider
범위 슬라이더 컴포넌트입니다. 레이블과 현재값 표시를 지원합니다.

```tsx
import { CFSlider } from "@/components/ui/utils";

<CFSlider label="가격" min={0} max={100000} step={1000} defaultValue={50000} onChange={setPrice} />
```

---

#### CFImageSlider
이미지 캐러셀 컴포넌트입니다. 자동 재생, 재생/정지 버튼, 스와이프, 키보드 탐색을 지원합니다.

```tsx
import { CFImageSlider } from "@/components/ui/utils";

<CFImageSlider
  images={[
    { src: "/img1.jpg", alt: "이미지1", caption: "캡션" },
    { src: "/img2.jpg", alt: "이미지2" },
  ]}
  autoPlay
  interval={3000}
  showControls
  showDots
  showArrows
  height="400px"
/>
```

---

### Lists (`components/ui/lists/`)

#### CFProductGrid
상품 그리드 리스트 컴포넌트입니다. 할인율 자동 계산, 별점, 배지를 지원합니다.

```tsx
import { CFProductGrid } from "@/components/ui/lists";

<CFProductGrid
  products={products}
  columns={3}
  onClickProduct={(product) => router.push(`/products/${product.id}`)}
/>
```

---

#### CFRankingList
인기 상품 순위 리스트 컴포넌트입니다. 상승/하락/유지/NEW 트렌드를 표시합니다.

```tsx
import { CFRankingList } from "@/components/ui/lists";

<CFRankingList items={rankingItems} onClickItem={(item) => console.log(item)} />
```

---

#### CFArticleList
웹진 기사 목록 컴포넌트입니다. 리스트 뷰와 그리드 뷰를 전환할 수 있습니다.

```tsx
import { CFArticleList } from "@/components/ui/lists";

<CFArticleList articles={articles} view="grid" columns={2} />
<CFArticleList articles={articles} view="list" />
```

---

#### CFReviewList
상품 리뷰 목록 컴포넌트입니다. 별점 분포 요약 차트와 구매인증 배지를 지원합니다.

```tsx
import { CFReviewList } from "@/components/ui/lists";

<CFReviewList reviews={reviews} showProductName />
```

---

### Editor (`components/ui/editor/`)

Toast UI Editor 기반의 마크다운 에디터입니다. SSR 비활성화(`next/dynamic`)로 처리됩니다.

```tsx
import { CFEditor, CFEditorViewer } from "@/components/ui/editor";

// 에디터
<CFEditor value={markdown} height="400px" onChange={setMarkdown} />

// 뷰어 (저장된 콘텐츠 표시)
<CFEditorViewer value={markdown} />
```

---

## Validator (`lib/validators/inputValidators.ts`)

CFInput의 `validator` prop에 사용할 수 있는 유효성 검사기 모음입니다.

| validator | 동작 | 타입 |
|-----------|------|------|
| `koreanOnly` | 한글 외 문자 즉시 제거 | filter |
| `numberOnly` | 숫자 외 문자 즉시 제거 | filter |
| `koreanEnglishOnly` | 한글·영문 외 문자 즉시 제거 | filter |
| `required` | 빈 값 오류 메시지 | validate |
| `minLength(n)` | n자 미만 오류 메시지 | validate |
| `email` | 이메일 형식 오류 메시지 | validate |
| `combine(...validators)` | 여러 validator 조합 | filter + validate |

```ts
import { koreanOnly, combine, minLength } from "@/lib/validators/inputValidators";

// 한글만 입력 + 최소 2자 검사
<CFInput validator={combine(koreanOnly, minLength(2))} maxLength={10} />
```

---

## 디렉토리 구조

```
components/
└── ui/
    ├── CFInput.tsx          # 텍스트 입력
    ├── CFButton.tsx         # 버튼
    ├── CFSelect.tsx         # 드롭다운
    ├── CFTextarea.tsx       # 텍스트 영역
    ├── CFCheckbox.tsx       # 체크박스
    ├── CFRadio.tsx          # 토글 스위치
    ├── CFBadge.tsx          # 뱃지
    ├── CFLoading.tsx        # 로딩 스피너
    ├── CFToast.tsx          # 토스트 알림
    ├── CFModal.tsx          # 모달
    ├── CFCard.tsx           # 카드
    ├── CFTable.tsx          # 테이블
    ├── CFPagination.tsx     # 페이지네이션
    ├── index.ts
    ├── utils/
    │   ├── CFDatePicker.tsx # 날짜 선택기
    │   ├── CFTabs.tsx       # 탭
    │   ├── CFAccordion.tsx  # 아코디언
    │   ├── CFTooltip.tsx    # 툴팁
    │   ├── CFSlider.tsx     # 슬라이더
    │   ├── CFImageSlider.tsx# 이미지 슬라이더
    │   └── index.ts
    ├── lists/
    │   ├── CFProductGrid.tsx  # 상품 그리드
    │   ├── CFRankingList.tsx  # 순위 리스트
    │   ├── CFArticleList.tsx  # 기사 목록
    │   ├── CFReviewList.tsx   # 리뷰 목록
    │   └── index.ts
    └── editor/
        ├── CFEditor.tsx       # 마크다운 에디터
        ├── CFEditorViewer.tsx # 마크다운 뷰어
        └── index.ts

lib/
├── validators/
│   └── inputValidators.ts   # 입력 유효성 검사기
└── store/
    ├── cart.ts              # 장바구니 Zustand 스토어
    └── toast.ts             # 토스트 Zustand 스토어
```

---

## 코드 컨벤션

- TypeScript strict 모드 사용, `any` 타입 금지
- `default export` 대신 `named export` 사용
- CSS: Tailwind 유틸리티 클래스만 사용
- 상태관리: Zustand 사용
- 컴포넌트 파일명: `CF` 접두사 + PascalCase
