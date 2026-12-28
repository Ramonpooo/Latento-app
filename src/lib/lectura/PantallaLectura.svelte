<script lang="ts">
  // Ejercicio de Lectura, en dos modos:
  //  - 'fijo':  la línea cambia sola a intervalos regulares (velocidad elegida en ppm).
  //  - 'libre': el lector pasa a la línea siguiente con un clic; la velocidad la marca él.
  // Ajustes → lectura en pantalla negra, una línea → cuestionario → resultado.
  import { onDestroy } from 'svelte'
  import { buscar } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from '../pantallas/Volver.svelte'
  import Cuestionario from './Cuestionario.svelte'
  import SelectorTexto from './SelectorTexto.svelte'
  import { buscarTexto, DIFICULTADES, LONGITUDES, type Nivel } from './textos'
  import {
    PALABRAS_MAX, PPM_MIN, PPM_MAX, palabrasDe, intervalo, lineas, tamanoQueCabe, mmss,
  } from './motor'

  let { modo }: { modo: 'fijo' | 'libre' } = $props()

  type Fase = 'ajustes' | 'leyendo' | 'cuestionario' | 'resultado'
  const FUENTE = 'Georgia, "Iowan Old Style", Palatino, serif'
  const ejercicio = $derived(buscar(modo === 'fijo' ? 'lectura' : 'lectura-libre')!)
  const titulo = $derived(ejercicio.nombre)

  let fase: Fase = $state('ajustes')
  let dificultad: Nivel = $state(1)
  let longitud: Nivel = $state(1)
  let n = $state(3)        // palabras por línea (1..10)
  let ppm = $state(250)    // velocidad elegida (solo modo fijo)

  let texto = $derived(buscarTexto(dificultad, longitud))
  let palabras = $derived(palabrasDe(texto.cuerpo))

  // Estado de la lectura
  let indice = $state(0)              // primera palabra de la línea visible
  let pausa = $state(false)
  let leidas = $state(0)              // palabras de las líneas ya completadas
  let segundosActivos = $state(0)     // tiempo de lectura sin contar pausas
  let segundosAlCambiar = $state(0)   // tiempo activo al completar la última línea
  let enLinea = 0                     // segundos que lleva visible la línea actual (modo fijo)
  let anchoPantalla = $state(window.innerWidth)

  let linea = $derived(palabras.slice(indice, indice + n))
  // Velocidad calculada: palabras completadas / tiempo real de lectura.
  let ppmMedido = $derived(
    segundosAlCambiar > 0 ? Math.round((leidas * 60) / segundosAlCambiar) : modo === 'fijo' ? ppm : 0,
  )
  let tamano = $derived(
    tamanoQueCabe(lineas(palabras, n), FUENTE, Math.min(anchoPantalla * 0.9, 1400), 56),
  )

  let aciertos = $state(0)
  let respuestas: number[] = $state([])

  // ── Reloj ──────────────────────────────────────────────
  let raf = 0
  let anterior = 0
  function bucle(ahora: number) {
    const dt = Math.min((ahora - anterior) / 1000, 0.25)
    anterior = ahora
    if (fase === 'leyendo' && !pausa) {
      segundosActivos += dt
      if (modo === 'fijo') {
        enLinea += dt
        const dur = intervalo(linea.length, ppm)
        if (enLinea >= dur) {
          enLinea -= dur
          siguienteLinea()
        }
      }
    }
    if (fase === 'leyendo') raf = requestAnimationFrame(bucle)
  }

  function siguienteLinea() {
    leidas += linea.length
    segundosAlCambiar = segundosActivos
    indice += linea.length
    if (indice >= palabras.length) terminarLectura()
  }

  function comenzar() {
    indice = 0; leidas = 0; segundosActivos = 0; segundosAlCambiar = 0; enLinea = 0
    pausa = false
    fase = 'leyendo'
    anterior = performance.now()
    raf = requestAnimationFrame(bucle)
  }

  function terminarLectura() {
    cancelAnimationFrame(raf)
    fase = 'cuestionario'
  }

  function alTerminarCuestionario(r: number[]) {
    respuestas = r
    aciertos = r.filter((x, i) => x === texto.preguntas[i].correcta).length
    fase = 'resultado'
  }

  onDestroy(() => cancelAnimationFrame(raf))

  // ── Clic, teclado y pestaña ────────────────────────────
  function clicPantalla() {
    if (modo === 'libre' && !pausa) siguienteLinea()
    else pausa = !pausa
  }

  const limitar = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
  function tecla(e: KeyboardEvent) {
    if (fase !== 'leyendo') return
    const k = e.key
    if (k === 'Escape') { e.preventDefault(); pausa = !pausa; return }
    if (modo === 'libre') {
      if ((k === ' ' || k === 'Enter') && !pausa) { e.preventDefault(); if (!e.repeat) siguienteLinea() }
      return
    }
    if (k === ' ') { e.preventDefault(); pausa = !pausa }
    else if (k === 'ArrowUp') { e.preventDefault(); ppm = limitar(ppm + 10, PPM_MIN, PPM_MAX) }
    else if (k === 'ArrowDown') { e.preventDefault(); ppm = limitar(ppm - 10, PPM_MIN, PPM_MAX) }
    else if (k === 'ArrowRight') { e.preventDefault(); n = limitar(n + 1, 1, PALABRAS_MAX) }
    else if (k === 'ArrowLeft') { e.preventDefault(); n = limitar(n - 1, 1, PALABRAS_MAX) }
  }
  function visibilidad() {
    if (document.hidden && fase === 'leyendo') pausa = true
  }
