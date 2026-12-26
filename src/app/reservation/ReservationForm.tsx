"use client";

import Link from "next/link";
import {
  FormEvent,
  KeyboardEvent,
  Suspense,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useSearchParams } from "next/navigation";
import { Minus, Plus } from "lucide-react";

import {
  PROGRAM_OPTIONS,
  advanced,
  boat,
  getProgramOption,
  openWater,
  smallGroup,
  standard,
} from "@/lib/programs";

import ReservationCalendar, {
  formatReservationDate,
} from "./ReservationCalendar";

type Program = (typeof PROGRAM_OPTIONS)[number];
type FieldName = "date" | "name" | "phone" | "email";
type Receipt = {
  title: string;
  message: string;
  rows: [label: string, value: string][];
};

const PROGRAM_GROUPS = [
  {
    title: "처음이라면 체험 다이빙",
    link: { href: "/discover-scuba", label: "체험다이빙 안내" },
    items: [
      {
        program: standard,
        note: `강사 1명에 체험객 최대 ${standard.maxGuestsPerInstructor}명, ${standard.duration.replace(" ", "\u00a0")}`,
      },
      {
        program: smallGroup,
        note: `아이 동반, 커플에게 추천. 강사 1명에 최대 ${smallGroup.maxGuestsPerInstructor}명, ${smallGroup.duration.replace(" ", "\u00a0")}`,
      },
    ],
  },
  {
    title: "자격증이 있다면 보트 펀다이빙",
    items: [
      {
        program: boat,
        note: `${boat.priceDescription} 포함. ${boat.duration}`,
      },
    ],
  },
  {
    title: "자격증을 따고 싶다면 PADI 교육",
    link: { href: "/padi", label: "PADI 교육 안내" },
    items: [
      {
        program: openWater,
        note: `스쿠버다이빙 입문 자격증 과정, ${openWater.priceDescription}`,
      },
      {
        program: advanced,
        note: "오픈워터 이상 보유자를 위한 심화 과정",
      },
    ],
  },
];

const STEPS = [
  "예약 신청",
  "일정과 해상 상황 확인",
  "체험시간 확정 안내",
  "방문 및 안전 브리핑",
];

const subscribeNothing = () => () => {};

function getKoreanToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(
    new Date(),
  );
}

function getAmount(program: Program, people: number) {
  if (!program.perPerson) {
    return {
      total: program.price,
      detail:
        program.price === "문의" ? program.priceDescription : program.duration,
    };
  }

  const unitPrice = Number(program.price.replace(/\D/g, ""));

  return {
    total: `${(unitPrice * people).toLocaleString("ko-KR")}원`,
    detail: `${program.price} × ${people}명`,
  };
}

function getPhoneDigits(value: string) {
  return value.replace(/\D/g, "");
}

function formatKoreanMobilePhone(value: string) {
  const digits = getPhoneDigits(value).slice(0, 11);

  if (digits.length <= 3) {
    return digits;
  }

  if (digits.length <= 7) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  }

  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function isValidKoreanMobilePhone(value: string) {
  return /^01[016789]\d{7,8}$/.test(getPhoneDigits(value));
}

function ReservationParams({
  setProgram,
  setReservationDate,
  setPeople,
}: {
  setProgram: (value: string) => void;
  setReservationDate: (value: string) => void;
  setPeople: (value: number) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const programParam = searchParams.get("program");
    const dateParam = searchParams.get("reservationDate");
    const people = Number(searchParams.get("people"));

    if (programParam) {
      setProgram(getProgramOption(programParam).value);
    }

    if (
      dateParam &&
      /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(dateParam) &&
      dateParam >= getKoreanToday()
    ) {
      setReservationDate(dateParam);
    }

    if (Number.isInteger(people) && people >= 1) {
      setPeople(people);
    }
  }, [searchParams, setProgram, setReservationDate, setPeople]);

  return null;
}

