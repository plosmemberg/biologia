/* Introducción a la Biología · Ciclo de Iniciación a los Estudios Universitarios, Escuela de Tecnología Médica (UNC).
   Cuatro unidades (zonas); cada una se carga desde su archivo content/zonaN.js. */
var CURSO = window.CURSO = {
  version: '1.0.0',
  app: {
    id: 'biologia-estudio',
    nombre: 'Biología',
    corto: 'Biología',
    materia: 'Introducción a la Biología',
    descripcion: 'Estudiá Introducción a la Biología con el mapa conceptual a la vista: leés, respondés y se encienden los conceptos.',
    nota: 'Contenido: Guía para el Ciclo de Iniciación a los Estudios Universitarios, Escuela de Tecnología Médica (UNC), módulo Introducción a la Biología, págs. 363 a 483.'
  },
  autores: {
    pasteur: { name: 'Louis Pasteur', short: 'Pasteur' },
    lamarck: { name: 'Jean Baptiste Lamarck', short: 'Lamarck' },
    oparin: { name: 'A. I. Oparin', short: 'Oparin' },
    darwin: { name: 'Charles Darwin', short: 'Darwin' },
    schwann: { name: 'Schwann y Virchow', short: 'Schwann y Virchow' },
    watson: { name: 'Watson y Crick', short: 'Watson y Crick' },
    linneo: { name: 'Carlos Linneo', short: 'Linneo' },
    singer: { name: 'Singer y Nicholson', short: 'Singer y Nicholson' }
  },
  zonas: [
    { id: 'z1', num: 1, file: 'content/zona1.js', title: '¿Qué es la vida y de qué está hecha?', idea: 'La vida viene de la vida y evolucionó; todos los seres vivos comparten las mismas características y la misma química, con el ADN como guardián de la herencia.' },
    { id: 'z2', num: 2, file: 'content/zona2.js', title: '¿Cómo es una célula y cómo funciona?', idea: 'La célula es la unidad de la vida: una membrana que elige qué pasa, orgánulos con tareas repartidas y un metabolismo que obtiene energía y fabrica proteínas.' },
    { id: 'z3', num: 3, file: 'content/zona3.js', title: '¿Cómo se reproducen los seres vivos y sus células?', idea: 'Los organismos se reproducen de forma asexual o sexual; las células, por mitosis (copias iguales) o por meiosis (gametas con la mitad de los cromosomas).' },
    { id: 'z4', num: 4, file: 'content/zona4.js', title: '¿Cómo se organiza el cuerpo humano?', idea: 'Las células se especializan en tejidos, los tejidos forman órganos y estos, aparatos y sistemas que trabajan coordinados; la anatomía los describe con un lenguaje común.' }
  ],
  data: {},
  addZona: function (d) { this.data[d.id] = d; }
};
