import { useState } from "react";
import { AreaPlan } from "@/components/area-plan";
import type { Villa } from "@/data/site";

export function SceneCard({ villa }: { villa: Villa }) {
  const [id, setId] = useState(villa.scenes[0]?.id ?? "");
  const scene = villa.scenes.find((item) => item.id === id) ?? villa.scenes[0];
  if (!scene) return null;

  return (
    <section className="scene-desk" aria-labelledby="scene-card-title">
      <p className="kicker">Scene card</p>
      <h2 id="scene-card-title">What the keypad recalls</h2>
      <p>Pick a scene. The plan shows the level in each area. An area with no number is left untouched.</p>
      <div className="scene-tabs" role="tablist" aria-label={`${villa.name} scenes`}>
        {villa.scenes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === scene.id}
            className={item.id === scene.id ? "is-on" : undefined}
            onClick={() => setId(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p>{scene.line}</p>
      <AreaPlan areas={villa.areas} label={`${villa.name}, ${scene.name}`} levels={scene.levels} />
      <ul className="scene-levels">
        {villa.areas.map((area) => {
          const level = scene.levels[area.name];
          const text = level == null ? "Untouched" : level === 0 ? "Off" : `${level}%`;
          return (
            <li key={area.name}>
              <span>{area.name}</span>
              <span>{text}</span>
            </li>
          );
        })}
      </ul>
      <p className="fine">An example for this study. It is not a job file and it is not a measured survey.</p>
    </section>
  );
}
