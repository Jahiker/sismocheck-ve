import { Link } from 'react-router-dom'
import { RESOURCE_SECTIONS, type ResourceLink } from './contacts'

function isExternal(href: string): boolean {
  return href.startsWith('http')
}

function ResourceRow({ link }: { link: ResourceLink }) {
  const external = isExternal(link.href)
  return (
    <li className="card flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="text-fg">{link.name}</div>
        <div className="text-sm text-fg-muted">{link.description}</div>
      </div>
      <a
        href={link.href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="btn-secondary flex-none px-4 text-sm"
      >
        {link.action}
      </a>
    </li>
  )
}

export function EmergencyContactsPage() {
  return (
    <div className="mx-auto max-w-prose">
      <h1 className="text-2xl font-medium text-fg">Recursos de emergencia</h1>
      <p className="mt-1 text-fg-muted">
        Contactos de autoridades, búsqueda de personas y formas de ayudar.
      </p>

      {RESOURCE_SECTIONS.map((section) => (
        <section key={section.id} className="mt-8">
          <h2 className="text-lg font-medium text-fg">{section.title}</h2>
          {section.intro && <p className="mt-1 text-sm text-fg-muted">{section.intro}</p>}
          <ul className="mt-3 space-y-3">
            {section.links.map((link) => (
              <ResourceRow key={link.name} link={link} />
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-8 text-xs text-fg-subtle">
        Los enlaces y números pueden cambiar; verifícalos con fuentes oficiales.
      </p>

      <div className="mt-6 border-t border-border pt-6">
        <Link to="/" className="text-accent hover:text-accent-hover">
          ← Volver al inicio
        </Link>
      </div>
    </div>
  )
}
