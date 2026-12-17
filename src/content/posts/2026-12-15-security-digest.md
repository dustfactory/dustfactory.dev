---
thumbnail:
  src: "/images/2026-12-15-security-digest/thumbnail.webp"
  alt: "12월 15일 보안 브리핑을 알리는 삽화. 자물쇠와 돋보기로 방어 관점을 표현했습니다."
  width: 1200
  height: 1200
title: "2026-12-15 보안 뉴스 다이제스트 — Vite 백도어의 AI 도구 자격증명 탈취, 한미약품·아트박스·제주도시가스 유출, 공급망 공격 잇따라"
description: "12월 15일 보안 뉴스 다이제스트. Vite CVE-2026-140097 백도어가 Claude Code·Codex 자격증명을 노리고, 한미약품그룹·아트박스 품·제주도시가스 개인정보 유출이 확인됐으며, Mailbird·Popup Maker·zotero-mcp-server·DEUTZ 공급망 공격과 Microsoft 365 SoftSeal 피싱 결함, PAL CLOSET 960만 계정 유출까지 정리."
pubDate: 2026-12-15T11:09:00Z
tags: ["보안 뉴스", "Vite", "CVE-2026-140097", "한미약품", "아트박스", "제주도시가스", "공급망 공격", "Mailbird", "Popup Maker", "zotero-mcp-server", "DEUTZ", "Microsoft 365", "SoftSeal", "PAL CLOSET", "Mitel"]
category: security-news
draft: false
---

## 1. Vite CVE-2026-140097 백도어 — Claude Code·Codex 자격증명까지 탈취

노출된 Vite 개발 서버에 심기는 백도어가 Claude Code(macOS 키체인 포함)·Codex·Antigravity·Gemini CLI 자격증명과 SSH·클라우드 비밀을 훔치고, Docker 소켓·sudo를 경유해 루트 권한까지 노리는 것으로 12월 14일 보고됐습니다. 12월 12일 7시간 동안 백도어 버전이 세 차례 바뀌었고, 20개국 39개 네트워크의 48개 주소에서 활동이 관찰됐습니다. 수정 버전은 8.3.7·8.2.5·8.1.7·7.3.8·6.4.6입니다.

개발자 관점: 개발 서버를 네트워크에 여는 순간 AI 코딩 도구의 자격증명 저장소가 통째로 표적이 됩니다. 개발 서버는 루프백에만 바인딩하고, 노출됐던 적이 있으면 자격증명 교체를 전제해야 합니다.

출처: The Hacker News·Lupovis, 12/14

<img src="/blog/images/2026-12-15-security-digest/personal-data-incident-awareness.webp" alt="유출 공지는 출처를 따로 확인하고 계정의 보안 알림을 살펴본다는 대응 개념도." style="width:100%;max-width:100%;height:auto;" loading="lazy" decoding="async">

## 2. 한미약품그룹 해킹 — 주민번호·계좌번호·건강정보 문서 반출

한미약품·한미사이언스·온라인팜이 12월 10일 새벽 공격을 받아 11일 확인하고 14일 사과문을 냈습니다. 고객·주주·임직원·입사지원자의 개인정보 문서가 반출됐고, 주민등록번호·계좌번호·건강의료정보·보유주식수 등이 포함된 것으로 알려졌습니다. 규모는 공개되지 않아 확인이 필요합니다.

개발자 관점: 계열사 세 곳이 한 번에 묶인 사고입니다. 그룹 공용 시스템과 문서 저장소의 접근 통제가 계열사 경계를 넘지 않는지 점검이 필요합니다.

출처: 연합뉴스TV·이데일리, 12/14

## 3. 아트박스 온라인몰 '품(POOM)' 해킹 — 회원 약 4만6천 명 유출

아트박스는 12월 15일 공지를 통해, 12월 9일 오전 1시께 웹방화벽(WAF) 보안 필터를 우회한 공격으로 회원 약 46,000명의 이름·로그인 아이디·휴대전화번호·이메일·암호화 비밀번호가 유출됐다고 밝혔습니다. 개인정보보호위원회와 KISA에 신고했습니다.

개발자 관점: WAF 필터 우회가 곧바로 회원 DB 조회로 이어진 구조입니다. WAF는 보조 수단일 뿐, 애플리케이션 계층의 인가 검사가 본론입니다.

