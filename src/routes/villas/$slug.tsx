import { createFileRoute, Link } from "@tanstack/react-router";
import { AreaPlan } from "@/components/area-plan";
import { SiteFrame } from "@/components/site-frame";
import { getVilla } from "@/data/site";

export const Route = createFileRoute("/villas/$slug")({
  head: ({ params }) => {
    const villa = getVilla(params.slug);
    const name = villa?.name ?? "House";
    return {
      meta: [
        { title: `${name} — Dynalite Consulting` },
        {
          name: "description",
          content: villa?.line ?? "A worked example of a Dynalite programme for a private house.",
        },
      ],
    };
  },
  component: VillaPage,
});

function VillaPage() {
  const { slug } = Route.useParams();
  const villa = getVilla(slug);

  if (!villa) {
    return (
      <SiteFrame>
        <section className="page">
          <h1>Not one of the three</h1>
          <p>The studies are Cliff House, Cove House, and Terrace House.</p>
          <Link className="button" to="/villas">
            Houses
          </Link>
        </section>
      </SiteFrame>
    );
  }

  return (
    <SiteFrame>
      <img className="page-hero" src={villa.image} alt={villa.imageAlt} />
      <section className="section">
        <p className="kicker">{villa.kicker}</p>
        <h1>{villa.name}</h1>
        <p>{villa.line}</p>
      </section>
      <dl className="facts">
        {villa.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="split">
        <div className="prose">
          {villa.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="actions">
            <Link className="button" to="/contact" search={{ house: villa.slug }}>
              Ask about a house like this
            </Link>
            <Link className="button ghost" to="/setup">
              Setup list
            </Link>
          </div>
        </div>
        <figure className="host">
          <img src={villa.second} alt={villa.secondAlt} />
          <figcaption>Part of the same study. Light first, then the button.</figcaption>
        </figure>
      </div>
      <figure>
        <AreaPlan areas={villa.areas} label={`${villa.name} lighting area plan`} />
        <figcaption>
          Area plan for the programme. Boxes are control areas, not a measured survey. Dimensions are not
          implied.
        </figcaption>
      </figure>
      <p className="section">
        <Link to="/villas">All three houses</Link>
      </p>
    </SiteFrame>
  );
}
