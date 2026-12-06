import type { Texto } from './tipos'

// Dificultad 1 · Longitud 1. Historia inventada.
export const texto: Texto = {
  id: 'd1-l1',
  dificultad: 1,
  longitud: 1,
  titulo: 'La panadería de don Tomás',
  cuerpo: `En el pueblo de San Ciriaco hay una panadería pequeña con la puerta pintada de amarillo. La abrió don Tomás Aguilar en 1952, cuando tenía veinte años.

Don Tomás se levantaba todos los días a las tres de la mañana. Encendía el horno de leña y amasaba la harina con sus manos. A las seis, el pueblo entero olía a pan caliente.

Cada día horneaba trescientos panes. Su especialidad era una rosca con anís y azúcar que solo preparaba los domingos. La gente hacía fila desde muy temprano para comprarla.

Don Tomás tenía un perro blanco llamado Botón. Botón dormía junto al horno y saludaba a todos los clientes moviendo la cola.

En 1987, una nevada cerró el camino del pueblo durante nueve días. Nadie podía salir ni entrar. Don Tomás siguió horneando cada mañana y regaló el pan a todas las familias.

Hoy la panadería la lleva su nieta, Clara. Ella usa la misma receta de la rosca y el mismo horno de leña. Sobre la puerta amarilla todavía cuelga un cartel de madera que dice: «Pan para todos».`,
  preguntas: [
    {
      enunciado: '¿De qué color es la puerta de la panadería?',
      opciones: ['Azul', 'Verde', 'Amarilla', 'Roja'],
      correcta: 2,
    },
    {
      enunciado: '¿En qué año abrió la panadería?',
      opciones: ['1925', '1952', '1957', '1987'],
      correcta: 1,
    },
    {
      enunciado: '¿A qué hora se levantaba don Tomás?',
      opciones: ['A las dos', 'A las tres', 'A las cuatro', 'A las seis'],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos panes horneaba cada día?',
      opciones: ['Cien', 'Doscientos', 'Trescientos', 'Quinientos'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué llevaba la rosca especial?',
      opciones: ['Anís y azúcar', 'Canela y miel', 'Nueces y pasas', 'Chocolate'],
      correcta: 0,
    },
    {
      enunciado: '¿Qué día se preparaba la rosca?',
      opciones: ['Los lunes', 'Los viernes', 'Los sábados', 'Los domingos'],
      correcta: 3,
    },
    {
      enunciado: '¿Cómo se llamaba el perro?',
      opciones: ['Copo', 'Botón', 'Nieve', 'Lucero'],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos días estuvo cerrado el camino por la nevada?',
      opciones: ['Tres', 'Cinco', 'Nueve', 'Doce'],
      correcta: 2,
    },
    {
      enunciado: '¿Quién lleva hoy la panadería?',
      opciones: ['Su hija, Clara', 'Su nieta, Clara', 'Su nieto, Tomás', 'Un vecino del pueblo'],
      correcta: 1,
    },
    {
      enunciado: '¿Qué dice el cartel sobre la puerta?',
      opciones: ['«Pan de San Ciriaco»', '«Pan para todos»', '«Desde 1952»', '«Horno de leña»'],
      correcta: 1,
    },
  ],
}
