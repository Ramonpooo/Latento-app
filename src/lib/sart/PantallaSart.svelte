<script lang="ts">
  // Todos menos el 3 (SART): se toca con cada dígito, menos con el prohibido.
  // Una sola realización, con los ajustes que elija el usuario:
  // ajustes → prepárate → sesión → resultado.
  import { onDestroy } from 'svelte'
  import { buscar } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from '../pantallas/Volver.svelte'
  import Grafica from './Grafica.svelte'
  import {
    CADA, RITMOS, VISIBLES, MINUTOS, INICIALES, crearSesion, anotar, tipoDe, resumen, seg, mmss,
    type Ajustes, type Ensayo,
  } from './motor'

  const ejercicio = buscar('todos-menos-uno')!
  const PREPARACION = 2

  type Fase = 'ajustes' | 'preparado' | 'sesion' | 'fin' | 'resultado'
  let fase = $state<Fase>('ajustes')
  let ajustes: Ajustes = $state({ ...INICIALES })
  let titulo = $derived(`Todos menos el ${ajustes.prohibido}`)
  let todoVisible = $derived(ajustes.visible >= ajustes.ritmo)

  let sesion: Ensayo[] = $state.raw([])
  let i = $state(0)
  let seVe = $state(false)
  let pausa = $state(false)
  let toque = $state(false)     // breve acuse de que el toque se registró
  let error = $state(false)     // aviso de error, si está activado
  let datos = $derived(fase === 'resultado' ? resumen(sesion, ajustes.prohibido) : null)

  // ── Reloj ──────────────────────────────────────────────
  // Cada ensayo empieza `ritmo` segundos después del anterior, sin acumular retrasos.
  let raf = 0
  let inicio = 0   // instante en que empezó el ensayo (o la preparación), en ms
  let relojToque = 0
  let relojError = 0
  let relojFin = 0

  function parar() {
    cancelAnimationFrame(raf)
    clearTimeout(relojToque); clearTimeout(relojError); clearTimeout(relojFin)
    toque = error = false
  }
  onDestroy(parar)

  function comenzar() {
    parar()
    sesion = crearSesion(ajustes)
    i = 0
    preparar()
  }

  function preparar() {
    pausa = false
    seVe = false
    fase = 'preparado'
    inicio = performance.now()
    raf = requestAnimationFrame(bucle)
  }

  function bucle(ahora: number) {
    const dt = ahora - inicio
    if (fase === 'preparado') {
      if (dt >= PREPARACION * 1000) { fase = 'sesion'; inicio = ahora; seVe = true }
    } else if (dt >= ajustes.ritmo * 1000 - 4) {
      if (ajustes.aviso && tipoDe(sesion[i], ajustes.prohibido) === 'omitido') avisar()
      if (i + 1 >= sesion.length) return terminar()
      i++
      // Si el navegador se atascó, el ensayo empieza ahora y no antes de verse.
      inicio += ajustes.ritmo * 1000
      if (ahora - inicio > 50) inicio = ahora
      seVe = true
    } else if (seVe && dt >= ajustes.visible * 1000 - 4) seVe = false
    raf = requestAnimationFrame(bucle)
  }

  function terminar() {
    parar()
    fase = 'fin'
    // Breve espera para que un último toque no pulse un botón del resultado.
    relojFin = setTimeout(() => (fase = 'resultado'), 1200)
  }

  function avisar() {
    error = true
    clearTimeout(relojError)
    relojError = setTimeout(() => (error = false), 250)
  }

  function responder(instante: number) {
    if (fase !== 'sesion' || pausa) return
    const antes = sesion[i].rt
    anotar(sesion, i, Math.max(0, instante - inicio) / 1000, ajustes)
    toque = true
    clearTimeout(relojToque)
    relojToque = setTimeout(() => (toque = false), 120)
    if (ajustes.aviso && antes === null && tipoDe(sesion[i], ajustes.prohibido) === 'escapado') avisar()
  }

  function pausar() {
    if (pausa || (fase !== 'sesion' && fase !== 'preparado')) return
    parar()
    seVe = false
    pausa = true
  }
  // El dígito interrumpido se repite desde el principio.
  function continuar() {
    sesion[i].rt = null
    preparar()
  }
  function salir() {
    parar()
    pausa = false
    fase = 'ajustes'
  }

  function tecla(e: KeyboardEvent) {
    if (fase !== 'sesion' && fase !== 'preparado') return
    if (e.key === 'Escape') {
      e.preventDefault()
      if (pausa) continuar()
      else pausar()
    } else if ((e.key === ' ' || e.key === 'Enter') && !pausa) {
      e.preventDefault()
      if (!e.repeat) responder(e.timeStamp)
    }
  }
