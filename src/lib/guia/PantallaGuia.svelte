<script lang="ts">
  // Cómo entrenar: pauta breve para elegir cuántos ejercicios hacer y cómo ajustarlos. No guarda nada.
  import Volver from '../pantallas/Volver.svelte'
  import { EJERCICIOS } from '../ejercicios'
  import { TIEMPOS, SENSACIONES, AJUSTES } from './consejos'
</script>

<main>
  <Volver />
  <p class="marca">Latento · Entrenamiento</p>
  <h1>Cómo entrenar</h1>
  <p class="intro">Una pauta sencilla para empezar. Tómala como una sugerencia: tú decides.</p>

  <section class="plan">
    <h2>1. Planea con tu plantilla</h2>
    <p>
      Antes de empezar, copia <b>Mis ejercicios de hoy</b> en tus notas o en tu cuaderno. Te ayuda a
      elegir qué hacer, y después a recordar cómo te fue.
    </p>
    <a class="principal" href="#/libreta/ejercicios">Abrir la plantilla</a>
  </section>

  <section>
    <h2>2. Elige según tu tiempo</h2>
    <dl>
      {#each TIEMPOS as t (t.tiempo)}<div><dt>{t.tiempo}</dt><dd>{t.plan}</dd></div>{/each}
    </dl>
    <p>
      Si puedes, empieza con <a href="#/respiracion">Laterespiración</a>. Para variar, elige ejercicios
      con iconos distintos: trabajan capacidades diferentes.
    </p>
  </section>

  <section>
    <h2>3. Empieza sin tocar los ajustes</h2>
    <p>La primera vez, deja los valores que ya vienen puestos. Al terminar, pregúntate cómo te sentiste:</p>
    <dl>
      {#each SENSACIONES as s (s.sensacion)}<div><dt>{s.sensacion}</dt><dd>{s.consejo}</dd></div>{/each}
    </dl>
    <p><b>Cambia una sola cosa cada vez.</b> Así sabrás qué fue lo que te lo puso más fácil o más difícil.</p>
  </section>

  <section>
    <h2>4. Qué cambiar en cada ejercicio</h2>
    {#each EJERCICIOS.filter((e) => AJUSTES[e.id]) as e (e.id)}
      <details>
        <summary>{e.nombre}</summary>
        <p><b>Más suave:</b> {AJUSTES[e.id].suave}</p>
        <p><b>Más reto:</b> {AJUSTES[e.id].reto}</p>
        <a href="#/ejercicio/{e.id}">Ir al ejercicio →</a>
      </details>
    {/each}
  </section>

  <section>
    <h2>5. Anota cómo te fue</h2>
    <p>
      Al terminar cada ejercicio, y antes de salir de su resultado, apúntalo en tu plantilla: por
      ahora la app no lo guarda.
    </p>
    <p>Habrá días mejores y peores, según el sueño, el ánimo o el cansancio. Es normal.</p>
  </section>

  <p class="pronto"><b>Más adelante</b> podrás crear tu cuenta y guardar tus progresos en Latento.</p>

  <a class="principal" href="#/">Ir a los ejercicios</a>
</main>

<style>
  main { max-width: 620px; margin: 0 auto; padding: clamp(1.2rem, 4vw, 3rem) 1.2rem 4rem; }
  .marca { margin: 1.5rem 0 0; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acento); }
  h1 { margin: 0.3rem 0; font-size: clamp(1.8rem, 5vw, 2.4rem); }
  .intro { margin: 0.6rem 0 0; line-height: 1.6; color: var(--texto-suave); }
  section { margin-top: 2rem; }
  h2 { margin: 0 0 0.6rem; font-size: 1.25rem; }
  p { line-height: 1.6; }
  section > p { margin: 0.6rem 0; }
  a { color: var(--acento); }

  dl { margin: 0.8rem 0; background: var(--superficie); border: 1px solid var(--borde); border-radius: var(--radio); }
  dl div { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 1rem; padding: 0.7rem 1rem; line-height: 1.4; }
  dl div + div { border-top: 1px solid var(--borde); }
  dt { font-weight: 600; }
  dd { margin: 0; }

  details { border-bottom: 1px solid var(--borde); padding: 0.7rem 0; }
  summary { cursor: pointer; font-weight: 600; }
  details p { margin: 0.5rem 0; }

  .plan { padding: 1.2rem; background: var(--superficie); border: 1px solid var(--borde); border-left: 5px solid var(--naranja); border-radius: 6px var(--radio) var(--radio) 6px; }
  .plan p { margin: 0 0 1rem; }
  .pronto { margin: 2rem 0; padding: 1rem 1.2rem; background: var(--acento-claro); border-radius: var(--radio); }
  .principal {
    display: inline-block; background: var(--acento); color: white; border-radius: 999px; padding: 0.75rem 2.2rem;
    font-size: 1.05rem; text-decoration: none;
  }
</style>
