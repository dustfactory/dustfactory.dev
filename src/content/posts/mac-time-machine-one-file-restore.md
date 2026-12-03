---
title: "맥 파일 한 개 복원: Time Machine에서 어제 저장한 문서 찾기"
description: "Time Machine 백업에서 문서 하나나 이전 버전만 복원하는 방법이에요. 원래 폴더를 찾고, 최신 파일도 필요한 경우에는 사본을 먼저 남기세요."
pubDate: "2026-11-29T09:59:47Z"
category: "it"
tags: ["맥", "Time Machine", "파일 복원", "백업", "Finder"]
draft: false
thumbnail:
  src: "/images/mac-time-machine-one-file-restore/thumbnail.webp"
  alt: "외장 백업 디스크 옆에서 현재 문서와 이전 문서 두 장을 비교하는 캐릭터"
  width: 1200
  height: 1200
---

- 삭제된 문서 하나를 되찾으려면 먼저 <strong>파일이 있었던 폴더</strong>를 열고 Time Machine에서 삭제 전 백업 날짜를 찾아요.
- 복원한 파일은 <strong>원래 위치</strong>로 돌아와요. 최신 버전도 필요한 경우 이름을 바꾼 사본을 다른 폴더에 먼저 두세요.
- 해당 파일이 들어 있는 백업이 있어야 해요. 계정과 앱까지 옮기는 마이그레이션 지원은 문서 한 개를 찾을 때 필요하지 않아요.

## 어떤 상황에서 이 방법을 쓰나요?

Mac에서 Time Machine으로 이미 백업하던 분이 문서 하나나 몇 개만 되찾고 싶을 때 쓰는 방법이에요. 파일을 덮어쓰기 전으로 돌아가고 싶은 경우에도 쓸 수 있어요. 방금 Finder에서 지운 파일이라면 먼저 휴지통에 남아 있는지 확인하세요. 휴지통에 없다면 삭제 전 백업을 찾고, 문서는 남아 있는데 내용만 바뀌었다면 보존해야 할 현재 버전이 있는지 먼저 확인해요.

## 파일이 있던 폴더부터 열어요

1. 외장 디스크에 백업했다면 해당 디스크를 연결해요. 네트워크 백업이라면 Mac이 백업 위치에 접근할 수 있는 상태에서 시작해요. 디스크를 초기화하거나 다른 장치를 새 백업 대상으로 정하는 과정은 필요하지 않아요.
2. Finder에서 파일이 원래 있던 폴더를 열어요. 예를 들어 문서 폴더의 ‘보고서’ 하위 폴더에 있었다면 그 하위 폴더부터 열어요. 파일 이름을 기억해도 현재 검색에 안 나올 수 있으니, 먼저 예전 위치를 떠올리는 게 좋아요.
3. Spotlight에서 Time Machine을 열거나, 메뉴 막대에 아이콘이 보이면 <strong>Time Machine 백업 탐색</strong>을 선택해요. 화살표나 타임라인으로 수정 또는 삭제 전의 백업을 찾아요. 날짜가 맞더라도 그때 저장이 끝난 버전인지 파일 이름과 수정 시간을 대조해요.
4. 필요한 항목만 골라 <strong>복원</strong>을 눌러요. 작업이 끝나면 기존 폴더에서 파일을 열어요. 같은 이름의 다른 사본을 편집한 건 아닌지 최근 항목 목록에 의존하지 말고 실제 폴더에서 확인하세요.

<img src="/blog/images/mac-time-machine-one-file-restore/restore-path.webp" alt="파일이 사라진 원래 폴더를 열어 과거 날짜의 백업을 찾고, 파일 하나를 같은 폴더에 복원하는 세 단계" width="1536" height="1024" style="width:100%;max-width:100%;height:auto;display:block" loading="lazy" decoding="async">

## 상황에 따라 먼저 볼 곳

<table style="width:100%;table-layout:fixed;overflow-wrap:anywhere">
<thead><tr><th scope="col">상황</th><th scope="col">먼저 확인</th><th scope="col">기억할 점</th></tr></thead>
<tbody>
<tr><td>파일을 지웠어요</td><td>휴지통, 없다면 Time Machine</td><td>삭제 전 백업에서 원래 폴더를 확인</td></tr>
<tr><td>파일은 있는데 어제 내용이 필요해요</td><td>앱의 버전 탐색 또는 Time Machine</td><td>현재 버전을 다른 폴더에 따로 보관</td></tr>
<tr><td>새 Mac에 사용자 계정과 앱까지 옮기려 해요</td><td>마이그레이션 지원</td><td>문서 한 개 복원과 달리 가져올 데이터 범위를 선택</td></tr>
</tbody></table>

