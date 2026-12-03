---
title: "구글 스프레드시트에서 텍스트 나누기, 빈 칸이 밀리지 않게 하는 법"
description: "한 셀에 들어온 텍스트를 열로 분할하는 방법과 SPLIT으로 가운데 빈 항목을 보존하는 방법을 예제로 비교합니다."
pubDate: "2026-11-29T22:08:59Z"
category: "it"
tags: ["구글 스프레드시트", "SPLIT", "데이터 정리", "텍스트 나누기"]
draft: false
thumbnail:
  src: "/images/sheets-split-text-keep-empty-cell/thumbnail.webp"
  alt: "하나의 텍스트를 여러 열로 나누는 구글 스프레드시트 안내 표지"
  width: 1200
  height: 1200
---

- 한 번만 나눌 목록이라면 컴퓨터에서 <strong>데이터 → 텍스트를 열로 분할</strong>을 사용하세요.
- 원본이 자주 바뀌는 표라면 별도 열에 SPLIT을 두면 다시 나눌 필요가 없어요.
- 가운데 값이 비어 있는 행은 SPLIT의 마지막 인수를 FALSE로 두어야 다음 값이 왼쪽으로 당겨지지 않아요.

## 먼저 나눌 기준을 정해요

스프레드시트에 목록을 붙여넣었는데 각 줄이 한 셀로 들어오는 경우가 있어요. 예를 들어 A2에 <code>서울|민준|완료</code>가 들어 있고, 왼쪽부터 지역·담당·상태 순서라면 세로선 하나를 기준으로 세 열을 만들 수 있어요. 컴퓨터 브라우저에서 열고 셀을 편집할 수 있으면 별도 확장 프로그램이나 유료 도구 없이 할 수 있습니다. Google은 Android나 iPhone·iPad에서 해당 메뉴 작업을 할 때 컴퓨터에서 파일을 열도록 안내해요.

중요한 건 문장에 구분 기호가 보인다는 사실이 아니라, 행마다 그 기호가 같은 역할을 하는지예요. 이름과 부서 사이의 쉼표는 경계일 수 있지만, 메모 안의 쉼표는 문장 일부일 수 있어요. ‘서울 강동구’처럼 한 값 안에 띄어쓰기가 들어가면 공백으로 나누지 않는 게 좋아요. 먼저 첫 3~5행을 보고, 나눌 기호와 결과 열 수를 적어 두세요.

<table style="width:100%;table-layout:fixed;overflow-wrap:anywhere">
<thead><tr><th scope="col">작업 상황</th><th scope="col">어떤 방법이 맞나요?</th></tr></thead>
<tbody>
<tr><th scope="row">이미 입력한 자료를 한 번만 정리</th><td>데이터 메뉴에서 열로 분할</td></tr>
<tr><th scope="row">원본 값이 계속 바뀜</th><td>원본과 다른 열에서 SPLIT 수식 사용</td></tr>
<tr><th scope="row">중간에 빈 항목이 있음</th><td>SPLIT에서 빈 값을 제거하지 않도록 지정</td></tr>
<tr><th scope="row">인용부호 안에도 쉼표가 있는 CSV</th><td>문자만 기준으로 나누지 말고 원본 파일 가져오기를 우선 검토</td></tr>
</tbody>
</table>

<figure>
  <img src="/blog/images/sheets-split-text-keep-empty-cell/menu-or-formula.webp" width="1536" height="1024" style="width:100%;max-width:100%;height:auto;display:block" loading="lazy" decoding="async" alt="한 번 정리할 때는 메뉴, 값이 계속 바뀔 때는 함수가 알맞다는 비교 그림." />
  <figcaption>한 번 결과를 고정할지, 원본이 바뀌면 다시 계산할지가 선택 기준이에요.</figcaption>
</figure>

## 1. 메뉴로 한 번에 나누기

