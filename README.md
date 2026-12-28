<div align="center">

# Juns — Portfolio

**AI 풀스택 엔지니어 Juns의 개인 포트폴리오**

[![Live](https://img.shields.io/badge/Live-juns.win-0a7355?style=flat-square)](https://juns.win/)
[![Stack](https://img.shields.io/badge/Stack-HTML·CSS·JS-3f4441?style=flat-square)](#)
[![Hosting](https://img.shields.io/badge/Hosting-Cloudflare-3f4441?style=flat-square)](#)

<img src=".github/preview.jpg" alt="juns.win 홈 화면" width="100%">

</div>

<br>

1인으로 만든 사내 ERP, 직접 만든 도구와 웹 서비스, 영상과 뮤직비디오를 한곳에 모은 채용용 포트폴리오입니다. 홈에서 요약을 보고, 상단 메뉴의 ERP Solution과 Personal(개인 프로젝트 · 비주얼 · GitHub)에서 자세히 봅니다.

## Live

| | |
|---|---|
| **Site** | https://juns.win/ |
| **GitHub Pages** | https://savvy773.github.io/ (juns.win으로 이동) |
| **Repo** | https://github.com/savvy773/savvy773.github.io |

## Highlights

- 빌드 도구 없는 **HTML / CSS / JS** 5페이지, 공통 머리말·메뉴는 `version-assets.mjs`가 홈에서 복사
- **PRISM 쇼케이스**: 실제 ERP 화면 7개 + Workspace 협업 화면 4개(수치·이름·댓글 가림, 라이트/다크 각각), 수집 데이터가 한 줄씩 쌓이는 목록
- **비주얼**: 영상 작은 카드 갤러리 — PRISM 뮤직비디오 3편과 소개·드론 영상(누르면 큰 창, 챕터), Juns Music 뮤직비디오 6편(유튜브 링크)
- 뉴트럴 그레이 + 차분한 초록 하나, Pretendard(쓰는 글자만 담은 파일 하나), 폰·PC 설정을 따르는 라이트/다크와 직접 고르는 토글, 브라우저 강제 다크 차단
- 페이지 이동은 미리 받아 두기(prefetch·prerender)와 짧은 화면 전환, 같은 페이지 안에서는 스크롤 없이 바로 이동
- 레이아웃 흔들림(CLS) 0: `scripts/check.mjs`가 11개 문서를 PC·다크·넓은 화면·모바일로 열어 오류·흔들림·넘침과 고친 버그를 점검
- 보안 헤더(CSP·HSTS·nosniff·frame-ancestors)는 `_headers`, 없는 주소는 `404.html`
- 정적 파일은 Cloudflare, 영상은 media.prismlight.win, CSS·JS 1년·이미지·폰트 7일 캐시

## Featured Work

PRISM Workspace + ERP를 1인 개발로 처음부터 설계·React/TypeScript 프론트엔드·FastAPI 백엔드·PostgreSQL 데이터베이스·Docker/Caddy 배포까지 개발해 웹 버전을 완성했습니다. 쇼핑몰·결제·이카운트·Amaranth 자동 수집, 엑셀 Import·Staging 승인, 정산·대사·경영 보고, 구매 결재·발주·재고, CS, 직원 관리와 Workspace 협업(문서·일정·메시지·문의)이 운영 중이고 생산·전표·근태는 다음 단계입니다. 원본 소스는 비공개이고, 사례는 [juns.win/projects/prism](https://juns.win/projects/prism/)에서 볼 수 있습니다.

## Sections

| | |
|---|---|
| **홈 `/`** | 소개와 실제 ERP 화면, 숫자 한 줄, 기술 칩, 할 수 있는 일 3묶음(9개), PRISM 공개 페이지, 경력 |
| **할 수 있는 일 `/work/`** | 분야 9개의 흐름도·개념도·결과·기술, 분야 묶음별 색 |
| **개인 프로젝트 `/projects/`** | 프로젝트 5개(ai-analysis, JUNS PLAY, Studio, stt-whisper, ubuntu-scr-saver), 분야별 필터, 업무 도구와 기록 4개 |
| **PRISM ERP `/projects/prism/`** | 1인 구축 사례: 데이터 흐름, 실제 화면 쇼케이스(수치 가림), 완성 기능·설계 포인트·기술 스택 |
| **비주얼 `/visual/`** | PRISM 영상 6편과 Juns Music 6편을 작은 카드로(옛 `/video/`는 `_redirects`로 이동). 영상 파일은 회사 공개 주소(media.prismlight.win), 뮤직비디오는 유튜브로 연결 |
| **이력서** | 모달로 바로 보는 이력서 (`resume/resume.html`), 사이트 테마를 따라감 |

## Structure

```text
├── index.html                 # 홈 (공통 머리말·메뉴·푸터의 원본)
├── projects/index.html        # 개인 프로젝트 + 업무 도구와 기록
├── projects/prism/index.html  # PRISM ERP 사례
├── work/index.html            # 할 수 있는 일
├── visual/index.html          # 비주얼 (영상)
├── 404.html                   # 없는 주소
├── css/site.css               # 토큰·라이트/다크·카드·반응형
├── js/app.js                  # 모달·테마·페이지 이동·쇼케이스·필터·챕터
├── assets/thumbs/             # 프로젝트·기록 썸네일 (새 그림은 avif)
├── assets/shots/              # ERP 화면 (수치·이름 가림, 라이트/다크)
├── assets/fonts/              # Pretendard 부분 글꼴
├── assets/og.jpg              # 링크 미리보기 그림
├── assets/visual/             # 영상·뮤직비디오 포스터 (영상 파일은 밖에)
├── journey/                   # 업무 기록 HTML 문서
├── resume/resume.html         # 이력서
├── _headers                   # Cloudflare 캐시·보안 헤더
├── cloudflare.config.ts       # Cloudflare Worker 설정 (juns, cf CLI)
├── scripts/version-assets.mjs # 공통 블록 복사 + 폰트/CSS/JS 버전 + 빠진 글자 알림
├── scripts/subset-font.sh     # 쓰는 글자만 담아 폰트 다시 만들기
├── scripts/check.mjs          # 헤드리스 점검, --shots로 미리보기 그림
├── scripts/deploy-cf.sh       # 커밋된 HEAD를 Cloudflare에 배포
├── scripts/hooks/post-commit  # main 커밋 시 자동 배포
└── content.md                 # 콘텐츠 수정 안내
```

## Local

```bash
python3 -m http.server 4173
```

브라우저에서 루트를 열면 됩니다.

CSS·JS나 공통 블록을 고친 뒤 게시 전에 `node scripts/version-assets.mjs`를 실행하세요. 홈의 공통 블록을 다른 페이지에 복사하고, 파일 내용에 따른 버전을 URL에 붙여 이전 캐시와 섞이지 않게 합니다. 폰트에 없는 글자가 있다고 나오면 `scripts/subset-font.sh`를 실행합니다.

게시 전 점검: `NODE_PATH=<playwright가 설치된 폴더>/node_modules node scripts/check.mjs` (`--shots`를 붙이면 README와 링크 미리보기 그림도 새로 찍음)

## Deploy

juns.win은 Cloudflare에 직접 업로드합니다. `main`에 커밋하면 `post-commit` 훅이 `scripts/deploy-cf.sh`를 실행해 커밋된 HEAD만 바로 올립니다(작업 중 파일은 제외). 처음 클론한 뒤 한 번 `git config core.hooksPath scripts/hooks`를 실행해 훅을 켜고, 배포 없이 커밋하려면 `SKIP_DEPLOY=1 git commit ...`을 씁니다. 수동 배포는 `scripts/deploy-cf.sh`. 백업은 `~/code` 전체 백업(R2 `code-backup`)에 포함됩니다. GitHub는 링크용이고, savvy773.github.io는 juns.win으로 이동만 시킵니다.

## License

Personal portfolio. Sample / anonymized work docs. © Juns
