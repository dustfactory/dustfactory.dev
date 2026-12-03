---
title: "엑셀 틀 고정: 첫 행과 첫 열을 동시에 보려면 B2부터"
description: "엑셀에서 제목 행과 이름 열을 동시에 고정하는 방법을 B2, B3, C3 예제로 설명해요. 고정 취소, 창 나누기, 인쇄 제목 차이도 함께 정리했어요."
pubDate: "2026-11-30T16:24:34Z"
category: "it"
tags: ["엑셀", "틀 고정", "행 고정", "열 고정", "스프레드시트"]
draft: false
thumbnail:
  src: "/images/excel-freeze-rows-and-columns/thumbnail.webp"
  alt: "엑셀에서 B2를 선택하면 1행과 A열이 함께 고정되는 안내 표지"
  width: 1200
  height: 1200
---

- <strong>1행과 A열을 동시에</strong> 남기려면 <strong>B2</strong>를 선택하고 <strong>보기 → 틀 고정 → 틀 고정</strong>을 눌러요.
- 두 줄 제목과 이름 열을 남기려면 B3, 제목 2줄과 왼쪽 2열을 남기려면 C3예요.
- 셀을 고른 뒤에는 <strong>첫 행 고정</strong>이나 <strong>첫 열 고정</strong>이 아니라, 메뉴 안의 일반 <strong>틀 고정</strong>을 선택하세요.

## 표에서 뭘 잃어버리는지부터 보세요

월별 지출표에서 아래로 내리면 항목 이름은 남아도 어떤 숫자가 어느 달인지 헷갈려요. 옆으로 밀면 이번에는 월은 보이는데 누구의 기록인지 알려 주는 왼쪽 열이 사라질 수 있어요. 첫 행에 월이 있고 A열에 이름이 있다면, 행과 열을 각각 해 보려고 두 메뉴를 번갈아 누를 필요가 없어요. 두 표지의 바로 바깥인 B2를 한 번 선택하면 됩니다.

이 안내는 Microsoft 365 또는 Excel 데스크톱에서 넓은 표를 보려는 분을 위한 것이에요. Microsoft 지원 문서에는 웹용 Excel과 여러 데스크톱 버전도 적용 대상으로 나와요. 다만 화면 폭이나 버전에 따라 메뉴가 접혀 보일 수 있어요. 파일의 값이나 열 순서를 바꾸는 기능이 아니므로, 긴 자료를 훑어보거나 행과 열의 교차값을 입력할 때 편해요.

## 원하는 모양에 맞춰 셀을 골라요

<table style="width:100%;table-layout:fixed;overflow-wrap:anywhere">
<thead><tr><th>남겨 둘 영역</th><th>선택할 셀</th><th>메뉴</th></tr></thead>
<tbody>
<tr><td>1행만</td><td>선택할 주소 없음</td><td>첫 행 고정</td></tr>
<tr><td>A열만</td><td>선택할 주소 없음</td><td>첫 열 고정</td></tr>
<tr><td>1행과 A열</td><td>B2</td><td>틀 고정</td></tr>
<tr><td>1~2행과 A열</td><td>B3</td><td>틀 고정</td></tr>
<tr><td>1~2행과 A~B열</td><td>C3</td><td>틀 고정</td></tr>
</tbody>
</table>

<img src="/blog/images/excel-freeze-rows-and-columns/anchor-cell.webp" alt="두 열 A·B와 두 행 1·2이 있는 간단한 표에서 B2를 선택하면 위 1행과 왼쪽 A열이 고정된다는 개념 그림" width="1536" height="1024" loading="lazy" style="display:block;width:100%;height:auto" />

규칙은 한 문장으로 기억할 수 있어요. <strong>남길 행 바로 아래, 남길 열 바로 오른쪽이 만나는 셀</strong>을 선택합니다. 선택한 셀은 고정 영역에 포함되지 않아요. 예를 들어 B2를 누르면 그 위로 1행이 있고, 그 왼쪽으로 A열이 있죠. B3라면 왼쪽은 그대로 A열이지만 위쪽에는 행 두 개가 있어요. C3를 누르면 그 위 두 행과 왼쪽 두 열이 함께 남습니다. 월 이름뿐 아니라 두 번째 줄의 단위까지 필요하면 B2 대신 B3를 고르세요.

## 새 틀 고정을 설정하고 확인하는 순서

