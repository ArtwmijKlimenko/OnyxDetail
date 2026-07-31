import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import test from "node:test";
import * as homepageData from "../app/homepage-content.ts";
import {
  heroContent,
  manufacturers,
  trademarkDisclaimer,
} from "../app/homepage-content.ts";

test("cycles hero slides in either direction without leaving the collection", () => {
  assert.equal(typeof homepageData.getAdjacentSlideIndex, "function");

  const getAdjacentSlideIndex = homepageData.getAdjacentSlideIndex;
  assert.equal(getAdjacentSlideIndex(0, 3, -1), 2);
  assert.equal(getAdjacentSlideIndex(2, 3, 1), 0);
  assert.equal(getAdjacentSlideIndex(1, 3, 1), 2);
});

test("provides three substantial local images for the hero rotation", () => {
  assert.equal(heroContent.slides?.length, 3);

  for (const slide of heroContent.slides) {
    const image = statSync(new URL(`../public${slide.src}`, import.meta.url));
    assert.ok(image.size > 100_000);
  }
});

test("art-directs every hero image independently for desktop and mobile", () => {
  assert.equal(typeof homepageData.getHeroSlidePresentation, "function");

  for (const slide of heroContent.slides) {
    const desktop = homepageData.getHeroSlidePresentation(slide, "desktop");
    const mobile = homepageData.getHeroSlidePresentation(slide, "mobile");

    assert.match(desktop.objectPosition, /^\d+% \d+%$/);
    assert.match(mobile.objectPosition, /^\d+% \d+%$/);
    assert.match(desktop.filter, /brightness\(/);
    assert.match(mobile.filter, /brightness\(/);
  }

  assert.notEqual(
    homepageData.getHeroSlidePresentation(heroContent.slides[1], "desktop")
      .objectPosition,
    homepageData.getHeroSlidePresentation(heroContent.slides[1], "mobile")
      .objectPosition,
  );
});

test("defines a direct premium detailing hero backed by a local car image", () => {
  assert.equal(
    `${heroContent.titleLead} ${heroContent.titleEmphasis}`,
    "Detailing, refined.",
  );
  assert.match(heroContent.summary, /paint correction/i);
  assert.match(heroContent.summary, /ceramic protection/i);
  assert.match(heroContent.summary, /interior detailing/i);
  assert.equal(heroContent.cta, "Book a detail");
  assert.deepEqual(heroContent.navigation, ["Services", "Work", "Book"]);
  assert.match(heroContent.image.alt, /Porsche 911 GTS/);

  const image = statSync(
    new URL(`../public${heroContent.image.src}`, import.meta.url),
  );
  assert.ok(image.size > 100_000);
});

test("offers an honest owner portal entry from the hero", async () => {
  assert.deepEqual(heroContent.ownerPortal, {
    cta: "Owner portal",
    href: "/admin",
    note:
      "Demo portal. A live project can include secure role-based access for staff and owners.",
  });

  const homepage = await readFile(
    new URL("../app/homepage.tsx", import.meta.url),
    "utf8",
  );
  assert.match(homepage, /heroContent\.ownerPortal\.href/);
  assert.match(homepage, /heroContent\.ownerPortal\.note/);
});

test("uses the ONYX Ring favicon instead of the blue starter mark", async () => {
  const [favicon, layout] = await Promise.all([
    readFile(new URL("../public/favicon.svg", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(favicon, /#080909/i);
  assert.match(favicon, /#f2f0e9/i);
  assert.match(favicon, /#c8ff2e/i);
  assert.match(favicon, /<circle/);
  assert.doesNotMatch(favicon, /#68c4ff|#0c79d8|#2e9eff/i);
  assert.match(layout, /icon: "\/favicon\.svg"/);
});

test("presents the illustrative manufacturer strip without implying endorsement", () => {
  assert.deepEqual(manufacturers, [
    "Range Rover",
    "Mercedes-Benz",
    "BMW",
    "Porsche",
    "Volkswagen",
  ]);
  assert.match(trademarkDisclaimer, /not affiliated with or endorsed by/i);
});

test("offers four selectable detailing services with useful booking context", () => {
  assert.equal(typeof homepageData.serviceContent, "object");
  const serviceContent = homepageData.serviceContent;

  assert.deepEqual(
    serviceContent.items.map((service) => service.title),
    [
      "Exterior Detail",
      "Interior Detail",
      "Paint Correction",
      "Ceramic Protection",
    ],
  );

  for (const service of serviceContent.items) {
    assert.ok(service.description.length > 30);
    assert.match(service.duration, /h/);
    assert.match(service.price, /^From /);

    const image = statSync(new URL(`../public${service.image.src}`, import.meta.url));
    assert.ok(image.size > 100_000);
  }

  const featured = serviceContent.items.find(
    (service) => service.id === serviceContent.featuredServiceId,
  );
  assert.equal(featured?.title, "Ceramic Protection");
  assert.equal(serviceContent.cta, "Choose your detail");
});
