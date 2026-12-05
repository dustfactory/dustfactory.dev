---
title: "윈도우 비트로커 복구 키, 48자리 입력 전에 ID부터 확인하세요"
description: "Windows 11 BitLocker 복구 화면에서 키 ID 앞 8자리로 올바른 48자리 키를 찾는 법입니다. 개인 계정, 회사·학교 계정, Home 장치 암호화와 백업 경로를 구분합니다."
pubDate: "2026-12-05T18:42:52Z"
category: "it"
tags: ["윈도우 11", "BitLocker", "복구 키", "장치 암호화", "Microsoft 계정"]
draft: false
thumbnail:
  src: "/images/windows-bitlocker-recovery-key-id-check/thumbnail.webp"
  alt: "비트로커 복구 키라는 제목과 노트북 옆에서 자물쇠 그림을 보는 안경 캐릭터"
  width: 1200
  height: 1200
---

- 잠긴 화면에서 **복구 키 ID의 처음 8자리**를 먼저 적어두세요. 그 값은 입력할 키가 아니라 계정 목록에서 대조할 표시예요.
- 다른 기기에서 Microsoft 개인 계정이나 회사·학교 계정을 열고, 같은 ID에 연결된 **48자리 복구 키**를 찾으세요.
- 맞는 키를 못 찾은 상태에서 중요한 파일이 남아 있다면 초기화부터 하지 마세요. Microsoft 지원도 분실한 키를 새로 만들어 줄 수 없어요.

윈도우 부팅 화면에 평소 PIN 대신 긴 숫자를 입력하라는 창이 나오면, 계정 비밀번호를 몇 번 넣어보게 되죠. BitLocker 복구 화면은 로그인 비밀번호 화면이 아니에요. 암호화한 저장장치를 열기 위해 복구 키를 요구하는 경우입니다. 이 글은 본인 기기이거나 회사·학교에서 사용 권한을 받은 기기의 **이미 백업된 키를 찾는 방법**을 다뤄요. 설정을 바꾸거나 잠금을 우회하는 절차는 아닙니다.

## 1. 화면에서 8자리를 따로 적어 두세요

화면에서 **복구 키 ID**라고 표시된 항목을 찾고 처음 8자리를 적으세요. Microsoft는 한 계정에 복구 키가 여러 개 있을 때 이 부분을 비교하라고 안내합니다. PC 이름이 비슷해도 ID가 다르면 그 줄의 키는 우선 제외하세요. 반대로 48자리 숫자가 보관 목록에 있더라도 ID가 현재 화면과 다른 항목이면 먼저 다른 줄을 찾으세요.

실제로 잠긴 기기에 입력하는 값은 **48자리 숫자**예요. 계정 비밀번호나 Windows Hello PIN, 화면에 나온 8자리 ID를 넣는 게 아닙니다. 키를 찾았다면 본인 기기의 해당 BitLocker 화면에서만 입력하세요. 문제를 같이 보는 사람에게 숫자 전체를 메신저로 보내거나 화면을 공유할 때 키가 보이게 둘 필요는 없어요.

<figure><img src="/blog/images/windows-bitlocker-recovery-key-id-check/fig-a.webp" width="1536" height="1024" alt="잠긴 화면의 짧은 식별자를 돋보기로 먼저 확인하고 해당하는 별도 복구 키를 찾는 두 단계 그림" style="max-width:100%;height:auto"><figcaption>키 ID는 맞는 항목을 찾는 표시예요. 그 항목의 복구 키를 입력합니다.</figcaption></figure>

## 2. 어떤 계정과 보관 장소부터 열까요?

