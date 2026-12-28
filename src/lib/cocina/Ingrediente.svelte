<script lang="ts">
  // Icono de un ingrediente. Cada uno tiene color y dibujo propios.
  import type { IdIngrediente } from './motor'
  let { id }: { id: IdIngrediente } = $props()
</script>

<svg viewBox="0 0 40 40" aria-hidden="true">
  {#if id === 'sal'}
    <circle cx="20" cy="20" r="19" fill="#fff" stroke="#8a8a96" stroke-width="2" />
    <g fill="#8a8a96"><rect x="11" y="12" width="7" height="7" transform="rotate(15 14 15)" /><rect x="22" y="11" width="6" height="6" transform="rotate(40 25 14)" /><rect x="17" y="22" width="8" height="8" transform="rotate(-12 21 26)" /></g>
  {:else if id === 'pimienta'}
    <circle cx="20" cy="20" r="19" fill="#d9d5d0" stroke="#fff" stroke-width="2" />
    <g fill="#26221f"><circle cx="14" cy="15" r="4.5" /><circle cx="26" cy="14" r="3.5" /><circle cx="24" cy="25" r="5" /><circle cx="13" cy="26" r="3" /></g>
  {:else if id === 'hierbas'}
    <circle cx="20" cy="20" r="19" fill="#3f8f4f" stroke="#fff" stroke-width="2" />
    <g fill="none" stroke="#eaf7e6" stroke-width="3" stroke-linecap="round"><path d="M20 32V9M20 26l-7-6M20 26l7-6M20 18l-6-5M20 18l6-5" /></g>
  {:else if id === 'curry'}
    <circle cx="20" cy="20" r="19" fill="#e0a100" stroke="#fff" stroke-width="2" />
    <path d="M8 27q12-24 24 0z" fill="#7a4a00" />
  {:else if id === 'ajo'}
    <circle cx="20" cy="20" r="19" fill="#b9a3d6" stroke="#fff" stroke-width="2" />
    <path d="M20 7q1 6 5 9 6 4 4 10-3 6-9 6t-9-6q-2-6 4-10 4-3 5-9z" fill="#fff" /><path d="M20 16v14M16 19q-3 5 0 10M24 19q3 5 0 10" fill="none" stroke="#8d74b3" stroke-width="1.5" />
  {:else if id === 'comino'}
    <circle cx="20" cy="20" r="19" fill="#8c4f2b" stroke="#fff" stroke-width="2" />
    <g fill="#f3d9b8"><ellipse cx="14" cy="16" rx="2.6" ry="7" transform="rotate(30 14 16)" /><ellipse cx="26" cy="17" rx="2.6" ry="7" transform="rotate(-25 26 17)" /><ellipse cx="20" cy="28" rx="2.6" ry="7" transform="rotate(80 20 28)" /></g>
  {:else}
    <circle cx="20" cy="20" r="19" fill="#f7e55a" stroke="#fff" stroke-width="2" />
    <g fill="none" stroke="#7d7400" stroke-width="2.2"><circle cx="20" cy="20" r="12" /><path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12" /></g>
  {/if}
</svg>

<style>svg { display: block; width: 100%; height: 100%; }</style>
