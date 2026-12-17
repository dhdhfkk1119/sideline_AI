import { Link } from 'react-router-dom'
import { FOOTER_ITEMS, SITE_NAME } from '../../data/site'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-10">
        <p className="font-bold text-accent">{SITE_NAME}</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {FOOTER_ITEMS.map((i) => (
            <li key={i.to}><Link to={i.to} className="hover:text-ink">{i.label}</Link></li>
          ))}
        </ul>
        <p className="mt-6 text-xs leading-relaxed text-muted">
          이 사이트는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받을 수 있습니다.
        </p>
        <p className="mt-2 text-xs text-muted">© {YEAR} {SITE_NAME}</p>
      </div>
    </footer>
  )
}
