<script lang="ts">
  // Navegación por hash (#/ = menú, #/respiracion, #/guia, #/libreta, #/ejercicio/<id>).
  // Funciona en GitHub Pages sin configurar el servidor.
  import Menu from './lib/menu/Menu.svelte'
  import PantallaRespiracion from './lib/respiracion/PantallaRespiracion.svelte'
  import PantallaLibreta from './lib/libreta/PantallaLibreta.svelte'
  import PantallaGuia from './lib/guia/PantallaGuia.svelte'
  import EnConstruccion from './lib/pantallas/EnConstruccion.svelte'
  import PantallaLectura from './lib/lectura/PantallaLectura.svelte'
  import PantallaSchulte from './lib/schulte/PantallaSchulte.svelte'
  import PantallaMemoria from './lib/memoria/PantallaMemoria.svelte'
  import PantallaPatrones from './lib/memoria/PantallaPatrones.svelte'
  import PantallaSart from './lib/sart/PantallaSart.svelte'
  import PantallaStroop from './lib/stroop/PantallaStroop.svelte'
  import PantallaNBack from './lib/nback/PantallaNBack.svelte'
  import PantallaCocina from './lib/cocina/PantallaCocina.svelte'
  import { buscar } from './lib/ejercicios'

  const leer = () => location.hash.replace(/^#\/?/, '')
  let ruta = $state(leer())

  $effect(() => {
    const alCambiar = () => {
      ruta = leer()
      window.scrollTo(0, 0)
    }
    addEventListener('hashchange', alCambiar)
    return () => removeEventListener('hashchange', alCambiar)
  })

  let ejercicio = $derived(ruta.startsWith('ejercicio/') ? buscar(ruta.slice(10)) : undefined)
</script>

{#if ruta === 'respiracion'}
  <PantallaRespiracion />
{:else if ruta === 'guia'}
  <PantallaGuia />
{:else if ruta === 'libreta'}
  <PantallaLibreta />
{:else if ruta === 'libreta/ejercicios'}
  <PantallaLibreta inicial="ejercicios" />
{:else if ruta === 'ejercicio/lectura'}
  <PantallaLectura modo="fijo" />
{:else if ruta === 'ejercicio/lectura-libre'}
  <PantallaLectura modo="libre" />
{:else if ruta === 'ejercicio/schulte'}
  <PantallaSchulte modo="clasica" />
{:else if ruta === 'ejercicio/schulte-alternante'}
  <PantallaSchulte modo="alternante" />
{:else if ruta === 'ejercicio/memoria-numeros'}
  <PantallaMemoria />
{:else if ruta === 'ejercicio/memoria-patrones'}
  <PantallaPatrones />
{:else if ruta === 'ejercicio/todos-menos-uno'}
  <PantallaSart />
{:else if ruta === 'ejercicio/color-palabra'}
  <PantallaStroop />
{:else if ruta === 'ejercicio/pasos-atras'}
  <PantallaNBack />
{:else if ruta === 'ejercicio/cocina'}
  <PantallaCocina />
{:else if ejercicio}
  <EnConstruccion {ejercicio} />
{:else}
  <Menu />
{/if}
