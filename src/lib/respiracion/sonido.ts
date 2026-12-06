// Sonido de Laterespiración (provisional: más adelante se podrá sustituir por sonidos creados por Laila).
//  - Tono muy suave cuya altura y volumen siguen el llenado (sube al inhalar, baja al exhalar):
//    guía la respiración con los ojos cerrados.
//  - Campanita: avisa de que terminaron las respiraciones con los ojos cerrados.

export class SonidoRespiracion {
  private ctx: AudioContext | null = null
  private osc: OscillatorNode | null = null
  private osc2: OscillatorNode | null = null
  private gain: GainNode | null = null

  /** Llamar desde un clic: el navegador solo deja empezar el audio tras un gesto del usuario. */
  preparar() {
    if (this.ctx) return
    this.ctx = new AudioContext()
    this.gain = this.ctx.createGain()
    this.gain.gain.value = 0
    const filtro = this.ctx.createBiquadFilter()
    filtro.type = 'lowpass'
    filtro.frequency.value = 900

    this.osc = this.ctx.createOscillator()
    this.osc.type = 'sine'
    this.osc2 = this.ctx.createOscillator()
    this.osc2.type = 'triangle'
    const g2 = this.ctx.createGain()
    g2.gain.value = 0.25

    this.osc.connect(filtro)
    this.osc2.connect(g2).connect(filtro)
    filtro.connect(this.gain).connect(this.ctx.destination)
    this.osc.start()
    this.osc2.start()
  }

  /** Tono que sigue la respiración. v: llenado 0..1 */
  tono(v: number) {
    if (!this.ctx || !this.osc || !this.osc2 || !this.gain) return
    const t = this.ctx.currentTime
    const f = 174 + 88 * v // de Fa3 a ~La3
    this.osc.frequency.setTargetAtTime(f, t, 0.08)
    this.osc2.frequency.setTargetAtTime(f * 1.5, t, 0.08) // quinta, muy baja
    this.gain.gain.setTargetAtTime(0.025 + 0.045 * v, t, 0.1)
  }

  silenciar() {
    if (!this.ctx || !this.gain) return
    this.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15)
  }

  /** Campanita suave: dos parciales que se apagan despacio. */
  campana() {
    if (!this.ctx) return
    const ctx = this.ctx
    const t = ctx.currentTime
    for (const [f, vol] of [[784, 0.12], [1976, 0.04], [2637, 0.02]] as const) {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = 'sine'
      o.frequency.value = f
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(vol, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 4)
      o.connect(g).connect(ctx.destination)
      o.start(t)
      o.stop(t + 4.1)
    }
  }

  cerrar() {
    if (!this.ctx) return
    const ctx = this.ctx
    this.silenciar()
    setTimeout(() => ctx.close(), 5000) // deja sonar la campana si acaba de empezar
    this.ctx = this.osc = this.osc2 = this.gain = null
  }
}
