<script lang="ts">
  // La libreta: elegir plantilla → copiarla (a mano o al portapapeles) → invitación a llenarla.
  // No guarda nada: lo que escribe la persona se queda en su propia libreta.
  import Volver from '../pantallas/Volver.svelte'
  import Hoja from './Hoja.svelte'
  import { LIBRETA } from '../ejercicios'
  import { PERIODOS, MOMENTOS, PLANTILLAS, EJERCICIOS_HOY, aTexto, type Periodo, type Momento } from './plantillas'

  // `inicial`: tema con el que se abre (la guía enlaza directamente a la plantilla de ejercicios).
  type Tema = Periodo | 'ejercicios'
  let { inicial = 'dia' }: { inicial?: Tema } = $props()

  type Soporte = 'notas' | 'agenda' | 'papel'
  const MOMENTO_IDS: Momento[] = ['ahora', 'pasado']

  let fase: 'elegir' | 'llenar' = $state('elegir')
  // svelte-ignore state_referenced_locally
  let tema = $state<Tema>(inicial)
  let momento: Momento = $state('ahora')
  let soporte: Soporte = $state('notas')
  let markdown = $state(false)
  let falloCopia = $state(false)

  let plantilla = $derived(tema === 'ejercicios' ? EJERCICIOS_HOY : PLANTILLAS[tema][momento])
  let texto = $derived(aTexto(plantilla, markdown))

  function irA(f: typeof fase) {
    fase = f
    falloCopia = false
    window.scrollTo(0, 0)
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      irA('llenar')
    } catch {
      falloCopia = true // el navegador no lo permite: se muestra el texto para copiarlo a mano
    }
  }
</script>

