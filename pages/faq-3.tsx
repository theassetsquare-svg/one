import PageThumb from '@/components/PageThumb';
import SEO from '@/components/SEO';
import Schema from '@/components/Schema';
import Layout from '@/components/Layout';
import PolicyBanner from '@/components/PolicyBanner';
import RelatedLinks from '@/components/RelatedLinks';

const faqs = [
  { q: '입장 가능 연령은?', a: '38세 이상부터 입장 가능. 신분증 필수.' },
  {
    q: '10시 이전 입장 여성 손님 혜택은?',
    a: '10시 이전 입장 여성 손님께는 2가지 모두 제공합니다. 한 가지가 아니라 둘 다 받습니다. ① 차비 3만원 지급. ② 맥주 기본 서비스.',
  },
  { q: '영업 시간은?', a: '평일(일~목) 20:00 ~ 02:30, 주말(금·토) 20:00 ~ 03:30.' },
  { q: '예약은?', a: '예약담당 홍길동 번호로 예약 권장.' },
  { q: '위치는?', a: '대전광역시. 자세한 위치는 예약담당 홍길동에게 문의.' },
  { q: '드레스코드?', a: '깔끔한 캐주얼 권장. 슬리퍼·반바지 제한.' },
  { q: '주차?', a: '주변 공영주차장 이용.' },
  { q: '카드 결제?', a: '가능합니다.' },
  { q: 'VIP 룸?', a: '예약 가능. 예약담당 홍길동 번호로 문의.' },
  { q: '단체 모임?', a: '5인 이상 예약 권장.' },
  { q: '청주에서 가는 법?', a: '자차 약 30분.' },
  { q: '신분증 필수?', a: '예 38세 이상 확인용 필수.' },
];

export default function FAQ() {
  return (
    <>
      <SEO
        title="대전원나이트 FAQ — 입장 연령·여성 혜택·영업 시간 12가지"
        description="가게에 처음 오시는 분들이 가장 많이 묻는 질문 12가지를 한 페이지에 정리했습니다. 입장 연령, 22시 전 여성 차비·맥주 혜택, 평일·주말 운영 시간, 환영."
        path="/faq-3"
        ogImage="https://c.nolcool.com/og/t-c-faq-3-hgd-8ee07784.png"
        ogImageAlt="대전원나이트 · 홍길동 · 010-3242-1504"
        ogTitle="대전원나이트 FAQ 12가지"
        ogDesc="입장·여성 혜택·예약·드레스코드 한눈에."
      />
      <Schema image="https://c.nolcool.com/og/t-c-faq-3-hgd-8ee07784.png" path="/faq-3" crumb="FAQ" pageType="FAQPage" pageName="자주 묻는 질문 12가지" />
      <Layout>
        <div className="hero">
          <h1>대전원나이트 자주 묻는 질문</h1>
          <p>12가지 답변 한 번에</p>
        </div>
        <div className="container">
          {/* og:image 와 동일한 파일 — 네이버 썸네일 후보로 본문에 실제 노출합니다. */}
          <PageThumb src="/og/t-c-faq-3-hgd-8ee07784.png" alt="대전원나이트 · 홍길동 · 010-3242-1504" />

          <PolicyBanner page="faq" />
          <section aria-labelledby="faq-h">
            <h2 id="faq-h">📋 FAQ</h2>
            {faqs.map((f, i) => (
              <details className="faq" key={i} {...(i === 0 ? { open: true } : {})}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>
          <RelatedLinks current="/faq-3" />
        </div>
      </Layout>
    </>
  );
}