export default function ReservationForm() {
  const boxRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  // 날짜는 한국 시간 기준이며, 서버가 만들어 둔 화면에는 넣지 않습니다.
  const today = useSyncExternalStore(
    subscribeNothing,
    getKoreanToday,
    () => "",
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState(PROGRAM_OPTIONS[0].value);
  const [reservationDate, setReservationDate] = useState("");
  const [people, setPeople] = useState(1);
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitError, setSubmitError] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const selectedProgram = getProgramOption(program);
  const amount = getAmount(selectedProgram, people);

  useEffect(() => {
    if (receipt) {
      window.scrollTo({ top: 0 });
      doneRef.current?.focus({ preventScroll: true });
    }
  }, [receipt]);

  function clearError(field: FieldName) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function clearForm() {
    setName("");
    setPhone("");
    setEmail("");
    setProgram(PROGRAM_OPTIONS[0].value);
    setReservationDate("");
    setPeople(1);
    setMessage("");
    setCompany("");
  }

  function handleNameKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      phoneInputRef.current?.focus();
    }
  }

  function validate() {
    const next: Partial<Record<FieldName, string>> = {};

    if (!reservationDate || reservationDate < getKoreanToday()) {
      next.date = "달력에서 희망일을 골라 주세요.";
    }

    if (!name.trim()) {
      next.name = "이름을 입력해 주세요.";
    }

    if (!isValidKoreanMobilePhone(phone)) {
      next.phone = "휴대폰 번호를 010-1234-5678 형식으로 입력해 주세요.";
    }

    if (emailInputRef.current?.validity.typeMismatch) {
      next.email = "이메일 주소를 example@email.com 형식으로 입력해 주세요.";
    }

    setErrors(next);

    const target = next.date
      ? boxRef.current?.querySelector<HTMLElement>(".cg button:enabled")
      : next.name
        ? nameInputRef.current
        : next.phone
          ? phoneInputRef.current
          : next.email
            ? emailInputRef.current
            : null;

    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "center" });

    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) {
      return;
    }

    setSubmitError("");

    const isBot = Boolean(company.trim());

    if (!isBot && !validate()) {
      return;
    }

    const trimmedName = name.trim();
    const formattedPhone = formatKoreanMobilePhone(phone);

    try {
      setSubmitting(true);

      let duplicated = false;

      if (!isBot) {
        const res = await fetch("/api/reservations", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            phone: formattedPhone,
            email: email.trim(),
            program,
            reservationDate,
            people,
            message: message.trim(),
            company,
          }),
        });

        const data = await res.json();

        if (!res.ok || !data.ok) {
          throw new Error(data.message || "예약 접수 중 오류가 발생했습니다.");
        }

        duplicated = Boolean(data.duplicated);
      }

      setReceipt({
        title: duplicated
          ? "이미 접수된 예약입니다"
          : "예약 신청이 접수되었습니다",
        message: duplicated
          ? "같은 내용의 예약이 이미 접수되어 있습니다. 기존 접수 내역을 확인한 뒤 안내드리겠습니다."
          : "해상 상황과 일정을 확인한 뒤 예약 확정 여부를 안내드립니다.",
        rows: [
          ["프로그램", selectedProgram.label],
          [
            "희망일",
            reservationDate ? formatReservationDate(reservationDate) : "",
          ],
          ["인원", `${people}명`],
          ["이름", trimmedName],
          ["연락처", formattedPhone],
        ],
      });
      clearForm();
    } catch (error) {
      setSubmitError(
        error instanceof SyntaxError || error instanceof TypeError
          ? "접수하지 못했습니다. 인터넷 연결을 확인한 뒤 다시 신청하시거나 064-782-6117로 전화해 주세요."
          : error instanceof Error
            ? error.message
            : "예약 접수 중 오류가 발생했습니다.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div className="wrap done">
        <h2 ref={doneRef} tabIndex={-1}>
          {receipt.title}
        </h2>
        <p>{receipt.message}</p>
        <dl>
          {receipt.rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <button type="button" className="again" onClick={() => setReceipt(null)}>
          다른 예약 신청하기
        </button>
      </div>
    );
  }

  const submitLabel = submitting ? "접수하는 중..." : "예약 신청하기";
  const submitErrorBox = submitError ? (
    <p className="fail" role="alert">
      {submitError}
    </p>
  ) : null;

  return (
    <div ref={boxRef}>
      <Suspense fallback={null}>
        <ReservationParams
          setProgram={setProgram}
          setReservationDate={setReservationDate}
          setPeople={setPeople}
        />
      </Suspense>

      <div className="wrap cols">
        <form id="reservation-form" onSubmit={handleSubmit} noValidate>
          <div className="trap" aria-hidden="true">
            <label htmlFor="company">회사명</label>
            <input
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="organization"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />
          </div>

          <div className="part">
            <h2>어떤 다이빙을 할까요?</h2>
            {PROGRAM_GROUPS.map((group) => (
              <div key={group.title} className="grp">
                <div className="gh">
                  <h3>{group.title}</h3>
                  {group.link ? (
                    <Link href={group.link.href}>{group.link.label}</Link>
                  ) : null}
                </div>
                <div className="opts">
                  {group.items.map(({ program: item, note }) => (
                    <label key={item.value} className="opt">
                      <input
                        type="radio"
                        name="program"
                        value={item.value}
                        checked={program === item.value}
                        onChange={() => setProgram(item.value)}
                      />
                      <span>
                        <b>{item.label}</b>
                        <span className="d">{note}</span>
                      </span>
                      <span className="p">
                        {item.price}
                        <small>
                          {item.perPerson ? "1인 기준" : item.duration}
                        </small>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="part">
            <h2>언제, 몇 명이 오시나요?</h2>
            <div className="when">
              <div role="group" aria-labelledby="date-label">
                <h3 id="date-label" className="lab">
                  희망일
                </h3>
                {today ? (
                  <ReservationCalendar
                    today={today}
                    value={reservationDate}
                    onChange={(value) => {
                      setReservationDate(value);
                      clearError("date");
                    }}
                  />
                ) : (
                  <div className="cal wait" />
                )}
                <FieldError id="date-error" text={errors.date} />
              </div>

              <div role="group" aria-labelledby="people-label">
                <h3 id="people-label" className="lab">
                  인원
                </h3>
                <div className="ppl">
                  <button
                    type="button"
                    aria-label="인원 줄이기"
                    disabled={people <= 1}
                    onClick={() => setPeople((prev) => Math.max(1, prev - 1))}
                  >
                    <Minus size={22} aria-hidden="true" />
                  </button>
                  <output aria-live="polite">{people}명</output>
                  <button
                    type="button"
                    aria-label="인원 늘리기"
                    onClick={() => setPeople((prev) => prev + 1)}
                  >
                    <Plus size={22} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="part">
            <h2>연락받으실 분</h2>
            <div className="fields">
              <div>
                <label className="lab" htmlFor="reservation-name">
                  이름
                </label>
                <input
                  ref={nameInputRef}
                  id="reservation-name"
                  name="name"
                  className="in"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  value={name}
                  onKeyDown={handleNameKeyDown}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError("name");
                  }}
                  placeholder="홍길동"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby="name-error"
                />
                <FieldError id="name-error" text={errors.name} />
              </div>

              <div>
                <label className="lab" htmlFor="reservation-phone">
                  휴대폰 번호
                </label>
                <input
                  ref={phoneInputRef}
                  id="reservation-phone"
                  name="phone"
                  type="tel"
                  className="in"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(event) => {
                    setPhone(formatKoreanMobilePhone(event.target.value));
                    clearError("phone");
                  }}
                  placeholder="010-1234-5678"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby="phone-error"
                />
                <FieldError id="phone-error" text={errors.phone} />
              </div>

              <div className="w">
                <label className="lab" htmlFor="reservation-email">
                  이메일<small>선택</small>
                </label>
                <input
                  ref={emailInputRef}
                  id="reservation-email"
                  name="email"
                  type="email"
                  className="in"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearError("email");
                  }}
                  placeholder="example@email.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="email-error email-hint"
                />
                <FieldError id="email-error" text={errors.email} />
                <p id="email-hint" className="hint">
                  입력하시면 예약 확정과 취소 안내를 이메일로도 보내드립니다.
                </p>
              </div>

              <div className="w">
                <label className="lab" htmlFor="reservation-message">
                  요청사항<small>선택</small>
                </label>
                <textarea
                  id="reservation-message"
                  name="message"
                  className="in"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="희망 시간, 다이빙 경험, 아이 동반 여부 등을 적어주세요."
                />
              </div>
            </div>
          </div>
        </form>

        <aside className="side">
          <div className="sum">
            <h2>신청 내용</h2>
            <dl>
              <div>
                <dt>프로그램</dt>
                <dd>{selectedProgram.label}</dd>
              </div>
              <div>
                <dt>희망일</dt>
                <dd>
                  {reservationDate
                    ? formatReservationDate(reservationDate)
                    : "아직 고르지 않음"}
                </dd>
              </div>
              <div>
                <dt>인원</dt>
                <dd>{people}명</dd>
              </div>
            </dl>
            <div className="amt">
              <span>{amount.detail}</span>
              <b>{amount.total}</b>
            </div>
            <div className="send">
              {submitErrorBox}
              <button
                type="submit"
                form="reservation-form"
                className="go"
                disabled={submitting}
              >
                {submitLabel}
              </button>
            </div>
            <p className="fine">신청만으로 예약이 확정되지는 않습니다.</p>
          </div>

          <div className="info">
            <h3>신청 후 진행 순서</h3>
            <ol>
              {STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="info">
            <h3>안전 안내</h3>
            <p>
              해상 상황과 날씨에 따라 체험 시간이 조정되거나 예약이 변경될 수
              있습니다. 음주 후 체험은 안전상 불가합니다.
            </p>
          </div>
        </aside>
      </div>

      <div className="mbar">
        {submitErrorBox}
        <div>
          <p>
            {selectedProgram.label}, {people}명<b>{amount.total}</b>
          </p>
          <button
            type="submit"
            form="reservation-form"
            className="go"
            disabled={submitting}
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  return (
    <p id={id} className="err" role="alert">
      {text}
    </p>
  );
}
