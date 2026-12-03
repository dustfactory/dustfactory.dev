---
title: "AI 뉴스 심층 브리핑 — 2026년 11월 16일"
description: "GitHub 에이전트 스킬 가이드, OpenAI Daybreak 보안 에이전트, VS Code 1.146 로컬 하네스 폐지 예고 — 11월 16일 AI 뉴스 심층 브리핑."
pubDate: "2026-11-16T08:16:00Z"
tags: ["AI 뉴스", "AI 코딩 도구", "에이전트"]
category: "ai-news"
draft: false
---

11월 16일 AI 뉴스 심층 브리핑입니다. 워커 목록에 있던 AIPREF 공동 학습 옵트아웃은 이미 10월 31일·11월 1일 브리핑에서 다룬 주제라 이번 글에서는 뺐습니다. 10월 30일 발표된 내용이고, 워커가 적은 11월 14일은 날짜가 틀렸습니다.

## GitHub, 에이전트 스킬 실전 가이드 공개 — "한 번 만들어 어디서든"

GitHub이 11월 12일 블로그에 "Build once, run on any agent: A practical guide to agent skills"를 올렸습니다. GitHub Universe 2026 세션을 정리한 글입니다. 핵심 정의는 이렇습니다. 에이전트 스킬은 SKILL.md를 중심으로 한 버전 관리되는 디렉터리로, 반복 작업을 언제·어떻게 수행할지 적어둡니다. 단, 스킬은 지시문일 뿐 접근 권한이 아닙니다. "스킬은 데이터베이스를 조회하는 방법을 설명할 수는 있지만, 그 데이터베이스에 대한 접근을 주지는 않는다"는 문장이 가이드의 경계선입니다.

두 가지 사례가 나옵니다. 첫째, Proof Agent입니다. AI가 만든 변경을 독립 검증자가 원본 요청과 대조해 PASS·FAIL·PARTIAL로 판정하고, 근거를 변경된 파일에서 인용합니다. 중심 규칙은 "자기 검증은 검증이 아니다(self-verification is not verification)"입니다. 코딩 에이전트의 자체 평가를 검증자에게 주지 않고, 원본 요청과 diff만 주는 구조입니다. 둘째, Data Forge입니다. 지원 데스크 데이터 파이프라인을 forge-init(프로젝트 세부사항 파악 후 manifest 작성)·forge-builder(이슈부터 PR까지 조율)·forge-dbx(데이터 플랫폼 단일 접근 경로)·forge-lint(팀 표준 적용) 네 개 스킬로 나눕니다. 7단계마다 사람 체크포인트가 있고, 스키마 변경 전에는 승인을 받습니다.

이식성도 실전적으로 다룹니다. `skills/*/SKILL.md`를 원본으로 두고 패키징 스크립트로 클라이언트별 파일을 생성합니다. Claude Code용 `.claude-plugin/plugin.json`, Cursor용 `.cursor-plugin/plugin.json`, Copilot용 `.github/agents/*.agent.md`입니다. CI에서는 `node scripts/package.mjs --check`로 검증합니다. 스킬이 아닐 때, 즉 안정적 인터페이스·공유 상태·감사 추적·장시간 제어·모델 밖 권한 강제가 필요하면 애플리케이션을 만들라고도 합니다.

**하네스 관점:** 네 검수 하네스 구조와 정확히 겹칩니다. ui_reviewer/code_reviewer 듀얼 검수는 Proof Agent의 "독립 검증자" 패턴과 같고, AGENTS.md에 모든 걸 넣지 않고 역할별로 나누는 방향도 Data Forge의 스킬 분리 방식과 같습니다. 참고할 점은 두 가지입니다. 프로젝트 세부사항(경로·계정·도구 설정)은 스킬 본문에 박지 말고 manifest처럼 별도 파일로 빼면 다른 레포로 옮기기 쉽습니다. 그리고 스킬 단위로 나누면 Claude Code·Codex·Copilot 중 어느 쪽으로 옮겨도 지시문은 그대로 쓸 수 있습니다.

출처: GitHub Blog, 11/12

## OpenAI Daybreak — 공격·방어 에이전트 팀 상용화

OpenAI가 11월 12일 "Cyber at the Frontier" 키노트에서 Daybreak 보안 제품 두 가지를 내놨습니다. Daybreak Red Team은 웹앱을 상대로 하는 에이전트 팀 침투 테스트입니다. 소스 코드와 앱 맥락을 읽고 공격 경로를 탐색한 뒤, 스캐너·버그바운티·제보 내용을 검증하고 패치가 실제로 막는지까지 다시 테스트합니다. 얼리 액세스 신청을 받습니다. Daybreak Defense Factory는 ChatGPT 플러그인 형태의 리서치 프리뷰입니다. GitHub 레포를 연결하면 일회성 스캔, 새 커밋 감시, 예약 스캔을 하고, 취약점의 근본 원인을 추적해 테스트가 포함된 패치 초안을 만듭니다. 패치는 엔지니어가 검토한 뒤 draft PR로 엽니다. Snyk·Endor Labs·Wiz에서 발견 내용을 가져올 수 있습니다. 가격은 아직 공개되지 않았습니다.

