import type { Metadata } from "next";
import { ButtonLink } from "@/components/site/Button";
import { CardGrid } from "@/components/site/CardGrid";
import { CtaBand } from "@/components/site/CtaBand";
import { Hero, HeroAction } from "@/components/site/Hero";
import { PoolDiagram } from "@/components/site/PoolDiagram";
import { RuledPanel } from "@/components/site/RuledPanel";
import { Section, SectionHeader } from "@/components/site/Section";
import { CTA, mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Institutional Buyers | Digital Collateral Corporation",
  description:
    "For structured-credit investors: how DCC is designing a way to standardise Bitcoin-backed loans from multiple originators so institutions can evaluate them as a pool.",
};

const DILIGENCE = [
  "Eligibility and loan data",
  "Collateral custody and control",
  "Servicing and cash flows",
  "Protections in downside scenarios",
];

/** /buy-side: for institutions evaluating securities backed by pools of loans. */
export default function BuySidePage() {
  return (
    <>
      <Hero
        kicker="For institutional buyers"
        title="A structured-credit framework for Bitcoin-backed lending"
        long
        aside={
          <RuledPanel
            title="At a glance"
            wide
            rows={[
              {
                term: "Many originators, one standard",
                description: "Loans from different originators follow the same requirements.",
              },
              {
                term: "Evaluated as a pool",
                description: "Eligible loans are assessed together, on consistent loan data.",
              },
              {
                term: "Proposed notes",
                description:
                  "Nothing on this page is an offer of securities.",
              },
            ]}
          />
        }
      >
        <p className="dcc-lede">
          DCC is designing a way to standardise loans from multiple originators, so institutions
          can evaluate them as a pool and understand how the loans and collateral support proposed
          notes.
        </p>
        <HeroAction note="For a conversation about the structure and your mandate.">
          <ButtonLink href={mailto(CTA.buySide.subject)}>{CTA.buySide.label}</ButtonLink>
        </HeroAction>
      </Hero>

      <Section id="structure" tone="alt">
        <SectionHeader
          kicker="01 &mdash; The proposed structure"
          title="How loans and collateral could support the notes"
          aside="Illustrative. The structure is proposed."
        />
        <PoolDiagram />
        <ol className="dcc-sr-only" aria-label="The structure in words">
          <li>
            Loans secured by bitcoin, from multiple originators and written to a common standard,
            enter a pool.
          </li>
          <li>Repayments on the pooled loans could support payments on the proposed notes.</li>
          <li>Institutions evaluate the pool and the proposed notes.</li>
          <li>
            If a loan is not repaid, any recoveries from its bitcoin collateral could also support
            the notes.
          </li>
        </ol>
      </Section>

      <Section id="diligence">
        <SectionHeader
          kicker="02 &mdash; Diligence"
          title="What a briefing covers"
          aside="The same answers apply across every originator in the pool."
        />
        <CardGrid
          columns={2}
          cards={DILIGENCE.map((title, index) => ({ marker: `0${index + 1}`, title }))}
        />
      </Section>

      <CtaBand
        kicker="Institutional briefing"
        title="Discuss the structure and your mandate."
        action={CTA.buySide.label}
        subject={CTA.buySide.subject}
      >
        A briefing is a conversation about the proposed structure and what your mandate would
        need from it. It is informational only.
      </CtaBand>
    </>
  );
}
