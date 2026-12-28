// Recetas para retener mientras se cocina. Inventadas; no tienen relación con los platos del fuego.
// Dos por cada cantidad de detalles (1 = pocos, 2 = bastantes, 3 = muchos), con 10 preguntas cada una.
import type { Pregunta } from '../lectura/textos'

export type Detalles = 1 | 2 | 3
export const DETALLES: { id: Detalles; nombre: string }[] = [
  { id: 1, nombre: 'Pocos' },
  { id: 2, nombre: 'Bastantes' },
  { id: 3, nombre: 'Muchos' },
]

export interface Receta {
  id: string
  detalles: Detalles
  titulo: string
  cuerpo: string
  preguntas: Pregunta[]
}

// La primera opción es la correcta; el cuestionario las mezcla en cada intento.
const p = (enunciado: string, ...opciones: [string, string, string, string]): Pregunta =>
  ({ enunciado, opciones, correcta: 0 })

export const RECETAS: Receta[] = [
  {
    id: 'pastel', detalles: 1, titulo: 'El pastel de chocolate de la señora Mari',
    cuerpo: `Este es el pastel de chocolate de la señora Mari. Lo prepara todos los domingos para sus nietos. Primero derrite una tableta de chocolate amargo con un poco de mantequilla. Después bate tres huevos con una taza de azúcar, hasta que hagan espuma. Añade dos tazas de harina y una pizca de sal. Su secreto es una cucharada de canela, que aprendió de su abuela. Vierte la mezcla en un molde redondo de color azul. El pastel se hornea cuarenta minutos. Mientras espera, la señora Mari riega sus geranios. Cuando el pastel se enfría, lo cubre con fresas. A su nieto Julián siempre le toca el trozo más grande.`,
    preguntas: [
      p('¿De quién es el pastel?', 'De la señora Mari', 'De la señora Luz', 'De la tía Carmen', 'De la abuela Inés'),
      p('¿Qué día lo prepara?', 'El domingo', 'El sábado', 'El viernes', 'El lunes'),
      p('¿Qué tipo de chocolate lleva?', 'Amargo', 'Blanco', 'Con leche', 'Con nueces'),
      p('¿Cuántos huevos lleva?', 'Tres', 'Dos', 'Cuatro', 'Seis'),
      p('¿Cuál es su ingrediente secreto?', 'Canela', 'Vainilla', 'Café', 'Jengibre'),
      p('¿De qué color es el molde?', 'Azul', 'Rojo', 'Verde', 'Blanco'),
      p('¿Cuánto tiempo se hornea?', 'Cuarenta minutos', 'Veinte minutos', 'Treinta minutos', 'Una hora'),
      p('¿Qué hace la señora Mari mientras espera?', 'Riega sus geranios', 'Lee el periódico', 'Teje una bufanda', 'Lava los platos'),
      p('¿Con qué cubre el pastel?', 'Con fresas', 'Con cerezas', 'Con crema', 'Con almendras'),
      p('¿A quién le toca el trozo más grande?', 'A Julián', 'A Mateo', 'A Daniel', 'A Tomás'),
    ],
  },
  {
    id: 'sopa', detalles: 1, titulo: 'La sopa de don Elías',
    cuerpo: `Esta es la sopa de don Elías, un pescador jubilado. La cocina en invierno, cuando sopla el viento del norte. Empieza por dorar una cebolla en aceite de oliva. Luego añade cuatro zanahorias y dos papas cortadas en cubos. Cubre todo con agua y lo deja hervir media hora. Don Elías remueve siempre con una cuchara de madera que talló su hermano. Al final agrega un puñado de perejil y el jugo de un limón. Sirve la sopa en platos verdes, con pan tostado. Su gata, Luna, espera debajo de la mesa. Don Elías dice que la sopa sabe mejor al día siguiente.`,
    preguntas: [
      p('¿Cuál era el oficio de don Elías?', 'Pescador', 'Panadero', 'Carpintero', 'Maestro'),
      p('¿En qué estación cocina esta sopa?', 'En invierno', 'En otoño', 'En primavera', 'En verano'),
      p('¿Qué dora primero?', 'Una cebolla', 'Un ajo', 'Una papa', 'Un pimiento'),
      p('¿Cuántas zanahorias lleva?', 'Cuatro', 'Dos', 'Tres', 'Cinco'),
      p('¿Cuánto tiempo hierve?', 'Media hora', 'Diez minutos', 'Una hora', 'Dos horas'),
      p('¿Quién talló la cuchara de madera?', 'Su hermano', 'Su padre', 'Su vecino', 'Él mismo'),
      p('¿Qué hierba agrega al final?', 'Perejil', 'Cilantro', 'Albahaca', 'Menta'),
      p('¿De qué color son los platos?', 'Verdes', 'Azules', 'Blancos', 'Amarillos'),
      p('¿Cómo se llama la gata?', 'Luna', 'Nube', 'Perla', 'Estrella'),
      p('Según don Elías, ¿cuándo sabe mejor la sopa?', 'Al día siguiente', 'Recién hecha', 'Cuando está fría', 'Por la mañana'),
    ],
  },
  {
    id: 'empanadas', detalles: 2, titulo: 'Las empanadas de la tía Rosalba',
    cuerpo: `Las empanadas de la tía Rosalba son famosas en todo el barrio del Molino. Las vende los jueves, delante de la estación, desde hace veintidós años. La masa lleva un kilo de harina, doscientos gramos de manteca y agua tibia con sal. Debe reposar una hora, tapada con un paño de cuadros rojos. El relleno se hace con carne picada, tres cebollas moradas y dos pimientos. Rosalba añade comino, aceitunas negras y un puñado de pasas. Las pasas fueron idea de su marido, Ernesto, y al principio a ella no le gustaban. El relleno tiene que enfriarse toda la noche, porque caliente rompe la masa. Por la mañana, su sobrina Clara corta los discos con una lata vieja de galletas. Cada empanada se cierra con trece pliegues, ni uno más ni uno menos. Las de carne llevan un adorno en forma de hoja, y las de queso no llevan ninguno. Se pintan con yema de huevo y se hornean veinticinco minutos. La primera empanada nunca se vende: es para el jefe de la estación, que le guarda el sitio.`,
    preguntas: [
      p('¿En qué barrio son famosas las empanadas?', 'El Molino', 'El Puerto', 'La Estación', 'El Mercado'),
      p('¿Qué día las vende?', 'El jueves', 'El martes', 'El sábado', 'El domingo'),
      p('¿Cuántos años lleva vendiéndolas?', 'Veintidós', 'Doce', 'Dieciocho', 'Treinta'),
      p('¿Con qué se tapa la masa mientras reposa?', 'Con un paño de cuadros rojos', 'Con un paño blanco', 'Con un plato', 'Con hojas de plátano'),
      p('¿De quién fue la idea de las pasas?', 'De Ernesto, su marido', 'De Clara, su sobrina', 'Del jefe de la estación', 'De la propia Rosalba'),
      p('¿Por qué debe enfriarse el relleno?', 'Porque caliente rompe la masa', 'Porque así pica menos', 'Porque se quema la carne', 'Porque pierde el color'),
      p('¿Con qué corta Clara los discos?', 'Con una lata de galletas', 'Con un vaso', 'Con un cuchillo', 'Con una taza'),
      p('¿Cuántos pliegues lleva cada empanada?', 'Trece', 'Diez', 'Doce', 'Quince'),
      p('¿Cómo se distinguen las empanadas de carne?', 'Llevan un adorno en forma de hoja', 'No llevan adorno', 'Son más grandes', 'Llevan semillas encima'),
      p('¿Para quién es la primera empanada?', 'Para el jefe de la estación', 'Para Ernesto', 'Para el primer cliente', 'Para Clara'),
    ],
  },
  {
    id: 'arroz', detalles: 2, titulo: 'El arroz con leche de Tomás',
    cuerpo: `Tomás aprendió a hacer arroz con leche en el internado, cuando tenía once años. Se lo enseñó la cocinera, doña Amparo, a cambio de que pelara papas. Se necesitan una taza de arroz corto, un litro y medio de leche y la piel de una naranja. La mayoría usa limón, pero doña Amparo tenía un naranjo junto a la cocina. El arroz se lava dos veces y se pone a fuego muy bajo. Hay que remover sin parar durante cincuenta minutos, siempre hacia el mismo lado. Para no aburrirse, Tomás cantaba en voz baja canciones de marineros. El azúcar se pone al final, porque si se añade antes, el arroz queda duro. Son seis cucharadas, y una más si llueve. Esa era una broma de doña Amparo, pero Tomás todavía la cumple. Hoy tiene una pequeña cafetería en la calle de los Faroles. Sirve el arroz frío, en tazas de barro, con una hoja de menta. Los miércoles se lo regala a los estudiantes. En la pared hay una fotografía de doña Amparo, con su delantal de rayas.`,
    preguntas: [
      p('¿Dónde aprendió Tomás la receta?', 'En el internado', 'En casa de su abuela', 'En un barco', 'En una cafetería'),
      p('¿Qué edad tenía?', 'Once años', 'Nueve años', 'Trece años', 'Quince años'),
      p('¿Qué hacía Tomás a cambio de la receta?', 'Pelar papas', 'Lavar platos', 'Barrer el patio', 'Cuidar el naranjo'),
      p('¿Qué fruta usa la receta?', 'Naranja', 'Limón', 'Manzana', 'Mandarina'),
      p('¿Cuánto tiempo hay que remover?', 'Cincuenta minutos', 'Veinte minutos', 'Treinta minutos', 'Una hora y media'),
      p('¿Qué cantaba Tomás?', 'Canciones de marineros', 'Canciones de cuna', 'Himnos del colegio', 'Boleros'),
      p('¿Por qué se pone el azúcar al final?', 'Porque antes deja el arroz duro', 'Porque se quema', 'Porque corta la leche', 'Porque cambia el color'),
      p('¿Cuándo se añade una cucharada más?', 'Si llueve', 'Si es domingo', 'Si hay invitados', 'Si hace frío'),
      p('¿En qué se sirve el arroz?', 'En tazas de barro', 'En copas de vidrio', 'En platos hondos', 'En cuencos de madera'),
      p('¿Qué día lo regala a los estudiantes?', 'El miércoles', 'El lunes', 'El jueves', 'El viernes'),
    ],
  },
  {
    id: 'mole', detalles: 3, titulo: 'El mole de la boda de Inés',
    cuerpo: `Para la boda de Inés hicieron falta tres días, cinco cocineras y una olla prestada. La olla era de la parroquia de San Lucas, y había que devolverla antes del lunes. Mandaba en la cocina la madrina, Eulalia, que había llegado de Puebla en el autobús de las seis. El primer día se limpiaron los chiles: cuarenta anchos, treinta mulatos y veinte pasillas. Los pasillas los tostó Eulalia en persona, porque se queman en un instante y amargan todo. El segundo día fue el de las semillas. Petra se ocupó del ajonjolí, y su hermana Lucha, de las almendras y los cacahuates. Lucha contó mal y puso el doble de cacahuates, pero nadie dijo nada. Después vino el chocolate, dos kilos, traído de Oaxaca por el tío Fermín. Fermín llegó tarde, a las nueve de la noche, con el chocolate envuelto en una camisa. El tercer día se molió todo en el molino de don Chava, que cobró solo la mitad. La salsa hirvió cuatro horas con caldo de guajolote, clavo, anís y dos tortillas quemadas. Las tortillas quemadas dan el color oscuro; ese era el secreto de Eulalia. A las tres de la tarde, Inés entró a probarlo con el vestido puesto. Le cayó una gota en la manga izquierda, y Petra la tapó con una flor de tela. Se sirvieron ciento ochenta platos, con arroz blanco. El novio, Gabriel, repitió tres veces. De la olla no quedó nada, y volvió a la parroquia el domingo por la noche, limpia y con una vela dentro, como agradecimiento.`,
    preguntas: [
      p('¿De quién era la olla?', 'De la parroquia de San Lucas', 'De don Chava', 'De Eulalia', 'Del tío Fermín'),
      p('¿Cuántas cocineras hicieron falta?', 'Cinco', 'Tres', 'Cuatro', 'Seis'),
      p('¿Qué chiles tostó Eulalia en persona?', 'Los pasillas', 'Los anchos', 'Los mulatos', 'Todos'),
      p('¿En qué se equivocó Lucha?', 'Puso el doble de cacahuates', 'Quemó las almendras', 'Olvidó el ajonjolí', 'Puso demasiado clavo'),
      p('¿En qué venía envuelto el chocolate?', 'En una camisa', 'En hojas de maíz', 'En un periódico', 'En una manta'),
      p('¿Qué daba el color oscuro al mole?', 'Las tortillas quemadas', 'El chocolate', 'Los chiles mulatos', 'El caldo de guajolote'),
      p('¿Cuánto tiempo hirvió la salsa?', 'Cuatro horas', 'Dos horas', 'Tres horas', 'Seis horas'),
      p('¿Dónde cayó la gota de mole?', 'En la manga izquierda', 'En la manga derecha', 'En el cuello', 'En el velo'),
      p('¿Cuántos platos se sirvieron?', 'Ciento ochenta', 'Ciento veinte', 'Ciento cincuenta', 'Doscientos'),
      p('¿Qué había dentro de la olla al devolverla?', 'Una vela', 'Una flor', 'Una carta', 'Un poco de mole'),
    ],
  },
  {
    id: 'curry', detalles: 3, titulo: 'El curry del Estrella Polar',
    cuerpo: `En el Estrella Polar, un carguero de bandera noruega, el curry se come los martes. Lo prepara Anselmo, el cocinero, nacido en Veracruz y embarcado desde los diecinueve años. La receta se la dio un maquinista de Goa llamado Prakash, durante una tormenta frente a Lisboa. La tormenta duró dos noches, y Prakash se la dictó sujetando la mesa con las rodillas. Primero se tuestan semillas de cilantro, de comino y de mostaza, en ese orden. Se retiran cuando salta la primera semilla de mostaza. Luego se doran ocho cebollas en aceite de coco, hasta que toman el color de una moneda vieja. Se añaden jengibre, once dientes de ajo y una cucharada de cúrcuma. La cúrcuma mancha, así que Anselmo se pone una camisa que ya fue blanca. Lleva seis kilos de pollo, aunque los primeros años se hacía con garbanzos, porque era más barato. La leche de coco entra en dos partes: la mitad al principio y la otra mitad con el fuego apagado. Para veinticuatro tripulantes bastan siete latas. La capitana, Ingrid, lo pide sin picante, y le guardan un cazo aparte con la tapa amarilla. El grumete, Samuel, le echa mermelada de mango, cosa que a Anselmo le parece un crimen. El arroz se cuece con tres clavos y una hoja de laurel, y quien encuentra la hoja friega los platos. En abril la encontró Ingrid, y fregó sin protestar. Prakash se jubiló hace cuatro años y abrió una librería. Cada Navidad manda una postal con la misma pregunta: si todavía tuestan primero el cilantro.`,
    preguntas: [
      p('¿Qué día se come curry en el barco?', 'El martes', 'El jueves', 'El viernes', 'El domingo'),
      p('¿Dónde nació Anselmo, el cocinero?', 'En Veracruz', 'En Goa', 'En Lisboa', 'En Noruega'),
      p('¿Cuál era el oficio de Prakash en el barco?', 'Maquinista', 'Cocinero', 'Capitán', 'Grumete'),
      p('¿Qué semilla se tuesta primero?', 'La de cilantro', 'La de comino', 'La de mostaza', 'La de hinojo'),
      p('¿Con qué se hacía el curry los primeros años?', 'Con garbanzos', 'Con pescado', 'Con lentejas', 'Con cordero'),
      p('¿Cuándo entra la segunda mitad de la leche de coco?', 'Con el fuego apagado', 'Después del ajo', 'Junto con el pollo', 'Al dorar las cebollas'),
      p('¿Cuántas latas de leche de coco se usan?', 'Siete', 'Cinco', 'Ocho', 'Once'),
      p('¿Cómo pide el curry la capitana?', 'Sin picante', 'Con mermelada de mango', 'Sin cebolla', 'Con más cúrcuma'),
      p('¿Qué le pasa a quien encuentra la hoja de laurel?', 'Friega los platos', 'Repite plato', 'Cocina el martes siguiente', 'Tiene un día libre'),
      p('¿Qué abrió Prakash al jubilarse?', 'Una librería', 'Un restaurante', 'Una tienda de especias', 'Un taller'),
    ],
  },
]

/** `n` preguntas elegidas al azar, en el orden en que aparecen en la receta. */
export function elegirPreguntas(r: Receta, n: number): Pregunta[] {
  const indices = r.preguntas.map((_, i) => i)
  while (indices.length > n) indices.splice(Math.floor(Math.random() * indices.length), 1)
  return indices.map((i) => r.preguntas[i])
}

export const frasesDe = (r: Receta) => r.cuerpo.match(/[^.]+\./g)!.map((f) => f.trim())
