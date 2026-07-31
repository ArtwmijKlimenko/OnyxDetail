import type { Metadata } from "next";
import { BookingFlow } from "./booking-flow";

export const metadata: Metadata = {
  title: "Book a detail · ONYX DETAIL",
  description: "A fictional visual booking experience for ONYX DETAIL.",
};

export default function BookingPage() {
  return <BookingFlow />;
}
