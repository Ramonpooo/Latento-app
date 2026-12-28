<script lang="ts">
  // Tablas de Schulte, en dos ejercicios:
  //  - 'clasica':    tocar los números en orden.
  //  - 'alternante': dos series de colores, alternando una y otra (Gorbov-Schulte).
  // Ajustes → instrucción → tabla (→ instrucción → segunda tabla) → resultado.
  // El tiempo no se muestra durante el ejercicio: solo al final.
  import { onDestroy } from 'svelte'
  import { buscar } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from '../pantallas/Volver.svelte'
  import {
    LADO_MIN, LADO_MAX, NIVELES, nivelDe, crearBloques, crearTabla, suma, seg,
    type Ajustes, type Bloque, type Celda, type Distractores, type Ficha, type Modo,
  } from './motor'

  let { modo }: { modo: Modo } = $props()

  const ejercicio = $derived(buscar(modo === 'clasica' ? 'schulte' : 'schulte-alternante')!)

  type Fase = 'ajustes' | 'instruccion' | 'tabla' | 'resultado'
  let fase: Fase = $state('ajustes')
  // svelte-ignore state_referenced_locally
  let ajustes: Ajustes = $state({ ...NIVELES[modo][0] })
  let medirCoste = $state(true)   // solo alternante
  let nivel = $derived(nivelDe(modo, ajustes))

  let bloques: Bloque[] = $state([])
  let actual = $state(0)
  let bloque = $derived(bloques[actual])
  let celdas: Celda[] = $state([])
  let paso = $state(0)            // siguiente ficha de la secuencia
  let pausa = $state(false)
  let destello: { paso: number; bien: boolean } | null = $state(null)

  interface Registro { bloque: Bloque; tiempos: number[]; errores: number }
  let registros: Registro[] = $state([])
  let tiempos: number[] = []      // segundos empleados en cada ficha
  let errores = 0

  // ── Tiempo activo (sin pausas) ─────────────────────────
  let acumulado = 0
  let inicio = 0
  let ultimo = 0                  // tiempo activo del último acierto
  const activo = () => acumulado + (performance.now() - inicio) / 1000

  let relojDestello = 0
  let relojFin = 0
  onDestroy(() => { clearTimeout(relojDestello); clearTimeout(relojFin) })

  function comenzar() {
    bloques = crearBloques(modo, ajustes, medirCoste)
    registros = []
    actual = 0
    fase = 'instruccion'
  }

  function mostrarTabla() {
    celdas = crearTabla(bloque.secuencia, modo === 'clasica' ? ajustes.distractores : 'ninguno')
    paso = 0; tiempos = []; errores = 0; destello = null; pausa = false
    acumulado = 0; ultimo = 0; inicio = performance.now()
    fase = 'tabla'
  }

  function tocar(c: Celda) {
    if (pausa || paso >= bloque.secuencia.length) return
    if (ajustes.apagar && c.paso < paso) return
    const bien = c.paso === paso
    if (bien) {
      const t = activo()
      tiempos.push(t - ultimo)
      ultimo = t
      paso++
      // Breve espera para que el último toque no pulse un botón de la pantalla siguiente.
      if (paso === bloque.secuencia.length) relojFin = setTimeout(terminarTabla, 500)
    } else errores++
    destello = { paso: c.paso, bien }
    clearTimeout(relojDestello)
    relojDestello = setTimeout(() => (destello = null), 250)
  }

  function terminarTabla() {
    registros.push({ bloque, tiempos, errores })
    if (actual + 1 < bloques.length) { actual++; fase = 'instruccion' }
    else fase = 'resultado'
  }

  function pausar() {
    if (fase !== 'tabla' || pausa || paso >= bloque.secuencia.length) return
    acumulado = activo()
    pausa = true
  }
  function continuar() {
    inicio = performance.now()
    pausa = false
  }

  function tecla(e: KeyboardEvent) {
    if (fase !== 'tabla' || e.key !== 'Escape') return
    e.preventDefault()
    if (pausa) continuar()
    else pausar()
  }

  const nombreFicha = (f: Ficha) =>
    modo === 'clasica' ? `${f.valor}` : `${f.valor} ${f.serie === 0 ? 'azul' : 'naranja'}`

  // ── Resultado ──────────────────────────────────────────
  let coste = $derived(
    registros.length === 2 ? suma(registros[1].tiempos) - suma(registros[0].tiempos) : null,
  )
  const signo = (x: number) => (x < 0 ? '−' : '+')

  const DISTRACTORES: { id: Distractores; nombre: string }[] = [
    { id: 'ninguno', nombre: 'Ninguno' },
    { id: 'colores', nombre: 'Colores' },
    { id: 'todo', nombre: 'Colores, tamaños y giros' },
  ]
