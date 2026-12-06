<script lang="ts">
  // Laterespiración guiada: ajustes → guion (pasos 1–11, ver guion.ts) → pregunta (12) → ¿otra vez? (13)
  import { onDestroy } from 'svelte'
  import Volver from '../pantallas/Volver.svelte'
  import Ondas from './Ondas.svelte'
  import { SonidoRespiracion } from './sonido'
  import {
    RESPIRACIONES, PALABRAS, RITMO_LENTO, RITMO_RAPIDO, RITMO_INICIAL, crearGuion, momentoEn, llenadoLibre,
  } from './guion'

  type Fase = 'ajustes' | 'guiada' | 'pregunta' | 'otra'

  let fase: Fase = $state('ajustes')
  // El control va de lento (izquierda) a rápido (derecha); guardamos los segundos por respiración.
  let velocidad = $state(RITMO_LENTO + RITMO_RAPIDO - RITMO_INICIAL)
  let respiracion = $derived(RITMO_LENTO + RITMO_RAPIDO - velocidad)

  let guion = $derived(crearGuion(respiracion))
  let duracionTotal = $derived(guion.reduce((s, p) => s + p.dur, 0))

  let t = $state(0)          // segundos de guion transcurridos (sin pausas)
  let reloj = $state(0)      // reloj continuo: deriva suave de las ondas
  let pausa = $state(false)
  let respuesta: number | null = $state(null)

  let momento = $derived(momentoEn(guion, t))
  let paso = $derived(momento.paso)

  const sonido = new SonidoRespiracion()
  let ultimoIndice = -1

  // ── Reloj ──────────────────────────────────────────────
  let anterior = performance.now()
  let raf = requestAnimationFrame(bucle)
  function bucle(ahora: number) {
    const dt = Math.min((ahora - anterior) / 1000, 0.25)
    anterior = ahora
    reloj += dt
    if (fase === 'guiada' && !pausa) {
      t += dt
      const m = momentoEn(guion, t)
      if (m.indice !== ultimoIndice) {
        ultimoIndice = m.indice
        if (m.paso?.alEmpezar === 'campana') sonido.campana()
      }
      if (m.paso?.sonido) sonido.tono(m.v)
      else sonido.silenciar()
      if (!m.paso) {
        sonido.silenciar()
        fase = 'pregunta'
      }
    }
    raf = requestAnimationFrame(bucle)
  }
  onDestroy(() => { cancelAnimationFrame(raf); sonido.cerrar() })

  function comenzar() {
    sonido.preparar() // dentro del clic, para que el navegador permita el sonido después
    t = 0
    ultimoIndice = -1
    pausa = false
    respuesta = null
    fase = 'guiada'
  }

  function alternarPausa() {
    pausa = !pausa
    if (pausa) sonido.silenciar()
  }

  function responder(n: number) {
    respuesta = n
    fase = 'otra'
  }

  function tecla(e: KeyboardEvent) {
    if (fase === 'guiada' && (e.key === ' ' || e.key === 'Escape')) { e.preventDefault(); alternarPausa() }
  }
  function visibilidad() {
    if (document.hidden && fase === 'guiada' && !pausa) alternarPausa()
  }

  const minutos = (s: number) => Math.round(s / 60)
  const ESCALA = [1, 2, 3, 4, 5]
</script>

<svelte:window onkeydown={tecla} />
<svelte:document onvisibilitychange={visibilidad} />

