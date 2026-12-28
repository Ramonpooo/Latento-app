<script lang="ts">
  // Color o palabra (Stroop): responder al color de la tinta sin dejarse llevar por la palabra, o al revés.
  // Una sola realización, con los ajustes que elija el usuario:
  // ajustes → prepárate → palabras → resultado.
  import { onDestroy } from 'svelte'
  import { buscar } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from '../pantallas/Volver.svelte'
  import {
    COLORES, LIMITES, CANTIDADES, INICIALES, crearSesion, correcta, resumen, seg,
    type Ajustes, type Ensayo, type IdColor,
  } from './motor'

  const ejercicio = buscar('color-palabra')!
  const PREPARACION = 2000
  const HUECO = 500          // ms entre una palabra y la siguiente

  type Fase = 'ajustes' | 'preparado' | 'hueco' | 'palabra' | 'fin' | 'resultado'
  let fase = $state<Fase>('ajustes')
  let ajustes: Ajustes = $state({ ...INICIALES })
  let colores = $derived(COLORES.slice(0, ajustes.colores))
  const hex = (id: IdColor) => COLORES.find((c) => c.id === id)!.hex

  let sesion: Ensayo[] = $state.raw([])
  let i = $state(0)
  let pausa = $state(false)
  let error = $state(false)
  let datos = $derived(fase === 'resultado' ? resumen(sesion, ajustes) : null)

  // ── Reloj ──────────────────────────────────────────────
  let raf = 0
  let inicio = 0      // instante en que empezó la fase actual, en ms
  let relojError = 0
  let relojFin = 0

  function parar() {
    cancelAnimationFrame(raf)
    clearTimeout(relojError); clearTimeout(relojFin)
    error = false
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
    fase = 'preparado'
    inicio = performance.now()
    raf = requestAnimationFrame(bucle)
  }

  function bucle(ahora: number) {
    const dt = ahora - inicio
    if ((fase === 'preparado' && dt >= PREPARACION) || (fase === 'hueco' && dt >= HUECO)) {
      fase = 'palabra'
      inicio = ahora
    } else if (fase === 'palabra' && dt >= ajustes.limite * 1000) siguiente(false)
    if (fase !== 'fin') raf = requestAnimationFrame(bucle)
  }

  function siguiente(bien: boolean) {
    if (!bien && ajustes.aviso) {
      error = true
      clearTimeout(relojError)
      relojError = setTimeout(() => (error = false), 250)
    }
    if (i + 1 >= sesion.length) {
      cancelAnimationFrame(raf)
      fase = 'fin'
      // Breve espera para que un último toque no pulse un botón del resultado.
      relojFin = setTimeout(() => (fase = 'resultado'), 1000)
      return
    }
    i++
    fase = 'hueco'
    inicio = performance.now()
  }

  function responder(id: IdColor, instante: number) {
    if (fase !== 'palabra' || pausa) return
    const e = sesion[i]
    e.respuesta = id
    e.rt = Math.max(0, instante - inicio) / 1000
    siguiente(id === correcta(e, ajustes))
  }

  function pausar() {
    if (pausa || !['preparado', 'hueco', 'palabra'].includes(fase)) return
    parar()
    pausa = true
  }
  function salir() {
    parar()
    pausa = false
    fase = 'ajustes'
  }
  function tecla(e: KeyboardEvent) {
    if (!['preparado', 'hueco', 'palabra'].includes(fase)) return
    if (e.key === 'Escape') {
      e.preventDefault()
      if (pausa) preparar()   // la palabra interrumpida se repite
      else pausar()
    } else if (!e.repeat && /^[1-6]$/.test(e.key)) {
      const c = colores[Number(e.key) - 1]
      if (c) responder(c.id, e.timeStamp)
    }
  }
  const signo = (x: number) => (x < 0 ? '−' : '+')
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
    <h1>{ejercicio.nombre}</h1>
    <p class="sub">
      {ajustes.regla === 'color'
        ? 'Verás nombres de colores escritos en distintas tintas. Responde de qué color es la tinta, diga lo que diga la palabra.'
        : 'Verás nombres de colores escritos en distintas tintas. Responde lo que dice la palabra, sea cual sea su tinta.'}
    </p>
    <div class="etiquetas"><Etiquetas capacidades={ejercicio.capacidades} nombres /></div>

    <p class="ejemplo"><span class="muestra" style:color={hex('azul')}>ROJO</span> → la respuesta es <b>{ajustes.regla === 'color' ? 'azul' : 'rojo'}</b></p>

    <section class="ajustes">
      {@render opciones('Responder a', [
        { nombre: 'El color de la tinta', activa: ajustes.regla === 'color', elegir: () => (ajustes.regla = 'color') },
        { nombre: 'Lo que dice la palabra', activa: ajustes.regla === 'palabra', elegir: () => (ajustes.regla = 'palabra') },
      ])}
      {@render deslizador('Cantidad de colores', [2, 3, 4, 5, 6], ajustes.colores, `${ajustes.colores}`, (v) => (ajustes.colores = v))}
      <p class="muestras">{#each colores as c (c.id)}<span><i style:background={c.hex}></i>{c.id}</span>{/each}</p>
      {@render deslizador('Palabras en conflicto', [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], ajustes.conflicto, `${ajustes.conflicto} %`, (v) => (ajustes.conflicto = v))}
      {@render opciones('Botones para responder', [
        { nombre: 'Con el nombre', activa: ajustes.botones === 'palabras', elegir: () => (ajustes.botones = 'palabras') },
        { nombre: 'Con el color', activa: ajustes.botones === 'colores', elegir: () => (ajustes.botones = 'colores') },
      ])}
      {@render deslizador('Tiempo para responder', LIMITES, ajustes.limite, ajustes.limite === Infinity ? 'sin límite' : seg(ajustes.limite), (v) => (ajustes.limite = v))}
      {@render deslizador('Cantidad de palabras', CANTIDADES, ajustes.cantidad, `${ajustes.cantidad}`, (v) => (ajustes.cantidad = v))}
      {@render opciones('Avisar de los errores', [
        { nombre: 'Solo al final', activa: !ajustes.aviso, elegir: () => (ajustes.aviso = false) },
        { nombre: 'También durante el ejercicio', activa: ajustes.aviso, elegir: () => (ajustes.aviso = true) },
      ])}
    </section>

    <button class="principal" onclick={comenzar}>Comenzar</button>
    <p class="nota">
      Si te cuesta distinguir algunos colores, elige 2 o 3.<br />
      En el teclado, <kbd>1</kbd>–<kbd>{ajustes.colores}</kbd> responden según el orden de los botones. <kbd>Esc</kbd> o ❚❚ para pausar.
    </p>
  </main>

{:else if fase === 'resultado' && datos}
  <main>
    <Volver />
    <p class="marca">{ejercicio.nombre} · Resultado</p>
    <h1>{datos.todo.bien} de {datos.todo.total}</h1>
    <p class="sub">respuestas correctas</p>

    {#if datos.coste !== null}
      <div class="coste">
        <p>Coste de interferencia <b>{signo(datos.coste)}{seg(Math.abs(datos.coste), 2)}</b></p>
        <small>Lo que tardaste de más (o de menos) cuando la palabra y la tinta no coincidían.</small>
      </div>
    {/if}

    <dl class="cifras">
      {#if datos.iguales.total}
        <div><dt>Cuando coincidían</dt><dd>{datos.iguales.media === null ? '—' : seg(datos.iguales.media, 2)}</dd><small>{datos.iguales.bien} de {datos.iguales.total} correctas</small></div>
      {/if}
      {#if datos.distintas.total}
        <div><dt>En conflicto</dt><dd>{datos.distintas.media === null ? '—' : seg(datos.distintas.media, 2)}</dd><small>{datos.distintas.bien} de {datos.distintas.total} correctas</small></div>
      {/if}
      {#if ajustes.limite !== Infinity}<div><dt>Sin respuesta a tiempo</dt><dd>{datos.todo.sin}</dd></div>{/if}
    </dl>
    <p class="nota explica">Los tiempos son la media de las respuestas correctas.</p>

    <div class="botones">
      <button class="principal" onclick={comenzar}>Otra vez</button>
      <button class="secundario" onclick={() => (fase = 'ajustes')}>Cambiar ajustes</button>
      <a class="secundario" href="#/">Volver a los ejercicios</a>
    </div>
  </main>

{:else}
  <div class="escena" class:error>
    {#if pausa}
      <div class="solo">
        <h2>En pausa</h2>
        <p>Quedan {sesion.length - i} palabras</p>
        <div class="botones">
          <button class="principal" onclick={preparar}>Continuar</button>
          <button class="secundario" onclick={salir}>Salir</button>
        </div>
      </div>
    {:else if fase === 'fin'}
      <p class="solo aviso">Terminaste</p>
    {:else}
      <button class="boton-pausa" aria-label="Pausa" onclick={pausar}>❚❚</button>
      <!-- Fondo oscuro en los dos temas, para que todas las tintas se lean igual de bien. -->
      <div class="panel">
        {#if fase === 'preparado'}
          <p class="aviso">Responde <b>{ajustes.regla === 'color' ? 'el color de la tinta' : 'lo que dice la palabra'}</b></p>
        {:else if fase === 'palabra'}
          <p class="palabra" style:color={hex(sesion[i].tinta)}>{sesion[i].palabra.toUpperCase()}</p>
        {:else}<span class="centro"></span>{/if}
      </div>
      <div class="respuestas" class:tres={ajustes.colores > 4 || ajustes.colores === 3}>
        {#each colores as c (c.id)}
          <button aria-label={c.id} style:background={ajustes.botones === 'colores' ? c.hex : undefined}
                  onpointerdown={(e) => { if (e.button === 0) responder(c.id, e.timeStamp) }}
                  onclick={(e) => { if (e.detail === 0) responder(c.id, e.timeStamp) }}>
            {ajustes.botones === 'palabras' ? c.id : ''}
          </button>
        {/each}
      </div>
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
  kbd {
    font: inherit; font-size: 0.8em; padding: 0.05rem 0.35rem; margin: 0 0.1rem;
    border: 1px solid var(--borde); border-radius: 4px; background: var(--superficie);
  }

  .escena {
    position: fixed; inset: 0; display: grid; grid-template-rows: minmax(0, 1fr) auto; background: var(--fondo);
    user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  }
  .escena.error { box-shadow: inset 0 0 0 10px var(--naranja); }
  .solo { grid-row: 1 / -1; place-self: center; text-align: center; padding: 1.2rem; }
  .solo .botones { justify-content: center; }
  .aviso { margin: 0; font-family: var(--titulos); font-size: 1.6rem; line-height: 1.4; }
  .boton-pausa {
    position: absolute; z-index: 1; top: 0.4rem; left: 0.6rem; background: none; border: 0;
    color: var(--texto-suave); font-size: 0.9rem; padding: 0.5rem 0.7rem; cursor: pointer;
  }

  .cifras { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.8rem; margin: 0 0 2rem; }
  .cifras div { background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); padding: 0.8rem 1rem; }
  .cifras dt { font-size: 0.8rem; color: var(--texto-suave); }
  .cifras dd { margin: 0.2rem 0 0; font-size: 1.3rem; font-variant-numeric: tabular-nums; }
  .cifras small { margin-left: 0.3em; font-size: 0.85rem; color: var(--texto-suave); }
  .cifras div > small { margin: 0; }
  .nota.explica { margin: -1.2rem 0 2rem; }

  .ejemplo { margin: 0 0 1.5rem; }
  .muestra { display: inline-block; padding: 0.3rem 0.9rem; border-radius: 8px; background: #1d1d24; font-weight: 700; }
  .muestras { margin: -0.6rem 0 0; display: flex; flex-wrap: wrap; gap: 0.3rem 1rem; font-size: 0.85rem; color: var(--texto-suave); }
  .muestras span { display: inline-flex; align-items: center; gap: 0.35rem; }
  .muestras i { width: 14px; height: 14px; border-radius: 4px; border: 1px solid #0003; }

  .panel { display: grid; place-items: center; background: #1d1d24; color: #ecebf0; text-align: center; padding: 1rem; }
  .palabra { margin: 0; font-weight: 800; line-height: 1; font-size: min(15vw, 6.5rem); letter-spacing: 0.02em; }
  .centro { width: 10px; height: 10px; border-radius: 50%; background: #55555f; }
  .escena .boton-pausa { color: #b3b1bf; }
  .respuestas {
    display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.6rem; width: 100%; max-width: 640px; margin: 0 auto; padding: 0.8rem;
  }
  .respuestas.tres { grid-template-columns: repeat(3, 1fr); }
  .respuestas button {
    height: clamp(3.6rem, 11dvh, 5.5rem); border-radius: var(--radio); border: 1px solid var(--borde); background: var(--superficie);
    font-size: 1.15rem; font-weight: 600; cursor: pointer; touch-action: none;
  }
  .respuestas button:active { outline: 3px solid var(--acento); }

  .coste { background: var(--acento-claro); border-radius: var(--radio); padding: 1rem 1.2rem; margin-bottom: 1.5rem; }
  .coste p { margin: 0 0 0.3rem; font-size: 1.15rem; }
  .coste small { color: var(--texto-suave); }
</style>
