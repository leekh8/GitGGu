![header](https://capsule-render.vercel.app/api?type=waving&color=auto&height=120&section=header&text=GitGGu&fontSize=70)

# GitGGu — GitHub Decoration Editor

> A web editor that turns plain Markdown into a decorated GitHub profile / README — point-and-click instead of hand-writing badge URLs and layout.

## Why

Dressing up a GitHub profile or repo README means hand-assembling capsule-render banners, shields.io badges, stat cards, and table layouts by hand — tedious and easy to get wrong. GitGGu makes that **accessible to everyone** through a friendly editor: compose visually, get clean Markdown out.

## Status

🔵 **Prototype** — frontend-first. The React editor is functional: **live Markdown preview**, a widget gallery (banners / badges / stat cards), **cursor-aware formatting** (wrap selection / insert at caret), **localStorage autosave**, a **GitHub-username field** that auto-fills `YOUR_ID`/`YOUR_NAME` in inserted widgets, plus **copy** and **download (.md)**. The backend / persistence layer below is planned, not yet wired.

## Stack

**Implemented (`frontend/`)**
- React 18, React Router 6, styled-components
- **Vite 5** (migrated from CRA on 2026-07-13), Vitest + Testing Library

**Planned**
- Backend: Node.js · Express · GraphQL
- DB: MongoDB / Mongoose
- Markdown parsing: marked.js
- Deploy: Docker · Nginx · GCP

## Structure

```
frontend/   React editor (components, pages, assets)
docs/        design notes
```

## Roadmap

- [x] Live Markdown preview alongside the editor
- [x] Template / widget gallery (capsule-render banners, shields badges, stat cards)
- [x] Copy-to-clipboard of the generated Markdown
- [x] Export / download the generated Markdown as a file
- [x] Cursor-aware formatting (wrap selection / insert at caret) + autosave + username auto-fill
- [ ] Wire the planned backend for saving & sharing layouts
- [ ] Dark-mode preview (GitHub dark theme)

## Changelog

### 2026-12-23 프리뷰 XSS 수정, 표 지원, 보안 헤더
- 프리뷰 XSS 수정: 따옴표를 escape 하지 않아 `![x](x"onerror="alert(1))` 가 `onerror` 속성이 붙은 이미지로 그려졌고, `[x](javascript:...)` 링크도 그대로 나갔다. 이제 따옴표까지 escape 하고, 링크와 이미지 주소는 http, https, mailto, 상대 경로만 남긴다(그 밖은 `#`). 새 창 링크에 `rel="noopener noreferrer"`
- GitHub 표 문법(`| a | b |` + `|---|---|`, 앞뒤 `|` 생략, `\|`, 정렬) 프리뷰 지원. Projects 위젯이 표인데 프리뷰에서는 글자로 나오던 것을 고쳤다
- 인라인 변환 순서 수정: 주소 안의 `*b*` 가 `<em>` 으로 바뀌어 이미지 주소가 깨졌고, 백틱 안의 이미지 문법이 실제 이미지로 그려졌다. 배지 링크(`[![badge](src)](href)`)도 이제 그려진다
- 코드블록 자리표시자에 쓰던 NUL 문자를 소스에서 escape 로 바꿨다(파일이 바이너리로 잡혀 diff 가 안 보였다)
- GitHub 아이디 칸은 영문, 숫자, 하이픈 39자만 받는다(위젯 URL 쿼리가 깨지지 않게)
- `localStorage` 예외(사생활 보호 모드, 용량 초과)에서도 편집기가 멈추지 않는다
- `vercel.json` 에 CSP(`script-src 'self'`, 위젯 이미지용 `img-src https:`), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` 추가
- GitHub Actions 로 `npm test`, `npm run build` 실행. 마크다운 변환기 테스트 추가

### 2026-07-13 — 에디터 UX 개선 + dead code 정리
- **커서 인식 서식**: 툴바 버튼이 항상 문서 끝에 붙던 것 → 선택 영역 감싸기(B/I/코드/링크) + 커서 위치 블록 삽입(H1/H2/목록/위젯)
- **자동저장**: localStorage에 초안·아이디 저장 → 새로고침해도 유지
- **GitHub 아이디 필드**: 입력 시 위젯의 `YOUR_ID`/`YOUR_NAME` 자동 치환
- **다운로드(.md)** 버튼 + 버튼 `:focus-visible` 접근성
- 미사용 컴포넌트 4개(Header/Footer/Logo/MainPage) 제거 — App은 Editor만 렌더
- 검증: dev 서버 라이브 — 선택 감싸기·아이디 치환·다운로드·자동저장 4/4 PASS, 빌드 통과

### 2026-07-13 — CRA → Vite 현대화
- 빌드/개발 서버 `react-scripts` → **Vite 5**, 테스트 러너 → **Vitest**
- JSX 포함 파일 9개를 `.jsx`로 정리, `public/index.html` → 루트 `index.html`, `reportWebVitals`·`web-vitals` 제거
- README 상태 동기화(라이브 프리뷰·위젯·복사는 이미 구현됨). 검증: 빌드·테스트 통과 + dev 서버 라이브 렌더 확인

---
![footer](https://capsule-render.vercel.app/api?type=waving&color=auto&height=120&section=footer)
