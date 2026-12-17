export interface NavItem { label: string; to: string }

export const SITE_NAME = '오늘의 테크픽'

export const NAV_ITEMS: NavItem[] = [
  { label: '홈', to: '/' },
  { label: '키보드', to: '/category/keyboard' },
  { label: '마우스', to: '/category/mouse' },
  { label: '모니터', to: '/category/monitor' },
  { label: '헤드셋', to: '/category/headset' },
  { label: '주변기기', to: '/category/accessories' },
  { label: '구매 가이드', to: '/guide' },
]

export const FOOTER_ITEMS: NavItem[] = [
  { label: '사이트 소개', to: '/about' },
  { label: '개인정보처리방침', to: '/privacy' },
  { label: '이용약관', to: '/terms' },
  { label: '문의하기', to: '/contact' },
  { label: '제휴 마케팅 고지', to: '/disclosure' },
]

/** 문의 이메일. .env / Vercel 환경변수 VITE_CONTACT_EMAIL 에 설정한다. 비어 있으면 화면에 "준비 중"으로 표시한다. */
export const CONTACT_EMAIL = ((import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ?? '').trim()

export const LEGAL_UPDATED_AT = '2026-12-17'
