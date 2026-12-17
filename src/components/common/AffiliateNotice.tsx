import { Link } from 'react-router-dom'

export default function AffiliateNotice() {
  return (
    <p className="rounded-lg border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
      이 페이지에는 쿠팡 파트너스 제휴 링크가 포함되어 있으며, 해당 링크를 통해 구매가 발생하면 일정액의 수수료를 제공받을 수 있습니다.{' '}
      <Link to="/disclosure" className="underline">자세히 보기</Link>
    </p>
  )
}
