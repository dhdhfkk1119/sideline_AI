import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import CompareButton from './CompareButton'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="aspect-[4/3] bg-bg">
        {product.image
          ? <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-contain" />
          : <div className="grid h-full place-items-center text-sm text-muted">이미지 준비 중</div>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        {product.isSample && <span className="mb-2 w-fit rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">샘플 데이터</span>}
        <p className="text-xs text-muted">{product.brand}</p>
        <h3 className="mt-0.5 font-bold text-accent">{product.name}</h3>
        {product.features[0] && <p className="mt-2 text-sm text-muted">{product.features[0]}</p>}
        {product.recommendedFor[0] && <p className="mt-2 text-xs text-muted">추천: {product.recommendedFor[0]}</p>}
        {product.price != null && product.priceCheckedAt && (
          <p className="mt-2 text-sm font-semibold text-ink">
            {product.price.toLocaleString()}원 <span className="text-xs font-normal text-muted">({product.priceCheckedAt} 확인, 변동 가능)</span>
          </p>
        )}
        <div className="mt-4 grid gap-2"><Link to={`/product/${product.slug}`} className="rounded-lg bg-accent px-4 py-3 text-center text-sm font-medium text-white hover:bg-primary">
          상세 보기
        </Link><CompareButton slug={product.slug} /></div>
      </div>
    </article>
  )
}
