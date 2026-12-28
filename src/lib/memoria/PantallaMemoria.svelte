<script lang="ts">
  // Memoria de números: un número aparece un tiempo limitado y hay que escribirlo.
  // Una sola realización, con los ajustes que elija el usuario:
  // ajustes → prepárate → número → espera (opcional) → respuesta → resultado.
  import { onDestroy } from 'svelte'
  import { buscar } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from '../pantallas/Volver.svelte'
  import {
    CIFRAS_MAX, TIEMPOS, ESPERAS, HUECO, INICIALES,
    crearNumero, respuestaCorrecta, enSuSitio, seg, type Ajustes, type Orden,
  } from './motor'

  const ejercicio = buscar('memoria-numeros')!

  type Fase = 'ajustes' | 'preparado' | 'numero' | 'espera' | 'respuesta' | 'resultado'
  let fase: Fase = $state('ajustes')
  let ajustes: Ajustes = $state({ ...INICIALES })

  let numero = $state('')
  let visible = $state('')      // lo que se ve ahora mismo en la fase 'numero'
  let respuesta = $state('')    // '?' = cifra que no se recuerda
  let correcta = $derived(respuestaCorrecta(numero, ajustes.orden))
  let aciertos = $derived(enSuSitio(respuesta, correcta))

  // ── Secuencia de pantallas ─────────────────────────────
  // Se mide en fotogramas, para que los tiempos muy cortos sean fieles.
  let raf = 0
  function esperar(segundos: number, despues: () => void) {
    cancelAnimationFrame(raf)
    // Instante del fotograma en curso: el mismo en que se pinta el cambio.
    const t0 = Number(document.timeline.currentTime)
    raf = requestAnimationFrame(function paso(ahora) {
      if (ahora - t0 >= segundos * 1000 - 4) despues()
      else raf = requestAnimationFrame(paso)
    })
  }
  onDestroy(() => cancelAnimationFrame(raf))

  function comenzar() {
    numero = crearNumero(ajustes.cifras)
    respuesta = ''
    visible = ''
    fase = 'preparado'
    esperar(1.5, () => {
      fase = 'numero'
      if (ajustes.porCifra) mostrarCifra(0)
      else {
        visible = numero
        esperar(ajustes.tiempo, ocultar)
      }
    })
  }

  function mostrarCifra(i: number) {
    visible = numero[i]
    esperar(ajustes.tiempo, () => {
      if (i + 1 >= numero.length) return ocultar()
      visible = ''
      esperar(HUECO, () => mostrarCifra(i + 1))
    })
  }

  function ocultar() {
    visible = ''
    if (ajustes.espera === 0) { fase = 'respuesta'; return }
    fase = 'espera'
    esperar(ajustes.espera, () => (fase = 'respuesta'))
  }

  function salir() {
    cancelAnimationFrame(raf)
    fase = 'ajustes'
  }

  // ── Respuesta ──────────────────────────────────────────
  function escribir(c: string) {
    if (respuesta.length < numero.length) respuesta += c
  }
  const borrar = () => (respuesta = respuesta.slice(0, -1))
  function comprobar() {
    if (respuesta) fase = 'resultado'
  }

  function tecla(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Escape' && fase !== 'ajustes' && fase !== 'resultado') { e.preventDefault(); salir(); return }
    if (fase !== 'respuesta') return
    if (/^[0-9?]$/.test(e.key)) { e.preventDefault(); escribir(e.key) }
    else if (e.key === 'Backspace') { e.preventDefault(); borrar() }
    else if (e.key === 'Enter') { e.preventDefault(); if (!e.repeat) comprobar() }
  }

  // Si se cambia de pestaña mientras se muestra el número, la realización se anula.
  function visibilidad() {
    if (document.hidden && (fase === 'preparado' || fase === 'numero' || fase === 'espera')) salir()
  }

  const ORDENES: { id: Orden; nombre: string; consigna: string }[] = [
    { id: 'igual', nombre: 'Igual', consigna: 'Escribe el número' },
    { id: 'reves', nombre: 'Al revés', consigna: 'Escribe el número al revés, de la última cifra a la primera' },
    { id: 'creciente', nombre: 'De menor a mayor', consigna: 'Escribe las cifras de menor a mayor' },
  ]
  let consigna = $derived(ORDENES.find((o) => o.id === ajustes.orden)!.consigna)
