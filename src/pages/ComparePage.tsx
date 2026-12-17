import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { MAX_COMPARE, useCompare } from '../hooks/useCompare'
import { getProduct, publishedProducts } from '../data/products'
import BuyButton from '../components/product/BuyButton'
import type { Product } from '../types'

const NA = <span className="text-muted">미확인</span>
const list = (a: string[]) => (a.length ? <ul className="list-disc space-y-1 pl-4">{a.map((i) => <li key={i}>{i}</li>)}</ul> : NA)

export default function ComparePage() {
  const { slugs, add, remove } = useCompare()
  const items = slugs.map(getProduct).filter((p): p is Product => !!p)
  const addable = publishedProducts().filter((p) => !slugs.includes(p.slug))
  const specLabels = [...new Set(items.flatMap((p) => p.specifications.map((s) => s.label)))]

  const rows: { label: string; render: (p: Product) => React.ReactNode }[] = [
    { label: '제조사', render: (p) => p.brand },
    { label: '가격', render: (p) => (p.price != null && p.priceCheckedAt ? `${p.price.toLocaleString()}원 (${p.priceCheckedAt} 확인)` : NA) },
    ...specLabels.map((l) => ({ label: l, render: (p: Product) => p.specifications.find((s) => s.label === l)?.value ?? NA })),
    { label: '특징', render: (p) => list(p.features) },
    { label: '장점', render: (p) => list(p.pros) },
    { label: '단점', render: (p) => list(p.cons) },
    { label: '추천 대상', render: (p) => list(p.recommendedFor) },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-accent sm:text-3xl">상품 비교</h1>
      <p className="mt-2 text-muted">최대 {MAX_COMPARE}개 상품을 나란히 비교할 수 있습니다.</p>

      {items.length < MAX_COMPARE && addable.length > 0 && (
        <select
          value=""
          onChange={(e) => e.target.value && add(e.target.value)}
          aria-label="비교할 상품 추가"
          className="mt-6 rounded-lg border border-line bg-surface px-3 py-3 text-sm"
        >
          <option value="">+ 비교할 상품 추가</option>
          {addable.map((p) => <option key={p.id} value={p.slug}>{p.name}</option>)}
        </select>
      )}

      {items.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center text-muted">
          비교할 상품을 선택해 주세요. 상품 카드의 "비교에 담기" 버튼으로도 추가할 수 있습니다.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line align-top">
                <th className="w-28 p-4" />
                {items.map((p) => (
                  <th key={p.id} className="p-4 font-normal">
                    <div className="mb-3 aspect-[4/3] overflow-hidden rounded-lg bg-bg">
                      {p.image ? <img src={p.image} alt={p.name} className="h-full w-full object-contain" /> : <div className="grid h-full place-items-center text-xs text-muted">이미지 준비 중</div>}
                    </div>
                    {p.isSample && <span className="mb-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">샘플 데이터</span>}
                    <Link to={`/product/${p.slug}`} className="block font-bold text-accent hover:text-primary">{p.name}</Link>
                    <button onClick={() => remove(p.slug)} className="mt-2 inline-flex items-center gap-1 text-xs text-muted hover:text-ink">
                      <X size={14} /> 삭제
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-line align-top">
                  <th scope="row" className="p-4 font-medium text-muted">{r.label}</th>
                  {items.map((p) => <td key={p.id} className="p-4">{r.render(p)}</td>)}
                </tr>
              ))}
              <tr>
                <th className="p-4" />
                {items.map((p) => (
                  <td key={p.id} className="p-4">
                    <div className="flex flex-col gap-2">
                      <Link to={`/product/${p.slug}`} className="rounded-lg border border-line px-4 py-3 text-center">상세 보기</Link>
                      <BuyButton product={p} />
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
