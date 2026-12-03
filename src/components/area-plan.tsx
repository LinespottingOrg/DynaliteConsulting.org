import type { AreaBox } from "@/data/site";

export function AreaPlan({ areas, label }: { areas: AreaBox[]; label: string }) {
  return (
    <svg className="plan" viewBox="0 0 580 360" role="img" aria-label={label}>
      <rect width="580" height="360" fill="var(--color-card)" />
      {areas.map((area) => (
        <g key={area.name}>
          <rect
            x={area.x}
            y={area.y}
            width={area.w}
            height={area.h}
            fill="color-mix(in srgb, var(--color-bronze) 8%, var(--color-card))"
            stroke="var(--color-ink)"
            strokeWidth="1"
          />
          <text
            x={area.x + 10}
            y={area.y + 22}
            fill="var(--color-ink)"
            fontFamily="Fraunces, Times New Roman, serif"
            fontSize="13"
          >
            {area.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
