import { Link } from 'react-router-dom'
import LegalPage from '../components/common/LegalPage'
import { LEGAL_UPDATED_AT } from '../data/site'

export default function DisclosurePage() {
  return (
    <LegalPage title="제휴 마케팅 고지" path="/disclosure" updatedAt={LEGAL_UPDATED_AT} desc="오늘의 테크픽의 쿠팡 파트너스 제휴 활동 안내">
      <p>이 사이트는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받을 수 있습니다.</p>
      <h2>안내 사항</h2>
      <ul>
        <li>제휴 링크를 통해 쿠팡에서 상품을 구매하면 구매자의 추가 비용 없이 사이트 운영자가 수수료를 받을 수 있습니다.</li>
        <li>제휴 링크가 있는 페이지에는 링크 근처에 고지 문구를 표시합니다.</li>
        <li>수수료 여부와 관계없이 제품의 단점과 주의사항을 함께 안내하는 것을 원칙으로 합니다.</li>
        <li>가격과 재고, 판매 조건은 쿠팡에서 수시로 바뀔 수 있으므로 구매 전 쿠팡 페이지에서 직접 확인해 주세요.</li>
      </ul>
      <p>궁금한 점은 <Link to="/contact">문의하기</Link>로 연락해 주세요.</p>
    </LegalPage>
  )
}
