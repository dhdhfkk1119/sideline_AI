import type { ReactNode } from 'react'
import { useSeo } from '../../hooks/useSeo'

export default function LegalPage({ title, path, desc, updatedAt, children }: {
  title: string; path: string; desc?: string; updatedAt?: string; children: ReactNode
}) {
  useSeo({ title, description: desc, path })
  return (
    <article className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-accent sm:text-3xl">{title}</h1>
      {updatedAt && <p className="mt-2 text-sm text-muted">최종 수정일 {updatedAt}</p>}
      <div className="guide-body mt-8">{children}</div>
    </article>
  )
}
