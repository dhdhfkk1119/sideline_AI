import type { Category } from '../types'

export const categories: Category[] = [
  { slug: 'keyboard', name: '키보드', description: '기계식, 멤브레인, 무선까지 타건과 용도별 선택 기준' },
  { slug: 'mouse', name: '마우스', description: '그립, 무게, 연결 방식으로 비교하는 마우스' },
  { slug: 'monitor', name: '모니터', description: '해상도, 주사율, 패널 종류별 모니터 정보' },
  { slug: 'headset', name: '헤드셋', description: '게이밍과 업무용 헤드셋 선택 포인트' },
  { slug: 'mousepad', name: '마우스패드', description: '재질과 크기별 마우스패드 정보' },
  { slug: 'accessories', name: '기타 주변기기', description: '웹캠, 거치대, 데스크테리어 용품' },
]
