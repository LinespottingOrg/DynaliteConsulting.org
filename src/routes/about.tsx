import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Studio — Dynalite Consulting" },
      {
        name: "description",
        content:
          "David Radszuweit programmes Signify Dynalite for private houses. Fifteen years of software. Based in Sweden.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteFrame>
      <section className="page">
        <p className="kicker">Studio</p>
        <h1>David Radszuweit</h1>
        <p>
          Dynalite Consulting is his programming studio for private houses. The subject is Signify Dynalite:
          the job file, the scenes, and the small logic that lets a large villa stay quiet.
        </p>
        <p>
          Fifteen years of programming sit under the work, inside a longer life in systems, control software,
          and buildings that have to behave. The houses are the point. Villas, where light is designed rather
          than switched, and where a guest should not need a manual.
        </p>
        <p>
          He works from Sweden and travels to the house. The public record of the wider practice is on
          LinkedIn. Write by email when a job file needs a person. The direct number is not published. It is
          sent back by email after the note is read, because the phone line is under a high load.
        </p>
        <dl className="facts">
          <div>
            <dt>Principal</dt>
            <dd>David</dd>
          </div>
          <div>
            <dt>Practice</dt>
            <dd>15+ years</dd>
          </div>
          <div>
            <dt>System</dt>
            <dd>Dynalite</dd>
          </div>
          <div>
            <dt>Houses</dt>
            <dd>Private</dd>
          </div>
          <div>
            <dt>Base</dt>
            <dd>Sweden</dd>
          </div>
        </dl>
        <div className="actions">
          <a className="button" href="https://www.linkedin.com/in/catalyser/">
            LinkedIn
          </a>
          <Link className="button ghost" to="/contact">
            Contact
          </Link>
        </div>
      </section>
      <figure>
        <img src="/images/pool.jpg" alt="Night path and pool light at a private house" />
        <figcaption>The test is simple. After midnight, the house should still know what to do.</figcaption>
      </figure>
    </SiteFrame>
  );
}
