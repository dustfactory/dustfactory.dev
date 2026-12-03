---
title: "블루투스 마이크를 켜면 음질이 나빠지는 이유와 확인 순서"
description: "음악은 멀쩡한데 음성 채팅에 들어가면 소리가 먹먹해지나요? Windows의 A2DP·HFP 전환과 별도 마이크 사용, LE Audio의 지원 조건을 구분해 봅니다."
pubDate: 2026-11-13T06:50:57Z
tags: ["블루투스", "Windows", "오디오"]
draft: false
thumbnail:
  src: "/images/bluetooth-mic-quality/thumbnail.webp"
  alt: "헤드폰을 쓴 캐릭터가 노트북으로 통화하며 달라진 음질에 고개를 갸웃하는 모습"
  width: 1200
  height: 1200
---

블루투스 이어폰으로 음악을 듣다가 회의나 게임 음성 채팅을 시작하면 소리가 갑자기 먹먹해질 때가 있습니다. Windows의 Bluetooth Classic 연결에서는 헤드셋 마이크를 쓰기 위해 재생 방식이 바뀔 수 있어요. 먼저 통화 앱의 입력 장치가 무엇인지 확인해 보세요.

이 글은 Windows 11을 기준으로 Microsoft 문서를 2026년 11월 13일 확인해 정리했습니다. 특정 이어폰을 직접 측정한 결과는 아닙니다.

## 음악을 들을 때와 말할 때의 연결이 다릅니다

Bluetooth Classic의 A2DP는 스테레오 재생에 사용됩니다. 헤드셋의 마이크로 소리를 받으려면 HFP를 사용하며, 이때는 마이크 입력과 재생이 모노로 동작합니다. 음악을 듣던 중 통화에 참여했을 때 차이가 크게 느껴질 수 있는 이유입니다.

