# 3D 모델 목록

`public/3d/models.json`을 브라우저에서 `/blog/3d/models.json`으로 읽는다. 페이지 소스는 `src/pages/3d.astro`다. 해시가 없으면 카드 목록, `#mug`처럼 모델 ID가 있으면 해당 모델의 상세 뷰어를 표시한다.

```json
{
  "models": [
    {
      "id": "mug",
      "name": "머그컵",
      "glb": "/blog/3d/models/mug.glb",
      "preview": "/blog/3d/previews/mug.png",
      "description": "컵의 안쪽과 손잡이를 돌려 살펴보세요."
    }
  ]
}
```

- ID는 영문 소문자·숫자·하이픈이며 서로 달라야 한다.
- `glb`는 같은 사이트의 `/blog/3d/models/` 아래 GLB, `preview`는 `/blog/3d/previews/` 아래 PNG를 가리킨다.
- 제작일을 확인할 수 있으면 선택 필드 `createdAt`에 `YYYY-MM-DD`를 넣는다. 없으면 날짜는 표시하지 않는다.
- JSON 요청 실패·시간 초과·잘못된 데이터이면 페이지에 포함된 기본 8개를 표시한다.
- 목록 화면에서는 뷰어 라이브러리와 GLB를 불러오지 않는다.

새 모델은 GLB·PNG를 각 public 디렉터리에 저장하고 JSON에 추가한다. 운영 서버는 `dist`의 정적 파일을 제공하므로 **빌드 없이 발행할 때는 에셋을 먼저, JSON을 마지막에 `dist/3d/`에 복사한다.** public은 다음 전체 빌드를 위한 원본으로 함께 유지한다. 예:

```sh
cp public/3d/models/new-model.glb dist/3d/models/new-model.glb
cp public/3d/previews/new-model.png dist/3d/previews/new-model.png
cp public/3d/models.json dist/3d/models.json
```

이후 페이지를 새로 열거나 새로고침하면 최신 JSON을 읽는다(`cache: no-store`). 페이지 재빌드와 서버 설정 변경은 필요하지 않다. 이미 열린 탭의 자동 갱신은 하지 않는다.
