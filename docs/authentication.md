# 인증 플로우

이 문서는 애플리케이션의 인증 아키텍처를 설명합니다.

## 개요

현재 프로젝트는 NextAuth.js 기반 인증을 사용할 예정입니다.

## 인증 플로우

1. 사용자가 로그인 페이지(`/login`)에 접속
2. 이메일/비밀번호 또는 OAuth 제공자(Google 등)로 인증
3. 세션 토큰이 쿠키에 저장
4. 보호된 라우트는 미들웨어에서 세션 검증

## 보호된 라우트

- `/account/**`: 사용자 계정 페이지
- `/checkout`: 결제 페이지
- `/app/api/orders`: 주문 API (인증 필요)

## 미들웨어

`middleware.ts`에서 Next.js 미들웨어를 통해 보호된 라우트 접근을 제어합니다.

## 환경 변수

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_here
```
