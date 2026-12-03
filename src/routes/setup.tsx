import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteFrame } from "@/components/site-frame";
import { setupPhases } from "@/data/site";

const STORAGE_KEY = "dynalite-setup-todo";

export const Route = createFileRoute("/setup")({
  head: () => ({
    meta: [
      { title: "Setup — Dynalite Consulting" },
      {
        name: "description",
        content:
          "The order a Dynalite villa is set up: brief, survey, map, programme, prove, handover. A checklist kept in this browser.",
      },
    ],
  }),
  component: Setup,
});

function Setup() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setDone(JSON.parse(stored) as Record<string, boolean>);
    } catch {
      setDone({});
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  }, [done, ready]);

  const total = setupPhases.reduce((sum, phase) => sum + phase.items.length, 0);
  const count = Object.values(done).filter(Boolean).length;

  function toggle(id: string) {
    setDone((current) => ({ ...current, [id]: !current[id] }));
  }

  function clear() {
    setDone({});
  }

  return (
    <SiteFrame>
      <section className="page">
        <p className="kicker">To set a house up</p>
        <h1>The setup list</h1>
        <p>
          A short order of work. Tick it for the house in front of you. The ticks stay in this browser and
          are not sent anywhere.
        </p>
        <p className="progress-line">
          {count} of {total} done
          {count > 0 ? (
            <>
              {" · "}
              <button type="button" className="button ghost" onClick={clear}>
                Clear this list
              </button>
            </>
          ) : null}
        </p>
        <ol className="checklist">
          {setupPhases.map((phase) => (
            <li key={phase.id}>
              <h2>{phase.title}</h2>
              {phase.items.map((item) => (
                <label key={item.id} className={done[item.id] ? "check is-done" : "check"}>
                  <input
                    type="checkbox"
                    checked={Boolean(done[item.id])}
                    onChange={() => toggle(item.id)}
                  />
                  <span>
                    {item.title}
                    <small>{item.detail}</small>
                  </span>
                </label>
              ))}
            </li>
          ))}
        </ol>
        <div className="actions">
          <Link className="button" to="/contact">
            Bring a house
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
