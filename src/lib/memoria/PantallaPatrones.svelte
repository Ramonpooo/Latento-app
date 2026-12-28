<script lang="ts">
  // Memoria de patrones: se encienden unos cuadrados de una malla y, tras una espera, hay que reproducirlos.
  // Una sola realización, con los ajustes que elija el usuario:
  // ajustes → prepárate → patrón → espera → respuesta → resultado.
  import { onDestroy } from 'svelte'
  import { buscar } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from '../pantallas/Volver.svelte'
  import { TIEMPOS, ESPERAS, seg } from './motor'
  import { crearReloj } from './reloj'

  const ejercicio = buscar('memoria-patrones')!
  const LADO_MIN = 2
  const LADO_MAX = 8

  type Fase = 'ajustes' | 'preparado' | 'patron' | 'espera' | 'respuesta' | 'resultado'
  let fase: Fase = $state('ajustes')
  let lado = $state(4)
  let encendidos = $state(5)
  let tiempo = $state(3)
  let espera = $state(3)

  let total = $derived(lado * lado)
  let patron: number[] = $state([])      // casillas encendidas
  let respuesta: number[] = $state([])
  let aciertos = $derived(respuesta.filter((c) => patron.includes(c)).length)
  let perfecto = $derived(aciertos === patron.length && respuesta.length === patron.length)

  const { esperar, parar } = crearReloj()
  onDestroy(parar)

  function crearPatron(): number[] {
    const casillas = Array.from({ length: total }, (_, i) => i)
    while (casillas.length > encendidos) casillas.splice(Math.floor(Math.random() * casillas.length), 1)
    return casillas
  }

  function comenzar() {
    patron = crearPatron()
    respuesta = []
    fase = 'preparado'
    esperar(1.5, () => {
      fase = 'patron'
      esperar(tiempo, () => {
        if (espera === 0) { fase = 'respuesta'; return }
        fase = 'espera'
        esperar(espera, () => (fase = 'respuesta'))
      })
    })
  }

  function salir() {
    parar()
    fase = 'ajustes'
  }

  function tocar(c: number) {
    if (respuesta.includes(c)) respuesta = respuesta.filter((x) => x !== c)
    else if (respuesta.length < patron.length) respuesta = [...respuesta, c]
  }

  function tecla(e: KeyboardEvent) {
    if (e.key === 'Escape' && fase !== 'ajustes' && fase !== 'resultado') { e.preventDefault(); salir() }
  }
  // Si se cambia de pestaña mientras se muestra el patrón, la realización se anula.
  function visibilidad() {
    if (document.hidden && (fase === 'preparado' || fase === 'patron' || fase === 'espera')) salir()
  }

  const nombre = (c: number) => `Fila ${Math.floor(c / lado) + 1}, columna ${(c % lado) + 1}`
</script>

<svelte:window onkeydown={tecla} />
<svelte:document onvisibilitychange={visibilidad} />