</script>

<svelte:window onkeydown={tecla} />
<svelte:document onvisibilitychange={visibilidad} />

{#snippet opciones(titulo: string, lista: { nombre: string; activa: boolean; elegir: () => void }[])}
  <div class="campo" role="group" aria-label={titulo}>
    <span>{titulo}</span>
    <div class="opciones">
      {#each lista as o (o.nombre)}
        <button type="button" class:activa={o.activa} aria-pressed={o.activa} onclick={o.elegir}>{o.nombre}</button>
      {/each}
    </div>
  </div>
{/snippet}

{#snippet fila(titulo: string, cifras: string, corregir = false)}
  <div class="fila">
    <p>{titulo}</p>
    <div class="cifras">
      {#each correcta as c, i}
        <span class:bien={corregir && cifras[i] === c} class:mal={corregir && cifras[i] !== c}>{cifras[i] ?? '?'}</span>
      {/each}
    </div>
  </div>
{/snippet}

{#if fase === 'ajustes'}
  <main>
    <Volver />
    <h1>{ejercicio.nombre}</h1>
    <p class="sub">Aparecerá un número durante un tiempo limitado. Memorízalo y escríbelo.</p>
    <div class="etiquetas"><Etiquetas capacidades={ejercicio.capacidades} nombres /></div>

    <section class="ajustes">
      <label class="campo">
        <span>Cantidad de cifras <b>{ajustes.cifras}</b></span>
        <input type="range" min="1" max={CIFRAS_MAX} step="1" bind:value={ajustes.cifras} />
      </label>
      {@render opciones('Cómo aparece', [
        { nombre: 'Todo a la vez', activa: !ajustes.porCifra, elegir: () => (ajustes.porCifra = false) },
        { nombre: 'Cifra por cifra', activa: ajustes.porCifra, elegir: () => (ajustes.porCifra = true) },
      ])}
      <label class="campo">
        <span>{ajustes.porCifra ? 'Tiempo de cada cifra' : 'Tiempo en pantalla'} <b>{seg(ajustes.tiempo)}</b></span>
        <input type="range" min="0" max={TIEMPOS.length - 1} step="1" aria-valuetext={seg(ajustes.tiempo)}
               bind:value={() => TIEMPOS.indexOf(ajustes.tiempo), (i) => (ajustes.tiempo = TIEMPOS[i])} />
      </label>
      <label class="campo">
        <span>Espera antes de responder <b>{ajustes.espera ? seg(ajustes.espera) : 'sin espera'}</b></span>
        <input type="range" min="0" max={ESPERAS.length - 1} step="1" aria-valuetext={seg(ajustes.espera)}
               bind:value={() => ESPERAS.indexOf(ajustes.espera), (i) => (ajustes.espera = ESPERAS[i])} />
      </label>
      {@render opciones('Cómo se responde', ORDENES.map((o) => ({
        nombre: o.nombre, activa: ajustes.orden === o.id, elegir: () => (ajustes.orden = o.id),
      })))}
    </section>

    <button class="principal" onclick={comenzar}>Comenzar</button>
  </main>

{:else if fase === 'respuesta'}
  <main class="centrado">
    <p class="consigna">{consigna}</p>
    <div class="cifras" aria-label="Tu respuesta" aria-live="polite">
      {#each numero as _, i}
        <span class:actual={i === respuesta.length}>{respuesta[i] ?? ''}</span>
      {/each}
    </div>
    <div class="teclado">
      {#each '123456789' as c (c)}
        <button onclick={() => escribir(c)}>{c}</button>
      {/each}
      <button class="suave" aria-label="No recuerdo esta cifra" title="No recuerdo esta cifra" onclick={() => escribir('?')}>?</button>
      <button onclick={() => escribir('0')}>0</button>
      <button class="suave" aria-label="Borrar" onclick={borrar}>⌫</button>
    </div>
    <p class="nota">Si no recuerdas una cifra, pulsa «?» y sigue con la siguiente.</p>
    <button class="principal" disabled={!respuesta} onclick={comprobar}>Comprobar</button>
    <button class="salir" onclick={salir}>Salir</button>
  </main>

{:else if fase === 'resultado'}
  <main>
    <Volver />
    <p class="marca">{ejercicio.nombre} · Resultado</p>
    <h1>{aciertos === correcta.length ? '¡Correcto!' : `${aciertos} de ${correcta.length}`}</h1>
    <p class="sub">
      {aciertos === correcta.length ? 'Todas las cifras en su sitio.' : 'cifras en su sitio'}
    </p>

    {#if ajustes.orden !== 'igual'}{@render fila('El número que apareció', numero)}{/if}
    {@render fila(ajustes.orden === 'igual' ? 'El número' : 'La respuesta correcta', correcta)}
    {@render fila('Tu respuesta', respuesta, true)}

    <div class="botones">
      <button class="principal" onclick={comenzar}>Otro número</button>
      <button class="secundario" onclick={() => (fase = 'ajustes')}>Cambiar ajustes</button>
      <a class="secundario" href="#/">Volver a los ejercicios</a>
    </div>
  </main>

{:else}
  <div class="escena">
    {#if fase === 'preparado'}
      <p class="aviso">Prepárate</p>
    {:else if fase === 'numero'}
      <p class="numero" style:--n={ajustes.porCifra ? 1 : numero.length}>{visible}</p>
    {:else}
      <p class="aviso">Mantén el número en tu mente</p>
    {/if}
    <button class="salir abajo" onclick={salir}>Salir</button>
  </div>
{/if}

<style>
  main { max-width: 680px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.8rem 0 0.3rem; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  .sub { margin: 0 0 1.5rem; color: var(--texto-suave); }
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
  .principal:disabled { opacity: 0.4; cursor: default; }
  .secundario {
    background: none; border: 1px solid var(--borde); border-radius: 999px; color: inherit;
    padding: 0.7rem 1.4rem; cursor: pointer; text-decoration: none; font-size: 0.95rem;
  }
  .botones { display: flex; flex-wrap: wrap; gap: 0.8rem; align-items: center; margin-top: 2rem; }
  .salir { background: none; border: 0; color: var(--texto-suave); cursor: pointer; padding: 0.5rem 1rem; }

  /* Número en pantalla: siempre en una sola línea, tan grande como quepa. */
  .escena { position: fixed; inset: 0; display: grid; place-items: center; background: var(--fondo); }
  .numero {
    margin: 0; white-space: nowrap; line-height: 1; font-weight: 600; font-variant-numeric: tabular-nums;
    font-size: min(9rem, 90vw / (var(--n) * 0.7)); user-select: none; -webkit-user-select: none;
  }
  .aviso { margin: 0; padding: 0 1.2rem; text-align: center; font-family: var(--titulos); font-size: 1.4rem; color: var(--texto-suave); }
  .abajo { position: absolute; bottom: 1.2rem; left: 50%; transform: translateX(-50%); }

  /* Respuesta */
  .centrado {
    min-height: 100dvh; padding-bottom: 1.2rem; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 1.1rem; text-align: center;
  }
  .consigna { margin: 0; font-family: var(--titulos); font-size: clamp(1.2rem, 4vw, 1.6rem); }
  .cifras { display: flex; flex-wrap: wrap; gap: 0.3rem; }
  .centrado .cifras { justify-content: center; }
  .cifras span {
    display: grid; place-items: center; width: 2rem; height: 2.5rem; border-radius: 8px;
    font-size: 1.3rem; font-variant-numeric: tabular-nums;
    background: var(--superficie); border: 1px solid var(--borde);
  }
  .cifras .actual { border-color: var(--acento); box-shadow: 0 0 0 1px var(--acento); }
  .teclado { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; width: min(100%, 280px); }
  .teclado button {
    height: 3.4rem; font-size: 1.4rem; cursor: pointer; border-radius: var(--radio);
    background: var(--superficie); border: 1px solid var(--borde); touch-action: manipulation;
  }
  .teclado button:active { background: var(--acento-claro); }
  .teclado .suave { color: var(--texto-suave); }
  .nota { margin: 0; font-size: 0.85rem; color: var(--texto-suave); }

  /* Resultado: correcto e incorrecto se distinguen también por el borde, no solo por el color. */
  .fila { margin-bottom: 1.2rem; }
  .fila p { margin: 0 0 0.4rem; font-size: 0.9rem; color: var(--texto-suave); }
  .cifras .bien { background: var(--acento-claro); border-color: var(--acento); color: var(--acento); }
  .cifras .mal { border: 2px dashed var(--naranja); color: var(--naranja); }
</style>
