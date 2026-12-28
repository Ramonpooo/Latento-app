// Espera medida en fotogramas, para que los tiempos muy cortos en pantalla sean fieles.
export function crearReloj() {
  let raf = 0
  const parar = () => cancelAnimationFrame(raf)
  function esperar(segundos: number, despues: () => void) {
    parar()
    // Instante del fotograma en curso: el mismo en que se pinta el cambio.
    const t0 = Number(document.timeline.currentTime)
    raf = requestAnimationFrame(function paso(ahora) {
      if (ahora - t0 >= segundos * 1000 - 4) despues()
      else raf = requestAnimationFrame(paso)
    })
  }
  return { esperar, parar }
}