## 최신 파일도 필요하다면 먼저 사본을 만들어요

어제의 도입부와 오늘 수정한 표가 둘 다 필요할 수 있어요. 현재 파일을 닫기 전에 저장한 버전을 확인하고, 작업 폴더 밖의 별도 폴더에 ‘현재 버전’이라고 이름 붙인 사본을 만들어 직접 열어 보세요. 그다음 Time Machine으로 이전 파일을 복원해 두 내용을 비교하면 돼요. 이미 틀린 버전을 복원했다면 계속 같은 이름의 파일을 덮기보다, 지금 남은 버전을 먼저 나눠 보관하고 어느 날짜가 필요한지 정하세요.

<img src="/blog/images/mac-time-machine-one-file-restore/save-current.webp" alt="최신 파일은 별도 폴더에 사본으로 남겨 두고 과거 파일은 원래 폴더에 돌려놓아 두 문서를 비교하는 그림" width="1536" height="1024" style="width:100%;max-width:100%;height:auto;display:block" loading="lazy" decoding="async">

문서를 작성한 앱에 <strong>파일 → 다음으로 복귀 → 모든 버전 탐색</strong>이 있다면 앱 안에서 이전 버전을 열어 보는 방법도 있어요. 모든 앱이 같은 메뉴를 제공하는 건 아니에요. 앱에서 버전을 못 찾거나 문서 자체가 사라졌다면, 같은 위치를 배경으로 Time Machine 백업을 확인하는 편이 낫습니다.

백업을 여러 번 열어 확인해도 원하는 파일이 없다면 먼저 원래 저장 위치를 다시 떠올려 보세요. 같은 이름의 문서가 다운로드 폴더와 문서 폴더에 각각 있었을 수도 있어요. 공유 드라이브에 두었던 파일이라면 로컬 백업에 들어 있다고 가정하지 말고, 그 서비스가 제공하는 휴지통이나 버전 기록도 별도로 확인하세요.

## 자주 묻는 질문

### 어제 시각이 타임라인에 없어요

Apple의 일반적인 자동 백업 안내는 지난 <strong>24시간의 시간별 백업</strong>, 지난 한 달의 일별 백업, 그보다 오래된 달의 주별 백업이에요. 백업 디스크가 가득 차면 가장 오래된 백업부터 정리돼요. Mac이 백업 장소에 연결돼 있지 않았거나 해당 파일이 만들어진 뒤 백업이 끝나지 않았다면, 원하는 시각이 보이지 않을 수 있어요. 그 날짜의 앞뒤에 실제로 남은 백업부터 확인하세요.

### 외장 백업 디스크가 없으면 복원할 수 없나요?

Mac에 Time Machine 로컬 스냅샷이 남아 있다면 외장 디스크 없이 이전 상태를 볼 수 있는 경우가 있어요. 이 사본은 원본과 같은 디스크에 있어서 공간이 필요하면 정리될 수 있어요. 내장 디스크 자체가 고장 난 경우 외장 백업을 대신한다고 생각하면 안 돼요.

### 복원했는데 최신 수정 내용이 없어요

백업 시점의 파일을 가져왔기 때문일 수 있어요. 문서 안의 수정 부분을 먼저 열어 확인하고, 최신 파일의 사본과 필요한 내용만 합쳐 보세요. 합친 파일을 제출하거나 공유해야 한다면 별도의 분명한 이름으로 저장하고 다시 여는 편이 좋아요.

## 공식 출처

- [Apple: Time Machine 백업에서 항목 복원](https://support.apple.com/ko-kr/guide/mac-help/mh11422/27/mac/27)
- [Apple: Mac 전체 백업과 자동 백업 주기](https://support.apple.com/en-gb/104984)
- [Apple: 파일 몇 개 복원과 마이그레이션 지원의 차이](https://support.apple.com/ko-kr/102551)
- [Apple: 로컬 스냅샷](https://support.apple.com/ko-kr/guide/mac-help/mh35933/27/mac/27)
- [Apple: Finder 검색으로 위치를 좁혀 복원하기](https://support.apple.com/en-ie/guide/mac-help/mh15136/mac)
