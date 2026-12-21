import Link from "next/link";
import { standard, smallGroup, boat, openWater } from "@/lib/programs";

export default function ProgramGuide({ aboveCards = false }: { aboveCards?: boolean }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 text-slate-950 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
        제주 성산에서 어떤 다이빙을 할까요?
      </h2>
      <div className="mt-4 space-y-2 break-keep leading-7 text-slate-700 [&_a]:font-bold [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4">
        <p>
          처음이라면 <Link href="/discover-scuba">체험다이빙</Link>을 선택하세요.
          {!aboveCards && ` 전체 일정은 ${standard.duration}입니다. 강사 한 명당 최대 ${standard.maxGuestsPerInstructor}명은 1인 ${standard.price}, 최대 ${smallGroup.maxGuestsPerInstructor}명은 1인 ${smallGroup.price}입니다.`}
        </p>
        <p>
          자격증을 따고 싶다면 <Link href="/padi">PADI 오픈워터 교육</Link>을 확인하세요.
          {!aboveCards && ` ${openWater.duration} 과정으로 ${openWater.price}입니다.`}
        </p>
        <p>
          이미 자격증이 있다면 보트 펀다이빙을 신청하세요.
          {!aboveCards && ` ${boat.priceDescription}를 포함해 ${boat.price}입니다.`}
        </p>
        <p>
          해상 상황과 일정을 확인한 뒤 예약 확정 여부를 안내합니다. 문의{" "}
          <a href="tel:+82647826117">064-782-6117</a>
        </p>
      </div>
    </section>
  );
}
