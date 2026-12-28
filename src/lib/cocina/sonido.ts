// Chisporroteo suave y continuo. No avisa de nada: es solo ambiente.
export function crearChisporroteo() {
  const ctx = new AudioContext()
  const n = ctx.sampleRate * 4
  const buffer = ctx.createBuffer(1, n, ctx.sampleRate)
  const d = buffer.getChannelData(0)
  let chispa = 0
  for (let i = 0; i < n; i++) {
    if (Math.random() < 0.0006) chispa = 0.3 + Math.random() * 0.7
    chispa *= 0.985
    d[i] = (Math.random() * 2 - 1) * (0.06 + chispa * 0.5)
  }
  const fuente = ctx.createBufferSource()
  fuente.buffer = buffer
  fuente.loop = true
  const filtro = ctx.createBiquadFilter()
  filtro.type = 'highpass'
  filtro.frequency.value = 1800
  const volumen = ctx.createGain()
  volumen.gain.value = 0.12
  fuente.connect(filtro).connect(volumen).connect(ctx.destination)
  fuente.start()
  return {
    pausar: () => void ctx.suspend(),
    seguir: () => void ctx.resume(),
    cerrar: () => void ctx.close(),
  }
}
