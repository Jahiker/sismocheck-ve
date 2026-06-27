export interface ResourceLink {
  name: string
  description: string
  href: string
  /** Etiqueta del botón de acción. */
  action: string
}

export interface ResourceSection {
  id: string
  title: string
  intro?: string
  links: ResourceLink[]
}

/**
 * Recursos de emergencia. Enlaces provistos por el equipo (no generados).
 * Verifica periódicamente que números y URLs sigan vigentes.
 */
export const RESOURCE_SECTIONS: ResourceSection[] = [
  {
    id: 'autoridades',
    title: 'Emergencias y autoridades',
    intro: 'Ante peligro inmediato, llama primero.',
    links: [
      {
        name: 'Bomberos / Emergencias (171)',
        description: 'Número nacional de emergencias en Venezuela.',
        href: 'tel:171',
        action: 'Llamar 171',
      },
      {
        name: 'Protección Civil',
        description: 'Gestión de emergencias y atención a la población.',
        href: 'https://www.proteccioncivil.gob.ve',
        action: 'Abrir sitio',
      },
      {
        name: 'FUNVISIS',
        description: 'Sismología oficial: información de sismos y autoprotección.',
        href: 'https://www.funvisis.gob.ve',
        action: 'Abrir sitio',
      },
      {
        name: 'Cruz Roja Venezolana',
        description: 'Atención humanitaria y primeros auxilios.',
        href: 'https://www.cruzrojavenezolana.org',
        action: 'Abrir sitio',
      },
    ],
  },
  {
    id: 'desaparecidos',
    title: 'Personas desaparecidas',
    intro:
      'Plataforma ciudadana creada por voluntarios para no depender de las redes telefónicas colapsadas. Reporta o busca personas, marca si alguien fue localizado y consulta el mapa de refugios y zonas afectadas.',
    links: [
      {
        name: 'Encuéntralos — Desaparecidos Terremoto Venezuela',
        description: 'Reportar, buscar y registrar personas localizadas. Mapa de refugios.',
        href: 'https://encuentralos.tecnosoft.dev',
        action: 'Abrir plataforma',
      },
    ],
  },
  {
    id: 'donaciones',
    title: 'Donaciones y ayuda humanitaria',
    intro: 'Organizaciones que reciben donativos para asistencia en terreno.',
    links: [
      {
        name: 'World Central Kitchen',
        description: 'Comidas para personas afectadas y equipos de rescate.',
        href: 'https://donate.wck.org/campaign/815521/donate?src=site-es-blog',
        action: 'Donar',
      },
      {
        name: 'Cáritas Venezuela',
        description: 'Apoyo a las familias venezolanas más vulnerables.',
        href: 'https://caritasvenezuela.org/donaciones/',
        action: 'Donar',
      },
      {
        name: 'We Love Foundation',
        description: 'Ayuda de emergencia, equipo médico y asistencia ante desastres.',
        href: 'https://www.welove.foundation/',
        action: 'Donar',
      },
      {
        name: 'World Vision — Fondo de Ayuda para Venezuela',
        description: 'Alimentos, refugios temporales, agua potable y espacios para niños.',
        href: 'https://donate.worldvision.org/give/venezuela-relief-fund',
        action: 'Donar',
      },
      {
        name: 'Direct Relief',
        description: 'Medicamentos, insumos quirúrgicos y apoyo a equipos de búsqueda y rescate.',
        href: 'https://www.directrelief.org/emergency/venezuela-earthquakes-2026',
        action: 'Donar',
      },
    ],
  },
]
