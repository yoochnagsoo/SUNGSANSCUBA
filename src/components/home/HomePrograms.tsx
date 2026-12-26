import Link from "next/link";
import { boat, openWater, smallGroup, standard } from "@/lib/programs";

const programs = [
  {
    href: "/discover-scuba",
    before: "처음이라면 ",
    name: "체험다이빙",
    after: "을 선택하세요.",
    body: `전체 일정은 ${standard.duration}입니다. 강사 한 명당 최대 ${standard.maxGuestsPerInstructor}명은 1인 ${standard.price}, 최대 ${smallGroup.maxGuestsPerInstructor}명은 1인 ${smallGroup.price}입니다.`,
    price: standard.price,
  },
  {
    href: "/padi",
    before: "자격증을 따고 싶다면 ",
    name: "PADI 오픈워터 교육",
    after: "을 확인하세요.",
    body: `${openWater.duration} 과정으로 ${openWater.price}입니다.`,
    price: openWater.price,
  },
  {
    href: "/reservation",
    before: "이미 자격증이 있다면 ",
    name: "보트 펀다이빙",
    after: "을 신청하세요.",
    body: `${boat.priceDescription}를 포함해 ${boat.price}입니다.`,
    price: boat.price,
  },
];

export default function HomePrograms() {
  return (
    <section>
      <div className="wrap">
        <h2>제주 성산에서 어떤 다이빙을 할까요?</h2>
        <div className="g3">
          {programs.map((program) => (
            <Link key={program.href} href={program.href} className="pg">
              <span className="n">
                {program.before}
                <b>{program.name}</b>
                {program.after}
              </span>
              <p>{program.body}</p>
              <span className="p">{program.price}</span>
            </Link>
          ))}
        </div>
        <p className="note">
          해상 상황과 일정을 확인한 뒤 예약 확정 여부를 안내합니다. 문의{" "}
          <a href="tel:+82647826117">064-782-6117</a>
        </p>
      </div>
    </section>
  );
}
