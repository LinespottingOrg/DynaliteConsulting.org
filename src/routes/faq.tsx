import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { faqSchema, faqs } from "@/data/faq";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Questions — Dynalite Consulting" },
      {
        name: "description",
        content:
          "Plain answers about Signify Dynalite for private houses: scenes, DALI, commissioning, pathways, and who keeps the job. No software code.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqSchema()),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <SiteFrame>
      <section className="page">
        <p className="kicker">Questions</p>
        <h1>What the system is</h1>
        <p>
          Short answers first, then the detail. Drawn from Signify Dynalite’s public materials and written for
          a house, not a manual. There is no code on this page.
        </p>
        <div className="faq-list">
          {faqs.map((faq) => (
            <article key={faq.question} className="faq-item">
              <h2>{faq.question}</h2>
              <p className="faq-answer">{faq.answer}</p>
              <p>{faq.detail}</p>
            </article>
          ))}
        </div>
        <p className="fine">
          Sources: the Dynalite System Builder quick start and DALI notes at{" "}
          <a href="https://docs.dynalite.com/system-builder/latest/quick_start.html">docs.dynalite.com</a>, the
          Control app note at{" "}
          <a href="https://support.dynalite.com/lighting-controls/software-apps/philips-dynalite-control-app">
            support.dynalite.com
          </a>
          , and Signify’s rename of 17 February 2026. Product behaviour belongs to Signify. This page is a
          reading of those public pages, not a substitute for them.
        </p>
        <div className="actions">
          <Link className="button" to="/contact">
            Ask about a house
          </Link>
          <Link className="button ghost" to="/practice">
            The practice
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
