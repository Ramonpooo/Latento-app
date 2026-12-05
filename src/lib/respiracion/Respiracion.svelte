<script lang="ts" module>
  export type EstiloId = 'burbuja' | 'loto' | 'ondas'
  export const ESTILOS: { id: EstiloId; nombre: string }[] = [
    { id: 'burbuja', nombre: 'Burbuja' },
    { id: 'loto', nombre: 'Loto' },
    { id: 'ondas', nombre: 'Ondas' },
  ]
</script>

<script lang="ts">
  // Figura de respiración + indicación de fase. Puramente visual: el reloj lo lleva quien la usa.
  import Burbuja from './estilos/Burbuja.svelte'
  import Loto from './estilos/Loto.svelte'
  import Ondas from './estilos/Ondas.svelte'
  import { ETIQUETAS, type Estado } from './patrones'


  let {
    estilo,
    estado,
    t,
    activo = false,
    mostrarTexto = true,
  }: { estilo: EstiloId; estado: Estado; t: number; activo?: boolean; mostrarTexto?: boolean } =
    $props()

  const componentes = { burbuja: Burbuja, loto: Loto, ondas: Ondas }
  let Figura = $derived(componentes[estilo])
  let v = $derived(activo ? estado.v : 0.5)
</script>

<div class="respiracion">
  <div class="figura"><Figura {v} {t} /></div>
  {#if mostrarTexto}
    <p class="fase" aria-live="polite">
      {#if activo}
        {#key estado.fase.tipo + estado.ciclo}
          <span class="etiqueta">{ETIQUETAS[estado.fase.tipo]}</span>
        {/key}
        <span class="cuenta">{Math.ceil(estado.restante)}</span>
      {:else}
        <span class="etiqueta tenue">Cuando quieras</span>
      {/if}
    </p>
  {/if}
</div>

<style>
  .respiracion { display: flex; flex-direction: column; align-items: center; gap: 1.2rem; width: 100%; }
  .figura { width: 100%; aspect-ratio: 1; }
  .fase {
    margin: 0; min-height: 2.2em; display: flex; align-items: baseline; gap: 0.6rem;
    font-family: var(--titulos); font-size: clamp(1.3rem, 3.5vw, 1.9rem);
  }
  .etiqueta { animation: aparecer 0.6s ease-out; }
  .tenue { color: var(--texto-suave); font-style: italic; }
  .cuenta { font-family: var(--sans); font-size: 0.55em; color: var(--texto-suave); font-variant-numeric: tabular-nums; }
  @keyframes aparecer { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
</style>
