import { SeoPage, isCityPage, pageLocation, serviceFamily, serviceTopicLabel } from "@/lib/site-data";

export type SiteImage = {
  src: string;
  width: number;
  height: number;
};

const UNSPLASH_PARAMS = "?auto=format&fit=crop&w=1600&q=80";
const unsplash = (photoId: string) => `https://images.unsplash.com/photo-${photoId}${UNSPLASH_PARAMS}`;

// These are Unsplash photos reused across the service families so the site keeps a
// consistent look without depending on the previous local illustration set.
const IMG = {
  septicTruck: { src: unsplash("1696583545294-a0158d7afa63"), width: 1600, height: 1000 },
  septicTank: { src: unsplash("1533077162801-86490c593afb"), width: 1600, height: 1000 },
  greaseTrap: { src: unsplash("1555396273-367ea4eb4db5"), width: 1600, height: 1000 },
  restaurantKitchen: { src: unsplash("1555396273-367ea4eb4db5"), width: 1600, height: 1000 },
  catchBasin: { src: unsplash("1758244016375-a669be263c06"), width: 1600, height: 1000 },
  stormDrain: { src: unsplash("1758244016375-a669be263c06"), width: 1600, height: 1000 },
  hydrovacTruck: { src: unsplash("1623509729197-865fdd47d436"), width: 1600, height: 1000 },
  vacuumTruck: { src: unsplash("1696583545294-a0158d7afa63"), width: 1600, height: 1000 },
  industrialTank: { src: unsplash("1638294835410-1f238127dfd8"), width: 1600, height: 1000 },
  refinery: { src: unsplash("1516199423456-1f1e91b06f25"), width: 1600, height: 1000 },
  sumpPit: { src: unsplash("1638294835410-1f238127dfd8"), width: 1600, height: 1000 },
  autoShop: { src: unsplash("1520340356584-f9917d1eea6f"), width: 1600, height: 1000 },
  carWash: { src: unsplash("1520340356584-f9917d1eea6f"), width: 1600, height: 1000 },
  oilGas: { src: unsplash("1630096126783-acefd1018fc5"), width: 1600, height: 1000 },
  emergencyNight: { src: unsplash("1554734867-bf3c00a49371"), width: 1600, height: 1000 },
  crewWork: { src: unsplash("1635185481431-661b09594e6c"), width: 1600, height: 1000 },
} as const;

type FamilyImageSet = { hero: SiteImage; secondary: SiteImage; subject: string };

const FAMILY_IMAGES: Record<string, FamilyImageSet> = {
  "/septic-tank-cleaning": { hero: IMG.septicTruck, secondary: IMG.septicTank, subject: "a vacuum truck pumping a septic tank" },
  "/grease-trap-cleaning": { hero: IMG.greaseTrap, secondary: IMG.restaurantKitchen, subject: "a commercial grease trap being serviced" },
  "/catch-basin-cleaning": { hero: IMG.catchBasin, secondary: IMG.stormDrain, subject: "a catch basin being vacuumed clean" },
  "/hydrovac-vacuum-truck-services": { hero: IMG.hydrovacTruck, secondary: IMG.vacuumTruck, subject: "a hydrovac truck daylighting a buried utility" },
  "/industrial-tank-cleaning": { hero: IMG.industrialTank, secondary: IMG.refinery, subject: "an industrial storage tank being cleaned" },
  "/sump-pit-interceptor-cleaning": { hero: IMG.sumpPit, secondary: IMG.autoShop, subject: "an interceptor pit being pumped and rinsed" },
};

const SERVICE_PAGE_IMAGES: Record<string, FamilyImageSet> = {
  "/car-wash-pit-cleaning": { hero: IMG.carWash, secondary: IMG.sumpPit, subject: "a car wash reclaim pit being cleaned" },
  "/restaurant-grease-trap-cleaning": { hero: IMG.restaurantKitchen, secondary: IMG.greaseTrap, subject: "a restaurant kitchen grease trap being serviced" },
  "/auto-shop-industrial-sump-cleaning": { hero: IMG.autoShop, secondary: IMG.sumpPit, subject: "an auto shop floor sump being pumped" },
  "/municipal-catch-basin-cleaning": { hero: IMG.stormDrain, secondary: IMG.catchBasin, subject: "a municipal storm catch basin being cleared" },
  "/oil-gas-hydrovac-excavation": { hero: IMG.oilGas, secondary: IMG.hydrovacTruck, subject: "a hydrovac rig excavating on an energy site" },
};

const EMERGENCY_IMAGES: Record<string, FamilyImageSet> = {
  "/emergency-septic-tank-pumping": { hero: IMG.emergencyNight, secondary: IMG.septicTruck, subject: "a vacuum truck on an after-hours septic call" },
  "/emergency-grease-trap-cleaning": { hero: IMG.emergencyNight, secondary: IMG.restaurantKitchen, subject: "an emergency grease trap response at a restaurant" },
  "/emergency-vacuum-truck-service": { hero: IMG.emergencyNight, secondary: IMG.vacuumTruck, subject: "a vacuum truck dispatched on an emergency call" },
};

const FALLBACK_SET: FamilyImageSet = FAMILY_IMAGES["/septic-tank-cleaning"];

function baseSetFor(page: SeoPage): FamilyImageSet {
  if (SERVICE_PAGE_IMAGES[page.pageSlug]) return SERVICE_PAGE_IMAGES[page.pageSlug];
  if (EMERGENCY_IMAGES[page.pageSlug]) return EMERGENCY_IMAGES[page.pageSlug];
  const family = serviceFamily(page);
  return FAMILY_IMAGES[family] || FALLBACK_SET;
}

export function heroImageFor(page: SeoPage): { image: SiteImage; alt: string } {
  const set = baseSetFor(page);
  const topic = serviceTopicLabel(page);
  const location = pageLocation(page);
  const alt = isCityPage(page)
    ? `${set.subject}, representing ${topic.toLowerCase()} service in ${location}`
    : `${set.subject}, representing ${topic.toLowerCase()} service across ${location}`;
  return { image: set.hero, alt };
}

export function secondaryImageFor(page: SeoPage): { image: SiteImage; alt: string } {
  const set = baseSetFor(page);
  const location = pageLocation(page);
  const alt = `${set.subject}, on a service call in ${location}`;
  return { image: set.secondary, alt };
}

/** Hero image for the homepage. */
export const HOME_HERO: { image: SiteImage; alt: string } = {
  image: IMG.hydrovacTruck,
  alt: "A vacuum and hydrovac truck on a commercial pit and tank cleaning call in Canada",
};

/** Banner image for the services index page. */
export const SERVICES_HERO: { image: SiteImage; alt: string } = {
  image: IMG.crewWork,
  alt: "A crew running a vacuum truck on a tank and pit cleaning job",
};

/** Small card image for a service pillar, used in listing grids. */
export function pillarCardImage(slug: string): { image: SiteImage; alt: string } {
  const set = FAMILY_IMAGES[slug] || FALLBACK_SET;
  return { image: set.hero, alt: `${set.subject}, illustrating the service` };
}