Windows 11은 재생 장치를 하나로 보여 주면서 필요한 프로필을 선택합니다. 따라서 설정 목록에 ‘스테레오’와 ‘핸즈프리’가 따로 보이지 않는다고 해서 전환이 없는 것은 아닙니다. 앱이 마이크를 열거나 통신용 재생 스트림을 만들 때 HFP가 선택될 수 있습니다. [Microsoft의 Bluetooth Classic 설명](https://learn.microsoft.com/en-us/windows-hardware/drivers/bluetooth/bluetooth-classic-audio)

<figure>
<img src="/blog/images/bluetooth-mic-quality/check.svg" alt="Bluetooth Classic은 음악 재생에 A2DP, 헤드셋 마이크 사용에 HFP를 쓰며, LE Audio는 별도 지원 조건을 확인해야 한다는 설명" width="600" height="500" loading="lazy" decoding="async" style="max-width:100%;height:auto" />
<figcaption>연결 방식을 구분한 설명도입니다. 실제 설정 화면이나 음질 측정 결과가 아닙니다.</figcaption>
</figure>

## 설정을 끄기 전에 입력 장치부터 확인하세요

다음은 원인을 좁히기 위한 비교 순서입니다. 결과는 PC, 앱과 헤드셋 조합에 따라 달라질 수 있습니다.

1. 회의·음성 채팅 앱을 종료한 상태에서 평소 듣던 음악을 재생합니다.
2. 같은 음악을 유지한 채 통화 앱에 들어가 소리가 달라지는지 비교합니다.
3. 통화 앱의 입력 장치를 노트북 내장 마이크나 이미 가진 USB 마이크로 바꿉니다. 출력은 블루투스 이어폰으로 둡니다.
4. 상대방에게 목소리가 전달되는지와 음악의 음질이 돌아오는지를 각각 확인합니다.

헤드셋 마이크를 쓰지 않아도 앱의 통신용 재생 때문에 HFP가 유지될 수 있으므로, 입력을 바꾸면 반드시 해결된다고 볼 수는 없습니다. 그래도 어떤 상황에서 달라지는지 확인하면 기기를 바꾸기 전에 살펴볼 범위가 줄어듭니다.

핸즈프리 기능을 무작정 끄는 방법은 우선 권하지 않습니다. 헤드셋 마이크를 함께 사용해야 하는 사람에게는 통화 입력을 잃는 선택이 될 수 있어요. 음악을 들을 때와 통화할 때 각각 어떤 마이크가 필요한지 확인한 뒤 설정을 바꾸세요.

## LE Audio는 PC와 이어폰 양쪽의 지원을 봅니다

LE Audio는 Classic의 A2DP·HFP와 다른 오디오 방식입니다. ‘Bluetooth LE 지원’이라는 짧은 사양만으로 LE Audio까지 된다고 판단하면 안 됩니다.

Microsoft는 PC와 헤드셋 양쪽의 LE Audio 지원을 요구합니다. Windows 쪽에는 호환되는 하드웨어와 오디오 코덱, 제조사의 LE Audio 드라이버가 필요합니다. 기본 지원 조건은 Windows 11 22H2 이상이지만, 운영체제 버전만 맞는다고 사용할 수 있는 기능은 아닙니다.

PC에서는 **설정 → Bluetooth 및 장치 → 장치**에서 ‘사용 가능한 경우 LE Audio 사용’에 해당하는 항목을 찾아보세요. 항목이 없다면 현재 장치·드라이버 상태에서 지원 여부를 제조사에 확인해야 합니다. 이어폰 사양에서는 LE Audio 또는 TMAP 지원을 확인합니다. [Microsoft의 LE Audio 지원 확인](https://support.microsoft.com/en-gb/windows/hardware/bluetooth/check-if-a-windows-11-device-supports-bluetooth-low-energy-audio)

## 마이크를 쓰면서 스테레오를 듣는 조건은 더 좁습니다

LE Audio가 된다는 것과 마이크 사용 중 스테레오 재생까지 된다는 것은 구분해야 합니다. Microsoft가 안내하는 후자의 조건은 Windows 11 24H2 이상, 빌드 26100.4484 이상 업데이트, 공장 출고 시 통합된 Bluetooth LE 지원과 해당 기능을 지원하는 제조사 드라이버입니다. 연결할 오디오 기기도 LE Audio를 지원해야 합니다.

지원하는 기기를 연결한 뒤 **설정 → 시스템 → 소리 → 출력 장치 → 형식**에서 ‘마이크가 활성 상태일 때의 형식’에 해당하는 항목을 확인할 수 있습니다. 항목이 없으면 현재 시스템에서 이 기능을 사용할 수 있는지부터 확인해야 합니다. 호환성 문제로 소리가 끊기면 Microsoft는 이 항목을 모노로 바꾸어 확인하는 방법도 안내합니다. [Microsoft의 마이크 사용 중 음질 설정](https://support.microsoft.com/en-us/windows/hardware/bluetooth/configuring-bluetooth-le-audio-quality-settings-on-windows-11)

새 동글이나 이어폰을 사기 전, 지금 PC의 지원 사양과 실제 표시되는 옵션을 먼저 보는 게 좋겠습니다. ‘최신 블루투스’라는 문구 하나로 통화 중 음질까지 보장되지는 않습니다.

## 소리가 먹먹한 것과 출력이 없는 것은 나눠 봅니다

통화 전부터 소리가 전혀 없거나 다른 장치로 나간다면 출력 장치 선택부터 확인해야 합니다. 모니터 연결 뒤 소리가 사라진 경우는 [HDMI 연결 후 소리가 안 날 때 확인할 것](/blog/posts/hdmi-no-sound/)에서 따로 다뤘습니다.

공식 문서의 지원 조건도 업데이트될 수 있습니다. 메뉴가 설명과 다르면 임의 드라이버나 레지스트리 수정부터 시도하지 말고 PC 제조사의 해당 모델 지원 문서를 확인하세요.
