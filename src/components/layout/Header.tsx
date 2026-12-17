import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Columns2, Menu, Search, X } from 'lucide-react'
import { useCompare } from '../../hooks/useCompare'
import { SITE_NAME } from '../../data/site'
import { GROUP_LABELS, categoriesByGroup } from '../../data/categories'
import type { CategoryGroup } from '../../types'

const GROUPS: CategoryGroup[] = ['pc', 'food', 'life']

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { slugs } = useCompare()
  useEffect(() => { setOpen(false) }, [pathname])

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'text-primary' : 'text-muted hover:text-ink'}`

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-accent">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-white">T</span>
          {SITE_NAME}
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="주 메뉴">
          <NavLink to="/" end className={link}>홈</NavLink>
          {GROUPS.map((g) => (
            <div key={g} className="group relative">
              <button type="button" className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted hover:text-ink">
                {GROUP_LABELS[g]} <ChevronDown size={14} />
              </button>
              <div className="invisible absolute left-0 top-full min-w-44 rounded-xl border border-line bg-surface p-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {categoriesByGroup(g).map((c) => (
                  <NavLink key={c.slug} to={`/category/${c.slug}`} className={(s) => `block ${link(s)}`}>{c.name}</NavLink>
                ))}
              </div>
            </div>
          ))}
          <NavLink to="/guide" className={link}>구매 가이드</NavLink>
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
        <nav className="max-h-[80vh] overflow-y-auto border-t border-line bg-surface px-4 py-2 lg:hidden" aria-label="모바일 메뉴">
          <NavLink to="/" end className={(s) => `block py-3 ${link(s)}`}>홈</NavLink>
          {GROUPS.map((g) => (
            <div key={g} className="border-t border-line py-2">
              <p className="px-3 py-1 text-xs font-bold text-muted">{GROUP_LABELS[g]}</p>
              {categoriesByGroup(g).map((c) => (
                <NavLink key={c.slug} to={`/category/${c.slug}`} className={(s) => `block py-3 ${link(s)}`}>{c.name}</NavLink>
              ))}
            </div>
          ))}
          <NavLink to="/guide" className={(s) => `block border-t border-line py-3 ${link(s)}`}>구매 가이드</NavLink>
        </nav>
      )}
    </header>
  )
}
