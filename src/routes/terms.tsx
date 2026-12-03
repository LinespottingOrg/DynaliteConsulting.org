import { createFileRoute } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms — Dynalite Consulting" },
      { name: "description", content: "Terms for the Dynalite Consulting site and its worked examples." },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <SiteFrame>
      <section className="page prose">
        <h1>Terms</h1>
        <p>
          Dynalite Consulting is an independent programming studio. Signify, Philips, and Dynalite are names
          of their owners. This site is not published by them and does not claim a partner status.
        </p>
        <p>
          Cliff House, Cove House, and Terrace House are worked examples. They follow the manner of the house
          studies at marijana.pages.dev. They are not properties for sale, and they are not a statement that a
          named client commissioned that exact job.
        </p>
        <p>
          A programme is scoped in writing before work starts. The enquiry form on this site keeps a note in
          your browser and does not, by itself, form a contract.
        </p>
      </section>
    </SiteFrame>
  );
}
