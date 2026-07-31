export const heroContent = {
  eyebrow: "Premium auto detailing · Kyiv",
  titleLead: "Detailing,",
  titleEmphasis: "refined.",
  summary:
    "Paint correction, ceramic protection, and interior detailing for exceptional cars.",
  cta: "Book a detail",
  ownerPortal: {
    cta: "Owner portal",
    href: "/admin",
    note:
      "Demo portal. A live project can include secure role-based access for staff and owners.",
  },
  navigation: ["Services", "Work", "Book"],
  image: {
    src: "/media/cars/onyx-hero-porsche.jpg",
    alt: "Rear view of a rain-detailed black Porsche 911 GTS under studio lights",
  },
  slides: [
    {
      src: "/media/cars/onyx-hero-porsche.jpg",
      alt: "Rear view of a rain-detailed black Porsche 911 GTS under studio lights",
      credit: "Martin Katler / Unsplash",
      presentation: {
        desktop: {
          objectPosition: "50% 54%",
          filter: "brightness(1.08) contrast(1.05) saturate(0.9)",
        },
        mobile: {
          objectPosition: "54% 58%",
          filter: "brightness(1.04) contrast(1.06) saturate(0.88)",
        },
      },
    },
    {
      src: "/media/cars/onyx-hero-mercedes.jpg",
      alt: "Mercedes-Benz driving through rain with illuminated headlights",
      credit: "Ye Massa / Unsplash",
      presentation: {
        desktop: {
          objectPosition: "50% 52%",
          filter: "brightness(0.84) contrast(1.1) saturate(0.58)",
        },
        mobile: {
          objectPosition: "62% 50%",
          filter: "brightness(0.78) contrast(1.12) saturate(0.52)",
        },
      },
    },
    {
      src: "/media/cars/onyx-hero-bmw.jpg",
      alt: "Rain-covered black BMW under controlled workshop light",
      credit: "Rana Singh / Unsplash",
      presentation: {
        desktop: {
          objectPosition: "50% 28%",
          filter: "brightness(1.08) contrast(1.08) saturate(0.78)",
        },
        mobile: {
          objectPosition: "58% 46%",
          filter: "brightness(1.02) contrast(1.1) saturate(0.72)",
        },
      },
    },
  ],
};

export function getHeroSlidePresentation(
  slide: (typeof heroContent.slides)[number],
  viewport: "desktop" | "mobile",
) {
  return slide.presentation[viewport];
}

export function getAdjacentSlideIndex(
  currentIndex: number,
  totalSlides: number,
  direction: -1 | 1,
) {
  if (totalSlides <= 0) return 0;
  return (currentIndex + direction + totalSlides) % totalSlides;
}

export const manufacturers = [
  "Range Rover",
  "Mercedes-Benz",
  "BMW",
  "Porsche",
  "Volkswagen",
] as const;

export const trademarkDisclaimer =
  "Vehicle names and trademarks belong to their respective owners. ONYX DETAIL is not affiliated with or endorsed by the manufacturers shown.";

export const serviceContent = {
  kicker: "Selected treatments",
  titleLead: "Care,",
  titleEmphasis: "configured.",
  introduction:
    "Four focused treatments, composed around the condition of your car and the finish you want to preserve.",
  featuredServiceId: "ceramic-protection",
  cta: "Choose your detail",
  items: [
    {
      id: "exterior-detail",
      number: "01",
      title: "Exterior Detail",
      description:
        "A considered reset for paint, glass, wheels, and trim, finished by hand to restore clarity and depth.",
      duration: "2.5 h",
      price: "From \u20B43,200",
      image: {
        src: "/media/cars/onyx-hero-mercedes.jpg",
        alt: "Rain sweeping across the front bodywork of a Mercedes-Benz",
        position: "52% 50%",
      },
    },
    {
      id: "interior-detail",
      number: "02",
      title: "Interior Detail",
      description:
        "Deep material care for leather, textiles, glass, and every high-touch surface, without artificial shine.",
      duration: "3 h",
      price: "From \u20B43,800",
      image: {
        src: "/media/cars/onyx-service-interior.jpg",
        alt: "Low-lit black leather sports seats inside a premium vehicle",
        position: "50% 62%",
      },
    },
    {
      id: "paint-correction",
      number: "03",
      title: "Paint Correction",
      description:
        "Measured machine polishing removes swirls and haze while preserving the integrity of the clear coat.",
      duration: "6–10 h",
      price: "From \u20B49,500",
      image: {
        src: "/media/cars/onyx-hero-bmw.jpg",
        alt: "Rain-covered black BMW paint and headlight under controlled light",
        position: "50% 35%",
      },
    },
    {
      id: "ceramic-protection",
      number: "04",
      title: "Ceramic Protection",
      description:
        "A carefully prepared ceramic layer adds gloss, easier maintenance, and durable resistance to the elements.",
      duration: "8–12 h",
      price: "From \u20B414,500",
      image: {
        src: "/media/cars/onyx-hero-porsche.jpg",
        alt: "Rain-detailed black Porsche paint reflecting workshop light",
        position: "50% 58%",
      },
    },
  ],
} as const;
