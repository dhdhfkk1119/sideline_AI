export interface Category {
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

export interface GuideMeta {
  slug: string
  title: string
  summary: string
  category: string
  publishedAt?: string
  updatedAt?: string
  ogImage?: string
  relatedProducts?: string[]
  isPublished: boolean
}
