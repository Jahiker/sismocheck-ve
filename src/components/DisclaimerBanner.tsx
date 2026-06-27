import { DISCLAIMER_SHORT } from '@/constants/disclaimer'

/** Banner permanente y discreto que recuerda la naturaleza preliminar del análisis. */
export function DisclaimerBanner() {
  return (
    <div
      role="note"
      className="border-b border-border bg-raised px-4 py-2 text-center text-xs text-fg-muted"
    >
      <span aria-hidden="true">⚠️ </span>
      {DISCLAIMER_SHORT}
    </div>
  )
}
