<script lang="ts">
  // Una sartén vista desde arriba. El estado se reconoce por el color y también por la forma:
  // cruda sin vapor; en su punto con vapor; quemada con humo oscuro y una cruz.
  import type { Estado } from './motor'

  let { estado, avance = 0, punto = 1, anillo = false, vacia = false }: {
    estado: Estado
    avance?: number    // 0..1, del inicio al momento de quemarse
    punto?: number     // 0..1, dónde empieza a estar en su punto
    anillo?: boolean
    vacia?: boolean
  } = $props()

  const L = 2 * Math.PI * 54
  let color = $derived(
    estado === 'quemado' ? '#2b2320'
    : estado === 'punto' ? '#dd8a2e'
    : `color-mix(in srgb, #efcf8f ${Math.round((100 * avance) / punto)}%, #faf0d8)`,
  )
</script>

<svg viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="60" cy="60" r="48" fill="#3a3a42" />
  <circle cx="60" cy="60" r="42" fill="#55555f" />
  {#if !vacia}
    <circle cx="60" cy="60" r="33" fill={color} stroke="#00000022" stroke-width="2" />
    {#if estado === 'punto'}
      <g class="vapor" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round">
        <path d="M46 74q-6-7 0-14t0-14" /><path d="M60 74q-6-7 0-14t0-14" /><path d="M74 74q-6-7 0-14t0-14" />
      </g>
    {:else if estado === 'quemado'}
      <g fill="none" stroke="#a59a94" stroke-width="5" stroke-linecap="round"><path d="M48 48l24 24M72 48l-24 24" /></g>
    {/if}
  {/if}
  {#if anillo && !vacia}
    <g fill="none" stroke-width="7" transform="rotate(-90 60 60)">
      <circle cx="60" cy="60" r="54" stroke="var(--borde)" />
      <circle cx="60" cy="60" r="54" stroke="#35a08f" opacity="0.45"
              stroke-dasharray="{L * (1 - punto)} {L}" stroke-dashoffset={-L * punto} />
      <circle cx="60" cy="60" r="54" stroke={estado === 'punto' ? '#2f7d76' : '#d08a4a'}
              stroke-dasharray="{L * Math.min(1, avance)} {L}" />
    </g>
  {/if}
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; }
  .vapor { animation: vapor 1.4s ease-in-out infinite alternate; }
  @keyframes vapor { from { transform: translateY(3px); opacity: 0.75; } to { transform: translateY(-3px); opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .vapor { animation: none; } }
</style>
