<script lang="ts">
  // La plantilla dibujada como una hoja de libreta: sirve de vista previa y de modelo para copiarla a mano.
  import type { Plantilla } from './plantillas'

  let { plantilla }: { plantilla: Plantilla } = $props()
</script>

<article>
  <h2>{plantilla.titulo}</h2>
  {#each plantilla.secciones as s}
    <section>
      {#if s.titulo}<h3>{s.titulo}</h3>{/if}
      {#if s.guia}<p class="guia">{s.guia}</p>{/if}
      {#each s.campos as c}
        {#if c.tipo === 'linea'}
          <p class="linea">
            <span>{c.etiqueta}{#if c.pista}{' '}<small>({c.pista})</small>{/if}:</span><i></i>
          </p>
        {:else if c.tipo === 'casillas'}
          {#if c.etiqueta}<p class="grupo">{c.etiqueta}</p>{/if}
          {#each { length: c.n }}<p class="linea"><b aria-hidden="true"></b><i></i></p>{/each}
        {:else}
          {#each { length: c.n }}<p class="linea"><i></i></p>{/each}
        {/if}
      {/each}
    </section>
  {/each}
</article>

<style>
  article {
    background: var(--superficie); border: 1px solid var(--borde); border-left: 5px solid var(--naranja);
    border-radius: 6px var(--radio) var(--radio) 6px; padding: clamp(1.1rem, 4vw, 1.8rem);
  }
  h2 { margin: 0; font-size: 1.6rem; }
  section { margin-top: 1.2rem; }
  h3 { margin: 0 0 0.3rem; font-size: 1.1rem; }
  .guia { margin: 0 0 0.4rem; font-size: 0.92rem; font-style: italic; color: var(--texto-suave); }
  .grupo { margin: 0.7rem 0 0; font-size: 0.92rem; color: var(--texto-suave); }
  .linea { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 0.5rem; min-height: 2rem; margin: 0; padding-top: 0.35rem; line-height: 1.4; }
  .linea span { max-width: 100%; }
  small { color: var(--texto-suave); }
  i { flex: 1 1 5rem; border-bottom: 1px solid color-mix(in srgb, var(--texto-suave) 45%, transparent); }
  b { flex: none; width: 1rem; height: 1rem; border: 1.5px solid var(--texto-suave); border-radius: 3px; }
</style>
