<script lang="ts">
  // Pasos atrás (N-Back): avisar cuando lo que se ve es igual a lo de N pasos antes.
  // Una sola realización, con los ajustes que elija el usuario:
  // ajustes → prepárate → sesión → resultado.
  import { onDestroy } from 'svelte'
  import { buscar } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from '../pantallas/Volver.svelte'
  import {
    PASOS_MAX, RITMOS, VISIBLES, CANTIDADES, COINCIDENCIAS, LETRAS, INICIALES,
    canalesDe, crearSesion, resumen, seg, mmss, type Ajustes, type Canal, type Modo, type Paso,
  } from './motor'

  const ejercicio = buscar('pasos-atras')!
  const PREPARACION = 2500

  type Fase = 'ajustes' | 'preparado' | 'sesion' | 'fin' | 'resultado'
  let fase = $state<Fase>('ajustes')
  let ajustes: Ajustes = $state({ ...INICIALES })
  let canales = $derived(canalesDe(ajustes.modo))
  let todoVisible = $derived(ajustes.visible >= ajustes.ritmo)
  const pasosTexto = (n: number) => `${n} ${n === 1 ? 'paso' : 'pasos'}`
  const NOMBRE: Record<Canal, string> = { posicion: 'Posición', letra: 'Letra' }
  let objeto = $derived({ posicion: 'la casilla', letra: 'la letra', ambas: 'la casilla o la letra' }[ajustes.modo])

  let sesion: Paso[] = $state([])
  let i = $state(0)
  let seVe = $state(false)
  let pausa = $state(false)
  let error = $state(false)

  // Ejemplo con letras: la primera y la última coinciden, a N pasos de distancia.
  let ejemplo = $derived([...LETRAS.slice(0, ajustes.pasos), LETRAS[0]])

  // ── Reloj ──────────────────────────────────────────────
  // Cada elemento empieza `ritmo` segundos después del anterior, sin acumular retrasos.
  let raf = 0
  let inicio = 0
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
    seVe = false
    fase = 'preparado'
    inicio = performance.now()
    raf = requestAnimationFrame(bucle)
  }

  function bucle(ahora: number) {
    const dt = ahora - inicio
    if (fase === 'preparado') {
      if (dt >= PREPARACION) { fase = 'sesion'; inicio = ahora; seVe = true }
    } else if (dt >= ajustes.ritmo * 1000 - 4) {
      if (canales.some((c) => sesion[i].coincide[c] && !sesion[i].tocado[c])) avisar()
      if (i + 1 >= sesion.length) return terminar()
      i++
      inicio += ajustes.ritmo * 1000
      if (ahora - inicio > 50) inicio = ahora   // el navegador se atascó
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
    if (!ajustes.aviso) return
    error = true
    clearTimeout(relojError)
    relojError = setTimeout(() => (error = false), 250)
  }

  function responder(c: Canal) {
    if (fase !== 'sesion' || pausa || i < ajustes.pasos || sesion[i].tocado[c]) return
    sesion[i].tocado[c] = true
    if (!sesion[i].coincide[c]) avisar()
  }

  function pausar() {
    if (pausa || (fase !== 'sesion' && fase !== 'preparado')) return
    parar()
    seVe = false
    pausa = true
  }
  // El elemento interrumpido se repite desde el principio.
  function continuar() {
    sesion[i].tocado = { posicion: false, letra: false }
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
      return
    }
    if (e.repeat || pausa) return
    if (canales.length === 1 && e.key === ' ') { e.preventDefault(); responder(canales[0]) }
    else if (canales.length === 2 && e.key === 'ArrowLeft') { e.preventDefault(); responder('posicion') }
    else if (canales.length === 2 && e.key === 'ArrowRight') { e.preventDefault(); responder('letra') }
  }

  const MODOS: { id: Modo; nombre: string }[] = [
    { id: 'posicion', nombre: 'La posición' },
    { id: 'letra', nombre: 'La letra' },
    { id: 'ambas', nombre: 'Las dos a la vez' },
  ]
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
      Irán apareciendo elementos uno por uno. Toca cuando {objeto} sea igual a la de
      <b>{pasosTexto(ajustes.pasos)} atrás</b>. Cada vez tendrás que soltar lo más antiguo y retener lo nuevo.
    </p>
    <div class="etiquetas"><Etiquetas capacidades={ejercicio.capacidades} nombres /></div>

    <div class="ejemplo">
      <span>Por ejemplo, con letras:</span>
      <p>{#each ejemplo as l, k}<span class="ficha" class:igual={k === 0 || k === ejemplo.length - 1}>{l}</span>{/each}<b>← toca aquí</b></p>
    </div>

    <section class="ajustes">
      {@render deslizador('Pasos atrás', Array.from({ length: PASOS_MAX }, (_, k) => k + 1), ajustes.pasos, `${ajustes.pasos}`, (v) => (ajustes.pasos = v))}
      {@render opciones('Qué hay que comparar', MODOS.map((m) => ({
        nombre: m.nombre, activa: ajustes.modo === m.id, elegir: () => (ajustes.modo = m.id),
      })))}
      {@render deslizador('Ritmo: uno cada', RITMOS, ajustes.ritmo, seg(ajustes.ritmo), (v) => (ajustes.ritmo = v))}
      {@render deslizador('Tiempo visible', VISIBLES, ajustes.visible, todoVisible ? 'casi todo el intervalo' : seg(ajustes.visible), (v) => (ajustes.visible = v))}
      {@render deslizador('Cantidad de elementos', CANTIDADES, ajustes.cantidad, `${ajustes.cantidad}`, (v) => (ajustes.cantidad = v))}
      {@render deslizador('Coincidencias', COINCIDENCIAS, ajustes.coincidencias, `${ajustes.coincidencias} %`, (v) => (ajustes.coincidencias = v))}
      {@render opciones('Avisar de los errores', [
        { nombre: 'Solo al final', activa: !ajustes.aviso, elegir: () => (ajustes.aviso = false) },
        { nombre: 'También durante el ejercicio', activa: ajustes.aviso, elegir: () => (ajustes.aviso = true) },
      ])}
    </section>

    <button class="principal" onclick={comenzar}>Comenzar</button>
    <p class="nota">
      Duración aproximada: {mmss((ajustes.cantidad + ajustes.pasos) * ajustes.ritmo)}.
      {#if canales.length === 1}También puedes responder con <kbd>espacio</kbd>.
      {:else}En el teclado, <kbd>←</kbd> posición y <kbd>→</kbd> letra.{/if}
      <kbd>Esc</kbd> o el botón ❚❚ para pausar.
    </p>
  </main>

{:else if fase === 'resultado'}
  {@const partes = canales.map((c) => ({ c, ...resumen(sesion, c, ajustes.pasos) }))}
  <main>
    <Volver />
    <p class="marca">{ejercicio.nombre} · Resultado</p>
    <h1>{partes.reduce((s, p) => s + p.detectadas, 0)} de {partes.reduce((s, p) => s + p.coincidencias, 0)}</h1>
    <p class="sub">coincidencias detectadas, a {pasosTexto(ajustes.pasos)} de distancia</p>

    {#each partes as p (p.c)}
      {#if partes.length > 1}<h2>{NOMBRE[p.c]}</h2>{/if}
      <dl class="cifras">
        <div><dt>Detectadas</dt><dd>{p.detectadas}<small>de {p.coincidencias}</small></dd></div>
        <div><dt>Se te pasaron</dt><dd>{p.coincidencias - p.detectadas}</dd></div>
        <div><dt>Tocaste sin que coincidiera</dt><dd>{p.falsas}<small>de {p.otras}</small></dd></div>
      </dl>
    {/each}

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
        <p>Quedan {sesion.length - i} elementos</p>
        <div class="botones">
          <button class="principal" onclick={continuar}>Continuar</button>
          <button class="secundario" onclick={salir}>Salir</button>
        </div>
      </div>
    {:else if fase === 'fin'}
      <p class="solo aviso">Terminaste</p>
    {:else}
      <button class="boton-pausa" aria-label="Pausa" onclick={pausar}>❚❚</button>
      <div class="vista">
        {#if fase === 'preparado'}
          <p class="aviso">Toca si {objeto} es igual<br />a la de <b>{pasosTexto(ajustes.pasos)} atrás</b></p>
        {:else if ajustes.modo === 'letra'}
          <!-- Se vuelve a crear en cada paso, para que dos letras iguales seguidas se noten. -->
          {#key i}<p class="letra">{seVe ? LETRAS[sesion[i].valor.letra] : ''}</p>{/key}
        {:else}
          {#key i}
            <div class="malla">
              {#each { length: 9 } as _, k}
                <span class:encendida={seVe && sesion[i].valor.posicion === k}>
                  {ajustes.modo === 'ambas' && seVe && sesion[i].valor.posicion === k ? LETRAS[sesion[i].valor.letra] : ''}
                </span>
              {/each}
            </div>
          {/key}
        {/if}
      </div>
      <div class="respuestas">
        {#each canales as c (c)}
          <button class:tocado={fase === 'sesion' && sesion[i].tocado[c]} disabled={fase !== 'sesion' || i < ajustes.pasos}
                  onpointerdown={(e) => { if (e.button === 0) responder(c) }}
                  onclick={(e) => { if (e.detail === 0) responder(c) }}>
            {fase === 'sesion' && i < ajustes.pasos ? 'Memoriza' : canales.length === 1 ? 'Coincide' : NOMBRE[c]}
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

  .ejemplo { margin-bottom: 1.5rem; font-size: 0.95rem; color: var(--texto-suave); }
  .ejemplo p { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin: 0.5rem 0 0; }
  .ejemplo b { margin-left: 0.3rem; color: var(--acento); }
  .ficha {
    display: grid; place-items: center; width: 2.1rem; height: 2.4rem; border-radius: 8px; font-weight: 600; color: var(--texto);
    background: var(--superficie); border: 1px solid var(--borde);
  }
  .ficha.igual { border: 2px solid var(--acento); background: var(--acento-claro); }

  .vista { display: grid; place-items: center; text-align: center; padding: 2.5rem 1rem 0.5rem; min-height: 0; }
  .letra { margin: 0; line-height: 1; font-weight: 700; font-size: min(45vw, 40dvh, 14rem); }
  .malla {
    --ancho: min(86vw, 100dvh - 13rem, 440px); width: var(--ancho); height: var(--ancho);
    display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 1fr; gap: 8px;
  }
  .malla span {
    display: grid; place-items: center; border-radius: 12px; background: var(--superficie); border: 1px solid var(--borde);
    font-weight: 700; font-size: calc(var(--ancho) * 0.18); line-height: 1; color: var(--superficie);
  }
  .malla .encendida { background: var(--acento); border-color: var(--acento); }
  .respuestas { display: flex; gap: 0.8rem; width: 100%; max-width: 560px; margin: 0 auto; padding: 0.8rem 1rem 1.4rem; }
  .respuestas button {
    flex: 1; height: clamp(4rem, 13dvh, 6rem); border-radius: var(--radio); border: 2px solid var(--acento);
    background: var(--superficie); color: var(--acento); font-size: 1.25rem; font-weight: 600; cursor: pointer; touch-action: none;
  }
  .respuestas button:disabled { border-color: var(--borde); color: var(--texto-suave); cursor: default; }
  .respuestas .tocado { background: var(--acento); color: var(--superficie); }
</style>
