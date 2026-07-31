export const STATUS_OPTIONS = [
  "New",
  "Confirmed",
  "In progress",
  "Done",
  "Cancelled",
] as const;

export type BookingStatus = (typeof STATUS_OPTIONS)[number];

export type DemoBooking = {
  id: string;
  dateLabel: string;
  time: string;
  customer: string;
  vehicle: string;
  service: string;
  status: BookingStatus;
  price: number;
};

export const TODAY_BOOKINGS: readonly DemoBooking[] = [
  {
    id: "today-01",
    dateLabel: "Today",
    time: "09:00",
    customer: "Oliver Bennett",
    vehicle: "BMW 5 Series",
    service: "Paint Correction",
    status: "Confirmed",
    price: 11200,
  },
  {
    id: "today-02",
    dateLabel: "Today",
    time: "11:30",
    customer: "Maya Chen",
    vehicle: "Range Rover Sport",
    service: "Interior Detail",
    status: "In progress",
    price: 5600,
  },
  {
    id: "today-03",
    dateLabel: "Today",
    time: "14:00",
    customer: "Daniel Brooks",
    vehicle: "Porsche 911",
    service: "Ceramic Protection",
    status: "New",
    price: 16800,
  },
  {
    id: "today-04",
    dateLabel: "Today",
    time: "16:30",
    customer: "Sofia Kovalenko",
    vehicle: "Mercedes-Benz E-Class",
    service: "Exterior Detail",
    status: "Confirmed",
    price: 4300,
  },
  {
    id: "today-05",
    dateLabel: "Today",
    time: "18:00",
    customer: "Noah Williams",
    vehicle: "Volkswagen Golf R",
    service: "Exterior Detail",
    status: "Cancelled",
    price: 3600,
  },
] as const;

export const UPCOMING_BOOKINGS: readonly DemoBooking[] = [
  {
    id: "upcoming-01",
    dateLabel: "Sat · 01 Aug",
    time: "10:00",
    customer: "Amelia Hart",
    vehicle: "BMW X5",
    service: "Interior Detail",
    status: "Confirmed",
    price: 7400,
  },
  {
    id: "upcoming-02",
    dateLabel: "Sat · 01 Aug",
    time: "13:30",
    customer: "Leo Martin",
    vehicle: "Porsche Taycan",
    service: "Ceramic Protection",
    status: "New",
    price: 15200,
  },
  {
    id: "upcoming-03",
    dateLabel: "Mon · 03 Aug",
    time: "09:30",
    customer: "Eva Petrenko",
    vehicle: "Volkswagen Arteon",
    service: "Exterior Detail",
    status: "Confirmed",
    price: 4800,
  },
  {
    id: "upcoming-04",
    dateLabel: "Mon · 03 Aug",
    time: "14:00",
    customer: "James Foster",
    vehicle: "Mercedes-AMG GT",
    service: "Paint Correction",
    status: "New",
    price: 12600,
  },
  {
    id: "upcoming-05",
    dateLabel: "Tue · 04 Aug",
    time: "11:00",
    customer: "Nadia Rossi",
    vehicle: "Range Rover Evoque",
    service: "Interior Detail",
    status: "Confirmed",
    price: 5900,
  },
  {
    id: "upcoming-06",
    dateLabel: "Wed · 05 Aug",
    time: "15:30",
    customer: "Theo Jensen",
    vehicle: "BMW M4",
    service: "Paint Correction",
    status: "New",
    price: 9200,
  },
] as const;

export function calculateDashboardMetrics(
  today: readonly DemoBooking[],
  upcoming: readonly DemoBooking[],
) {
  const activeBookings = [...today, ...upcoming].filter(
    (booking) => booking.status !== "Cancelled",
  );
  const revenue = activeBookings.reduce(
    (total, booking) => total + booking.price,
    0,
  );

  return {
    todayCount: today.length,
    upcomingCount: upcoming.length,
    revenue,
    averageTicket: activeBookings.length
      ? Math.round(revenue / activeBookings.length)
      : 0,
  };
}

export function updateBookingStatus(
  bookings: readonly DemoBooking[],
  bookingId: string,
  status: BookingStatus,
) {
  return bookings.map((booking) =>
    booking.id === bookingId ? { ...booking, status } : booking,
  );
}

export function formatCurrency(value: number) {
  return `₴${new Intl.NumberFormat("en-US").format(value)}`;
}
