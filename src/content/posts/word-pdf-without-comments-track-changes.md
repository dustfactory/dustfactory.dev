---
thumbnail:
  src: "/images/word-pdf-without-comments-track-changes/thumbnail.webp"
  alt: "댓글 말풍선이 있는 편집 문서와 검토 표시 없이 보낼 PDF를 비교하는 그림"
  width: 1200
  height: 1200
title: "워드 PDF에 메모가 따라올 때: 검토 표시 없이 보내는 법"
description: "Windows용 Word에서 메모와 변경 내용이 없는 PDF를 내보내고, 편집용 DOCX의 검토 기록을 별도로 확인하는 방법입니다."
category: it
tags: ["Word", "PDF", "메모", "변경 내용 추적"]
pubDate: "2026-12-17T00:57:12Z"
draft: false
---

- PDF만 보낸다면 Word의 PDF 저장 옵션에서 게시 대상을 <strong>문서</strong>로 선택하세요. <strong>태그가 표시된 문서</strong>는 검토 표시도 내보내는 옵션입니다.
- 종이로 인쇄할 때는 <strong>인쇄 마크업</strong>을 끄고 여백에 메모 상자가 남는지 미리보기로 확인하세요.
- 편집용 DOCX도 보낸다면 <strong>태그 없음</strong>으로 숨기는 것만으로는 부족합니다. 배포용 사본에서 변경 내용을 수락하거나 거부하고, 메모를 따로 확인하세요.

## 같은 파일에서 PDF와 DOCX를 보낼 때

팀 보고서를 작성한 뒤 검토자가 “발표일을 24일에서 27일로 바꾸기”라는 변경 내용을 남겼다고 해보겠습니다. 옆에는 “외부 공개 전 팀명 확인”이라는 메모도 있습니다. PDF에는 확정한 날짜만 보여야 하고, 팀의 작업용 Word 파일에는 검토 이력을 남기고 싶습니다. 이때 원본에서 모든 검토 기록을 지울 필요는 없습니다. 먼저 어떤 날짜를 남길지 결정한 뒤, PDF와 편집용 파일을 서로 다른 기준으로 확인하면 됩니다.

이 글의 메뉴는 Windows 데스크톱용 Word 기준입니다. 웹이나 Mac에서도 PDF를 만들 수 있지만 같은 인쇄·내보내기 옵션이 같은 위치에 있다고 가정하지 마세요.

| 하려는 일 | 확인할 옵션 | 알아둘 점 |
| --- | --- | --- |
| PDF만 보내기 | PDF 저장의 게시 대상에서 **문서** | 저장된 PDF를 다시 열어 본문과 여백을 확인합니다. |
| 종이만 깨끗하게 인쇄하기 | 파일 → 인쇄에서 **인쇄 마크업** 끄기 | DOCX에 남아 있는 검토 기록을 지우지는 않습니다. |
| 편집용 DOCX도 보내기 | 복사본에서 변경 내용 수락·거부, 메모 삭제, **문서 검사기** | 원본의 검토 이력은 그대로 보관할 수 있습니다. |
| 검토 기록까지 전달하기 | PDF 저장에서 **태그가 표시된 문서** 선택 | 외부에 드러나면 안 되는 검토 코멘트나 이름부터 확인합니다. |

<img src="/blog/images/word-pdf-without-comments-track-changes/pdf-only-no-markup.webp" alt="PDF 옵션에서 검토 표시 없이 내보내고 PDF를 별도로 열어 여백과 본문을 확인하는 흐름" style="width:100%;max-width:100%;height:auto;" loading="lazy" decoding="async">

## PDF 파일만 보낼 때

1. **검토** 탭에서 변경 내용을 확인합니다. 먼저 검토 표시가 보이는 상태에서 날짜나 금액처럼 결과를 바꾸는 수정이 있는지 봅니다. 검토 표시를 숨겼을 때 나오는 문장이 승인된 최종 문장인지 대조하세요. 최종본이 아니라면 원본 대신 배포용 사본을 만들어 27일 변경을 수락할지 거부할지 결정합니다.
2. **파일 → 복사본 저장** 또는 **다른 이름으로 저장**에서 PDF 형식을 고릅니다. 파일 형식만 바꾸고 바로 저장하지 말고, 저장 창의 **옵션**을 엽니다. 화면에 따라 옵션 버튼이 **추가 옵션** 뒤에 있을 수 있습니다.
3. 게시 대상에서 **문서**를 선택합니다. 영문 UI라면 `Publish what → Document`입니다. 검토 표시를 넣는 `Document showing markup`과 구분하세요. 필요한 페이지만 보내는 경우 페이지 범위도 함께 확인합니다.
4. 만든 PDF를 Word가 아닌 브라우저나 PDF 뷰어에서 엽니다. 검토 표시가 있던 페이지를 중심으로 날짜가 27일인지, 여백에 말풍선이나 검토자 이름이 없는지 봅니다. 페이지 수와 표가 넘어간 위치도 확인한 뒤 이 PDF만 첨부하세요.