</script>

<svelte:window onkeydown={tecla} />
<svelte:document onvisibilitychange={() => { if (document.hidden) pausar() }} />

{#snippet opciones(titulo: string, lista: { nombre: string; activa: boolean; elegir: () => void }[], detalle = '')}
  <div class="campo" role="group" aria-label={titulo}>
    <span>{titulo}{#if detalle}<small> · {detalle}</small>{/if}</span>
    <div class="opciones">
      {#each lista as o (o.nombre)}
        <button type="button" class:activa={o.activa} aria-pressed={o.activa} onclick={o.elegir}>{o.nombre}</button>
      {/each}
    </div>
  </div>
{/snippet}

{#if fase === 'ajustes'}
  <main>
    <Volver />
    <h1>{ejercicio.nombre}</h1>
    <p class="sub">
      {modo === 'clasica'
        ? 'Encuentra los números en orden, lo más rápido que puedas.'
        : 'Encuentra dos series de números a la vez, alternando los colores.'}
    </p>
    <div class="etiquetas"><Etiquetas capacidades={ejercicio.capacidades} nombres /></div>

    <section class="ajustes">
      {@render opciones('Nivel', NIVELES[modo].map((n, i) => ({
        nombre: `${i + 1}`, activa: nivel === i + 1, elegir: () => (ajustes = { ...n }),
      })), nivel ? '' : 'personalizado')}

      <label class="campo">
        <span>Tamaño <b>{ajustes.lado} × {ajustes.lado}</b><small> · {ajustes.lado ** 2} números</small></span>
        <input type="range" min={LADO_MIN} max={LADO_MAX} step="1" bind:value={ajustes.lado} />
      </label>

      {#if modo === 'clasica'}
        {@render opciones('Orden', [
          { nombre: 'Ascendente', activa: !ajustes.descendente, elegir: () => (ajustes.descendente = false) },
          { nombre: 'Descendente', activa: ajustes.descendente, elegir: () => (ajustes.descendente = true) },
        ])}
        {@render opciones('Distractores', DISTRACTORES.map((d) => ({
          nombre: d.nombre, activa: ajustes.distractores === d.id, elegir: () => (ajustes.distractores = d.id),
        })))}
      {:else}
        {@render opciones('Sentido', [
          { nombre: 'Las dos series suben', activa: !ajustes.opuestas, elegir: () => (ajustes.opuestas = false) },
          { nombre: 'Una sube y otra baja', activa: ajustes.opuestas, elegir: () => (ajustes.opuestas = true) },
        ])}
      {/if}

      {@render opciones('Números encontrados', [
        { nombre: 'Se apagan', activa: ajustes.apagar, elegir: () => (ajustes.apagar = true) },
        { nombre: 'Siguen igual', activa: !ajustes.apagar, elegir: () => (ajustes.apagar = false) },
      ])}

      {#if modo === 'alternante'}
        <label class="casilla">
          <input type="checkbox" bind:checked={medirCoste} />
          <span>Medir el coste de cambio<small> · añade antes una tabla sin alternar, para comparar</small></span>
        </label>
      {/if}
    </section>

    <button class="principal" onclick={comenzar}>Comenzar</button>
    <p class="nota">
      Intenta mantener la mirada en el centro de la tabla. El tiempo se muestra al final.<br />
      <kbd>Esc</kbd> o el botón ❚❚ para pausar.
    </p>
  </main>

{:else if fase === 'instruccion'}
  <main class="centrado">
    {#if bloques.length > 1}<p class="marca">Tabla {actual + 1} de {bloques.length} · {bloque.nombre}</p>{/if}
    <p class="instruccion">{bloque.instruccion}</p>
    <button class="principal" onclick={mostrarTabla}>Mostrar la tabla</button>
    <button class="salir" onclick={() => (fase = 'ajustes')}>Salir</button>
  </main>

{:else if fase === 'tabla'}
  <div class="juego">
    <button class="boton-pausa" aria-label="Pausa" onclick={pausar}>❚❚</button>
    {#if pausa}
      <div class="pausa">
        <h2>En pausa</h2>
        <p>Te toca: <b>{nombreFicha(bloque.secuencia[paso])}</b></p>
        <div class="botones">
          <button class="principal" onclick={continuar}>Continuar</button>
          <button class="secundario" onclick={() => (fase = 'ajustes')}>Salir</button>
        </div>
      </div>
    {:else}
      <div class="tabla" class:alternante={modo === 'alternante'} style:--lado={ajustes.lado}>
        {#each celdas as c (c.paso)}
          <button
            class="celda {c.color >= 0 ? `color${c.color}` : ''}"
            class:naranja={c.ficha.serie === 1}
            class:apagada={ajustes.apagar && c.paso < paso}
            class:bien={destello?.paso === c.paso && destello.bien}
            class:mal={destello?.paso === c.paso && !destello.bien}
            aria-label={nombreFicha(c.ficha)}
            onpointerdown={(e) => { if (e.button === 0) tocar(c) }}
            onclick={(e) => { if (e.detail === 0) tocar(c) }}
          ><span style:transform="rotate({c.giro}deg) scale({c.escala})">{c.ficha.valor}</span></button>
        {/each}
      </div>
    {/if}
  </div>

{:else}
  <main>
    <Volver />
    <p class="marca">{ejercicio.nombre} · Resultado</p>
    <h1>{seg(suma(registros[registros.length - 1].tiempos))}</h1>
    <p class="sub">
      {nivel ? `Nivel ${nivel}` : 'Personalizado'} · tabla de {ajustes.lado} × {ajustes.lado}
    </p>

    {#if coste !== null}
      <div class="coste">
        <p>Coste de cambio <b>{signo(coste)}{seg(Math.abs(coste))}</b></p>
        <small>
          Lo que tardaste de más (o de menos) alternando, frente a la misma tarea sin alternar:
          {signo(coste)}{seg(Math.abs(coste) / ajustes.lado ** 2, 2)} por número.
        </small>
      </div>
    {/if}

    {#each registros as r (r.bloque.nombre)}
      {@const total = suma(r.tiempos)}
      {@const max = Math.max(...r.tiempos)}
      {@const lento = r.tiempos.indexOf(max)}
      <section class="registro">
        {#if registros.length > 1}<h2>{r.bloque.nombre}</h2>{/if}
        <dl class="cifras">
          <div><dt>Tiempo</dt><dd>{seg(total)}</dd></div>
          <div><dt>Errores</dt><dd>{r.errores}</dd></div>
          <div><dt>Media por número</dt><dd>{seg(total / r.tiempos.length, 2)}</dd></div>
          <div><dt>El que más costó</dt><dd>{nombreFicha(r.bloque.secuencia[lento])}<small> · {seg(max)}</small></dd></div>
        </dl>
        <p class="titulo-barras">Tiempo en encontrar cada número, en el orden en que los tocaste</p>
        <div class="barras" aria-hidden="true">
          {#each r.tiempos as t, i}
            <span class:lento={i === lento} style:height="{(100 * t) / max}%"
                  title="{nombreFicha(r.bloque.secuencia[i])}: {seg(t, 2)}"></span>
          {/each}
        </div>
      </section>
    {/each}

    <div class="botones">
      <button class="principal" onclick={comenzar}>Otra vez</button>
      <button class="secundario" onclick={() => (fase = 'ajustes')}>Cambiar ajustes</button>
      <a class="secundario" href="#/">Volver a los ejercicios</a>
    </div>
  </main>
{/if}

<style>
  main { max-width: 680px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.8rem 0 0.3rem; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  h2 { margin: 0 0 0.8rem; font-size: 1.3rem; }
  .sub { margin: 0 0 1.5rem; color: var(--texto-suave); }
  .etiquetas { margin-bottom: 1.5rem; }
  small { color: var(--texto-suave); font-weight: normal; }
  span > small, dd > small { margin-left: 0.3em; }

  .ajustes {
    display: flex; flex-direction: column; gap: 1.2rem; padding: 1.2rem; margin-bottom: 1.5rem;
    background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio);
  }
  .campo { display: flex; flex-direction: column; gap: 0.4rem; }
  .casilla { display: flex; gap: 0.6rem; align-items: baseline; }
  input { accent-color: var(--acento); }
  input[type='range'] { width: 100%; }
  .opciones { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .opciones button {
    background: none; border: 1px solid var(--borde); border-radius: 999px;
    padding: 0.4rem 1rem; font-size: 0.95rem; color: var(--texto-suave); cursor: pointer;
  }
  .opciones .activa { background: var(--acento-claro); border-color: var(--acento); color: var(--acento); font-weight: 600; }

  .principal {
    background: var(--acento); color: white; border: 0; border-radius: 999px;
    padding: 0.75rem 2.2rem; font-size: 1.05rem; cursor: pointer;
  }
  .secundario {
    background: none; border: 1px solid var(--borde); border-radius: 999px; color: inherit;
    padding: 0.7rem 1.4rem; cursor: pointer; text-decoration: none; font-size: 0.95rem;
  }
  .botones { display: flex; flex-wrap: wrap; gap: 0.8rem; align-items: center; }
  .nota { color: var(--texto-suave); font-size: 0.85rem; line-height: 1.7; margin-top: 1.5rem; }
  kbd {
    font: inherit; font-size: 0.8em; padding: 0.05rem 0.35rem; margin: 0 0.1rem;
    border: 1px solid var(--borde); border-radius: 4px; background: var(--superficie);
  }

  .centrado {
    min-height: 100dvh; display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 1.5rem; text-align: center;
  }
  .instruccion { margin: 0; font-family: var(--titulos); font-size: clamp(1.4rem, 4vw, 1.9rem); line-height: 1.4; }
  .salir { background: none; border: 0; color: var(--texto-suave); cursor: pointer; }

  /* Tabla */
  .juego { position: fixed; inset: 0; display: grid; place-items: center; background: var(--fondo); }
  .boton-pausa {
    position: absolute; top: 0.4rem; left: 0.6rem; background: none; border: 0;
    color: var(--texto-suave); font-size: 0.9rem; padding: 0.5rem 0.7rem; cursor: pointer;
  }
  .pausa { text-align: center; padding: 1.2rem; }
  .pausa .botones { justify-content: center; }
  .tabla {
    --ancho: min(94vw, 100dvh - 6rem, 640px);
    width: var(--ancho); height: var(--ancho);
    display: grid; grid-template-columns: repeat(var(--lado), 1fr); grid-auto-rows: 1fr; gap: 4px;
    font-size: calc(var(--ancho) / var(--lado) * 0.42);
    touch-action: none; user-select: none; -webkit-user-select: none;
  }
  .celda {
    display: grid; place-items: center; min-width: 0; min-height: 0; padding: 0; overflow: hidden;
    background: var(--superficie); color: var(--texto); border: 1px solid var(--borde); border-radius: 8px;
    font-family: var(--sans); font-variant-numeric: tabular-nums; line-height: 1; cursor: pointer;
    touch-action: none; -webkit-tap-highlight-color: transparent;
  }
  .celda span { display: block; }
  .celda:focus-visible { outline: 3px solid var(--acento); }

  /* Las dos series se distinguen también por claridad, no solo por el tono. */
  .alternante .celda { background: #2b4f8c; color: #fff; border-color: transparent; }
  .alternante .celda.naranja { background: #f3b184; color: #2b2a33; }

  /* Distractores de color */
  .color0 { background: #cfe0f7; color: #234a80; }
  .color1 { background: #f8d9c6; color: #853f1b; }
  .color2 { background: #cfeae5; color: #1a5a54; }
  .color3 { background: #e2d6f5; color: #543694; }
  .color4 { background: #f7e9b5; color: #6b5200; }

  .celda.apagada { opacity: 0.15; cursor: default; }
  .celda.bien { box-shadow: inset 0 0 0 4px #35a08f; }
  .celda.mal { box-shadow: inset 0 0 0 4px #d23b3b; animation: temblor 0.25s; }
  @keyframes temblor { 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
  @media (prefers-reduced-motion: reduce) { .celda.mal { animation: none; } }

  /* Resultado */
  .coste { background: var(--acento-claro); border-radius: var(--radio); padding: 1rem 1.2rem; margin-bottom: 1.8rem; }
  .coste p { margin: 0 0 0.3rem; font-size: 1.15rem; }
  .registro { margin-bottom: 2rem; }
  .cifras { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.8rem; margin: 0 0 1rem; }
  .cifras div { background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); padding: 0.8rem 1rem; }
  .cifras dt { font-size: 0.8rem; color: var(--texto-suave); }
  .cifras dd { margin: 0.2rem 0 0; font-size: 1.2rem; font-variant-numeric: tabular-nums; }
  .cifras dd small { font-size: 0.85rem; }
  .titulo-barras { margin: 0 0 0.5rem; font-size: 0.85rem; color: var(--texto-suave); }
  .barras { display: flex; align-items: flex-end; gap: 2px; height: 80px; border-bottom: 1px solid var(--borde); }
  .barras span { flex: 1; min-height: 2px; background: var(--acento); border-radius: 3px 3px 0 0; }
  .barras .lento { background: var(--naranja); }
</style>
