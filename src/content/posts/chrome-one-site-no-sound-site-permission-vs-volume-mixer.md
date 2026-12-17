---
thumbnail:
  src: "/images/chrome-one-site-no-sound-site-permission-vs-volume-mixer/thumbnail.webp"
  alt: "크롬에서 웹사이트 한 곳에만 적용되는 소리 설정과 앱 전체 볼륨을 나누어 보여주는 그림"
  width: 1200
  height: 1200
title: "크롬에서 한 사이트만 소리가 안 날 때: 사이트 설정과 볼륨 믹서 구분"
description: "같은 사이트의 영상 두 개와 다른 사이트 하나를 비교해서 Chrome 사이트 음소거, 자동재생, Windows 볼륨 믹서 중 어디를 고쳐야 할지 확인해요."
category: it
tags: ["크롬 소리 안남", "크롬 사이트 설정", "사이트 음소거", "볼륨 믹서"]
pubDate: "2026-12-15T23:00:44Z"
draft: false
---

- 한 영상만 조용하면 그 영상의 재생 버튼과 음량부터 보세요.
- 같은 사이트의 영상 두 개만 조용하다면 Chrome <strong>사이트 설정의 소리</strong>를 확인하세요.
- 여러 사이트가 다 조용하고 다른 앱은 들린다면 Windows <strong>볼륨 믹서의 Chrome</strong>부터 보세요.

<img src="/blog/images/chrome-one-site-no-sound-site-permission-vs-volume-mixer/compare-three-videos.webp" alt="같은 사이트의 영상 두 개와 다른 사이트의 영상 하나를 동시에 재생하지 않고, 하나씩 틀어 소리를 비교하는 순서" style="width:100%;max-width:100%;height:auto;" loading="lazy" decoding="async">

## 먼저 같은 사이트 두 개, 다른 사이트 하나를 비교하세요

강의 영상은 움직이는데 목소리만 안 들린다고 해서 크롬을 재설치할 필요는 없어요. 같은 사이트에서 다른 영상을 하나 더 열고, 소리가 들어 있는 걸 아는 영상이나 음악을 다른 사이트에서 하나 열어 보세요. 세 탭을 한꺼번에 틀지 말고, <strong>하나씩 직접 재생</strong>하세요. 플레이어의 스피커 아이콘이 음소거인지, 음량이 0인지도 영상마다 확인합니다. 다른 탭의 소리를 방금 누른 영상에서 나온 소리로 착각하지 않으려는 거예요.

이 글은 컴퓨터용 Chrome에서 이미 화면이 재생되는데 소리만 안 나는 경우를 기준으로 해요. 강의 서비스라면 미리보기와 실제 강의가 다른 사이트 주소에 열릴 수도 있으므로, 비교하는 두 탭의 주소창을 먼저 확인하세요. 소리를 확인할 때는 평소 듣던 출력 장치와 같은 Chrome 프로필을 유지하고, 비교 중에는 이어폰을 새로 연결하지 않는 게 좋아요.

| 비교 결과 | 먼저 확인할 곳 |
| --- | --- |
| 같은 사이트의 다른 영상은 들린다 | 첫 영상의 플레이어 음량과 실제 오디오 유무 |
| 같은 사이트 두 영상만 안 들린다 | 문제가 나는 주소의 Chrome 사이트 설정 |
| Chrome의 여러 사이트만 안 들린다 | Chrome 기본 소리 또는 Windows 볼륨 믹서 |
| 브라우저 밖의 음악 앱도 안 들린다 | 시스템 볼륨과 스피커·이어폰 출력 |

## 한 사이트에 걸린 음소거만 풀기

