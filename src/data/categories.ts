import type { Category, CategoryGroup } from '../types'

export const GROUP_LABELS: Record<CategoryGroup, string> = { pc: 'PC 주변기기', food: '식품·음료', life: '패션·생활' }

export const categories: Category[] = [
  { group: 'pc', slug: 'keyboard', name: '키보드', description: '기계식, 멤브레인, 무선까지 타건과 용도별 선택 기준' },
  { group: 'pc', slug: 'mouse', name: '마우스', description: '그립, 무게, 연결 방식으로 비교하는 마우스' },
  { group: 'pc', slug: 'monitor', name: '모니터', description: '해상도, 주사율, 패널 종류별 모니터 정보' },
  { group: 'pc', slug: 'headset', name: '헤드셋', description: '게이밍과 업무용 헤드셋 선택 포인트' },
  { group: 'pc', slug: 'mousepad', name: '마우스패드', description: '재질과 크기별 마우스패드 정보' },
  { group: 'pc', slug: 'accessories', name: '기타 주변기기', description: '웹캠, 거치대, 데스크테리어 용품' },
  { group: 'food', slug: 'frozen-food', name: '냉동식품', description: '보관과 조리가 간편한 냉동식품 정보' },
  { group: 'food', slug: 'meal-kit', name: '밀키트', description: '손질된 재료로 간편하게 조리하는 밀키트' },
  { group: 'food', slug: 'water', name: '생수', description: '용량과 단가로 비교하는 생수 정보' },
  { group: 'food', slug: 'milk', name: '우유', description: '종류와 용량별 우유 정보' },
  { group: 'food', slug: 'fresh-food', name: '신선식품', description: '냉장·신선 식품의 보관과 확인 포인트' },
  { group: 'food', slug: 'chicken-breast', name: '닭가슴살', description: '가공 형태와 성분표 기준으로 보는 닭가슴살' },
  { group: 'life', slug: 'fashion', name: '패션', description: '신발, 의류 등 구매 전 확인할 정보' },
]

export const categoriesByGroup = (g: CategoryGroup) => categories.filter((c) => c.group === g)
