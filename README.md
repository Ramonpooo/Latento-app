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

Estado, decisiones y pendientes de desarrollo: [`NOTAS-DESARROLLO.md`](NOTAS-DESARROLLO.md).

## Mapa de proyectos de Ramón

> Este bloque es **igual en los tres repositorios** (página personal, sitio de Latento, app de Latento).
> Si cambia algo de la arquitectura, actualízalo en los tres.

| Proyecto | Qué es | Repositorio GitHub | Carpeta local | Dirección pública |
|---|---|---|---|---|
| **Página personal** | CV, apuntes, investigación, simulaciones, clases particulares | [`Ramonpooo/pagina-personal-ramon`](https://github.com/Ramonpooo/pagina-personal-ramon) | `~/Documentos/Personal/ClaudeLab/pagina-personal-ramon` | https://ramonpooo.github.io/pagina-personal-ramon/ |
| **Latento · sitio web** | Espacio de autodescubrimiento sobre atención/TDAH, fundamentos, el programa | [`Ramonpooo/Latento`](https://github.com/Ramonpooo/Latento) | `~/Documentos/Personal/TDCCP/sitio-web` | https://ramonpooo.github.io/Latento/ |
| **Latento · app** | App de entrenamiento autónomo (refuerzo cognitivo): Laterespiración, ejercicios… | *(aún sin repositorio en GitHub; solo git local)* | `~/Documentos/Personal/TDCCP/latento-app` | *(aún sin publicar)* |
| Latento · documentos | Manifiesto, fundamentos en LaTeX, Latendario, notas de investigación | *(no está en git)* | `~/Documentos/Personal/TDCCP/` (resto de carpetas) | — |

```
                 ramonpooo.github.io   (dominio de GitHub Pages de la cuenta Ramonpooo)
                 │   la raíz "/" da 404: no existe un repo "ramonpooo.github.io"
                 │
     ┌───────────┴────────────────┬────────────────────────────┐
     │                            │                            │
 /pagina-personal-ramon/      /Latento/                   (futuro) /latento-app/
 Página personal  ◄─────────► Sitio de Latento  ◄───────────  App de Latento
 (HTML estático)   enlaces    (HTML estático)     enlaces     (Svelte + Vite)
                   cruzados                       (por hacer)
```

### ¿Por qué parecen "la misma página"?

No lo son: son **repositorios independientes**. GitHub Pages publica cada repositorio de la
cuenta `Ramonpooo` en `https://ramonpooo.github.io/<nombre-del-repo>/`, así que todos comparten
el mismo dominio aunque no compartan código ni historial. Separarlos más adelante es sencillo:
basta con dar a un repo su propio dominio (archivo `CNAME` + DNS) y actualizar los enlaces
cruzados. Nada más depende de que vivan bajo el mismo dominio.

### Relaciones entre proyectos

- **Página personal → Latento**: enlace "Proyecto Latento" en el menú de todas las páginas
  y tarjeta en la portada (`index.html`, sección `#latento`).
- **Latento → página personal**: enlace en el pie de todas las páginas y en `proyecto.html` (equipo).
- **App → Latento**: la app es independiente pero debe enlazar al sitio, y el sitio a la app,
  cuando esta se publique. Comparten paleta de colores (`sitio-web/assets/style.css` ↔ `latento-app/src/app.css`).
- **Fundamentos → sitio y app**: los documentos LaTeX de `TDCCP/ManifiestoYfundamentos/`
  son la fuente del contenido teórico de ambos.

### Si los enlaces cambian

Las direcciones están escritas a mano en el HTML. Para encontrarlas todas:
`grep -rn "ramonpooo.github.io" .` dentro de cada repositorio.

### Copias antiguas en el disco (no usar)

| Carpeta | Qué es |
|---|---|
| `~/Documentos/Personal/pagina-personal-ramon` | Clon viejo de la página personal (julio 2025, atrasado) |
| `~/Documentos/Personal/ramonpoo.github.io` | Clon aún más viejo del mismo repo con su nombre antiguo (GitHub redirige el nombre viejo al nuevo) |
| `~/Documentos/Personal/sitio-web-ramon` | Intento de 2025; su repo remoto `ramonpooo.github.io` ya no existe |
