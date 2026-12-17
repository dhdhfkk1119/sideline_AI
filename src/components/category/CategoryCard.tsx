import { Link } from 'react-router-dom'
import { Keyboard, Mouse, Monitor, Headphones, Square, Package, ArrowRight, Snowflake, CookingPot, Droplets, Milk, Drumstick, Fish, Footprints } from 'lucide-react'
import type { Category } from '../../types'

const icons = { keyboard: Keyboard, mouse: Mouse, monitor: Monitor, headset: Headphones, mousepad: Square, accessories: Package, 'frozen-food': Snowflake, 'meal-kit': CookingPot, water: Droplets, milk: Milk, 'chicken-breast': Drumstick, 'fresh-food': Fish, fashion: Footprints }

export default function CategoryCard({ category }: { category: Category }) {
  const Icon = icons[category.slug as keyof typeof icons] ?? Package
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-primary"
    >
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-primary"><Icon size={24} /></span>
      <h3 className="mt-4 font-bold text-accent">{category.name}</h3>
      <p className="mt-1 flex-1 text-sm text-muted">{category.description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
        둘러보기 <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}
