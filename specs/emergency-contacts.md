# Página de recursos de emergencia (autoridades, desaparecidos, donaciones)
**Status:** Verified | **Version:** 1.0
**Roadmap:** #20 — Flujo de usuario (agregada por iteración 2026-06-27)
**Depends on:** specs/routing-shell.md

> Nueva feature creada durante la iteración del MVP. Implementada y verificada (build + smoke E2E).

## Objetivo
Una página `/recursos` con enlaces útiles tras un sismo, accesible desde Home y el shell.

## Requisitos
- **FR-1** Sección **Emergencias y autoridades**: Bomberos/Emergencias (botón de llamada a `tel:171`), Protección Civil, FUNVISIS, Cruz Roja Venezolana.
- **FR-2** Sección **Personas desaparecidas**: plataforma ciudadana **Encuéntralos** (reportar/buscar/localizar + mapa de refugios).
- **FR-3** Sección **Donaciones y ayuda humanitaria**: World Central Kitchen, Cáritas Venezuela, We Love Foundation, World Vision (Fondo de Ayuda para Venezuela), Direct Relief.
- **FR-4** Enlaces externos abren en nueva pestaña con `rel="noopener noreferrer"`; el de Bomberos usa `tel:`.
- **FR-5** Nota visible de que los enlaces/números pueden cambiar y deben verificarse con fuentes oficiales.

## Criterios de aceptación
- Navegar a `/recursos` muestra las 3 secciones con sus enlaces. ✓ (verificado en navegador)
- Home y el header del shell enlazan a la página. ✓
- Áreas táctiles amplias y legibles (accesibilidad). ✓

## Datos / archivos
- `src/features/resources/contacts.ts` (datos, enlaces provistos por el equipo — no inventados)
- `src/features/resources/EmergencyContactsPage.tsx`
- Ruta en `src/app/App.tsx`; enlaces en `src/features/home/HomePage.tsx` y `src/app/Layout.tsx`.

## Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 | 2026-06-27 | jr-iterate-spec — creación de la página de recursos de emergencia |
