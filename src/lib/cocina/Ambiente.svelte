<script lang="ts">
  // Llegada a la cocina: unas frases de ambiente y lo que hay que hacer. Se puede saltar.
  import { onDestroy } from 'svelte'

  let { sazon, receta, alEmpezar, alSalir }: {
    sazon: boolean
    receta: 'leida' | 'escuchada' | 'ambas' | null
    alEmpezar: () => void
    alSalir: () => void
  } = $props()

  const frases = [
    'Llegas a la cocina.',
    'Respira hondo e imagina los olores: ajo dorado, hierbas frescas, algo dulce en el horno.',
    'Varias sartenes chisporrotean a la vez. Hoy cocinas tú.',
  ]
  let tareas = $derived([
    'Retira cada plato cuando esté dorado y suelte vapor: ni crudo ni quemado.',
    ...(sazon ? ['Sazona: toca un frasco y luego la sartén que lo necesita. Suelta el frasco para poder retirar platos.'] : []),
    ...(receta
      ? [`${receta === 'escuchada' ? 'Escucha' : 'Sigue'} la receta de hoy. No tiene que ver con tus platos, pero al final habrá preguntas sobre ella.`]
      : []),
  ])

  const PASO = 2.4   // segundos entre una frase y la siguiente
  let completo = $state(false)
  // svelte-ignore state_referenced_locally
  const reloj = setTimeout(() => (completo = true), (frases.length + tareas.length * 0.4) * PASO * 1000)
  onDestroy(() => clearTimeout(reloj))
</script>

<main>
  {#each frases as f, i}
    <p class="frase" style:animation-delay="{i * PASO}s">{f}</p>
  {/each}
  <ul>
    {#each tareas as x, i}
      <li style:animation-delay="{(frases.length + i * 0.4) * PASO}s">{x}</li>
    {/each}
  </ul>
  <button class="principal" onclick={alEmpezar}>{completo ? 'Empezar a cocinar' : 'Saltar y empezar'}</button>
  <button class="salir" onclick={alSalir}>Volver a los ajustes</button>
</main>

<style>
  main {
    max-width: 560px; min-height: 100dvh; margin: 0 auto; padding: 1.5rem 1.2rem;
    display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 0.9rem; text-align: center;
  }
  .frase { margin: 0; font-family: var(--titulos); font-size: clamp(1.25rem, 4vw, 1.6rem); line-height: 1.4; }
  ul { margin: 0.8rem 0 1rem; padding: 0 0 0 1.2rem; text-align: left; color: var(--texto-suave); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.45; }
  .frase, li { opacity: 0; animation: aparecer 1.2s ease-out forwards; }
  @keyframes aparecer { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) { .frase, li { animation: none; opacity: 1; } }
  .principal {
    background: var(--acento); color: white; border: 0; border-radius: 999px;
    padding: 0.75rem 2.2rem; font-size: 1.05rem; cursor: pointer;
  }
  .salir { background: none; border: 0; color: var(--texto-suave); cursor: pointer; padding: 0.5rem 1rem; }
</style>