| PC를 쓰는 상황 | 다른 기기에서 먼저 확인할 곳 | 목록에 없다면 |
| --- | --- | --- |
| 내 계정으로 처음 설정한 개인 PC | [Microsoft 개인 계정 복구 키](https://aka.ms/myrecoverykey) | 초기 설정에 사용한 다른 개인 주소가 있는지 확인 |
| 회사 또는 학교가 관리하는 PC | [조직 계정 복구 키](https://aka.ms/aadrecoverykey) | 장치의 키 보기 권한이 없으면 사내 IT나 학교 전산팀에 문의 |
| 가족이나 이전 소유자가 초기 설정 | 최초 설정에 사용한 개인 계정 | 설정한 사람이 본인 계정에서 해당 ID를 확인하도록 요청 |
| USB·인쇄물에 별도로 보관 | PC와 분리해서 보관한 USB, 문서철 | USB 텍스트는 다른 기기에서 열고 현재 ID와 비교 |

개인 계정 페이지는 휴대전화처럼 **잠기지 않은 기기**에서 여세요. Microsoft 로그인 후 복구 키 목록에서 앞서 적은 ID와 일치하는 항목을 찾습니다. Windows 11 **24H2부터**는 복구 화면에 관련 Microsoft 계정의 힌트가 표시될 수 있어요. 화면에 힌트가 없다면 지금 스마트폰에서 쓰는 이메일이 반드시 PC를 처음 설정한 주소라고 가정하지 말고, 예전에 사용하던 계정도 살펴보세요.

회사나 학교 계정은 개인 계정 페이지와 별개예요. 조직 계정으로 들어가 장치 항목을 열고 복구 키 보기 메뉴가 있는지 확인하세요. 조직 정책 때문에 직접 못 보는 경우도 있습니다. 이때는 기기 이름과 화면의 키 ID를 준비해 평소 사용하는 사내 지원 채널로 문의하세요. PC를 예전에 퇴사한 직원이 설정했더라도 조직용 PC라면 이전 개인 계정부터 찾기보다 조직에 문의하는 편이 맞습니다.

<figure><img src="/blog/images/windows-bitlocker-recovery-key-id-check/fig-b.webp" width="1536" height="1024" alt="잠긴 노트북과 별도의 휴대전화에서 계정 보관된 키를 확인하고 오프라인 사본은 따로 보관하는 예시" style="max-width:100%;height:auto"><figcaption>잠긴 PC 밖에서 확인할 수 있는 경로를 하나 확보해 두세요.</figcaption></figure>

## 3. 키를 못 찾았을 때와 정상 부팅 후 할 일

키 목록이 비어 있으면 로그아웃하고 실제 PC를 처음 설정한 계정을 확인해 보세요. 인쇄했다면 장치 보증서나 구매 서류를 두는 곳에, USB에 저장했다면 그 USB의 텍스트 파일에 있을 수 있어요. 키를 찾아주는 사이트나 전화 상담이 나타나더라도 계정 비밀번호, 로그인 확인 코드, 복구 키를 넘기지 마세요. 회사 PC라면 보호 설정이나 펌웨어를 바꾸기 전에 관리자에게 상황을 알리세요.

확인할 계정과 기록을 다 검토해도 키가 없고 복구 화면이 나타난 변경을 되돌릴 수 없다면, Microsoft는 기기 재설정이 필요할 수 있다고 안내해요. 재설정은 파일을 제거할 수 있습니다. 복구가 필요한 파일이 남아 있다면 이것을 첫 단계로 선택하기보다, 다른 저장장치나 계정에 파일 사본이 남아 있는지 먼저 확인하세요. 재설정한다고 예전 암호화 파일이 열리는 것은 아닙니다.

정상 부팅이 가능해졌다면 이번에 확인한 키가 어디에 저장됐는지 기록해 두세요. 지원하는 Windows에서 제어판의 **BitLocker 관리 → 복구 키 백업**이 보이면 Microsoft 계정이나 별도 USB, 인쇄 등 가능한 경로 중에서 선택할 수 있어요. 키를 잠길 수 있는 같은 드라이브에만 두지 말고, 컴퓨터와 같은 가방에 넣어 두지도 마세요. 키 확인을 위해 일부러 잠금 상태를 만들 필요는 없어요. 대신 별도 기기에서 올바른 계정에 로그인할 수 있는지 확인해 보세요.

## 자주 묻는 질문

**Windows 11 Home인데도 BitLocker 복구 화면이 나올 수 있나요?**  
네. Microsoft에 따르면 모든 기기는 아니지만, 지원되는 Home PC에도 BitLocker 기반 **장치 암호화**를 쓸 수 있어요. 제어판의 BitLocker 관리 메뉴가 없다고 해서 디스크가 암호화되지 않았다고 단정하면 안 돼요. 정상 부팅 상태라면 설정의 장치 암호화 항목과 Microsoft 지원 안내를 확인하세요.

**ID가 맞는데 입력해도 계속 복구 화면으로 돌아와요.**  
48자리 전체를 잘못 옮기지 않았는지 확인하고, 같은 기기에서 다시 반복된다면 처음 복구 화면이 나타난 상황을 적어 두세요. 특히 업데이트나 수리 후라면 제조사 또는 담당 IT에게 알려 주세요. 키가 맞았다는 사실만으로 반복되는 원인까지 확인되는 것은 아니에요.

**분실한 키를 상담원이 다시 줘요?**  
아니요. Microsoft 지원은 잃어버린 키를 찾아주거나 재생성할 수 없다고 명시해요. 조직에서 별도로 보관한 회사용 키를 담당자에게 문의하는 경우와는 다릅니다.

공식 출처: [Microsoft: BitLocker 복구 키 찾기](https://support.microsoft.com/ko-kr/windows/security/encryption/find-your-bitlocker-recovery-key), [복구 키 백업](https://support.microsoft.com/ko-kr/windows/security/encryption/back-up-your-bitlocker-recovery-key), [Windows 장치 암호화](https://support.microsoft.com/ko-kr/windows/security/encryption/device-encryption-in-windows), [조직용 복구 프로세스](https://learn.microsoft.com/ko-kr/windows/security/operating-system-security/data-protection/bitlocker/recovery-process).
