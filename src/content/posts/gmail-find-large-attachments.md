---
title: "Gmail에서 큰 첨부파일이 있는 메일만 찾는 검색어 4가지"
description: "Gmail에서 오래된 PDF, 큰 첨부 메일, Drive 링크를 구분해 찾는 검색 방법과 삭제 전 확인할 점을 정리합니다."
pubDate: "2026-11-29T23:09:17Z"
category: "it"
tags: ["Gmail", "첨부파일", "메일 검색", "저장용량"]
draft: false
thumbnail:
  src: "/images/gmail-find-large-attachments/thumbnail.webp"
  alt: "메일함에서 큰 첨부파일을 검색하는 Gmail 안내 표지"
  width: 1200
  height: 1200
---

- 큰 첨부 메일을 넓게 찾으려면 Gmail 상단 검색창에 <code>has:attachment larger:10M</code>을 넣으세요.
- PDF가 붙은 메일만 볼 때는 <code>filename:pdf</code>, 받은 기간을 좁힐 때는 <code>after:</code>와 <code>before:</code>를 붙이세요.
- Drive 링크로 받은 파일은 일반 첨부와 다르게 찾으세요. 검색만으로는 파일이나 메일이 삭제되지 않아요.

## 찾으려는 것이 메일인지 파일인지 먼저 정해요

메일함에서 예전 계약서 한 장을 찾아야 할 때와 저장 공간을 확보하려고 큰 이메일을 찾을 때는 검색 순서가 달라요. 계약서가 목적이면 발신자와 파일 형식을 먼저 넣는 편이 빠릅니다. 용량이 목적이라면 발신자를 제한하지 않고 크기부터 검색한 뒤, 필요한 문서가 섞여 있지 않은지 살펴보세요. 아래 검색어는 Gmail 개인 계정과 Gmail을 사용하는 조직 계정에서 검색창으로 입력하는 방식이에요. 별도 확장 프로그램이 필요하지 않습니다. 설명은 컴퓨터 웹의 Gmail 기준이라 모바일에서는 검색창이나 상세 필터의 위치가 조금 다를 수 있어요.

<table style="width:100%;table-layout:fixed;overflow-wrap:anywhere">
<thead><tr><th>목적</th><th>검색창에 붙여넣을 내용</th><th>무엇을 찾나</th></tr></thead>
<tbody>
<tr><td>큰 첨부 메일</td><td><code>has:attachment larger:10M</code></td><td>첨부가 있고 크기 조건을 충족하는 이메일</td></tr>
<tr><td>PDF가 붙은 큰 메일</td><td><code>filename:pdf larger:5M</code></td><td>PDF가 붙었고 이메일 크기가 5MB를 넘는 결과</td></tr>
<tr><td>2년 넘은 첨부 메일</td><td><code>older_than:2y has:attachment</code></td><td>검색 시점에서 2년보다 오래된 첨부 메일</td></tr>
<tr><td>Drive 파일이 포함된 메일</td><td><code>has:drive</code></td><td>Drive 파일을 포함한 메일</td></tr>
</tbody></table>

<img src="/blog/images/gmail-find-large-attachments/search-map.webp" width="1536" height="1024" style="width:100%;max-width:100%;height:auto;display:block" loading="lazy" decoding="async" alt="목적에 맞게 Gmail에서 첨부 있음, 이메일 크기, 파일 형식 조건을 조합하는 방법">

## 1. 10MB로 시작하고 조건을 하나씩 추가해요

컴퓨터에서 Gmail을 열고 위쪽 검색창에 <code>has:attachment larger:10M</code>을 입력한 뒤 Enter를 누르세요. 결과가 너무 많으면 <code>larger:20M</code>처럼 숫자를 올려 보세요. 반대로 찾던 후보가 없다면 다른 조건을 추가하기 전에 숫자를 5로 낮춰 봅니다. 조건을 한꺼번에 바꾸면 제목이 다른 건지, 크기 때문에 빠진 건지, 날짜를 잘못 기억한 건지 구분하기 어려워요. 첫 검색에서 몇 건이 나오는지 보고 조건을 한 개씩 바꾸면 훨씬 빨리 원인을 찾을 수 있습니다.

주의할 점은 <code>larger:</code>가 각 첨부파일 한 개의 크기를 비교하는 명령이 아니라는 거예요. 공식 검색 도움말은 이메일의 크기에 대한 연산자로 설명합니다. 여러 파일이 들어간 메일에도 적용되고, <code>filename:pdf larger:5M</code>의 결과라고 해서 각 PDF가 5MB를 넘는 것은 아니에요. 개별 파일 용량이 중요하다면 답장을 열고 첨부 목록을 확인한 뒤, 필요하면 다운로드해서 파일 정보를 확인하세요.

## 2. 특정 PDF를 찾을 때는 날짜나 발신자를 붙여요

