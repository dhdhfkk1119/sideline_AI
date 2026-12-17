import type { Product } from '../types'

// 실제 확인된 상품만 등록한다. 가격은 priceCheckedAt과 함께 기록한다.
// affiliateUrl은 상품마다 고유한 쿠팡 파트너스 링크를 넣는다.
export const products: Product[] = []

export const publishedProducts = () => products.filter((p) => p.isPublished)
