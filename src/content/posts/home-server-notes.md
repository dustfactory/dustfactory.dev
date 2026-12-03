---
title: 미니 PC로 홈서버 차리기
description: 저전력 미니 PC에 Tailscale을 올리고 이 블로그를 띄우기까지. 레이아웃 확인용 임시 글이에요.
pubDate: 2026-11-11
tags: [서버, 리눅스, 블로그]
thumbnail:
  src: "/images/posts/home-server-notes/thumbnail-coral.webp"
  alt: "미니 PC로 홈서버 차리기: 작은 컴퓨터와 네트워크 장비를 살펴보는 캐릭터"
  width: 1200
  height: 1200
---

> 레이아웃 확인용 **임시 글**이에요.

새로 들인 미니 PC는 인텔 N100, 램 16GB짜리입니다. 성능은 낮지만 전기를 거의 안 먹어서 24시간 켜 두는 서버로 딱이에요.

## 준비물

- N100 미니 PC (4코어, 16GB)
- Ubuntu
- Tailscale 계정

## 원격 접속은 Tailscale로

공유기 포트를 열지 않고도 어디서나 SSH로 들어갈 수 있어요.

```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up
```

## 블로그 배포

이 블로그는 Astro로 만든 정적 사이트예요. 빌드한 결과물을 Tailscale Funnel로 공개합니다.

```bash
cd ~/blog
./deploy.sh
```

### 배포 스크립트가 하는 일

1. `npm run build`로 정적 파일 생성
2. Funnel이 새 결과물을 바로 내보내도록 유지

## 남은 숙제

도메인을 하나 사서 붙이고, 새 글이 올라가면 알림이 오게 만들 생각이에요.