</script>

<svelte:window onkeydown={tecla} onresize={() => (anchoPantalla = window.innerWidth)} />
<svelte:document onvisibilitychange={visibilidad} />

{#snippet controles()}
  <label>
    <span>Palabras por línea <b>{n}</b></span>
    <input type="range" min="1" max={PALABRAS_MAX} step="1" bind:value={n} />
  </label>
  {#if modo === 'fijo'}
    <label>
      <span>Velocidad <b>{ppm} ppm</b>
        <small>· una línea cada {intervalo(n, ppm).toFixed(2).replace('.', ',')} s</small></span>
      <input type="range" min={PPM_MIN} max={PPM_MAX} step="10" bind:value={ppm} />
    </label>
  {/if}
{/snippet}

{#if fase === 'ajustes'}
  <main class="claro">
    <Volver />
    <p class="marca">{titulo}</p>
    <h1>{texto.titulo}</h1>
    <p class="sub">
      {palabras.length} palabras{modo === 'fijo' ? ` · unos ${mmss((palabras.length * 60) / ppm)} a esta velocidad` : ''}
    </p>
    <div class="etiquetas"><Etiquetas capacidades={ejercicio.capacidades} nombres /></div>

    <section class="ajustes">
      <SelectorTexto bind:dificultad bind:longitud />
      {@render controles()}
    </section>

    <button class="principal" onclick={comenzar}>Comenzar</button>
    <p class="nota">
      Al final habrá 10 preguntas sobre el texto.<br />
      {#if modo === 'fijo'}
        Durante la lectura: <kbd>espacio</kbd> pausa · <kbd>↑</kbd><kbd>↓</kbd> velocidad ·
        <kbd>←</kbd><kbd>→</kbd> palabras por línea. En pantalla táctil, toca para pausar.
      {:else}
        Haz clic (o pulsa <kbd>espacio</kbd>) para pasar a la línea siguiente.
        <kbd>Esc</kbd> o el botón ❚❚ para pausar.
      {/if}
    </p>
  </main>

{:else if fase === 'leyendo'}
  <div class="negro" class:libre={modo === 'libre'} onclick={clicPantalla} role="presentation">
    {#if modo === 'libre'}
      <button class="boton-pausa" aria-label="Pausa"
              onclick={(e) => { e.stopPropagation(); pausa = true }}>❚❚</button>
    {/if}
    <span class="velocidad" aria-label="Velocidad de lectura">{ppmMedido ? `${ppmMedido} ppm` : '— ppm'}</span>
    <p class="linea" style:font-size="{tamano}px" style:font-family={FUENTE}>
      {linea.join(' ')}
    </p>

    {#if pausa}
      <div class="pausa" onclick={(e) => e.stopPropagation()} role="presentation">
        <p class="titulo-pausa">En pausa</p>
        {@render controles()}
        <div class="botones">
          <button class="principal" onclick={() => (pausa = false)}>Continuar</button>
          <button class="secundario" onclick={terminarLectura}>Ir a las preguntas</button>
          <button class="secundario" onclick={() => { cancelAnimationFrame(raf); fase = 'ajustes' }}>Salir</button>
        </div>
      </div>
    {/if}
  </div>

{:else if fase === 'cuestionario'}
  <main class="claro">
    <Cuestionario preguntas={texto.preguntas} alTerminar={alTerminarCuestionario} />
  </main>

{:else}
  <main class="claro">
    <Volver />
    <p class="marca">{titulo} · Resultado</p>
    <h1>{aciertos} / {texto.preguntas.length}</h1>
    <p class="sub">respuestas correctas · {Math.round((100 * aciertos) / texto.preguntas.length)} % de comprensión</p>

    <dl class="cifras">
      <div><dt>Velocidad media</dt><dd>{ppmMedido} ppm</dd></div>
      <div><dt>Tiempo de lectura</dt><dd>{mmss(segundosAlCambiar)}</dd></div>
      <div><dt>Palabras leídas</dt><dd>{leidas} de {palabras.length}</dd></div>
      <div class="ancho">
        <dt>Texto</dt>
        <dd class="texto-dd">{texto.titulo}<br />
          <small>{DIFICULTADES[dificultad - 1].nombre} · {LONGITUDES[longitud - 1].nombre}</small></dd>
      </div>
    </dl>

    <ol class="revision">
      {#each texto.preguntas as p, i}
        {@const bien = respuestas[i] === p.correcta}
        <li class:bien>
          <span class="enunciado">{p.enunciado}</span>
          {#if bien}
            <span class="resp">✓ {p.opciones[p.correcta]}</span>
          {:else}
            <span class="resp">✗ {p.opciones[respuestas[i]]} → <b>{p.opciones[p.correcta]}</b></span>
          {/if}
        </li>
      {/each}
    </ol>

    <div class="botones">
      <button class="principal" onclick={() => (fase = 'ajustes')}>Leer otra vez</button>
      <a class="secundario" href="#/">Volver a los ejercicios</a>
    </div>
  </main>
{/if}

<style>
  .claro { max-width: 680px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.3rem 0; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  .sub { margin: 0 0 1.5rem; color: var(--texto-suave); }

  .etiquetas { margin-bottom: 1.5rem; }

  .ajustes, .pausa { display: flex; flex-direction: column; gap: 1.2rem; }
  .ajustes {
    padding: 1.2rem; margin-bottom: 1.5rem;
    background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio);
  }
  label { display: flex; flex-direction: column; gap: 0.4rem; }
  label small { color: var(--texto-suave); font-weight: normal; }
  input[type='range'] { width: 100%; accent-color: var(--acento); }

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

  /* Pantalla de lectura: fondo negro, texto blanco, una línea. */
  .negro {
    position: fixed; inset: 0; background: #000; color: #fff;
    display: grid; place-items: center; cursor: default; user-select: none;
  }
  .negro.libre { cursor: pointer; }
  .linea { margin: 0; white-space: nowrap; line-height: 1.2; }
  .velocidad {
    position: absolute; top: 1rem; right: 1.2rem;
    font-size: 0.8rem; color: #555; font-variant-numeric: tabular-nums;
  }
  .boton-pausa {
    position: absolute; top: 0.6rem; left: 0.8rem; background: none; border: 0;
    color: #555; font-size: 0.9rem; padding: 0.4rem 0.6rem; cursor: pointer;
  }
  .boton-pausa:hover { color: #aaa; }
  .pausa {
    position: absolute; inset: auto 0 0 0; padding: 1.5rem max(1.2rem, calc(50vw - 320px)) 2rem;
    background: #111; color: #ddd; border-top: 1px solid #222; cursor: default;
  }
  .titulo-pausa { margin: 0; font-family: var(--titulos); font-size: 1.3rem; color: #fff; }
  .pausa .secundario { border-color: #333; }
  .pausa label small { color: #888; }

  /* Resultado */
  .cifras { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0.8rem; margin: 0 0 1.5rem; }
  .cifras div { background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); padding: 0.8rem 1rem; }
  .cifras dt { font-size: 0.8rem; color: var(--texto-suave); }
  .cifras dd { margin: 0.2rem 0 0; font-size: 1.3rem; font-variant-numeric: tabular-nums; }
  .cifras .ancho { grid-column: 1 / -1; }
  .cifras .texto-dd { font-size: 0.95rem; line-height: 1.3; }
  .texto-dd small { color: var(--texto-suave); }
  .revision { padding-left: 1.4rem; margin: 0 0 2rem; display: flex; flex-direction: column; gap: 0.7rem; }
  .revision li { line-height: 1.4; }
  .enunciado { display: block; }
  .resp { font-size: 0.9rem; color: var(--naranja); }
  .bien .resp { color: var(--acento); }
</style>
