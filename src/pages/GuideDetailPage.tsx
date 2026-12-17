import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getGuide, publishedGuides } from '../data/guides'
import { getProduct } from '../data/products'
import { categories } from '../data/categories'
import { renderMarkdown } from '../utils/markdown'
import { useSeo } from '../hooks/useSeo'
import ProductCard from '../components/product/ProductCard'
import GuideCard from '../components/guide/GuideCard'
import AffiliateNotice from '../components/common/AffiliateNotice'
import NotFoundPage from './NotFoundPage'
import type { Product } from '../types'

export default function GuideDetailPage() {
  const { slug } = useParams()
  const guide = slug ? getGuide(slug) : undefined
  const rendered = useMemo(() => (guide ? renderMarkdown(guide.body) : null), [guide])
  useSeo({ title: guide?.title, description: guide?.summary, path: `/guide/${slug}`, image: guide?.ogImage })
  if (!guide || !rendered) return <NotFoundPage />

  const products = guide.relatedProducts.map(getProduct).filter((p): p is Product => !!p)
  const others = publishedGuides().filter((g) => g.slug !== guide.slug && g.category === guide.category).slice(0, 3)
  const cat = categories.find((c) => c.slug === guide.category)

  return (
    <article className="mx-auto max-w-3xl">
      <nav className="text-sm text-muted" aria-label="경로">
        <Link to="/guide" className="hover:text-ink">구매 가이드</Link>{cat && <> / {cat.name}</>}
      </nav>
      <h1 className="mt-3 text-2xl font-bold leading-tight text-accent sm:text-3xl">{guide.title}</h1>
      <p className="mt-3 text-sm text-muted">작성일 {guide.publishedAt}{guide.updatedAt !== guide.publishedAt && ` · 수정일 ${guide.updatedAt}`}</p>
      {guide.ogImage && <img src={guide.ogImage} alt="" className="mt-6 w-full rounded-2xl" />}

      {rendered.toc.length > 0 && (
        <nav aria-label="목차" className="mt-8 rounded-2xl border border-line bg-surface p-5">
          <p className="font-bold text-accent">목차</p>
          <ul className="mt-2 space-y-1 text-sm">
            {rendered.toc.map((t) => (
              <li key={t.id} className={t.depth === 3 ? 'pl-4' : ''}><a href={`#${t.id}`} className="text-muted hover:text-primary">{t.text}</a></li>
            ))}
          </ul>
        </nav>
      )}

      <div className="guide-body mt-8" dangerouslySetInnerHTML={{ __html: rendered.html }} />

      {products.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-accent">관련 제품</h2>
          <div className="mb-4"><AffiliateNotice /></div>
          <div className="grid gap-4 sm:grid-cols-2">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
      {others.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-accent">관련 콘텐츠</h2>
          <div className="grid gap-4 sm:grid-cols-2">{others.map((g) => <GuideCard key={g.slug} guide={g} />)}</div>
        </section>
      )}
    </article>
  )
}
