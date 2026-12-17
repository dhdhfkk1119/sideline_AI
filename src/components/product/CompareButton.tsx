import { Check, Plus } from 'lucide-react'
import { MAX_COMPARE, useCompare } from '../../hooks/useCompare'

export default function CompareButton({ slug }: { slug: string }) {
  const { has, add, remove, slugs } = useCompare()
  const selected = has(slug)
  const full = !selected && slugs.length >= MAX_COMPARE
  return (
    <button
      type="button"
      disabled={full}
      onClick={() => (selected ? remove(slug) : add(slug))}
      title={full ? `최대 ${MAX_COMPARE}개까지 비교할 수 있습니다` : undefined}
      className={`inline-flex items-center justify-center gap-1 rounded-lg border px-4 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 ${
        selected ? 'border-primary bg-blue-50 text-primary' : 'border-line text-ink hover:border-primary'
      }`}
    >
      {selected ? <Check size={16} /> : <Plus size={16} />}
      {selected ? '비교 목록에 담김' : '비교에 담기'}
    </button>
  )
}
