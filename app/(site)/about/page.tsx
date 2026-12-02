import type { Metadata } from "next";
import { AudienceRail } from "@/components/site/AudienceRail";
import { CardGrid } from "@/components/site/CardGrid";
import { CtaBand } from "@/components/site/CtaBand";
import { keepHyphenated } from "@/components/site/text";
import { Hero } from "@/components/site/Hero";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { RuledPanel } from "@/components/site/RuledPanel";
import { Kicker, Section, SectionHeader, Split } from "@/components/site/Section";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Digital Collateral Corporation",
  description:
    "Why Bitcoin-backed credit needs a common standard, what DCC is building and how it works.",
};

const CHAPTERS = [
  { id: "problem", title: "The problem" },
  { id: "building", title: "What DCC is building" },
  { id: "how", title: "How it works" },
  { id: "principle", title: "The principle" },
];

/** /about: the company narrative, for investors and anyone evaluating DCC. */
export default function AboutPage() {
  return (
    <>
      <Hero
        kicker="About DCC"
        title="Why Bitcoin-backed credit needs a common standard"
        long
        aside={
          <nav className="dcc-index" aria-label="On this page">
            <p className="dcc-kicker dcc-index__title">Contents</p>
            <ol className="dcc-index__list">
              {CHAPTERS.map((chapter, index) => (
                <li key={chapter.id}>
                  <a href={`#${chapter.id}`} className="dcc-index__link">
                    <span className="dcc-num" aria-hidden="true">
                      0{index + 1}
                    </span>
                    {chapter.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      >
        <p className="dcc-lede">
          DCC is building a common standard for loans secured by bitcoin, and infrastructure for
          pooling eligible loans from multiple originators into securities for institutions.
        </p>
        <p className="dcc-body">
          Originators write Bitcoin-backed loans on their own terms. Without a shared standard those
          loans cannot be pooled, and institutional capital cannot reach them.
        </p>
      </Hero>

      <Section id="problem">
        <Split
          left={
            <>
              <Kicker>01 &mdash; The problem</Kicker>
              <h2 className="dcc-h2">
                {keepHyphenated("Bitcoin-backed lending is structurally capital-inefficient.")}
              </h2>
            </>
          }
          right={
            <>
              <p className="dcc-body dcc-body--lg">
                With no secondary market, originators hold every loan they write on their own
                balance sheet until it is repaid. Capital that could fund new loans stays tied up in
                existing ones, so each firm lends only as much as its balance sheet allows, and the
                cost of capital stays high.
              </p>
              <p className="dcc-body dcc-body--lg">
                Pooling loans and selling them on would release that capital. But loans written on
                each originator&rsquo;s own terms, with collateral held and reported in its own way,
                cannot be assessed together. A shared standard is the missing piece, and no single
                originator can set one for the others.
              </p>
              <RuledPanel
                title="Three consequences"
                rows={[
                  {
                    term: "Few options",
                    description:
                      "People who borrow against bitcoin have few options, and today’s market structure supports little beyond simple collateralised loans.",
                  },
                  {
                    term: "Costly capital",
                    description:
                      "Smaller and mid-tier originators are locked out of cheaper capital. The fixed costs of structuring and reporting do not amortise over their volume.",
                  },
                  {
                    term: "Capital out of reach",
                    description:
                      "Institutional capital cannot reach the asset. Many institutions can hold securities and cannot hold bespoke whole loans.",
                  },
                ]}
              />
            </>
          }
        />
      </Section>

      <Section id="building" tone="alt">
        <SectionHeader
          kicker="02 &mdash; What DCC is building"
          title="A standard, and the infrastructure to pool to it."
        />
        <CardGrid
          cards={[
            {
              marker: "01",
              title: "The common standard",
              body: "Requirements for origination, servicing, collateral management and reporting that make loans from different originators consistent enough to pool.",
            },
            {
              marker: "02",
              title: "Pooling and securitisation infrastructure",
              body: "Places eligible loans from different originators in a pool and issues securities backed by that pool to institutions.",
            },
            {
              marker: "03",
              title: "The warehouse",
              body: "DCC buys eligible loans from originators and holds them until they are pooled.",
            },
          ]}
        />
      </Section>

      <Section id="how">
        <SectionHeader
          kicker="03 &mdash; How it works"
          title="From origination to institutional buyers, step by step."
        />
        <ProcessTimeline
          label="The process in five steps"
          steps={[
            {
              title: "Origination",
              description: "An originator makes a loan secured by bitcoin, to the common standard.",
            },
            {
              title: "Purchase",
              description:
                "DCC buys eligible loans from originators.",
            },
            {
              title: "Pooling",
              description: "Eligible loans from different originators are grouped into a pool.",
            },
            {
              title: "Issuance",
              description: "Notes backed by the pool are issued.",
            },
            {
              title: "Placement",
              description: "Institutional buyers evaluate the pool and buy the notes.",
            },
          ]}
        />
      </Section>

      <Section id="principle" tone="dark">
        <Kicker>04 &mdash; The principle</Kicker>
        <h2 className="dcc-display dcc-display--statement">
          DCC originates no loans and allocates no capital.
        </h2>
        <p className="dcc-statement__text">
          It cannot tilt the standard toward its own book, because it has no book. Neutrality is
          built into the structure, which is what lets every originator and every capital source
          rely on it.
        </p>
      </Section>

      <Section id="routes" tone="alt">
        <Kicker>Find your route</Kicker>
        <AudienceRail label="Pages for each audience" compact />
      </Section>

      <CtaBand
        kicker="Contact"
        title="Get in touch."
        action={CTA.general.label}
        subject={CTA.general.subject}
      >
        For questions about the company, the standard or the structure, including from
        investors, write to DCC.
      </CtaBand>
    </>
  );
}
