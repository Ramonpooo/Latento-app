// Lectura de la receta en voz alta, frase por frase, con la voz del navegador.

export function vozEspanola(): SpeechSynthesisVoice | undefined {
  if (!('speechSynthesis' in window)) return undefined
  const voces = speechSynthesis.getVoices().filter((v) => /^es\b/i.test(v.lang.replace('_', '-')))
  const nota = (v: SpeechSynthesisVoice) => (v.localService ? 2 : 0) + (/mx|419|us/i.test(v.lang) ? 1 : 0)
  return voces.sort((a, b) => nota(b) - nota(a))[0]
}

// A velocidad 1, una voz sintética en español lee unas 170 palabras por minuto.
const ritmo = (ppm: number) => Math.max(0.5, Math.min(2, ppm / 170))

/**
 * Dice una frase. Llama a `alAcabar(true)` al terminar, o `alAcabar(false)` si la voz falla
 * o no responde. Devuelve una función para interrumpirla (entonces no avisa).
 */
export function decir(frase: string, ppm: number, alAcabar: (bien: boolean) => void): () => void {
  let viva = true
  const acabar = (bien: boolean) => {
    if (!viva) return
    viva = false
    clearTimeout(limite)
    if (!bien) speechSynthesis.cancel()
    alAcabar(bien)
  }
  const u = new SpeechSynthesisUtterance(frase)
  const voz = vozEspanola()
  if (voz) u.voice = voz
  u.lang = voz?.lang ?? 'es-MX'
  u.rate = ritmo(ppm)
  u.onend = () => acabar(true)
  u.onerror = () => acabar(false)
  const esperado = (frase.split(' ').length * 60) / (170 * u.rate)
  const limite = setTimeout(() => acabar(false), (esperado * 3 + 5) * 1000)
  speechSynthesis.speak(u)
  return () => {
    viva = false
    clearTimeout(limite)
    // Se conserva `u` en este cierre: algunos navegadores la descartan antes de terminar.
    void u
    speechSynthesis.cancel()
  }
}