모델 기반은 Daybreak Blue·Red 계열입니다. Defense Factory 에이전트는 The Register 보도 기준 GPT-6 Cyber 위에서 돕니다. GPT-6 Cyber의 ExploitGym 의도적 익스플로잇 성공률은 48.45%, GPT-6 Astra는 42.43%인데, 둘 다 OpenAI 자체 수치입니다. Codex Security CLI는 11월 11일에 오픈소스로 나왔습니다. `npx @openai/codex-security scan .`을 GitHub Actions나 GitLab CI에 넣는 방식입니다. Defense Factory는 그 CLI 위에 얹은 관리형 오케스트레이션 층이라고 보면 됩니다.

**하네스 관점:** 네 하네스에 바로 붙일 수 있는 건 CI 쪽입니다. Codex Security CLI를 GitHub Actions에 넣어 PR마다 스캔을 돌리는 건, 듀얼 검수에 보안 게이트를 하나 더 다는 것과 같습니다. 다만 주의할 점이 있습니다. Defense Factory처럼 에이전트가 패치까지 만드는 구조에서는 "검수 모델"과 "수정 모델"을 분리하는 원칙을 유지해야 합니다. 만든 에이전트가 자기 패치를 스스로 합격시키는 구조가 되면 Proof Agent 규칙을 어기는 셈입니다.

출처: OpenAI Daybreak, 11/12 / SecurityWeek, 11/13

## VS Code 1.146 — 로컬 에이전트 하네스 폐지 예고, Copilot 하네스로 일원화

VS Code 1.146이 11월 11일 스테이블로 나왔습니다. 새 기능은 에이전트 세션 관리에 집중돼 있습니다. 여러 프로젝트의 세션을 한곳에서 보는 실험적 Inbox 모드, 채팅 창을 독립적으로 배치하는 미리보기, Copilot Fusion을 포함한 모델 비교 강화입니다. 그런데 이번 릴리스의 실질적인 뉴스는 폐지 예고입니다. 로컬 에이전트 하네스(Local agent harness)가 deprecated 됐고 2027년 2월에 제거됩니다.

Copilot 하네스는 1.143부터 새 세션의 기본값이었습니다. Copilot SDK 기반으로 Agent Host를 통해 세션을 돌리기 때문에 백그라운드에서 계속되고, 에디터 창과 Agents 창 양쪽에서 접근할 수 있습니다. 로컬 하네스와 달리 관리형 샌드박스와 권한 정책을 강제한다는 점이 마이크로소프트가 내세우는 차이입니다. 로컬 하네스는 앞으로 3개월간 쓸 수는 있지만 기능이 동결됩니다. 새 기능은 Copilot 하네스에만 들어갑니다. 기업 관리 설정 `vscode.temporaryDefaultToLocalHarness`도 2월에 함께 사라집니다. 마이그레이션 가이드는 code.visualstudio.com/docs/agents/run/move-to-copilot에 있습니다.

개발자 관점: 로컬 하네스에 워크플로를 묶어둔 팀은 2027년 2월까지 옮겨야 합니다. 특히 로컬 모델을 VS Code에서 쓰던 경우(Copilot 하네스는 모델 선택·출력 길이 같은 제어권을 덜 줍니다)에는 마이그레이션 가이드대로 테스트를 미리 해보는 것이 좋습니다. 네 하네스처럼 에이전트를 읽기 전용으로 두고 쓰기를 한 경로로 묶는 구조라면, 하네스 교체가 샌드박스·권한 정책을 바꾸는 일이니 검수 규칙도 함께 점검해야 합니다.

출처: VS Code 릴리스 노트·Visual Studio Magazine, 11/11~12

## 단신

- **OpenAI 로보틱스팀 해체 (Fortune, 11/13):** 독립 로보틱스팀을 없애고 연구원은 Mark Chen 휘하의 메인 연구 조직으로, 하드웨어·응용 팀은 Greg Brockman의 Applied 조직으로 옮겼습니다. GPT-6 Astra 같은 범용 모델이 로봇을 직접 제어할 수 있다는 게 이유입니다. 엔비디아 연구 기준 RoboLab-120 시뮬레이션 조작 벤치마크에서 Astra 에이전트 74.8%, 최고 전문 모델 51.0%인데, 시뮬레이션 수치이고 가장 스캐폴딩이 많은 설정 기준이라 그대로 읽으면 안 됩니다. 2027년 휴머노이드 데모 목표는 유지된다고 합니다.
- **세무사 AI 부정행위 자백, 수능 AI 기기 점검 강화 (국내, 11/15):** 올해 세무사 시험 수석 합격자가 AI 스마트안경 부정행위를 자백하면서 청와대가 긴급대책회의를 열었습니다. 국가자격시험 전체 전수조사, 11월 19일 수능에서는 전 수험생 대상 AI 기기 점검 절차와 시험장별 판단 전담 인력 배치가 결정됐습니다.
- **Meituan LongCat-2.5 가중치 오픈소스 (11/10):** 11월 2일 API 출시된 1.6T MoE(약 48B 활성)·1M 컨텍스트 모델의 가중치가 11월 10일 MIT 라이선스로 공개됐습니다. "세부 미확인"이 아니라 HF 레포 생성·수정 날짜까지 확인된 공개입니다. 벤치마크 수치는 Meituan 자체 수치라 독립 검증 전입니다.

## 다음에 볼 것

11월 17일 엔비디아 실적 콜(임시 CEO 콜레트 크레스 첫 무대), 11월 18일 Anthropic IPO 가격 확정·19일 상장, 11월 20일 LangSmith 릴리스 이벤트.
