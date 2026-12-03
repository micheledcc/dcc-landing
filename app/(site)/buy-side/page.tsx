import type { Metadata } from "next";
import { CardGrid, type Card } from "@/components/site/CardGrid";
import { CtaBand } from "@/components/site/CtaBand";
import { EmailButton } from "@/components/site/EmailButton";
import { Hero, HeroAction } from "@/components/site/Hero";
import { PoolDiagram } from "@/components/site/PoolDiagram";
import { RuledPanel } from "@/components/site/RuledPanel";
import { Section, SectionHeader } from "@/components/site/Section";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Institutional Buyers | Digital Collateral Corporation",
  description:
    "For structured-credit investors: how DCC standardises Bitcoin-backed loans from multiple originators so institutions can evaluate them as a pool.",
};

const DILIGENCE: Card[] = [
  {
    marker: "01",
    title: "Eligibility and loan data",
    body: "What a loan must meet to enter the pool, and the data you receive on every loan in it.",
    points: [
      "Eligibility criteria and how each loan is tested against them",
      "Loan-to-value at origination and through the life of the loan",
      "Loan-level data in one format across every originator",
      "Originator track record and loan performance history",
    ],
  },
  {
    marker: "02",
    title: "Collateral custody and control",
    body: "Where the bitcoin securing each loan is held, and who can move it.",
    points: [
      "Custodians and how collateral is held for each loan",
      "Key control and the authorisations needed to move collateral",
      "Segregation from originator and custodian assets",
      "How collateral is verified and reported",
    ],
  },
  {
    marker: "03",
    title: "Servicing and cash flows",
    body: "How payments on the loans are collected and how they reach noteholders.",
    points: [
      "Who services the loans and how servicing is overseen",
      "Collection of interest and principal",
      "How repayments flow from the pool to payments on the notes",
      "What investors receive in reporting, and how often",
    ],
  },
  {
    marker: "04",
    title: "Protections in downside scenarios",
    body: "What happens when the bitcoin price falls, a borrower defaults or a counterparty fails.",
    points: [
      "Margin calls and liquidation as loan-to-value rises",
      "Recoveries from collateral after a default",
      "Replacement of a servicer or custodian",
      "How losses are allocated across the notes",
    ],
  },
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
                term: "Notes backed by the pool",
                description:
                  "Repayments on the loans, and recoveries from their bitcoin collateral, support payments on the notes.",
              },
            ]}
          />
        }
      >
        <p className="dcc-lede">
          DCC standardises loans from multiple originators, so institutions can evaluate them as a
          pool and understand how the loans and collateral support the notes.
        </p>
        <HeroAction>
          <EmailButton subject={CTA.buySide.subject}>{CTA.buySide.label}</EmailButton>
        </HeroAction>
      </Hero>

      <Section id="structure" tone="alt">
        <SectionHeader
          kicker="01 &mdash; The structure"
          title="How loans and collateral support the notes"
        />
        <PoolDiagram />
        <ol className="dcc-sr-only" aria-label="The structure in words">
          <li>
            Loans secured by bitcoin, from multiple originators and written to a common standard,
            enter a pool.
          </li>
          <li>Repayments on the pooled loans support payments on the notes.</li>
          <li>Institutions evaluate the pool and the notes.</li>
          <li>
            If a loan is not repaid, recoveries from its bitcoin collateral also support the notes.
          </li>
        </ol>
      </Section>

      <Section id="diligence">
        <SectionHeader kicker="02 &mdash; Diligence" title="What a briefing covers" />
        <CardGrid columns={2} cards={DILIGENCE} />
      </Section>

      <CtaBand
        kicker="Institutional briefing"
        title="Discuss the structure and your mandate."
        action={CTA.buySide.label}
        subject={CTA.buySide.subject}
      >
        A briefing is a conversation about the structure and what your mandate would need from it.
        It is informational only.
      </CtaBand>
    </>
  );
}