예를 들어 2026년 10월에 받은 PDF가 필요하면 <code>filename:pdf after:2026/09/30 before:2026/11/01</code>을 먼저 입력하세요. 날짜 경계에서 보낸 메일이 안 보이면 검색 기간을 하루씩 넓힌 뒤 화면에 표시되는 날짜를 확인하는 게 좋아요. 발신자를 안다면 <code>from:sender@example.com</code>을 덧붙이세요. 여기서 주소는 예시이므로 실제 주소로 바꾸면 됩니다. 제목에 ‘정산’이 들어간 메일이면 <code>subject:정산</code>을 추가할 수 있어요. 반대로 발신자를 확신할 수 없다면 <code>from:</code>부터 빼고 결과를 비교하세요.

같은 이름의 PDF가 여러 통에 붙어 있을 때는 최근 것이 곧 최종본이라고 가정하지 마세요. 발신자, 날짜, 본문에 적힌 차수나 버전을 먼저 확인해요. ‘다시 보냅니다’처럼 새 파일을 보낸 이유가 있는 답장을 찾았으면, 그 메일에서 첨부를 직접 열어 문서 표지의 날짜나 수정 이력을 대조하세요. 회사나 학교 메일이면 다른 계정으로 전환한 채 검색하고 있지 않은지도 확인할 만해요.

## 3. Drive 링크와 스팸함·휴지통은 따로 확인해요

상대가 PDF 대신 Drive 공유 링크를 줬다면 <code>filename:pdf</code> 결과에 없을 수 있어요. 이때는 <code>has:drive</code>에 발신자나 날짜를 붙여 보고, 그래도 안 보이면 제목이나 기억나는 링크 문자열로 다시 찾으세요. Google은 개인 Gmail에서 총 첨부 크기가 25MB를 넘으면 Gmail이 일반 첨부 대신 Drive 링크를 추가한다고 안내합니다. 링크가 있는 메일을 찾았더라도 현재 그 파일을 열 수 있는지는 별개예요. 공유 권한이 거둬졌다면 파일 소유자에게 접근 권한을 요청해야 합니다.

스팸함이나 휴지통까지 보려면 같은 검색어 앞에 <code>in:anywhere</code>를 붙이세요. 예를 들어 <code>in:anywhere filename:pdf subject:정산</code>처럼 검색합니다. 다만 저장 공간을 줄이려는 중이라도 검색 결과를 한꺼번에 선택해 지우지 마세요. 먼저 내용 확인과 보존을 끝내고, 업무 자료라면 보관 규칙을 확인하세요. Gmail에서 메일을 보관처리하는 것은 받은편지함에서 빼는 동작이지 저장 공간을 비우는 동작이 아니에요. 휴지통 항목은 완전히 삭제되기 전까지 사용량에 포함될 수 있고, 휴지통을 비우면 되돌리기 어려워요.

<img src="/blog/images/gmail-find-large-attachments/result-branches.webp" width="1536" height="1024" style="width:100%;max-width:100%;height:auto;display:block" loading="lazy" decoding="async" alt="검색 결과가 비었을 때 파일 형식과 기간을 풀어보고, Drive 링크나 스팸함과 휴지통을 따로 찾는 순서">

## 자주 묻는 질문

### 한 메일에 PDF와 사진이 모두 있으면 검색되나요?

메일에 PDF 형식으로 인식되는 첨부가 있다면 <code>filename:pdf</code>로 찾을 수 있어요. PDF만 들어 있어야 하는 조건은 아닙니다. 이메일 전체 크기 조건까지 넣었다면 다른 첨부가 포함된 크기로 판단될 수 있으니 개별 PDF의 크기를 결과에서 추정하지 마세요.

### 검색어를 붙여넣었는데 빈 화면이면 어떻게 하죠?

조건을 하나씩 빼세요. 저는 크기 기준을 낮추고, 날짜를 넓히고, 마지막으로 첨부 조건을 빼서 제목이나 발신자로 다시 찾는 순서를 추천해요. 메일에 첨부가 아닌 링크가 들어 있었으면 크기 기준이나 PDF 조건을 아무리 낮춰도 그 결과가 나오지 않을 수 있습니다.

### 검색만 해도 공간이 줄어드나요?

아니요. 위 단계는 후보를 찾는 방법입니다. 용량을 확보하려면 보존 여부를 판단한 뒤 지우거나 계정 저장용량 관리 화면을 이용해야 해요. 중요한 파일을 남기는 것이 목적이면 검색과 확인까지만 해도 충분합니다.

## 공식 출처

- [Google Gmail 고객센터: Gmail 검색 연산자](https://support.google.com/mail/answer/7190?hl=ko)
- [Google 고객센터: Drive·Gmail·포토 저장 공간 관리](https://support.google.com/mail/answer/6374270?hl=ko)
- [Google Gmail 고객센터: 메일 첨부파일 전송](https://support.google.com/mail/answer/6584?hl=ko)
