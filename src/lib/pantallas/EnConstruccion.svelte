<script lang="ts">
  // Pantalla provisional para los ejercicios que aún no están programados.
  import type { Ejercicio } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Volver from './Volver.svelte'

  let { ejercicio }: { ejercicio: Ejercicio } = $props()
</script>

<main>
  <Volver />
  <h1>{ejercicio.nombre}</h1>
  <Etiquetas capacidades={ejercicio.capacidades} nombres />
  <p>Este ejercicio todavía está en construcción.</p>
</main>

<style>
  main { max-width: 640px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  h1 { margin: 1.5rem 0 0.5rem; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  p { color: var(--texto-suave); }
</style>