출처: 전자신문, 12/15

## 4. 제주도시가스 랜섬웨어 — 계좌번호 포함 유출 가능성

제주도시가스는 12월 10일 오후 10시께 외부 운영 정보시스템에 대한 불법 접근과 랜섬웨어 공격을 확인하고 15일 공지했습니다. 성명·생년월일·연락처·주소·이메일·고객번호·은행/계좌번호·예금주 정보의 유출 가능성이 거론되며, 규모와 고객별 해당 여부는 확인이 필요합니다. 개인정보위·KISA 신고와 경찰 수사 의뢰가 예정됐습니다.

개발자 관점: 요금 자동이체용 계좌 정보가 고객 DB에 평문으로 모여 있는지가 피해 규모를 가릅니다. 결제 정보는 토큰화·분리 보관이 원칙입니다.

출처: 뉴시스, 12/15

<img src="/blog/images/2026-12-15-security-digest/software-supplier-defense-review.webp" alt="소프트웨어 공급망 공지를 읽을 때 공식 배포 출처와 제품 버전을 확인하는 방어적 점검 그림." style="width:100%;max-width:100%;height:auto;" loading="lazy" decoding="async">

## 5. 공급망 공격 잇따라 — Mailbird·Popup Maker·zotero-mcp-server·DEUTZ

공식 배포 경로를 장악한 공급망 공격이 연달아 확인됐습니다. Mailbird Next 4.38.2의 일부 Windows x64 설치 파일과 인앱 업데이트가 광범위 접근 권한의 악성코드로 변조됐고(수정·탐지·제거는 4.39.1), WordPress 플러그인 Popup Maker는 관리자 공지 피드가 오염돼 약 30만 개 사이트가 가짜 백도어 플러그인 설치에 노출됐습니다(1.25.0으로 wp-admin 밖에서 업데이트). PyPI의 zotero-mcp-server 0.18.1은 유지관리자 자격증명 탈취로 유효한 Trusted Publishing 출처 증명까지 갖춘 악성 릴리스가 배포돼 격리됐고, 안전 버전은 0.18.0입니다. 독일 DEUTZ의 엔진 진단 소프트웨어 SerDia 업데이터 호스팅이 침해돼 12월 2~3일 수백 개 조직의 1,000대 넘는 기기에 자격증명 탈취 스크립트가 배포됐으며, Microsoft는 수집 스크립트가 2시간 안에 일곱 차례 개정·재배포된 점을 들어 ARTEX 파생으로 추정되는 에이전트형 공격 프레임워크 사용을 지목했습니다.

개발자 관점: 서명·출처 증명이 있어도 유지관리자 계정이나 업데이트 호스팅이 뚫리면 그대로 통과합니다. 버전 고정, 신규 릴리스 쿨다운, 업데이트 채널 분리 검증이 공급망 방어의 기본기입니다.

출처: BleepingComputer·The Hacker News·Wordfence·StepSecurity·Microsoft Threat Intelligence, 12/14~15

## 6. Microsoft 365 SoftSeal 결함 — SPF·DMARC 통과 피싱 1,000만 통 추정

Microsoft 365의 인바운드 커넥터와 Enhanced Filtering 조합을 악용하면 GitHub·Cisco 등 101개 브랜드를 사칭한 메일이 SPF·DMARC·ARC 검사를 통과해 배달되는 결함(SoftSeal)이 12월 14일 공개됐습니다. 10월부터 12월 6일까지의 캠페인이 관찰됐고, 관찰된 5만 통에서 전체 1,000만 통 이상으로 추정되나 확인이 필요합니다. Microsoft는 12월 6일 긴급 수정과 12월 10일 권고 ADV260002를 냈고, 고객 조치는 필요 없습니다.

개발자 관점: 메일 인증 검사를 통과했다는 사실이 발신자 신원을 보장하지 않는 사례입니다. 커넥터·릴레이 경유 메일의 인증 결과 해석을 다시 봐야 합니다.

출처: Guardio·BleepingComputer, 12/14

## 7. PAL CLOSET 960만 계정 유출 — 일본 3COINS 등

