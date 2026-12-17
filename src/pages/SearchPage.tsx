import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { categories } from '../data/categories'
import { publishedProducts } from '../data/products'
import { publishedGuides } from '../data/guides'
import ProductCard from '../components/product/ProductCard'
import GuideCard from '../components/guide/GuideCard'
import { useSeo } from '../hooks/useSeo'

export default function SearchPage() {
  useSeo({ title: '검색', path: '/search' })
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params)
    if (v) n.set(k, v); else n.delete(k)
    setParams(n, { replace: true })
  }

  const { products, guides } = useMemo(() => {
    const kw = q.trim().toLowerCase()
    const catName = (s: string) => categories.find((c) => c.slug === s)?.name ?? ''
    if (!kw) return { products: [], guides: [] }
    return {
      products: publishedProducts().filter((p) => (!cat || p.category === cat) && `${p.name} ${p.brand} ${catName(p.category)}`.toLowerCase().includes(kw)),
      guides: publishedGuides().filter((g) => (!cat || g.category === cat) && `${g.title} ${g.summary}`.toLowerCase().includes(kw)),
    }
  }, [q, cat])

  return (
    <div>
      <h1 className="text-2xl font-bold text-accent sm:text-3xl">검색</h1>
      <label className="relative mt-6 block">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          autoFocus value={q} onChange={(e) => set('q', e.target.value)}
          placeholder="상품명, 제조사, 카테고리, 가이드 제목"
          className="w-full rounded-lg border border-line bg-surface py-3 pl-10 pr-3 outline-none focus:border-primary"
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {[{ slug: '', name: '전체' }, ...categories].map((c) => (
          <button key={c.slug} onClick={() => set('cat', c.slug)}
            className={`rounded-full border px-3 py-1.5 text-sm ${cat === c.slug ? 'border-primary bg-primary text-white' : 'border-line bg-surface text-muted'}`}>{c.name}</button>
        ))}
      </div>

      {!q.trim() ? (
        <p className="mt-8 text-muted">검색어를 입력해 주세요. 또는 <Link to="/guide" className="text-primary underline">구매 가이드</Link>를 둘러보세요.</p>
      ) : products.length + guides.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center text-muted">"{q}"에 대한 검색 결과가 없습니다.</p>
      ) : (
        <>
          {products.length > 0 && (
            <section className="mt-8"><h2 className="mb-4 font-bold text-accent">제품 ({products.length})</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>
          )}
          {guides.length > 0 && (
            <section className="mt-8"><h2 className="mb-4 font-bold text-accent">구매 가이드 ({guides.length})</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{guides.map((g) => <GuideCard key={g.slug} guide={g} />)}</div></section>
          )}
        </>
      )}
    </div>
  )
}
