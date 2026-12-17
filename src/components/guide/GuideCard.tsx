import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import type { GuideMeta } from '../../types'

export default function GuideCard({ guide }: { guide: GuideMeta }) {
  const body = (
    <>
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-primary"><BookOpen size={20} /></span>
      <h3 className="mt-4 font-bold leading-snug text-accent">{guide.title}</h3>
      <p className="mt-2 text-sm text-muted">{guide.summary}</p>
      {!guide.isPublished && <span className="mt-3 inline-block rounded bg-bg px-2 py-0.5 text-xs text-muted">작성 예정</span>}
    </>
  )
  const cls = 'block rounded-2xl border border-line bg-surface p-5'
  return guide.isPublished
    ? <Link to={`/guide/${guide.slug}`} className={`${cls} transition-colors hover:border-primary`}>{body}</Link>
    : <div className={cls}>{body}</div>
}
