---
title: "윈도우 11에서 노트북 덮개를 닫아도 외부 모니터를 쓰려면"
description: "책상에서만 닫힌 노트북을 쓰도록 전원 사용 설정을 바꾸고, 외부 화면이 계속 꺼질 때 덮개 동작과 모니터 신호를 나눠 점검하는 순서예요."
pubDate: "2026-11-30T22:26:41Z"
category: "it"
tags: ["윈도우 11", "노트북 덮개", "외부 모니터", "전원 옵션", "Win+P"]
draft: false
thumbnail:
  src: "/images/windows11-close-lid-external-monitor/thumbnail.webp"
  alt: "닫힌 노트북 옆의 외부 모니터로 작업을 이어가는 사람"
  width: 1200
  height: 1200
---

- <strong>어댑터를 꽂고 책상에서만 쓴다면 ‘전원 사용’ 열만</strong> ‘아무 것도 안 함’으로 바꿔 보세요.
- 덮개를 열어 둔 채 외부 화면이 나오는지 먼저 확인해요. 외부 모니터 1대만 쓸 땐 <strong>Win + P → 두 번째 화면만</strong>을 선택할 수 있어요.
- 닫는 순간 꺼지면 덮개 동작부터, 한참 뒤에 꺼지면 화면·절전 시간부터 봐요. 열린 상태에서도 ‘신호 없음’이면 케이블과 모니터 입력이 먼저예요.

## 먼저 덮개와 영상 신호를 따로 확인해요

윈도우 11 노트북에 화면 하나와 외부 키보드·마우스를 연결해 책상에 두고 쓰는 경우예요. 노트북을 아직 닫지 말고 충전기를 연결하세요. 다음으로 모니터 전원을 켜고, 모니터 메뉴에서 지금 꽂은 HDMI 또는 DisplayPort 입력을 고릅니다. USB-C 독을 쓴다면 연결이 제대로 됐는지와 노트북이 실제로 외부 전원을 받고 있는지를 각각 확인해요. 독에 케이블이 꽂혀 있다는 사실만으로 노트북이 충전 중이라고 가정하지 마세요.

