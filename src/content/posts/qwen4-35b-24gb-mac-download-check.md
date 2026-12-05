---
title: "Qwen4 35B, 24GB 맥에서 돌릴 수 있을까?"
description: "Ollama 기본 파일 36~37GB와 SSD 분리판 28.7GB를 비교하고, 24GB 맥에서 다운로드 전에 확인할 용량과 첫 실행 기준을 정리했어요."
pubDate: "2026-12-05T00:20:09Z"
category: "it"
tags: ["Qwen4", "로컬 LLM", "Ollama", "Mac", "GGUF"]
draft: false
thumbnail:
  src: "/images/qwen4-35b-24gb-mac-download-check/thumbnail.webp"
  alt: "노트북과 SSD를 비교하는 캐릭터, Qwen4 35B와 24GB 맥이라는 글자"
  width: 1200
  height: 1200
---

- 24GB 맥에서 Qwen4 35B를 살펴본다면 Ollama 기본 모델부터 내려받기보다, 어떤 파일이 메모리에 올라가고 어떤 파일이 SSD에 남는지 먼저 확인하세요.
- Ollama의 기본 태그에 나온 36~37GB는 모델 패키지 크기예요. SSD 분리 방식을 안내하는 GGUF 배포판의 28.7GB 전체 파일과 17.2GB 본체 수치도 각각 의미가 달라요.
- 문서에는 실행 조건이 나와 있지만, 여기서는 24GB 기기의 성공 여부나 응답 속도를 직접 측정하지 않았어요. 처음에는 긴 자료나 이미지 대신 짧은 텍스트로 판단하세요.

## Ollama에서 내려받기 전에 볼 숫자

Qwen4-35B-A3B라는 이름에서 A3B는 토큰 하나를 만들 때 활성화되는 파라미터 규모를 가리켜요. 실행 중 모든 파라미터를 동시에 계산하지 않는 구조라는 뜻이지, 3GB만 있으면 된다는 뜻은 아니에요. 출력 내용에 따라 쓰게 될 가중치를 보관할 공간이 필요하고, 입력이 길어지면 처리 과정에서 쓰는 캐시도 커져요. 맥의 통합 메모리는 모델 전용 공간이 아니라 macOS, 브라우저, 다른 앱도 함께 쓰는 공간이고요.

여기서 말하는 대상은 내려받을 수 있는 <strong>Qwen4-35B-A3B</strong>예요. Qwen4-Max API에 요청하는 것과는 별개예요. 새 모델의 출시 소식과 기능은 [12월 5일 AI 뉴스 브리핑](/blog/posts/2026-12-05-ai-news-briefing/)에 있고, 이 글에서는 24GB 맥에서 어떤 파일을 받을지 판단하는 데 집중해요.

<table style="width:100%;table-layout:fixed;overflow-wrap:anywhere"><thead><tr><th>비교 대상</th><th>표시 크기</th><th>24GB 맥에서 읽는 법</th></tr></thead><tbody><tr><td>Ollama 기본 태그</td><td>36~37GB</td><td>목록에 표시된 패키지 크기. 기본 배포판이 24GB 안에서 쾌적하게 돌아간다는 근거는 아니에요.</td></tr><tr><td>SSD 분리형 IQ3_XXS GGUF</td><td>전체 약 28.7GB, 본체 약 17.2GB</td><td>배포 문서의 파일 구성. 본체 외에 macOS, 앱, 캐시가 필요해요.</td></tr><tr><td>같은 계열의 IQ4_XS GGUF</td><td>전체 약 32GB, 본체 약 20.5GB</td><td>본체만으로도 24GB에 가까워요. 처음부터 이 파일로 시작할 이유는 적어요.</td></tr></tbody></table>

<figure><img src="/blog/images/qwen4-35b-24gb-mac-download-check/fig-a.webp" alt="노트북의 메모리 칸에는 계산에 쓰는 모델 본체와 대화용 여유 공간을, 외부 방향의 SSD에는 필요할 때 읽는 별도 조회표를 그린 구성도" width="1536" height="1024" style="width:100%;height:auto;display:block" loading="lazy" decoding="async"><figcaption>분리형 패키지는 조회표를 SSD에서 필요한 만큼 읽는 구성입니다. 전체 파일 크기만으로 실행 메모리를 계산할 수는 없어요.</figcaption></figure>

## 24GB 맥에서 시도한다면 이 순서로

