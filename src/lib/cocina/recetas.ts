// Recetas para retener mientras se cocina. Inventadas; no tienen relación con los platos del fuego.
// Cinco por cada cantidad de detalles (1 = pocos, 2 = bastantes, 3 = muchos), con 10 preguntas cada una.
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
    id: 'limonada', detalles: 1, titulo: 'La limonada de Nora',
    cuerpo: `Esta es la limonada de Nora, la vecina del tercer piso. La hace en agosto, cuando no funciona el ventilador. Exprime siete limones en una jarra de cristal. Añade miel en lugar de azúcar, porque su primo tiene abejas. Después echa agua fría y unas rodajas de pepino. El toque especial son cinco hojas de albahaca, que corta de una maceta del balcón. Deja reposar la jarra veinte minutos en la nevera. Mientras tanto, Nora saca las sillas a la terraza. Sirve la limonada en vasos amarillos, sin hielo. Siempre guarda el último vaso para el cartero, que se llama Hugo.`,
    preguntas: [
      p('¿En qué piso vive Nora?', 'En el tercero', 'En el primero', 'En el segundo', 'En el quinto'),
      p('¿En qué mes hace la limonada?', 'En agosto', 'En mayo', 'En junio', 'En julio'),
      p('¿Cuántos limones exprime?', 'Siete', 'Cuatro', 'Cinco', 'Diez'),
      p('¿Con qué endulza la limonada?', 'Con miel', 'Con azúcar', 'Con jarabe', 'Con panela'),
      p('¿Qué tiene su primo?', 'Abejas', 'Gallinas', 'Limoneros', 'Una tienda'),
      p('¿De qué son las rodajas que añade?', 'De pepino', 'De naranja', 'De manzana', 'De jengibre'),
      p('¿Qué hojas le dan el toque especial?', 'Albahaca', 'Menta', 'Romero', 'Laurel'),
      p('¿Cuánto tiempo reposa la jarra?', 'Veinte minutos', 'Diez minutos', 'Media hora', 'Una hora'),
      p('¿De qué color son los vasos?', 'Amarillos', 'Verdes', 'Azules', 'Rojos'),
      p('¿Para quién es el último vaso?', 'Para el cartero', 'Para su primo', 'Para el portero', 'Para su hermana'),
    ],
  },
  {
    id: 'galletas', detalles: 1, titulo: 'Las galletas del abuelo Simón',
    cuerpo: `Estas son las galletas del abuelo Simón, que fue maquinista de tren. Las hornea cada sábado por la tarde. Mezcla dos tazas de avena con una de harina. Luego añade un huevo, un plátano maduro y un puñado de nueces. No lleva reloj, así que mide el tiempo cantando dos boleros. Las galletas tienen forma de estrella, aunque algunas parecen nubes. Las hornea quince minutos, hasta que se doran los bordes. Después las guarda en una lata roja, encima del armario. Su nieta Emilia conoce el escondite y usa una escalera para alcanzarlas. El abuelo finge que no se da cuenta.`,
    preguntas: [
      p('¿En qué trabajó el abuelo Simón?', 'Fue maquinista de tren', 'Fue panadero', 'Fue relojero', 'Fue cantante'),
      p('¿Qué día hornea las galletas?', 'El sábado', 'El domingo', 'El miércoles', 'El viernes'),
      p('¿Cuántas tazas de avena lleva la mezcla?', 'Dos', 'Una', 'Tres', 'Cuatro'),
      p('¿Qué fruta lleva la masa?', 'Plátano', 'Manzana', 'Pera', 'Naranja'),
      p('¿Qué fruto seco añade?', 'Nueces', 'Almendras', 'Avellanas', 'Cacahuates'),
      p('¿Cómo mide el tiempo?', 'Cantando boleros', 'Con un reloj de arena', 'Contando hasta mil', 'Mirando el sol'),
      p('¿Qué forma tienen las galletas?', 'De estrella', 'De corazón', 'De luna', 'De tren'),
      p('¿Cuánto tiempo se hornean?', 'Quince minutos', 'Diez minutos', 'Veinte minutos', 'Treinta minutos'),
      p('¿De qué color es la lata?', 'Roja', 'Azul', 'Verde', 'Dorada'),
      p('¿Cómo se llama su nieta?', 'Emilia', 'Julia', 'Sofía', 'Marina'),
    ],
  },
  {
    id: 'tortilla', detalles: 1, titulo: 'La tortilla de Pilar',
    cuerpo: `Esta es la tortilla de papas de Pilar, la dueña del bar La Esquina. Aprendió a hacerla a los quince años, mirando a su madre. Pela cinco papas y las corta en láminas muy finas. Las fríe despacio con media cebolla dulce. En un cuenco de barro bate seis huevos con un tenedor. Mezcla todo y lo deja reposar diez minutos, con un plato encima. Después cuaja la tortilla en una sartén negra que nadie más puede tocar. Le da la vuelta una sola vez, y siempre contiene la respiración. La sirve templada, con un poco de pimentón. El primer trozo es para Óscar, el músico que toca en la puerta.`,
    preguntas: [
      p('¿Cómo se llama el bar de Pilar?', 'La Esquina', 'La Plaza', 'El Rincón', 'La Fuente'),
      p('¿A qué edad aprendió a hacer la tortilla?', 'A los quince años', 'A los diez años', 'A los doce años', 'A los veinte años'),
      p('¿De quién aprendió?', 'De su madre', 'De su abuela', 'De su tía', 'De un cocinero'),
      p('¿Cuántas papas pela?', 'Cinco', 'Tres', 'Cuatro', 'Ocho'),
      p('¿Cuánta cebolla lleva?', 'Media', 'Una', 'Dos', 'Ninguna'),
      p('¿Cuántos huevos bate?', 'Seis', 'Cuatro', 'Cinco', 'Diez'),
      p('¿Cuánto tiempo reposa la mezcla?', 'Diez minutos', 'Cinco minutos', 'Veinte minutos', 'Una hora'),
      p('¿Qué hace Pilar al darle la vuelta?', 'Contiene la respiración', 'Cierra los ojos', 'Canta', 'Cuenta hasta tres'),
      p('¿Qué pone sobre la tortilla al servirla?', 'Pimentón', 'Perejil', 'Pimienta', 'Queso'),
      p('¿A qué se dedica Óscar?', 'Es músico', 'Es pintor', 'Es camarero', 'Es taxista'),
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
    id: 'caldo', detalles: 2, titulo: 'El caldo de la posada El Ciervo',
    cuerpo: `La posada El Ciervo está a mil seiscientos metros de altura, junto al último puente del valle. Desde hace cuarenta años sirve el mismo caldo a los caminantes. Lo prepara Matilde, que heredó la posada de su suegro, un antiguo guardabosques. El caldo empieza la noche anterior, con huesos de ternera asados al horno. Después se añaden dos puerros, un nabo y tres ramas de apio. La olla es tan grande que hacen falta dos personas para moverla. Hierve nueve horas, y cada hora Matilde retira la espuma con un cucharón de cobre. A las cinco de la mañana echa cebada y setas secas. Las setas las recoge su hijo Bruno en octubre, en un lugar que no le cuenta a nadie. El caldo se sirve en cuencos de madera, con queso de cabra rallado. A quien llega mojado por la lluvia le ponen además un chorrito de vino tinto. En la entrada hay un cuaderno donde los caminantes escriben su nombre. El más viejo de la lista, un cartero de noventa y un años, subió a pie y pidió tres platos.`,
    preguntas: [
      p('¿Junto a qué está la posada?', 'Junto al último puente del valle', 'Junto a un lago', 'Junto a una iglesia', 'Junto a la estación'),
      p('¿Desde hace cuánto se sirve el mismo caldo?', 'Cuarenta años', 'Veinte años', 'Treinta años', 'Sesenta años'),
      p('¿De quién heredó Matilde la posada?', 'De su suegro', 'De su padre', 'De su tía', 'De su marido'),
      p('¿Cuántas horas hierve el caldo?', 'Nueve', 'Tres', 'Cinco', 'Doce'),
      p('¿De qué es el cucharón?', 'De cobre', 'De madera', 'De plata', 'De hierro'),
      p('¿Qué se añade a las cinco de la mañana?', 'Cebada y setas secas', 'Puerros y apio', 'Queso de cabra', 'Vino tinto'),
      p('¿En qué mes recoge Bruno las setas?', 'En octubre', 'En septiembre', 'En noviembre', 'En abril'),
      p('¿Qué queso acompaña al caldo?', 'De cabra', 'De oveja', 'De vaca', 'Azul'),
      p('¿Quién recibe un chorrito de vino?', 'Quien llega mojado por la lluvia', 'Quien firma el cuaderno', 'Quien llega primero', 'Quien pide tres platos'),
      p('¿Cuál era el oficio del caminante más viejo?', 'Cartero', 'Guardabosques', 'Pastor', 'Médico'),
    ],
  },
  {
    id: 'tamales', detalles: 2, titulo: 'Los tamales de Celia',
    cuerpo: `Celia hace tamales todos los años para el dos de febrero, y nunca menos de ciento veinte. Empieza dos días antes, cuando pone a remojar las hojas de maíz en una tina de lámina. La masa se bate a mano durante cuarenta minutos, con manteca y caldo de pollo. Para saber si está lista, pone una bolita en un vaso de agua, y si flota, ya puede seguir. Prepara tres rellenos: rajas con queso, pollo en salsa verde y piña con coco. Los de piña los inventó su hija Regina, cuando tenía ocho años. Para no confundirlos, ata los de rajas con un hilo rojo y los de piña con uno blanco. Los de pollo van sin hilo. En el fondo de la olla coloca una moneda, que suena mientras hay agua. Cuando deja de sonar, hay que añadir más. Los tamales se cuecen una hora y media, y nadie puede discutir en la cocina, porque entonces salen crudos. Esa regla la puso su comadre Berta. A las siete de la noche llegan los invitados, con sus propias sillas. Los tamales que sobran se fríen al día siguiente para el desayuno.`,
    preguntas: [
      p('¿Para qué fecha hace Celia los tamales?', 'Para el dos de febrero', 'Para el seis de enero', 'Para el doce de diciembre', 'Para el primero de mayo'),
      p('¿Cuántos tamales hace como mínimo?', 'Ciento veinte', 'Sesenta', 'Ochenta', 'Doscientos'),
      p('¿Cuánto tiempo se bate la masa?', 'Cuarenta minutos', 'Quince minutos', 'Veinte minutos', 'Una hora y media'),
      p('¿Cómo sabe Celia que la masa está lista?', 'Una bolita flota en agua', 'No se pega en las manos', 'Cambia de color', 'Pasa una hora exacta'),
      p('¿Quién inventó los tamales de piña?', 'Regina, su hija', 'Berta, su comadre', 'La propia Celia', 'Una invitada'),
      p('¿De qué son los tamales con hilo rojo?', 'De rajas con queso', 'De pollo en salsa verde', 'De piña con coco', 'De mole'),
      p('¿Para qué sirve la moneda de la olla?', 'Para avisar cuando falta agua', 'Para dar buena suerte', 'Para que no se peguen', 'Para medir el calor'),
      p('¿Qué está prohibido en la cocina?', 'Discutir', 'Cantar', 'Sentarse', 'Probar la masa'),
      p('¿Qué llevan los invitados?', 'Sus propias sillas', 'Sus platos', 'Flores', 'Chocolate caliente'),
      p('¿Qué se hace con los tamales que sobran?', 'Se fríen para el desayuno', 'Se congelan', 'Se regalan a los vecinos', 'Se dan a las gallinas'),
    ],
  },
  {
    id: 'pizza', detalles: 2, titulo: 'La pizza de los hermanos Ferrara',
    cuerpo: `Los hermanos Ferrara, Nico y Vera, abrieron su pizzería en un antiguo taller de bicicletas. De la pared todavía cuelga una rueda, y el timbre de la puerta es el de un triciclo. Vera se encarga de la masa, y Nico, del horno. La masa lleva harina, agua, sal y una levadura que tiene más años que ellos. La trajo su bisabuela desde Nápoles, en un frasco escondido en el abrigo. Reposa cuarenta y ocho horas en cajas de madera. La salsa se hace con tomates enteros aplastados con la mano, nunca con cuchillo. La pizza más pedida se llama Pinchazo, y lleva higos, jamón y nueces. Se le ocurrió a Nico el día que se le rompió la bicicleta camino del mercado y solo encontró higos. El horno alcanza cuatrocientos cincuenta grados, y cada pizza tarda noventa segundos. Vera no soporta la piña, pero la prepara los lunes para una clienta que se llama Olga. Olga trae a cambio dibujos de la pizzería, y ya han enmarcado catorce. Cuando cierran, a las once, los hermanos cenan siempre lo mismo: pan con aceite.`,
    preguntas: [
      p('¿Qué había antes en el local?', 'Un taller de bicicletas', 'Una panadería', 'Una imprenta', 'Un garaje de autobuses'),
      p('¿De qué se encarga Vera?', 'De la masa', 'Del horno', 'De la caja', 'De servir las mesas'),
      p('¿Quién trajo la levadura?', 'Su bisabuela', 'Su madre', 'Su abuelo', 'Olga'),
      p('¿Dónde venía escondido el frasco?', 'En un abrigo', 'En una maleta', 'En un sombrero', 'En una caja de madera'),
      p('¿Cuánto tiempo reposa la masa?', 'Cuarenta y ocho horas', 'Doce horas', 'Veinticuatro horas', 'Una semana'),
      p('¿Cómo se llama la pizza más pedida?', 'Pinchazo', 'Triciclo', 'Nápoles', 'Pedal'),
      p('¿Qué fruta lleva la pizza más pedida?', 'Higos', 'Peras', 'Piña', 'Uvas'),
      p('¿Cuánto tarda cada pizza en el horno?', 'Noventa segundos', 'Cuarenta segundos', 'Tres minutos', 'Diez minutos'),
      p('¿Qué da Olga a cambio de su pizza?', 'Dibujos de la pizzería', 'Frascos de miel', 'Fotografías antiguas', 'Ruedas de bicicleta'),
      p('¿Qué cenan los hermanos al cerrar?', 'Pan con aceite', 'La pizza que sobró', 'Sopa de tomate', 'Queso con nueces'),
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
  {
    id: 'paella', detalles: 3, titulo: 'La paella de Los Caracoles',
    cuerpo: `La peña Los Caracoles tiene treinta y dos socios y una sola norma: la paella se hace el último domingo de mes, llueva o truene. La sartén mide un metro y veinte, y la guarda en su garaje Amadeo, el fontanero. El fuego es cosa de Remedios, que solo admite leña de naranjo y no deja que nadie sople. A las diez de la mañana se sofríen el pollo y el conejo, con sal y sin prisa. Después entran las judías verdes, que cultiva Vicente, y los tomates, que ralla su cuñada Pepa. Vicente y Pepa no se hablan desde una partida de dominó, así que las verduras llegan por separado. El caldo hierve treinta y cinco minutos, y entonces se prueba. La prueba la hace la socia más antigua, Dolores, de ochenta y cuatro años. Si Dolores golpea la mesa una vez, falta sal; si la golpea dos, está perfecto. El azafrán lo trae un primo de Amadeo desde Teruel, en una cajita de pastillas para la tos. El arroz se echa en forma de cruz, y desde ese momento está prohibido remover. Son dieciocho minutos exactos, medidos con el reloj de la iglesia. En junio el reloj se paró, y la paella se quemó por primera vez en once años. Desde entonces, Remedios lleva también un cronómetro de natación. Al final se tapa todo con hojas de periódico, siempre la página de deportes. Se come directamente de la sartén, con cuchara de madera, y cada uno respeta su trozo. El trozo de los que faltan se guarda para el perro de Pepa, que se llama Notario.`,
    preguntas: [
      p('¿Cuándo se hace la paella?', 'El último domingo de mes', 'El primer domingo de mes', 'Todos los domingos', 'El último sábado de mes'),
      p('¿Quién guarda la sartén?', 'Amadeo', 'Vicente', 'Remedios', 'Dolores'),
      p('¿Qué leña admite Remedios?', 'De naranjo', 'De olivo', 'De pino', 'De almendro'),
      p('¿Por qué no se hablan Vicente y Pepa?', 'Por una partida de dominó', 'Por una deuda', 'Por un perro', 'Por la sal del caldo'),
      p('¿Qué significa que Dolores golpee la mesa una vez?', 'Que falta sal', 'Que está perfecto', 'Que falta azafrán', 'Que hay que remover'),
      p('¿Dónde viene guardado el azafrán?', 'En una cajita de pastillas para la tos', 'En un sobre', 'En un frasco de cristal', 'En un pañuelo'),
      p('¿Cuánto tiempo se cuece el arroz?', 'Dieciocho minutos', 'Doce minutos', 'Veinticinco minutos', 'Treinta y cinco minutos'),
      p('¿Por qué se quemó la paella en junio?', 'Se paró el reloj de la iglesia', 'Alguien sopló el fuego', 'Faltó caldo', 'Remedios no vino'),
      p('¿Con qué página de periódico se tapa la paella?', 'La de deportes', 'La de economía', 'La del tiempo', 'La portada'),
      p('¿Cómo se llama el perro de Pepa?', 'Notario', 'Capitán', 'Dominó', 'Azafrán'),
    ],
  },
  {
    id: 'pan', detalles: 3, titulo: 'El pan de muerto de la maestra Socorro',
    cuerpo: `La maestra Socorro dio clases de geografía durante treinta y seis años, y en todos ellos hizo pan de muerto con sus alumnos. Se hacía en el patio de la escuela, el último viernes de octubre, sobre cuatro mesas de ping-pong. Cada mesa tenía una tarea. La primera cernía la harina; la segunda separaba las yemas; la tercera rallaba naranjas, y la cuarta engrasaba las charolas. La mesa de las naranjas era la más peleada, porque se podía comer la fruta. La masa llevaba mantequilla, agua de azahar y una cucharada de anís. El agua de azahar la regalaba la farmacéutica, la señora Ibáñez, a cambio de dos panes. La masa dormía toda la noche en la biblioteca, que era el cuarto más tibio. En mil novecientos ochenta y siete, la masa creció tanto que levantó la tapa y manchó un atlas. Ese atlas sigue allí, con una mancha en forma de África. El sábado por la mañana se formaban los panes, con cuatro huesitos y una bolita encima. Los huesitos señalaban los puntos cardinales, y la maestra aprovechaba para preguntar capitales. Quien acertaba tres seguidas podía espolvorear el azúcar. El horno era el de la panadería de don Lázaro, a dos calles, y los panes viajaban en una carretilla azul. Un año se cayó la carretilla, y el perro del director se comió nueve. Cuando la maestra se jubiló, sus antiguos alumnos le llevaron un pan de casi un metro. Lo había organizado Mauricio, el peor de la clase en geografía, que hoy es piloto. En el pan, con azúcar, había dibujado una brújula, pero el norte y el sur estaban al revés.`,
    preguntas: [
      p('¿Qué materia enseñaba la maestra Socorro?', 'Geografía', 'Historia', 'Matemáticas', 'Biología'),
      p('¿Sobre qué se preparaba el pan?', 'Sobre mesas de ping-pong', 'Sobre pupitres', 'Sobre puertas viejas', 'Sobre el escritorio de la maestra'),
      p('¿Por qué era tan peleada la mesa de las naranjas?', 'Porque se podía comer la fruta', 'Porque estaba a la sombra', 'Porque era la más fácil', 'Porque acababa primero'),
      p('¿Quién regalaba el agua de azahar?', 'La farmacéutica', 'El panadero', 'El director', 'La bibliotecaria'),
      p('¿Dónde dormía la masa?', 'En la biblioteca', 'En la cocina', 'En el salón de clases', 'En la panadería'),
      p('¿Qué forma tiene la mancha del atlas?', 'La de África', 'La de Australia', 'La de Italia', 'La de una estrella'),
      p('¿Qué premio tenía acertar tres capitales seguidas?', 'Espolvorear el azúcar', 'Comer una naranja', 'Llevar la carretilla', 'Elegir el pan más grande'),
      p('¿Cuántos panes se comió el perro del director?', 'Nueve', 'Tres', 'Cinco', 'Doce'),
      p('¿A qué se dedica hoy Mauricio?', 'Es piloto', 'Es panadero', 'Es maestro', 'Es marinero'),
      p('¿Qué error tenía la brújula del pan?', 'El norte y el sur estaban al revés', 'Le faltaba el oeste', 'Tenía cinco puntas', 'Apuntaba al este'),
    ],
  },
  {
    id: 'ramen', detalles: 3, titulo: 'El ramen de la señora Aiko',
    cuerpo: `El local de la señora Aiko tiene nueve taburetes y ningún letrero; se reconoce por una linterna verde. Abre a las seis de la tarde y cierra cuando se acaba el caldo, casi siempre antes de las diez. El caldo tarda catorce horas, con huesos de cerdo, algas, jengibre y una manzana entera. La manzana es un secreto a voces: la contó en la radio su yerno, Kenji, y ella estuvo un mes sin hablarle. Los fideos se hacen en el sótano, en una máquina de mil novecientos sesenta y ocho que perteneció a una fábrica de botones. Quien maneja la máquina es Tadeo, un estudiante de arquitectura que llegó de Lima para quedarse una semana. De eso hace ya cinco años. Los huevos se cuecen seis minutos y medio, y pasan la noche en soja con un poco de sake. Aiko los gira a mano cada tres horas, así que duerme a ratos, en un sillón junto a la escalera. Hay tres platos en la carta: el de siempre, el picante y el del marinero. El del marinero lleva almejas, y solo se sirve cuando hay marea baja. Para saberlo, Aiko llama por teléfono a su hermano mayor, que vive en la costa y contesta siempre de mal humor. En el local no se puede hablar por teléfono, salvo ella, ni pedir más sal. Un crítico famoso pidió sal en marzo, y le devolvieron el dinero y el abrigo. En cambio, a los niños les regalan una grulla de papel con su cuenta. Las grullas las dobla Kenji desde el asunto de la radio, como disculpa, y ya lleva más de dos mil. El último cuenco de la noche no se vende. Aiko lo deja en la barra, delante del taburete número cuatro, donde se sentaba su marido.`,
    preguntas: [
      p('¿Cómo se reconoce el local?', 'Por una linterna verde', 'Por un letrero rojo', 'Por una grulla en la puerta', 'Por una cortina azul'),
      p('¿Cuándo cierra el local?', 'Cuando se acaba el caldo', 'A medianoche', 'Cuando sube la marea', 'Cuando se va el último cliente'),
      p('¿Cuál es el ingrediente secreto del caldo?', 'Una manzana', 'Una pera', 'Un trozo de chocolate', 'Una cebolla dulce'),
      p('¿Quién contó el secreto en la radio?', 'Su yerno, Kenji', 'Tadeo', 'Su hermano mayor', 'Un crítico famoso'),
      p('¿De qué fábrica venía la máquina de fideos?', 'De una de botones', 'De una de papel', 'De una de juguetes', 'De una de relojes'),
      p('¿De dónde llegó Tadeo?', 'De Lima', 'De Bogotá', 'De Osaka', 'De Valparaíso'),
      p('¿Cuánto tiempo se cuecen los huevos?', 'Seis minutos y medio', 'Cuatro minutos', 'Ocho minutos', 'Diez minutos y medio'),
      p('¿Cuándo se sirve el plato del marinero?', 'Cuando hay marea baja', 'Los viernes', 'Cuando llueve', 'En marzo'),
      p('¿Qué pasó con el crítico que pidió sal?', 'Le devolvieron el dinero y el abrigo', 'Le regalaron una grulla', 'Le sirvieron otro plato', 'Escribió una mala crítica'),
      p('¿Delante de qué taburete se deja el último cuenco?', 'Del número cuatro', 'Del número uno', 'Del número seis', 'Del número nueve'),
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
