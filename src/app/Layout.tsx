import { Link, Outlet } from 'react-router-dom'
import { DisclaimerBanner } from '@/components/DisclaimerBanner'

/** Shell de la app: marca, banner de disclaimer permanente y contenedor central. */
export function Layout() {
  return (
    <div className="flex min-h-full flex-col bg-bg">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-narrow items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2" aria-label="Ir al inicio">
            <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="h-7 w-7" />
            <span className="font-display text-lg uppercase tracking-tight text-fg">
              SismoCheck
            </span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/recursos" className="text-fg-muted hover:text-fg">
              Recursos
            </Link>
            <Link to="/historial" className="text-fg-muted hover:text-fg">
              Historial
            </Link>
          </nav>
        </div>
      </header>

      <DisclaimerBanner />

      <main className="mx-auto w-full max-w-narrow flex-1 px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-border px-4 py-4 text-center text-xs text-fg-subtle">
        SismoCheck VE · Herramienta de orientación preliminar · {new Date().getFullYear()}
      </footer>
    </div>
  )
}
