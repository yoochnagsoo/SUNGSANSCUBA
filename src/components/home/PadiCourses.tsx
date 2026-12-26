import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";

const courses = [
  {
    title: "Discover Scuba Diving",
    ko: "체험다이빙",
    image: "/images/courses/discover1.jpg",
    href: "/discover-scuba",
    desc: "처음 바다를 만나는 분들을 위한 가장 쉬운 입문 코스입니다.",
  },
  {
    title: "Open Water Diver",
    ko: "오픈워터",
    image: "/images/courses/openwater1.jpg",
    href: "/padi",
    desc: "전 세계에서 인정받는 PADI 기본 다이버 자격 과정입니다.",
  },
  {
    title: "Advanced Open Water",
    ko: "어드밴스드",
    image: "/images/courses/advanced1.jpg",
    href: "/padi",
    desc: "더 깊고 다양한 환경에서 다이빙 경험을 확장하는 과정입니다.",
  },
  {
    title: "Rescue Diver",
    ko: "레스큐 다이버",
    image: "/images/courses/rescue1.jpg",
    href: "/padi",
    desc: "안전과 구조 능력을 배우며 더 책임감 있는 다이버로 성장합니다.",
  },
];

export default function PadiCourses() {
  return (
    <section className="soft" id="courses">
      <div className="wrap">
        <SectionHeading
          title="다이빙을 배우는 가장 확실한 방법"
          label="PADI Courses"
        >
          체험다이빙부터 자격증 과정까지, SEONG SAN SCUBA에서 안전하고
          체계적으로 시작하세요.
        </SectionHeading>

        <div className="cs">
          {courses.map((course) => (
            <Link key={course.title} href={course.href}>
              <div className="ph">
                <Image
                  src={course.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 300px"
                />
              </div>
              <div className="tx">
                <h3>{course.ko}</h3>
                <span className="e">{course.title}</span>
                <p>{course.desc}</p>
                <u>자세히 보기</u>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
