import type { Texto } from './tipos'

// Dificultad 4 · Longitud 3. Historia inventada.
export const texto: Texto = {
  id: 'd4-l3',
  dificultad: 4,
  longitud: 3,
  titulo: 'El archivo de Ilse Moravec',
  cuerpo: `Cuando en 2009 los herederos de Ilse Moravec donaron a la universidad las cajas que se acumulaban en el sótano de su casa, el inventario preliminar consignó, con lacónica imprecisión, «material sonoro diverso». Hicieron falta tres años y un equipo de seis archivistas para comprender que aquellas cajas contenían uno de los registros más completos que existen del paisaje acústico de una región a lo largo de medio siglo: 4.312 grabaciones, realizadas entre 1953 y 2001, de cantos de aves, corrientes de agua, viento entre los pinares y, de manera cada vez más frecuente a medida que avanzaban las décadas, ruido de motores.

Moravec, nacida en 1927 en una familia de relojeros, había estudiado piano en el conservatorio, carrera que abandonó, según escribió en una de sus libretas, «al descubrir que el bosque afinaba mejor que yo». Su primer magnetófono, un aparato portátil de bobina abierta que pesaba once kilogramos, lo compró en 1953 con el dinero de la venta de su piano. A partir de entonces dedicó los fines de semana y casi todos sus veranos a recorrer un territorio de apenas cuarenta kilómetros de radio en torno a su ciudad natal, regresando una y otra vez a los mismos diecinueve puntos de escucha que ella misma había elegido y señalado en un mapa topográfico.

Esa obstinación metodológica, que sus contemporáneos tomaron por excentricidad, es precisamente lo que confiere al archivo su valor científico. Al grabar en los mismos lugares, en las mismas fechas y a las mismas horas —casi siempre al amanecer, durante los veinte minutos que siguen a la salida del sol—, Moravec construyó, sin proponérselo explícitamente, una serie temporal comparable. Sus libretas registran además la temperatura, la nubosidad y la dirección del viento en cada sesión, datos que permiten descartar que las diferencias entre grabaciones se deban a circunstancias meramente meteorológicas.

El análisis de las grabaciones, publicado en 2016, arrojó resultados inquietantes. En el punto de escucha número siete, un claro junto a un arroyo, el número de especies de aves identificables al amanecer pasó de veintitrés en las grabaciones de la década de 1950 a nueve en las de la década de 1990. En cambio, en el punto número doce, situado en un robledal que fue declarado reserva en 1971, la diversidad se mantuvo prácticamente constante e incluso aumentó ligeramente. El contraste entre ambos lugares, separados por menos de ocho kilómetros, sugiere que la protección del hábitat fue más determinante que cualquier tendencia regional.

Más llamativo aún resultó el análisis del ruido. Mientras que en las grabaciones de 1955 los sonidos de origen humano ocupaban, de promedio, menos del tres por ciento del tiempo grabado, en las de 1995 superaban el cuarenta por ciento. Los investigadores observaron, asimismo, que algunas especies parecían haber adelantado su canto unos minutos respecto de las primeras grabaciones, un desplazamiento compatible con la hipótesis de que las aves tratan de evitar las horas de mayor tráfico.

Moravec no vivió para conocer estos resultados; murió en 2008, a los ochenta y un años. En su última libreta, fechada en 2001, junto a la anotación de una sesión en el punto siete, escribió una frase que los archivistas eligieron como lema de la colección: «Hoy el arroyo sonaba igual. Fue lo único».`,
  preguntas: [
    {
      enunciado: '¿Cómo describía el inventario preliminar el contenido de las cajas?',
      opciones: [
        '«Grabaciones de aves»',
        '«Material sonoro diverso»',
        '«Archivo científico»',
        '«Cintas sin identificar»',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántas grabaciones contenía el archivo?',
      opciones: ['1.953', '2.001', '4.312', '6.000'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué hizo Moravec para comprar su primer magnetófono?',
      opciones: [
        'Ahorró durante años',
        'Vendió su piano',
        'Pidió un préstamo a sus padres relojeros',
        'Lo recibió como premio del conservatorio',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos puntos de escucha fijos utilizaba?',
      opciones: ['Siete', 'Doce', 'Diecinueve', 'Cuarenta'],
      correcta: 2,
    },
    {
      enunciado: '¿Por qué el archivo tiene valor científico, según el texto?',
      opciones: [
        'Por la calidad de su equipo de grabación',
        'Porque grabó especies desconocidas',
        'Porque grabó en los mismos lugares, fechas y horas, formando una serie comparable',
        'Porque recorrió un territorio muy extenso',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Para qué sirven los datos de temperatura, nubosidad y viento de sus libretas?',
      opciones: [
        'Para estudiar el clima de la región',
        'Para descartar que las diferencias entre grabaciones se deban al tiempo meteorológico',
        'Para saber qué días no se podía grabar',
        'Para calibrar el magnetófono',
      ],
      correcta: 1,
    },
    {
      enunciado: 'En el punto siete, ¿cómo cambió el número de especies identificables?',
      opciones: ['De 23 a 9', 'De 19 a 12', 'De 12 a 23', 'Se mantuvo constante'],
      correcta: 0,
    },
    {
      enunciado: '¿Qué sugiere el contraste entre los puntos siete y doce?',
      opciones: [
        'Que el clima cambió más en una zona que en otra',
        'Que la protección del hábitat fue más determinante que una tendencia regional',
        'Que el robledal tenía más arroyos',
        'Que Moravec grabó peor en el punto siete',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué porcentaje del tiempo grabado ocupaban los sonidos humanos en 1995?',
      opciones: ['Menos del 3 %', 'Alrededor del 23 %', 'Más del 40 %', 'Casi el 80 %'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué se deduce de la frase final de Moravec, «Fue lo único»?',
      opciones: [
        'Que ese día solo grabó el arroyo',
        'Que el resto del paisaje sonoro había cambiado',
        'Que el arroyo se había secado',
        'Que era su último día de grabación',
      ],
      correcta: 1,
    },
  ],
}
