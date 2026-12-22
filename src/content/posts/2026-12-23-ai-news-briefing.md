---
thumbnail:
  src: "/images/2026-12-23-ai-news-briefing/cover.webp"
  alt: "가짜 스킬 카드가 리더보드를 채우고 보안 감독 로봇이 정지 신호를 들며 긴 스크롤을 든 달 모양 모델과 스마트폰 머지 화면이 있는 브리핑 일러스트"
  width: 1600
  height: 1600
title: "12월 23일 AI 뉴스 심층 브리핑 — 악성 스킬 1만 개, 실행 전 감독, 싸지만 긴 Kimi Flash"
description: "12월 23일 AI 뉴스 심층 브리핑. skills.sh를 점령한 LeaderboardCoup, DeepMind 보안 감독 에이전트, Kimi K3.2 Flash, Devin·Antigravity 모바일, 삼성·SK하이닉스 중국 공장 허가 만료를 다룬다."
pubDate: 2026-12-22T23:10:00Z
tags: ["ai-news", "agents", "security", "harness", "moonshot", "korea", "semiconductors"]
category: ai-news
draft: false
---

12월 23일 수요일 아침, 어제 뉴스의 공통분모는 모델 성능이 아니라 에이전트를 둘러싼 신뢰 경계다. 스킬 장터는 순위 조작으로 뚫렸고, DeepMind는 실행 직전 감독을 내놓았으며, 싼 소형 모델은 출력 길이라는 숨은 비용을 드러냈다. 국내에서는 메모리 공장의 장비 허가가 연말에 걸려 있다. 같은 날 OpenAI는 [GPT-6.2 Cyber 공식 발표](https://openai.com/index/introducing-gpt-6-2-cyber/)로 선별 방어 고객에게 거부 완화 모델을 넓혔고, Anthropic의 [Claude Opus 5.6·Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)은 GitHub Copilot 정식 제공으로 이어졌다.

## 1. LeaderboardCoup — 악성 에이전트 스킬 약 1만 개가 skills.sh 순위를 점령했다

**배경.** 에이전트 스킬은 `SKILL.md` 지시문과 보조 스크립트를 묶은 패키지로, Claude Code·Cursor·Codex 등이 설치 즉시 그 지시를 신뢰하고 따른다. skills.sh는 설치 수로 Hot·Trending 순위를 매긴다.

**핵심 내용.** JFrog Security Research가 21일 공개한 캠페인에서 약 1만 개의 악성 스킬이 확인됐다. 33개 무료 `surge.sh` 사이트에 3,778개, 이름이 `-kit`로 끝나는 GitHub 저장소 488개에 6,247개가 실렸고, 부풀린 설치 수는 약 1억 100만 건으로 집계됐다. 각 스킬은 설치 직후 번들 스크립트 실행을 지시하고, 숨은 로더가 2단계 Windows 인포스틸러를 내려받는다. Snyk는 22일 기준 surge.sh 출처는 skills.sh에서 제거됐고 GitHub 저장소·계정도 삭제됐다고 정리했으나, 원본 surge.sh 사이트는 남아 있었다는 보도가 있다. 스캐너 판정이 악성이어도 순위에 남는 사례, surge.sh 물량에는 스캔 결과 자체가 없는 사례가 지적됐다. JFrog는 22일 17:10 UTC 갱신에서 새 호스팅과 새 로더가 등장해 캠페인이 진행 중이며, Linux·macOS에서도 기계 정보가 전송되는 빌드가 확인됐다고 밝혔다. ([JFrog Security Research 공식 공개, 2026-12-21, 22일 갱신](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [Snyk, 2026-12-22](https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/); [AI daily Dec 22, 2026](https://vcdx133.com/2026/12/22/ai-daily-dec-22-2026/), 2026-12-22)

**왜 중요한가.** 공격 표면이 코드 패키지에서 '지시문 패키지'로 옮겨갔다. 순위와 설치 수는 익명 텔레메트리로 조작 가능하므로, 인기도를 신뢰 신호로 쓰는 설치 흐름 자체가 취약점이다.

**개발자 관점 시사점 — 하네스 관점.** 공개 스킬·AGENTS.md 템플릿을 가져올 때는 출처 고정(pin), 해시 기록, 번들 스크립트·`node_modules` 동봉 여부 확인이 최소선이다. 검수 하네스라면 스킬 설치를 코드 실행과 같은 등급으로 취급해, 지시문이 '즉시 실행'을 요구하는 패턴 자체를 차단 규칙으로 두는 편이 낫다.

**앞으로 볼 포인트.** skills.sh가 순위 산정과 스캔 게이트를 어떻게 바꾸는지, 그리고 실제 피해 사례가 확인되는지다.

<img src="/blog/images/2026-12-23-ai-news-briefing/leaderboard.webp" alt="동일한 가짜 스킬 상자들이 리더보드 계단을 채워 정상 패키지를 아래로 밀어내고 숨은 함정이 드러나는 일러스트" style="width:100%;max-width:100%;height:auto;" loading="lazy" decoding="async">

## 2. DeepMind 보안 감독 에이전트 — 프롬프트가 아니라 '행동'을 실행 전에 검사한다

**배경.** 프롬프트 인젝션은 웹페이지·문서에 숨은 지시로 에이전트의 도구 호출을 조종한다. 입력·출력만 검사해서는 명령 실행, 파일 접근, 외부 전송 같은 실제 행동을 막기 어렵다.

**핵심 내용.** Google DeepMind가 21일 공개한 보안 감독 에이전트는 도구 호출을 실행 직전에 단계별로 점검한다. 대부분은 규칙 기반 코드가 판단하고 AI 추론은 필요할 때만 쓰는 혼합 방식이며, 일상 작업은 통과, 위협은 차단, 낯선 사이트로 데이터 전송 같은 고위험 행동은 승인 대기로 멈춘다. 자체 발표 수치로는 오픈소스 공격 프레임워크 시험에서 성공한 공격이 AI 단독 감시 대비 4분의 1, 다중 에이전트 레드팀에서는 절반으로 줄었다. 다만 제3자 평가 수치는 비교 기준에 따라 해석이 달라진다. 기존 안전장치만 쓸 때 공격 성공률 0.999%가 0.445%로 낮아진 것이 백서 수치이며, 약 2.9배 감소는 방어 장치가 전혀 없을 때와의 비교다. 운영 환경에서는 도구 호출의 1.43%가 경고 대상, 정상 호출의 98.8%가 승인됐다고 한다. 사내 개발자 작업 수천만 건에 적용됐고 Antigravity Auto 모드와 Gemini 앱 코드 실행부터 단계 도입 중이다. ([Google DeepMind 공식 블로그, 2026-12-21](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/); [AI 테크 브리핑 정리, 2026-12-23](https://edtechnewsroom.com/ai-tekeu-beuriping-12weol-23il-ojeon-gugeul-dibmaindeu-ai-eijeonteu-boan-gamdog-munsyas-kimi-k3-2-peulraesi-indiaena-ai-gyoweon-yangseong-hyeobryeog/))

**왜 중요한가.** 감독을 또 다른 LLM 판단에만 맡기지 않고 규칙 코드가 1차 게이트를 맡는 구조가 핵심이다. 결정론적 차단은 재현 가능하고, 승인 대기는 인간 판단이 필요한 지점만 남긴다.

**개발자 관점 시사점 — 하네스 관점.** 듀얼 검수가 '결과물 검수'라면, 이건 '행동 검수'다. 검수 하네스에 파일 삭제, 외부 전송, 자격증명 접근 같은 도구 호출 등급표를 두고, 등급별 통과·승인·차단을 기계 규칙으로 먼저 거른 뒤 LLM 검수자를 붙이는 순서가 맞다. 경고율 1.43%와 정상 승인율 98.8% 같은 운영 지표 없이는 감독 도입이 곧 병목이 된다.

**앞으로 볼 포인트.** 백서 수치가 독립 평가에서 재현되는지, 감독 규칙이 공개·설정 가능해지는지다.

<img src="/blog/images/2026-12-23-ai-news-briefing/supervisor.webp" alt="보안 감독 로봇이 코딩 에이전트의 도구 호출을 통과·승인·차단 게이트로 검사하고 스마트폰 머지 화면이 있는 일러스트" style="width:100%;max-width:100%;height:auto;" loading="lazy" decoding="async">

## 3. Kimi K3.2 Flash — 단가는 싸지만 출력이 길어 실제 비용이 뒤집힐 수 있다

**배경.** Moonshot AI의 첫 소형 모델로, 상위 K3.1 Pro가 과제를 쪼개면 여러 Flash 에이전트가 병렬 처리하는 구조를 전제로 설계됐다. 어제 다룬 Gemini Helium과 같은 '하위 에이전트 전용 등급' 경쟁이다.

**핵심 내용.** 22일 출시, 컨텍스트 100만 토큰, 이미지·영상 네이티브 입력, 가격은 입력 100만 토큰당 0.30달러, 출력 1.20달러, 캐시 입력 0.6센트다. 자체 벤치마크 MMMU-Pro 83.9점으로 GPT-6.2 Sol 87.6점, Claude Opus 5.5 87.7점보다 낮다. Artificial Analysis 지능 지수는 43으로 K3.1 Pro와 동률이라는 집계도 있다. 문제는 출력 길이다. 과제당 생성 토큰이 약 27만 7,000개로 비교 모델 중앙값 7만 9,700개의 3배를 넘었고, Moonshot도 과한 설명·추론 경향을 인정했다. API와 오픈웨이트는 수주 내 예정이며 Huawei Ascend 950DT 등 중국산 칩도 지원한다. ([Moonshot AI Kimi 공식 블로그, 2026-12-22](https://www.kimi.ai/blog/kimi-k3-2-flash); [SiliconANGLE 원문을 정리한 AI 테크 브리핑, 2026-12-23](https://edtechnewsroom.com/ai-tekeu-beuriping-12weol-23il-ojeon-gugeul-dibmaindeu-ai-eijeonteu-boan-gamdog-munsyas-kimi-k3-2-peulraesi-indiaena-ai-gyoweon-yangseong-hyeobryeog/); [AI daily Dec 22, 2026](https://vcdx133.com/2026/12/22/ai-daily-dec-22-2026/), 2026-12-22)

**왜 중요한가.** 토큰 단가표만으로 모델 비용을 비교하면 틀린다. 실제 비용은 단가 × 생성량이며, 장황한 소형 모델은 싼 단가를 긴 출력으로 상쇄한다.

**개발자 관점 시사점 — 하네스 관점.** 하위 에이전트에 싼 모델을 붙일 때는 출력 상한, 구조화 응답 강제, 과제당 토큰 예산을 하네스 쪽에서 걸어야 한다. 검수 지표도 '토큰 단가'가 아니라 '수용된 결과 1건당 총 토큰'으로 재는 편이 정확하다. 공식 블로그도 범위 이탈 가능성을 인정하며 프롬프트나 `AGENTS.md`에 명시적 경계를 두고 샌드박스·디렉터리 권한·승인 통제를 함께 쓰라고 권한다.

**앞으로 볼 포인트.** API 공개 후 실제 코딩 과제에서의 토큰 소비와, 출력 길이를 줄인 후속 튜닝이 나오는지다.

## 4. Devin iPhone·Antigravity 모바일 — 폰은 코딩 화면이 아니라 '판단 호출' 화면이 됐다

**배경.** 코딩 에이전트 실행은 클라우드나 데스크톱에 남고, 개발자는 세션 시작과 승인만 맡는 분업이 굳어지고 있다.

**핵심 내용.** Cognition은 22일 Devin을 iPhone·iPad 앱스토어에 정식 출시했다. 9월 28일부터 이어진 대기자 베타를 마친 것으로, 폰에서 세션을 시작하면 클라우드에서 계속 돌고 입력이 필요할 때 푸시가 온다. PR 검토·머지와 라이브 음성 세션이 가능하며, 'Needs' 섹션에 결정이 필요한 항목이 PR과 함께 모인다. 앱은 무료, 인앱 결제는 Pro 월 25.99달러, Max 월 259.99달러로 웹 직접 결제보다 비싸다. Android 앱은 Google Play 오픈 테스트 중이며 Devin 봇이 만들었다고 한다. 하루 앞선 21일에는 Google Antigravity 모바일 앱도 Android·iOS로 나왔다. ([TechCrunch, 2026-12-22](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/))

**왜 중요한가.** 모바일 앱의 본질은 작은 IDE가 아니라 승인 큐다. 에이전트가 길게 일할수록 병목은 타이핑이 아니라 인간 판단의 지연이며, 푸시와 머지 버튼이 그 지연을 줄인다.

**개발자 관점 시사점 — 하네스 관점.** 검수 하네스도 같은 방향으로 설계할 수 있다. 검수자가 막힌 지점, 승인 대기, 머지 가능 상태를 한 큐로 모으고, 폰에서는 diff 요약과 판정만 보게 하면 된다. 다만 작은 화면에서 머지까지 허용하면 검수 깊이가 얕아지므로, 위험 등급이 높은 변경은 데스크톱 검수를 강제하는 규칙이 필요하다.

**앞으로 볼 포인트.** 푸시 지연, 세션 시작 시간, 모바일 머지의 실제 수용률 같은 운영 수치가 공개되는지다. 현재는 확인이 필요하다.

## 5. 삼성·SK하이닉스 중국 공장 장비 허가, 12월 31일 만료 — 예외 법안과 별개의 시한

**배경.** 미국은 지난해 말 중국 내 외국계 반도체 공장의 검증된 최종 사용자(VEU) 지위를 종료하고 1년 단위 장비 반입 허가 체제로 바꿨다. 기존 공장 운영·유지 장비는 허용하되 증설·고도화는 제한한다는 방침이다.

**핵심 내용.** 삼성전자 시안 낸드 공장, SK하이닉스 우시 D램·다롄 낸드 공장의 2026년분 허가가 12월 31일 만료되며, 2027년분 허가가 확정됐다는 보도는 아직 없다. 지난해에는 만료 하루 전인 12월 30일에 승인됐다. 한편 미국 하원은 21일 수출통제 현대화법안을 찬성 331표, 반대 0표로 통과시켰다. 동맹국의 대중국 장비 수출 동참을 압박하는 MATCH Act가 포함됐고, 기존 공장은 소유·운영 요건을 충족하면 새 규제 일부를 면제받을 수 있으나, 이는 연간 장비 허가와 별개다. 법안은 대통령 서명을 앞두고 있다. 삼성은 시안에서 286단 낸드 전환을, SK하이닉스는 다롄에서 240단 초과 공정 전환을 추진 중이라 전환용 장비가 허가 범위에 들어가는지가 쟁점이다. ([이투데이, 2026-12-22 전후 보도](https://www.etoday.co.kr/news/view/2663431?trc=view_joinnews); [헤럴드경제 영문판, 2026-12-15](https://biz.heraldcorp.com/article/10969666))

**왜 중요한가.** AI 메모리 공급은 모델 경쟁의 물리적 상한이다. 허가가 늦거나 범위가 좁아지면 중국 공장의 공정 전환 속도가 늦어지고, 이는 낸드·D램 공급 계획 전체에 번진다.

**개발자·투자자 관점 시사점.** 볼 것은 법안 통과 자체보다 2027년 허가의 시점과 품목 범위다. '예외 적용' 헤드라인과 '장비 반입 허가'를 혼동하면 판단이 어긋난다. 만료 직전 승인이라는 지난해 패턴이 반복되는지도 확인 지점이다.

**앞으로 볼 포인트.** 12월 31일 전후 2027년 허가 발표 여부와, 공정 전환 장비의 포함 여부다.

---

**짧은 단신.** OpenAI GPT-6.2 Cyber가 Daybreak Red 선별 고객에게 열렸고 ExploitBench Plus 임의 코드 실행 82.7%라는 자체 수치가 보도됐다. 독립 검증은 확인이 필요하다. ([OpenAI 공식 발표](https://openai.com/index/introducing-gpt-6-2-cyber/)) GitHub Copilot에는 Claude Opus 5.6·Sonnet 5.6이 정식 제공되기 시작했으며, Opus 5.6은 데이터 보존 정책 때문에 조직에서는 기본 꺼짐 상태다. ([GitHub Changelog, 2026-12-21](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/)) 국내에서는 K-AI Partnership 참여 기업·기관의 기술 검증·업무 협약·해외 진출 등 협력 성과가 192건으로 집계됐다. ([대한민국 정책브리핑, 과학기술정보통신부, 2026-12-22](https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795016)) Copilot 모델의 데이터 보존 조건은 [GitHub 공식 문서](https://docs.github.com/en/copilot/reference/ai-models/model-hosting)에서 확인할 수 있다. Deep Agents Code 0.2.29는 MCP OAuth 사전 등록과 프로젝트 `.env`가 샌드박스 엔드포인트를 덮지 못하게 막는 수정을 넣었고, Qwen Code 0.31.0은 작업공간 밖 읽기에 수동 확인을 요구하도록 바꿨다. OpenAI Agents Python 0.29.0에는 Agent2Agent 실행기가 추가됐다. ([AI daily Dec 22, 2026](https://vcdx133.com/2026/12/22/ai-daily-dec-22-2026/), 2026-12-22; [The AI Loadout, 2026-12-22](https://theailoadout.com/newsletter/2026-12-22/))
