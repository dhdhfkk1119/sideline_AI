import { categories } from '../data/categories'
import { publishedGuides } from '../data/guides'
import GuideCard from '../components/guide/GuideCard'
import { useSeo } from '../hooks/useSeo'

export default function GuidePage() {
  useSeo({ title: '구매 가이드', description: 'PC 주변기기 구매 전에 알아두면 좋은 기본 지식을 정리했습니다.', path: '/guide' })
  const all = publishedGuides()
  return (
    <div>
      <h1 className="text-2xl font-bold text-accent sm:text-3xl">구매 가이드</h1>
      <p className="mt-2 text-muted">PC 주변기기 구매 전에 알아두면 좋은 기본 지식입니다.</p>
      {categories.map((c) => {
        const items = all.filter((g) => g.category === c.slug)
        if (!items.length) return null
        return (
          <section key={c.slug} className="mt-10">
            <h2 className="mb-4 text-lg font-bold text-accent">{c.name}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((g) => <GuideCard key={g.slug} guide={g} />)}</div>
          </section>
        )
      })}
      {all.length === 0 && <p className="mt-6 text-muted">가이드를 준비 중입니다.</p>}
    </div>
  )
}
