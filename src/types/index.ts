export type CategoryGroup = 'pc' | 'food' | 'life'

export interface Category {
  group: CategoryGroup
  slug: string
  name: string
  description: string
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  category: string // Category.slug
  image?: string
  description: string
  features: string[]
  pros: string[]
  cons: string[]
  specifications: { label: string; value: string }[]
  price?: number
  priceCheckedAt?: string
  /** 쿠팡 파트너스 직행 링크. 없으면 구매 버튼을 노출하지 않는다. */
  affiliateUrl?: string
  recommendedFor: string[]
  notRecommendedFor: string[]
  publishedAt: string
  updatedAt: string
  isPublished: boolean
  /** 샘플 데이터 여부. true면 화면에 샘플 표시를 붙인다. */
  isSample?: boolean
}

export interface Guide {
  slug: string
  title: string
  summary: string
  category: string
  publishedAt: string
  updatedAt: string
  /** 공유 시 대표 이미지(선택). public 기준 경로 또는 절대 URL */
  ogImage?: string
  relatedProducts: string[]
  isPublished: boolean
  /** Markdown 본문 */
  body: string
}

export interface TocItem { id: string; text: string; depth: 2 | 3 }
