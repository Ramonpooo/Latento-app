import type { Texto } from './tipos'

// Dificultad 2 · Longitud 3. Historia inventada.
export const texto: Texto = {
  id: 'd2-l3',
  dificultad: 2,
  longitud: 3,
  titulo: 'La biblioteca que navegaba por el río',
  cuerpo: `El río Paraguá recorre casi seiscientos kilómetros entre selvas, pantanos y pequeños pueblos de pescadores. Hasta mediados del siglo pasado, muchos de esos pueblos no tenían escuela, y casi ninguno tenía libros. Las cartas llegaban una vez al mes, y los periódicos, cuando llegaban, ya tenían semanas de antigüedad.

En 1958, una maestra jubilada llamada Herminia Coutiño compró una barcaza vieja que se usaba para transportar madera. Tenía sesenta y un años, una pensión pequeña y una idea que a todos les pareció disparatada: convertir la barcaza en una biblioteca flotante y llevar libros río arriba, de pueblo en pueblo.

Durante ocho meses, Herminia y su sobrino Raúl, que era carpintero, reconstruyeron el barco. Le pusieron un techo de chapa pintado de rojo, estanterías atornilladas a las paredes para que los libros no se cayeran con el movimiento, y dos ventanas grandes por las que entraba la luz. Lo bautizaron La Lechuza, porque Herminia decía que las lechuzas ven en la oscuridad.

El primer viaje empezó el 2 de marzo de 1959. La Lechuza llevaba cuatrocientos doce libros, la mayoría donados por antiguos alumnos de Herminia. Había novelas, libros de cuentos, manuales de agricultura, atlas y hasta un diccionario de veinte tomos que ocupaba una estantería entera.

El sistema era sencillo. La barcaza se detenía tres días en cada pueblo. Los vecinos podían subir a leer o llevarse hasta dos libros a casa. Cuando La Lechuza volvía, unos dos meses después, devolvían los libros y elegían otros. Herminia apuntaba cada préstamo en un cuaderno de tapas verdes. Al final del primer año había registrado mil trescientos préstamos y solo se habían perdido nueve libros, siete de ellos por culpa de una inundación.

Por las tardes, Herminia leía en voz alta en la cubierta. Los niños se sentaban en el muelle y los adultos escuchaban desde sus canoas. En muchos pueblos, esas lecturas se convirtieron en el acontecimiento más esperado del mes. Algunos adultos que nunca habían ido a la escuela aprendieron a leer con ella, usando los mismos cuentos que leían sus hijos.

Herminia también descubrió qué libros se pedían más en cada lugar. En los pueblos de pescadores triunfaban los libros de viajes y las novelas de aventuras en el mar; en los pueblos agrícolas, los manuales sobre cultivos y los almanaques con las fases de la luna. Los niños de todas partes pedían lo mismo: cuentos de animales que hablan.

Los problemas no faltaron. En 1963, durante la temporada seca, el río bajó tanto que La Lechuza quedó varada en un banco de arena durante cuarenta días. Herminia no se desanimó: bajó los libros a la orilla, montó una biblioteca bajo los árboles y siguió prestando libros como si nada. Los vecinos del pueblo más cercano le llevaban comida todos los días.

En 1967, el gobierno de la región decidió apoyar el proyecto. Donó un motor nuevo, mil quinientos libros y el sueldo de un ayudante. El ayudante fue un joven de diecisiete años, Benito Arce, que había aprendido a leer en la cubierta de La Lechuza cuando era niño.

Herminia navegó por el río durante veintidós años. Se retiró en 1981, con ochenta y cuatro años, y Benito se convirtió en el nuevo bibliotecario. Para entonces La Lechuza llevaba más de cinco mil libros y visitaba treinta y ocho pueblos.

La barcaza original dejó de navegar en 1999, cuando se construyó una nueva, más grande y con placas solares en el techo. La vieja Lechuza está ahora amarrada en el puerto de la capital y funciona como museo. Dentro se conservan las estanterías atornilladas, el diccionario de veinte tomos y los cuadernos de tapas verdes donde Herminia apuntó, uno por uno, todos los préstamos.`,
  preguntas: [
    {
      enunciado: '¿Para qué se usaba la barcaza antes de que Herminia la comprara?',
      opciones: [
        'Para pescar',
        'Para transportar madera',
        'Para llevar pasajeros',
        'Para repartir el correo',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué edad tenía Herminia cuando compró la barcaza?',
      opciones: ['Cincuenta y ocho', 'Sesenta y uno', 'Sesenta y siete', 'Ochenta y cuatro'],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué llamó Herminia al barco La Lechuza?',
      opciones: [
        'Porque había lechuzas en el río',
        'Porque las lechuzas ven en la oscuridad',
        'Por un cuento que le gustaba',
        'Porque era el apodo de su sobrino',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos libros llevaba La Lechuza en el primer viaje?',
      opciones: ['Ciento veinte', 'Cuatrocientos doce', 'Mil trescientos', 'Mil quinientos'],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos días se quedaba la barcaza en cada pueblo?',
      opciones: ['Uno', 'Dos', 'Tres', 'Siete'],
      correcta: 2,
    },
    {
      enunciado: '¿Cuántos libros se perdieron el primer año, y por qué la mayoría?',
      opciones: [
        'Tres, por robos',
        'Nueve, siete de ellos por una inundación',
        'Doce, por la humedad',
        'Ninguno',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué hizo Herminia cuando el barco quedó varado en 1963?',
      opciones: [
        'Volvió a la capital',
        'Esperó sin abrir la biblioteca',
        'Montó una biblioteca bajo los árboles',
        'Vendió algunos libros para pagar la reparación',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Quién era Benito Arce?',
      opciones: [
        'El sobrino carpintero de Herminia',
        'Un funcionario del gobierno',
        'Un joven que había aprendido a leer en La Lechuza',
        'El dueño original de la barcaza',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Cuántos pueblos visitaba La Lechuza cuando Herminia se retiró?',
      opciones: ['Diecisiete', 'Veintidós', 'Treinta y ocho', 'Cincuenta'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué tiene la nueva barcaza que no tenía la vieja?',
      opciones: ['Un motor', 'Placas solares en el techo', 'Ventanas grandes', 'Un techo rojo'],
      correcta: 1,
    },
  ],
}
