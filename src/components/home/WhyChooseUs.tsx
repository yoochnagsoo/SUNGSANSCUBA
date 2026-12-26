import { Award, ShieldCheck, Users, Waves } from "lucide-react";
import SectionHeading from "./SectionHeading";

const items = [
  {
    icon: Award,
    title: "PADI Standard",
    desc: "국제 기준에 맞춘 체계적인 교육",
  },
  {
    icon: ShieldCheck,
    title: "Safety System",
    desc: "장비 점검과 안전 브리핑 우선",
  },
  {
    icon: Users,
    title: "Small Group",
    desc: "소규모 인원으로 집중 케어",
  },
  {
    icon: Waves,
    title: "Seongsan Ocean",
    desc: "제주 성산 바다 전문 다이빙",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why dk" id="why">
      <div className="wrap">
        <SectionHeading
          title="처음이라도 안심할 수 있는 이유"
          label="Why Choose Us"
        >
          SEONG SAN SCUBA는 안전, 교육, 경험, 지역 전문성을 기준으로 다이빙을
          준비합니다.
        </SectionHeading>

        <ul>
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.title}>
                <Icon className="ic" size={34} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
