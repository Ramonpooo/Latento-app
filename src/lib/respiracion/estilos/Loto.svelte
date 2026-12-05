<script lang="ts">
  // Estilo «Loto»: un capullo que se abre en flor al inhalar y se cierra al exhalar.
  let { v = 0, t = 0 }: { v?: number; t?: number } = $props()

  const N = 8

  // Pétalo en forma de almendra con la base en el origen, apuntando hacia arriba.
  function petalo(largo: number, ancho: number): string {
    const L = largo, W = ancho
    return `M 0 0 C ${W} ${-L * 0.25}, ${W * 0.85} ${-L * 0.8}, 0 ${-L} C ${-W * 0.85} ${-L * 0.8}, ${-W} ${-L * 0.25}, 0 0 Z`
  }

  // Apertura: separación angular entre pétalos (capullo → flor completa).
  let abrir = $derived(0.12 + 0.88 * v)
  let largo = $derived(48 + 26 * v)
  let giro = $derived(Math.sin(t * 0.25) * 4) // deriva muy lenta
  // Centro de la flor: sube un poco cuando está cerrada (capullo).
  let cy = $derived(26 * (1 - v))

  function angulos(capa: number): number[] {
    const sep = (360 / N) * abrir
    const off = capa === 1 ? sep / 2 : 0
    return Array.from({ length: N }, (_, i) => (i - (N - 1) / 2) * sep + off + giro)
  }
</script>

<svg viewBox="-100 -100 200 200" aria-hidden="true">
  <g transform="translate(0 {cy})">
    <!-- capa exterior -->
    {#each angulos(1) as a}
      <path d={petalo(largo * 0.92, 17)} transform="rotate({a})"
            fill="var(--morado)" opacity={(0.1 + 0.14 * v) * (0.35 + 0.65 * abrir)} />
    {/each}
    <!-- capa interior -->
    {#each angulos(0) as a}
      <path d={petalo(largo, 15)} transform="rotate({a})"
            fill="var(--acento)" opacity={(0.16 + 0.2 * v) * (0.35 + 0.65 * abrir)}
            stroke="var(--fondo)" stroke-width="0.6" stroke-opacity="0.6" />
    {/each}
    <circle r={5 + 5 * v} fill="var(--naranja)" opacity={0.55 + 0.3 * v} />
  </g>
</svg>

<style>
  svg { width: 100%; height: 100%; display: block; overflow: visible; }
</style>
