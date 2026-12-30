# chanos 기술 블로그

https://chanos-dev.github.io — [Astro](https://astro.build)로 만든 블로그입니다.

## 실행

Node.js 22.23.4 이상이 필요합니다.

```shell
npm install       # 처음 한 번
npm run dev       # 글을 쓰면서 보기 (검색은 동작하지 않음)
npm run build     # 배포용 빌드 (검색 포함)
npm run preview   # 빌드한 결과 보기
```

## 고치는 곳

| 내용 | 위치 |
| --- | --- |
| 글 | `src/content/posts/2026-12-30-제목.md` |
| 첫 화면 인사말 | `src/content/home.md` |
| About | `src/content/about.md` |
| 프로필 사진 | `src/assets/avatar.png`, `public/avatar.png`(링크 공유용) |
| 글 이미지, drawio 파일 | `public/assets/img/posts/` |
| 파비콘 | `public/assets/img/favicons/` |
| 색과 글꼴 | `src/styles/global.css` |

글 주소는 파일 이름에서 날짜를 뺀 `/posts/제목/`입니다. 글 맨 위에는 다음을 적습니다.

```yaml
---
title: 글 제목
description: 목록에 보이는 설명
date: 2026-12-30
category: C Sharp
image: /assets/img/posts/image/csharp.png
tags:
  - C#
---
```

## 배포

`main`에 푸시하면 GitHub Actions(`.github/workflows/pages-deploy.yml`)가 빌드해서 GitHub Pages에 올립니다.
