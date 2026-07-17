import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { HOME_HERO, pillarCardImage } from "@/lib/images";
import {
  CITY_PAGES,
  EMERGENCY_PAGES,
  PHONE_DISPLAY,
  PHONE_E164,
  SERVICE_PAGES,
  SERVICE_PILLARS,
  SITE_NAME,
  absoluteUrl,
  anchorText,
  linkLabel,
  pageListLabel,
  serviceShortLabel,
  serviceTopicLabel,
  toPath,
} from "@/lib/site-data";
import { breadcrumbSchema } from "@/lib/schema";

const homeFaqs = [
  {
    q: "Do you work with a site like mine?",
    a: "If you run a restaurant, an acreage on septic, a shop with a floor sump, a plaza with catch basins, or an industrial tank, yes. You get a truck and a crew matched to your access and your volume.",
  },
  {
    q: "How do I know which service I need?",
    a: "Tell us what is backing up, overflowing, or overdue. If you know your city, start there; if not, describe the site and we will point you to the right service and quote it.",
  },
  {
    q: "Can I just call before I figure it all out?",
    a: "Yes. Call us, describe your site, what is going wrong, and how soon you need a truck. We take it from there and give you a real arrival window.",
  },
];

export const metadata: Metadata = {
  title: `${SITE_NAME} | Vacuum Truck, Hydrovac and Tank Cleaning`,
  description:
    "Septic pumping, grease trap cleaning, catch basin service, hydrovac, and industrial tank cleaning across Canada. 24/7 dispatch.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_NAME} | Vacuum Truck, Hydrovac and Tank Cleaning`,
    description: "Vacuum truck, hydrovac and tank cleaning across Canada. 24/7 dispatch.",
    url: absoluteUrl("/"),
    type: "website",
    siteName: SITE_NAME,
  },
};

export default function HomePage() {
  return (
    <main className="pcp-main">
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          },
        ]}
      />

      <section className="pcp-hero">
        <Image className="pcp-hero-image" src={HOME_HERO.image.src} alt={HOME_HERO.alt} fill priority sizes="100vw" />
        <div className="pcp-hero-scrim" />
        <div className="pcp-wrap pcp-hero-content">
          <p className="pcp-kicker">Coast to coast · 24/7 dispatch</p>
          <h1>Pumped, Cleaned and Hauled — Without the Runaround</h1>
          <p>
            Septic tanks, grease traps, catch basins, interceptor pits, hydrovac digs, and industrial tanks. Tell us
            what is backing up and where the truck can park, and a crew shows up sized for the job, with disposal and
            paperwork handled before we leave.
          </p>
          <div className="pcp-actions">
            <a className="pcp-call pcp-call-large" href={`tel:${PHONE_E164}`}>
              Call {PHONE_DISPLAY}
            </a>
            <Link className="pcp-secondary" href="/services">
              Browse Services
            </Link>
          </div>
          <div className="pcp-hero-stats">
            <div className="pcp-hero-stat">
              <strong>24/7</strong>
              <span>Emergency dispatch</span>
            </div>
            <div className="pcp-hero-stat">
              <strong>57+</strong>
              <span>Cities served</span>
            </div>
            <div className="pcp-hero-stat">
              <strong>6</strong>
              <span>Core service lines</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pcp-section pcp-band">
        <div className="pcp-wrap">
          <div className="pcp-alert">
            <div>
              <strong>Overflowing right now?</strong>
              <p>We keep trucks on standby for after-hours septic, grease trap, and vacuum truck emergencies.</p>
            </div>
            <a className="pcp-call" href={`tel:${PHONE_E164}`}>
              Emergency Line
            </a>
          </div>
        </div>
      </section>

      <section className="pcp-section">
        <div className="pcp-wrap pcp-split">
          <div>
            <p className="pcp-eyebrow">Built around your site</p>
            <h2>The Right Truck, Not a One-Size Route</h2>
          </div>
          <p>
            You do not get a rushed skim and a bill. Whether it is a full septic pump-out on an acreage, a grease trap
            emptied before dinner service, or a hydrovac dig around a buried line, you get a crew and a rig matched to
            what is actually on your site. Tell us the access and the volume, and we build the visit around you.
          </p>
        </div>
      </section>

      <section className="pcp-section">
        <div className="pcp-wrap">
          <h2>Core Services</h2>
          <div className="pcp-grid pcp-grid-3">
            {SERVICE_PILLARS.map((page) => {
              const card = pillarCardImage(page.pageSlug);
              return (
                <Link className="pcp-media-card" href={toPath(page.pageSlug)} key={page.pageSlug}>
                  <div className="pcp-media-card-thumb">
                    <Image
                      src={card.image.src}
                      alt={card.alt}
                      width={card.image.width}
                      height={card.image.height}
                      loading="lazy"
                      sizes="(max-width: 1020px) 100vw, 33vw"
                    />
                  </div>
                  <div className="pcp-media-card-body">
                    <span>{serviceShortLabel(page)}</span>
                    <h3>{pageListLabel(page)}</h3>
                    <p>
                      {serviceTopicLabel(page)} handled across Canada, with a real crew on the phone and disposal sorted
                      for you.
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pcp-section pcp-soft">
        <div className="pcp-wrap">
          <h2>Industry & Emergency Pages</h2>
          <div className="pcp-grid pcp-grid-4">
            {[...EMERGENCY_PAGES, ...SERVICE_PAGES].map((page) => (
              <Link className="pcp-chip" href={toPath(page.pageSlug)} key={page.pageSlug}>
                {anchorText(page)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pcp-section">
        <div className="pcp-wrap">
          <h2>Find Your City</h2>
          <div className="pcp-grid pcp-grid-4">
            {CITY_PAGES.slice(0, 28).map((page) => (
              <Link className="pcp-chip" href={toPath(page.pageSlug)} key={page.pageSlug}>
                {linkLabel(page)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pcp-section pcp-band">
        <div className="pcp-wrap">
          <h2>Common Questions</h2>
          <div className="pcp-grid pcp-grid-3">
            {homeFaqs.map((faq) => (
              <article className="pcp-card" key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
