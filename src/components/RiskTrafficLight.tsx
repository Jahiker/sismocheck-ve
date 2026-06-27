import type { RiskLevel } from '@/domain/assessment/types'

const ORDER: RiskLevel[] = ['red', 'yellow', 'green']

const COLOR: Record<RiskLevel, string> = {
  green: 'var(--success)',
  yellow: 'var(--warn)',
  red: 'var(--error)',
}

/** Semáforo visual: resalta el nivel activo, atenúa los demás. */
export function RiskTrafficLight({
  level,
  size = 28,
}: {
  level: RiskLevel
  size?: number
}) {
  return (
    <div
      className="inline-flex flex-col gap-2 rounded-pill border border-border bg-ink-0 p-2"
      role="img"
      aria-label={`Nivel de riesgo: ${level}`}
    >
      {ORDER.map((lightLevel) => {
        const active = lightLevel === level
        return (
          <span
            key={lightLevel}
            style={{
              width: size,
              height: size,
              background: active ? COLOR[lightLevel] : 'transparent',
              borderColor: COLOR[lightLevel],
              opacity: active ? 1 : 0.25,
              boxShadow: active ? `0 0 16px ${COLOR[lightLevel]}` : 'none',
            }}
            className="rounded-full border-2"
          />
        )
      })}
    </div>
  )
}
