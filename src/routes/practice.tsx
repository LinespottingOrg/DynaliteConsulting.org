import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { services } from "@/data/site";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "Practice — Dynalite Consulting" },
      {
        name: "description",
        content:
          "What the studio programmes: Signify Dynalite job files, DALI, scenes, schedules, and handover for private houses.",
      },
    ],
  }),
  component: Practice,
});

function Practice() {
  return (
    <SiteFrame>
      <section className="page">
        <p className="kicker">The work</p>
        <h1>Software, for a house</h1>
        <p>
          Dynalite is a lighting control system with a job file at the centre. Areas, channels, presets,
          ramps, schedules, joins, and the logic that decides who wins when a sensor and a person disagree.
          That file is the practice.
        </p>
        <p>
          The platform is Signify Dynalite — the same system long known as Philips Dynalite. The name moved.
          The job file did not. This studio is independent. It is not a reseller page and it does not borrow
          a partner badge.
        </p>
      </section>
      <img className="page-hero" src="/images/interior.jpg" alt="Layered evening light in a living room" />
      <section className="section">
        <p className="kicker">What is offered</p>
        <h2>Programming, and the knowledge around it</h2>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.title}>
              <strong>{service.title}</strong>
              <span>{service.text}</span>
            </li>
          ))}
        </ul>
        <div className="actions">
          <Link className="button" to="/setup">
            Open the setup list
          </Link>
          <Link className="button ghost" to="/contact">
            Contact
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
