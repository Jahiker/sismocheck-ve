// spec: specs/home-onboarding.md (FR-A) — icono de hospital para Recursos de emergencia

/** Icono de hospital (edificio + cruz médica). Usa `currentColor`, hereda el color del contenedor. */
export function HospitalIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 21V6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v15" />
      <path d="M2 21h20" />
      <path d="M12 8v6M9 11h6" />
      <path d="M9 21v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
    </svg>
  )
}
