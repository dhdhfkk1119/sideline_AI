import type { Product } from '../types'

// 실제 확인된 상품만 등록한다. 가격은 priceCheckedAt과 함께 기록한다.
// affiliateUrl은 상품마다 고유한 쿠팡 파트너스 링크를 넣는다.
// 아래 3개는 기능 테스트용 샘플이며 실제 상품이 아니다. 실제 상품 등록 시 삭제한다.
export const products: Product[] = [
  {
    id: 'sample-a', slug: 'sample-keyboard-a', name: '샘플 키보드 A', brand: '샘플 브랜드', category: 'keyboard',
    description: '기능 테스트용 샘플 상품입니다. 실제 제품이 아닙니다.',
    features: ['샘플 특징 1', '샘플 특징 2'],
    pros: ['샘플 장점'], cons: ['샘플 단점'],
    specifications: [{ label: '연결 방식', value: '샘플' }],
    affiliateUrl: 'https://example.com/sample-a',
    recommendedFor: ['기능 테스트를 하는 개발자'], notRecommendedFor: ['실제 구매를 원하는 사용자'],
    publishedAt: '2026-12-01', updatedAt: '2026-12-01', isPublished: false, isSample: true,
  },
  {
    id: 'sample-b', slug: 'sample-keyboard-b', name: '샘플 키보드 B', brand: '샘플 브랜드', category: 'keyboard',
    description: '기능 테스트용 샘플 상품입니다. 제휴 링크가 없는 경우 구매 버튼이 숨겨지는지 확인합니다.',
    features: ['샘플 특징 1'],
    pros: ['샘플 장점'], cons: ['샘플 단점'],
    specifications: [{ label: '연결 방식', value: '샘플' }, { label: '무게', value: '샘플' }],
    recommendedFor: ['기능 테스트를 하는 개발자'], notRecommendedFor: [],
    publishedAt: '2026-12-05', updatedAt: '2026-12-05', isPublished: false, isSample: true,
  },
  {
    id: 'sample-c', slug: 'sample-mouse-c', name: '샘플 마우스 C', brand: '샘플 브랜드', category: 'mouse',
    description: '기능 테스트용 샘플 상품입니다. 실제 제품이 아닙니다.',
    features: ['샘플 특징 1', '샘플 특징 2', '샘플 특징 3'],
    pros: ['샘플 장점 1', '샘플 장점 2'], cons: ['샘플 단점'],
    specifications: [{ label: '연결 방식', value: '샘플' }],
    affiliateUrl: 'https://example.com/sample-c',
    recommendedFor: ['기능 테스트를 하는 개발자'], notRecommendedFor: ['실제 구매를 원하는 사용자'],
    publishedAt: '2026-12-10', updatedAt: '2026-12-10', isPublished: false, isSample: true,
  },
]

export const publishedProducts = () => products.filter((p) => p.isPublished)
export const getProduct = (slug: string) => publishedProducts().find((p) => p.slug === slug)
