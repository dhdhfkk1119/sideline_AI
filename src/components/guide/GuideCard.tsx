import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import type { Guide } from '../../types'

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link to={`/guide/${guide.slug}`} className="block rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-primary">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-primary"><BookOpen size={20} /></span>
      <h3 className="mt-4 font-bold leading-snug text-accent">{guide.title}</h3>
      <p className="mt-2 text-sm text-muted">{guide.summary}</p>
      <p className="mt-3 text-xs text-muted">{guide.publishedAt}{!guide.isPublished && <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-amber-800">초안 (비공개)</span>}</p>
    </Link>
  )
}
