import Link from 'next/link';
import { useRouter } from 'next/router';
import { ReactNode } from 'react';
import AdContact from './AdContact';

/* ★ 2026-12-13 — 대전원나이트 예약담당 홍길동이 낸 번호를 싣는 쪽이 되었다.
   그래서 옛 '업소와 관계 없음' 문구 대신 연락처 출처 고지와 만 19세 안내를 싣는다. */
const 관계고지 =
  "이 페이지의 예약 연락처는 대전원나이트 예약담당 홍길동이 직접 낸 번호로, 업소 제공 정보를 그대로 실었습니다(확인일 2026-12-13). 현장 상황과 다를 수 있으니 방문 전에 확인이 필요합니다.";

// 대전원나이트 전용 레이아웃.
// 불광동호박나이트는 별개 가게이므로 여기 nav에 넣지 않습니다 (HobakLayout 사용).
const navItems = [
  { href: '/event-9/', label: '이벤트' },
  { href: '/area/first-visit-7/', label: '첫방문' },
  { href: '/access-7/', label: '오시는길' },
  { href: '/faq-3/', label: 'FAQ' },
  { href: '/review/', label: '후기' },
  { href: '/contact-7/', label: '연락처' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isActive = (href: string) =>
    router.pathname === href || (href !== '/' && router.pathname.startsWith(href));

  return (
    <>
      <nav aria-label="주요 메뉴">
        <div className="ni">
          {/* 홈 링크 제거(H3) — 로고 글자는 남기고 <a> 만 뺍니다. */}
          <span className="logo">🌟 대전원나이트</span>
          <div className="nl">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActive(item.href) ? 'active' : ''}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <main>
        {children}
        <section className="container" aria-label="예약 연락처">
          <div className="bic">
            <h3>📞 예약담당 홍길동</h3>
            <p>
              대전원나이트 예약담당 홍길동 <a href="tel:01032421504">010-3242-1504</a>
            </p>
          </div>
        </section>
      </main>
      <footer>
        <p>
          <strong>대전원나이트</strong>
        </p>
        <p>평일 20:00~02:30 · 주말(금·토) 20:00~03:30 · 38세 이상 입장</p>
        <AdContact />
        <p className="legal-note">© 2026 대전원나이트</p>
              <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.7, color: "#9aa0a6" }}>{관계고지}</p>
        <p style={{ margin: "4px 0 0", fontSize: 13, lineHeight: 1.7, color: "#9aa0a6" }}>만 19세 이상만 출입할 수 있습니다.</p>
        {router.pathname !== '/' ? (
          <p className="cafe-link" style={{ margin: "14px 0 0", fontSize: 14, lineHeight: 1.7 }}><a href="https://nolcool.com/cafe/?utm_source=c&utm_medium=site_link&utm_campaign=cafe" rel="noopener">놀쿨 카페 안내 →</a></p>
        ) : null}
</footer>
      <div style={{ height: 76 }} aria-hidden="true" />
      <div className="callbar">
        <a href="tel:01032421504" aria-label="전화 걸기 010-3242-1504">010-3242-1504</a>
      </div>
    </>
  );
}
