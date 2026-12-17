import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export const MAX_COMPARE = 3
const KEY = 'compare-slugs'

interface Ctx { slugs: string[]; add: (s: string) => void; remove: (s: string) => void; has: (s: string) => boolean }
const CompareContext = createContext<Ctx | null>(null)

export function CompareProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') } catch { return [] }
  })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(slugs)) }, [slugs])
  const value: Ctx = {
    slugs,
    add: (s) => setSlugs((p) => (p.includes(s) || p.length >= MAX_COMPARE ? p : [...p, s])),
    remove: (s) => setSlugs((p) => p.filter((x) => x !== s)),
    has: (s) => slugs.includes(s),
  }
  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export function useCompare() {
  const c = useContext(CompareContext)
  if (!c) throw new Error('CompareProvider 필요')
  return c
}
