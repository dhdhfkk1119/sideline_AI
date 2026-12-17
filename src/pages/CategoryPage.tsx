import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { categories } from '../data/categories'
import { publishedProducts } from '../data/products'
import { SORT_LABELS, sortProducts, type SortKey } from '../utils/product'
import ProductCard from '../components/product/ProductCard'
import AffiliateNotice from '../components/common/AffiliateNotice'
import NotFoundPage from './NotFoundPage'

const PAGE_SIZE = 12

export default function CategoryPage() {
  const { slug } = useParams()
  const category = categories.find((c) => c.slug === slug)
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<SortKey>('recommended')
  const [page, setPage] = useState(1)

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase()
    const base = publishedProducts().filter(
      (p) => p.category === slug && (!kw || `${p.name} ${p.brand}`.toLowerCase().includes(kw)),
    )
    return sortProducts(base, sort)
  }, [slug, q, sort])

  if (!category) return <NotFoundPage />
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE))
  const cur = Math.min(page, pages)
  const shown = list.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE)

  return (
    <div key={slug}>
      <h1 className="text-2xl font-bold text-accent sm:text-3xl">{category.name}</h1>
      <p className="mt-2 text-muted">{category.description}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1) }}
            placeholder={`${category.name} 검색`}
            className="w-full rounded-lg border border-line bg-surface py-3 pl-10 pr-3 text-sm outline-none focus:border-primary"
          />
        </label>
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value as SortKey); setPage(1) }}
          aria-label="정렬"
          className="rounded-lg border border-line bg-surface px-3 py-3 text-sm"
        >
          {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => <option key={k} value={k}>{SORT_LABELS[k]}</option>)}
        </select>
      </div>

      {shown.length > 0 ? (
        <>
          <div className="mt-6"><AffiliateNotice /></div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center text-muted">
          {q ? '검색 결과가 없습니다.' : '이 카테고리의 제품을 준비 중입니다.'}
        </p>
      )}

      {pages > 1 && (
        <nav className="mt-8 flex justify-center gap-2" aria-label="페이지">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => setPage(n)} aria-current={n === cur}
              className={`h-10 w-10 rounded-lg border text-sm ${n === cur ? 'border-primary bg-primary text-white' : 'border-line bg-surface'}`}>{n}</button>
          ))}
        </nav>
      )}
    </div>
  )
}
