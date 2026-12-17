import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Columns2, Menu, Search, X } from 'lucide-react'
import { useCompare } from '../../hooks/useCompare'
import { NAV_ITEMS, SITE_NAME } from '../../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { slugs } = useCompare()
  useEffect(() => { setOpen(false) }, [pathname])

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? 'text-primary' : 'text-muted hover:text-ink'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-accent">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-white">T</span>
          {SITE_NAME}
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="주 메뉴">
          {NAV_ITEMS.map((i) => (
            <NavLink key={i.to} to={i.to} end={i.to === '/'} className={link}>{i.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Link to="/search" aria-label="검색" className="grid h-11 w-11 place-items-center rounded-lg text-muted hover:bg-bg hover:text-ink">
            <Search size={20} />
          </Link>
          <Link to="/compare" aria-label="상품 비교" className="relative grid h-11 w-11 place-items-center rounded-lg text-muted hover:bg-bg hover:text-ink">
            <Columns2 size={20} />
            {slugs.length > 0 && <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] text-white">{slugs.length}</span>}
          </Link>
          <button
            type="button"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-lg text-muted hover:bg-bg hover:text-ink lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-surface px-4 py-2 lg:hidden" aria-label="모바일 메뉴">
          {NAV_ITEMS.map((i) => (
            <NavLink key={i.to} to={i.to} end={i.to === '/'} className={(s) => `block py-3 ${link(s)}`}>{i.label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