종이 출력이 목적이라면 저장 대신 **파일 → 인쇄**로 들어가세요. 설정에서 **모든 페이지 인쇄** 옆의 메뉴를 열고 **인쇄 마크업**이 선택되어 있다면 체크를 해제합니다. 인쇄 미리보기에서 검토 표시가 있던 페이지를 먼저 확인하세요. 편집 화면에서 점선이 사라진 것과 실제 인쇄에 안 나오는 것은 따로 확인하는 게 좋습니다.

<img src="/blog/images/word-pdf-without-comments-track-changes/docx-review-record.webp" alt="PDF에서 검토 표시를 빼는 설정과 DOCX 사본에서 검토 기록을 직접 정리하는 작업의 차이" style="width:100%;max-width:100%;height:auto;" loading="lazy" decoding="async">

## 편집용 Word 파일도 보낸다면

1. 팀 원본을 그대로 두고, `보고서-외부제출용.docx`처럼 용도가 드러나는 이름으로 사본을 만드세요. 이 사본에서만 정리합니다.
2. **검토** 탭에서 변경 내용을 하나씩 수락하거나 거부합니다. 날짜처럼 결과를 바꾸는 수정은 일괄 수락 전에 확인하세요. 예를 들어 27일이 확정이면 해당 변경을 수락하고, 일정이 아직 24일이면 수정 제안을 거부하는 식입니다.
3. 메모도 따로 삭제합니다. 변경 내용을 처리했다고 해서 메모가 함께 없어지는 건 아닙니다. 지우면 안 되는 팀 메모가 있다면 원본에만 남기고, 배포용 사본에서는 지웁니다.
4. **파일 → 정보 → 문제 확인 → 문서 검사**에서 메모, 수정 기록, 문서 속성 등 검사할 항목을 선택합니다. 결과를 보고 필요한 항목만 제거하고 다시 검사합니다. 문서 검사기가 찾아낸 항목을 정리하는 작업은 항상 되돌릴 수 있는 것이 아니어서, 원본에서 바로 실행하지 않는 편이 안전합니다.
5. 저장하고 닫은 뒤 발송할 파일을 직접 다시 엽니다. 검토 표시를 보이는 상태로 바꾼 뒤 변경 기록과 메모가 없는지 확인하세요. 파일명만 같고 폴더가 다른 원본을 첨부하지 않았는지도 확인합니다.

## 자주 묻는 질문

**변경 내용 추적을 껐는데 왜 표시가 남나요?**  
추적을 끄면 그 뒤에 하는 편집을 새로 기록하지 않을 뿐입니다. 이미 기록된 편집을 없애려면 그 변경을 수락하거나 거부해야 합니다. 추적을 끄고 바로 첨부하기보다는 검토 탭에서 기존 변경을 확인하세요.

**메모의 ‘해결’을 누르면 외부에 안 보이나요?**  
완료 상태로 접어 두는 것과 삭제는 다릅니다. 해결된 대화도 메모 창에서 확인할 수 있으므로, 받는 사람에게 보이지 않아야 한다면 배포용 사본에서 삭제하세요.

**PDF가 깨끗하면 DOCX도 같이 보내도 되나요?**  
그렇게 판단하면 안 됩니다. 깨끗한 PDF를 만드는 옵션은 PDF 출력 범위에 적용됩니다. DOCX는 메모와 변경 기록을 별도로 정리하고 다시 열어 확인하세요. 반대로 서식을 고칠 필요가 없는 상대라면 PDF 한 개만 보내는 것이 더 간단합니다.

## 공식 출처

- [Microsoft: Windows용 Word에서 문서 인쇄](https://support.microsoft.com/ko-kr/word/print-a-document-in-word)
- [Microsoft: PDF로 저장할 때 게시 대상 선택](https://support.microsoft.com/en-us/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps)
- [Microsoft: 추적된 변경 내용 수락 또는 거부](https://support.microsoft.com/ko-kr/word/accept-or-reject-tracked-changes-in-word)
- [Microsoft: 문서 검사기로 숨은 데이터와 개인 정보 확인](https://support.microsoft.com/ko-kr/office/collab-files/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks)
- [Microsoft: Word 최신 메모의 해결 및 삭제](https://support.microsoft.com/ko-kr/word/using-modern-comments-in-word)
