import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Waves, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    desc: "국제 기준의 안전 절차와 장비 점검으로 처음 다이빙도 안심할 수 있습니다.",
  },
  {
    icon: Waves,
    title: "Jeju Ocean",
    desc: "성산의 맑은 바다와 아름다운 수중 포인트를 가장 가까이에서 경험합니다.",
  },
  {
    icon: Users,
    title: "Small Group",
    desc: "소규모 그룹 운영으로 한 명 한 명에게 집중하는 프리미엄 케어를 제공합니다.",
  },
];

export default function AboutSection() {
  return (
    <section className="soft" id="about">
      <div className="wrap ab">
        <div className="pic">
          <div className="ph">
            <Image
              src="/images/about/about-01.jpg"
              alt="SEONG SAN SCUBA Dive Center"
              fill
              sizes="(max-width: 1080px) 100vw, 600px"
            />
          </div>
          <p className="yrs">
            <b>10+</b>
            Years Experience
            <br />
            제주 성산 다이빙 경험
          </p>
        </div>

        <div>
          <SectionHeading
            label="About SEONG SAN SCUBA"
            title={
              <>
                제주 성산의 바다를
                <br />
                가장 아름답게
                <br />
                경험하는 방법
              </>
            }
          >
            SEONG SAN SCUBA Dive Center는 제주 성산의 아름다운 바다에서
            체험다이빙, PADI 교육, 펀다이빙을 제공하는 프리미엄 다이빙
            센터입니다. 처음 바다를 만나는 순간부터 자격증 교육까지, 안전하고
            특별한 경험을 만들어 드립니다.
          </SectionHeading>

          <ul className="vals">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.title}>
                  <Icon className="ic" size={26} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </li>
              );
            })}
          </ul>

          <Link href="/about" className="b3">
            센터 소개 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
