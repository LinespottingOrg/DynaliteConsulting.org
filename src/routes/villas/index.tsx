import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { villas } from "@/data/site";

export const Route = createFileRoute("/villas/")({
  head: () => ({
    meta: [
      { title: "Houses — Dynalite Consulting" },
      {
        name: "description",
        content: "Three worked examples of a Dynalite programme: Cliff House, Cove House, and Terrace House.",
      },
    ],
  }),
  component: Villas,
});

function Villas() {
  return (
    <SiteFrame>
      <section className="page">
        <p className="kicker">Worked examples</p>
        <h1>Three finished programmes</h1>
        <p>
          Each house is shown the way the reference shows a finished house: one photograph, the facts of the
          job, and the area plan the programme is built on. These are studies, not client claims.
        </p>
        <div className="villa-grid">
          {villas.map((villa) => (
            <Link key={villa.slug} className="villa-card" to="/villas/$slug" params={{ slug: villa.slug }}>
              <img src={villa.image} alt={villa.imageAlt} />
              <p className="kicker">{villa.kicker}</p>
              <h2>{villa.name}</h2>
              <p>{villa.line}</p>
            </Link>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
