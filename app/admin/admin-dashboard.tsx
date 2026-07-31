"use client";

import { useState } from "react";
import {
  calculateDashboardMetrics,
  formatCurrency,
  STATUS_OPTIONS,
  TODAY_BOOKINGS,
  UPCOMING_BOOKINGS,
  updateBookingStatus,
  type BookingStatus,
  type DemoBooking,
} from "./admin-data";
import styles from "./admin.module.css";

function Wordmark() {
  return (
    <span className={styles.wordmark} aria-label="ONYX DETAIL">
      <span>ONYX</span>
      <span className={styles.wordmarkDivider} aria-hidden="true" />
      <span>DETAIL</span>
    </span>
  );
}

type BookingLedgerProps = {
  bookings: readonly DemoBooking[];
  upcoming?: boolean;
  onStatusChange: (bookingId: string, status: BookingStatus) => void;
};

function BookingLedger({
  bookings,
  upcoming = false,
  onStatusChange,
}: BookingLedgerProps) {
  return (
    <div className={styles.ledger}>
      <div className={styles.ledgerHead} aria-hidden="true">
        <span>{upcoming ? "Date / time" : "Time"}</span>
        <span>Customer</span>
        <span>Vehicle</span>
        <span>Service</span>
        <span>Status</span>
      </div>
      <ol className={styles.bookingList}>
        {bookings.map((booking) => (
          <li className={styles.bookingRow} key={booking.id}>
            <div className={styles.bookingTime} data-label={upcoming ? "Date / time" : "Time"}>
              {upcoming && <span>{booking.dateLabel}</span>}
              <strong>{booking.time}</strong>
            </div>
            <div className={styles.bookingPrimary} data-label="Customer">
              <strong>{booking.customer}</strong>
              <span>{formatCurrency(booking.price)}</span>
            </div>
            <div className={styles.bookingCell} data-label="Vehicle">
              {booking.vehicle}
            </div>
            <div className={styles.bookingCell} data-label="Service">
              {booking.service}
            </div>
            <div className={styles.statusControl} data-label="Status" data-status={booking.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              <select
                value={booking.status}
                aria-label={`Change status for ${booking.customer}`}
                onChange={(event) =>
                  onStatusChange(booking.id, event.target.value as BookingStatus)
                }
              >
                {STATUS_OPTIONS.map((status) => (
                  <option value={status} key={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function AdminDashboard() {
  const [todayBookings, setTodayBookings] = useState<DemoBooking[]>(() => [
    ...TODAY_BOOKINGS,
  ]);
  const [upcomingBookings, setUpcomingBookings] = useState<DemoBooking[]>(() => [
    ...UPCOMING_BOOKINGS,
  ]);
  const metrics = calculateDashboardMetrics(todayBookings, upcomingBookings);

  const changeTodayStatus = (bookingId: string, status: BookingStatus) => {
    setTodayBookings((current) =>
      updateBookingStatus(current, bookingId, status),
    );
  };

  const changeUpcomingStatus = (bookingId: string, status: BookingStatus) => {
    setUpcomingBookings((current) =>
      updateBookingStatus(current, bookingId, status),
    );
  };

  const metricItems = [
    {
      number: "01",
      label: "Today’s bookings",
      value: String(metrics.todayCount).padStart(2, "0"),
      note: "Scheduled today",
    },
    {
      number: "02",
      label: "Upcoming bookings",
      value: String(metrics.upcomingCount).padStart(2, "0"),
      note: "Next five days",
    },
    {
      number: "03",
      label: "Demo revenue",
      value: formatCurrency(metrics.revenue),
      note: "Excludes cancelled",
    },
    {
      number: "04",
      label: "Average ticket",
      value: formatCurrency(metrics.averageTicket),
      note: "Active bookings",
    },
  ];

  return (
    <main className={styles.adminPage}>
      <aside className={styles.sidebar}>
        <a className={styles.brandLink} href="/" aria-label="Back to ONYX DETAIL home">
          <Wordmark />
        </a>
        <p className={styles.ownerLabel}>Owner space</p>
        <nav className={styles.sideNav} aria-label="Owner dashboard">
          <a className={styles.activeNav} href="#overview">
            <span>01</span> Overview
          </a>
          <a href="#today">
            <span>02</span> Today
          </a>
          <a href="#upcoming">
            <span>03</span> Upcoming
          </a>
        </nav>
        <div className={styles.demoNotice}>
          <span><i aria-hidden="true" /> Demo mode</span>
          <p>Fictional local data. No authentication or live operations.</p>
        </div>
        <a className={styles.siteLink} href="/">
          View customer site <span aria-hidden="true">↗</span>
        </a>
      </aside>

      <div className={styles.workspace} id="overview">
        <header className={styles.topbar}>
          <div className={styles.mobileBrand}><Wordmark /></div>
          <p>Owner overview · Demo data</p>
          <div className={styles.workshopState}><span aria-hidden="true" /> Workshop open · Kyiv</div>
        </header>

        <div className={styles.content}>
          <header className={styles.pageHeading}>
            <div>
              <p className={styles.eyebrow}>Friday · 31 July 2026</p>
              <h1>Today at <em>ONYX.</em></h1>
            </div>
            <p>Daily bookings, working status, and a concise view of the fictional schedule.</p>
          </header>

          <section className={styles.metrics} aria-label="Booking summary">
            {metricItems.map((metric) => (
              <article className={styles.metric} key={metric.label}>
                <div><span>{metric.number}</span><p>{metric.label}</p></div>
                <strong>{metric.value}</strong>
                <small>{metric.note}</small>
              </article>
            ))}
          </section>

          <section className={styles.todaySection} id="today" aria-labelledby="today-title">
            <header className={styles.sectionHeading}>
              <div>
                <p className={styles.sectionIndex}>01 · Daily operations</p>
                <h2 id="today-title">Today’s bookings</h2>
              </div>
              <p><span aria-hidden="true" /> {metrics.todayCount} appointments</p>
            </header>
            <BookingLedger bookings={todayBookings} onStatusChange={changeTodayStatus} />
          </section>

          <section className={styles.upcomingSection} id="upcoming" aria-labelledby="upcoming-title">
            <header className={styles.sectionHeading}>
              <div>
                <p className={styles.sectionIndex}>02 · Forward schedule</p>
                <h2 id="upcoming-title">Upcoming bookings</h2>
              </div>
              <p>Next five days · Fictional</p>
            </header>
            <BookingLedger bookings={upcomingBookings} upcoming onStatusChange={changeUpcomingStatus} />
          </section>

          <footer className={styles.adminFooter}>
            <p>ONYX DETAIL · Owner dashboard demonstration</p>
            <p>Vehicle names and trademarks belong to their respective owners. No affiliation or endorsement is implied.</p>
          </footer>
        </div>
      </div>
    </main>
  );
}
