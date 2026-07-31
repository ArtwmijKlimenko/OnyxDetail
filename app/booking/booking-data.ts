export const BOOKING_STEPS = [
  "Service",
  "Vehicle",
  "Treatments",
  "Date & time",
  "Contact",
  "Review",
  "Confirmation",
] as const;

export const BOOKING_SERVICES = [
  {
    id: "exterior-detail",
    number: "01",
    label: "Exterior Detail",
    description: "A considered reset for paint, glass, wheels, and trim, finished by hand.",
    price: 3200,
    duration: 2.5,
    image: { src: "/media/cars/onyx-hero-mercedes.jpg", alt: "Mercedes-Benz bodywork in rain", position: "52% 50%" },
  },
  {
    id: "interior-detail",
    number: "02",
    label: "Interior Detail",
    description: "Deep material care for leather, textiles, glass, and every high-touch surface.",
    price: 3800,
    duration: 3,
    image: { src: "/media/cars/onyx-service-interior.jpg", alt: "Black leather sports seats", position: "50% 62%" },
  },
  {
    id: "paint-correction",
    number: "03",
    label: "Paint Correction",
    description: "Measured machine polishing removes swirls and haze while preserving clear coat.",
    price: 9500,
    duration: 8,
    image: { src: "/media/cars/onyx-hero-bmw.jpg", alt: "Rain-covered black BMW paint", position: "50% 35%" },
  },
  {
    id: "ceramic-protection",
    number: "04",
    label: "Ceramic Protection",
    description: "A prepared ceramic layer adds gloss, easier maintenance, and durable resistance.",
    price: 14500,
    duration: 10,
    image: { src: "/media/cars/onyx-hero-porsche.jpg", alt: "Rain-detailed black Porsche", position: "50% 58%" },
  },
] as const;

export const VEHICLE_TYPES = [
  { id: "compact", label: "Compact", description: "Hatchbacks · city cars", price: 0, duration: 0 },
  { id: "sedan", label: "Sedan", description: "Executive · four-door", price: 800, duration: 0.5 },
  { id: "suv", label: "SUV", description: "Full-size · crossover", price: 1800, duration: 1 },
  { id: "performance", label: "Performance", description: "Sports · specialist finish", price: 2500, duration: 1.5 },
] as const;

export const ADDONS = [
  { id: "glass-polish", label: "Glass polish", description: "Clarity treatment for exterior glass.", price: 800, duration: 0.5 },
  { id: "wheel-sealant", label: "Wheel sealant", description: "Heat-resistant protection for wheel faces.", price: 1200, duration: 0.5 },
  { id: "engine-bay", label: "Engine bay detail", description: "Controlled clean and satin-safe dressing.", price: 1500, duration: 1 },
  { id: "leather-protection", label: "Leather protection", description: "Low-sheen barrier for high-touch surfaces.", price: 1000, duration: 0.5 },
] as const;

export const DEMO_DATES = [
  { id: "2026-08-04", day: "Tue", date: "04", month: "Aug" },
  { id: "2026-08-05", day: "Wed", date: "05", month: "Aug" },
  { id: "2026-08-06", day: "Thu", date: "06", month: "Aug" },
  { id: "2026-08-07", day: "Fri", date: "07", month: "Aug" },
  { id: "2026-08-08", day: "Sat", date: "08", month: "Aug" },
] as const;

export const DEMO_TIMES = ["09:00", "12:30", "16:00"] as const;

export type ServiceId = (typeof BOOKING_SERVICES)[number]["id"];
export type VehicleTypeId = (typeof VEHICLE_TYPES)[number]["id"];
export type AddonId = (typeof ADDONS)[number]["id"];

export type ContactDetails = { name: string; email: string; phone: string };

export type BookingState = {
  serviceId: ServiceId;
  vehicleTypeId: VehicleTypeId | "";
  addonIds: AddonId[];
  dateId: string;
  time: string;
  contact: ContactDetails;
};

export const DEFAULT_BOOKING: BookingState = {
  serviceId: "ceramic-protection",
  vehicleTypeId: "",
  addonIds: [],
  dateId: "",
  time: "",
  contact: { name: "", email: "", phone: "" },
};

export function getService(id: ServiceId) {
  return BOOKING_SERVICES.find((service) => service.id === id) ?? BOOKING_SERVICES[0];
}

export function getVehicle(id: VehicleTypeId | "") {
  return VEHICLE_TYPES.find((vehicle) => vehicle.id === id);
}

export function calculateBookingSummary(state: BookingState) {
  const service = getService(state.serviceId);
  const vehicle = getVehicle(state.vehicleTypeId);
  const addons = ADDONS.filter((addon) => state.addonIds.includes(addon.id));

  return {
    price: service.price + (vehicle?.price ?? 0) + addons.reduce((total, addon) => total + addon.price, 0),
    duration: service.duration + (vehicle?.duration ?? 0) + addons.reduce((total, addon) => total + addon.duration, 0),
  };
}

export function validateContact(contact: ContactDetails) {
  const errors: Partial<Record<keyof ContactDetails, string>> = {};
  if (contact.name.trim().length < 2) errors.name = "Enter your name";
  if (!/^\S+@\S+\.\S+$/.test(contact.email.trim())) errors.email = "Enter a valid email";
  if (contact.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number";
  return errors;
}

export function canAdvance(step: number, state: BookingState) {
  if (step === 0) return Boolean(state.serviceId);
  if (step === 1) return Boolean(state.vehicleTypeId);
  if (step === 2) return true;
  if (step === 3) return Boolean(state.dateId && state.time);
  if (step === 4) return Object.keys(validateContact(state.contact)).length === 0;
  return true;
}

export function formatPrice(price: number) {
  return `₴${new Intl.NumberFormat("en-US").format(price)}`;
}

export function formatDuration(duration: number) {
  return `${Number.isInteger(duration) ? duration : duration.toFixed(1)} h`;
}
