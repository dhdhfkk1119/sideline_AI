import type { GuideMeta } from '../types'

// 본문은 Phase 4에서 src/content/guides/*.md 로 작성한다.
// 본문이 준비되기 전까지 isPublished=false 로 둔다.
export const guides: GuideMeta[] = [
  { slug: 'mechanical-keyboard-first-buy', title: '기계식 키보드 처음 구매할 때 알아야 할 것', summary: '스위치, 배열, 연결 방식의 기본 개념', category: 'keyboard', isPublished: false },
  { slug: 'wireless-vs-wired-mouse', title: '무선 마우스와 유선 마우스 차이', summary: '지연, 배터리, 무게를 기준으로 비교', category: 'mouse', isPublished: false },
  { slug: 'monitor-60hz-vs-144hz', title: '모니터 주사율 60Hz와 144Hz 차이', summary: '주사율이 체감에 미치는 영향과 선택 기준', category: 'monitor', isPublished: false },
  { slug: 'gaming-keyboard-criteria', title: '게이밍 키보드 선택 기준', summary: '스위치, 폴링레이트, 키 구성 확인 포인트', category: 'keyboard', isPublished: false },
]
