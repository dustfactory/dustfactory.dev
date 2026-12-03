---
title: "윈도우 클립보드 기록, 재시작하면 전부 사라질까?"
description: "Windows 11 클립보드 기록은 고정 여부에 따라 남는 항목이 다릅니다. Ctrl+V와 Win+V, 기록 지우기와 기기 간 동기화를 나눠 확인하세요."
pubDate: "2026-11-15T18:50:27Z"
category: it
tags: ["윈도우", "클립보드", "작업 관리"]
draft: false
thumbnail:
  src: "/images/windows-clipboard-pinned/thumbnail.webp"
  alt: "고정된 메모와 일반 메모를 비교하는 도유 캐릭터 일러스트"
  width: 1200
  height: 1200
---

복사했던 문장을 다시 찾으려고 `Ctrl+V`를 눌렀는데 마지막에 복사한 것만 나올 때가 있습니다. Windows 11에서 **최근 항목을 붙여 넣는 단축키와 복사 기록을 여는 단축키는 다릅니다.** 기록에 남긴 항목도 고정 여부에 따라 다르게 처리됩니다.

## Ctrl+V는 붙여넣기, Win+V는 기록 열기입니다

Microsoft는 `Ctrl+V`를 가장 최근 항목을 붙여 넣는 동작으로, `Windows 키+V`를 클립보드 기록을 여는 동작으로 안내합니다. 기록 기능을 처음 사용한다면 켜기 선택이 필요합니다. [Microsoft: Windows 11 클립보드 기록 사용법](https://www.microsoft.com/en-us/windows/learning-center/how-to-use-clipboard-history-in-windows-11)

이 기능은 복사한 문장이나 링크를 모아 두고 필요한 것을 골라 쓰는 데 유용합니다. 다만 중요한 원고를 보관할 문서 파일 대신으로 생각하지는 않는 편이 좋습니다.

## 재시작과 전체 지우기에도 고정 항목은 남습니다

공식 안내에 따르면 고정한 항목은 PC를 다시 시작해도 남습니다. 클립보드를 지울 때도 고정하지 않은 항목과 따로 취급됩니다. 따라서 재시작했다거나 전체 지우기를 눌렀다는 이유만으로 고정 항목까지 없어졌다고 판단하면 안 됩니다.

남겨 두고 싶지 않은 항목은 기록 창에서 해당 항목의 더보기 메뉴를 열어 개별 삭제할 수 있습니다. [Microsoft: 클립보드 사용](https://support.microsoft.com/en-us/windows/apps/using-the-clipboard)

| 하고 싶은 일 | 확인할 곳 |
|---|---|
| 마지막으로 복사한 내용 붙이기 | Ctrl+V |
| 여러 복사 항목 중 고르기 | Windows 키+V |
| 남은 항목 하나 지우기 | 해당 항목의 더보기 → 삭제 |

<figure>
<img src="/blog/images/windows-clipboard-pinned/pinned-history.webp" alt="Windows 11 클립보드 기록에서 고정하지 않은 항목은 재시작이나 전체 지우기 대상입니다. 고정 항목은 남으므로 개별 삭제해야 합니다. 기기 간 동기화는 별도 설정입니다." width="1200" height="1200" loading="lazy" decoding="async" />
<figcaption>공식 도움말을 바탕으로 직접 제작한 개념도입니다. 실제 Windows 화면이 아닙니다.</figcaption>
</figure>

## 기록 사용과 기기 간 동기화는 별도입니다

내 PC에서 기록을 쓰는 것과 다른 기기로 옮기는 것을 같은 설정으로 생각하기 쉽습니다. Microsoft는 동기화에 별도 설정과 같은 Microsoft 계정 또는 회사 계정이 필요하다고 설명합니다. 확인 경로는 설정 → 시스템 → 클립보드입니다.

동기화를 켤 필요가 없다면 단축키를 쓰기 위해 무조건 켜지는 마세요. 회사 기기는 조직의 정책도 확인해야 합니다. 공유 PC에서는 민감한 내용을 기록에 남기지 않는 것이 좋습니다.

## 재사용할 문장만 고정하고, 남은 내용은 직접 확인하세요

자주 쓰는 공개 문구는 고정해 두면 편리합니다. 비밀번호나 개인적인 내용이 남지 않았는지는 작업을 마친 뒤 기록 창에서 확인하세요.

이 설명은 Microsoft 공식 문서를 기준으로 하며, Windows에서 직접 재현하지는 않았습니다.

자료 확인: 2026년 11월 15일.
