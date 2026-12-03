# 뉴스 카테고리 발행 계약

적용: 2026-11-15, 개인 Astro 블로그 https://dustfactory.dev/blog/

| 표시 이름 | Markdown frontmatter `category` | 공개 경로 |
| --- | --- | --- |
| AI 뉴스 | `ai-news` | `/blog/categories/ai-news/` |
| 보안 뉴스 | `security-news` | `/blog/categories/security-news/` |
| 자산 뉴스 | `asset-news` | `/blog/categories/asset-news/` |

- 각 글의 YAML frontmatter에 위 값을 명시한다. 하나의 대표 카테고리를 선택하고 겹치는 주제는 `tags`로 표현한다.
- AI 모델·서비스·연구 발표는 AI 뉴스, 취약점·보안 업데이트·대응은 보안 뉴스, 주식·채권·디지털 자산 등 자산 관련 소식은 자산 뉴스로 분류한다.
- 기존 `economy`(경제·주식)는 유지한다. 거시경제 지표·정책 글이나 기존 글을 새 분류로 임의 이동하지 않는다.
- 기존 카테고리 `it`, `development`, `life`, `economy`, `notes`와 기존 태그 기반 자동분류는 그대로다. 새 카테고리에는 자동 태그 추론을 추가하지 않았다.
- 글이 없는 카테고리도 메뉴와 독립 페이지에 나타나며 '아직 등록된 글이 없습니다.'로 표시한다. 테스트용 가짜 글을 발행하지 않는다.
- 게시 전 기존 글·진행 원고·슬러그를 대조한다. 다른 작업자의 파일을 덮어쓰지 않고, 운영 빌드는 조율하여 직렬 실행한다.
- 기존 사실·최신성·저작권·개인정보 검증과 썸네일/본문 그림 규칙은 유지한다. 썸네일은 목록·공유용이고 본문 설명 이미지는 별도다.

예시(부분 frontmatter, 실제 발행에는 기존 스키마의 필수 항목을 함께 작성):

```yaml
category: ai-news
tags: [AI, 모델 발표]
```

구현: `src/content.config.ts` 허용값, `src/lib/categories.ts` 표시·정적 경로 계약. 신규 카테고리도 기존 목록 컴포넌트와 줄바꿈 메뉴를 재사용한다.
