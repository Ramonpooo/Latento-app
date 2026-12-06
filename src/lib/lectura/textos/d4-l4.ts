import type { Texto } from './tipos'

// Dificultad 4 · Longitud 4. Historia inventada.
export const texto: Texto = {
  id: 'd4-l4',
  dificultad: 4,
  longitud: 4,
  titulo: 'El hielo de la casa Ardanaz',
  cuerpo: `Resulta difícil, para quien ha crecido rodeado de frigoríficos, imaginar hasta qué punto el frío fue durante siglos un lujo escaso, caro y, sobre todo, efímero. En las ciudades del litoral meridional, donde los veranos se prolongaban de mayo a octubre, disponer de hielo en agosto equivalía a disponer de un privilegio que solo las casas más acaudaladas, los hospitales y algunos cafés de renombre podían permitirse. La historia de la casa Ardanaz, que durante algo más de seis décadas dominó ese comercio, permite asomarse a una economía hoy desaparecida, en la que la ingeniería, la meteorología y la especulación se entrelazaban de un modo sorprendente.

El fundador, Fermín Ardanaz, era hijo de un arriero de la sierra de Urbión, una cordillera cuyas cumbres, por encima de los mil ochocientos metros, conservaban nieve hasta bien entrada la primavera. Desde la Edad Media, los vecinos de aquellos valles habían almacenado nieve en pozos excavados en la roca: la apisonaban en capas, la cubrían con paja y ramas, y al llegar el verano la cortaban en bloques que bajaban de noche, a lomos de mulas, hacia las ciudades de la llanura. El negocio, sin embargo, era modesto y fragmentado, y las pérdidas por fusión durante el transporte podían superar la mitad de la carga.

La intuición de Fermín, que en 1849 heredó tres de esos pozos, consistió en comprender que el problema no era la producción, sino la conservación y la distribución. Durante los primeros años introdujo mejoras discretas pero eficaces: sustituyó la paja por serrín de pino, que aislaba mejor y se pudría menos; reforzó las paredes de los pozos con una doble capa de piedra separada por una cámara de aire; y, sobre todo, organizó los convoyes para que viajaran exclusivamente entre la medianoche y el alba, con relevos de mulas en dos postas intermedias. Según sus propios libros de cuentas, que se conservan casi íntegros, las pérdidas durante el trayecto descendieron del cincuenta y cinco al dieciocho por ciento en menos de una década.

El verdadero salto, no obstante, se produjo en 1862, cuando el ferrocarril alcanzó por fin el pie de la sierra. Fermín, que para entonces controlaba ya once pozos, negoció con la compañía ferroviaria el uso exclusivo de dos vagones nocturnos, revestidos interiormente de corcho y zinc. El hielo que antes tardaba nueve horas en llegar a la capital provincial lo hacía ahora en tres, y la casa Ardanaz pudo extender su red hasta el puerto de Almadía, a más de doscientos kilómetros, donde el precio del hielo triplicaba el de las ciudades del interior.

Fue en Almadía donde la empresa conoció a la vez su mayor éxito y su crisis más grave. En el verano de 1871, durante una epidemia de fiebre tifoidea, los médicos del hospital municipal recurrieron al hielo para combatir la fiebre de los enfermos, y la demanda se disparó. Fermín, consciente de la urgencia —y, según sus detractores, también de la oportunidad—, mantuvo durante semanas el suministro al hospital a precio de coste, al tiempo que elevaba hasta el quíntuple el precio que pagaban los cafés y las casas particulares. La prensa local lo describió alternativamente como benefactor y como especulador; el propio Fermín, en una carta a su hermano, escribió con amarga ironía que «el hielo derrite antes la reputación que la fiebre».

A su muerte, en 1880, la dirección pasó a su hija Rosario, que había llevado la contabilidad desde los diecisiete años y conocía el negocio mejor que nadie. Rosario Ardanaz advirtió muy pronto una amenaza que su padre había subestimado: las primeras máquinas capaces de fabricar hielo artificial, mediante la compresión y expansión de gases, empezaban a instalarse en las grandes ciudades extranjeras. En lugar de ignorarlas, viajó en 1884 a visitar una de esas fábricas y regresó convencida de que la nieve de Urbión tenía los días contados.

Su estrategia fue tan lúcida como, en su momento, impopular. Durante la década siguiente, mientras los pozos seguían produciendo beneficios, invirtió buena parte de ellos en la construcción de una fábrica de hielo artificial a las afueras de Almadía, que entró en funcionamiento en 1893. Al mismo tiempo, fue cerrando de forma escalonada los pozos menos rentables y ofreció a los arrieros y pozeros empleo en la nueva planta o en la red de distribución urbana. Varios de ellos la acusaron de traicionar el oficio de su abuelo; muchos otros, sin embargo, aceptaron el traslado.

La fábrica de Almadía producía, en sus mejores años, unas cuarenta toneladas diarias, una cantidad que habría requerido vaciar los once pozos de la sierra cada semana. El último convoy de nieve natural bajó de Urbión en el invierno de 1911, más por tradición que por necesidad. Para entonces el hielo había dejado de ser un lujo y la casa Ardanaz, paradójicamente, había perdido su ventaja: cualquier empresario con capital suficiente podía instalar una máquina. En 1913, Rosario vendió la empresa a un consorcio de cerveceros y se retiró.

De aquella época quedan hoy, en la sierra de Urbión, una docena de pozos de nieve en distintos estados de conservación; dos de ellos han sido restaurados y pueden visitarse. En el archivo provincial se custodian los libros de cuentas de la casa, cuyas cifras —anotadas primero con la letra apretada de Fermín y después con la caligrafía más clara de Rosario— han permitido a los historiadores reconstruir con inusual precisión la evolución de un mercado entero, desde el pozo medieval hasta la máquina frigorífica.`,
  preguntas: [
    {
      enunciado: 'Según el primer párrafo, ¿quiénes podían permitirse hielo en verano?',
      opciones: [
        'Todas las familias del litoral',
        'Solo los hospitales',
        'Las casas acaudaladas, los hospitales y algunos cafés de renombre',
        'Los arrieros de la sierra',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Cuál fue la intuición principal de Fermín Ardanaz?',
      opciones: [
        'Que había que producir más nieve',
        'Que el problema era la conservación y la distribución, no la producción',
        'Que el hielo debía venderse solo a hospitales',
        'Que el ferrocarril arruinaría el negocio',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué sustituyó la paja por serrín de pino?',
      opciones: [
        'Porque era más barato',
        'Porque aislaba mejor y se pudría menos',
        'Porque daba buen olor al hielo',
        'Porque la paja escaseaba',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuánto bajaron las pérdidas durante el transporte gracias a sus mejoras?',
      opciones: ['Del 50 % al 18 %', 'Del 55 % al 18 %', 'Del 55 % al 8 %', 'Del 18 % al 5 %'],
      correcta: 1,
    },
    {
      enunciado: '¿Qué cambio permitió el ferrocarril en el tiempo de transporte a la capital provincial?',
      opciones: ['De nueve a tres horas', 'De doce a seis horas', 'De tres a una hora', 'De nueve a seis horas'],
      correcta: 0,
    },
    {
      enunciado: '¿Por qué la prensa describió a Fermín como benefactor y como especulador a la vez?',
      opciones: [
        'Porque regaló hielo a todos y luego dejó de hacerlo',
        'Porque vendió al hospital a precio de coste y subió mucho el precio a cafés y particulares',
        'Porque donó dinero al hospital pero cerró pozos',
        'Porque bajó los precios en la sierra y los subió en la capital',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué amenaza advirtió Rosario que su padre había subestimado?',
      opciones: [
        'La competencia de otros pozos de nieve',
        'Las epidemias en Almadía',
        'Las máquinas para fabricar hielo artificial',
        'El encarecimiento del ferrocarril',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿En qué año entró en funcionamiento la fábrica de hielo artificial?',
      opciones: ['1880', '1884', '1893', '1911'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué hizo Rosario con los arrieros y pozeros al cerrar los pozos?',
      opciones: [
        'Los despidió con una indemnización',
        'Les ofreció empleo en la nueva planta o en la distribución urbana',
        'Les vendió los pozos',
        'Los envió a trabajar al ferrocarril',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué el texto dice que la casa Ardanaz «paradójicamente» perdió su ventaja?',
      opciones: [
        'Porque la fábrica produjo menos que los pozos',
        'Porque, al volverse el hielo barato y fácil de fabricar, cualquiera con capital podía competir',
        'Porque los cerveceros les robaron la técnica',
        'Porque la nieve de Urbión se acabó',
      ],
      correcta: 1,
    },
  ],
}
