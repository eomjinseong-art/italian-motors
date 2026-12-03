import { CoupangBanner } from "@/components/CoupangBanner";
import Link from "next/link";
import { PartsCta } from "@/components/PartsCta";
import {
  BOND_ARCHIVE_URL,
  BRITISH_MOTORS_URL,
  FF_ARCHIVE_URL,
  JOHNWICK_ARCHIVE_URL,
  LONGRENT_GUIDE_URL,
  MI_ARCHIVE_URL,
  NADOO_GARAGE_URL,
  partsHref,
  SITE_NAME,
  TRAFFIC_CAR_URL,
  TRAFFIC_COIN_URL,
  TRAFFIC_REALESTATE_URL,
  USA_MOTORS_URL,
} from "@/lib/site";

const ARCHIVE_LINKS = [
  { href: LONGRENT_GUIDE_URL, label: "장기렌트 비교노트" },
  { href: BRITISH_MOTORS_URL, label: "영국차 아카이브" },
  { href: USA_MOTORS_URL, label: "미국차 아카이브" },
  { href: NADOO_GARAGE_URL, label: "나두카&모터사이클" },
  { href: BOND_ARCHIVE_URL, label: "007 아카이브" },
  { href: FF_ARCHIVE_URL, label: "분노의 질주 아카이브" },
  { href: MI_ARCHIVE_URL, label: "미션 임파서블 아카이브" },
  { href: JOHNWICK_ARCHIVE_URL, label: "존 윅 아카이브" },
];

const TRAFFIC_CHIPS = [
  { href: TRAFFIC_REALESTATE_URL, label: "부동산" },
  { href: TRAFFIC_COIN_URL, label: "코인" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line">
      <CoupangBanner />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-serif text-lg">{SITE_NAME}</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            클래식부터 현재까지 이탈리아 자동차 네임플레이트를 정리한 한국어 카탈로그 아카이브입니다.
            비공식 팬사이트이며, 어떤 제조사와도 제휴·후원·승인 관계가 없습니다. 상표와 로고는 각 권리자의 소유입니다.
          </p>
          <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="바닥">
            <Link href="/brands" className="hover:text-accent">
              브랜드
            </Link>
            <Link href="/cars" className="hover:text-accent">
              모델
            </Link>
            <Link href="/movie-cars" className="hover:text-accent">
              영화 속 이탈리아차
            </Link>
            <Link href="/credits" className="hover:text-accent">
              사진 크레딧
            </Link>
            <a href={partsHref("footer")} className="hover:text-accent" target="_blank" rel="noopener noreferrer">
              자동차용품
            </a>
          </nav>
          <nav className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted" aria-label="자매 아카이브">
            {ARCHIVE_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-accent" target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            ))}
          </nav>
          <aside className="mt-4 max-w-xl rounded-2xl border border-line bg-card px-4 py-3" aria-label="유튜브 신호등">
            <a
              href={TRAFFIC_CAR_URL}
              className="text-sm font-medium hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              🚦 자동차 유튜브 신호등
            </a>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요
            </p>
            <nav className="mt-2 flex flex-wrap gap-1.5" aria-label="다른 주제 신호등">
              {TRAFFIC_CHIPS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted hover:border-accent hover:text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>
        </div>
        <PartsCta campaign="footer" />
      </div>
    </footer>
  );
}
