---
title: "Windows 11에서 PDF 기본 앱만 바꾸는 방법"
description: "Windows 11에서 .pdf 파일의 기본 앱을 지정하고, 브라우저에서 PDF 링크를 클릭하는 동작과 구분하는 방법을 안내해요."
pubDate: "2026-12-01T04:51:19Z"
category: "it"
tags: ["Windows 11", "PDF 기본 앱", "파일 탐색기", "파일 확장명", "연결 프로그램"]
draft: false
thumbnail:
  src: "/images/windows-11-default-pdf-app/thumbnail.webp"
  alt: "PDF 문서와 설정 아이콘 옆에 안경 쓴 캐릭터가 있는 Windows 11 PDF 기본 앱 바꾸기 표지"
  width: 1200
  height: 1200
---

- PC에 내려받은 PDF만 다른 앱으로 열려면 **설정 → 앱 → 기본 앱**에서 `.pdf`를 검색하세요.
- 목록에서 원하는 앱을 고른 뒤, 브라우저가 아니라 **파일 탐색기에서 저장한 PDF를 두 번 클릭**해 확인하세요.
- 웹페이지의 PDF 링크만 계속 브라우저에서 열린다면, Windows의 파일 연결과 브라우저에서 링크를 처리하는 동작을 나눠서 봐야 해요.

메일에서 회의자료를 내려받고 두 번 눌렀더니, 늘 쓰던 PDF 뷰어 대신 브라우저가 켜질 때가 있어요. 이때 인터넷 링크까지 다른 브라우저로 열리게 바꿀 필요는 없어요. Windows에서는 파일 이름 끝의 형식별로 열 앱을 지정할 수 있어요. 그래서 `.pdf` 연결 한 곳만 바꾸면 파일 탐색기에서 PDF를 여는 앱을 바꾸면서 웹 링크 설정은 그대로 둘 수 있어요.

이 글은 Windows 11에서 내려받은 PDF를 여는 기본 앱을 바꾸고 싶은 사람을 위한 안내예요. 바꿀 앱이 이미 PC에 설치되어 있다는 전제예요. 연결을 바꾸는 Windows 설정 자체에는 추가 비용이 없지만, 고른 앱의 편집 기능이나 구독 조건은 별개예요. 메뉴 이름은 Windows 표시 언어나 업데이트에 따라 조금 달라질 수 있어요.

## 저장한 파일과 웹의 PDF 링크를 구분하세요

<table style="width:100%;table-layout:fixed;overflow-wrap:anywhere">
<thead><tr><th scope="col">지금 한 동작</th><th scope="col">먼저 볼 설정</th><th scope="col">확인할 것</th></tr></thead>
<tbody>
<tr><th scope="row">다운로드 폴더에서 PDF 더블 클릭</th><td>Windows 기본 앱의 .pdf</td><td>선택한 뷰어가 뜨는지</td></tr>
<tr><th scope="row">웹페이지의 PDF 링크 클릭</th><td>브라우저의 PDF 표시·다운로드 동작</td><td>탭에서 열리는지, 파일로 받는지</td></tr>
<tr><th scope="row">문서 하나만 다른 앱으로 열기</th><td>파일의 연결 프로그램</td><td>기본 연결을 바꾸지 않고 여는지</td></tr>
</tbody>
</table>

<img src="/blog/images/windows-11-default-pdf-app/file-vs-link.webp" width="1536" height="1024" loading="lazy" style="display:block;width:100%;height:auto" alt="저장한 PDF를 여는 Windows 기본 앱과 웹의 PDF 링크를 처리하는 브라우저 동작을 나란히 비교한 그림">

예를 들어 업무 포털의 공지에서 ‘매뉴얼 보기’를 눌렀을 때는 지금 쓰는 브라우저의 탭 안에서 문서를 볼 수 있어요. 반면 매뉴얼을 내려받고 브라우저 창을 닫은 뒤, 파일 탐색기에서 그 파일을 열었을 때는 PC에 지정한 PDF 앱이 실행될 수 있어요. 둘이 다르게 열리면 설정이 일부만 적용됐다고 보기보다는, **같은 문서라도 연 위치가 다른지**부터 살펴보세요.

## 설정에서 .pdf 한 항목만 바꾸기

<img src="/blog/images/windows-11-default-pdf-app/settings-flow.webp" width="1536" height="1024" loading="lazy" style="display:block;width:100%;height:auto" alt="설정에서 앱과 기본 앱을 순서대로 선택한 다음 점을 포함해 .pdf를 검색하는 네 단계 안내">

