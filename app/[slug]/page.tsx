import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { heroImageFor, secondaryImageFor } from "@/lib/images";
import {
  PHONE_DISPLAY,
  PHONE_E164,
  SEO_PAGES,
  SITE_NAME,
  SeoPage,
  anchorText,
  breadcrumbTrail,
  bySlug,
  buildH1,
  buildMetaDescription,
  buildMetaTitle,
  cityPagesForPillar,
  faqsFor,
  introText,
  isCityPage,
  isEmergencyPage,
  keyTakeaways,
  localFacts,
  pageLocation,
  pillarAnchor,
  pillarDeepDive,
  pillarFor,
  planningText,
  processSteps,
  sameCityPages,
  serviceTopicLabel,
  supportCityLinks,
  toPath,
} from "@/lib/site-data";
import { cityServiceSchema, faqSchema, pageBreadcrumb } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 86400;

export async function generateStaticParams() {
  return SEO_PAGES.map((page) => ({ slug: page.pageSlug.replace(/^\//, "") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = bySlug(slug);
  return {
    title: buildMetaTitle(page),
    description: buildMetaDescription(page),
    alternates: { canonical: toPath(page.pageSlug) },
    openGraph: {
      title: buildMetaTitle(page),
      description: buildMetaDescription(page),
      url: toPath(page.pageSlug),
      type: "article",
      siteName: SITE_NAME,
      locale: "en_CA",
    },
  };
}

function Breadcrumbs({ page }: { page: SeoPage }) {
  const trail = breadcrumbTrail(page);
  return (
    <nav className="pcp-crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((item, index) => (
          <li key={item.path}>
            {index === trail.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.path}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function EmergencyBanner({ page }: { page: SeoPage }) {
  if (!isEmergencyPage(page)) return null;
  return (
    <div className="pcp-wrap">
      <div className="pcp-alert">
        <div>
          <strong>Need a truck now?</strong>
          <p>This is a same-day, after-hours line. Call and we will give you a real arrival window in {pageLocation(page)}.</p>
        </div>
        <a className="pcp-call" href={`tel:${PHONE_E164}`}>
          Call {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  );
}

function LocalFacts({ page }: { page: SeoPage }) {
  if (!isCityPage(page)) return null;
  const facts = localFacts(page);
  return (
    <section className="pcp-section">
      <div className="pcp-wrap">
        <p className="pcp-eyebrow">Local details</p>
        <h2>What Makes {pageLocation(page)} Different</h2>
        <div className="pcp-grid pcp-grid-4">
          {facts.map((fact) => (
            <div className="pcp-fact" key={fact.label}>
              <span>{fact.label}</span>
              <p>{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeepDive({ page }: { page: SeoPage }) {
  const deepDive = pillarDeepDive(page);
  if (!deepDive) return null;
  return (
    <section className="pcp-section pcp-soft">
      <div className="pcp-wrap">
        <p className="pcp-eyebrow">Service details</p>
        <h2>{deepDive.heading}</h2>
        <div className="pcp-prose">
          {deepDive.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function PageLinks({ page }: { page: SeoPage }) {
  const pillar = pillarFor(page);
  const cityLinks = cityPagesForPillar(pillar);
  const siblingLinks = sameCityPages(page);
  const supportLinks = supportCityLinks(page, 5);

  if (page.pageType === "Service Pillar") {
    const links = cityLinks.length ? cityLinks : supportLinks;
    return (
      <section className="pcp-detail">
        <h2>{buildH1(page)} By City</h2>
        <p>
          Pick your city below and you get the same {serviceTopicLabel(page).toLowerCase()} work, sized and scheduled
          around your local site.
        </p>
        <div className="pcp-grid pcp-grid-4">
          {links.map((item) => (
            <Link className="pcp-chip" key={item.pageSlug} href={toPath(item.pageSlug)}>
              {anchorText(item)}
            </Link>
          ))}
        </div>
      </section>
    );
  }

  if (isCityPage(page)) {
    return (
      <section className="pcp-detail">
        <h2>Related Local Work</h2>
        <div className="pcp-link-panels">
          <Link className="pcp-card pcp-card-link" href={toPath(pillar.pageSlug)}>
            <span>Parent service</span>
            <h3>{pillarAnchor(pillar)}</h3>
            <p>See how your {serviceTopicLabel(pillar).toLowerCase()} visit is set up and quoted.</p>
          </Link>
          {siblingLinks.slice(0, 5).map((item) => (
            <Link className="pcp-card pcp-card-link" key={item.pageSlug} href={toPath(item.pageSlug)}>
              <span>Same city</span>
              <h3>{anchorText(item)}</h3>
              <p>Add {anchorText(item).toLowerCase()} to the same local account.</p>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="pcp-detail">
      <h2>Related Service And City Pages</h2>
      <div className="pcp-link-panels">
        <Link className="pcp-card pcp-card-link" href={toPath(pillar.pageSlug)}>
          <span>Recommended service</span>
          <h3>{pillarAnchor(pillar)}</h3>
          <p>See the full {serviceTopicLabel(pillar).toLowerCase()} service and how a visit works.</p>
        </Link>
        {supportLinks.slice(0, 5).map((item) => (
          <Link className="pcp-card pcp-card-link" key={item.pageSlug} href={toPath(item.pageSlug)}>
            <span>City route</span>
            <h3>{anchorText(item)}</h3>
            <p>Book {anchorText(item).toLowerCase()} if your site is in that area.</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function DynamicSeoPage({ params }: Props) {
  const { slug } = await params;
  const page = bySlug(slug);
  const faqs = faqsFor(page);
  const takeaways = keyTakeaways(page);
  const hero = heroImageFor(page);
  const secondary = secondaryImageFor(page);
  const serviceSchema = cityServiceSchema(page);
  const schema = serviceSchema
    ? [pageBreadcrumb(page), faqSchema(page), ...serviceSchema]
    : [pageBreadcrumb(page), faqSchema(page)];

  return (
    <main className="pcp-main pcp-page">
      <JsonLd data={schema} />
      <div className="pcp-wrap">
        <Breadcrumbs page={page} />
      </div>

      <section className="pcp-wrap pcp-page-head pcp-split pcp-split-media">
        <div>
          <p className="pcp-kicker">{page.pageType}</p>
          <h1>{buildH1(page)}</h1>
          <p>{introText(page)}</p>
          <div className="pcp-actions">
            <a className="pcp-call pcp-call-large" href={`tel:${PHONE_E164}`}>
              Call {PHONE_DISPLAY}
            </a>
            <Link className="pcp-secondary" href="/services">
              Browse All Services
            </Link>
          </div>
        </div>
        <div className="pcp-media-frame">
          <Image
            src={hero.image.src}
            alt={hero.alt}
            width={hero.image.width}
            height={hero.image.height}
            priority
            sizes="(max-width: 1020px) 100vw, 46vw"
            className="pcp-media-image"
          />
        </div>
      </section>

      <div className="pcp-wrap">
        <EmergencyBanner page={page} />
      </div>

      <LocalFacts page={page} />

      <section className="pcp-section pcp-band">
        <div className="pcp-wrap pcp-split">
          <div>
            <p className="pcp-eyebrow">Getting started</p>
            <h2>What We Sort Out On Your First Call</h2>
          </div>
          <p>{planningText(page)}</p>
        </div>
      </section>

      <section className="pcp-section">
        <div className="pcp-wrap pcp-split pcp-split-media pcp-split-reverse">
          <div className="pcp-media-frame pcp-media-frame-small">
            <Image
              src={secondary.image.src}
              alt={secondary.alt}
              width={secondary.image.width}
              height={secondary.image.height}
              loading="lazy"
              sizes="(max-width: 1020px) 100vw, 40vw"
              className="pcp-media-image"
            />
          </div>
          <div>
            <h2>How A Visit Works</h2>
            <div className="pcp-timeline">
              {processSteps(page).map((step) => (
                <article className="pcp-step" key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pcp-section">
        <div className="pcp-wrap pcp-split">
          <div>
            <p className="pcp-eyebrow">Before you call</p>
            <h2>What You Will Sort Out Before You Call</h2>
          </div>
          <ul className="pcp-checks">
            {takeaways.map((item) => (
              <li key={item.slice(0, 40)}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <DeepDive page={page} />

      <div className="pcp-wrap">
        <PageLinks page={page} />
      </div>

      <section className="pcp-section pcp-band">
        <div className="pcp-wrap">
          <h2>Common Questions</h2>
          <div className="pcp-grid pcp-grid-3">
            {faqs.map((faq) => (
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
