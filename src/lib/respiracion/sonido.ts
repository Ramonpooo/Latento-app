// Sonido opcional de la respiración: un tono muy suave cuya altura y volumen
// siguen el llenado (sube al inhalar, baja al exhalar). Pensado para poder cerrar los ojos.
// Provisional: más adelante se podrá sustituir por sonidos creados por Laila.

export class TonoRespiracion {
  private ctx: AudioContext | null = null
  private osc: OscillatorNode | null = null
  private osc2: OscillatorNode | null = null
  private gain: GainNode | null = null

  iniciar() {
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

  /** v: llenado 0..1 */
  actualizar(v: number) {
    if (!this.ctx || !this.osc || !this.osc2 || !this.gain) return
    const t = this.ctx.currentTime
    const f = 174 + 88 * v // de Fa3 a ~La3
    this.osc.frequency.setTargetAtTime(f, t, 0.08)
    this.osc2.frequency.setTargetAtTime(f * 1.5, t, 0.08) // quinta, muy baja
    this.gain.gain.setTargetAtTime(0.025 + 0.045 * v, t, 0.1)
  }

  detener() {
    if (!this.ctx || !this.gain) return
    const ctx = this.ctx
    this.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
    setTimeout(() => ctx.close(), 800)
    this.ctx = this.osc = this.osc2 = this.gain = null
  }
}
