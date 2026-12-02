import type { Metadata } from "next";
import { ButtonLink } from "@/components/site/Button";
import { CtaBand } from "@/components/site/CtaBand";
import { Hero, HeroAction } from "@/components/site/Hero";
import { RuledPanel } from "@/components/site/RuledPanel";
import { Kicker, Section, SectionHeader, Split } from "@/components/site/Section";
import { StepRail } from "@/components/site/StepRail";
import { CTA, mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Borrowers | Digital Collateral Corporation",
  description:
    "For loan originators: a common standard for Bitcoin-backed loans, a way to assess which loans are eligible for pooling, and how to start a conversation about your portfolio.",
};

/** /borrowers: for loan originators DCC would buy loans from. */
export default function BorrowersPage() {
  return (
    <>
      <Hero
        kicker="For loan originators"
        title="A capital markets path for Bitcoin-backed loans"
        long
        aside={
          <RuledPanel
            title="What DCC contributes"
            rows={[
              {
                term: "A common standard",
                description:
                  "One set of requirements for loan terms, collateral and custody, servicing and reporting.",
              },
              {
                term: "An eligibility assessment",
                description: "A consistent way to check loans against the standard.",
              },
              {
                term: "A proposed pooling route",
                description:
                  "A path for eligible loans to be pooled into securities for institutions.",
              },
            ]}
          />
        }
      >
        <p className="dcc-lede">
          DCC is developing a common standard for loans secured by bitcoin, and a way to assess
          which of the loans you originate are eligible for pooling.
        </p>
        <p className="dcc-body">
          Start with a conversation about selling eligible existing loans, or originating future
          loans to the standard.
        </p>
        <HeroAction note="Opens an email to DCC. No loan data is needed to start.">
          <ButtonLink href={mailto(CTA.borrowers.subject)}>{CTA.borrowers.label}</ButtonLink>
        </HeroAction>
      </Hero>

      <Section id="next" tone="alt">
        <SectionHeader
          kicker="01 &mdash; What happens next"
          title="From a first conversation to a pooling pathway"
          aside="Each stage depends on the one before. Any sale or funding is subject to review and agreement."
        />
        <StepRail
          label="Three stages"
          steps={[
            { actor: "Originator and DCC", title: "Initial product discussion" },
            { actor: "DCC reviews", title: "Review of loans and operating processes" },
            { actor: "If loans are eligible", title: "Sale or pooling pathway", proposed: true },
          ]}
        />
        <div className="dcc-after">
          <ButtonLink href={mailto(CTA.borrowers.subject)}>{CTA.borrowers.label}</ButtonLink>
          <p className="dcc-body">
            A first conversation needs no loan data or documentation.
          </p>
        </div>
      </Section>

      <Section id="review">
        <Split
          left={
            <>
              <Kicker>02 &mdash; The review</Kicker>
              <h2 className="dcc-h2">What DCC reviews</h2>
              <div className="dcc-note">
                <p className="dcc-kicker">The originator&rsquo;s ongoing role</p>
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
                { term: "Loan terms" },
                { term: "Collateral and custody arrangements" },
                { term: "Servicing" },
                { term: "Reporting" },
                { term: "Transfer rights" },
              ]}
            />
          }
        />
      </Section>

      <CtaBand
        kicker="Next step"
        title="Start with a conversation."
        action={CTA.borrowers.label}
        subject={CTA.borrowers.subject}
      >
        This email starts a general conversation about your loans. Any sale or funding is subject
        to review and agreement.
      </CtaBand>
    </>
  );
}
