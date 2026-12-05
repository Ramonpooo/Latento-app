<script lang="ts">
  // Estilo «Ondas»: anillos concéntricos que se expanden con un ligero retraso,
  // como una piedra en el agua que respira.
  let { v = 0, t = 0 }: { v?: number; t?: number } = $props()

  const ANILLOS = 5
  const clamp = (x: number) => Math.max(0, Math.min(1, x))

  // Cada anillo sigue el llenado con un pequeño retraso → sensación de ola.
  function radio(k: number): number {
    const retraso = k * 0.07
    const vk = clamp((v - retraso) / (1 - retraso * 0.5))
    return 10 + (k + 1) * (6 + 10.5 * vk)
  }
</script>

<svg viewBox="-100 -100 200 200" aria-hidden="true">
  {#each Array.from({ length: ANILLOS }, (_, k) => ANILLOS - 1 - k) as k}
    <circle r={radio(k)} fill="var(--azul)" opacity={0.05 + 0.02 * (ANILLOS - k)}
            stroke="var(--azul)" stroke-width={0.8 + 0.3 * (ANILLOS - k)}
            stroke-opacity={0.18 + 0.12 * (ANILLOS - k) * (0.4 + 0.6 * v)} />
  {/each}
  <circle r={7 + 7 * v} fill="var(--azul)" opacity="0.85" />
  <!-- punto que orbita lentamente: ancla visual para la mirada -->
  <circle cx={Math.cos(t * 0.6) * radio(ANILLOS - 1)} cy={Math.sin(t * 0.6) * radio(ANILLOS - 1)}
          r="2.2" fill="var(--azul)" opacity="0.6" />
</svg>

<style>
  svg { width: 100%; height: 100%; display: block; overflow: visible; }
</style>
