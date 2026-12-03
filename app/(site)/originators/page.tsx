import type { Metadata } from "next";
import { EmailButton } from "@/components/site/EmailButton";
import { CtaBand } from "@/components/site/CtaBand";
import { Hero, HeroAction } from "@/components/site/Hero";
import { RuledPanel } from "@/components/site/RuledPanel";
import { Kicker, Section, SectionHeader, Split } from "@/components/site/Section";
import { StepRail } from "@/components/site/StepRail";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Originators | Digital Collateral Corporation",
  description:
    "For firms that make Bitcoin-backed loans: sell eligible loans to DCC, free your balance sheet to keep lending, and reach institutional capital through pooling.",
};

/** /originators: for firms that make Bitcoin-backed loans, which DCC buys. */
export default function OriginatorsPage() {
  return (
    <>
      <Hero
        kicker="For originators of Bitcoin-backed loans"
        title="Sell your loans to DCC and keep lending"
        long
        aside={
          <RuledPanel
            title="What DCC offers originators"
            rows={[
              {
                term: "Capital to lend again",
                description:
                  "DCC buys eligible loans, so capital tied up in loans you already hold can fund new ones.",
              },
              {
                term: "Access to institutional capital",
                description:
                  "DCC pools your loans with other originators’ and sells them to institutions, without you structuring a deal of your own.",
              },
              {
                term: "One clear standard",
                description:
                  "One set of requirements for loan terms, collateral, servicing and reporting, so you know in advance which loans qualify.",
              },
            ]}
          />
        }
      >
        <p className="dcc-lede">
          DCC buys eligible Bitcoin-backed loans from the firms that originate them. Your capital
          comes back off your balance sheet and goes into new loans.
        </p>
        <p className="dcc-body">
          Sell eligible loans you already hold, or sell future loans as you write them to the DCC
          standard.
        </p>
        <HeroAction>
          <EmailButton subject={CTA.originators.subject}>{CTA.originators.label}</EmailButton>
        </HeroAction>
      </Hero>

      <Section id="how" tone="alt">
        <SectionHeader
          kicker="01 &mdash; How it works"
          title="From a first conversation to selling your loans"
        />
        <StepRail
          label="Three stages"
          steps={[
            {
              actor: "You and DCC",
              title: "Initial conversation",
              body: "Your loan book, how you originate, and whether to start with existing loans, future loans or both.",
              footnote: "No loan data needed",
            },
            {
              actor: "DCC reviews",
              title: "Review of loans and operations",
              body: "DCC checks your loans and processes against the standard, across the five areas below.",
              footnote: "Loan tape and documentation",
            },
            {
              actor: "Eligible loans",
              title: "DCC buys the loans",
              body: "Eligible loans are sold to DCC, then pooled with loans from other originators for institutional buyers.",
              footnote: "Capital returns to you",
            },
          ]}
        />
        <div className="dcc-after">
          <EmailButton subject={CTA.originators.subject} showAddress={false}>
            {CTA.originators.label}
          </EmailButton>
          <p className="dcc-body">A first conversation needs no loan data or documentation.</p>
        </div>
      </Section>

      <Section id="review">
        <Split
          left={
            <>
              <Kicker>02 &mdash; The review</Kicker>
              <h2 className="dcc-h2">What DCC reviews</h2>
              <p className="dcc-body">
                The review tells you which of your loans meet the standard, and what would need to
                change for the rest.
              </p>
              <div className="dcc-note">
                <p className="dcc-kicker">Your ongoing role</p>
                <p className="dcc-body">
                  Depends on the transaction and the agreed servicing arrangements.
                </p>
              </div>
            </>
          }
          right={
            <RuledPanel
              title="Five review areas"
              wide
              rows={[
                {
                  term: "Loan terms",
                  description: "Rates, maturities, loan-to-value limits and margin call terms.",
                },
                {
                  term: "Collateral and custody",
                  description: "Where the bitcoin is held, who controls it and how it is verified.",
                },
                {
                  term: "Servicing",
                  description:
                    "How you collect payments, monitor loan-to-value and handle margin calls and liquidations.",
                },
                {
                  term: "Reporting",
                  description: "The loan-level data you keep and how often you can provide it.",
                },
                {
                  term: "Transfer rights",
                  description: "Whether your loan agreements allow the loans to be sold to DCC.",
                },
              ]}
            />
          }
        />
      </Section>

      <CtaBand
        kicker="Next step"
        title="Start with a conversation."
        action={CTA.originators.label}
        subject={CTA.originators.subject}
      >
        This email starts a conversation about selling your loans to DCC. Any sale is subject to
        review and agreement.
      </CtaBand>
    </>
  );
}
