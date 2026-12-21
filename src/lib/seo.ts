import { boat, openWater, smallGroup, standard } from "./programs";

export const seoDefaults = {
  "/": {
    name: "홈",
    title: "성산스쿠버 | 제주 성산일출봉 체험다이빙·펀다이빙·PADI 교육",
    description: "제주 성산일출봉 인근 성산스쿠버에서 처음 바다를 경험해 보세요. 강사 한 명당 최대 {기본정원}명 또는 {소그룹정원}명으로 진행하는 체험다이빙과 자격증 교육, 보트 펀다이빙을 안내합니다.",
  },
  "/discover-scuba": {
    name: "체험다이빙",
    title: "제주 성산 체험다이빙 가격과 소요 시간 | 성산스쿠버",
    description: "수영이 익숙하지 않은 초보자도 강사와 얕은 곳에서 적응한 뒤 시작합니다. 1인 {체험최저가}부터, 접수와 장비 준비를 포함한 전체 일정은 {체험시간}입니다.",
  },
  "/padi": {
    name: "PADI 교육",
    title: "제주 성산 PADI 오픈워터 자격증 교육 | 성산스쿠버",
    description: "오픈워터 과정은 {교육기간} 일정이며 교육비는 {교육비}입니다. 희망 날짜와 인원을 알려주시면 교육 일정을 상담해 드립니다.",
  },
  "/reservation": {
    name: "예약",
    title: "성산스쿠버 예약 | 체험다이빙·보트 펀다이빙·자격증 교육",
    description: "제주 성산 다이빙 상품별 요금과 일정을 비교하고 예약을 신청하세요. 해상 상황과 강사 일정을 확인한 후 예약 확정 여부를 안내합니다.",
  },
};

export type SeoPath = keyof typeof seoDefaults;
export type SeoText = { title: string; description: string };

const prices = [standard.price, smallGroup.price].filter((v) => /\d/.test(v));
export const variables = {
  체험최저가: prices.sort((a, b) => Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, "")))[0] ?? "문의",
  기본요금: standard.price,
  소그룹요금: smallGroup.price,
  기본정원: String(standard.maxGuestsPerInstructor),
  소그룹정원: String(smallGroup.maxGuestsPerInstructor),
  체험시간: standard.duration,
  교육기간: openWater.duration,
  교육비: openWater.price,
  펀다이빙요금: boat.price,
};

export function renderSeo(text: string) {
  return Object.entries(variables).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, value),
    text,
  );
}

export function validSeo(value: unknown): value is SeoText {
  if (!value || typeof value !== "object") return false;
  const { title, description } = value as SeoText;
  return [title, description].every((s, i) =>
    typeof s === "string" && !!s.trim() && s.length <= (i ? 500 : 120)
    && !/[{}<>]/.test(renderSeo(s)),
  );
}
