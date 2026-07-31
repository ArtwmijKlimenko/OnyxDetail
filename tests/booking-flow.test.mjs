import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

async function loadBookingData() {
  try {
    return await import("../app/booking/booking-data.ts");
  } catch {
    return {};
  }
}

test("booking summary combines service, vehicle, and treatment adjustments", async () => {
  const booking = await loadBookingData();

  assert.equal(typeof booking.calculateBookingSummary, "function");

  const summary = booking.calculateBookingSummary({
    serviceId: "ceramic-protection",
    vehicleTypeId: "suv",
    addonIds: ["glass-polish", "engine-bay"],
    dateId: "",
    time: "",
    contact: { name: "", email: "", phone: "" },
  });

  assert.deepEqual(summary, { price: 18600, duration: 12.5 });
});

test("vehicle choices use the approved labels", async () => {
  const booking = await loadBookingData();

  assert.deepEqual(
    booking.VEHICLE_TYPES?.map(({ id, label }) => ({ id, label })),
    [
      { id: "compact", label: "Compact" },
      { id: "sedan", label: "Sedan" },
      { id: "suv", label: "SUV" },
      { id: "performance", label: "Performance" },
    ],
  );
});

test("step validation keeps the optional treatment step skippable", async () => {
  const booking = await loadBookingData();
  const state = {
    serviceId: "exterior-detail",
    vehicleTypeId: "",
    addonIds: [],
    dateId: "",
    time: "",
    contact: { name: "", email: "", phone: "" },
  };

  assert.equal(booking.canAdvance?.(0, state), true);
  assert.equal(booking.canAdvance?.(1, state), false);
  assert.equal(booking.canAdvance?.(2, state), true);
  assert.equal(booking.canAdvance?.(3, state), false);

  const complete = {
    ...state,
    vehicleTypeId: "sedan",
    dateId: "2026-08-04",
    time: "09:00",
    contact: {
      name: "Alex Morgan",
      email: "alex@example.com",
      phone: "+380 67 000 00 00",
    },
  };

  assert.equal(booking.canAdvance?.(3, complete), true);
  assert.equal(booking.canAdvance?.(4, complete), true);
  assert.deepEqual(booking.validateContact?.(complete.contact), {});
});

test("existing homepage booking calls-to-action lead into the booking route", async () => {
  const homepage = await readFile(new URL("../app/homepage.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(homepage, /mailto:studio@onyxdetail\.demo/);
  assert.match(homepage, /href="\/booking"/);
  assert.match(homepage, /`\/booking\?service=\$\{selectedService\.id\}`/);
});
