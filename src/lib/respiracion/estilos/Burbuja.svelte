<script lang="ts">
  // Estilo «Burbuja»: una forma orgánica que respira y ondula suavemente.
  let { v = 0, t = 0 }: { v?: number; t?: number } = $props()

  const N = 10 // puntos de control del contorno

  // Contorno cerrado suave (Catmull-Rom → Bézier cúbica).
  function contorno(r: number, a: number, fase: number): string {
    const pts: [number, number][] = []
    for (let i = 0; i < N; i++) {
      const th = (i / N) * Math.PI * 2
      const ondula =
        1 +
        a * Math.sin(3 * th + fase) +
        a * 0.45 * Math.sin(2 * th - fase * 1.3) +
        a * 0.35 * Math.sin(5 * th + fase * 0.7)
      pts.push([r * ondula * Math.cos(th), r * ondula * Math.sin(th)])
    }
    let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`
    for (let i = 0; i < N; i++) {
      const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N]
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
      d += ` C ${c1[0].toFixed(2)} ${c1[1].toFixed(2)}, ${c2[0].toFixed(2)} ${c2[1].toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`
    }
    return d + ' Z'
  }

  let r = $derived(34 + 44 * v)
  // Más ondulación cuando está vacía, más redonda cuando está llena.
  let amp = $derived(0.045 - 0.02 * v)
</script>

<svg viewBox="-100 -100 200 200" aria-hidden="true">
  <defs>
    <radialGradient id="burbuja-g" cx="38%" cy="32%" r="75%">
      <stop offset="0%" stop-color="var(--acento-claro)" />
      <stop offset="55%" stop-color="color-mix(in oklab, var(--acento) 55%, var(--acento-claro))" />
      <stop offset="100%" stop-color="var(--acento)" />
    </radialGradient>
  </defs>
  <!-- halo -->
  <path d={contorno(r * 1.16, amp * 1.4, t * 0.5 + 1.7)} fill="var(--acento)" opacity={0.08 + 0.06 * v} />
  <path d={contorno(r * 1.07, amp * 1.2, t * 0.6 + 0.9)} fill="var(--acento)" opacity={0.1 + 0.05 * v} />
  <!-- cuerpo -->
  <path d={contorno(r, amp, t * 0.7)} fill="url(#burbuja-g)" />
  <!-- brillo -->
  <ellipse cx={-r * 0.32} cy={-r * 0.38} rx={r * 0.18} ry={r * 0.11}
           transform="rotate(-30 {-r * 0.32} {-r * 0.38})" fill="white" opacity="0.35" />
</svg>

<style>
  svg { width: 100%; height: 100%; display: block; overflow: visible; }
</style>
