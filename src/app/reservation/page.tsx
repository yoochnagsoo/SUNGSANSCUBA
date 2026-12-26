import Image from "next/image";
import Link from "next/link";
import { Do_Hyeon, Gothic_A1 } from "next/font/google";

import { HomeFooter } from "@/components/layout/Footer";
import { loadMetadata } from "@/lib/seoStore";

import ReservationForm from "./ReservationForm";

import "@/components/home/home.css";
import "./reservation.css";

const doHyeon = Do_Hyeon({
  variable: "--font-do-hyeon",
  weight: "400",
  subsets: ["latin"],
});

const gothic = Gothic_A1({
  variable: "--font-gothic",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Dive Sites", href: "/#destinations" },
  { label: "PADI", href: "/#courses" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
];

export const revalidate = 3600;

export function generateMetadata() {
  return loadMetadata("/reservation");
}

export default function ReservationPage() {
  return (
    <div className={`hm rv ${doHyeon.variable} ${gothic.variable}`}>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        precedence="default"
      />
      <a className="skip" href="#main">
        본문으로 건너뛰기
      </a>

      <header className="rvtop">
        <div className="wrap">
          <Link href="/" className="logo" translate="no">
            SEONG SAN SCUBA
          </Link>
          <nav className="d" aria-label="주 메뉴">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href="tel:+82647826117"
            className="tel"
            aria-label="전화 문의 064-782-6117"
          >
            064-782-6117
          </a>
        </div>
      </header>

      <main id="main">
        <div className="band">
          <Image
            src="/images/hero/hero-04.jpg"
            alt="성산일출봉과 성산 앞바다"
            fill
            preload
            sizes="100vw"
          />
          <div className="wrap">
            <h1>예약하기</h1>
            <p>
              신청해 주시면 해상 상황과 일정을 확인한 뒤 확정 여부를
              안내드립니다.
            </p>
          </div>
        </div>

        <ReservationForm />
      </main>
      <HomeFooter />
    </div>
  );
}