</script>

<svelte:window onkeydown={tecla} />
<svelte:document onvisibilitychange={() => { if (document.hidden) pausar() }} />

{#snippet opciones(nombre: string, lista: { nombre: string; activa: boolean; elegir: () => void }[])}
  <div class="campo" role="group" aria-label={nombre}>
    <span>{nombre}</span>
    <div class="opciones">
      {#each lista as o (o.nombre)}
        <button type="button" class:activa={o.activa} aria-pressed={o.activa} onclick={o.elegir}>{o.nombre}</button>
      {/each}
    </div>
  </div>
{/snippet}

{#snippet deslizador(nombre: string, valores: number[], valor: number, texto: string, poner: (v: number) => void)}
  <label class="campo">
    <span>{nombre} <b>{texto}</b></span>
    <input type="range" min="0" max={valores.length - 1} step="1" aria-valuetext={texto}
           bind:value={() => valores.indexOf(valor), (k) => poner(valores[k])} />
  </label>
{/snippet}

{#if fase === 'ajustes'}
  <main>
    <Volver />
    <h1>{titulo}</h1>
    <p class="sub">
      Irán apareciendo números del 1 al 9. Toca la pantalla con cada uno, menos con el {ajustes.prohibido}.
      Es normal que la mente se vaya: lo que se entrena es volver.
    </p>
    <div class="etiquetas"><Etiquetas capacidades={ejercicio.capacidades} nombres /></div>

    <section class="ajustes">
      {@render opciones('Número prohibido', [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => ({
        nombre: `${d}`, activa: ajustes.prohibido === d, elegir: () => (ajustes.prohibido = d),
      })))}
      {@render opciones('Orden', [
        { nombre: 'Al azar', activa: !ajustes.secuencia, elegir: () => (ajustes.secuencia = false) },
        { nombre: 'En secuencia (1, 2, 3…)', activa: ajustes.secuencia, elegir: () => (ajustes.secuencia = true) },
      ])}
      {#if !ajustes.secuencia}
        {@render deslizador(`Frecuencia del ${ajustes.prohibido}`, CADA, ajustes.cada, `1 de cada ${ajustes.cada}`, (v) => (ajustes.cada = v))}
      {/if}
      {@render deslizador('Ritmo: un número cada', RITMOS, ajustes.ritmo, seg(ajustes.ritmo), (v) => (ajustes.ritmo = v))}
      {@render deslizador('Tiempo visible', VISIBLES, ajustes.visible, todoVisible ? 'todo el intervalo' : seg(ajustes.visible), (v) => (ajustes.visible = v))}
      {@render opciones('Tamaño del número', [
        { nombre: 'Variable', activa: ajustes.variable, elegir: () => (ajustes.variable = true) },
        { nombre: 'Fijo', activa: !ajustes.variable, elegir: () => (ajustes.variable = false) },
      ])}
      {@render opciones('Avisar de los errores', [
        { nombre: 'Solo al final', activa: !ajustes.aviso, elegir: () => (ajustes.aviso = false) },
        { nombre: 'También durante la sesión', activa: ajustes.aviso, elegir: () => (ajustes.aviso = true) },
      ])}
      {@render deslizador('Duración', MINUTOS, ajustes.minutos, `${ajustes.minutos} min`, (v) => (ajustes.minutos = v))}
    </section>

    <button class="principal" onclick={comenzar}>Comenzar</button>
    <p class="nota">También puedes responder con <kbd>espacio</kbd>. <kbd>Esc</kbd> o el botón ❚❚ para pausar.</p>
  </main>

{:else if fase === 'resultado' && datos}
  {@const prohibidos = datos.frenado + datos.escapado}
  <main>
    <Volver />
    <p class="marca">{titulo} · Resultado</p>
    <h1>{datos.frenado} de {prohibidos}</h1>
    <p class="sub">veces que salió el {ajustes.prohibido} y lograste no tocar</p>

    <dl class="cifras">
      <div><dt>Se te escapó el {ajustes.prohibido}</dt><dd>{datos.escapado}</dd></div>
      <div><dt>Números sin respuesta</dt><dd>{datos.omitido}<small> de {datos.bien + datos.omitido}</small></dd></div>
      <div><dt>Tiempo de respuesta medio</dt><dd>{datos.media === null ? '—' : seg(datos.media, 2)}</dd></div>
      <div><dt>Variación de tu ritmo</dt><dd>{datos.variacion === null ? '—' : `± ${seg(datos.variacion, 2)}`}</dd></div>
    </dl>
    <p class="nota explica">Cuanto menor es la variación, más regular fue tu atención. Es normal que cambie de un día a otro.</p>

    <Grafica {sesion} prohibido={ajustes.prohibido} ritmo={ajustes.ritmo} />

    <div class="botones">
      <button class="principal" onclick={comenzar}>Otra vez</button>
      <button class="secundario" onclick={() => (fase = 'ajustes')}>Cambiar ajustes</button>
      <a class="secundario" href="#/">Volver a los ejercicios</a>
    </div>
  </main>

{:else}
  <div class="escena" class:error onpointerdown={(e) => { if (e.button === 0) responder(e.timeStamp) }} role="presentation">
    {#if pausa}
      <div class="pausa">
        <h2>En pausa</h2>
        <p>Quedan {mmss((sesion.length - i) * ajustes.ritmo)}</p>
        <div class="botones">
          <button class="principal" onclick={continuar}>Continuar</button>
          <button class="secundario" onclick={salir}>Salir</button>
        </div>
      </div>
    {:else if fase === 'fin'}
      <p class="aviso">Terminaste</p>
    {:else}
      <button class="boton-pausa" aria-label="Pausa" onpointerdown={(e) => e.stopPropagation()} onclick={pausar}>❚❚</button>
      {#if fase === 'preparado'}
        <p class="aviso">Toca con todos,<br />menos con el <b>{ajustes.prohibido}</b></p>
      {:else if seVe}
        <p class="digito" style:--escala={sesion[i].escala}>{sesion[i].digito}</p>
      {:else}
        <span class="centro"></span>
      {/if}
      <span class="acuse" class:toque></span>
    {/if}
  </div>
{/if}

<style>
  main { max-width: 680px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.8rem 0 0.3rem; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  h2 { margin: 0 0 0.8rem; font-size: 1.3rem; }
  .sub { margin: 0 0 1.5rem; color: var(--texto-suave); line-height: 1.5; }
  .etiquetas { margin-bottom: 1.5rem; }

  .ajustes {
    display: flex; flex-direction: column; gap: 1.2rem; padding: 1.2rem; margin-bottom: 1.5rem;
    background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio);
  }
  .campo { display: flex; flex-direction: column; gap: 0.4rem; }
  input[type='range'] { width: 100%; accent-color: var(--acento); }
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
  .nota.explica { margin: 0 0 2rem; }
  kbd {
    font: inherit; font-size: 0.8em; padding: 0.05rem 0.35rem; margin: 0 0.1rem;
    border: 1px solid var(--borde); border-radius: 4px; background: var(--superficie);
  }

  /* Sesión: toda la pantalla responde al toque. */
  .escena {
    position: fixed; inset: 0; display: grid; place-items: center; background: var(--fondo); cursor: pointer;
    touch-action: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
  }
  .escena.error { box-shadow: inset 0 0 0 10px var(--naranja); }
  .digito {
    margin: 0; line-height: 1; font-weight: 600; font-variant-numeric: tabular-nums;
    font-size: calc(min(45vw, 45dvh, 15rem) * var(--escala));
  }
  .centro { width: 10px; height: 10px; border-radius: 50%; background: var(--borde); }
  .acuse {
    position: absolute; bottom: 12%; width: 44px; height: 6px; border-radius: 3px; background: var(--borde);
  }
  .acuse.toque { background: var(--texto-suave); }
  .aviso { margin: 0; text-align: center; font-family: var(--titulos); font-size: 1.7rem; line-height: 1.4; }
  .aviso b { font-size: 1.4em; }
  .boton-pausa {
    position: absolute; top: 0.4rem; left: 0.6rem; background: none; border: 0;
    color: var(--texto-suave); font-size: 0.9rem; padding: 0.5rem 0.7rem; cursor: pointer;
  }
  .pausa { text-align: center; padding: 1.2rem; cursor: default; }
  .pausa .botones { justify-content: center; }

  .cifras { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.8rem; margin: 0 0 0.8rem; }
  .cifras div { background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); padding: 0.8rem 1rem; }
  .cifras dt { font-size: 0.8rem; color: var(--texto-suave); }
  .cifras dd { margin: 0.2rem 0 0; font-size: 1.3rem; font-variant-numeric: tabular-nums; }
  .cifras small { margin-left: 0.3em; font-size: 0.85rem; color: var(--texto-suave); }
</style>
