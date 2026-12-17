import type { Guide } from '../types'

/** 가이드 Markdown(frontmatter 포함) 파싱. 앱과 빌드 스크립트(SEO 생성)가 함께 사용한다. */
export function parseGuide(slug: string, raw: string): Guide {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  m?.[1].split('\n').forEach((line) => {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  })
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
