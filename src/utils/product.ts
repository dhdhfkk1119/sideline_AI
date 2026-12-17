import type { Product } from '../types'

export type SortKey = 'recommended' | 'latest' | 'priceAsc' | 'priceDesc'

export const SORT_LABELS: Record<SortKey, string> = {
  recommended: '추천순',
  latest: '최신순',
  priceAsc: '가격 낮은 순',
  priceDesc: '가격 높은 순',
}

// 가격 미확인 상품은 가격 정렬에서 항상 뒤로 보낸다.
export function sortProducts(list: Product[], key: SortKey): Product[] {
  const arr = [...list]
  if (key === 'latest') return arr.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  if (key === 'priceAsc' || key === 'priceDesc') {
    const dir = key === 'priceAsc' ? 1 : -1
    return arr.sort((a, b) => {
      if (a.price == null && b.price == null) return 0
      if (a.price == null) return 1
      if (b.price == null) return -1
      return (a.price - b.price) * dir
    })
  }
  return arr // 추천순 = 편집자가 products.ts에 둔 순서
}

export const AFFILIATE_REL = 'sponsored noopener noreferrer'
