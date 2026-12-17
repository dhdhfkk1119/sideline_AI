import { Mail } from 'lucide-react'
import LegalPage from '../components/common/LegalPage'
import { CONTACT_EMAIL } from '../data/site'

const topics = [
  { title: '이메일 문의', body: '사이트 이용 중 궁금한 점을 보내 주세요.', subject: '[문의] ' },
  { title: '제휴 문의', body: '광고, 협업 등 제휴 제안을 보내 주세요.', subject: '[제휴] ' },
  { title: '콘텐츠 오류 제보', body: '잘못된 정보나 변경된 사양을 알려 주세요. 해당 페이지 주소를 함께 적어 주시면 빠르게 확인할 수 있습니다.', subject: '[오류 제보] ' },
]

export default function ContactPage() {
  return (
    <LegalPage title="문의하기" path="/contact" desc="오늘의 테크픽 문의, 제휴, 콘텐츠 오류 제보">
      {!CONTACT_EMAIL && (
        <p className="rounded-lg bg-amber-100 px-4 py-3 text-sm text-amber-900">문의 이메일을 준비 중입니다. 곧 안내해 드리겠습니다.</p>
      )}
      <div className="mt-4 grid gap-4">
        {topics.map((t) => (
          <section key={t.title} className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="!mt-0">{t.title}</h2>
            <p className="text-sm text-muted">{t.body}</p>
            {CONTACT_EMAIL && (
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.subject)}`} className="mt-2 inline-flex items-center gap-2 text-sm">
                <Mail size={16} /> {CONTACT_EMAIL}
              </a>
            )}
          </section>
        ))}
      </div>
    </LegalPage>
  )
}
