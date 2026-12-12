import type { AreaBox } from "@/data/site";

export function AreaPlan({
  areas,
  label,
  levels,
}: {
  areas: AreaBox[];
  label: string;
  levels?: Record<string, number>;
}) {
  return (
    <svg className="plan" viewBox="0 0 580 360" role="img" aria-label={label}>
      <rect width="580" height="360" fill="var(--color-card)" />
      {areas.map((area) => {
        const level = levels?.[area.name];
        const on = typeof level === "number" && level > 0;
        const mix = on ? Math.max(14, Math.round(level * 0.62)) : 8;
        return (
          <g key={area.name}>
            <rect
              x={area.x}
              y={area.y}
              width={area.w}
              height={area.h}
              fill={`color-mix(in srgb, var(--color-bronze) ${mix}%, var(--color-card))`}
              stroke={on ? "var(--color-bronze)" : "var(--color-ink)"}
              strokeWidth={on ? 1.6 : 1}
            />
            <text
              x={area.x + 10}
              y={area.y + Math.min(22, area.h - 8)}
              fill="var(--color-ink)"
              fontFamily="Fraunces, Times New Roman, serif"
              fontSize={area.h < 50 ? 12 : 13}
            >
              {area.name}
              {typeof level === "number" ? ` ${level}%` : ""}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
