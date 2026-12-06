<script lang="ts">
  // Elegir texto del banco: dificultad (1–4) × longitud (1–4).
  import { DIFICULTADES, LONGITUDES, type Nivel } from './textos'

  let { dificultad = $bindable(), longitud = $bindable() }: { dificultad: Nivel; longitud: Nivel } = $props()
  const niveles: Nivel[] = [1, 2, 3, 4]
</script>

<div class="fila">
  <span>Dificultad <small>· {DIFICULTADES[dificultad - 1].descripcion}</small></span>
  <div class="segmentos">
    {#each niveles as k}
      <button class:on={dificultad === k} onclick={() => (dificultad = k)} aria-pressed={dificultad === k}>{k}</button>
    {/each}
  </div>
</div>
<div class="fila">
  <span>Longitud <small>· {LONGITUDES[longitud - 1].descripcion}</small></span>
  <div class="segmentos">
    {#each niveles as k}
      <button class:on={longitud === k} onclick={() => (longitud = k)} aria-pressed={longitud === k}>{k}</button>
    {/each}
  </div>
</div>

<style>
  .fila { display: flex; flex-direction: column; gap: 0.4rem; }
  small { color: var(--texto-suave); }
  .segmentos { display: inline-flex; align-self: flex-start; border: 1px solid var(--borde); border-radius: 999px; overflow: hidden; }
  .segmentos button {
    background: none; border: 0; padding: 0.35rem 1.1rem; cursor: pointer; color: var(--texto-suave);
    font-variant-numeric: tabular-nums;
  }
  .segmentos button + button { border-left: 1px solid var(--borde); }
  .segmentos button.on { background: var(--acento-claro); color: var(--acento); font-weight: 600; }
</style>