<main>
  {#if fase === 'elegir'}
    <Volver />
    <p class="marca">Latento · Entrenamiento</p>
    <h1>{LIBRETA.nombre}</h1>
    <p class="descripcion">
      Si crees que puede ayudarte, aquí tienes unas plantillas para situarte: dónde estás, cómo te sientes
      y qué quieres hacer. Son solo una propuesta.
    </p>
    <p class="descripcion">
      ¿Ya tienes una agenda, un cuaderno o tu propia manera de organizarte? Consérvala, y toma de aquí
      únicamente lo que te sirva.
    </p>

    <fieldset>
      <legend>¿Qué te gustaría organizar?</legend>
      <div class="opciones">
        {#each PERIODOS as p (p.id)}
          <label><input type="radio" name="tema" value={p.id} bind:group={tema} /><span>{p.nombre}</span></label>
        {/each}
        <label><input type="radio" name="tema" value="ejercicios" bind:group={tema} /><span>Mis ejercicios de hoy</span></label>
      </div>
      {#if tema !== 'ejercicios'}
        <div class="opciones">
          {#each MOMENTO_IDS as m (m)}
            <label><input type="radio" name="momento" value={m} bind:group={momento} /><span>{MOMENTOS[tema][m]}</span></label>
          {/each}
        </div>
      {:else}
        <p class="nota">¿No sabes por cuáles empezar? Mira <a href="#/guia">cómo entrenar</a>.</p>
      {/if}
    </fieldset>

    <fieldset>
      <legend>¿Dónde te resulta más cómodo escribir?</legend>
      <div class="opciones">
        <label><input type="radio" name="soporte" value="notas" bind:group={soporte} /><span>Notas del celular o computadora</span></label>
        <label><input type="radio" name="soporte" value="agenda" bind:group={soporte} /><span>La agenda o el cuaderno que ya uso</span></label>
        <label><input type="radio" name="soporte" value="papel" bind:group={soporte} /><span>Una libreta nueva</span></label>
      </div>
      <p class="nota">
        {#if soporte === 'agenda'}
          No hace falta cambiar nada: copia a mano solo las partes que quieras añadir a lo que ya haces.
        {:else if soporte === 'papel'}
          Puedes reservarla para esto y copiar la plantilla a mano cada vez.
        {:else}
          Si usas siempre la misma aplicación, te será más fácil encontrar tus fichas.
        {/if}
      </p>
    </fieldset>

    <p class="cuando">{plantilla.cuando}</p>
    <Hoja {plantilla} />

    <div class="acciones">
      {#if soporte === 'notas'}
        <button class="principal" onclick={copiar}>Copiar plantilla</button>
        <label class="markdown"><input type="checkbox" bind:checked={markdown} /> Mis notas usan Markdown</label>
      {:else}
        <button class="principal" onclick={() => irA('llenar')}>Ya la copié</button>
      {/if}
    </div>

    {#if falloCopia && soporte === 'notas'}
      <div class="manual" role="alert">
        <p>Tu navegador no permitió copiarla. Selecciona el texto y cópialo tú:</p>
        <textarea readonly rows="10" value={texto} onfocus={(e) => e.currentTarget.select()}></textarea>
        <button class="secundario" onclick={() => irA('llenar')}>Ya la copié</button>
      </div>
    {/if}
  {:else}
    <div class="centrado">
      <p class="eco" role="status">{soporte === 'notas' ? 'Plantilla copiada' : 'Todo listo'}</p>
      <h1>Ahora es tuya</h1>
      <p class="descripcion">
        {#if soporte === 'notas'}Pégala en tus notas y llénala con calma, cuando te apetezca.{:else}Llénala con calma, cuando te apetezca.{/if}
        Cambia, quita o deja en blanco lo que no te sirva.
      </p>
      {#if tema === 'ejercicios'}
        <p class="descripcion">Elige tus ejercicios antes de empezar. Anota cada uno al terminarlo, antes de salir de su resultado: por ahora la app no lo guarda.</p>
      {:else if momento === 'pasado'}
        <p class="descripcion">Un recuento de pocas palabras también cuenta.</p>
      {:else if tema === 'dia'}
        <p class="descripcion">Si quieres, vuelve a ella por la noche para escribir el cierre.</p>
      {/if}
      <div class="botones">
        <a class="principal" href="#/">Ir a los ejercicios</a>
        {#if tema === 'ejercicios'}<a class="secundario" href="#/guia">Ver cómo entrenar</a>{/if}
        <button class="secundario" onclick={() => irA('elegir')}>Ver otra plantilla</button>
      </div>
    </div>
  {/if}
</main>

<style>
  main { max-width: 620px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.3rem 0; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  .descripcion { margin: 0.6rem 0 0.8rem; line-height: 1.6; }

  fieldset { border: 0; margin: 1.6rem 0 0; padding: 0; min-width: 0; }
  legend { padding: 0; margin-bottom: 0.6rem; font-family: var(--titulos); font-weight: 600; font-size: 1.15rem; }
  .opciones { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.6rem; }
  .opciones label { position: relative; cursor: pointer; }
  .opciones input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
  .opciones span {
    display: block; padding: 0.55rem 1.1rem; border: 1px solid var(--borde); border-radius: 999px;
    background: var(--superficie); transition: background 0.2s, border-color 0.2s;
  }
  .opciones input:checked + span { background: var(--acento-claro); border-color: var(--acento); }
  .opciones input:focus-visible + span { outline: 2px solid var(--acento); outline-offset: 2px; }
  .nota { margin: 0; font-size: 0.92rem; line-height: 1.5; color: var(--texto-suave); }
  .nota a { color: var(--acento); }
  .cuando { margin: 2rem 0 0.8rem; color: var(--texto-suave); line-height: 1.5; }

  .acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.4rem; margin-top: 1.5rem; }
  .markdown { font-size: 0.92rem; color: var(--texto-suave); cursor: pointer; }
  .markdown input { accent-color: var(--acento); }
  .principal {
    display: inline-block; background: var(--acento); color: white; border: 0; border-radius: 999px;
    padding: 0.75rem 2.2rem; font-size: 1.05rem; text-decoration: none; cursor: pointer;
  }
  .secundario {
    background: none; border: 1px solid var(--borde); border-radius: 999px; padding: 0.7rem 1.4rem;
    font-size: 0.95rem; color: inherit; text-decoration: none; cursor: pointer;
  }
  .manual { margin-top: 1.2rem; }
  textarea {
    display: block; width: 100%; margin-bottom: 0.8rem; padding: 0.8rem; font: inherit; font-size: 0.9rem;
    color: inherit; background: var(--superficie); border: 1px solid var(--borde); border-radius: 8px;
  }

  .centrado { min-height: 75vh; display: flex; flex-direction: column; justify-content: center; text-align: center; }
  .eco { margin: 0; color: var(--acento); }
  .botones { display: flex; flex-wrap: wrap; gap: 0.8rem; justify-content: center; align-items: center; margin-top: 1.2rem; }
</style>
