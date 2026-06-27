import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="py-12 text-center">
      <h1 className="text-2xl font-medium text-fg">Página no encontrada</h1>
      <p className="mt-2 text-fg-muted">La ruta que buscas no existe.</p>
      <Link to="/" className="btn-primary mt-6">
        Volver al inicio
      </Link>
    </div>
  )
}
