<script lang="ts">
  // Menú de ejercicios: Laterespiración y la libreta destacadas arriba, la leyenda de las capacidades
  // y una cuadrícula de cuadros debajo, cada uno con los iconos de lo que trabaja.
  import { onDestroy } from 'svelte'
  import { RESPIRACION, LIBRETA, EJERCICIOS, CAPACIDADES, type Ejercicio } from '../ejercicios'
  import Etiquetas from '../Etiquetas.svelte'
  import Ondas from '../respiracion/Ondas.svelte'
  import { llenadoLibre } from '../respiracion/guion'

  // Las ondas del rectángulo de Laterespiración respiran despacio (una respiración cada 10 s).
  let reloj = $state(0)
  let raf = requestAnimationFrame(function bucle(ahora) {
    reloj = ahora / 1000
    raf = requestAnimationFrame(bucle)
  })
  onDestroy(() => cancelAnimationFrame(raf))

  const enlace = (e: Ejercicio) => (e.id === RESPIRACION.id ? '#/respiracion' : `#/ejercicio/${e.id}`)
</script>

<main>
  <a class="sitio" href="https://ramonpooo.github.io/Latento/">← Ir a la página de Latento</a>

  <header>
    <p class="marca">Latento · Entrenamiento</p>
    <h1>Ejercicios</h1>
  </header>

  <a class="destacado" href={enlace(RESPIRACION)}>
    <div class="imagen ondas">
      <div class="ondas-figura"><Ondas v={llenadoLibre(reloj, 10)} t={reloj} /></div>
    </div>
    <div class="texto">
      <p class="sugerencia">Te sugerimos empezar aquí</p>
      <h2>{RESPIRACION.nombre}</h2>
      <div class="etiquetas-destacado"><Etiquetas capacidades={RESPIRACION.capacidades} nombres /></div>
      <span class="ir">Comenzar →</span>
    </div>
  </a>

  <a class="destacado libreta" href="#/libreta">
    <div class="imagen"><img src={LIBRETA.imagen} alt="" /></div>
    <div class="texto">
      <p class="sugerencia">Y si crees que puede ayudarte</p>
      <h2>{LIBRETA.nombre}</h2>
      <p class="resumen">Ideas de plantillas para tu día, tu semana, tu mes o tus ejercicios de hoy. Puedes integrarlas en la agenda o el cuaderno que ya usas.</p>
      <span class="ir">Ver plantillas →</span>
    </div>
  </a>

  <a class="guia" href="#/guia">
    <span><b>¿Por dónde empiezo?</b> Cuántos ejercicios hacer y cómo ajustarlos a ti.</span>
    <span class="flecha">Cómo entrenar →</span>
  </a>

  <section class="leyenda" aria-labelledby="titulo-leyenda">
    <h2 id="titulo-leyenda">Qué trabaja cada ejercicio</h2>
    <p>Estos iconos indican las capacidades que entrenas en cada uno.</p>
    <ul>
      {#each CAPACIDADES as l (l.id)}
        <li>
          <img src={l.icono} alt="" />
          <div><b>{l.nombre}</b><span>{l.leyenda}</span></div>
        </li>
      {/each}
    </ul>
  </section>

  <ul class="cuadricula">
    {#each EJERCICIOS as e (e.id)}
      <li>
        <a class="cuadro" href={enlace(e)}>
          <div class="imagen">
            {#if e.imagen}<img src={e.imagen} alt="" />{/if}
          </div>
          <span class="nombre">
            {e.nombre}
          </span>
          <div class="etiquetas"><Etiquetas capacidades={e.capacidades} /></div>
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

  .sitio {
    display: inline-block; margin-bottom: 1.5rem; padding: 0.55rem 1.2rem; font-size: 0.95rem;
    color: var(--acento); background: var(--superficie); border: 1px solid var(--acento); border-radius: 999px;
  }
  .sitio:hover { background: var(--acento-claro); }
  .sitio:focus-visible { outline: 2px solid var(--acento); outline-offset: 3px; }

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
    margin-bottom: 1.2rem; transition: transform 0.2s, box-shadow 0.2s;
  }
  .destacado .imagen { aspect-ratio: 4 / 3; }
  .resumen { margin: 0 0 1rem; line-height: 1.5; color: var(--texto-suave); }
  .imagen.ondas { background: color-mix(in srgb, var(--azul) 12%, var(--superficie)); }
  .ondas-figura { height: 96%; aspect-ratio: 1; }
  .sugerencia { margin: 0; font-size: 0.9rem; color: var(--acento); }
  .destacado h2 { margin: 0.2rem 0 0.8rem; font-size: clamp(1.6rem, 4vw, 2.2rem); }
  .etiquetas-destacado { display: flex; margin-bottom: 1rem; }
  .ir {
    display: inline-block; background: var(--acento); color: white; border-radius: 999px;
    padding: 0.55rem 1.6rem;
  }

  .guia {
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.4rem 1.5rem; margin-bottom: 2rem;
    padding: 1rem 1.2rem; line-height: 1.45; background: var(--acento-claro); border-radius: var(--radio);
  }
  .guia:hover .flecha { text-decoration: underline; }
  .guia:focus-visible { outline: 2px solid var(--acento); outline-offset: 3px; }
  .flecha { color: var(--acento); font-weight: 600; }

  .leyenda { margin-bottom: 2rem; }
  .leyenda h2 { margin: 0; font-size: 1.3rem; }
  .leyenda p { margin: 0.3rem 0 1rem; font-size: 0.95rem; color: var(--texto-suave); }
  .leyenda ul {
    list-style: none; margin: 0; padding: 0;
    display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 0.9rem 1.5rem;
  }
  .leyenda li { display: flex; gap: 0.8rem; align-items: center; }
  .leyenda img { flex: none; width: 48px; height: 48px; border-radius: 10px; }
  .leyenda b, .leyenda span { display: block; line-height: 1.35; }
  .leyenda b { font-size: 0.95rem; font-weight: 600; }
  .leyenda span { font-size: 0.88rem; color: var(--texto-suave); }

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

  .etiquetas { margin-top: auto; padding: 0 0.2rem 0.2rem; }

  .destacado:hover, .cuadro:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgb(0 0 0 / 0.07); }
  .destacado:focus-visible, .cuadro:focus-visible { outline: 2px solid var(--acento); outline-offset: 3px; }

  @media (max-width: 600px) {
    .destacado { grid-template-columns: 1fr; text-align: center; }
    .etiquetas-destacado { justify-content: center; }
    .cuadricula { grid-template-columns: repeat(2, 1fr); }
  }
</style>