일본 PAL GROUP Holdings는 12월 1일 인지하고 8일 공시한 사고로, 탈퇴 회원을 포함해 약 960만 계정의 이름·이메일·생년월일·해시 비밀번호·배송지 주소/전화번호가 유출됐고 주문 정보 약 408만 건이 포함됐다고 밝혔습니다. 카드 정보는 없으며, 규모는 변동될 수 있습니다.

개발자 관점: 탈퇴 회원 데이터까지 함께 나간 점이 핵심입니다. 탈퇴 시 삭제·익명화 정책이 실제로 동작하는지 검증이 필요합니다.

출처: PAL GROUP Holdings 공시, 12/8

## 8. Mitel MiCollab·MiVB SVI — 패치 없는 실제 악용

Mitel은 MiCollab 10.3 이하와 MiVB SVI R2.1.0.9 이하를 노린 실제 악용에 대해, CVE와 수정 버전 없이 하드닝 스크립트(KB000129466)만 제공하는 권고 MISA-2026-0015를 12월 2일 내고 10일 개정했습니다. 11월 CISA KEV 5건과 별개인지 확인이 필요하며, 두 번째 조직이 12월 13일 PHP 웹셸 업로드와 도메인 자격증명 탈취를 시도한 정황도 보고됐습니다.

개발자 관점: 패치가 없는 기간에는 인터넷 노출 제거와 하드닝 적용이 유일한 조치입니다. 벤더 권고의 개정 이력을 계속 추적해야 합니다.

출처: The Hacker News, 12/14

## 9. 호주 해킹 파동 후속 — Australia Post 데이터 판매 주장 등

Australia Post 고객 데이터가 다크웹에서 판매 게시됐다는 주장(이메일 678만·완전 레코드 342만 주장, 15,000달러)이 나왔고 회사는 조사 중으로 진위 확인이 필요합니다. Woolworths는 12월 8일 2차 공격으로 약 1억8,000만 호주달러의 매출 피해를 공시했고, Bunnings 온라인 주문 플랫폼 추가 접근과 Origin Energy 자회사 1Bill 비인가 접근도 보도됐습니다.

개발자 관점: 이미 보고된 Woolworths 약 1,400만·Australia Post 약 500만 사고의 후속 국면입니다. 유출 데이터의 재판매·재사용까지가 사고 대응 범위입니다.

출처: ABC·Cyber Daily·Reuters·iTnews, 12/14

## 10. 그 밖의 소식

- Etherscan 서버 침해: NemesIIS(CVE-2026-142748)와 IIS2Bleed(CVE-2026-145705)로 일부 서버가 침해돼 패치와 키·자격증명 교체를 마쳤고, 사용자 데이터 영향은 조사 중입니다. (The Hacker News·Cointelegraph 12/14)
- Barnes & Noble 고객 정보 유출: 리뷰 플랫폼 Yotpo 침해로 이름·이메일·주문 정보와 일부 전화번호가 노출됐고 결제 정보는 제외됐습니다. 규모는 확인이 필요합니다. (BleepingComputer 12/15)
- RevSpring 환자 약 223만 명·MedCom Solutions 약 50만 명 유출이 뒤늦게 보도됐습니다. 모두 과거 사고의 신규 공지입니다. (HIPAA Journal·HHS OCR 12/14)
- Akira 랜섬웨어 인프라 압수 작전 'Operation Dystopia'가 12월 14일 발표됐습니다. 서버·도메인 300개 이상 압수·차단, 루마니아에서 1명 체포, 약 300만 유로 압수가 보고됐으나 조직은 여전히 활동 중입니다. (Europol·Reuters 12/14)
- 인도네시아 클라우드 Biznet Gio 랜섬웨어가 12월 15일 확인됐고, 데이터 복구 100% 보장은 어렵다는 CEO 입장이 보도됐습니다. (Bloomberg Technoz 12/15)
- 국내 기업 5곳을 겨냥한 Metaencryptor 랜섬웨어 주장은 한싹의 전수 조사에서 침해가 확인되지 않아 사기·혼란 전술로 평가됐습니다. (보안뉴스 12/15)
- Gumtree UK·Travelodge 유출이 12월 11일 공지됐습니다. 이름·이메일·전화·해시 비밀번호 등이 거론되며 규모는 확인이 필요합니다. (The Register 12/14)
