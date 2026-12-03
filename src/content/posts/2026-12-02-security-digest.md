---
title: "2026-12-02 보안 뉴스 다이제스트 — React2Keys 크리덴셜 탈취·easyDNS 침해·굿닥 93,332명·뒤끝 2차 침해"
description: "12월 2일 보안 뉴스 다이제스트. React2Shell 자동 악용 캠페인 React2Keys로 5만 개 이상 크리덴셜 탈취, easyDNS 침해로 AWS 키 실제 오용, 보르도 대학병원 30GB 유출 확인, 굿닥 93,332명·옵스나우·대학 해킹 연쇄·뒤끝 2차 침해까지 국내외 주요 사고 정리."
pubDate: 2026-12-02T11:09:00Z
tags: ["보안 뉴스", "React2Shell", "React2Keys", "easyDNS", "굿닥", "옵스나우", "뒤끝", "데이터 유출"]
category: security-news
draft: false
---

- 오늘은 공식 공지가 확인된 사고(React2Keys, easyDNS, 보르도 대학병원, Valley Health Team, 굿닥, 옵스나우, 대학·뒤끝)와 아직 확인되지 않은 주장을 나눠서 정리했어요.
- 공급업체나 관리 서비스가 뚫리면 고객사의 클라우드 키가 한꺼번에 노출됩니다. 키를 쓰는 서비스가 사고 대상에 있다면 키 교체가 먼저예요.
- 각 항목 끝의 출처는 기관·회사 원문을 먼저, 보도를 그다음에 적었어요. 규모나 항목이 달라질 수 있어서 날짜를 같이 적습니다.

<img src="/blog/images/2026-12-02-security-digest/fig-a.webp" width="1536" height="1024" alt="복면을 쓴 사람이 공급업체 건물에서 키를 빼내자, 그 키 하나가 고객사 클라우드 집 네 곳의 자물쇠에 모두 맞는 모습을 그린 그림" style="max-width:100%;height:auto" />

## 1. React2Keys — React2Shell 자동 악용으로 5만 개 이상 크리덴셜 탈취

React2Shell(CVE-2025-55182, CVSS 10.0)을 자동 악용한 캠페인 'React2Keys'가 11월 9일부터 18일까지 열흘간 400개 이상 조직, 19,000개 이상 호스트에서 5만 개 이상의 크리덴셜을 탈취했다고 CloudSEK가 11월 30일 보고했습니다. 피해 조직에는 SoftBank, Harvard University 등이 포함됐습니다.

탈취된 것은 AWS·Azure·GCP 클라우드 키, OpenAI·Anthropic·Gemini API 키, Claude Code OAuth 토큰, GitHub 토큰, 데이터베이스 계정, 결제·레지스트라, 암호화폐 키와 지갑 개인키까지 광범위합니다. 공격자는 인증서 투명성(CT) 로그를 3분 간격으로 스캔해 새로 발급된 인증서를 몇 분 만에 표적화했고, 탈취한 Claude Code 토큰으로 피해자 과금으로 AI 요청을 실행했으며, SSH 키를 심어 지속 접근까지 확보했습니다. 마지막 유출은 11월 19일 확인됐습니다.

개발자 관점: React·Next.js 패치(19.0.1·19.1.2·19.2.1)만으로는 부족합니다. 서버가 읽을 수 있던 모든 비밀은 이미 탈취됐을 수 있으니 키 교체가 필수이며, 노출 여부를 CloudSEK의 확인 도구(exposure.cloudsek.com/react2keys)로 점검할 수 있습니다.

