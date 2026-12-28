<script lang="ts">
  // La cocina: varios fogones a la vez. Hay que retirar cada plato en su punto, sazonarlo (opcional)
  // y retener una receta que se lee o se escucha (opcional) y que no tiene relación con los platos.
  // Una sola realización, con los ajustes que elija el usuario.
  // Ajustes → ambiente → cocina → preguntas (si hay receta) → resultado.
  import { onDestroy } from 'svelte'
  import { buscar } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from '../pantallas/Volver.svelte'
  import Cuestionario from '../lectura/Cuestionario.svelte'
  import type { Pregunta } from '../lectura/textos'
  import { intervalo, lineas, palabrasDe, tamanoQueCabe } from '../lectura/motor'
  import Ambiente from './Ambiente.svelte'
  import Ingrediente from './Ingrediente.svelte'
  import { RECETAS, DETALLES, elegirPreguntas, frasesDe } from './recetas'
  import { decir, vozEspanola } from './voz'
  import Sarten from './Sarten.svelte'
  import { crearChisporroteo } from './sonido'
  import {
    FOGONES_MAX, COCCIONES, MARGENES, DURACIONES, INICIALES, INGREDIENTES, PPM_RECETA,
    crearCocina, avanzar, retirar, sazonar, estanteDe, estadoDe, columnas, seg, duracionTexto,
    type Ajustes, type Estado, type Fogon, type IdIngrediente, type ModoReceta,
  } from './motor'

  const ejercicio = buscar('cocina')!

  type Fase = 'ajustes' | 'ambiente' | 'cocina' | 'fin' | 'preguntas' | 'resultado'
  let fase: Fase = $state('ajustes')
  let ajustes: Ajustes = $state({ ...INICIALES })

  let cocina: Fogon[] = $state([])
  let t = $state(0)               // segundos activos de partida
  let pausa = $state(false)
  let demoras: number[] = $state([])   // cuánto llevaba en su punto cada plato bien retirado

  let ancho = $state(window.innerWidth)
  let alto = $state(window.innerHeight)
  // Alto que ocupan la receta (arriba) y el estante de frascos (abajo).
  let arriba = $derived(ajustes.receta === 'no' ? 50 : 76)
  let abajo = $derived(ajustes.sazon ? 92 : 10)
  let cols = $derived(columnas(ajustes.fogones, ancho, alto - arriba - abajo))
  let filas = $derived(Math.ceil(ajustes.fogones / cols))

  // ── Sazón ──────────────────────────────────────────────
  let mano: IdIngrediente | null = $state(null)   // frasco que se tiene en la mano
  let equivocados = $state(0)                     // ingredientes que el plato no pedía
  let rechazo = $state(-1)                        // fogón que acaba de rechazar un ingrediente
  let relojRechazo = 0

  // ── Receta ─────────────────────────────────────────────
  // Avanza frase a frase. Cada frase acaba cuando se han mostrado sus líneas y la voz ha terminado,
  // así que la lectura y la voz no se separan más de una frase.
  let receta = $derived(RECETAS.find((r) => r.id === ajustes.idReceta)!)
  let frases = $derived(frasesDe(receta).map((f) => lineas(palabrasDe(f), ajustes.porLinea)))
  let modoReceta: ModoReceta = $state('no')       // el elegido, o 'leida' si la voz falla
  let frase = $state(0)
  let linea = $state(0)
  let enLinea = 0
  let vozHecha = true
  let callar: (() => void) | null = null
  let segundosReceta = $derived((palabrasDe(receta.cuerpo).length * 60) / ajustes.ppm)
  const FUENTE = 'Georgia, "Iowan Old Style", Palatino, serif'
  let tamano = $derived(tamanoQueCabe(frases.flat(), FUENTE, Math.min(ancho - 100, 900), 32))

  let hayVoz = $state(!!vozEspanola())
  if ('speechSynthesis' in window) {
    const alCargar = () => (hayVoz = !!vozEspanola())
    speechSynthesis.addEventListener?.('voiceschanged', alCargar)
    onDestroy(() => speechSynthesis.removeEventListener?.('voiceschanged', alCargar))
  }

  let preguntas: Pregunta[] = $state([])
  let respuestas: number[] = $state([])
  let aciertos = $derived(preguntas.filter((q, i) => respuestas[i] === q.correcta).length)

  function empezarFrase(i: number) {
    frase = i; linea = 0; enLinea = 0
    vozHecha = modoReceta === 'leida'
    callar?.()
    callar = null
    if (vozHecha) return
    callar = decir(frases[i].join(' '), ajustes.ppm, (bien) => {
      callar = null
      if (bien) vozHecha = true
      else { modoReceta = 'leida'; empezarFrase(i) }   // sin voz: se sigue por escrito
    })
  }

  // Devuelve true cuando la receta ha terminado.
  function avanzarReceta(dt: number): boolean {
    let leida = modoReceta === 'escuchada'
    if (!leida) {
      enLinea += dt
      const dura = intervalo(palabrasDe(frases[frase][linea]).length, ajustes.ppm)
      if (enLinea >= dura) {
        if (linea + 1 < frases[frase].length) { linea++; enLinea -= dura }
        else leida = true
      }
    }
    if (!leida || !vozHecha) return false
    if (frase + 1 >= frases.length) return true
    empezarFrase(frase + 1)
    return false
  }

  // ── Partida ────────────────────────────────────────────
  let raf = 0
  let anterior = 0
  let relojFin = 0
  let sonido: ReturnType<typeof crearChisporroteo> | null = null

  function comenzar() {
    cocina = crearCocina(ajustes)
    t = 0; demoras = []; pausa = false
    mano = null; equivocados = 0; rechazo = -1; respuestas = []
    modoReceta = ajustes.receta !== 'leida' && ajustes.receta !== 'no' && !hayVoz ? 'leida' : ajustes.receta
    preguntas = modoReceta === 'no' ? [] : elegirPreguntas(receta, ajustes.preguntas)
    fase = 'cocina'
    if (ajustes.sonido) sonido = crearChisporroteo()
    if (modoReceta !== 'no') empezarFrase(0)
    arrancar()
  }

  function arrancar() {
    anterior = performance.now()
    raf = requestAnimationFrame(bucle)
  }

  function bucle(ahora: number) {
    const dt = Math.max(0, ahora - anterior) / 1000
    t += dt
    anterior = ahora
    if (modoReceta === 'no' ? t >= ajustes.duracion : avanzarReceta(dt)) return terminar()
    avanzar(cocina, t, ajustes)
    raf = requestAnimationFrame(bucle)
  }

  function parar() {
    cancelAnimationFrame(raf)
    clearTimeout(relojFin)
    clearTimeout(relojRechazo)
    callar?.()
    callar = null
    sonido?.cerrar()
    sonido = null
  }
  onDestroy(parar)

  function terminar() {
    parar()
    fase = 'fin'
    // Breve espera para que un último toque no pulse un botón del resultado.
    relojFin = setTimeout(() => (fase = preguntas.length ? 'preguntas' : 'resultado'), 1200)
  }

  function tocar(f: Fogon, i: number) {
    if (fase !== 'cocina' || pausa || f.salida) return
    if (mano) {
      if (!sazonar(f, mano)) {
        equivocados++
        rechazo = i
        clearTimeout(relojRechazo)
        relojRechazo = setTimeout(() => (rechazo = -1), 300)
      }
      return
    }
    const demora = retirar(f, t, ajustes)
    if (demora !== null) demoras.push(demora)
  }

  function pausar() {
    if (fase !== 'cocina' || pausa) return
    cancelAnimationFrame(raf)
    sonido?.pausar()
    callar?.()   // al continuar, la voz repite la frase desde el principio
    callar = null
    pausa = true
  }
  function continuar() {
    pausa = false
    sonido?.seguir()
    if (modoReceta !== 'no' && modoReceta !== 'leida' && !vozHecha) empezarFrase(frase)
    arrancar()
  }
  function salir() {
    parar()
    fase = 'ajustes'
  }

  function tecla(e: KeyboardEvent) {
    if (fase !== 'cocina' || e.key !== 'Escape') return
    e.preventDefault()
    if (pausa) continuar()
    else pausar()
  }

  // ── Resultado ──────────────────────────────────────────
  const totalDe = (f: Fogon) => f.cuenta.punto + f.cuenta.crudo + f.cuenta.quemado
  let suma = $derived({
    punto: cocina.reduce((s, f) => s + f.cuenta.punto, 0),
    crudo: cocina.reduce((s, f) => s + f.cuenta.crudo, 0),
    quemado: cocina.reduce((s, f) => s + f.cuenta.quemado, 0),
  })
  let total = $derived(suma.punto + suma.crudo + suma.quemado)
  const pct = (x: number, de: number) => (de ? `${Math.round((100 * x) / de)} %` : '—')
  let calidad = $derived(pct(cocina.reduce((s, f) => s + f.suma, 0), total))
  // El fogón con más platos quemados, solo si hay uno que destaque sobre los demás.
  let descuidado = $derived.by(() => {
    const q = cocina.map((f) => f.cuenta.quemado)
    const max = Math.max(...q)
    return cocina.length > 1 && max > 0 && q.filter((x) => x === max).length === 1 ? q.indexOf(max) : -1
  })

  const ESTADOS: { estado: Estado; nombre: string; texto: string }[] = [
    { estado: 'crudo', nombre: 'Crudo', texto: 'espera' },
    { estado: 'punto', nombre: 'En su punto', texto: 'toca para retirarlo' },
    { estado: 'quemado', nombre: 'Quemado', texto: 'llegaste tarde' },
  ]
  const nombreIng = (id: IdIngrediente) => INGREDIENTES.find((x) => x.id === id)!.nombre.toLowerCase()
  const nombreEstado = (e: Estado) => ESTADOS.find((x) => x.estado === e)!.nombre.toLowerCase()
