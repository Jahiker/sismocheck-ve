# SismoCheck VE

PWA para **evaluación preliminar de daños estructurales tras un sismo** (Venezuela). Responde un
checklist guiado (basado en ATC-20 y el método ANIH Boletín 61) y obtén una orientación de riesgo
en semáforo (verde/amarillo/rojo) con recomendaciones y un reporte compartible.

> ⚠️ Es un **análisis superficial y preliminar**. NO sustituye la inspección de un ingeniero
> estructural ni es un dictamen oficial de habitabilidad.

## Características
- 100% del lado del cliente — funciona **offline** (PWA instalable).
- Checklist accesible con ejemplos gráficos, pensado para cualquier persona.
- Heurística conservadora: la **severidad máxima domina** (ante la duda, escala el riesgo).
- Datos y fotos **solo en tu dispositivo** (IndexedDB); nada se envía a un servidor.
- Reporte compartible (imagen/PDF) vía Web Share API.

## Stack
React 18 · Vite · TypeScript · Tailwind (tokens del JKR Design System) · Zustand · idb ·
vite-plugin-pwa · jsPDF + html-to-image · Vitest.

## Desarrollo
```bash
npm install
npm run dev        # servidor de desarrollo
npm run test       # tests (motor de heurística)
npm run typecheck  # chequeo de tipos
npm run build      # build de producción
npm run preview    # previsualiza el build
```

## Despliegue (GitHub Pages)
El workflow `.github/workflows/deploy.yml` construye y publica en cada push a `main`.
Inyecta automáticamente la base `/<repo>/` (necesaria en Pages). Activa Pages en
*Settings → Pages → Source: GitHub Actions*.

Para construir localmente con la base de Pages:
```bash
VITE_BASE=/<repo>/ npm run build
```

## Documentación
- `docs/vision.md` — visión del producto
- `docs/architecture.md` — arquitectura técnica
- `docs/roadmap.md` — roadmap y features
- `docs/research/checklist-methodology-research.md` — respaldo metodológico citado del checklist

## Pendientes antes de publicar
- Validación de la heurística por un ingeniero estructural colegiado.
- Texto legal final del disclaimer.
- Conseguir el texto literal de COVENIN 1756.
