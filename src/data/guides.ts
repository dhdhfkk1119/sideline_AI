import type { Guide } from '../types'

// src/content/guides/*.md 를 빌드 시점에 읽어온다. 파일을 추가/수정한 뒤 GitHub에 push하면 Vercel이 자동 배포한다.
// 파일 상단 frontmatter: title, summary, category, publishedAt, updatedAt, ogImage, relatedProducts(쉼표 구분), published
const files = import.meta.glob('../content/guides/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parse(path: string, raw: string): Guide {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  m?.[1].split('\n').forEach((line) => {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  })
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  return {
    slug,
    title: meta.title ?? slug,
    summary: meta.summary ?? '',
    category: meta.category ?? '',
    publishedAt: meta.publishedAt ?? '',
    updatedAt: meta.updatedAt ?? meta.publishedAt ?? '',
    ogImage: meta.ogImage || undefined,
    relatedProducts: meta.relatedProducts ? meta.relatedProducts.split(',').map((s) => s.trim()).filter(Boolean) : [],
    // 명시적으로 true 일 때만 공개한다 (AI 초안은 published: false 로 저장)
    isPublished: meta.published === 'true',
    body: m?.[2] ?? '',
  }
}

export const guides: Guide[] = Object.entries(files)
  .map(([p, raw]) => parse(p, raw))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const publishedGuides = () => guides.filter((g) => g.isPublished)
export const getGuide = (slug: string) => publishedGuides().find((g) => g.slug === slug)