{#if fase === 'ajustes'}
  <main>
    <Volver />
    <p class="marca">Latento · Entrenamiento</p>
    <h1>Laterespiración</h1>
    <p class="descripcion">
      Un ejercicio para entrenar la atención a través de la respiración. Primero lleva la atención
      a la sensación que genera el aire que entra y sale por tus fosas nasales. Manteniendo esa atención,
      harás diez respiraciones siguiendo el icono de ondas con los ojos abiertos, y otras diez con los ojos
      cerrados, con la guía de un sonido suave. Mantente atento y tranquilo, disfrútalo.
    </p>
    <p class="sub">Unos {minutos(duracionTotal)} minutos · {RESPIRACIONES} respiraciones con los ojos abiertos y {RESPIRACIONES} con los ojos cerrados</p>

    <div class="vista-previa"><Ondas v={llenadoLibre(reloj, respiracion)} t={reloj} /></div>

    <label class="ritmo">
      <span>Respira a tu ritmo, cómodo. Elige el ritmo de tu respiración.</span>
      <input type="range" min={RITMO_RAPIDO} max={RITMO_LENTO} step="1" bind:value={velocidad} />
      <span class="extremos"><small>Más lento</small><small>Más rápido</small></span>
    </label>

    <button class="principal" onclick={comenzar}>Comenzar</button>
    <p class="nota">
      En la segunda parte cerrarás los ojos: un sonido suave te guiará. Sube un poco el volumen.<br />
      <kbd>espacio</kbd> pausa.
    </p>
  </main>

{:else if fase === 'guiada'}
  <div class="sesion" class:cerrados={paso?.ojos === 'cerrados'}>
    <button class="esquina izq" onclick={() => { sonido.silenciar(); fase = 'ajustes' }}>← Salir</button>
    <button class="esquina der" onclick={alternarPausa} aria-label="Pausa">{pausa ? '▶' : '❚❚'}</button>

    <p class="palabra" aria-live="polite">
      {#if paso?.respiracion}
        {#key paso.respiracion}
          <span>{PALABRAS[(paso.respiracion - 1) % PALABRAS.length]}</span>
        {/key}
      {/if}
    </p>

    <div class="ondas" class:visibles={paso?.ondas}>
      <Ondas v={momento.v} t={reloj} />
    </div>

    <div class="indicacion" aria-live="polite">
      {#key momento.indice}
        <p class="texto">{paso?.texto}</p>
        {#if paso?.sub}<p class="subtexto">{paso.sub}</p>{/if}
      {/key}
    </div>

    <p class="contador">
      {#if paso?.respiracion}
        {paso.respiracion} / {RESPIRACIONES}
        {#if paso.ojos === 'abiertos'}<span class="pista">· mantén la mirada en las ondas</span>{/if}
      {/if}
    </p>

    {#if pausa}
      <div class="velo" onclick={alternarPausa} role="presentation">
        <p>En pausa</p>
        <button class="principal">Continuar</button>
      </div>
    {/if}
  </div>

{:else if fase === 'pregunta'}
  <main class="centrado">
    <h2>¿Lograste mantenerte en las sensaciones o estuviste pensando?</h2>
    <div class="escala" role="group" aria-label="Escala del 1 al 5">
      {#each ESCALA as n}
        <button onclick={() => responder(n)}>{n}</button>
      {/each}
    </div>
    <div class="extremos escala-extremos">
      <small>Todo el tiempo pensando</small>
      <small>Todo el tiempo en las sensaciones</small>
    </div>
  </main>

{:else}
  <main class="centrado">
    {#if respuesta !== null}<p class="eco">Tu respuesta: {respuesta} / 5</p>{/if}
    <h2>¿Quieres volverlo a intentar?</h2>
    <div class="botones">
      <button class="principal" onclick={comenzar}>Sí, otra vez</button>
      <a class="secundario" href="#/">No, volver a los ejercicios</a>
    </div>
    <button class="enlace" onclick={() => (fase = 'ajustes')}>Cambiar el ritmo</button>
  </main>
{/if}

<style>
  main { max-width: 620px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.3rem 0; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  .descripcion { margin: 0.6rem 0 0.8rem; line-height: 1.6; }
  .sub { margin: 0; color: var(--texto-suave); }

  .vista-previa { width: min(260px, 60vw); aspect-ratio: 1; margin: 1.5rem auto 1rem; }
  .ritmo { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.5rem; }
  .ritmo input { width: 100%; accent-color: var(--acento); }
  .extremos { display: flex; justify-content: space-between; color: var(--texto-suave); }

  .principal {
    background: var(--acento); color: white; border: 0; border-radius: 999px;
    padding: 0.75rem 2.2rem; font-size: 1.05rem; cursor: pointer;
  }
  .secundario {
    border: 1px solid var(--borde); border-radius: 999px; color: inherit;
    padding: 0.7rem 1.4rem; text-decoration: none; font-size: 0.95rem;
  }
  .enlace { background: none; border: 0; color: var(--texto-suave); cursor: pointer; margin-top: 1.2rem; text-decoration: underline; }
  .nota { color: var(--texto-suave); font-size: 0.85rem; line-height: 1.7; margin-top: 1.5rem; }
  kbd {
    font: inherit; font-size: 0.8em; padding: 0.05rem 0.35rem;
    border: 1px solid var(--borde); border-radius: 4px; background: var(--superficie);
  }

  /* Sesión guiada */
  .sesion {
    position: fixed; inset: 0; background: var(--fondo);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 1.5rem; padding: 1rem; text-align: center; transition: background 2s;
  }
  .sesion.cerrados { background: color-mix(in srgb, var(--fondo) 85%, #000); }
  .esquina {
    position: absolute; top: 0.8rem; background: none; border: 0; cursor: pointer;
    color: var(--texto-suave); font-size: 0.9rem; padding: 0.4rem 0.6rem; opacity: 0.6;
  }
  .esquina:hover { opacity: 1; }
  .izq { left: 0.8rem; }
  .der { right: 0.8rem; }

  .palabra {
    margin: 0 0 -0.4rem; min-height: 1.25em; color: var(--azul); line-height: 1.2;
    font-family: var(--titulos); font-size: clamp(2.2rem, min(8vw, 7vh), 4rem); letter-spacing: 0.01em;
  }
  .palabra span { display: inline-block; animation: aparecer 1.6s ease-out; }
  .ondas { width: min(360px, 70vw, 45vh); aspect-ratio: 1; opacity: 0; transition: opacity 2.5s ease; }
  .ondas.visibles { opacity: 1; }

  .indicacion { min-height: 5.5rem; max-width: 34rem; }
  .texto {
    margin: 0; font-family: var(--titulos); font-size: clamp(1.5rem, 4.5vw, 2.3rem); line-height: 1.25;
    animation: aparecer 1.2s ease-out;
  }
  .subtexto { margin: 0.5rem 0 0; color: var(--texto-suave); font-size: clamp(1rem, 2.6vw, 1.2rem); animation: aparecer 1.6s ease-out; }
  @keyframes aparecer { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

  .contador { margin: 0; min-height: 1.4em; color: var(--texto-suave); font-size: 0.9rem; font-variant-numeric: tabular-nums; }
  .pista { opacity: 0.7; }

  .velo {
    position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 1rem; background: color-mix(in srgb, var(--fondo) 80%, transparent); backdrop-filter: blur(3px);
    font-family: var(--titulos); font-size: 1.4rem;
  }
  .velo p { margin: 0; }

  /* Pregunta y cierre */
  .centrado { min-height: 80vh; display: flex; flex-direction: column; justify-content: center; text-align: center; }
  h2 { font-size: clamp(1.4rem, 4vw, 1.9rem); line-height: 1.3; margin: 0 0 1.8rem; }
  .escala { display: flex; justify-content: center; gap: clamp(0.4rem, 2vw, 0.9rem); }
  .escala button {
    width: clamp(3rem, 12vw, 3.8rem); aspect-ratio: 1; border-radius: 50%; cursor: pointer; font-size: 1.2rem;
    background: var(--superficie); border: 1px solid var(--borde); transition: background 0.2s, border-color 0.2s;
  }
  .escala button:hover { background: var(--acento-claro); border-color: var(--acento); }
  .escala-extremos { max-width: 24rem; margin: 0.8rem auto 0; width: 100%; text-align: left; gap: 1rem; }
  .escala-extremos small:last-child { text-align: right; }
  .eco { color: var(--texto-suave); margin: 0 0 0.5rem; }
  .botones { display: flex; flex-wrap: wrap; gap: 0.8rem; justify-content: center; align-items: center; }
</style>
