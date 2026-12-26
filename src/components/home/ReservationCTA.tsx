import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function ReservationCTA() {
  return (
    <section className="cta dk" id="reservation">
      <Image
        src="/images/cta/cta-01.jpg"
        alt=""
        fill
        sizes="100vw"
      />

      <div className="wrap">
        <SectionHeading
          label="Book Your Dive"
          title={
            <>
              제주 성산에서
              <br />
              첫 다이빙을 시작하세요
            </>
          }
        >
          체험다이빙, PADI 교육, 펀다이빙 예약을 도와드립니다. 일정과 인원을
          알려주시면 가장 적합한 프로그램을 안내해드립니다.
        </SectionHeading>

        <div className="btns">
          <Link href="/reservation" className="b1">
            예약하기
          </Link>
          <a href="tel:064-782-6117" className="b2">
            <Phone size={20} aria-hidden="true" />
            전화문의
          </a>
          <a
            href="http://pf.kakao.com/_xcYwCM/chat"
            target="_blank"
            rel="noopener noreferrer"
            className="b2"
          >
            <MessageCircle size={20} aria-hidden="true" />
            카카오톡
          </a>
        </div>
      </div>
    </section>
  );
}