1. **테스트 파일을 준비해요.** 바탕 화면이나 다운로드 폴더의 PDF 하나를 골라요. 처음 확인할 때는 암호가 걸렸거나 제출 마감이 있는 업무 서류보다는 이미 열리는 개인용 문서가 편해요. 원래 연결된 앱 이름도 기억해 두면 되돌릴 때 쉬워요.
2. **Windows 설정으로 가요.** 시작 메뉴에서 설정을 열고, 왼쪽의 앱을 선택한 다음 기본 앱으로 들어가요. 앱 이름으로 먼저 찾으면 연결 가능한 형식이 여러 개 보여요. 이번에는 PDF만 바꾸므로 앱 검색칸이 아니라 파일 형식을 찾는 검색칸을 쓰세요.
3. **검색창에 점까지 포함해 .pdf를 입력해요.** 목록에 뜬 파일 형식을 누른 뒤, 현재 연결된 앱 대신 쓰고 싶은 설치 앱을 지정하세요. 선택창에 적용이나 확인 버튼이 보이면 선택을 마무리하고, 기본 앱 목록에서 `.pdf` 옆 이름이 바뀌었는지 보세요.
4. **파일 탐색기에서 적용 여부를 확인해요.** 준비한 PDF를 두 번 눌러 원하는 뷰어가 실행되는지 확인해요. 다른 PDF 하나도 같은 방식으로 열어 보세요. 한 파일만 안 열린다면 설정을 반복해서 바꾸기보다 해당 파일이 잘 내려받아졌는지, 암호가 필요한지부터 확인하는 게 빨라요.

회사 PC에서 PDF 한 건에만 주석을 달려는 경우라면 기본 앱을 바꾸지 않아도 돼요. 파일을 마우스 오른쪽 버튼으로 클릭하고 연결 프로그램에서 원하는 앱을 골라 그 문서만 여세요. 앱 선택 화면에 항상 사용할지 묻는 선택지가 나오면, 기본값을 유지하려는 상황에서는 항상 열기를 고르지 않으면 돼요. 메뉴가 간단히만 보이면 추가 옵션을 펼쳐서 연결 프로그램이 있는지 확인해 보세요.

## 바꿨는데도 전과 같아 보일 때

**앱이 목록에 없어요.** 먼저 시작 메뉴에서 앱을 직접 열 수 있는지 보세요. 회사나 학교 장비에서는 설치할 수 있는 앱이나 기본 앱에 제한이 있을 수 있어요. 선택이 막혀 있다면 관리자가 배포한 앱을 쓰거나 담당자에게 문의하세요. 앱 하나를 지정하려고 정책이 걸린 장비의 시스템 파일이나 레지스트리를 수정할 필요는 없어요.

**파일 이름에 .pdf가 안 보여요.** 파일 탐색기 상단에서 **보기 → 표시 → 파일 이름 확장명**을 켜면 이름 끝을 확인할 수 있어요. 가령 `안내문.pdf.html`의 실제 확장명은 마지막의 `.html`이에요. 이름 뒤를 `.pdf`로 바꿔도 내용이 PDF로 변하지 않으니, 정식 PDF 내려받기 버튼을 찾거나 보낸 사람에게 파일 형식을 다시 확인하세요.

**기본 브라우저를 바꾸면 PDF도 바뀌나요?** Windows의 웹 링크 연결과 저장한 PDF 파일의 연결은 따로 확인할 수 있어요. 쓰던 브라우저를 유지하면서 PDF만 다른 앱으로 열려면 `.pdf` 항목만 바꾸세요. 반대로 PC에 저장한 PDF는 원하는 앱으로 열리는데 웹에서 누른 링크만 다르면, 브라우저의 PDF 관련 메뉴를 확인할 차례예요.

**다시 전처럼 되돌릴 수 있나요?** 처음과 같은 경로에서 `.pdf`를 찾고 이전 앱을 다시 고르면 돼요. 기본 앱 변경은 저장해 둔 PDF를 다른 형식으로 바꾸거나 문서 안의 주석을 다시 저장하는 작업이 아니에요. 다만 새로 고른 앱에서 파일을 편집하고 저장했다면 그 편집은 별도로 남을 수 있어요.

### 공식 출처

- [Microsoft 지원: Windows에서 기본 앱 변경](https://support.microsoft.com/ko-kr/windows/apps/change-default-apps-in-windows)
- [Microsoft 지원: Windows의 일반 파일 이름 확장명](https://support.microsoft.com/ko-kr/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows)
- [Adobe 도움말: Windows 및 macOS에서 Acrobat을 기본 PDF 프로그램으로 설정](https://helpx.adobe.com/kr/acrobat/desktop/get-started/preferences-and-settings/set-default-acrobat.html)
- [Adobe 도움말: 브라우저에서 다운로드한 PDF를 Acrobat으로 여는 설정](https://helpx.adobe.com/kr/acrobat/using/auto-open-pdfs.html)

2026년 12월 1일에 확인한 공식 안내를 기준으로 정리했어요. 그림은 메뉴를 찾는 데 도움을 주는 설명용이고 실제 설정 화면은 아니에요.
