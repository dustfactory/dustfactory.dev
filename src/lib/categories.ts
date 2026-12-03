import type { Post } from './posts';

export const categories = [
  { id: 'it', label: 'IT 사용법', description: '컴퓨터와 스마트폰을 쓰며 생기는 궁금증을 풀어봅니다.' },
  { id: 'development', label: '개발·서버', description: '직접 만든 웹과 서버, 블로그 운영의 기록입니다.' },
  { id: 'life', label: '생활', description: '주방과 일상에서 써볼 수 있는 생활 정보를 모았습니다.' },
  { id: 'economy', label: '경제·주식', description: '경제 지표와 기업 뉴스를 원문과 함께 읽습니다.' },
  { id: 'ai-news', label: 'AI 뉴스', description: 'AI 모델과 서비스, 연구 발표를 원문과 함께 살펴봅니다.' },
  { id: 'security-news', label: '보안 뉴스', description: '취약점과 보안 업데이트, 이용자가 확인할 대응 정보를 읽습니다.' },
  { id: 'asset-news', label: '자산 뉴스', description: '주식·채권·디지털 자산 등 자산 관련 소식과 위험을 살펴봅니다.' },
  { id: 'notes', label: '일상·기록', description: '생각과 읽은 것, 블로그에 남겨두고 싶은 기록입니다.' },
] as const;
export type CategoryId = typeof categories[number]['id'];
// Explicit frontmatter wins. Tags keep older articles categorized without rewriting them.
const tagGroups: [CategoryId, string[]][] = [
  ['economy', ['경제 뉴스', '경제', '주식 뉴스', '주식', '실적 읽기', 'CPI', '금리', '환율']],
  ['development', ['서버', '리눅스', 'Astro', 'SQLite', '정적 사이트', 'SEO', '개발']],
  ['life', ['생활', '주방', '식품 안전', '요리', '커피', '음식 보관']],
  ['it', ['IT', '생활 IT', 'Windows', '윈도우11', '노트북', 'PC 관리', '크롬', '브라우저', 'USB', 'PDF', '아이폰', '블루투스', '파일 관리', 'RSS']],
];
export function categoryFor(post: Post) {
  const id = post.data.category ?? tagGroups.find(([, tags]) => post.data.tags.some(t => tags.includes(t)))?.[0] ?? 'notes';
  return categories.find(c => c.id === id)!;
}
export function categoryCounts(posts: Post[]) {
  return categories.map(category => ({ ...category, count: posts.filter(p => categoryFor(p).id === category.id).length }));
}
