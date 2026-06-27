# Respaldo metodológico del checklist — Investigación citada
**Fecha:** 2026-06-27 | **Método:** deep-research (fan-out + verificación adversarial 3 votos) | **Para:** spec #7 checklist-definition / #8 heuristic-engine

> Trazabilidad de los criterios del checklist de SismoCheck VE. 23 afirmaciones confirmadas (voto 3-0) sobre 22 fuentes (mayoría primarias). Sirve como sustento ante revisión técnica/legal. **No sustituye la validación de un ingeniero estructural colegiado.**

## 1. ATC-20 — Evaluación Rápida (base metodológica)
El formulario *Rapid Evaluation Safety Assessment* evalúa **exactamente 6 condiciones**, cada una en escala **Minor/None · Moderate · Severe**:
1. Colapso, colapso parcial o edificio **fuera de sus cimientos**.
2. Edificio o **piso inclinado/desplomado**.
3. Daño de *racking*/cortante a muros y **otro daño estructural**.
4. **Chimenea, parapeto u otro peligro de caída**.
5. **Movimiento o agrietamiento de talud/terreno**.
6. Otros.

Posteo en 3 categorías con placarda de color:
- 🟢 **INSPECTED / Verde** — "no apparent structural hazard"; ocupación permitida.
- 🟡 **RESTRICTED USE / Amarillo** — restricción de uso/áreas (antes "LIMITED ENTRY", 1989 → renombrado 1995).
- 🔴 **UNSAFE / Rojo** — "continued occupancy poses a threat to life safety"; no entrar.

**Regla de posteo (verbatim):** *"Severe conditions endangering the overall building are grounds for an Unsafe posting. Localized Severe and overall Moderate conditions may allow a Restricted Use posting."* → fundamenta la regla conservadora **"la severidad máxima domina"**.
Fuentes: atcouncil.org/pdfs/rapid.pdf · Cal OES · City of Irvine (copias gubernamentales idénticas).

## 2. Venezuela — respaldo local (lo más relevante)
- **ANIH Boletín 61 (2023, Oscar A. López et al.)** — Método venezolano de Evaluación Rápida de Daños. Asigna el riesgo **más desfavorable** entre los puntos evaluados (inspección externa, piso crítico + elementos estructurales, inspección estructural, componentes no estructurales): **A.Bajo→Verde · B.Medio→Amarillo · C.Alto→Rojo**. *"Se identificará el Riesgo más desfavorable…"* → respaldo venezolano directo de la regla "máxima severidad domina".
  Fuente: estructurasresilientes.com/.../BOLETIN_61_ANIH_2023.pdf
- **FUNVISIS (Manual de Autoprotección)** — Recomendación oficial a la población: *"Luego de desalojar, no se devuelva por ningún motivo. […] Aléjese de construcciones que se puedan derrumbar."*
  Fuente: funvisis.gob.ve (corroborado por fuentes secundarias).
- **Norma sísmica:** COVENIN 1756 existe pero **no se obtuvo su texto literal**; no se halló un procedimiento oficial de inspección post-sismo distinto del Boletín 61 (que es academia, no organismo regulador).

## 3. Umbrales de daño en grietas (para la escala 0–3)
**Consenso:** el patrón importa tanto como el ancho. Grietas **diagonales/en "X" (cortante, 35–70°)** y la concentración del daño en **una/dos grietas anchas** son más graves que muchas grietas finas distribuidas. Ante patrón complejo, **la grieta más ancha gobierna** (FEMA 306; AeDES/Baggio 2007).

**Escala JBDPA (Japón) — la más amigable para legos** (combina ancho + señales visibles), recomendada como base única:
| Clase | Ancho aprox. | Señales |
|---|---|---|
| I | <0.2 mm (capilar) | grietas finas, cosméticas |
| II | 0.2–1.0 mm | grietas claras visibles |
| III | 1.0–2.0 mm | + aplastamiento local del recubrimiento |
| IV | >2.0 mm | acero/cabilla expuesta, recubrimiento descascarado |
| V | — | pandeo de cabillas, núcleo agrietado, deformación/inclinación |

Otros marcos (referencia, **no mezclar en una misma pregunta**): FEMA 306 RC1A (~4.8 mm), TCIP-DAM-2020 (0.5/3 mm), mampostería reforzada FEMA RM1A (1.6/3.2 mm).

**⚠️ Caveats clave para el diseño:**
- Medir milímetros es impráctico para legos → usar **referencias visuales tangibles** (más fina que una tarjeta ≈0.5 mm, ancho de una moneda de canto, ancho de un lápiz), no exigir mm.
- Las escalas de daño de componente (FEMA/JBDPA/TCIP) **no equivalen** mecánicamente al posteo verde/amarillo/rojo de ATC-20; informan, no determinan.
- Umbrales de "reparabilidad" (EC6 <10 mm) son de asentamiento cuasi-estático, **no de seguridad de vida post-sismo** — no usarlos para descartar riesgo.
- ATC-20 enfatiza el "juicio del equipo", irreproducible en una PWA para legos → **de ahí la criticidad del disclaimer**.

## 4. Recomendaciones de acción por nivel (síntesis)
- 🟢 Verde: ocupación permitida; re-evaluar tras réplicas; reparar cuando se pueda.
- 🟡 Amarillo: limitar uso, evitar áreas dañadas, gestionar inspección profesional antes de uso pleno.
- 🔴 Rojo: no permanecer/entrar; evacuar; contactar Protección Civil/Bomberos/ingeniero; **no reingresar** (FUNVISIS).

## 5. Preguntas abiertas (pendientes de cerrar antes de publicar)
- Conseguir texto literal de **COVENIN 1756** y confirmar si existe guía oficial de inspección de un organismo regulador VE.
- **Léxico local de construcción** (cabilla=acero de refuerzo, friso=revoque, machón/columna, viga de riostra, pared de bloque) para el lenguaje accesible.
- **Lenguaje de disclaimer** citable / revisión legal del límite de responsabilidad.
- **Validación por un ingeniero estructural colegiado** de la traducción de umbrales a las 0–3.

## Fuentes principales
ATC-20: atcouncil.org/pdfs/rapid.pdf · /placards-and-evaluation-forms · Cal OES · City of Irvine ·
FEMA 306: mitigation.eeri.org/files/fema-306.pdf · JBDPA: sismo.iis.u-tokyo.ac.jp/Research.files/pp/rsd3.pdf ·
TCIP-DAM-2020: link.springer.com/chapter/10.1007/978-3-030-68813-4_5 · Mampostería 2025: link.springer.com/article/10.1007/s10518-025-02231-9 ·
ANIH Boletín 61: estructurasresilientes.com/.../BOLETIN_61_ANIH_2023.pdf · FUNVISIS: funvisis.gob.ve · FEMA P-2055 (post-disaster safety evaluation).
