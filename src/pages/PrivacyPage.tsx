import { Link } from 'react-router-dom'
import LegalPage from '../components/common/LegalPage'
import { CONTACT_EMAIL, LEGAL_UPDATED_AT } from '../data/site'

export default function PrivacyPage() {
  return (
    <LegalPage title="개인정보처리방침" path="/privacy" updatedAt={LEGAL_UPDATED_AT} desc="오늘의 테크픽의 개인정보 처리 방침">
      <p>오늘의 테크픽(이하 "사이트")은 이용자의 개인정보를 소중하게 다루며, 관련 법령을 준수합니다.</p>

      <h2>1. 수집하는 개인정보</h2>
      <p>사이트는 회원가입, 로그인, 댓글 기능이 없으며 이용자의 개인정보를 직접 수집하지 않습니다. 문의 시 이용자가 이메일로 보내는 정보(이메일 주소, 문의 내용)만 문의 처리 목적으로 보관할 수 있습니다.</p>

      <h2>2. 처리 목적과 보유 기간</h2>
      <ul>
        <li><strong>문의 응대:</strong> 문의 내용 확인 및 답변 목적으로 사용하며, 처리 완료 후 지체 없이 파기합니다. 관련 법령에 따라 보존이 필요한 경우는 해당 기간 동안 보관합니다.</li>
      </ul>

      <h2>3. 브라우저에 저장되는 정보</h2>
      <p>상품 비교 목록을 유지하기 위해 이용자 브라우저의 로컬 저장소(localStorage)에 선택한 상품 식별자를 저장합니다. 이 정보는 서버로 전송되지 않으며 브라우저 설정에서 삭제할 수 있습니다.</p>

      <h2>4. 외부 서비스</h2>
      <ul>
        <li><strong>호스팅(Vercel 등):</strong> 사이트를 제공하는 과정에서 접속 IP, 요청 시각 등의 접속 기록이 호스팅 사업자에 의해 처리될 수 있습니다.</li>
        <li><strong>쿠팡(쿠팡 파트너스):</strong> 제휴 링크를 클릭해 쿠팡으로 이동하면, 이후의 개인정보 처리는 쿠팡의 개인정보처리방침에 따릅니다. 제휴 링크 클릭 추적을 위해 쿠팡 측에서 쿠키 등을 사용할 수 있습니다.</li>
      </ul>
      <p>현재 사이트는 별도의 방문자 분석 도구나 광고 쿠키를 사용하지 않습니다. 분석 도구를 도입할 경우 이 방침을 먼저 수정해 안내합니다.</p>

      <h2>5. 이용자의 권리</h2>
      <p>이용자는 자신이 제공한 문의 정보의 열람, 정정, 삭제를 요청할 수 있습니다. <Link to="/contact">문의하기</Link>를 통해 요청해 주세요.</p>

      <h2>6. 문의처</h2>
      <p>{CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> : '문의 이메일은 준비 중입니다.'}</p>

      <h2>7. 방침 변경</h2>
      <p>이 방침이 변경되면 사이트에 공지하며 최종 수정일을 갱신합니다.</p>
    </LegalPage>
  )
}
