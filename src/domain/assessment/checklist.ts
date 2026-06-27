import type { Checklist } from './types'

/**
 * Versión de la metodología/heurística. Cambiar al ajustar criterios; se guarda
 * en cada evaluación para trazabilidad.
 */
export const METHODOLOGY_VERSION = 'ATC-20/ANIH-v1-2026-06'

/**
 * Checklist de evaluación rápida, basado en ATC-20 (6 condiciones) y el método
 * venezolano ANIH (Boletín 61, 2023). Lenguaje accesible y referencias visuales
 * tangibles en vez de milímetros. Respaldo: docs/research/checklist-methodology-research.md
 *
 * La severidad de cada opción alimenta la heurística "la severidad máxima domina":
 * cualquier opción severidad 3 => Rojo; máxima 2 => Amarillo; ≤1 => Verde.
 */
export const CHECKLIST: Checklist = [
  {
    id: 'a-peligros-evidentes',
    title: 'Peligros evidentes',
    scored: true,
    questions: [
      {
        id: 'a-lean',
        prompt: '¿El edificio o la casa se ve inclinado, ladeado o "vencido" hacia un lado?',
        help: 'Fíjate si las paredes o columnas ya no están derechas, o si una parte se hundió.',
        illustrationId: 'lean',
        options: [
          { id: 'no', label: 'No, se ve derecho', severity: 0 },
          { id: 'si', label: 'Sí, está inclinado o ladeado', severity: 3 },
        ],
      },
      {
        id: 'a-gas',
        prompt: '¿Hueles gas, ves chispas, o hay riesgo eléctrico o de incendio?',
        help: 'Si hueles gas, no enciendas luces ni fósforos: sal y evalúa desde afuera.',
        illustrationId: 'gas',
        options: [
          { id: 'no', label: 'No', severity: 0 },
          { id: 'si', label: 'Sí, hay olor a gas, chispas o fuego', severity: 3 },
        ],
      },
    ],
  },
  {
    id: 'b-estructura',
    title: 'Lo que sostiene la casa (columnas, vigas y paredes de carga)',
    scored: true,
    questions: [
      {
        id: 'b-column',
        prompt: 'Grietas en las columnas o vigas de concreto',
        help: 'Las columnas y vigas son lo que sostiene el peso del edificio.',
        illustrationId: 'crack-column',
        options: [
          { id: 'none', label: 'Ninguna grieta', severity: 0 },
          {
            id: 'fine',
            label: 'Grietas finas, casi no se sienten al pasar la uña',
            hint: 'Más delgadas que una tarjeta',
            severity: 1,
          },
          {
            id: 'moderate',
            label: 'Grietas visibles o en diagonal; o se cae el friso (revoque)',
            hint: 'Tan anchas como el canto de una moneda',
            severity: 2,
          },
          {
            id: 'severe',
            label: 'Grietas anchas, en forma de "X", con cabilla (acero) a la vista o concreto aplastado',
            hint: 'Más anchas que un lápiz',
            severity: 3,
          },
        ],
      },
      {
        id: 'b-load-wall',
        prompt: 'Grietas en las paredes que sostienen el techo o el edificio',
        help: 'Son las paredes gruesas o que cargan peso, no las divisiones livianas.',
        illustrationId: 'crack-load-wall',
        options: [
          { id: 'none', label: 'Ninguna grieta', severity: 0 },
          { id: 'fine', label: 'Grietas finas', severity: 1 },
          {
            id: 'moderate',
            label: 'Grietas en diagonal o escalonadas (siguen la línea de los bloques)',
            severity: 2,
          },
          {
            id: 'severe',
            label: 'Grietas anchas que cruzan la pared, o la pared está abombada o corrida',
            severity: 3,
          },
        ],
      },
    ],
  },
  {
    id: 'c-divisorias',
    title: 'Paredes divisorias (las que no sostienen el edificio)',
    scored: true,
    questions: [
      {
        id: 'c-partition',
        prompt: 'Grietas en las paredes divisorias o de relleno',
        help: 'Son las paredes livianas que separan ambientes.',
        illustrationId: 'crack-partition',
        options: [
          { id: 'none', label: 'Ninguna grieta', severity: 0 },
          { id: 'fine', label: 'Grietas finas, solo de apariencia', severity: 1 },
          { id: 'moderate', label: 'Grietas en diagonal bien notorias', severity: 2 },
          {
            id: 'severe',
            label: 'Muy anchas, o la pared se separó del techo/piso o está abombada (puede caer)',
            severity: 3,
          },
        ],
      },
    ],
  },
  {
    id: 'd-caida',
    title: 'Cosas que pueden caer',
    scored: true,
    questions: [
      {
        id: 'd-falling',
        prompt: '¿Hay elementos que podrían caerse?',
        help: 'Parapetos, cornisas, pedazos de fachada, balcones, vidrios, bloques sueltos o el tanque de agua.',
        illustrationId: 'falling',
        options: [
          { id: 'none', label: 'No, nada suelto', severity: 0 },
          { id: 'minor', label: 'Objetos pequeños sueltos', severity: 1 },
          { id: 'moderate', label: 'Elementos medianos agrietados o inclinados', severity: 2 },
          {
            id: 'severe',
            label: 'Elementos grandes a punto de caer, o que ya se desprendieron',
            severity: 3,
          },
        ],
      },
    ],
  },
  {
    id: 'e-terreno',
    title: 'El terreno y la base de la casa',
    scored: true,
    questions: [
      {
        id: 'e-ground',
        prompt: '¿Cómo está el terreno alrededor y la base de la construcción?',
        help: 'Mira el piso, la acera y donde la casa toca el suelo.',
        illustrationId: 'ground',
        options: [
          { id: 'none', label: 'Normal, sin cambios', severity: 0 },
          { id: 'minor', label: 'Grietas finas en el piso o la acera', severity: 1 },
          {
            id: 'moderate',
            label: 'El terreno se hundió o se levantó, o hay grietas anchas',
            severity: 2,
          },
          {
            id: 'severe',
            label: 'Deslizamiento, socavón, o la casa se separó de su base o cimientos',
            severity: 3,
          },
        ],
      },
    ],
  },
  {
    id: 'f-contexto',
    title: 'Datos de la edificación',
    scored: false,
    questions: [
      {
        id: 'f-floors',
        prompt: '¿Cuántos pisos tiene la edificación?',
        illustrationId: 'none',
        options: [
          { id: '1', label: '1 piso', severity: 0 },
          { id: '2', label: '2 pisos', severity: 0 },
          { id: '3', label: '3 pisos', severity: 0 },
          { id: '4plus', label: '4 o más', severity: 0 },
        ],
      },
      {
        id: 'f-type',
        prompt: '¿De qué está construida principalmente?',
        illustrationId: 'none',
        options: [
          { id: 'block', label: 'Paredes de bloque o ladrillo', severity: 0 },
          { id: 'concrete', label: 'Columnas y vigas de concreto armado', severity: 0 },
          { id: 'other', label: 'Otro / no sé', severity: 0 },
        ],
      },
    ],
  },
]

/** Todas las preguntas en orden plano (útil para el wizard). */
export const ALL_QUESTIONS = CHECKLIST.flatMap((section) =>
  section.questions.map((question) => ({ ...question, sectionId: section.id, scored: section.scored })),
)

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length