1. <strong>먼저 표의 왼쪽 위로 돌아가요.</strong> 위에 제목이나 파일 설명이 2줄 있는지 보고, 실제 제목이 몇 행까지 차지하는지 확인하세요. 보이고 싶은 영역보다 행이 하나 더 남아도 되는지 함께 판단하는 편이 좋아요.
2. <strong>이미 고정되어 있다면 먼저 취소해요.</strong> 보기 탭의 틀 고정 메뉴에 들어가 <strong>틀 고정 취소</strong>가 보이면 기존 설정부터 풀어요. 기존 경계 위에 새 경계를 겹쳐 두려고 하지 마세요.
3. <strong>주소에 맞춰 셀을 한 개 선택해요.</strong> 1행과 A열을 남길 거라면 B2예요. 왼쪽 위 이름 상자에 주소가 B2로 보이는지 확인하고 <strong>보기 → 틀 고정 → 틀 고정</strong>을 선택해요. 전체 행이나 A열을 고르는 것과 결과가 달라요.
4. <strong>아래와 오른쪽으로 각각 스크롤해요.</strong> 예를 들어 10행 근처까지 내렸을 때 1행이 남고, F열 쪽으로 이동했을 때 A열이 남는지 확인하세요. 한 방향만 확인하고 끝내면 첫 행 또는 첫 열만 고정된 것을 놓칠 수 있어요.
5. <strong>잘못됐으면 취소하고 주소를 다시 정해요.</strong> A열까지 남기려 했는데 왼쪽이 함께 움직이면 B2 대신 A2를 눌렀는지, 일반 틀 고정이 아닌 첫 행 고정을 골랐는지 확인하세요. 반대로 아래쪽 제목까지 너무 많이 움직이지 않으면 고정할 마지막 행을 한 줄 줄여 보세요.

<img src="/blog/images/excel-freeze-rows-and-columns/freeze-or-split.webp" alt="스크롤 중 제목을 남기는 틀 고정, 워크시트를 별도 영역으로 보는 나누기, 종이에 제목을 반복하는 인쇄 제목을 비교한 그림" width="1536" height="1024" loading="lazy" style="display:block;width:100%;height:auto" />

## 나누기와 인쇄 제목은 쓸 때가 달라요

한 워크시트의 10행과 500행을 화면에서 따로 오가며 보고 싶다면 창을 <strong>나누기</strong>하는 쪽이 맞아요. 워크시트에 서로 다른 보기 영역을 만드는 기능입니다. 반대로 고정은 위쪽 제목이나 왼쪽 이름이 움직이지 않게 두고 나머지만 스크롤하는 거예요. 구분선이 생겼다고 무조건 틀 고정이 성공한 것은 아니니, 보기 메뉴에서 선택한 기능과 양쪽 스크롤 동작을 확인해요.

인쇄하거나 PDF로 만들 때 모든 페이지에 표 제목이 있어야 한다면 <strong>페이지 레이아웃 → 인쇄 제목</strong>이 필요해요. 예를 들어 처음 두 행을 매 페이지 위에 표시하려면 반복할 행을 `$1:$2`로 지정해요. 화면 틀 고정이 인쇄 설정을 대신하지는 않아요. 웹용 Excel에서 인쇄 제목을 반복하는 것이 필요하면 Microsoft 안내에 따라 데스크톱에서 열고 인쇄 미리보기의 두 번째 페이지까지 확인하세요.

## 자주 묻는 질문

<strong>표가 4행부터인데 4행만 남기고 위 행은 움직이게 할 수 있나요?</strong>  
틀 고정은 선택한 셀보다 위쪽을 이어서 남기는 방식이에요. 5행의 셀에서 틀을 고정하면 위의 제목 4행만 따로 붙는 게 아니라 1~4행이 고정돼요. 위 설명을 이동할 수 있는 문서라면 표 제목을 첫 행 가까이 두는 편이 화면 공간을 절약해요.

<strong>첫 행 고정 다음에 첫 열 고정도 누르면 둘 다 남나요?</strong>  
두 개를 쌓는 방식으로 하지 말고 기존 고정을 취소한 뒤 B2에서 일반 틀 고정을 한 번 사용하세요. 같은 방법으로 고정할 행과 열 수를 바꿀 수 있어요.

<strong>편집을 못 하게 잠그는 건가요?</strong>  
아니요. 스크롤할 때 보이는 영역만 정합니다. 셀 입력이나 삭제를 막고 싶다면 틀 고정이 아니라 별도의 보호 설정을 확인해야 해요.

공식 안내: [Microsoft Excel 틀 고정](https://support.microsoft.com/ko-kr/excel/get-started/freeze-panes-to-lock-rows-and-columns) · [틀 고정 취소](https://support.microsoft.com/ko-kr/excel/unfreeze-locked-panes) · [인쇄 페이지마다 특정 행이나 열 반복](https://support.microsoft.com/ko-kr/excel/repeat-specific-rows-or-columns-on-every-printed-page)