{#if fase === 'ajustes'}
  <main>
    <Volver />
    <h1>{ejercicio.nombre}</h1>
    <p class="sub">Se encenderán algunos cuadrados de una malla. Retén el patrón y reprodúcelo después de la espera.</p>
    <div class="etiquetas"><Etiquetas capacidades={ejercicio.capacidades} nombres /></div>

    <section class="ajustes">
      <label class="campo">
        <span>Tamaño de la malla <b>{lado} × {lado}</b></span>
        <input type="range" min={LADO_MIN} max={LADO_MAX} step="1"
               bind:value={() => lado, (v) => { lado = v; encendidos = Math.min(encendidos, v * v - 1) }} />
      </label>
      <label class="campo">
        <span>Cuadrados encendidos <b>{encendidos}</b><small> de {total}</small></span>
        <input type="range" min="1" max={total - 1} step="1" bind:value={encendidos} />
      </label>
      <label class="campo">
        <span>Tiempo en pantalla <b>{seg(tiempo)}</b></span>
        <input type="range" min="0" max={TIEMPOS.length - 1} step="1" aria-valuetext={seg(tiempo)}
               bind:value={() => TIEMPOS.indexOf(tiempo), (i) => (tiempo = TIEMPOS[i])} />
      </label>
      <label class="campo">
        <span>Espera antes de responder <b>{espera ? seg(espera) : 'sin espera'}</b></span>
        <input type="range" min="0" max={ESPERAS.length - 1} step="1" aria-valuetext={seg(espera)}
               bind:value={() => ESPERAS.indexOf(espera), (i) => (espera = ESPERAS[i])} />
      </label>
    </section>

    <button class="principal" onclick={comenzar}>Comenzar</button>
  </main>

{:else if fase === 'resultado'}
  <main>
    <Volver />
    <p class="marca">{ejercicio.nombre} · Resultado</p>
    <h1>{perfecto ? '¡Correcto!' : `${aciertos} de ${patron.length}`}</h1>
    <p class="sub">{perfecto ? 'Reprodujiste el patrón completo.' : 'cuadrados en su sitio'}</p>

    <div class="malla fija" style:--lado={lado} role="img" aria-label="El patrón correcto, comparado con tu respuesta">
      {#each { length: total } as _, c}
        {@const era = patron.includes(c)}
        {@const puesta = respuesta.includes(c)}
        <span class="casilla" class:encendida={era && puesta} class:falto={era && !puesta} class:sobra={!era && puesta}>
          {era && puesta ? '✓' : puesta ? '✗' : ''}
        </span>
      {/each}
    </div>
    {#if !perfecto}
      <ul class="clave">
        <li><span class="casilla encendida">✓</span> Acertado</li>
        {#if aciertos < patron.length}<li><span class="casilla falto"></span> Era del patrón y faltó</li>{/if}
        {#if aciertos < respuesta.length}<li><span class="casilla sobra">✗</span> No era del patrón</li>{/if}
      </ul>
    {/if}

    <div class="botones">
      <button class="principal" onclick={comenzar}>Otro patrón</button>
      <button class="secundario" onclick={() => (fase = 'ajustes')}>Cambiar ajustes</button>
      <a class="secundario" href="#/">Volver a los ejercicios</a>
    </div>
  </main>

{:else}
  <!-- La malla no se mueve de sitio entre una fase y otra. -->
  <div class="escena">
    <p class="aviso" aria-live="polite">
      {#if fase === 'preparado'}Prepárate
      {:else if fase === 'patron'}Retén el patrón
      {:else if fase === 'espera'}Mantén el patrón en tu mente
      {:else}Reproduce el patrón · {respuesta.length} de {patron.length}{/if}
    </p>
    {#if fase === 'espera'}
      <div class="malla"></div>
    {:else}
      <div class="malla" style:--lado={lado}>
        {#each { length: total } as _, c}
          {#if fase === 'respuesta'}
            <button class="casilla" class:encendida={respuesta.includes(c)} aria-label={nombre(c)}
                    aria-pressed={respuesta.includes(c)} onclick={() => tocar(c)}></button>
          {:else}
            <span class="casilla" class:encendida={fase === 'patron' && patron.includes(c)}></span>
          {/if}
        {/each}
      </div>
    {/if}
    <div class="pie">
      {#if fase === 'respuesta'}
        <button class="principal" disabled={!respuesta.length} onclick={() => (fase = 'resultado')}>Comprobar</button>
      {/if}
      <button class="salir" onclick={salir}>Salir</button>
    </div>
  </div>
{/if}

<style>
  main { max-width: 680px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.8rem 0 0.3rem; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  .sub { margin: 0 0 1.5rem; color: var(--texto-suave); }
  .etiquetas { margin-bottom: 1.5rem; }
  small { margin-left: 0.3em; color: var(--texto-suave); }

  .ajustes {
    display: flex; flex-direction: column; gap: 1.2rem; padding: 1.2rem; margin-bottom: 1.5rem;
    background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio);
  }
  .campo { display: flex; flex-direction: column; gap: 0.4rem; }
  input[type='range'] { width: 100%; accent-color: var(--acento); }

  .principal {
    background: var(--acento); color: white; border: 0; border-radius: 999px;
    padding: 0.75rem 2.2rem; font-size: 1.05rem; cursor: pointer;
  }
  .principal:disabled { opacity: 0.4; cursor: default; }
  .secundario {
    background: none; border: 1px solid var(--borde); border-radius: 999px; color: inherit;
    padding: 0.7rem 1.4rem; cursor: pointer; text-decoration: none; font-size: 0.95rem;
  }
  .botones { display: flex; flex-wrap: wrap; gap: 0.8rem; align-items: center; margin-top: 2rem; }
  .salir { background: none; border: 0; color: var(--texto-suave); cursor: pointer; padding: 0.5rem 1rem; }

  .escena {
    position: fixed; inset: 0; display: grid; grid-template-rows: 1fr auto 1fr; justify-items: center; gap: 1.2rem;
    padding: 0.8rem; background: var(--fondo);
  }
  .aviso { align-self: end; margin: 0; text-align: center; font-family: var(--titulos); font-size: 1.3rem; color: var(--texto-suave); }
  .pie { display: flex; flex-direction: column; align-items: center; gap: 0.3rem; }

  .malla {
    --ancho: min(92vw, 100dvh - 15rem, 480px);
    width: var(--ancho); height: var(--ancho);
    display: grid; grid-template-columns: repeat(var(--lado), 1fr); grid-auto-rows: 1fr; gap: 6px;
    user-select: none; -webkit-user-select: none;
  }
  .malla.fija { --ancho: min(100%, 320px); height: auto; aspect-ratio: 1; }
  .casilla {
    display: grid; place-items: center; min-width: 0; min-height: 0; padding: 0; border-radius: 8px;
    background: var(--superficie); border: 1px solid var(--borde); font-weight: 700;
    touch-action: manipulation; -webkit-tap-highlight-color: transparent;
  }
  button.casilla { cursor: pointer; }
  button.casilla:focus-visible { outline: 3px solid var(--naranja); outline-offset: 1px; }
  .encendida { background: var(--acento); border-color: var(--acento); color: var(--superficie); }
  /* Falto y sobra se distinguen también por el borde y la marca, no solo por el color. */
  .falto { border: 3px dashed var(--acento); background: var(--acento-claro); }
  .sobra { border: 2px solid var(--naranja); color: var(--naranja); }

  .clave { list-style: none; margin: 1.2rem 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.5rem 1.4rem; font-size: 0.9rem; color: var(--texto-suave); }
  .clave li { display: flex; align-items: center; gap: 0.5rem; }
  .clave .casilla { width: 1.6rem; height: 1.6rem; font-size: 0.85rem; }
</style>
