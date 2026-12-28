<script lang="ts">
  // Tiempo de respuesta a lo largo de la sesión: puntos (cada toque), línea (media móvil) y errores marcados.
  import { tipoDe, seg, mmss, type Ensayo, type Tipo } from './motor'

  let { sesion, prohibido, ritmo }: { sesion: Ensayo[]; prohibido: number; ritmo: number } = $props()

  let ancho = $state(320)
  const ALTO = 200
  const M = { arriba: 12, der: 10, abajo: 26, izq: 40 }

  let datos = $derived(sesion.map((e, i) => ({ ...e, i, t: i * ritmo, tipo: tipoDe(e, prohibido) })))
  let total = $derived(sesion.length * ritmo)
  let tope = $derived.by(() => {
    const max = Math.max(0.4, ...sesion.map((e) => e.rt ?? 0))
    const paso = max <= 0.8 ? 0.2 : max <= 2 ? 0.5 : 1
    return { paso, max: Math.ceil(max / paso - 1e-9) * paso }
  })
  let marcasY = $derived(Array.from({ length: Math.round(tope.max / tope.paso) + 1 }, (_, k) => k * tope.paso))
  let marcasX = $derived.by(() => {
    const paso = [15, 30, 60, 120, 180, 300].find((p) => total / p <= 5) ?? 300
    return Array.from({ length: Math.floor(total / paso + 1e-9) + 1 }, (_, k) => k * paso)
  })

  const x = (t: number) => M.izq + (t / total) * (ancho - M.izq - M.der)
  const y = (rt: number) => M.arriba + (1 - rt / tope.max) * (ALTO - M.arriba - M.abajo)

  // Media de los 9 toques correctos más cercanos: enseña si el ritmo se acelera o decae.
  let linea = $derived.by(() => {
    const b = datos.filter((d) => d.tipo === 'bien')
    return b.map((d, k) => {
      const v = b.slice(Math.max(0, k - 4), k + 5)
      return `${k ? 'L' : 'M'}${x(d.t).toFixed(1)} ${y(v.reduce((s, e) => s + e.rt!, 0) / v.length).toFixed(1)}`
    }).join('')
  })

  let activo = $state(-1)
  function mover(e: PointerEvent & { currentTarget: SVGSVGElement }) {
    const px = e.clientX - e.currentTarget.getBoundingClientRect().left
    const t = ((px - M.izq) / (ancho - M.izq - M.der)) * total
    activo = Math.max(0, Math.min(datos.length - 1, Math.round(t / ritmo)))
  }
  const DESCRIPCION: Record<Tipo, string> = {
    bien: 'respuesta', frenado: 'frenado', escapado: 'se escapó', omitido: 'sin respuesta',
  }
  const describir = (d: (typeof datos)[number]) =>
    `${mmss(d.t)} · dígito ${d.digito} · ${DESCRIPCION[d.tipo]}${d.rt !== null ? ` en ${seg(d.rt, 2)}` : ''}`

  let errores = $derived(datos.filter((d) => d.tipo === 'escapado' || d.tipo === 'omitido'))
</script>

<figure>
  <figcaption>Tiempo de respuesta durante la sesión</figcaption>
  <ul class="clave">
    <li><svg width="22" height="12"><path d="M1 6H21" class="media" /></svg>Tu ritmo</li>
    <li><svg width="14" height="14"><path d="M3 3l8 8M11 3l-8 8" class="escapado" /></svg>Tocaste el {prohibido}</li>
    <li><svg width="14" height="14"><path d="M7 2l5 9H2z" class="omitido" /></svg>Sin respuesta</li>
  </ul>
  <div bind:clientWidth={ancho}>
    <svg width={ancho} height={ALTO} role="img" aria-label="Gráfica del tiempo de respuesta. Los errores se detallan en la lista de abajo."
         onpointermove={mover} onpointerdown={mover} onpointerleave={() => (activo = -1)}>
      {#each marcasY as v}
        <line x1={M.izq} x2={ancho - M.der} y1={y(v)} y2={y(v)} class="rejilla" />
        <text x={M.izq - 6} y={y(v) + 4} text-anchor="end">{seg(v, 1)}</text>
      {/each}
      {#each marcasX as v}
        <text x={x(v)} y={ALTO - 8} text-anchor={v === 0 ? 'start' : x(v) > ancho - 30 ? 'end' : 'middle'}>{mmss(v)}</text>
      {/each}
      {#each datos as d (d.i)}
        {#if d.tipo === 'bien'}<circle cx={x(d.t)} cy={y(d.rt!)} r={datos.length > 300 ? 1.2 : 2} class="punto" />{/if}
      {/each}
      <path d={linea} class="media" />
      {#each errores as d (d.i)}
        {#if d.tipo === 'escapado'}
          <g transform="translate({x(d.t)} {y(d.rt!)})"><path d="M-4 -4l8 8M4 -4l-8 8" class="halo" /><path d="M-4 -4l8 8M4 -4l-8 8" class="escapado" /></g>
        {:else}
          <path transform="translate({x(d.t)} {y(0) - 5})" d="M0 -5l5 9h-10z" class="omitido" />
        {/if}
      {/each}
      {#if activo >= 0}<line x1={x(datos[activo].t)} x2={x(datos[activo].t)} y1={M.arriba} y2={y(0)} class="guia" />{/if}
    </svg>
  </div>
  <p class="detalle">{activo >= 0 ? describir(datos[activo]) : 'Pasa el dedo o el cursor por la gráfica para ver cada dígito.'}</p>
  {#if errores.length}
    <details>
      <summary>Ver los errores uno por uno ({errores.length})</summary>
      <ol>{#each errores as d (d.i)}<li>{describir(d)}</li>{/each}</ol>
    </details>
  {/if}
</figure>

<style>
  figure { margin: 0 0 2rem; }
  figcaption { font-family: var(--titulos); font-weight: 600; font-size: 1.15rem; margin-bottom: 0.4rem; }
  .clave { list-style: none; margin: 0 0 0.6rem; padding: 0; display: flex; flex-wrap: wrap; gap: 0.3rem 1.2rem; font-size: 0.85rem; color: var(--texto-suave); }
  .clave li { display: flex; align-items: center; gap: 0.4rem; }
  svg { display: block; touch-action: pan-y; }
  text { font-size: 11px; fill: var(--texto-suave); font-variant-numeric: tabular-nums; }
  .rejilla { stroke: var(--borde); }
  .guia { stroke: var(--texto-suave); }
  .punto { fill: var(--acento); opacity: 0.35; }
  .media { fill: none; stroke: var(--acento); stroke-width: 2; stroke-linejoin: round; }
  .halo { stroke: var(--fondo); stroke-width: 6; stroke-linecap: round; }
  .escapado { stroke: var(--naranja); stroke-width: 2.5; stroke-linecap: round; }
  .omitido { fill: var(--morado); stroke: var(--fondo); stroke-width: 1; }
  .detalle { margin: 0.4rem 0 0.8rem; min-height: 1.3em; font-size: 0.85rem; color: var(--texto-suave); }
  details { font-size: 0.9rem; }
  summary { cursor: pointer; color: var(--texto-suave); }
  ol { margin: 0.5rem 0 0; padding-left: 1.8rem; line-height: 1.6; }
</style>
