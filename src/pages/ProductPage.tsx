import { Link, useParams } from 'react-router-dom'
import { categories } from '../data/categories'
import { getProduct, publishedProducts } from '../data/products'
import BuyButton from '../components/product/BuyButton'
import CompareButton from '../components/product/CompareButton'
import ProductCard from '../components/product/ProductCard'
import AffiliateNotice from '../components/common/AffiliateNotice'
import NotFoundPage from './NotFoundPage'
import type { ReactNode } from 'react'

function List({ title, items, tone }: { title: string; items: string[]; tone?: string }) {
  if (items.length === 0) return null
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <h2 className={`font-bold ${tone ?? 'text-accent'}`}>{title}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </section>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const product = slug ? getProduct(slug) : undefined
  if (!product) return <NotFoundPage />
  const category = categories.find((c) => c.slug === product.category)
  const related = publishedProducts().filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  const Block = ({ children }: { children: ReactNode }) => <div className="grid gap-4 md:grid-cols-2">{children}</div>

  return (
    <article className="pb-24 md:pb-0">
      <nav className="text-sm text-muted" aria-label="경로">
        <Link to="/" className="hover:text-ink">홈</Link> / {category && <Link to={`/category/${category.slug}`} className="hover:text-ink">{category.name}</Link>}
      </nav>

      {product.isSample && (
        <p className="mt-4 rounded-lg bg-amber-100 px-4 py-3 text-sm text-amber-900">
          이 상품은 기능 테스트용 샘플이며 실제 제품이 아닙니다.
        </p>
      )}

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-2xl border border-line bg-surface">
          {product.image
            ? <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
            : <div className="grid h-full place-items-center text-sm text-muted">이미지 준비 중</div>}
        </div>
        <div>
          <p className="text-sm text-muted">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold text-accent sm:text-3xl">{product.name}</h1>
          <p className="mt-3 text-muted">{product.description}</p>
          <p className="mt-4 text-lg font-semibold">
            {product.price != null && product.priceCheckedAt
              ? <>{product.price.toLocaleString()}원 <span className="text-xs font-normal text-muted">({product.priceCheckedAt} 확인 기준, 실시간 가격이 아니며 변동될 수 있습니다)</span></>
              : <span className="text-sm font-normal text-muted">가격 미확인 (쿠팡에서 확인해 주세요)</span>}
          </p>
          {product.affiliateUrl && <div className="mt-4"><AffiliateNotice /></div>}
          <div className="mt-4 hidden gap-2 md:flex"><BuyButton product={product} /><CompareButton slug={product.slug} /></div>
          <div className="mt-2 md:hidden"><CompareButton slug={product.slug} /></div>
        </div>
      </div>

      <div className="mt-10 space-y-4">
        <List title="제품 특징" items={product.features} />
        {product.specifications.length > 0 && (
          <section className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="font-bold text-accent">주요 사양</h2>
            <dl className="mt-3 divide-y divide-line text-sm">
              {product.specifications.map((s) => (
                <div key={s.label} className="flex gap-4 py-2"><dt className="w-28 shrink-0 text-muted">{s.label}</dt><dd>{s.value}</dd></div>
              ))}
            </dl>
          </section>
        )}
        <Block>
          <List title="장점" items={product.pros} tone="text-emerald-700" />
          <List title="단점 및 구매 전 고려사항" items={product.cons} tone="text-rose-700" />
        </Block>
        <Block>
          <List title="이런 분께 추천" items={product.recommendedFor} />
          <List title="이런 분께는 비추천" items={product.notRecommendedFor} />
        </Block>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-accent">관련 제품</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}

      {product.affiliateUrl && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface p-3 md:hidden">
          <BuyButton product={product} className="w-full" />
        </div>
      )}
    </article>
  )
}
