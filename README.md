# BUS-LIVE-WEB

Bruno API TypeScript 테스트 프로젝트

## 프로젝트 구조

```
BUS-LIVE-WEB/
├── bruno/                    # Bruno API 컬렉션
│   ├── auth/                # 인증 관련 API
│   ├── boards/              # 게시판 API
│   ├── community/           # 커뮤니티 API
│   ├── mentor/              # 멘토 API
│   ├── university/          # 대학교 API
│   └── environments/        # 환경 변수
├── src/
│   ├── api/                 # 자동 생성된 API hooks (bruno-api-typescript)
│   ├── app/                 # Next.js App Router
│   ├── lib/                 # 라이브러리 설정
│   └── utils/              # 유틸리티 함수
└── package.json
```

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. Bruno API에서 TypeScript Hooks 생성

```bash
npm run api:hooks
```

이 명령어는 `bruno/` 폴더의 `.bru` 파일들을 분석하여 `src/api/` 폴더에 TypeScript hooks를 자동 생성합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

## Bruno API 스크립트

- `npm run api:generate` - OpenAPI 스펙 생성
- `npm run api:diff` - API 변경사항 감지
- `npm run api:changelog` - 변경사항 문서화
- `npm run api:hooks` - React Query hooks 생성

## 생성된 API Hooks 사용 예시

```typescript
import { useLogin } from '@/api/auth';

function LoginForm() {
  const { mutate: login, isPending } = useLogin();

  const handleSubmit = (data: { email: string; password: string }) => {
    login(data, {
      onSuccess: (response) => {
        console.log('로그인 성공:', response);
      },
      onError: (error) => {
        console.error('로그인 실패:', error);
      },
    });
  };

  return (
    // ... form JSX
  );
}
```

## Bruno API 컬렉션 추가하기

1. `bruno/` 폴더에서 적절한 카테고리 선택 또는 생성
2. `.bru` 파일 생성
3. `docs` 섹션에 응답 예시 JSON 추가 (TypeScript 타입 추론에 필요)
4. `npm run api:hooks` 실행하여 hooks 재생성

## 기술 스택

- **Next.js 14** - React 프레임워크
- **TypeScript** - 타입 안정성
- **React Query** - 서버 상태 관리
- **Axios** - HTTP 클라이언트
- **Bruno API TypeScript** - API 컬렉션 → TypeScript 자동 생성

## 참고 프로젝트 구조

본 프로젝트는 solid-connect-web 프로젝트의 폴더 구조를 참고하여 작성되었습니다.