1. <strong>통합 메모리와 저장 공간을 따로 확인하세요.</strong> Apple 메뉴의 ‘이 Mac에 관하여’에서 메모리를 보고, 시스템 설정 → 일반 → 저장 공간에서 남은 용량을 확인하세요. 예를 들어 여유가 25GB라면 총 28.7GB인 분리형 파일도 그대로는 받지 못해요. 30GB가 남아 있더라도 다운로드 뒤 여유가 거의 없으니 다른 앱의 설치나 작업 파일이 늘어날 상황을 고려하세요.
2. <strong>같은 양자화 이름이라도 파일 구성이 맞는지 보세요.</strong> GGUF 배포판에서 모델 본체와 별도 조회표가 한 세트인지 확인하고, 사용할 실행기가 이 모델과 SSD 분리 방식을 지원하는지 해당 배포 문서에서 대조하세요. 기본 Ollama 명령에 모델 이름만 넣는 것과 같은 방법이 아니에요. 가볍게 시작하려고 본체 파일만 받으면 원하는 구성으로 로드되지 않을 수 있어요.
3. <strong>첫 실행은 짧은 텍스트 하나로 확인하세요.</strong> 평소 사용할 짧은 한국어 질문을 두세 개 뽑고, 입력은 짧게 유지하세요. 예를 들어 작은 회의 메모 한 단락을 주고 결정 사항만 두 줄로 뽑도록 하면, 출력의 정확도와 기다릴 만한 속도인지 함께 볼 수 있어요. 1M 토큰을 지원한다는 발표는 설정을 처음부터 최대치로 올리라는 뜻이 아니에요.
4. <strong>평소 쓰는 앱을 다시 연 상태에서 한 번 더 확인하세요.</strong> 처음에 브라우저와 IDE를 닫고 테스트했다면, 실제 사용 조건에서 같은 질문을 보내세요. 활성 상태 보기의 메모리 탭에서 압력 그래프를 보고, 응답할 때마다 시스템 전체가 버벅이는지 확인하세요. 같은 입력이라도 반복 실행 시 이미 읽은 데이터가 남아 첫 실행과 체감이 달라질 수 있어요.

<figure><img src="/blog/images/qwen4-35b-24gb-mac-download-check/fig-b.webp" alt="저장 공간 확인, 짧은 텍스트 질문, 작업 앱을 열고 메모리 압력 확인으로 이어지는 세 단계 그림" width="1536" height="1024" style="width:100%;height:auto;display:block" loading="lazy" decoding="async"><figcaption>내 업무에서 쓰는 질문 하나로 먼저 비교해 보세요. 애플리케이션을 함께 띄워야 실제 사용에 가까운 결과가 나와요.</figcaption></figure>

## 자주 묻는 질문

<strong>17.2GB라면 24GB에서 6.8GB가 남나요?</strong> 본체 크기를 단순히 뺀 숫자일 뿐이에요. 대화 캐시, 런타임, 운영체제, 다른 앱의 사용량과 파일 표시 단위가 남아 있어요. 예상보다 느려도 문제가 꼭 모델이나 SSD 하나에 있다는 뜻은 아니에요.

<strong>이미지 입력도 같은 조건인가요?</strong> 아니요. 위 분리형 GGUF 배포판은 이미지 입력에 별도 프로젝터 파일 약 0.90GB를 안내해요. 텍스트 성공을 이미지 입력 성공으로 볼 수는 없어서 이미지는 나중에 따로 확인하는 편이 좋아요.

<strong>지금 쓰는 작은 모델을 지우고 바꿔야 할까요?</strong> 요약이나 간단한 질의가 이미 잘 된다면 먼저 기존 모델과 같은 질문으로 비교하세요. 자주 쓰는 답의 정확도나 시간이 체감될 정도로 나아지지 않으면 매일 쓰는 모델까지 바꿀 이유는 없어요. 파일을 받기 전이라면 큰 다운로드도 피할 수 있고요.

### 공식·배포 원문

- [Hugging Face: Qwen 4 공개 및 실행 방식](https://huggingface.co/blog/qwen4)
- [Ollama: Qwen4 모델 목록과 크기](https://ollama.com/library/qwen4)
- [Unsloth: GGUF 조회표 분리와 구성](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF/blob/main/engram/README.md)
- [Stealth Models: 분리형 GGUF의 본체·전체 크기 비교](https://huggingface.co/stealth-model/Qwen4-35B-A3B-GGUF)
