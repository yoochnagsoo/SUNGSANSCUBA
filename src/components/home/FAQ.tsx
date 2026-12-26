import { openWater } from "@/lib/programs";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";

const faqs = [
  {
    q: "수영을 못해도 체험다이빙이 가능한가요?",
    a: "네, 가능합니다. 체험다이빙은 전문 강사가 함께 동행하며 얕은 수심에서 천천히 적응한 뒤 진행합니다.",
  },
  {
    q: "준비물은 무엇인가요?",
    a: "수영복, 수건, 개인 세면도구 정도만 준비하시면 됩니다. 기본 다이빙 장비는 센터에서 제공합니다.",
  },
  {
    q: "PADI 교육은 며칠 정도 걸리나요?",
    a: `Open Water 과정은 ${openWater.duration}입니다. 일정은 예약 상황과 바다 컨디션에 따라 조정됩니다.`,
  },
  {
    q: "날씨가 안 좋으면 어떻게 되나요?",
    a: "안전을 최우선으로 판단하며, 기상 악화 시 일정 변경 또는 환불 규정에 따라 안내드립니다.",
  },
];

export default function FAQ() {
  return (
    <section className="faq soft" id="faq">
      <div className="wrap">
        <SectionHeading title="자주 묻는 질문" label="FAQ">
          SEONG SAN SCUBA 이용 전 가장 많이 궁금해하시는 내용을 정리했습니다.
        </SectionHeading>

        <div className="q2">
          {faqs.map((item, index) => (
            <details key={item.q} name="faq" open={index === 0}>
              <summary>
                {item.q}
                <ChevronDown className="ic" size={20} aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
