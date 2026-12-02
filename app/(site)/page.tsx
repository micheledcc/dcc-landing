import type { Metadata } from "next";
import { AudienceRail } from "@/components/site/AudienceRail";
import { ButtonLink } from "@/components/site/Button";
import { CtaBand } from "@/components/site/CtaBand";
import { Hero } from "@/components/site/Hero";
import { RuledPanel } from "@/components/site/RuledPanel";
import { Kicker, Section, SectionHeader, Split } from "@/components/site/Section";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Digital Collateral Corporation | A common standard for Bitcoin-backed credit",
  description:
    "DCC is building a common standard for loans secured by bitcoin, and a way for eligible loans from different originators to be pooled into securities for institutions.",
};

export default function HomePage() {
  return (
    <>
      <Hero
        kicker="Infrastructure for Bitcoin-backed credit"
        title="A common standard for Bitcoin-backed credit"
        below={
          <>
            <AudienceRail />
            <p className="dcc-hero__more">
              <ButtonLink href="/#overview" variant="secondary">
                Company overview <span aria-hidden="true">&darr;</span>
              </ButtonLink>
            </p>
          </>
        }
      >
        <p className="dcc-lede">
          DCC is building a way for eligible loans from different originators to be pooled into
          securities for institutions.
        </p>
      </Hero>

      <Section id="overview">
        <Split
          left={
            <>
              <Kicker>01 &mdash; Company overview</Kicker>
              <h2 className="dcc-h2">
                Originators make the loans. DCC builds the standard that lets them be pooled.
              </h2>
            </>
          }
          right={
            <>
              <p className="dcc-body dcc-body--lg">
                Loans secured by bitcoin are written by many originators, each on its own terms.
                DCC develops a common standard for those loans, and the infrastructure for pooling
                eligible loans and issuing securities backed by them.
              </p>
              <RuledPanel
                title="Who does what"
                rows={[
                  {
                    term: "Originators",
                    description:
                      "Make loans secured by bitcoin and agree the terms with their customers.",
                  },
                  {
                    term: "DCC",
                    description:
                      "Develops the standard and the pooling and securitisation infrastructure.",
                  },
                  {
                    term: "Institutions",
                    description: "Buy securities backed by pools of high quality liquid loans.",
                  },
                ]}
              />
            </>
          }
        />
      </Section>

      <Section id="principle" tone="dark">
        <Kicker>02 &mdash; The principle</Kicker>
        <h2 className="dcc-display dcc-display--statement">
          DCC originates no loans and allocates no capital.
        </h2>
        <p className="dcc-statement__text">
          It cannot tilt the standard toward its own book, because it has no book. Neutrality is
          built into the structure, which is what lets every originator and every capital source
          rely on it.
        </p>
        <p className="dcc-statement__more">
          <ButtonLink href="/about" variant="secondary">
            About DCC <span aria-hidden="true">&rarr;</span>
          </ButtonLink>
        </p>
      </Section>

      <CtaBand
        id="contact"
        kicker="Contact"
        title="Get in touch."
        action={CTA.general.label}
        subject={CTA.general.subject}
      >
        Reach out to discuss the standard, the structure, and where it fits your lending,
        your origination or your mandate.
      </CtaBand>
    </>
  );
}
