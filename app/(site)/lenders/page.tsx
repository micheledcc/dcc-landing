import type { Metadata } from "next";
import { ButtonLink } from "@/components/site/Button";
import { CardGrid } from "@/components/site/CardGrid";
import { CtaBand } from "@/components/site/CtaBand";
import { Hero, HeroAction } from "@/components/site/Hero";
import { RuledPanel } from "@/components/site/RuledPanel";
import { Section, SectionHeader } from "@/components/site/Section";
import { CTA, mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lenders | Digital Collateral Corporation",
  description:
    "For providers of warehouse credit: deploy capital at scale across Bitcoin-backed loans from many originators, written to one standard.",
};

/** /lenders: for providers of warehouse credit. */
export default function LendersPage() {
  return (
    <>
      <Hero
        kicker="For warehouse lenders"
        title="Warehouse credit for standardised Bitcoin-backed loans"
        long
        aside={
          <RuledPanel
            title="What a lender gets"
            rows={[
              {
                term: "Scale",
                description: "Exposure to loans from many originators through one facility.",
              },
              {
                term: "One standard",
                description: "Every eligible loan meets the same requirements.",
              },
              {
                term: "Consistent reporting",
                description: "Loan-level information in one format, across originators.",
              },
            ]}
          />
        }
      >
        <p className="dcc-lede">
          Deploy capital at scale into Bitcoin-backed loans from many originators, without building
          a relationship with each one.
        </p>
        <HeroAction note="Starts a general conversation by email.">
          <ButtonLink href={mailto(CTA.lenders.subject)}>{CTA.lenders.label}</ButtonLink>
        </HeroAction>
      </Hero>

      <Section id="standard" tone="alt">
        <SectionHeader
          kicker="01 &mdash; The standard"
          title="Every loan in the facility is written to one standard."
          aside="Detail on each is shared in conversation."
        />
        <CardGrid
          columns={4}
          cards={[
            { marker: "01", title: "Eligibility" },
            { marker: "02", title: "Collateral and custody" },
            { marker: "03", title: "Servicing" },
            { marker: "04", title: "Reporting" },
          ]}
        />
      </Section>

      <CtaBand
        kicker="Warehouse credit"
        title="Start a conversation about the warehouse."
        action={CTA.lenders.label}
        subject={CTA.lenders.subject}
      >
        This email starts a general conversation. Facility terms are set by agreement.
      </CtaBand>
    </>
  );
}
