# Product Vision — SismoCheck VE
**Status:** Draft | **Version:** 1.0 | **Date:** 2026-06-27 | **Author:** jr-vision

## 1. Resumen en una línea
App web (PWA) que permite a cualquier persona en Venezuela fotografiar daños en su edificación
tras un sismo y, mediante un checklist guiado basado en metodología reconocida, obtener una
evaluación preliminar de riesgo (semáforo verde/amarillo/rojo) — diferenciándose por funcionar
offline y entregar un reporte compartible, siempre advirtiendo que es un análisis superficial.

## 2. El problema
- **Situación actual:** Tras los sismos recientes en Venezuela, miles de edificaciones presentan
  grietas y daños. Las personas no pueden distinguir un daño estético (cosmético) de uno
  estructural (que compromete la seguridad).
- **Por qué es real:** No hay suficientes ingenieros/inspectores para evaluar la cantidad de
  inmuebles afectados en el tiempo que la emergencia exige. La gente toma decisiones de riesgo
  (quedarse o evacuar) sin información.
- **Quién lo vive:** Familias, propietarios e inquilinos de viviendas y edificios afectados;
  voluntarios y personal de Protección Civil que necesitan priorizar inspecciones.

## 3. La solución
**Qué hace:**
- Accede a la cámara del dispositivo para capturar fotos de los daños (grietas, columnas, muros).
- Guía al usuario por un checklist estructurado basado en criterios de inspección post-sismo
  reconocidos (ATC-20 / Protección Civil): tipo y ubicación de grietas, inclinación, daño en
  elementos estructurales, etc.
- Calcula con una heurística una evaluación de riesgo y la muestra como **semáforo**
  (Verde = uso normal / Amarillo = precaución, requiere inspección / Rojo = inseguro, evacuar).
- Da recomendaciones claras de acción para cada nivel.
- Genera un **reporte compartible** (PDF/imagen) con fotos, respuestas y resultado, para guardar
  o enviar por WhatsApp.
- Funciona como **PWA instalable** con soporte offline básico.

**Qué NO hace:**
- No reemplaza la inspección de un ingeniero estructural ni emite un dictamen oficial.
- No usa IA de visión para "detectar" daños automáticamente (el juicio lo guía el checklist).
- No garantiza la seguridad de la edificación; siempre muestra advertencia de análisis superficial.

**Por qué este enfoque:** Un checklist heurístico offline es rápido de construir, no depende de
conectividad (crítico tras un desastre), no tiene costos de API y es más defendible legalmente al
basarse en una metodología reconocida en lugar de una caja negra de IA.

## 4. Usuarios
**Primario — Persona afectada (público general):**
- Perfil: propietario/inquilino sin conocimientos técnicos, usando su celular.
- Contexto: post-sismo, posible falla de señal eléctrica/internet, ansiedad y urgencia.
- Meta: saber rápidamente si es seguro permanecer en el inmueble.
- Frustraciones: no entiende términos técnicos; no consigue un ingeniero; no sabe qué hacer.

**Secundario — Voluntarios / Protección Civil:**
- Usan la herramienta para una primera clasificación rápida y priorizar inspecciones formales.
- Necesitan reportes consistentes y compartibles.

## 5. Propuesta de valor
- Cualquier persona obtiene en minutos una orientación de riesgo sobre su edificación, sin
  esperar a un inspector y sin necesidad de internet estable.
- La evaluación se apoya en una metodología reconocida, no en una opinión arbitraria.
- Un reporte compartible permite documentar y comunicar el estado del inmueble.

**Beneficios clave:** Rapidez · Funciona offline · Gratuito y accesible desde el navegador ·
Lenguaje claro para no expertos · Trazabilidad mediante reporte.

## 6. Alcance
**MVP (esenciales):**
- Captura de fotos desde la cámara del dispositivo.
- Checklist guiado basado en ATC-20 / Protección Civil.
- Motor de heurística → semáforo de riesgo (Verde/Amarillo/Rojo) + recomendaciones.
- Advertencia permanente de "análisis superficial, no sustituye inspección profesional".
- Reporte compartible (PDF/imagen) con fotos + respuestas + resultado.
- PWA instalable con funcionamiento offline básico.
- Interfaz en español, accesible y simple.

**Fase 2 (extensiones):**
- Geolocalización de los reportes.
- Envío de datos a autoridades / panel agregado / mapa de zonas afectadas.
- Histórico de evaluaciones por inmueble y seguimiento.
- Posible apoyo opcional de IA de visión como segunda señal cuando haya conexión.

**Fuera de alcance:**
- Dictamen estructural oficial o certificación de habitabilidad.
- Cálculo de ingeniería estructural detallado.
- App nativa iOS/Android (se prioriza PWA).

## 7. Contexto de negocio
- **Modelo:** Herramienta de utilidad pública / respuesta a emergencia (no comercial en el MVP).
- **Monetización:** [Por definir] — potencial colaboración con Protección Civil, ONG o gremios
  de ingeniería; el MVP se concibe como gratuito.
- **Restricciones conocidas:** Urgencia de salida; conectividad inestable; necesidad de respaldo
  metodológico para reducir responsabilidad legal; usuarios no técnicos y dispositivos variados.

## 8. Métricas de éxito
- Tiempo para completar una evaluación: < 5 minutos.
- % de evaluaciones completadas sin abandonar el flujo.
- Funciona sin conexión en el primer uso tras instalar (verificado).
- Nº de reportes generados/compartidos.
- Comprensión del resultado por usuarios no técnicos (prueba cualitativa).

## 9. Riesgos y supuestos
| Supuesto | Riesgo si es falso | Prioridad de validación |
|---|---|---|
| Una heurística de checklist da una orientación útil y segura | Falsos negativos: alguien permanece en un inmueble inseguro | Alta |
| Existe una metodología (ATC-20/PC) adaptable a checklist simple | Falta de respaldo y exposición legal | Alta |
| Usuarios no técnicos pueden responder el checklist correctamente | Resultados poco confiables | Alta |
| La advertencia legal limita la responsabilidad del proyecto | Exposición legal por mal uso del resultado | Alta |
| El público puede instalar/usar una PWA en sus dispositivos | Baja adopción | Media |
| El soporte offline básico es suficiente para el contexto | Inutilizable cuando más se necesita | Media |

## 10. Preguntas pendientes
- ¿Qué guía oficial específica se usará como base (ATC-20, norma COVENIN, lineamiento de
  Protección Civil VE) y quién valida la heurística desde lo técnico/legal?
- ¿Se requiere aval o respaldo de alguna institución (gremio de ingenieros, PC) antes de publicar?
- Texto legal/disclaimer definitivo a mostrar.
- Nombre y marca definitivos del producto.
- ¿Recolección/almacenamiento de datos personales? (impacto en privacidad).

## Historial
| Versión | Fecha | Autor | Cambios |
|---|---|---|---|
| 1.0 | 2026-06-27 | jr-vision | Creación inicial del documento de visión |
