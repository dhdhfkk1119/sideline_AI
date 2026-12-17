import { ExternalLink } from 'lucide-react'
import type { Product } from '../../types'
import { AFFILIATE_REL } from '../../utils/product'

// 제휴 링크가 없는 상품은 버튼을 노출하지 않는다. 각 상품은 자신의 affiliateUrl만 사용한다.
export default function BuyButton({ product, className = '' }: { product: Product; className?: string }) {
  if (!product.affiliateUrl) return null
  return (
    <a
      href={product.affiliateUrl}
      target="_blank"
      rel={AFFILIATE_REL}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-blue-700 ${className}`}
    >
      쿠팡에서 상품 확인하기 <ExternalLink size={16} />
    </a>
  )
}
