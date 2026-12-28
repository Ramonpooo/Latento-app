<script lang="ts">
  // Cuestionario de comprensión: una pregunta por pantalla, sin corrección hasta el final.
  // El orden de las opciones se mezcla en cada intento, para que la posición no dé pistas.
  // Las respuestas se devuelven como índice en el orden ORIGINAL de `opciones`.
  import type { Pregunta } from './textos'

  let { preguntas, alTerminar, marca = 'Lectura' }: {
    preguntas: Pregunta[]
    alTerminar: (respuestas: number[]) => void
    marca?: string
  } = $props()

  let i = $state(0)
  let respuestas: number[] = []

  const mezclar = (n: number) => {
    const a = [...Array(n).keys()]
    for (let j = n - 1; j > 0; j--) {
      const r = Math.floor(Math.random() * (j + 1))
      ;[a[j], a[r]] = [a[r], a[j]]
    }
    return a
  }
  const ordenes = $derived(preguntas.map((q) => mezclar(q.opciones.length)))

  function elegir(opcion: number) {
    respuestas[i] = opcion
    if (i + 1 < preguntas.length) i++
    else alTerminar(respuestas)
  }

  let p = $derived(preguntas[i])
</script>

<p class="marca">{marca} · Preguntas</p>
<p class="progreso">Pregunta {i + 1} de {preguntas.length}</p>
<div class="barra"><div style:width="{(100 * i) / preguntas.length}%"></div></div>

{#key i}
  <h2>{p.enunciado}</h2>
  <div class="opciones">
    {#each ordenes[i] as k}
      <button onclick={() => elegir(k)}>{p.opciones[k]}</button>
    {/each}
  </div>
{/key}

<style>
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  .progreso { margin: 0.4rem 0; color: var(--texto-suave); font-size: 0.9rem; }
  .barra { height: 4px; background: var(--borde); border-radius: 2px; overflow: hidden; }
  .barra div { height: 100%; background: var(--acento); transition: width 0.3s; }
  h2 { margin: 1.8rem 0 1.2rem; font-size: clamp(1.3rem, 4vw, 1.7rem); line-height: 1.3; }
  .opciones { display: flex; flex-direction: column; gap: 0.6rem; }
  .opciones button {
    text-align: left; padding: 0.9rem 1.1rem; cursor: pointer; font-size: 1rem;
    background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio);
    transition: border-color 0.2s, background 0.2s;
  }
  .opciones button:hover { border-color: var(--acento); background: var(--acento-claro); }
</style>
