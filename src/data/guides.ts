import type { Guide } from '../types'
import { parseGuide } from '../utils/frontmatter'

// src/content/guides/*.md 를 빌드 시점에 읽어온다. 파일을 추가/수정한 뒤 GitHub에 push하면 Vercel이 자동 배포한다.
// 파일 상단 frontmatter: title, summary, category, publishedAt, updatedAt, ogImage, relatedProducts(쉼표 구분), published
const files = import.meta.glob('../content/guides/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const guides: Guide[] = Object.entries(files)
  .map(([p, raw]) => parseGuide(p.split('/').pop()!.replace(/\.md$/, ''), raw))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const publishedGuides = () => guides.filter((g) => g.isPublished)
export const getGuide = (slug: string) => publishedGuides().find((g) => g.slug === slug)
