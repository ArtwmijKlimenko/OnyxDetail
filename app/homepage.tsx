"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useState } from "react";
import {
  getAdjacentSlideIndex,
  getHeroSlidePresentation,
  heroContent,
  manufacturers,
  serviceContent,
  trademarkDisclaimer,
} from "./homepage-content";

function Wordmark() {
  return (
    <span className="wordmark" aria-label="ONYX DETAIL">
      <span>ONYX</span>
      <span className="wordmark-divider" aria-hidden="true" />
      <span>DETAIL</span>
    </span>
  );
}

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar shell" aria-label="Primary">
        <a className="brand-link" href="#top" aria-label="ONYX DETAIL home">
          <Wordmark />
        </a>
        <div className="nav-links" aria-label="Page navigation">
          {heroContent.navigation.map((item) =>
            item === "Book" ? (
              <a
                className="nav-book"
                href="/booking"
                key={item}
              >
                {item}
              </a>
            ) : (
              <span key={item}>{item}</span>
            ),
          )}
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideCount = heroContent.slides.length;

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveSlide((current) =>
        getAdjacentSlideIndex(current, slideCount, 1),
      );
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [activeSlide, isPaused, slideCount]);

  const selectAdjacentSlide = (direction: -1 | 1) => {
    setActiveSlide((current) =>
      getAdjacentSlideIndex(current, slideCount, direction),
    );
  };

  return (
    <section
      className="hero"
      id="top"
      aria-labelledby="hero-title"
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="hero-media">
        {heroContent.slides.map((slide, index) => {
          const desktop = getHeroSlidePresentation(slide, "desktop");
          const mobile = getHeroSlidePresentation(slide, "mobile");
          const imageStyle = {
            "--hero-position-desktop": desktop.objectPosition,
            "--hero-position-mobile": mobile.objectPosition,
            "--hero-filter-desktop": desktop.filter,
            "--hero-filter-mobile": mobile.filter,
          } as CSSProperties;

          return (
            <Image
              aria-hidden={index !== activeSlide}
              className={`hero-image${index === activeSlide ? " is-active" : ""}`}
              src={slide.src}
              alt={index === activeSlide ? slide.alt : ""}
              fill
              priority={index === 0}
              unoptimized
              sizes="100vw"
              style={imageStyle}
              key={slide.src}
            />
          );
        })}
      </div>
      <div className="hero-scrim" aria-hidden="true" />
      <Navbar />
      <div className="hero-content shell">
        <div className="hero-copy">
          <p className="eyebrow">{heroContent.eyebrow}</p>
          <h1 id="hero-title">
            <span>{heroContent.titleLead}</span>
            <em>{heroContent.titleEmphasis}</em>
          </h1>
          <div className="hero-support">
            <p>
              {heroContent.summary}
            </p>
            <div className="hero-actions">
              <a
                className="text-link"
                href="/booking"
              >
                {heroContent.cta}
                <span aria-hidden="true">→</span>
              </a>
              <a
                className="owner-portal-link"
                href={heroContent.ownerPortal.href}
              >
                {heroContent.ownerPortal.cta}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="portal-note">{heroContent.ownerPortal.note}</p>
          </div>
        </div>
        <div
          className="hero-carousel-controls"
          role="group"
          aria-label="Hero images"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            className="carousel-button"
            type="button"
            aria-label="Previous vehicle"
            onClick={() => selectAdjacentSlide(-1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <p className="slide-count" aria-hidden="true">
            <span>{String(activeSlide + 1).padStart(2, "0")}</span>
            <span>/ {String(slideCount).padStart(2, "0")}</span>
          </p>
          <button
            className="carousel-button"
            type="button"
            aria-label="Next vehicle"
            onClick={() => selectAdjacentSlide(1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <p className="image-credit">
        Image: {heroContent.slides[activeSlide].credit}
      </p>
    </section>
  );
}

function ManufacturerStrip() {
  return (
    <section className="marque-strip" id="marques" aria-labelledby="marque-title">
      <div className="shell">
        <div className="marque-heading">
          <p className="section-kicker" id="marque-title">
            Vehicles we detail
          </p>
          <p>Illustrative demo selection</p>
        </div>
        <ul className="marque-list" aria-label="Illustrative manufacturers">
          {manufacturers.map((manufacturer) => (
            <li key={manufacturer}>{manufacturer}</li>
          ))}
        </ul>
        <p className="legal-note">
          {trademarkDisclaimer}
        </p>
      </div>
    </section>
  );
}

function ServicesSection() {
  const [selectedServiceId, setSelectedServiceId] = useState<
    (typeof serviceContent.items)[number]["id"]
  >(
    serviceContent.featuredServiceId,
  );
  const selectedService =
    serviceContent.items.find((service) => service.id === selectedServiceId) ??
    serviceContent.items[0];

  return (
    <section
      className="services-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="shell">
        <header className="services-heading">
          <p className="section-kicker">{serviceContent.kicker}</p>
          <h2 id="services-title">
            <span>{serviceContent.titleLead}</span>
            <em>{serviceContent.titleEmphasis}</em>
          </h2>
          <p className="services-intro">{serviceContent.introduction}</p>
        </header>

        <div className="service-selector" id="service-selector">
          <div className="service-options" role="tablist" aria-label="Detailing services">
            {serviceContent.items.map((service) => {
              const isSelected = service.id === selectedService.id;

              return (
                <button
                  className={`service-option${isSelected ? " is-selected" : ""}`}
                  id={`service-${service.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="selected-service-panel"
                  onClick={() => setSelectedServiceId(service.id)}
                  key={service.id}
                >
                  <span className="service-number">{service.number}</span>
                  <span className="service-option-title">{service.title}</span>
                  <span className="service-option-meta">
                    {service.duration} · {service.price}
                  </span>
                  <span className="service-option-arrow" aria-hidden="true">→</span>
                </button>
              );
            })}
          </div>

          <article
            className="service-stage"
            id="selected-service-panel"
            role="tabpanel"
            aria-labelledby={`service-${selectedService.id}`}
          >
            <div className="service-stage-media">
              {serviceContent.items.map((service) => (
                <Image
                  className={`service-stage-image${service.id === selectedService.id ? " is-selected" : ""}`}
                  src={service.image.src}
                  alt={service.id === selectedService.id ? service.image.alt : ""}
                  aria-hidden={service.id !== selectedService.id}
                  fill
                  unoptimized
                  sizes="(max-width: 760px) 100vw, 62vw"
                  style={{ objectPosition: service.image.position }}
                  key={service.id}
                />
              ))}
              <div className="service-stage-scrim" aria-hidden="true" />
            </div>

            <div className="service-stage-copy">
              <div className="service-stage-label">
                <span>{selectedService.number}</span>
                {selectedService.id === serviceContent.featuredServiceId && (
                  <span className="featured-label">Featured treatment</span>
                )}
              </div>
              <h3>{selectedService.title}</h3>
              <p>{selectedService.description}</p>
              <dl className="service-facts">
                <div>
                  <dt>Duration</dt>
                  <dd>{selectedService.duration}</dd>
                </div>
                <div>
                  <dt>Starting at</dt>
                  <dd>{selectedService.price.replace("From ", "")}</dd>
                </div>
              </dl>
            </div>
          </article>
        </div>

        <div className="booking-bridge" aria-labelledby="booking-bridge-title">
          <div>
            <p className="section-kicker">Next · Visual booking</p>
            <h2 id="booking-bridge-title">Start with the right treatment.</h2>
          </div>
          <p>
            Choose a service now. Vehicle, options, and time will follow in the
            guided booking experience.
          </p>
          <a className="booking-cta" href={`/booking?service=${selectedService.id}`}>
            {serviceContent.cta}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <main>
      <Hero />
      <ManufacturerStrip />
      <ServicesSection />
    </main>
  );
}
