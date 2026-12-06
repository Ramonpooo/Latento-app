<script lang="ts">
  // Prototipo de Laterespiración: comparar estilos visuales y patrones.
  import Respiracion, { ESTILOS, type EstiloId } from './Respiracion.svelte'
  import { PATRONES, estadoEn, duracionCiclo } from './patrones'
  import { TonoRespiracion } from './sonido'
  import { onDestroy } from 'svelte'
  import Volver from '../pantallas/Volver.svelte'

  let estilo: EstiloId = $state('burbuja')
  let comparar = $state(true)
  let patronId = $state('4-6')
  let minutos = $state(2)
  let conSonido = $state(false)

  let activo = $state(false)
  let terminado = $state(false)
  let t = $state(0)          // segundos de respiración guiada
  let tLibre = $state(0)     // reloj continuo para la deriva suave de las formas

  let patron = $derived(PATRONES.find((p) => p.id === patronId)!)
  let estado = $derived(estadoEn(patron, t))
  let duracionObjetivo = $derived(
    Math.ceil((minutos * 60) / duracionCiclo(patron)) * duracionCiclo(patron),
  )
  let restanteTotal = $derived(Math.max(0, duracionObjetivo - t))

  const tono = new TonoRespiracion()
  let inicio = 0
  let raf = 0

  function bucle(ahora: number) {
    tLibre = ahora / 1000
    if (activo) {
      t = (ahora - inicio) / 1000
      if (conSonido) tono.actualizar(estado.v)
      // Termina al completar el último ciclo entero.
      if (t >= duracionObjetivo) detener(true)
    }
    raf = requestAnimationFrame(bucle)
  }
  raf = requestAnimationFrame(bucle)
  onDestroy(() => { cancelAnimationFrame(raf); tono.detener() })

  function comenzar() {
    terminado = false
    t = 0
    inicio = performance.now()
    activo = true
    if (conSonido) tono.iniciar()
  }

  function detener(fin = false) {
    activo = false
    terminado = fin
    tono.detener()
  }

  $effect(() => {
    if (!activo) return
    if (conSonido) tono.iniciar()
    else tono.detener()
  })

  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
</script>

