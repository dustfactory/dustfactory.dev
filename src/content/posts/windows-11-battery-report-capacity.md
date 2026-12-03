---
title: "윈도우 11 배터리 보고서 읽는 법: 충전 100%와 배터리 상태는 다릅니다"
description: "powercfg로 윈도우 11 배터리 보고서를 만들고, 설계 용량과 완전 충전 용량을 비교하는 방법입니다. 중고 노트북을 볼 때 확인할 항목도 정리했습니다."
pubDate: "2026-11-27T09:52:09Z"
category: "it"
tags: ["윈도우 11", "노트북 배터리", "배터리 보고서", "powercfg"]
draft: false
thumbnail:
  src: "/images/windows-11-battery-report-capacity/thumbnail.webp"
  alt: "배터리 보고서와 윈도우 11이라는 제목 아래 노트북의 두 용량을 비교하는 캐릭터"
  width: 1200
  height: 1200
---

- 윈도우 11 노트북에서 `powercfg /batteryreport`를 실행하면 배터리 보고서가 HTML 파일로 저장됩니다.
- **완전 충전 용량 ÷ 설계 용량 × 100**으로 새 배터리의 설계값 대비 현재 최대 용량을 계산합니다.
- 이 비율은 현재 남은 충전량이나 실사용 시간이 아닙니다. 숫자와 함께 최근 사용 기록을 보고, 갑자기 꺼진다면 제조사 진단도 확인하세요.

아침에 100%까지 충전했는데 점심 전에 다시 충전기를 꽂게 된다면, 먼저 **얼마나 많이 담을 수 있는지**와 **얼마나 빨리 쓰는지**를 나눠 보세요. 배터리가 예전보다 적게 담는 경우와, 화면을 밝게 켜거나 무거운 앱을 돌려서 빨리 쓰는 경우는 대처가 다릅니다. 보고서는 배터리가 달린 윈도우 11 노트북과 태블릿에서 별도 프로그램 없이 만들 수 있습니다. 중고 기기를 볼 때도 판매자가 보여주는 작업 표시줄의 100% 숫자보다 참고할 정보가 많습니다.

## 1. 배터리 보고서 만들기

1. 시작 메뉴에서 **명령 프롬프트**를 검색합니다. 우클릭하고 **관리자 권한으로 실행**을 선택합니다. 회사나 학교 기기라 관리자 실행이 막혀 있다면 정책을 바꾸지 말고 담당자에게 문의하세요.
2. 아래 명령을 한 줄 입력하고 Enter를 누릅니다. 전원 설정을 바꾸는 명령이 아니라 보고서 파일을 만드는 명령입니다.

```text
powercfg /batteryreport
```

3. 명령을 실행한 창에 표시된 저장 경로를 확인합니다. 파일 탐색기에서 해당 위치로 이동해 `battery-report.html`을 두 번 눌러 브라우저로 엽니다. 저장 위치를 추측해 폴더를 뒤지기보다 화면에 표시된 경로를 쓰는 편이 빠릅니다.
4. 브라우저에서 **Installed batteries**로 내려갑니다. 찾기 어렵다면 Ctrl+F를 눌러 **DESIGN CAPACITY** 또는 **FULL CHARGE CAPACITY**를 검색하세요. 배터리가 둘 이상이면 서로 다른 배터리의 행을 섞어 계산하지 않습니다.

<figure><img src="/blog/images/windows-11-battery-report-capacity/report-steps.webp" alt="관리자 명령 프롬프트를 열고 powercfg /batteryreport를 실행한 뒤 결과 HTML을 브라우저에서 여는 순서" width="1536" height="1024" style="max-width:100%;height:auto" loading="lazy" decoding="async"><figcaption>명령이 알려 준 경로에서 HTML을 열면 됩니다. 그림은 실제 윈도우 화면이 아닙니다.</figcaption></figure>

## 2. 설계 용량과 완전 충전 용량 비교하기

| 표시 | 무엇을 알려주나 | 같이 보면 좋은 항목 |
| --- | --- | --- |
| DESIGN CAPACITY | 배터리를 설계할 때 기준으로 삼은 용량 | 같은 배터리의 FULL CHARGE CAPACITY |
| FULL CHARGE CAPACITY | 현재 완전히 충전했을 때 담을 수 있다고 보고된 용량 | Battery capacity history |
| CYCLE COUNT | 기기가 보고한 충방전 주기 수 | 비어 있다면 용량과 사용 기록을 우선 확인 |
| 작업 표시줄의 충전량 % | 지금 배터리가 차 있는 정도 | 장기적인 최대 용량과는 따로 봄 |