1. 소리가 안 나는 페이지를 열고, 주소 왼쪽 <strong>사이트 정보 보기</strong>에서 <strong>사이트 설정</strong>을 여세요. 직접 주소를 입력하는 대신 문제가 나는 탭에서 열어야 정확한 사이트 설정으로 갑니다.
2. 권한 목록에서 <strong>소리</strong>를 찾으세요. 음소거로 지정돼 있다면 기본값으로 되돌리거나, 그 사이트의 소리를 듣기로 했다면 허용을 고르세요. 기본값으로 되돌렸는데 여전히 안 들리면 Chrome 전체의 소리 기본값도 확인하세요. 사이트별 설정은 기본값과 다르게 저장될 수 있어요. [Google의 Chrome 사이트 권한 안내](https://support.google.com/chrome/answer/114662?co=GENIE.Platform%3DDesktop&hl=ko)
3. 설정 변경 후 탭으로 돌아가 <strong>재생을 직접</strong> 누르세요. 브라우저가 페이지를 다시 불러오라고 하면 작성 중인 내용이 없는지 확인하고 새로고침한 뒤 재생하세요. 같은 주소의 두 번째 영상도 다시 틀어 둘 다 돌아왔는지 확인하세요.

탭을 오른쪽 클릭했을 때 사이트 음소거 해제 메뉴가 보이면 그 메뉴로도 풀 수 있어요. 다만 한 탭의 동영상만 잠깐 조용하게 하려는 거라면 사이트 전체 대신 <strong>동영상 안의 스피커 버튼</strong>을 쓰는 편이 좋아요. 한 사이트 설정을 바꿔 놓으면 나중에 같은 사이트를 다시 열었을 때도 영향을 줄 수 있으니까요. [Chrome 소리 설정 안내](https://support.google.com/chrome/answer/9692215?hl=en-2)

<img src="/blog/images/chrome-one-site-no-sound-site-permission-vs-volume-mixer/site-sound-vs-app-mixer.webp" alt="한 사이트만 조용하면 크롬의 사이트 소리 설정을, 크롬 전체만 조용하면 윈도우 볼륨 믹서의 Chrome을 확인하는 비교" style="width:100%;max-width:100%;height:auto;" loading="lazy" decoding="async">

## 여러 사이트가 모두 조용하다면

Chrome 쪽에서는 주소창에 `chrome://settings/content/sound`를 입력해 브라우저의 기본 소리와 사이트별 예외를 확인하세요. 한 곳만 문제일 때는 전체 소리를 허용하거나 권한 전체를 재설정하지 않아도 돼요. 전체 기본 동작을 바꾸면 조용하게 쓰고 싶었던 다른 사이트에도 영향을 줄 수 있어요.

Windows 11에서 다른 앱의 소리는 들리는데 크롬만 조용하다면 <strong>설정 → 시스템 → 소리 → 볼륨 믹서</strong>를 열어 앱 목록의 Chrome을 찾으세요. 영상 재생 상태에서 스피커 아이콘이 음소거인지, 슬라이더가 0인지부터 보세요. 그다음 Chrome의 출력 장치가 실제 쓰는 곳인지 확인합니다. 예를 들어 시스템은 노트북 스피커를 쓰는데 Chrome만 모니터 HDMI로 보내고 있다면, 작업 표시줄의 시스템 볼륨을 올려도 노트북으로는 안 들려요. [Microsoft의 앱별 소리 문제 안내](https://support.microsoft.com/en-us/windows/hardware/audio/fix-app-audio-not-working-while-system-sounds-work-in-windows)

여기서 시스템 소리 자체가 안 들린다면 사이트별 화면을 하나씩 만지기 전에 스피커나 이어폰 선택부터 확인하세요. 모니터로 연결한 뒤부터 문제가 생겼다면 [HDMI 연결 후 소리가 안 나는 경우](/blog/posts/hdmi-no-sound/)를 참고하세요.

## 자주 묻는 질문

<strong>페이지를 열자마자 소리가 나지 않지만 재생을 누르면 들려요. 고장인가요?</strong>  
그 상황만으로는 고장이라고 볼 수 없어요. Chrome은 소리 있는 자동재생에 별도 조건을 둬요. 직접 클릭해서 정상 재생되는 경우에는 사이트 음소거나 앱 전체 음소거를 푸는 문제와 구분하는 게 맞아요. [Chrome의 자동재생 정책](https://developer.chrome.com/blog/autoplay)

<strong>영상 소리를 듣게 하려면 마이크 권한을 줘야 하나요?</strong>  
아니요. 마이크는 내가 보내는 소리를 다루는 입력 권한이고, 영상 소리는 재생 출력이에요. 일반 영상의 소리만 확인할 때 카메라나 마이크 권한을 바꿀 이유는 없어요.

<strong>설정을 바꾼 뒤에도 한 영상만 조용해요.</strong>  
같은 사이트의 다른 영상에서 소리가 난다면 그 영상의 음량·오디오 트랙을 먼저 확인하세요. 공개 영상이라면 같은 주소를 다른 브라우저에서 직접 틀어 비교할 수도 있어요. 비공개 강의를 공유하거나 로그인 정보를 옮기지 않아도 이 범위까지는 확인할 수 있습니다.
