# Latento · App de entrenamiento

Aplicación web de entrenamiento autónomo del programa Latento (refuerzo cognitivo).
Fundamentos: `../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.pdf`.

Stack: Svelte 5 + Vite + TypeScript. Datos solo en local (por ahora).

```bash
npm install      # una vez
npm run dev      # desarrollo: abre http://localhost:5173
npm run build    # versión estática en dist/
npm run check    # verificación de tipos
```

## Estructura

- `src/lib/respiracion/` — Laterespiración
  - `patrones.ts`: patrones (4·6, 5·5, suspiro cíclico) y cálculo del llenado en el tiempo
  - `sonido.ts`: tono suave opcional que sigue la respiración
  - `estilos/`: Burbuja, Loto, Ondas (SVG; reciben solo `v` = llenado 0..1 y `t`)
  - `Respiracion.svelte`: figura + indicación de fase
- `src/App.svelte` — prototipo actual: comparar estilos de respiración
