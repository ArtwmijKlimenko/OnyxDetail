"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ADDONS,
  BOOKING_SERVICES,
  BOOKING_STEPS,
  canAdvance,
  calculateBookingSummary,
  DEFAULT_BOOKING,
  DEMO_DATES,
  DEMO_TIMES,
  formatDuration,
  formatPrice,
  getService,
  getVehicle,
  validateContact,
  VEHICLE_TYPES,
  type AddonId,
  type BookingState,
  type ContactDetails,
  type ServiceId,
  type VehicleTypeId,
} from "./booking-data";
import styles from "./booking.module.css";

const STORAGE_KEY = "onyx-detail-booking-demo-v1";

function Wordmark() {
  return (
    <span className={styles.wordmark} aria-label="ONYX DETAIL">
      <span>ONYX</span>
      <span className={styles.wordmarkDivider} aria-hidden="true" />
      <span>DETAIL</span>
    </span>
  );
}

function StepIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <header className={styles.stepIntro}>
      <p>{eyebrow}</p>
      <h1 className={styles.stepTitle}>{title}</h1>
      <p className={styles.stepCopy}>{copy}</p>
    </header>
  );
}

export function BookingFlow() {
  const [booking, setBooking] = useState<BookingState>(DEFAULT_BOOKING);
  const [step, setStep] = useState(0);
  const [furthestStep, setFurthestStep] = useState(0);
  const [contactErrors, setContactErrors] = useState<Partial<Record<keyof ContactDetails, string>>>({});
  const [hasRestored, setHasRestored] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          booking?: Partial<BookingState>;
          step?: number;
          furthestStep?: number;
        };
        if (parsed.booking) {
          setBooking({
            ...DEFAULT_BOOKING,
            ...parsed.booking,
            contact: { ...DEFAULT_BOOKING.contact, ...parsed.booking.contact },
          });
        }
        if (typeof parsed.step === "number") setStep(Math.min(Math.max(parsed.step, 0), 6));
        if (typeof parsed.furthestStep === "number") {
          setFurthestStep(Math.min(Math.max(parsed.furthestStep, 0), 6));
        }
      }

      const requestedService = new URLSearchParams(window.location.search).get("service");
      if (BOOKING_SERVICES.some((service) => service.id === requestedService)) {
        setBooking((current) => ({ ...current, serviceId: requestedService as ServiceId }));
        setStep(0);
      }
    } catch {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } finally {
      setHasRestored(true);
    }
  }, []);

  useEffect(() => {
    if (!hasRestored) return;
    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ booking, step, furthestStep }),
    );
  }, [booking, furthestStep, hasRestored, step]);

  const summary = useMemo(() => calculateBookingSummary(booking), [booking]);
  const service = getService(booking.serviceId);
  const vehicle = getVehicle(booking.vehicleTypeId);
  const date = DEMO_DATES.find((item) => item.id === booking.dateId);
  const selectedAddons = ADDONS.filter((addon) => booking.addonIds.includes(addon.id));

  const chooseService = (serviceId: ServiceId) => {
    setBooking((current) => ({ ...current, serviceId }));
  };

  const chooseVehicle = (vehicleTypeId: VehicleTypeId) => {
    setBooking((current) => ({ ...current, vehicleTypeId }));
  };

  const toggleAddon = (addonId: AddonId) => {
    setBooking((current) => ({
      ...current,
      addonIds: current.addonIds.includes(addonId)
        ? current.addonIds.filter((id) => id !== addonId)
        : [...current.addonIds, addonId],
    }));
  };

  const updateContact = (field: keyof ContactDetails, value: string) => {
    setBooking((current) => ({
      ...current,
      contact: { ...current.contact, [field]: value },
    }));
    setContactErrors((current) => ({ ...current, [field]: undefined }));
  };

  const goNext = () => {
    if (step === 4) {
      const errors = validateContact(booking.contact);
      setContactErrors(errors);
      if (Object.keys(errors).length) return;
    }
    if (!canAdvance(step, booking)) return;
    const next = Math.min(step + 1, 6);
    setStep(next);
    setFurthestStep((current) => Math.max(current, next));
  };

  const goBack = () => setStep((current) => Math.max(current - 1, 0));

  const restart = () => {
    setBooking(DEFAULT_BOOKING);
    setStep(0);
    setFurthestStep(0);
    setContactErrors({});
    window.sessionStorage.removeItem(STORAGE_KEY);
  };

  const renderStep = () => {
    if (step === 0) {
      return (
        <div className={styles.stepPanel} key="service">
          <StepIntro eyebrow="01 · Treatment" title="Choose the level of care." copy="Begin with the treatment that best matches the condition and finish of your car." />
          <div className={styles.serviceChoices}>
            {BOOKING_SERVICES.map((item) => {
              const selected = item.id === booking.serviceId;
              return (
                <button className={`${styles.serviceChoice} ${selected ? styles.selected : ""}`} type="button" aria-pressed={selected} onClick={() => chooseService(item.id)} key={item.id}>
                  <span className={styles.choiceNumber}>{item.number}</span>
                  <span className={styles.choiceBody}>
                    <strong>{item.label}</strong>
                    <span>{item.description}</span>
                  </span>
                  <span className={styles.choiceMeta}>{formatDuration(item.duration)}<br />{formatPrice(item.price)}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (step === 1) {
      return (
        <div className={styles.stepPanel} key="vehicle">
          <StepIntro eyebrow="02 · Vehicle" title="Select your vehicle type." copy="Size and body style adjust the working time and demo estimate." />
          <div className={styles.vehicleChoices}>
            {VEHICLE_TYPES.map((item) => {
              const selected = item.id === booking.vehicleTypeId;
              return (
                <button className={`${styles.vehicleChoice} ${selected ? styles.selected : ""}`} type="button" aria-pressed={selected} onClick={() => chooseVehicle(item.id)} key={item.id}>
                  <span className={styles.vehicleIndex}>{String(VEHICLE_TYPES.indexOf(item) + 1).padStart(2, "0")}</span>
                  <strong>{item.label}</strong>
                  <span>{item.description}</span>
                  <small>{item.price ? `+${formatPrice(item.price)} · +${formatDuration(item.duration)}` : "Base estimate"}</small>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (step === 2) {
      return (
        <div className={styles.stepPanel} key="treatments">
          <StepIntro eyebrow="03 · Optional treatments" title="Refine the finish." copy="Add only what your car needs. This step is optional and can be skipped." />
          <div className={styles.addonChoices}>
            {ADDONS.map((addon) => {
              const selected = booking.addonIds.includes(addon.id);
              return (
                <button className={`${styles.addonChoice} ${selected ? styles.selected : ""}`} type="button" aria-pressed={selected} onClick={() => toggleAddon(addon.id)} key={addon.id}>
                  <span className={styles.addonMarker} aria-hidden="true">{selected ? "×" : "+"}</span>
                  <span className={styles.choiceBody}><strong>{addon.label}</strong><span>{addon.description}</span></span>
                  <span className={styles.choiceMeta}>+{formatPrice(addon.price)}<br />+{formatDuration(addon.duration)}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (step === 3) {
      return (
        <div className={styles.stepPanel} key="schedule">
          <StepIntro eyebrow="04 · Schedule" title="Choose a demo time." copy="These fictional time slots are shown only to demonstrate the booking experience." />
          <p className={styles.demoLabel}>Demo availability · August 2026</p>
          <div className={styles.dateChoices}>
            {DEMO_DATES.map((item) => {
              const selected = item.id === booking.dateId;
              return (
                <button className={`${styles.dateChoice} ${selected ? styles.selected : ""}`} type="button" aria-pressed={selected} onClick={() => setBooking((current) => ({ ...current, dateId: item.id }))} key={item.id}>
                  <span>{item.day}</span><strong>{item.date}</strong><small>{item.month}</small>
                </button>
              );
            })}
          </div>
          <div className={styles.timeChoices} aria-label="Demo time">
            {DEMO_TIMES.map((time) => {
              const selected = time === booking.time;
              return <button className={`${styles.timeChoice} ${selected ? styles.selected : ""}`} type="button" aria-pressed={selected} onClick={() => setBooking((current) => ({ ...current, time }))} key={time}>{time}</button>;
            })}
          </div>
        </div>
      );
    }

    if (step === 4) {
      return (
        <div className={styles.stepPanel} key="contact">
          <StepIntro eyebrow="05 · Contact" title="How should we reach you?" copy="Demo details only. Nothing will be sent or stored beyond this browser session." />
          <div className={styles.contactFields}>
            {(["name", "email", "phone"] as const).map((field) => (
              <label className={styles.field} key={field}>
                <span>{field === "name" ? "Full name" : field === "email" ? "Email address" : "Phone number"}</span>
                <input type={field === "email" ? "email" : field === "phone" ? "tel" : "text"} value={booking.contact[field]} onChange={(event) => updateContact(field, event.target.value)} autoComplete={field === "name" ? "name" : field} aria-invalid={Boolean(contactErrors[field])} aria-describedby={contactErrors[field] ? `${field}-error` : undefined} placeholder={field === "name" ? "Alex Morgan" : field === "email" ? "alex@example.com" : "+380 00 000 00 00"} />
                {contactErrors[field] && <small id={`${field}-error`}>{contactErrors[field]}</small>}
              </label>
            ))}
          </div>
        </div>
      );
    }

    if (step === 5) {
      return (
        <div className={styles.stepPanel} key="review">
          <StepIntro eyebrow="06 · Review" title="One final look." copy="Review this fictional booking before generating a demo confirmation." />
          <dl className={styles.reviewList}>
            <div><dt>Service</dt><dd>{service.label}</dd></div>
            <div><dt>Vehicle</dt><dd>{vehicle?.label}</dd></div>
            <div><dt>Treatments</dt><dd>{selectedAddons.length ? selectedAddons.map((item) => item.label).join(", ") : "None selected"}</dd></div>
            <div><dt>Demo time</dt><dd>{date ? `${date.day}, ${date.date} ${date.month}` : "—"} · {booking.time || "—"}</dd></div>
            <div><dt>Contact</dt><dd>{booking.contact.name}<small>{booking.contact.email} · {booking.contact.phone}</small></dd></div>
          </dl>
          <p className={styles.reviewNote}>No payment or real appointment will be created.</p>
        </div>
      );
    }

    return (
      <div className={`${styles.stepPanel} ${styles.confirmation}`} key="confirmation">
        <p className={styles.confirmationMark} aria-hidden="true">✓</p>
        <p className={styles.demoLabel}>07 · Demo confirmation</p>
        <h1 className={styles.stepTitle}>Your detail is reserved—<em>as a demo.</em></h1>
        <p className={styles.stepCopy}>This polished confirmation completes the visual flow. Nothing was submitted and no real appointment exists.</p>
        <div className={styles.confirmationTicket}>
          <span>Demo reference</span><strong>ONYX–0826</strong>
          <span>{service.label} · {vehicle?.label}</span>
          <span>{date?.date} {date?.month} · {booking.time}</span>
        </div>
        <button className={styles.restartButton} type="button" onClick={restart}>Start another demo booking <span aria-hidden="true">↗</span></button>
      </div>
    );
  };

  return (
    <main className={styles.bookingPage}>
      <header className={styles.bookingHeader}>
        <a className={styles.brandLink} href="/" aria-label="Back to ONYX DETAIL home"><Wordmark /></a>
        <a className={styles.closeLink} href="/">Close <span aria-hidden="true">×</span></a>
      </header>

      <nav className={styles.progress} aria-label="Booking progress">
        <p><span>{String(step + 1).padStart(2, "0")}</span> / 07</p>
        <div className={styles.progressTrack} aria-hidden="true"><span style={{ width: `${((step + 1) / 7) * 100}%` }} /></div>
        <div className={styles.progressSteps}>
          {BOOKING_STEPS.map((label, index) => (
            <button type="button" disabled={index > furthestStep} aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)} key={label}>
              <span>{String(index + 1).padStart(2, "0")}</span>{label}
            </button>
          ))}
        </div>
      </nav>

      <div className={styles.bookingLayout}>
        <section className={styles.activeStage} aria-live="polite">
          {renderStep()}
          {step < 6 && (
            <div className={styles.actions}>
              <button className={styles.backButton} type="button" onClick={goBack} disabled={step === 0}><span aria-hidden="true">←</span> Back</button>
              <button className={styles.nextButton} type="button" onClick={goNext} disabled={step !== 4 && !canAdvance(step, booking)}>
                {step === 5 ? "Confirm demo booking" : step === 4 ? "Review booking" : "Continue"}<span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </section>

        <aside className={styles.summaryStage} aria-label="Live booking estimate">
          <Image className={styles.summaryImage} src={service.image.src} alt={service.image.alt} fill priority unoptimized sizes="(max-width: 820px) 28vw, 42vw" style={{ objectPosition: service.image.position }} />
          <div className={styles.summaryScrim} aria-hidden="true" />
          <div className={styles.summaryTop}><span>Live estimate</span><span>Demo only</span></div>
          <div className={styles.summaryContent}>
            <div className={styles.summarySelection}><span>{service.label}</span><span>{vehicle?.label ?? "Vehicle not selected"}</span></div>
            <dl className={styles.summaryTotals}><div><dt>Estimated from</dt><dd>{formatPrice(summary.price)}</dd></div><div><dt>Working time</dt><dd>{formatDuration(summary.duration)}</dd></div></dl>
            <p>{selectedAddons.length} optional {selectedAddons.length === 1 ? "treatment" : "treatments"} · fictional pricing</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
