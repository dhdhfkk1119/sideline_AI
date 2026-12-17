import type { Product } from '../types'

// 실제 확인된 상품만 등록한다. 가격은 priceCheckedAt과 함께 기록한다.
// affiliateUrl은 상품마다 고유한 쿠팡 파트너스 링크를 넣는다.
// 상품명·용량 등 쿠팡 상품명에 적힌 정보만 사양으로 쓰고, 확인하지 못한 항목(가격, 원산지, 성분 등)은 비워 둔다.
export const products: Product[] = [
  {
    id: 'tamsa-water-2l-12',
    slug: 'tamsa-water-2l-12',
    name: '탐사 샘물 2L, 12개',
    brand: '탐사',
    category: 'water',
    description: '2리터 생수 12개 묶음 상품입니다. 가격, 수원지, 배송 조건은 쿠팡 상품 페이지에서 확인해 주세요.',
    features: ['2L 12개입 (총 24L)', '묶음 구매로 한 번에 비축하기 좋은 구성'],
    pros: [],
    cons: [
      '수원지, 제조사, 소비기한 표기는 상품 페이지에서 직접 확인하세요.',
      '2L 12개는 부피와 무게가 큽니다. 보관 공간과 수령 방법(문 앞 배송 등)을 미리 생각해 두세요.',
      '가격은 수시로 바뀌므로 구매 전 쿠팡에서 최신 가격을 확인하세요.',
    ],
    specifications: [
      { label: '용량', value: '2L' },
      { label: '수량', value: '12개 (총 24L)' },
    ],
    affiliateUrl: 'https://link.coupang.com/a/jyd3BVC1Uy',
    recommendedFor: ['생수를 묶음으로 사서 집에 두고 마시는 가정'],
    notRecommendedFor: ['보관 공간이 좁거나 무거운 상품 수령이 어려운 경우'],
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    isPublished: true,
  },
  {
    id: 'mowi-fresh-salmon-500g',
    slug: 'mowi-fresh-salmon-500g',
    name: '모위 프리미엄 생연어 횟감용 (냉장), 1개, 500g',
    brand: '모위',
    category: 'fresh-food',
    description: '횟감용으로 판매되는 냉장 생연어 500g 상품입니다. 가격, 원산지, 소비기한은 쿠팡 상품 페이지에서 확인해 주세요.',
    features: ['냉장 상품', '횟감용 표기', '500g 1개'],
    pros: [],
    cons: [
      '냉장 신선식품이므로 수령 후 바로 냉장 보관하고, 소비기한과 보관 방법 표기를 확인하세요.',
      '원산지, 부위, 손질 상태는 상품 페이지의 표기를 확인하세요.',
      '날것으로 먹는 식품은 보관과 위생 관리에 특히 주의하세요.',
    ],
    specifications: [
      { label: '중량', value: '500g' },
      { label: '보관', value: '냉장' },
      { label: '수량', value: '1개' },
    ],
    affiliateUrl: 'https://link.coupang.com/a/jyeaW9cMxw',
    recommendedFor: ['집에서 회로 즐기려는 분'],
    notRecommendedFor: ['수령 후 바로 냉장 보관하기 어려운 경우'],
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    isPublished: true,
  },
  {
    id: 'ozwear-ultra-mini-ob658',
    slug: 'ozwear-ultra-mini-ob658',
    name: '호주 오즈웨어 클래식 울트라 미니 어그부츠 여성용 양털 숏부츠 OB658',
    brand: '오즈웨어',
    category: 'fashion',
    description: '여성용 양털 숏부츠(모델명 OB658)입니다. 소재, 제조국, 사이즈 표는 쿠팡 상품 페이지에서 확인해 주세요.',
    features: ['클래식 울트라 미니 어그부츠', '여성용 숏부츠', '모델명 OB658', '판매 페이지 이미지에 "천연 양털", "무료배송", "해외구매대행"으로 표기'],
    pros: [],
    cons: [
      '판매 이미지에 "해외구매대행"으로 표기되어 있으니 배송 기간, 통관, 교환·반품 조건을 상품 페이지에서 확인하세요.',
      '소재(양털·양가죽 여부)와 제조국 표기는 상품 페이지에서 직접 확인하세요.',
      '사이즈는 브랜드와 모델마다 다를 수 있으니 상품 페이지의 사이즈 표와 구매 후기를 확인하세요.',
      '비슷한 이름의 다른 브랜드나 공동구매 상품과 비교할 때는 같은 모델·소재인지부터 확인하세요.',
      '교환·반품 조건은 쿠팡 상품 페이지에서 확인하세요.',
    ],
    specifications: [
      { label: '모델명', value: 'OB658' },
      { label: '대상', value: '여성용' },
      { label: '종류', value: '숏부츠' },
    ],
    affiliateUrl: 'https://link.coupang.com/a/jyekdBfLOu',
    recommendedFor: ['겨울용 숏부츠를 찾는 분'],
    notRecommendedFor: [],
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    isPublished: true,
  },
]

export const publishedProducts = () => products.filter((p) => p.isPublished)
export const getProduct = (slug: string) => publishedProducts().find((p) => p.slug === slug)
