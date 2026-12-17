import { Link } from 'react-router-dom'
import LegalPage from '../components/common/LegalPage'

export default function AboutPage() {
  return (
    <LegalPage title="사이트 소개" path="/about" desc="오늘의 테크픽은 PC 주변기기를 쉽고 합리적으로 선택할 수 있도록 돕는 정보 제공 사이트입니다.">
      <p>오늘의 테크픽은 PC 주변기기를 보다 쉽고 합리적으로 선택할 수 있도록 돕는 정보 제공 사이트입니다.</p>
      <p>키보드, 마우스, 모니터 등 다양한 PC 주변기기의 특징과 선택 기준을 소개하며, 구매 전 확인해야 할 정보를 정리합니다.</p>
      <h2>운영 원칙</h2>
      <ul>
        <li>확인된 정보만 게시하고, 확인되지 않은 가격이나 사양은 사실처럼 쓰지 않습니다.</li>
        <li>제품의 단점과 구매 전 주의사항도 함께 안내합니다.</li>
        <li>직접 사용하지 않은 제품을 사용해 본 것처럼 표현하지 않습니다.</li>
        <li>콘텐츠 작성에 AI 도구를 활용할 수 있으며, 게시 전에 사람이 검수합니다.</li>
      </ul>
      <h2>수익 구조</h2>
      <p>
        이 사이트에는 쿠팡 파트너스 제휴 링크가 포함되어 있으며, 링크를 통해 구매가 발생하면 일정액의 수수료를 제공받을 수 있습니다.
        자세한 내용은 <Link to="/disclosure">제휴 마케팅 고지</Link>를 확인해 주세요.
      </p>
      <p>잘못된 정보를 발견하시면 <Link to="/contact">문의하기</Link>를 통해 알려 주세요.</p>
    </LegalPage>
  )
}
