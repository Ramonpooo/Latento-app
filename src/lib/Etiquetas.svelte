<script lang="ts">
  // Etiquetas de un ejercicio: los iconos de las latencias que trabaja.
  // Con `nombres`, cada icono lleva al lado el nombre de la latencia.
  import { LATENCIAS, type Latencia } from './ejercicios'

  let { latencias = [], nombres = false }: { latencias?: Latencia[]; nombres?: boolean } = $props()

  let visibles = $derived(LATENCIAS.filter((l) => latencias.includes(l.id)))
</script>

{#if visibles.length}
  <span class="etiquetas">
    {#each visibles as l (l.id)}
      <span class="etiqueta" title={l.nombre}>
        <img src={l.icono} alt={nombres ? '' : l.nombre} />
        {#if nombres}{l.nombre}{/if}
      </span>
    {/each}
  </span>
{/if}

<style>
  .etiquetas { display: flex; flex-wrap: wrap; gap: 0.4rem 1rem; }
  .etiqueta { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; color: var(--texto-suave); }
  img { display: block; width: 32px; height: 32px; border-radius: 8px; }
</style>
