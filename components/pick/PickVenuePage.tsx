import PickSEO from '@/components/pick/PickSEO';
import PickSchema from '@/components/pick/PickSchema';
import PickLayout from '@/components/pick/PickLayout';
import {
  AnswerBox,
  Crumb,
  FactTable,
  Faq,
  OneLine,
  RelatedPicks,
  Section,
  Verdict,
} from '@/components/pick/PickParts';
import { HOURS_LEDGER, VENUES, bySlug, pickPath } from '@/lib/pick';
import { 카드찾기 } from '@/lib/thumb';
import GuideExtra from '@/components/GuideExtra';

/**
 * 40개 업소 "고르는 기준" 페이지.
 * 구조: ①도입 ②핵심 3줄 ③사실 표 ④기준 소제목 4~6개(질문형 H2 2개+, 체크리스트) ⑤제목의 답
 *       ⑥FAQ 3 ⑦한 줄 정리
 * 산출물은 postbuild(scripts/pick-dirify.js)에서 /pick/{slug}/index.html 로 옮깁니다.
 */
export default function PickVenuePage({ slug }: { slug: string }) {
  const venue = bySlug(slug);
  const footerLines = [venue.nameA, venue.region];
  if (HOURS_LEDGER[venue.slug]) footerLines.push(HOURS_LEDGER[venue.slug]);   /* 장부에서 확인된 영업시간만(2026-09-27 열셋14-2 c) */
  if (venue.ageFull) footerLines.push(`출입 ${venue.ageFull}`);

  const keywords = [
    venue.nameA,
    venue.nameB,
    venue.nameC,
    ...(venue.alt || []),
    `${venue.nameA} 위치`,
    `${venue.nameA} 주소`,
    `${venue.nameA} 기준`,
  ];

  const 표카드 = 카드찾기(pickPath(venue.slug));   /* [전체67-1 11-01] 카드 표가 먼저 · 없으면 옛 이름 */
  return (
    <>
      <PickSEO
        title={venue.title}
        description={venue.description}
        path={pickPath(venue.slug)}
        image={표카드 ? 표카드.file : `/og/pick-${venue.slug}${venue.ogV ?? ""}.png`}
        imageAlt={표카드 ? 표카드.alt : venue.ogAlt}
        keywords={keywords}
      />
      <PickSchema venue={venue} />
      <PickLayout contact={venue.contact} barName={venue.nameA} footerLines={footerLines}>
        <Crumb venue={venue} />
        <article>
          <header className="pk-hero">
            {/* ★ 설계도 4장 — 광고주 쪽에는 상단에 「광고」 라벨을 단다.
                담당자 세트(contact)가 실린 쪽이 곧 광고가 실린 쪽이다. */}
            {venue.contact && !venue.contact.rel ? (
              <p
                className="ad-label"
                style={{
                  display: 'inline-block', margin: '0 0 10px', padding: '3px 10px',
                  border: '1px solid #c9a227', borderRadius: 4,
                  fontSize: 12, color: '#c9a227', letterSpacing: '.04em',
                }}
              >
                광고
              </p>
            ) : null}
            <span className="pk-eyebrow">고르는 기준 · {venue.region}</span>
            <h1>{venue.title}</h1>
            <p>{venue.axis}</p>
          </header>

          <div className="pk-wrap">
            {/* ① 도입 — 답은 맨 끝에 있습니다 */}
            <p className="pk-lead">{venue.lead}</p>

            <AnswerBox venue={venue} />
            <FactTable venue={venue} />

            {venue.sections.map((s) => (
              <Section key={s.id} sec={s} />
            ))}

            <GuideExtra pathname={pickPath(venue.slug)} />

            <Verdict venue={venue} />
            <Faq venue={venue} />
            <OneLine venue={venue} />
          </div>
        </article>
        <RelatedPicks venue={venue} />
      </PickLayout>
    </>
  );
}