외부 화면이 보이면 키보드에서 <strong>Win + P</strong>를 눌러요. 윈도우의 화면 출력 선택지는 4개예요. ‘PC 화면만’, ‘복제’, ‘확장’, ‘두 번째 화면만’ 중에서 고를 수 있습니다. 열린 노트북과 모니터를 모두 쓰려면 ‘확장’, 모니터 1대에만 띄우려면 ‘두 번째 화면만’이 맞아요. 여기서 화면만 바꿔도 뒤에서 설명하는 덮개 전원 동작은 그대로예요. 연결과 화면 선택은 [Microsoft 다중 모니터 안내](https://support.microsoft.com/ko-kr/windows/hardware/display-graphics/how-to-use-multiple-monitors-in-windows)에서도 확인할 수 있어요.

## 전원 사용과 배터리 사용을 따로 설정해요

1. 시작 메뉴에서 <strong>제어판</strong>을 열어요. 찾기 어렵다면 <code>Win + R</code>에서 <code>control</code>을 실행하세요.
2. 제어판의 <strong>전원 옵션</strong> 왼쪽에서 ‘덮개를 닫으면 수행되는 작업 선택’을 열어요. 범주 보기라면 ‘하드웨어 및 소리’ 아래에서 전원 옵션을 찾을 수 있어요.
3. ‘덮개를 닫을 때’ 행에는 <strong>배터리 사용과 전원 사용, 두 열</strong>이 있어요. 책상에서만 쓰려면 전원 사용 열만 ‘아무 것도 안 함’으로 바꾸고, 배터리 열은 기존의 절전 등 원하는 값으로 남겨요. 변경 사항을 저장하세요.
4. 작업 중인 파일을 저장한 다음 덮개를 닫고 외부 키보드와 마우스로 창을 전환해 보세요. 화면뿐 아니라 입력도 되는 걸 확인한 뒤 평소 업무를 시작하면 됩니다.

일부 윈도우 11 화면에서는 설정 앱의 ‘시스템 → 전원 및 배터리 → 덮개, 전원, 절전 단추 컨트롤’에도 같은 항목이 나와요. 안 보이면 제어판 경로를 쓰세요. 화면 예시는 [삼성전자서비스 전원 옵션 안내](https://www.samsungsvc.co.kr/solution/39581), 동작 자체는 [Microsoft의 덮개 닫기 옵션 설명](https://learn.microsoft.com/en-us/windows-hardware/customize/power-settings/power-button-and-lid-settings-lid-switch-close-action)에서 확인할 수 있어요.

<img src="/blog/images/windows11-close-lid-external-monitor/desk-battery-choice.webp" width="1536" height="1024" loading="lazy" style="display:block;width:100%;height:auto" alt="책상에서 충전기를 쓰는 전원 사용 열은 아무 것도 안 함, 이동 시 배터리 열은 기존 절전을 유지하라는 비교 그림">

## 꺼지는 순간에 따라 점검할 곳이 달라요

<table style="width:100%;table-layout:fixed;overflow-wrap:anywhere">
<thead><tr><th scope="col">지금 보이는 증상</th><th scope="col">먼저 확인할 곳</th></tr></thead>
<tbody>
<tr><td>열면 정상, 닫는 즉시 멈춤</td><td>전원 사용 열에 저장했는지, 노트북이 충전 중인지</td></tr>
<tr><td>닫고 나서 한동안 잘 나오다가 꺼짐</td><td>전원 및 배터리의 화면 끄기·절전 시간</td></tr>
<tr><td>열어 둔 상태에서도 ‘신호 없음’</td><td>모니터 입력, 케이블, 독을 뺀 직접 연결</td></tr>
</tbody>
</table>

덮개를 열었을 때도 화면이 없다면 먼저 외부 모니터 1대만 남겨요. 독을 거치던 케이블을 영상 출력이 되는 노트북 포트에 직접 연결할 수 있다면 그렇게 테스트하세요. 모니터 입력 메뉴가 물리 포트와 맞는지도 확인해요. 노트북 화면은 보이는데 다른 화면이 목록에 없다면 ‘설정 → 시스템 → 디스플레이 → 여러 디스플레이 → 검색’을 눌러 볼 수 있어요. 처음부터 독·케이블·모니터를 모두 바꾸면 어느 연결에서 문제가 생겼는지 확인하기 어려워요. [Microsoft 외부 모니터 문제 해결](https://support.microsoft.com/ko-kr/windows/hardware/display-graphics/troubleshoot-external-monitor-connections-in-windows)에서도 연결 장치와 케이블 점검 방법을 볼 수 있어요.

<img src="/blog/images/windows11-close-lid-external-monitor/black-screen-split.webp" width="1536" height="1024" loading="lazy" style="display:block;width:100%;height:auto" alt="닫는 순간 꺼지면 덮개 설정, 잠시 뒤 꺼지면 절전 시간, 열어도 신호가 없으면 케이블부터 확인하는 흐름">

## 자주 묻는 질문

**덮개를 닫았으니 그대로 가방에 넣어도 되나요?** 책상에서 ‘아무 것도 안 함’을 쓰면 닫았다는 이유만으로 잠들지 않아요. 이동 전에는 절전, 최대 절전 또는 종료를 직접 선택하세요. 책상에서도 본체의 흡기구와 배기구를 막지 말고, 기종 설명서에 닫고 사용할 때의 안내가 있으면 그걸 우선하세요.

**설정이 회색이거나 저장해도 돌아와요.** 회사·학교에서 관리하는 노트북은 전원 연결 시와 배터리 사용 시 덮개 동작을 따로 지정할 수 있어요. 전원 옵션과 현재 전원 상태를 확인한 뒤 계속 바뀐다면 IT 담당자에게 문의하세요. 적용 가능한 정책은 [Microsoft 전원 정책 문서](https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-power)에서 설명해요.

**‘아무 것도 안 함’인데도 화면이 나중에 꺼져요.** 덮개 동작과 화면 끄기 시간은 다른 항목이에요. 덮개를 열고 놓아뒀을 때도 비슷한 시간 뒤 화면이 꺼지는지 비교해 보세요. ‘전원 및 배터리’에서 화면·절전 제한을 각각 확인하고, 배터리 설정까지 한꺼번에 해제할 필요는 없어요.

**외부 키보드가 완전히 꺼진 노트북도 켜 주나요?** 여기서 바꾼 설정은 이미 켜진 노트북이 덮개를 닫을 때 무엇을 할지 정하는 거예요. 종료 상태에서 외부 입력으로 켤 수 있는지는 별도 기능이라, 지원 여부를 모르면 일단 덮개를 열어 본체 전원 버튼으로 켜고 다시 닫는 편이 확실해요.
