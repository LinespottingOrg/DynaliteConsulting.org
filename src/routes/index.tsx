import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { villas } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dynalite Consulting — programming for luxury villas" },
      {
        name: "description",
        content:
          "Independent programming of Signify Dynalite for private houses. Fifteen years of software. Three worked examples.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteFrame>
      <section className="lead">
        <div className="lead-main">
          <img
            className="lead-photo"
            src="/images/cliff.jpg"
            alt="A cliff villa at blue hour, rooms warm, pool still"
          />
          <div className="lead-copy">
            <p className="kicker">Signify Dynalite</p>
            <h1>Programming for luxury villas</h1>
            <p>Scenes, schedules, and a job file the house can live with.</p>
            <Link className="button" to="/villas">
              Three house studies
            </Link>
          </div>
        </div>
        <img className="lead-side" src="/images/keypad.jpg" alt="A bronze keypad set into limestone" />
      </section>
      <section className="intro">
        <p>The light in a private house is a programme.</p>
        <p>Fifteen years of software, written for villas rather than floor plates.</p>
      </section>
      <section>
        <p className="kicker">From the reference</p>
        <h2>Three houses, set up</h2>
        <p>
          Cliff, cove, and terrace — the same three quiet studies as on the reference site, retold as lighting
          programmes.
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
      <section className="intro">
        <p>A house is set up in a known order. Brief, survey, map, programme, prove, handover.</p>
        <p>
          <Link to="/faq">Questions</Link>
          {" · "}
          <Link to="/setup">The setup list</Link>
          {" · "}
          <Link to="/practice">The practice</Link>
        </p>
      </section>
    </SiteFrame>
  );
}