</script>

<svelte:window onkeydown={tecla} bind:innerWidth={ancho} bind:innerHeight={alto} />
<svelte:document onvisibilitychange={() => { if (document.hidden) pausar() }} />

{#snippet opciones(titulo: string, lista: { nombre: string; activa: boolean; elegir: () => void; no?: boolean }[])}
  <div class="campo" role="group" aria-label={titulo}>
    <span>{titulo}</span>
    <div class="opciones">
      {#each lista as o (o.nombre)}
        <button type="button" class:activa={o.activa} aria-pressed={o.activa} disabled={o.no} onclick={o.elegir}>{o.nombre}</button>
      {/each}
    </div>
  </div>
{/snippet}

{#snippet deslizador(titulo: string, valores: number[], valor: number, texto: string, poner: (v: number) => void)}
  <label class="campo">
    <span>{titulo} <b>{texto}</b></span>
    <input type="range" min="0" max={valores.length - 1} step="1" aria-valuetext={texto}
           bind:value={() => valores.indexOf(valor), (i) => poner(valores[i])} />
  </label>
{/snippet}

{#if fase === 'ajustes'}
  <main>
    <Volver />
    <h1>{ejercicio.nombre}</h1>
    <p class="sub">Cuida todas las sartenes, sazona cada plato y no pierdas el hilo de la receta. Puedes apagar lo que quieras.</p>
    <div class="etiquetas"><Etiquetas capacidades={ejercicio.capacidades} nombres /></div>

    <ul class="estados">
      {#each ESTADOS as e (e.estado)}
        <li>
          <div class="muestra"><Sarten estado={e.estado} /></div>
          <b>{e.nombre}</b><small>{e.texto}</small>
        </li>
      {/each}
    </ul>

    <h2>Cocina</h2>
    <section class="ajustes">
      <label class="campo">
        <span>Fogones <b>{ajustes.fogones}</b></span>
        <input type="range" min="1" max={FOGONES_MAX} step="1" bind:value={ajustes.fogones} />
      </label>
      {@render deslizador('Tiempo de cocción', COCCIONES, ajustes.coccion, seg(ajustes.coccion), (v) => (ajustes.coccion = v))}
      {@render deslizador('Margen antes de quemarse', MARGENES, ajustes.margen, seg(ajustes.margen), (v) => (ajustes.margen = v))}
      {@render opciones('Ritmo de los platos', [
        { nombre: 'Cada uno distinto', activa: ajustes.distintos, elegir: () => (ajustes.distintos = true) },
        { nombre: 'Todos iguales', activa: !ajustes.distintos, elegir: () => (ajustes.distintos = false) },
      ])}
      {@render opciones('Señales', [
        { nombre: 'Claras, con anillo', activa: ajustes.claras, elegir: () => (ajustes.claras = true) },
        { nombre: 'Sutiles, solo color y vapor', activa: !ajustes.claras, elegir: () => (ajustes.claras = false) },
      ])}
      {@render opciones('Sonido de cocina', [
        { nombre: 'Sí', activa: ajustes.sonido, elegir: () => (ajustes.sonido = true) },
        { nombre: 'No', activa: !ajustes.sonido, elegir: () => (ajustes.sonido = false) },
      ])}
      {#if ajustes.receta === 'no'}
        {@render deslizador('Duración', DURACIONES, ajustes.duracion, duracionTexto(ajustes.duracion), (v) => (ajustes.duracion = v))}
      {/if}
    </section>

    <h2>Sazón</h2>
    <section class="ajustes">
      <label class="campo">
        <span>Ingredientes por plato <b>{ajustes.sazon || 'sin sazonar'}</b></span>
        <input type="range" min="0" max={INGREDIENTES.length} step="1"
               bind:value={() => ajustes.sazon, (v) => { ajustes.sazon = v; ajustes.frascos = Math.max(ajustes.frascos, v) }} />
      </label>
      {#if ajustes.sazon}
        <label class="campo">
          <span>Ingredientes disponibles <b>{ajustes.frascos}</b><small> · {estanteDe(ajustes).map((x) => x.nombre.toLowerCase()).join(', ')}</small></span>
          <input type="range" min="1" max={INGREDIENTES.length} step="1"
                 bind:value={() => ajustes.frascos, (v) => { ajustes.frascos = v; ajustes.sazon = Math.min(ajustes.sazon, v) }} />
        </label>
      {/if}
    </section>

    <h2>Receta para recordar</h2>
    <section class="ajustes">
      {@render opciones('Cómo te llega', ([['leida', 'Leída'], ['escuchada', 'Escuchada'], ['ambas', 'Leída y escuchada'], ['no', 'Sin receta']] as [ModoReceta, string][])
        .map(([id, nombre]) => ({
          nombre, activa: ajustes.receta === id, elegir: () => (ajustes.receta = id),
          no: !hayVoz && (id === 'escuchada' || id === 'ambas'),
        })))}
      {#if !hayVoz}<small>Este navegador no tiene una voz en español, así que la receta solo se puede leer.</small>{/if}
      {#if ajustes.receta !== 'no'}
        {@render opciones('Cantidad de detalles', DETALLES.map((d) => ({
          nombre: d.nombre, activa: ajustes.detalles === d.id,
          elegir: () => { ajustes.detalles = d.id; ajustes.idReceta = RECETAS.find((r) => r.detalles === d.id)!.id },
        })))}
        {@render opciones('Receta', RECETAS.filter((r) => r.detalles === ajustes.detalles).map((r) => ({
          nombre: r.titulo, activa: ajustes.idReceta === r.id, elegir: () => (ajustes.idReceta = r.id),
        })))}
        <label class="campo">
          <span>Velocidad <b>{ajustes.ppm} ppm</b><small> · la partida durará unos {duracionTexto(Math.round(segundosReceta / 5) * 5)}</small></span>
          <input type="range" min={PPM_RECETA.min} max={PPM_RECETA.max} step="10" bind:value={ajustes.ppm} />
        </label>
        {#if ajustes.receta !== 'escuchada'}
          <label class="campo">
            <span>Palabras por línea <b>{ajustes.porLinea}</b></span>
            <input type="range" min="1" max="10" step="1" bind:value={ajustes.porLinea} />
          </label>
        {/if}
        <label class="campo">
          <span>Preguntas al final <b>{ajustes.preguntas}</b></span>
          <input type="range" min="1" max="10" step="1" bind:value={ajustes.preguntas} />
        </label>
      {/if}
    </section>

    <button class="principal" onclick={() => { fase = 'ambiente'; window.scrollTo(0, 0) }}>Comenzar</button>
    <p class="nota"><kbd>Esc</kbd> o el botón ❚❚ para pausar.</p>
  </main>

{:else if fase === 'ambiente'}
  <Ambiente sazon={ajustes.sazon > 0} receta={ajustes.receta === 'no' ? null : ajustes.receta}
            alEmpezar={comenzar} alSalir={() => (fase = 'ajustes')} />

{:else if fase === 'preguntas'}
  <main>
    <Cuestionario {preguntas} marca={ejercicio.nombre}
                  alTerminar={(r) => { respuestas = r; fase = 'resultado'; window.scrollTo(0, 0) }} />
  </main>

{:else if fase === 'cocina' || fase === 'fin'}
  <div class="juego" style:--arriba="{arriba}px" style:--abajo="{abajo}px">
    {#if pausa}
      <div class="pausa">
        <h2>En pausa</h2>
        {#if modoReceta === 'no'}<p>Quedan {duracionTexto(Math.ceil(ajustes.duracion - t))}</p>{/if}
        <div class="botones">
          <button class="principal" onclick={continuar}>Continuar</button>
          <button class="secundario" onclick={salir}>Salir</button>
        </div>
      </div>
    {:else if fase === 'fin'}
      <p class="aviso-fin">Se cierra la cocina{preguntas.length ? '. ¿Qué recuerdas de la receta?' : ''}</p>
    {:else}
      <button class="boton-pausa" aria-label="Pausa" onclick={pausar}>❚❚</button>
      {#if modoReceta === 'escuchada'}
        <p class="receta escuchada">Escucha la receta</p>
      {:else if modoReceta !== 'no'}
        <p class="receta" style:font-size="{tamano}px" style:font-family={FUENTE}>{frases[frase][linea]}</p>
      {/if}
      <div class="cocina" style:--cols={cols} style:--filas={filas}>
        {#each cocina as f, i (i)}
          {@const estado = f.salida ?? estadoDe(f, t, ajustes.margen)}
          <button class="fogon" class:rechazo={rechazo === i}
                  aria-label="Fogón {i + 1}: {f.salida ? 'cambiando de plato' : nombreEstado(estado)}{f.salida || !f.faltan.length ? '' : `; falta ${f.faltan.map(nombreIng).join(', ')}`}"
                  onpointerdown={(e) => { if (e.button === 0) tocar(f, i) }}
                  onclick={(e) => { if (e.detail === 0) tocar(f, i) }}>
            <Sarten {estado} anillo={ajustes.claras && !f.salida} vacia={f.salida === 'punto' || f.salida === 'crudo'}
                    avance={(t - f.inicio) / (f.coccion + ajustes.margen)}
                    punto={f.coccion / (f.coccion + ajustes.margen)} />
            {#if !f.salida}
              {#each f.faltan as id, k (id)}
                <span class="falta" style:--a="{(360 * k) / f.faltan.length}deg"><Ingrediente {id} /></span>
              {/each}
            {/if}
            {#if f.salida === 'punto' && f.calidad < 1}<span class="aviso">{pct(f.calidad, 1)}</span>
            {:else if f.salida === 'punto'}<span class="aviso bien">✓</span>
            {:else if f.salida === 'crudo'}<span class="aviso">Crudo</span>{/if}
          </button>
        {/each}
      </div>
      {#if ajustes.sazon}
        <div class="estante" style:--huecos={ajustes.frascos + 1}>
          <button class="frasco" class:activo={mano === null} aria-pressed={mano === null}
                  onpointerdown={(e) => { if (e.button === 0) mano = null }}
                  onclick={(e) => { if (e.detail === 0) mano = null }}>
            <span class="icono libre" aria-hidden="true">✋</span><small>Retirar</small>
          </button>
          {#each estanteDe(ajustes) as x (x.id)}
            {@const cambiar = () => (mano = mano === x.id ? null : x.id)}
            <button class="frasco" class:activo={mano === x.id} aria-pressed={mano === x.id} aria-label={x.nombre}
                    onpointerdown={(e) => { if (e.button === 0) cambiar() }}
                    onclick={(e) => { if (e.detail === 0) cambiar() }}>
              <span class="icono"><Ingrediente id={x.id} /></span><small>{x.nombre.split(' ')[0]}</small>
            </button>
          {/each}
        </div>
      {/if}
    {/if}
  </div>

{:else}
  <main>
    <Volver />
    <p class="marca">{ejercicio.nombre} · Resultado</p>
    <h1>{ajustes.sazon ? calidad : `${suma.punto} de ${total}`}</h1>
    <p class="sub">{ajustes.sazon ? 'calidad media de tus platos: en su punto y con toda su sazón' : 'platos en su punto'}</p>

    <dl class="cifras">
      {#if preguntas.length}<div><dt>Receta recordada</dt><dd>{aciertos} de {preguntas.length}</dd></div>{/if}
      <div><dt>En su punto</dt><dd>{suma.punto}{#if ajustes.sazon}<small> de {total}</small>{/if}</dd></div>
      <div><dt>Crudos</dt><dd>{suma.crudo}</dd></div>
      <div><dt>Quemados</dt><dd>{suma.quemado}</dd></div>
      <div>
        <dt>Demora media al retirar</dt>
        <dd>{demoras.length ? seg(demoras.reduce((a, b) => a + b, 0) / demoras.length, 1) : '—'}</dd>
      </div>
      {#if ajustes.sazon}<div><dt>Ingredientes equivocados</dt><dd>{equivocados}</dd></div>{/if}
    </dl>

    {#if cocina.length > 1}
      <h2>Fogón por fogón</h2>
      <p class="sub">
        Colocados como en la cocina.
        {descuidado >= 0
          ? `El que más se te escapó fue el fogón ${descuidado + 1}.`
          : suma.quemado === 0 && total > 0 ? 'No se te quemó ningún plato.' : ''}
      </p>
      <ul class="mapa" style:--cols={cols}>
        {#each cocina as f, i (i)}
          <li class:descuidado={i === descuidado}>
            <small>Fogón {i + 1}</small>
            <b>{f.cuenta.punto} de {totalDe(f)}{#if ajustes.sazon && totalDe(f)}<small> · {pct(f.suma, totalDe(f))}</small>{/if}</b>
            <span class="barra" aria-hidden="true">
              <i class="punto" style:flex-grow={f.cuenta.punto}></i>
              <i class="crudo" style:flex-grow={f.cuenta.crudo}></i>
              <i class="quemado" style:flex-grow={f.cuenta.quemado}></i>
            </span>
            <small>{f.cuenta.crudo} crudos · {f.cuenta.quemado} quem.</small>
          </li>
        {/each}
      </ul>
    {/if}

    {#if preguntas.length}
      <h2>{receta.titulo}</h2>
      <ol class="revision">
        {#each preguntas as q, i}
          {@const bien = respuestas[i] === q.correcta}
          <li class:bien>
            <span class="enunciado">{q.enunciado}</span>
            <span class="resp">
              {#if bien}✓ {q.opciones[q.correcta]}
              {:else}✗ {q.opciones[respuestas[i]]} → <b>{q.opciones[q.correcta]}</b>{/if}
            </span>
          </li>
        {/each}
      </ol>
    {/if}

    <div class="botones">
      <button class="principal" onclick={comenzar}>Cocinar otra vez</button>
      <button class="secundario" onclick={() => (fase = 'ajustes')}>Cambiar ajustes</button>
      <a class="secundario" href="#/">Volver a los ejercicios</a>
    </div>
  </main>
{/if}

<style>
  main { max-width: 680px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.8rem 0 0.3rem; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  h2 { margin: 0 0 0.4rem; font-size: 1.3rem; }
  small { color: var(--texto-suave); }
  .sub { margin: 0 0 1.5rem; color: var(--texto-suave); }
  .etiquetas { margin-bottom: 1.5rem; }

  .estados { list-style: none; margin: 0 0 1.5rem; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.8rem; text-align: center; }
  .estados b, .estados small { display: block; font-size: 0.9rem; }
  .muestra { width: min(100%, 84px); margin: 0 auto 0.4rem; }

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
  .nota { color: var(--texto-suave); font-size: 0.85rem; margin-top: 1.5rem; }
  kbd {
    font: inherit; font-size: 0.8em; padding: 0.05rem 0.35rem; margin: 0 0.1rem;
    border: 1px solid var(--borde); border-radius: 4px; background: var(--superficie);
  }

  /* Cocina: ocupa toda la pantalla, para que haya que abarcarla con la mirada. */
  .juego { position: fixed; inset: 0; display: grid; place-items: center; background: var(--fondo); }
  .boton-pausa {
    position: absolute; top: 0.4rem; left: 0.6rem; background: none; border: 0;
    color: var(--texto-suave); font-size: 0.9rem; padding: 0.5rem 0.7rem; cursor: pointer;
  }
  .pausa { text-align: center; padding: 1.2rem; }
  .pausa .botones { justify-content: center; }
  .aviso-fin { margin: 0; font-family: var(--titulos); font-size: 1.6rem; color: var(--texto-suave); }
  .cocina {
    position: absolute; inset: var(--arriba) 10px var(--abajo); display: grid;
    grid-template-columns: repeat(var(--cols), 1fr); grid-template-rows: repeat(var(--filas), minmax(0, 1fr));
    touch-action: none; user-select: none; -webkit-user-select: none;
  }
  .fogon {
    --lado: min((100vw - 20px) / var(--cols) - 14px, (100dvh - var(--arriba) - var(--abajo)) / var(--filas) - 14px, 300px);
    position: relative; place-self: center; width: var(--lado); height: var(--lado); padding: 0;
    background: none; border: 0; border-radius: 50%; cursor: pointer;
    touch-action: none; -webkit-tap-highlight-color: transparent;
  }
  .fogon:focus-visible { outline: 3px solid var(--acento); outline-offset: 2px; }
  .fogon.rechazo { animation: temblor 0.3s; }
  @keyframes temblor { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
  .falta {
    position: absolute; left: 50%; top: 50%; width: 19%; height: 19%; margin: -9.5%; pointer-events: none;
    transform: rotate(var(--a)) translateY(calc(var(--lado) * -0.36)) rotate(calc(-1 * var(--a)));
  }

  /* Receta y estante de frascos */
  .receta {
    position: absolute; top: 0; left: 50px; right: 50px; height: var(--arriba); margin: 0;
    display: grid; place-items: center; text-align: center; white-space: nowrap;
  }
  .receta.escuchada { font-size: 0.95rem; color: var(--texto-suave); }
  .estante {
    position: absolute; left: 0; right: 0; bottom: 0; height: calc(var(--abajo) - 8px); padding: 0 6px;
    display: grid; grid-template-columns: repeat(var(--huecos), minmax(0, 88px)); justify-content: center; gap: 4px;
    touch-action: none; user-select: none; -webkit-user-select: none;
  }
  .frasco {
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; min-width: 0; padding: 2px;
    margin-bottom: 6px; background: var(--superficie); border: 2px solid var(--borde); border-radius: 12px; cursor: pointer;
    touch-action: none; -webkit-tap-highlight-color: transparent;
  }
  .frasco.activo { border-color: var(--acento); background: var(--acento-claro); box-shadow: 0 0 0 2px var(--acento); }
  .frasco small { font-size: clamp(0.58rem, 2.5vw, 0.8rem); white-space: nowrap; }
  .icono { width: min(38px, 80%); aspect-ratio: 1; }
  .icono.libre { display: grid; place-items: center; font-size: 1.5rem; }
  .aviso {
    position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none;
    color: #fff; font-weight: 600; font-size: calc(var(--lado) * 0.15);
  }
  .aviso.bien { color: #8fe0d3; font-size: calc(var(--lado) * 0.36); }

  /* Resultado */
  .cifras { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.8rem; margin: 0 0 2rem; }
  .cifras div { background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); padding: 0.8rem 1rem; }
  .cifras dt { font-size: 0.8rem; color: var(--texto-suave); }
  .cifras dd { margin: 0.2rem 0 0; font-size: 1.3rem; font-variant-numeric: tabular-nums; }
  .mapa { list-style: none; margin: 0 0 2rem; padding: 0; display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); gap: 0.6rem; }
  .mapa li {
    display: flex; flex-direction: column; gap: 0.25rem; padding: 0.7rem;
    background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio);
  }
  .mapa .descuidado { border: 2px solid var(--naranja); }
  .mapa small { font-size: 0.78rem; }
  .barra { display: flex; height: 8px; border-radius: 4px; overflow: hidden; background: var(--borde); }
  .barra i { flex: 0 0 0; }
  .revision { padding-left: 1.4rem; margin: 0 0 2rem; display: flex; flex-direction: column; gap: 0.7rem; line-height: 1.4; }
  .enunciado { display: block; }
  .resp { font-size: 0.9rem; color: var(--naranja); }
  .bien .resp { color: var(--acento); }
  .opciones button:disabled { opacity: 0.45; cursor: default; }
  span > small, dd > small, b > small { margin-left: 0.3em; font-weight: normal; }
  .barra .punto { background: var(--acento); }
  .barra .crudo { background: #efcf8f; }
  .barra .quemado { background: #6b5149; }
</style>