예를 들어 설계 용량이 **60,000 mWh**, 완전 충전 용량이 **45,000 mWh**라면 `45,000 ÷ 60,000 × 100 = 75%`입니다. 비교를 위해 만든 예시 숫자이며, 특정 모델의 측정값은 아닙니다. 두 숫자의 단위가 같아야 하고, 분모는 설계 용량입니다. 이 기기의 작업 표시줄이 100%여도, 두 용량을 비교한 값은 75%일 수 있습니다. 100%는 **현재 담을 수 있는 양을 기준으로 가득 찼다**는 뜻이기 때문입니다.

<figure><img src="/blog/images/windows-11-battery-report-capacity/capacity-example.webp" alt="가상의 설계 용량 60,000mWh와 완전 충전 용량 45,000mWh를 비교해 현재 최대 용량이 설계값의 75%임을 계산한 그림" width="1536" height="1024" style="max-width:100%;height:auto" loading="lazy" decoding="async"><figcaption>75%는 설계 용량 대비 비율입니다. 남은 충전량이나 앞으로 쓸 수 있는 시간이 아닙니다.</figcaption></figure>

## 3. 내 기기 점검과 중고 거래에 써보기

**예전보다 사용 시간이 짧아졌다면:** 보고서의 **Battery capacity history**에서 값이 한 번 튄 것인지, 기간을 두고 비슷한 방향으로 변했는지 먼저 봅니다. 용량이 크게 달라지지 않았는데도 사용 시간이 짧다면 **Recent usage**로 전원 연결과 배터리 사용 시점을 대조해 보세요. 같은 기기라도 화면 밝기와 실행하는 앱이 달라지면 사용 시간이 달라지므로, 다시 확인할 때는 비슷한 밝기와 작업 조건을 맞추는 게 좋습니다. 남은 시간이 예전과 다르다는 사실만으로 부품 문제를 확정할 수는 없습니다.

**중고 노트북을 확인한다면:** 판매자에게 최근 날짜로 만든 보고서에서 두 용량이 함께 보이는 부분만 요청하세요. 보고서를 통째로 공유하면 컴퓨터 이름과 사용 시각 같은 정보가 함께 보일 수 있습니다. 만날 수 있다면 수치만 보고 끝내지 말고 충전기를 뺀 상태에서도 켜져 있는지, 잔량 표시가 갑자기 떨어지거나 바로 꺼지지는 않는지 보세요. 짧은 확인으로 하루 사용 시간을 보장할 수는 없지만, 보고서 숫자만으로는 알기 어려운 증상이 드러날 수 있습니다.

**사용 중 갑자기 꺼지거나 케이스가 벌어졌다면:** 꺼짐이 반복된다면 자료를 백업하고 해당 제조사의 진단이나 점검을 받는 편이 낫습니다. 배터리가 부풀어 외장이 벌어졌다면 보고서를 더 만들거나 눌러서 맞추지 말고 사용을 중지한 뒤 제조사 서비스에 문의하세요. 수치가 높아도 눈에 보이는 이상을 무시할 이유가 되지는 않습니다.

## 자주 묻는 질문

**75%라면 바로 배터리를 교체해야 하나요?**  
아닙니다. 이 글의 75%는 계산 예시입니다. 제조사와 모델에 따라 진단 기준이나 보증 조건이 다릅니다. Microsoft가 Surface 안내에서 제시하는 설계 용량의 70% 미만은 해당 제품의 교체 검토 안내이며, 윈도우 노트북 전체의 교체 기준은 아닙니다. 실제 사용 시간으로 필요한 작업을 할 수 있는지와 제조사 진단 결과를 함께 보세요.

**80%까지만 충전되는 것도 용량이 줄었다는 뜻인가요?**  
그 수치만으로는 판단할 수 없습니다. 스마트 충전처럼 현재 충전 잔량의 상한을 두는 기능도 있습니다. 상한 설정이 켜져 있는지와 보고서의 완전 충전 용량이 얼마인지는 따로 확인하세요.

**사이클이 비어 있으면 배터리를 안 쓴 건가요?**  
빈 칸은 0회라는 뜻이 아닙니다. 그 값이 없을 때는 두 용량과 사용 기록부터 보고, 주기 수가 꼭 필요하면 제조사 진단 도구가 보여주는지 확인하세요.

## 공식 출처

- [Microsoft 지원: Windows에서 배터리 관리와 보고서 만들기](https://support.microsoft.com/ko-kr/windows/experience/power-battery/caring-for-your-battery-in-windows)
- [Microsoft Learn: Powercfg 명령 옵션](https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options)
- [Dell 지원: Windows에서 노트북 배터리 상태 확인](https://www.dell.com/support/contents/ko-kr/article/product-support/self-support-knowledgebase/battery-and-power/battery)
- [Microsoft 지원: Surface 배터리 용량 확인과 교체 안내](https://support.microsoft.com/en-us/surface/battery/how-to-check-your-surface-battery-capacity)
