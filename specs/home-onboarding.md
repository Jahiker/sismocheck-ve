# Home / inicio + onboarding con disclaimer
**Status:** Verified | **Version:** 1.1
**Roadmap:** #12 — Flujo de usuario
**Depends on:** specs/routing-shell.md, specs/emergency-contacts.md
> Implementada y verificada en el autopiloto del MVP (build + tests + smoke E2E). Ver docs/architecture.md y el código en src/.

## Delta v1.1
### Cambia respecto a v1.0
- Se agrega en Home (y en la navegación del shell) un enlace a **/recursos** (Recursos de emergencia).
### No cambia
- Onboarding, disclaimer y CTA de inicio.
### Riesgo de regresión
- Bajo. `src/features/home/HomePage.tsx` y `src/app/Layout.tsx`.

## Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 1.1 | 2026-06-27 | jr-iterate-spec — enlace a la página de recursos de emergencia |
