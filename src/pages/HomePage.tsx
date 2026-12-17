import { Link } from 'react-router-dom'
import { Keyboard, Mouse, Monitor } from 'lucide-react'
import { GROUP_LABELS, categoriesByGroup } from '../data/categories'
import { publishedProducts } from '../data/products'
import { publishedGuides } from '../data/guides'
import CategoryCard from '../components/category/CategoryCard'
import ProductCard from '../components/product/ProductCard'
import GuideCard from '../components/guide/GuideCard'
import SectionHeading from '../components/common/SectionHeading'
import AffiliateNotice from '../components/common/AffiliateNotice'

export default function HomePage() {
  const featured = publishedProducts().slice(0, 4)
  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl bg-accent px-6 py-14 text-white sm:px-12 sm:py-20">
        <div className="relative z-10 max-w-xl">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">오늘의 PC 주변기기,<br />더 똑똑하게 선택하세요.</h1>
          <p className="mt-4 text-slate-300">키보드부터 마우스까지, 구매 전에 알아야 할 정보를 한눈에.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#products" className="rounded-lg bg-primary px-6 py-3 font-medium hover:bg-blue-500">제품 둘러보기</a>
            <Link to="/guide" className="rounded-lg border border-slate-600 px-6 py-3 font-medium hover:bg-slate-800">구매 가이드 보기</Link>
          </div>
        </div>
        <div aria-hidden className="absolute -right-6 bottom-0 hidden items-end gap-4 text-slate-700 md:flex">
          <Monitor size={160} strokeWidth={1} />
          <Keyboard size={120} strokeWidth={1} />
          <Mouse size={56} strokeWidth={1} />
        </div>
      </section>

      <section>
        <SectionHeading title="인기 카테고리" desc="관심 있는 분야부터 살펴보세요." />
        {(['pc', 'food', 'life'] as const).map((g) => (
          <div key={g} className="mb-8">
            <h3 className="mb-3 text-sm font-bold text-muted">{GROUP_LABELS[g]}</h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {categoriesByGroup(g).map((c) => <CategoryCard key={c.slug} category={c} />)}
            </div>
          </div>
        ))}
      </section>

      <section id="products" className="scroll-mt-24">
        <SectionHeading title="추천 제품" desc="확인된 정보만 정리해 소개합니다." />
        {featured.length > 0 ? (
          <>
            <div className="mb-4"><AffiliateNotice /></div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        ) : (
          <p className="rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center text-muted">
            추천 제품을 준비 중입니다. 확인된 제품부터 순서대로 공개합니다.
          </p>
        )}
      </section>

      <section>
        <SectionHeading title="최신 구매 가이드" desc="구매 전에 알아두면 좋은 기본 지식." />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {publishedGuides().slice(0, 4).map((g) => <GuideCard key={g.slug} guide={g} />)}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-lg font-bold text-accent">오늘의 테크픽 소개</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          PC 주변기기를 보다 쉽고 합리적으로 선택할 수 있도록 돕는 정보 제공 사이트입니다. 제품의 특징과 선택 기준, 구매 전 확인할 정보를 정리합니다.
        </p>
        <Link to="/about" className="mt-4 inline-block text-sm font-medium text-primary">사이트 소개 보기</Link>
      </section>
    </div>
  )
}