<main>
  <div class="volver"><Volver /></div>
  <header>
    <p class="marca">Latento · Entrenamiento</p>
    <h1>Laterespiración</h1>
    <p class="sub">Prototipo de estilos. Elige la forma que te acompañe mejor.</p>
  </header>

  <section class="escenario" class:trio={comparar}>
    {#if comparar}
      {#each ESTILOS as e}
        <button class="opcion" class:elegido={estilo === e.id} onclick={() => (estilo = e.id)}
                aria-pressed={estilo === e.id}>
          <Respiracion estilo={e.id} {estado} t={tLibre} {activo} mostrarTexto={false} />
          <span>{e.nombre}</span>
        </button>
      {/each}
    {:else}
      <div class="solo"><Respiracion {estilo} {estado} t={tLibre} {activo} /></div>
    {/if}
  </section>

  {#if comparar}
    <p class="fase-trio" aria-live="polite">
      {#if activo}{estado.fase.tipo === 'exhala' ? 'Exhala' : estado.fase.tipo === 'inhala-mas' ? 'Un poco más' : 'Inhala'}
        <small>{Math.ceil(estado.restante)}</small>
      {:else if terminado}Listo. ¿Cómo te sientes?
      {:else}<span class="tenue">Cuando quieras</span>{/if}
    </p>
  {/if}

  <div class="accion">
    {#if activo}
      <button class="principal" onclick={() => detener()}>Detener</button>
      <span class="reloj">{mmss(restanteTotal)}</span>
    {:else}
      <button class="principal" onclick={comenzar}>{terminado ? 'Otra vez' : 'Comenzar'}</button>
    {/if}
  </div>

  <section class="ajustes" aria-label="Ajustes">
    <label>
      <span>Vista</span>
      <div class="segmentos">
        <button class:on={comparar} onclick={() => (comparar = true)}>Comparar</button>
        <button class:on={!comparar} onclick={() => (comparar = false)}>Una sola</button>
      </div>
    </label>

    {#if !comparar}
      <label>
        <span>Estilo</span>
        <div class="segmentos">
          {#each ESTILOS as e}
            <button class:on={estilo === e.id} onclick={() => (estilo = e.id)}>{e.nombre}</button>
          {/each}
        </div>
      </label>
    {/if}

    <label>
      <span>Patrón</span>
      <select bind:value={patronId} disabled={activo}>
        {#each PATRONES as p}<option value={p.id}>{p.nombre}</option>{/each}
      </select>
    </label>

    <label>
      <span>Duración</span>
      <select bind:value={minutos} disabled={activo}>
        <option value={1}>1 min</option>
        <option value={2}>2 min</option>
        <option value={3}>3 min</option>
        <option value={5}>5 min</option>
      </select>
    </label>

    <label class="check">
      <input type="checkbox" bind:checked={conSonido} />
      <span>Sonido suave</span>
    </label>
  </section>

  <p class="nota">{patron.descripcion}</p>
</main>

<style>
  main {
    max-width: 980px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem;
    display: flex; flex-direction: column; align-items: center; text-align: center;
  }
  .volver { align-self: flex-start; }
  header { margin-bottom: 1.5rem; }
  .marca { margin: 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.3rem 0; font-size: clamp(2rem, 5vw, 2.8rem); }
  .sub { margin: 0; color: var(--texto-suave); }

  .escenario { width: 100%; display: flex; justify-content: center; }
  .solo { width: min(440px, 80vw); }
  .trio { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(0.6rem, 3vw, 2rem); }
  .opcion {
    background: none; border: 1px solid transparent; border-radius: var(--radio);
    padding: 1rem 0.8rem 0.8rem; cursor: pointer; display: flex; flex-direction: column; gap: 0.6rem;
    transition: border-color 0.3s, background 0.3s;
  }
  .opcion:hover { background: var(--superficie); }
  .opcion.elegido { border-color: var(--borde); background: var(--superficie); }
  .opcion span { color: var(--texto-suave); font-size: 0.95rem; }
  .opcion.elegido span { color: var(--texto); font-weight: 600; }

  .fase-trio {
    font-family: var(--titulos); font-size: clamp(1.3rem, 3.5vw, 1.9rem); min-height: 2.2em; margin: 1rem 0 0;
  }
  .fase-trio small { font-family: var(--sans); font-size: 0.55em; color: var(--texto-suave); margin-left: 0.4rem; }
  .tenue { color: var(--texto-suave); font-style: italic; }

  .accion { display: flex; align-items: center; gap: 1rem; margin: 1rem 0 2rem; }
  .principal {
    background: var(--acento); color: white; border: 0; border-radius: 999px;
    padding: 0.75rem 2.2rem; font-size: 1.05rem; cursor: pointer; transition: transform 0.15s, opacity 0.2s;
  }
  .principal:hover { opacity: 0.9; }
  .principal:active { transform: scale(0.97); }
  .reloj { font-variant-numeric: tabular-nums; color: var(--texto-suave); }

  .ajustes {
    display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem 1.6rem;
    padding: 1rem 1.4rem; border-top: 1px solid var(--borde); width: 100%;
  }
  .ajustes label { display: flex; align-items: center; gap: 0.6rem; font-size: 0.9rem; color: var(--texto-suave); }
  .segmentos { display: inline-flex; border: 1px solid var(--borde); border-radius: 999px; overflow: hidden; }
  .segmentos button { background: none; border: 0; padding: 0.35rem 0.9rem; cursor: pointer; color: var(--texto-suave); }
  .segmentos button.on { background: var(--acento-claro); color: var(--acento); font-weight: 600; }
  select {
    background: var(--superficie); border: 1px solid var(--borde); border-radius: 8px; padding: 0.35rem 0.6rem;
  }
  .check input { accent-color: var(--acento); }
  .nota { color: var(--texto-suave); font-size: 0.9rem; max-width: 36rem; }

  @media (max-width: 600px) {
    .trio { grid-template-columns: 1fr; max-width: 300px; }
  }
</style>