1. 작업 탭을 복제하거나 원본 열을 새 탭에 복사해 두세요. 결과가 들어갈 오른쪽에 데이터가 있다면 같은 탭에서 바로 실행하지 마세요. 원본을 A열에 복사했다면 세 항목을 담을 A~C열과 여유 공간을 비웁니다.
2. 헤더를 빼고 원본 텍스트가 있는 범위를 선택하세요. 위 메뉴에서 <strong>데이터 → 텍스트를 열로 분할</strong>을 고릅니다.
3. 구분 기호를 확인하세요. 쉼표라면 쉼표를, 세로선을 썼다면 맞춤 기호에 <code>|</code>를 지정해 봐요. 자동 감지로 원하는 결과가 나오지 않으면 직접 지정하세요.
4. 첫 행과 마지막 행, 값이 비어 있는 행을 각각 살펴봐요. 예상한 열 수를 넘어가는 행이 있다면 그 원본 셀의 기호부터 확인하세요. 오른쪽 데이터를 확인한 다음에 전체 목록에 적용하는 게 안전해요.

메뉴는 기존 값을 열로 나누므로 원본이 다음 주에 바뀐다고 설정이 다시 실행되지는 않아요. 한 번 정리한 결과만 저장할 때는 그 점이 오히려 편합니다.

## 2. 빈 항목을 유지하는 SPLIT 수식

A열을 그대로 두고 B2부터 읽기 좋은 표를 만들려면 B2에 아래 수식을 넣으세요. 결과가 세 칸이라면 오른쪽 C2와 D2도 비워야 해요. 이렇게 넣은 수식은 A2가 바뀌면 다시 계산됩니다. 여러 행에는 결과 범위를 확인한 뒤 수식을 아래로 복사해요.

<pre><code>=SPLIT(A2, "|", FALSE, FALSE)</code></pre>

첫 번째 FALSE는 구분 기호를 구성하는 글자를 각각 쓰지 않고, 지정한 문자열을 통째로 구분 기호로 쓰라는 뜻이에요. 세로선 하나에는 차이가 없지만, 예를 들어 공백을 포함한 <code> / </code>처럼 여러 글자를 경계로 쓸 때 중요해요. 두 번째 FALSE는 연속 구분 기호 사이의 빈 값을 없애지 말라는 뜻이에요. <code>서울||완료</code>라면 지역은 서울, 담당은 빈 칸, 상태는 완료로 남아요. 마지막 값을 생략하면 빈 항목을 제거하는 기본값이 적용되어 완료가 담당 칸으로 당겨질 수 있어요.

<figure>
  <img src="/blog/images/sheets-split-text-keep-empty-cell/empty-middle-column.webp" width="1536" height="1024" style="width:100%;max-width:100%;height:auto;display:block" loading="lazy" decoding="async" alt="지역 열은 서울, 담당 열은 빈 칸, 상태 열은 완료로 보이는 예시." />
  <figcaption>값이 없는 것과 열 자체가 사라지는 건 달라요. 다음 값이 어느 열에 들어가는지 확인하세요.</figcaption>
</figure>

## 자주 묻는 질문

<strong>구분 기호 앞뒤에 공백이 붙어 있어요.</strong> 같은 공백 패턴이라면 구분 기호를 통째로 맞출 수 있어요. 패턴이 일정하지 않다면 먼저 복사본에서 나눈 뒤 필요한 셀의 공백만 정리하세요. 사람 이름이나 주소에 원래 있는 띄어쓰기까지 모두 지우면 다른 오류가 생겨요.

<strong>수식을 넣었는데 결과가 펼쳐지지 않아요.</strong> 수식이 있는 셀의 오른쪽에 글자나 다른 수식이 남아 있는지 확인하세요. 겉보기에 비어 보여도 값이 있을 수 있으니 새 탭의 빈 영역에서 같은 예시로 먼저 확인해 보세요. 수식 구문 오류라면 시트의 지역 설정에 맞는 인수 구분 기호도 확인하세요.

<strong>완성한 표만 다른 사람에게 주려면 어떻게 해요?</strong> 원본 열을 함께 공유할 필요가 없다면 결과를 복사해 별도 탭이나 새 파일에 값만 붙여넣으세요. 결과가 빈 것처럼 보이는 자리와 머리글이 잘 맞는지 다시 확인하고, 공유 범위에 원본이나 숨김 탭이 포함되지 않았는지 살피세요.

## 공식 안내

- [Google: 텍스트를 열로 분할하기](https://support.google.com/docs/answer/6325535?hl=ko): 컴퓨터에서 메뉴를 쓰는 방법
- [Google: SPLIT 함수](https://support.google.com/docs/answer/3094136?hl=ko): 각 인수와 빈 값 처리 방식
- [Google Workspace 데이터 정리 도움말](https://support.google.com/a/users/answer/9604139?hl=ko): 구분 기호와 공백 정리
