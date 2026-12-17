import { useEffect } from 'react'
import { SITE_NAME } from '../data/site'

const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? ''

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.content = content
}

/** 클라이언트 측 메타 갱신. SNS 크롤러용 정적 OG 태그는 Phase 6에서 빌드 시 생성한다. */
export function useSeo({ title, description, path, image }: { title?: string; description?: string; path: string; image?: string }) {
  useEffect(() => {
    const full = title ? `${title} | ${SITE_NAME}` : SITE_NAME
    document.title = full
    const url = SITE_URL + path
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:url', url)
    if (description) { setMeta('name', 'description', description); setMeta('property', 'og:description', description) }
    if (image) setMeta('property', 'og:image', image.startsWith('http') ? image : SITE_URL + image)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
    link.href = url
  }, [title, description, path, image])
}
