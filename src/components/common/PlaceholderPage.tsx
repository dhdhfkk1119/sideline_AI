import type { ReactNode } from 'react'

export default function PlaceholderPage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section>
      <h1 className="text-2xl font-bold text-accent">{title}</h1>
      <div className="mt-4 text-muted">{children ?? '이 페이지는 준비 중입니다.'}</div>
    </section>
  )
}
