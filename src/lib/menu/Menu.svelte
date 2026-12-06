<script lang="ts">
  // Menú de ejercicios: Laterespiración destacada arriba y una cuadrícula de cuadros debajo.
  import { RESPIRACION, EJERCICIOS, type Ejercicio } from '../ejercicios'

  const enlace = (e: Ejercicio) => (e.id === RESPIRACION.id ? '#/respiracion' : `#/ejercicio/${e.id}`)
</script>

<main>
  <header>
    <p class="marca">Latento · Entrenamiento</p>
    <h1>Ejercicios</h1>
  </header>

  <a class="destacado" href={enlace(RESPIRACION)}>
    <div class="imagen">
      {#if RESPIRACION.imagen}<img src={RESPIRACION.imagen} alt="" />{/if}
    </div>
    <div class="texto">
      <p class="sugerencia">Te sugerimos empezar aquí</p>
      <h2>{RESPIRACION.nombre}</h2>
      <span class="ir">Comenzar →</span>
    </div>
  </a>

  <ul class="cuadricula">
    {#each EJERCICIOS as e (e.id)}
      <li>
        <a class="cuadro" href={enlace(e)}>
          <div class="imagen">
            {#if e.imagen}<img src={e.imagen} alt="" />{/if}
          </div>
          <span class="nombre">
            {#if e.numero}<small>{e.numero}</small>{/if}
            {e.nombre}
          </span>
        </a>
      </li>
    {/each}
  </ul>
</main>

<style>
  main { max-width: 980px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  header { margin-bottom: 1.5rem; }
  .marca { margin: 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.3rem 0 0; font-size: clamp(2rem, 5vw, 2.8rem); }

  a { color: inherit; text-decoration: none; }

  /* Espacio reservado para la imagen de cada ejercicio. */
  .imagen {
    background: var(--acento-claro); border-radius: calc(var(--radio) - 4px);
    overflow: hidden; display: grid; place-items: center;
  }
  .imagen img { width: 100%; height: 100%; object-fit: cover; }

  .destacado {
    display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: clamp(1rem, 3vw, 2rem);
    align-items: center; padding: clamp(0.8rem, 2vw, 1.2rem);
    background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio);
    margin-bottom: 2rem; transition: transform 0.2s, box-shadow 0.2s;
  }
  .destacado .imagen { aspect-ratio: 4 / 3; }
  .sugerencia { margin: 0; font-size: 0.9rem; color: var(--acento); }
  .destacado h2 { margin: 0.2rem 0 0.8rem; font-size: clamp(1.6rem, 4vw, 2.2rem); }
  .ir {
    display: inline-block; background: var(--acento); color: white; border-radius: 999px;
    padding: 0.55rem 1.6rem;
  }

  .cuadricula {
    list-style: none; margin: 0; padding: 0;
    display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: clamp(0.8rem, 2vw, 1.2rem);
  }
  .cuadro {
    display: flex; flex-direction: column; gap: 0.6rem; height: 100%; padding: 0.6rem;
    background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .cuadro .imagen { aspect-ratio: 1; }
  .nombre { font-size: 0.95rem; line-height: 1.3; padding: 0 0.2rem 0.2rem; }
  .nombre small { display: block; color: var(--texto-suave); font-size: 0.75rem; }

  .destacado:hover, .cuadro:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgb(0 0 0 / 0.07); }
  .destacado:focus-visible, .cuadro:focus-visible { outline: 2px solid var(--acento); outline-offset: 3px; }

  @media (max-width: 600px) {
    .destacado { grid-template-columns: 1fr; text-align: center; }
    .cuadricula { grid-template-columns: repeat(2, 1fr); }
  }
</style>
