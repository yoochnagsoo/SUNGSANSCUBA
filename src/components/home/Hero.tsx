import Image from "next/image";
import Link from "next/link";
import { BookOpen, Camera, Waves } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <div className="hero" id="top">
      <Image
        src="/images/hero/hero-04.jpg"
        alt={siteConfig.fullName}
        fill
        preload
        sizes="100vw"
      />

      <div className="above">
        <div className="wrap">
          <h1 translate="no">
            SEONG SAN <span>SCUBA</span>
          </h1>
        </div>
      </div>

      <div className="below">
        <div className="wrap">
          <p className="tag">Dive Beyond Limits</p>
          <p className="ld">
            제주 성산의 아름다운 바다에서 체험다이빙, PADI 교육, 펀다이빙을
            경험하세요. 처음 다이빙하는 분들도 안전하게 즐길 수 있도록 강사 배정
            기준에 맞춰 운영합니다.
          </p>

          <div className="btns">
            <Link href="/reservation" className="sq">
              Book Your Dive
            </Link>
            <a href="#courses" className="ol">
              View Programs
            </a>
          </div>
        </div>

        <div className="wrap">
          <div className="q">
            <Link href="/discover-scuba">
              <Waves className="ic" size={30} aria-hidden="true" />
              <span>
                <b>체험 다이빙</b>
                성산 바다에서 즐기는 안전한 체험
              </span>
            </Link>
            <a href="#courses">
              <BookOpen className="ic" size={30} aria-hidden="true" />
              <span>
                <b>PADI Courses</b>
                오픈워터부터 체계적인 교육
              </span>
            </a>
            <a href="#gallery">
              <Camera className="ic" size={30} aria-hidden="true" />
              <span>
                <b>Gallery</b>
                성산 바다의 순간을 확인하세요
              </span>
            </a>
          </div>

          <div className="j">
            <span>
              <a href="#reviews">Reviews</a>
              <a href="#faq">FAQ</a>
              <a href="#location">Location</a>
            </span>
            <span>
              Jeju Island, Korea
              <br />
              Jeju Seongsan Ocean Experience
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