출처: [CloudSEK 보고서(11/30)](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft) · [React 팀 보안 공지(CVE-2025-55182)](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components) · [Dark Reading 보도](https://www.darkreading.com/application-security/react2keys-campaign-credentials-react2shell)

## 2. easyDNS 침해 — 고객 DB 복사·AWS 키 실제 오용, 약 10만 명 통지

DNS·도메인 업체 easyDNS가 11월 25일 내부 모니터링 시스템을 통한 침입으로 고객 DB 테이블이 복사되고 AWS API 키가 열람됐다고 밝혔습니다. 11월 26일 오전 무단 로그인과 고객 키 오용 신고로 탐지됐으며, 실제 오용이 확인됐습니다. 약 10만 명의 활성 사용자에게 통지했습니다.

유출된 것은 이름·이메일·주소·전화 등 연락처 정보, 카드 뒤 4자리·유효기간 등 제한적 결제 정보, easyMail 비밀번호 해시 28,941건(14,780개 도메인, 솔트 없는 SHA-256), 비활성 계정용 구 SMTP 비밀번호 6,413건입니다. 고객이 직접 가져온 AWS 키(BYOK)는 약 550명·약 600개 키와 자사 서브계정 150개 키가 노출됐습니다. 컨트롤 패널 비밀번호·REST API 키·카드번호 전체는 유출되지 않았습니다. 전 고객은 다음 로그인 시 비밀번호 재설정이 강제되고, easyRoute53 서비스는 중단됐습니다.

개발자 관점: DNS 업체 침해가 곧 고객의 클라우드 키 오용으로 이어진 사례입니다. easyDNS를 쓰거나 BYOK를 맡겼다면 AWS 키 교체와 easyMail 비밀번호 변경이 우선이고, 모니터링 시스템 같은 내부 도구도 침입 경로가 될 수 있다는 점을 점검해야 합니다.

출처: [easyDNS 침해 공지(11/27, 11/30 갱신)](https://easydns.com/blog/2026/11/27/easydns-data-breach/) · [AWS 키 교체 긴급 공지(11/26)](https://easydns.com/blog/2026/11/26/urgent-rotate-aws-keys-stored-in-easydns-cp-immediately/) · [BleepingComputer 보도](https://www.bleepingcomputer.com/news/security/easydns-data-breach-exposes-customer-personal-info-aws-keys/)

## 3. 보르도 대학병원(CHU de Bordeaux) — 약 30GB 유출 확인

프랑스 보르도 대학병원이 11월 23일 악성 침입을 발견하고 11월 24일 시스템 침해를 확인한 뒤, 11월 29일 업데이트에서 약 30GB의 데이터 유출을 확인했습니다. 행정·계약·법률 서버 약 28GB와 전자 환자기록(DPI) 약 2GB가 포함됩니다. 피해자 수와 항목 범위는 조사 중이며, ANSSI와 CNIL에 통지했고 진료는 정상 운영 중입니다.

Scarlettgroup은 11월 22일 리크사이트에 병원을 등재했고, 11월 30일 게시글에서 환자 신원 395만 건과 추가 1.1TB 탈취를 주장했으나, 이는 미확인 주장으로 분리해 봐야 합니다(확인 필요).

개발자 관점: 병원 행정 서버와 환자기록 시스템이 함께 털린 구조라, 의료기관의 내부망 분리와 백업 격리 상태를 다시 점검할 계기가 됩니다.

출처: [CHU de Bordeaux 보도자료(11/29, PDF)](https://www.chu-bordeaux.fr/Espace-m%C3%A9dia/Communiqu%C3%A9-de-presse/communique-presse-CHU-de-Bordeaux-20261129-fuite-donnees.pdf/) · [CHU de Bordeaux 상황 안내(11/29)](https://www.chu-bordeaux.fr/Espace-m%C3%A9dia/Actualit%C3%A9s/INFORMATION-CYBERINCIDENT-POINT-DE-SITUATION-DU-29-NOVEMBRE-2026-20h00/) · [franceinfo 보도(11/30)](https://www.franceinfo.fr/internet/securite-sur-internet/cyberattaques/le-chu-de-bordeaux-victime-d-une-cyberattaque-des-donnees-medicales-et-administratives-consultees-et-exfiltrees_8306634.html)

## 4. Valley Health Team — 178,202명 유출 통지, Rhysida 3.28TB 주장 미확인

미국 캘리포니아 연방자격 보건센터 Valley Health Team이 178,202명에게 개인정보 유출을 통지했습니다. 2026년 8월 중순 의심 활동을 인지했고, 이름과 보호대상 건강정보(PHI)가 접근됐을 가능성이 있습니다. 정확한 항목은 개인별 통지 서한에만 기재됐고, 12개월 무료 신용 모니터링을 제공합니다. HHS에는 10월 23일 해킹/IT 사고로 신고됐고, 홈페이지 공지는 11월 24일, HIPAA Journal 보도(라운드업)는 12월 1일입니다.

Rhysida가 8월 30일 리크사이트에 등재하며 3.28TB 탈취를 주장했으나, 이는 갱단 주장으로 미확인이며 기관은 사건을 랜섬웨어로 명시하지 않았습니다.

개발자 관점: 8월 사고가 12월에 통지된, 오래된 사고의 신규 통지 사례입니다. 의료기관의 침해 탐지·통지 지연이 길어지는 경향이 있어, 협력 의료기관·벤더의 보안 상태를 점검할 때 참고할 만합니다.

출처: [HHS OCR 침해 신고 포털(10/23 접수, 178,202명)](https://ocrportal.hhs.gov/ocr/breach/breach_report_hip.jsf) · [Valley Health Team 공지문 사본(PDF)](https://www.emeryreddy.com/wp-content/uploads/2026/11/Valley-Health-Team-Notice-of-Data-Security-Incident.pdf) · [HIPAA Journal(12/01)](https://www.hipaajournal.com/ransomware-valley-health-team-new-century-opthalmology-internal-medicine-cullman/)

## 5. 굿닥 93,332명 유출 — 더존비즈온 APO 경유 '의심'과는 별개 사고

병원 예약관리 플랫폼 굿닥에서 11월 27일 API 인증 취약점을 악용한 비인가 접근으로 93,332명의 개인정보가 유출됐습니다. 유출 항목은 성명·휴대전화·주소·성별·생년월일·접수내역·법정대리인 이름과 휴대전화입니다. 11월 30일 공지했고 개인정보위에 신고했으며, 비정상 접근 경로는 차단하고 WAF 조치를 완료했습니다.

주의할 점은 같은 날 보도된 더존비즈온 사태 후속(한화커넥트·굿닥 유출 '의심')과는 별개의 사고라는 것입니다. 그쪽은 APO 백업서비스 경유로 주민등록번호·계좌번호 포함 항목이 유출됐을 '가능성'이 제기된 건으로, 규모는 아직 확인되지 않았습니다.

개발자 관점: 예약 조회·접수 API의 인증 결함이 9만 명 규모 유출로 이어졌습니다. 조회 기능의 인증·속도 제한·이상 탐지가 없었다는 점은, 같은 날 인터넷우체국 사고의 교훈과도 맞닿아 있습니다.

출처: 굿닥 공지문 원문은 굿닥 홈페이지 공지사항에 게시돼 있어요(링크 대신 위치만 적습니다). 공지를 인용한 보도: [보안뉴스(12/02)](https://www.boannews.com/news/articleView.html?idxno=147703) · [내외경제TV(11/30)](https://www.nbntv.co.kr/news/articleView.html?idxno=4028197). 보도마다 유출 인원이 다르게 적힌 곳이 있어 굿닥이 밝힌 93,332명을 기준으로 했어요.

## 6. 옵스나우 해킹 — 고객사 클라우드 인증정보 유출, 규모 확인 필요

클라우드 관리 서비스 옵스나우(OpsNow)가 해킹당해 고객사의 AWS·애저·GCP 인증정보가 유출됐다는 보도가 12월 2일 나왔습니다. KISA에 신고했고 피해 접수 창구를 운영 중입니다. 영향을 받은 고객사 수와 인증정보 범위, 무단 사용 여부는 확인이 필요합니다.

개발자 관점: 클라우드 관리 대행 업체가 뚫리면 고객사 여러 곳의 클라우드 키가 한꺼번에 노출되는 구조입니다. 옵스나우를 쓰고 있다면 클라우드 키 교체와 비정상 사용 여부를 우선 확인해야 합니다.

출처: [옵스나우 개인정보 유출 사실 안내](https://www.opsnow.com/ko/privacy-notice) · [데일리시큐 보도](https://www.dailysecu.com/news/articleView.html?idxno=209911) · [하이뉴스 보도(12/02)](https://www.hinews.co.kr/view.php?ud=202612021918241558cd8b879b3c_48)

## 7. 대학 해킹 연쇄 — 동아대 65,895건·계명대 약 24,900건

대학 해킹 연쇄가 이어지고 있습니다. 동아대는 도서관 전자책 대여 시스템에서 11월 23일 확인·11월 26일 공지한 침해로 개인정보 65,895건이 유출됐습니다. 항목은 학번·교직원번호·이름·접속 시각·접속 IP이며, 주민등록번호 등 고유식별정보는 포함되지 않았습니다. 계명대는 11월 27일 학사 모바일 서버 비정상 접근으로 약 24,900건이 유출됐습니다. 학번·사번·생년월일과 일부 암호화된 주민등록번호·성명·성별이 포함됐습니다.

개발자 관점: 도서관·학사 모바일 같은 부속 시스템이 연쇄적으로 노려지고 있습니다. 주 시스템이 아니라는 이유로 점검이 소홀했던 부속 서비스의 인증·접근 통제를 함께 봐야 합니다.

출처: [데일리시큐(동아대)](https://www.dailysecu.com/news/articleView.html?idxno=209880) · [연합뉴스(계명대 등 대구·경북 대학, 11/30)](https://www.yna.co.kr/view/AKR20261130109200053) · [뉴시스(계명대)](https://www.newsis.com/view/NISX20261130_0003889185) · [동아대학교 홈페이지](https://donga.ac.kr/)

## 8. 뒤끝 2차 침해 — 콘솔 계정 약 2.9% 조회, 2단계 인증 설정 포함

게임·앱 백엔드 서비스 뒤끝(운영사 에이에프아이)이 한 달 새 두 번째 침해를 당했습니다. 11월 26일 20시 55분부터 28일 00시 21분 사이 외부 공격자가 서비스 보안 취약점을 이용해 콘솔 계정의 약 2.9% 정보를 외부에서 조회했고, 2단계 인증 설정 정보가 조회된 계정도 포함됐습니다. 회사는 28일 00시 인지 즉시 해당 서비스를 차단했고, 11월 30일 대상 고객에게 개별 안내 메일을 발송했으며, 12월 1일 공지를 게시했습니다.

유출된 비밀번호는 원문이 아닌 일방향 암호화 값이며, 12월 1일 12시 30분 기준 비정상 로그인 성공이나 추가 정보 조회는 확인되지 않았습니다. 회사는 2단계 인증 초기화, 이메일 인증 로그인 전환, 콘솔 로그인 세션 전체 만료, DB 접근 권한 축소 등을 진행했고, 12월 8일부터 뒤끝 콘솔 로그인 방식을 비밀번호 대신 이메일 인증 방식으로 바꿀 예정입니다. KISA에 신고해 원인 조사 중입니다. 앞서 11월 8일에는 커뮤니티 로그인 연동 기능 취약점으로 커뮤니티 관리자 권한을 얻어 회원 정보를 조회당한 사고가 있었습니다.

개발자 관점: 백엔드 서비스(BaaS) 콘솔이 두 번 연속 뚫렸고, 2단계 인증 설정 자체가 조회됐다는 점이 특히 뼈아픕니다. 뒤끝을 쓰는 개발자라면 콘솔 계정의 2단계 인증을 다시 설정하고, 프로젝트에 연결된 키·토큰을 점검해야 합니다.

출처: [뒤끝 개인정보 유출 사실 통지](https://backnd.com/ko/notice/privacy-incident.html) · [뒤끝 콘솔 보안 설정 안내(2단계 인증 재등록)](https://docs.backnd.com/guide/console-guide/account/security/) · [내외경제TV 보도](https://www.nbntv.co.kr/news/articleView.html?idxno=4028333)

## 후속 — 미래에셋생명 유출 규모 10,418명으로 확정·인터넷우체국 2028년 재구축

- **미래에셋생명**: 10월 26일 보고된 보험권 첫 해킹의 유출 규모가 총 1만418명으로 확인됐습니다. 고객 청약시스템과 홈페이지 일부가 침해당했고, 이름·연락처 외에 주민등록번호·계좌번호 등 고위험 신용정보가 포함됐습니다. 금감원 현장점검에서 접근통제 미흡과 암호화 관리 소홀 등 전자금융거래법·신용정보법 위반 사항이 일부 확인됐습니다. (출처: [연합뉴스, 금감원 점검 결과](https://www.yna.co.kr/view/AKR20261114037900002) · [파이낸셜포스트](https://www.financialpost.co.kr/news/articleView.html?idxno=301585))
- **인터넷우체국**: 73만여 명 유출 사고 이후 정부가 민간 클라우드로 전환하는 전면 재구축 사업을 이달 발주하고, 2028년 상반기까지 전환을 마쳐 같은 해 하반기 개편된 서비스를 제공할 계획입니다. (출처: [한국일보(12/02)](https://www.hankookilbo.com/news/article/A2026120216020002512) · [연합뉴스(12/01)](https://www.yna.co.kr/view/AKR20261201079851017))

## 주시 중인 주장 — 공개 증거 없이 기한만 남은 건들

- **고영테크놀러지(Everest 주장)**: 파일 공개 예고 기한이 12월 2일 23:59 UTC(12월 3일 08:59 KST)로 잡혀 있습니다. 아직 기한이 도래하지 않았고, 회사는 암호화·피해 흔적이 없다고 부인하고 있습니다. 내일 아침 확인합니다.
- **LifeStance Health(미국 정신건강 서비스)**: 12월 2일 Troy Hunt가 수백만 건의 정신건강 기록이 공개됐다는 제보를 받았다고 알렸으나, 현재까지 이를 다룬 출처는 Undercode News 한 곳뿐이고 회사 확인이나 다른 매체 보도가 없어 미확인 상태로 주시합니다.
- **NVIDIA(The Gentlemen 주장)**: 11월 28일 공개 예고 기한이 지났으나 샘플·파일 목록 등 공개 증거가 없습니다. 계속 주시합니다.
- **Wolters Kluwer(Direwolf 17.92TB 주장)·GoDaddy(37.5GB 주장)**: 여전히 미확인 단일 출처 주장입니다. 계속 주시합니다.
- **Cacti 4HTTP2SHELL**: KEV 등재나 확정된 침해 증거가 아직 없습니다. 계속 주시합니다.
- **FBI NCIC·USDA 관련 주장**: 여전히 미확인 상태입니다.

출처: ThreatCluster·Undercode News·BreachNews(모두 공식 확인 전 주장을 옮긴 곳이라 링크 대신 이름만 적습니다), 11/26~12/02

## 오늘 확인할 순서

<img src="/blog/images/2026-12-02-security-digest/fig-b.webp" width="1536" height="1024" alt="오래된 키를 새 키로 바꾸고, 사용 기록을 살피고, 잠금을 다시 확인하는 세 단계 대응 순서 그림" style="max-width:100%;height:auto" />

1. 사고 대상 서비스에 키나 비밀번호를 맡겼다면 새 키로 바꾸고 이전 키는 비활성화한 뒤 삭제해요.
2. 클라우드 계정의 사용 기록(AWS는 CloudTrail 등)에서 내가 만들지 않은 키·역할·정책이 없는지 살펴요.
3. 2단계 인증을 다시 등록하고, 같은 비밀번호를 다른 서비스에 쓰고 있다면 함께 바꿔요.

## 자주 묻는 질문

### 내 서비스가 React2Keys 대상이었는지 어떻게 확인하나요?

CloudSEK가 공개한 확인 도구(exposure.cloudsek.com/react2keys)에서 도메인을 조회할 수 있어요. 도구에서 나오지 않더라도 서버가 읽을 수 있던 비밀은 모두 노출됐을 수 있다고 CloudSEK가 안내했으니, React·Next.js를 패치 버전(19.0.1·19.1.2·19.2.1 이상)으로 올린 뒤 키를 교체하는 쪽이 안전해요.

### 유출 안내 문자나 메일을 받았다면 가장 먼저 무엇을 하나요?

안내 문자 안의 링크를 누르지 말고 해당 서비스 공식 홈페이지나 앱에서 공지를 확인해요. 비밀번호와 인증번호, 금전 이체를 요구하는 연락은 사칭으로 보고, 같은 비밀번호를 쓰는 다른 서비스도 바꿔요. 피해가 생기면 서비스의 피해 접수 창구와 개인정보 포털(privacy.go.kr)의 신고·상담 안내를 이용할 수 있어요.

### 기관 발표와 ‘유출 주장’은 어떻게 구분하나요?

회사나 기관의 공지, 규제기관 신고 기록은 확인된 사실로 보고, 랜섬웨어 조직의 리크사이트 게시글이나 단일 매체 보도는 ‘주장’으로 나눠 적어요. 이 다이제스트의 ‘주시 중인 주장’ 항목이 후자예요. 규모와 항목은 조사가 진행되면 바뀔 수 있어서 날짜를 함께 확인하세요.

두 그림은 내용을 설명하는 AI 예시로, 실제 서비스 화면이나 실제 피해 정보는 담지 않았어요.

## 공식 출처

- [CloudSEK: React2Keys 보고서](https://www.cloudsek.com/blog/react2keys-react2shell-ai-powered-credential-theft)
- [React 팀: React Server Components 치명적 취약점 공지](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components)
- [easyDNS: 침해 공지](https://easydns.com/blog/2026/11/27/easydns-data-breach/)
- [CHU de Bordeaux: 보도자료(PDF)](https://www.chu-bordeaux.fr/Espace-m%C3%A9dia/Communiqu%C3%A9-de-presse/communique-presse-CHU-de-Bordeaux-20261129-fuite-donnees.pdf/)
- [HHS OCR: 침해 신고 포털](https://ocrportal.hhs.gov/ocr/breach/breach_report_hip.jsf)
- [옵스나우: 개인정보 유출 사실 안내](https://www.opsnow.com/ko/privacy-notice)
- [뒤끝: 개인정보 유출 사실 통지](https://backnd.com/ko/notice/privacy-incident.html)
