import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

async function loadAdminData() {
  try {
    return await import("./admin-data.ts");
  } catch {
    return {};
  }
}

test("defines the complete lightweight booking status set", async () => {
  const admin = await loadAdminData();

  assert.deepEqual(admin.STATUS_OPTIONS, [
    "New",
    "Confirmed",
    "In progress",
    "Done",
    "Cancelled",
  ]);
});

test("separates five today bookings from six upcoming bookings", async () => {
  const admin = await loadAdminData();

  assert.equal(admin.TODAY_BOOKINGS?.length, 5);
  assert.equal(admin.UPCOMING_BOOKINGS?.length, 6);

  for (const booking of [
    ...(admin.TODAY_BOOKINGS ?? []),
    ...(admin.UPCOMING_BOOKINGS ?? []),
  ]) {
    assert.ok(booking.customer);
    assert.ok(booking.vehicle);
    assert.ok(booking.service);
    assert.ok(booking.time);
    assert.ok(admin.STATUS_OPTIONS.includes(booking.status));
  }
});

test("derives summary metrics from active fictional bookings", async () => {
  const admin = await loadAdminData();

  assert.equal(typeof admin.calculateDashboardMetrics, "function");
  assert.deepEqual(
    admin.calculateDashboardMetrics(
      admin.TODAY_BOOKINGS,
      admin.UPCOMING_BOOKINGS,
    ),
    {
      todayCount: 5,
      upcomingCount: 6,
      revenue: 93000,
      averageTicket: 9300,
    },
  );
});

test("status updates are immutable and session-local friendly", async () => {
  const admin = await loadAdminData();
  const original = admin.TODAY_BOOKINGS;

  assert.equal(typeof admin.updateBookingStatus, "function");
  const updated = admin.updateBookingStatus(original, "today-01", "Done");

  assert.notEqual(updated, original);
  assert.equal(updated.find((booking) => booking.id === "today-01")?.status, "Done");
  assert.notEqual(original.find((booking) => booking.id === "today-01")?.status, "Done");
});

test("the admin route stays isolated and exposes session-only status controls", async () => {
  let page = "";
  let dashboard = "";

  try {
    [page, dashboard] = await Promise.all([
      readFile(new URL("./page.tsx", import.meta.url), "utf8"),
      readFile(new URL("./admin-dashboard.tsx", import.meta.url), "utf8"),
    ]);
  } catch {
    // The production route does not exist during the red phase.
  }

  assert.match(page, /<AdminDashboard \/>/);
  assert.match(dashboard, /useState/);
  assert.match(dashboard, /aria-label={`Change status for \$\{booking\.customer\}`}/);
  assert.match(dashboard, /STATUS_OPTIONS\.map/);
  assert.doesNotMatch(dashboard, /localStorage|sessionStorage|fetch\(/);
});
