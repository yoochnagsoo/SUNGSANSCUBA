"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** "2026-12-30" → "2026년 12월 30일 (수)" */
export function formatReservationDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(year, month - 1, day).getDay()];

  return `${year}년 ${month}월 ${day}일 (${weekday})`;
}

export default function ReservationCalendar({
  today,
  value,
  onChange,
}: {
  today: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [movedMonth, setMovedMonth] = useState("");
  const month = movedMonth || (value || today).slice(0, 7);
  const [year, monthNumber] = month.split("-").map(Number);
  const firstWeekday = new Date(year, monthNumber - 1, 1).getDay();
  const dayCount = new Date(year, monthNumber, 0).getDate();

  function moveMonth(step: number) {
    const next = new Date(year, monthNumber - 1 + step, 1);

    setMovedMonth(`${next.getFullYear()}-${pad(next.getMonth() + 1)}`);
  }

  return (
    <div className="cal">
      <div className="calh">
        <button
          type="button"
          aria-label="이전 달"
          disabled={month <= today.slice(0, 7)}
          onClick={() => moveMonth(-1)}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <span aria-live="polite">
          {year}년 {monthNumber}월
        </span>
        <button type="button" aria-label="다음 달" onClick={() => moveMonth(1)}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="cg">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} aria-hidden="true">
            {weekday}
          </span>
        ))}
        {Array.from({ length: dayCount }, (_, index) => {
          const day = index + 1;
          const date = `${month}-${pad(day)}`;
          const weekday = WEEKDAYS[(firstWeekday + index) % 7];

          return (
            <button
              key={date}
              type="button"
              data-date={date}
              disabled={date < today}
              className={date === today ? "now" : undefined}
              style={day === 1 ? { gridColumnStart: firstWeekday + 1 } : undefined}
              aria-label={`${monthNumber}월 ${day}일 ${weekday}요일`}
              aria-pressed={date === value}
              onClick={() => onChange(date)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
