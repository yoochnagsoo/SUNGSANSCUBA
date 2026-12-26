import type { ReactNode } from "react";

export default function SectionHeading({
  title,
  label,
  children,
}: {
  title: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <>
      <h2>{title}</h2>
      <p className="en">{label}</p>
      <p className="lead">{children}</p>
    </>
  );
}
