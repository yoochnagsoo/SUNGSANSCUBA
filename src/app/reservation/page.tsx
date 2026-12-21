import ReservationForm from "./ReservationForm";
import ProgramGuide from "@/components/ProgramGuide";
import { loadMetadata } from "@/lib/seoStore";

export const revalidate = 3600;

export function generateMetadata() {
  return loadMetadata("/reservation");
}

export default function ReservationPage() {
  return (
    <ReservationForm>
      <ProgramGuide aboveCards />
    </ReservationForm>
  );
}
