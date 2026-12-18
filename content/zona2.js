/* Unidad 2 · ¿Cómo es una célula y cómo funciona? (págs. 423 a 446) · generado desde partes/ (no editar a mano) */
CURSO.addZona({
 "id": "z2",
 "temas": [
  {
   "id": "u2-tipos",
   "title": "Dos tipos de célula",
   "frase": "según su tipo",
   "idea": "Las procariotas no tienen núcleo ni orgánulos con membrana; las eucariotas sí, y entre ellas la vegetal y la animal se distinguen por la pared y la fotosíntesis.",
   "conceptos": [
    {
     "id": "procariota",
     "name": "Célula procariota",
     "d": "La que no presenta núcleo ni orgánulos membranosos: su ADN, circular y «desnudo», está en el nucleoide.",
     "ej": "Las bacterias y las cianobacterias son los únicos procariotas."
    },
    {
     "id": "nucleoide",
     "name": "Nucleoide",
     "d": "La región de la célula procariota donde se ubica su gran molécula circular de ADN bicatenario.",
     "ej": "Ese ADN es «desnudo»: no está unido a proteínas tipo histonas."
    },
    {
     "id": "fision-binaria",
     "name": "Fisión binaria",
     "d": "La forma en que se reproducen, generalmente, los procariotas.",
     "ej": "Otros procariotas producen esporas o se reproducen por gemación."
    },
    {
     "id": "eucariota",
     "name": "Célula eucariota",
     "d": "La que tiene su material genético dentro de un orgánulo membranoso, el núcleo; es mayor y con orgánulos más numerosos y complejos.",
     "ej": "Las células de las plantas, los hongos y los animales."
    },
    {
     "id": "vegetal-animal",
     "name": "Célula vegetal y animal",
     "d": "Dos células eucariotas: una tiene pared celular rígida y hace fotosíntesis; la otra no tiene pared ni hace fotosíntesis.",
     "ej": "La primera mide entre 20 y 30 µm y es poligonal; la segunda, entre 10 y 20 µm."
    }
   ],
   "boletin": [
    {
     "title": "La célula",
     "p": 423,
     "cards": [
      [
       "Hay células esféricas, planas, fusiformes, cúbicas, prismáticas… y de tamaños muy variados: una bacteria mide de 0,1 a 10 micras, y una célula nerviosa puede alcanzar varios metros de longitud.",
       "Todas tienen tres cosas en común:",
       {
        "ul": [
         "Están envueltas por una ==[[membrana-plasmatica|membrana plasmática]]==.",
         "En su interior ocurren las reacciones químicas de su ==metabolismo==.",
         "Contienen ==información hereditaria==, que dirige la actividad de la célula y pasa a la descendencia."
        ]
       },
       {
        "pregunta": {
         "v": "Solo las células eucariotas están envueltas por una membrana plasmática.",
         "ok": false,
         "fix": "Todas las células lo están, procariotas y eucariotas."
        }
       }
      ]
     ]
    },
    {
     "title": "Células procariotas",
     "p": 423,
     "cards": [
      [
       "Las **células procariotas** ==no presentan orgánulos membranosos==. Su material genético es una gran molécula circular de ADN bicatenario, ubicada en una región llamada ==**nucleoide**==. Es un ADN «desnudo»: no está unido a proteínas tipo histonas.",
       "==Los únicos procariotas son las bacterias y las cianobacterias== (algas verde-azules). Su membrana está rodeada por una [[pared-celular|pared celular]] externa, rígida o semirrígida, y algunos se mueven por medio de flagelos.",
       {
        "pregunta": {
         "c": "procariota",
         "q": "¿Qué organismos son procariotas?",
         "o": [
          "*Las bacterias y las cianobacterias",
          "Los hongos y las bacterias",
          "Los protozoarios"
         ],
         "x": "Son los únicos procariotas."
        }
       },
       {
        "pregunta": {
         "c": "nucleoide",
         "v": "El nucleoide es la región donde se ubica el ADN circular de los procariotas.",
         "ok": true,
         "x": "No está rodeado por una membrana: por eso no es un núcleo."
        }
       }
      ],
      [
       "Los procariotas ==se reproducen, generalmente, por fisión binaria==; otros producen esporas o se reproducen por gemación.",
       "En algunos puntos su membrana plasmática se invagina y forma el [[mesosoma|mesosoma]], relacionado con la división celular y la respiración. Tienen ribosomas, que sintetizan las proteínas. Pueden ser autótrofos, pero la mayoría de las bacterias son heterótrofas: obtienen la energía de compuestos orgánicos sintetizados por otros organismos.",
       {
        "pregunta": {
         "c": "fision-binaria",
         "q": "¿Cómo se reproducen, generalmente, los procariotas?",
         "o": [
          "*Por fisión binaria",
          "Por mitosis",
          "Por meiosis"
         ],
         "x": "Algunos producen esporas o geman."
        }
       }
      ]
     ]
    },
    {
     "title": "Células eucariotas",
     "p": 425,
     "cards": [
      [
       "En las **células eucariotas**, ==el material genético está dentro de un orgánulo membranoso: el núcleo==. Suelen ser más grandes que las procariotas, y sus orgánulos son más numerosos y complejos, a menudo encerrados por membranas. Su genoma tiene dos o más cromosomas.",
       "Los eucariotas son las plantas, los hongos y los animales: ==su principal característica es que tienen orgánulos membranosos==.",
       {
        "pregunta": {
         "c": "eucariota",
         "q": "¿Dónde está el material genético de una célula eucariota?",
         "o": [
          "*Dentro del núcleo",
          "En el nucleoide",
          "Suelto en el citoplasma"
         ],
         "x": "El núcleo es un orgánulo membranoso."
        }
       }
      ],
      [
       {
        "cmp": {
         "cols": [
          "Célula vegetal",
          "Célula animal"
         ],
         "rows": [
          [
           "Pared celular",
           "==Sí, rígida==",
           "==No tiene=="
          ],
          [
           "Tamaño",
           "Entre 20 y 30 µm",
           "Entre 10 y 20 µm"
          ],
          [
           "Forma",
           "Poligonal",
           "Variada"
          ],
          [
           "Fotosíntesis",
           "Sí",
           "==No la realiza=="
          ]
         ]
        }
       },
       "Toda célula intercambia energía mediante tres procesos: la fotosíntesis, la respiración celular y el trabajo celular. La excepción es la célula animal, que no realiza fotosíntesis. También las células de los hongos tienen pared celular.",
       {
        "pregunta": {
         "c": "vegetal-animal",
         "v": "La célula animal tiene pared celular, igual que la vegetal.",
         "ok": false,
         "fix": "Las células humanas y de animales carecen de pared celular."
        }
       }
      ]
     ]
    }
   ],
   "encuentros": [
    {
     "id": "u2t1-q1",
     "ty": "pregunta",
     "c": "procariota",
     "p": 423,
     "k": "procariota",
     "q": "¿Qué tipo de célula no presenta núcleo ni orgánulos membranosos?",
     "o": [
      "*Célula procariota",
      "Célula eucariota",
      "Célula vegetal y animal",
      "Virus"
     ],
     "x": "Su ADN está en el nucleoide."
    },
    {
     "id": "u2t1-q2",
     "ty": "pregunta",
     "c": "procariota",
     "p": 424,
     "k": "procariota",
     "q": "Las bacterias y las cianobacterias son los únicos organismos con un tipo de célula. ¿Cuál?",
     "o": [
      "*Célula procariota",
      "Célula eucariota",
      "Célula vegetal y animal",
      "Fisión binaria"
     ],
     "x": "Son los únicos procariotas."
    },
    {
     "id": "u2t1-q3",
     "ty": "pregunta",
     "c": "procariota",
     "p": 425,
     "k": "procariota",
     "q": "Su ADN es una molécula circular «desnuda», y su membrana forma el mesosoma. ¿Qué tipo de célula es?",
     "o": [
      "*Célula procariota",
      "Célula eucariota",
      "Célula vegetal y animal",
      "Virus"
     ],
     "x": "La procariota no tiene histonas ni núcleo."
    },
    {
     "id": "u2t1-q4",
     "ty": "pregunta",
     "c": "eucariota",
     "p": 423,
     "k": "eucariota",
     "q": "¿Qué tipo de célula tiene su material genético dentro de un núcleo?",
     "o": [
      "*Célula eucariota",
      "Célula procariota",
      "Nucleoide",
      "Fisión binaria"
     ],
     "x": "El núcleo es un orgánulo membranoso."
    },
    {
     "id": "u2t1-q5",
     "ty": "pregunta",
     "c": "eucariota",
     "p": 425,
     "k": "eucariota",
     "q": "Las células de las plantas, los hongos y los animales tienen orgánulos membranosos. ¿Qué tipo de célula son?",
     "o": [
      "*Célula eucariota",
      "Célula procariota",
      "Nucleoide",
      "Virus"
     ],
     "x": "Es su principal característica."
    },
    {
     "id": "u2t1-q6",
     "ty": "pregunta",
     "c": "eucariota",
     "p": 425,
     "k": "eucariota",
     "q": "Suele ser más grande que una bacteria y su genoma tiene dos o más cromosomas. ¿Qué tipo de célula es?",
     "o": [
      "*Célula eucariota",
      "Célula procariota",
      "Nucleoide",
      "Fisión binaria"
     ],
     "x": "Las procariotas tienen una sola molécula circular de ADN."
    },
    {
     "id": "u2t1-q7",
     "ty": "pregunta",
     "c": "vegetal-animal",
     "p": 425,
     "k": "pared-celular",
     "q": "¿Qué estructura rígida rodea a la célula vegetal y falta en la célula animal?",
     "o": [
      "*Pared celular",
      "Membrana plasmática",
      "Nucleoide",
      "Mesosoma"
     ],
     "x": "Las células de plantas y hongos tienen pared celular."
    },
    {
     "id": "u2t1-q8",
     "ty": "pregunta",
     "c": "vegetal-animal",
     "p": 423,
     "k": "vegetal-animal",
     "q": "Las dos son eucariotas, pero una tiene pared celular y hace fotosíntesis, y la otra no. ¿Qué par de células se compara así?",
     "o": [
      "*Célula vegetal y animal",
      "Célula procariota",
      "Nucleoide",
      "Fisión binaria"
     ],
     "x": "La vegetal y la animal."
    },
    {
     "id": "u2t1-q9",
     "ty": "pregunta",
     "c": "vegetal-animal",
     "p": 423,
     "k": "membrana-plasmatica",
     "q": "¿Qué envoltura tienen todas las células, tanto procariotas como eucariotas, vegetales o animales?",
     "o": [
      "*Membrana plasmática",
      "Pared celular",
      "Nucleoide",
      "Mesosoma"
     ],
     "x": "Todas están envueltas por una membrana plasmática."
    },
    {
     "id": "u2t1-o1",
     "ty": "pregunta",
     "c": "nucleoide",
     "p": 423,
     "q": "¿Qué es el nucleoide?",
     "o": [
      "*La región del procariota donde está su ADN",
      "Un núcleo pequeño con membrana",
      "Un orgánulo que fabrica proteínas"
     ],
     "x": "No tiene membrana que lo rodee."
    },
    {
     "id": "u2t1-o2",
     "ty": "pregunta",
     "c": "fision-binaria",
     "p": 425,
     "q": "¿Qué estructura de los procariotas se relaciona con la división celular y la respiración?",
     "o": [
      "*El mesosoma",
      "El nucleoide",
      "El flagelo"
     ],
     "x": "Es una invaginación de la membrana plasmática."
    },
    {
     "id": "u2t1-f1",
     "ty": "formulario",
     "c": "procariota",
     "p": 423,
     "titulo": "Dos tipos de célula",
     "text": "La {0} no tiene orgánulos membranosos: su ADN, circular y desnudo, está en el {1}. La {2}, en cambio, guarda su material genético en un núcleo.",
     "b": [
      [
       "*célula procariota",
       "célula vegetal",
       "célula animal"
      ],
      [
       "*nucleoide",
       "nucléolo",
       "mesosoma"
      ],
      [
       "*célula eucariota",
       "célula procariota",
       "bacteria"
      ]
     ],
     "x": "Procariota: nucleoide. Eucariota: núcleo.",
     "k": [
      "procariota",
      "nucleoide",
      "eucariota"
     ]
    },
    {
     "id": "u2t1-f2",
     "ty": "formulario",
     "c": "vegetal-animal",
     "p": 425,
     "titulo": "Vegetal y animal",
     "text": "Las células de plantas y hongos tienen {0}; las de animales, no. La célula animal tampoco realiza {1}.",
     "b": [
      [
       "*pared celular",
       "membrana plasmática",
       "núcleo"
      ],
      [
       "*fotosíntesis",
       "respiración celular",
       "trabajo celular"
      ]
     ],
     "x": "La célula vegetal tiene pared rígida y hace fotosíntesis.",
     "k": [
      "pared-celular",
      null
     ]
    },
    {
     "id": "u2t1-f3",
     "ty": "formulario",
     "c": "fision-binaria",
     "p": 425,
     "titulo": "Cómo se reproduce una bacteria",
     "text": "Los procariotas se reproducen, generalmente, por {0}. Su membrana plasmática se invagina y forma el {1}, relacionado con la división celular y la respiración.",
     "b": [
      [
       "*fisión binaria",
       "mitosis",
       "meiosis"
      ],
      [
       "*mesosoma",
       "nucleoide",
       "núcleo"
      ]
     ],
     "x": "Otros producen esporas o se reproducen por gemación.",
     "k": [
      "fision-binaria",
      "mesosoma"
     ]
    },
    {
     "id": "u2t1-a1",
     "ty": "afirmacion",
     "c": "procariota",
     "p": 425,
     "s": [
      "=Las células procariotas",
      "no presentan orgánulos membranosos",
      "y su ADN no está unido a proteínas tipo histonas."
     ],
     "x": "Por eso se dice que su ADN es «desnudo»."
    },
    {
     "id": "u2t1-a2",
     "ty": "afirmacion",
     "c": "procariota",
     "p": 424,
     "tipo": "dato",
     "s": [
      "=Los únicos procariotas",
      "*son las bacterias y los hongos."
     ],
     "fix": "Son las bacterias y las cianobacterias.",
     "x": "Los hongos son eucariotas."
    },
    {
     "id": "u2t1-a3",
     "ty": "afirmacion",
     "c": "eucariota",
     "p": 423,
     "tipo": "concepto",
     "s": [
      "=La célula que tiene su material genético dentro de un orgánulo membranoso llamado núcleo",
      "*es la procariota."
     ],
     "fix": "Es la eucariota.",
     "x": "La procariota lo tiene en el nucleoide, sin membrana.",
     "nivel": 2
    },
    {
     "id": "u2t1-a4",
     "ty": "afirmacion",
     "c": "eucariota",
     "p": 423,
     "s": [
      "=Las células eucariotas",
      "son generalmente de mayor tamaño que las procariotas",
      "y tienen orgánulos más numerosos y complejos."
     ],
     "x": "A menudo, encerrados por membranas."
    },
    {
     "id": "u2t1-a5",
     "ty": "afirmacion",
     "c": "vegetal-animal",
     "p": 425,
     "tipo": "dato",
     "s": [
      "=Entre las células eucariotas,",
      "las de plantas y hongos tienen pared celular",
      "*y las de animales también."
     ],
     "fix": "Las humanas y de animales carecen de pared celular.",
     "x": "Es una de las diferencias entre la célula vegetal y la animal."
    },
    {
     "id": "u2t1-a6",
     "ty": "afirmacion",
     "c": "vegetal-animal",
     "p": 425,
     "s": [
      "=De los tres procesos de intercambio de energía,",
      "la célula animal realiza la respiración celular y el trabajo celular,",
      "pero no la fotosíntesis."
     ],
     "x": "Es la excepción entre las células."
    },
    {
     "id": "u2t1-c1",
     "ty": "caso",
     "p": 424,
     "titulo": "Una célula pequeña",
     "text": "Al microscopio se ve una célula sin núcleo ni orgánulos con membrana, con pared y un flagelo.",
     "q": "¿Qué tipo de célula es?",
     "puerta": "procariota",
     "puertas": [
      "eucariota",
      "procariota",
      "fision-binaria"
     ],
     "x": "Célula procariota: sin orgánulos membranosos."
    },
    {
     "id": "u2t1-c2",
     "ty": "caso",
     "p": 425,
     "titulo": "Una célula de 15 micras",
     "text": "Tiene núcleo, mitocondrias y otros orgánulos membranosos, y no tiene pared celular.",
     "q": "¿Qué tipo de célula es?",
     "puerta": "eucariota",
     "puertas": [
      "procariota",
      "nucleoide",
      "eucariota"
     ],
     "x": "Célula eucariota (animal): con núcleo y orgánulos membranosos."
    },
    {
     "id": "u2t1-p1",
     "ty": "papeles",
     "c": "procariota",
     "p": 423,
     "tipo": "dato",
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Célula",
        "Procariota"
       ],
       [
        "Organismos",
        "Bacterias y cianobacterias"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "ADN",
        "Circular, bicatenario y «desnudo»"
       ],
       [
        "Dónde está",
        "*Dentro de un núcleo con membrana"
       ]
      ]
     },
     "fix": "Está en una región llamada nucleoide.",
     "x": "El material genético del procariota no está encerrado por membranas."
    },
    {
     "id": "u2t1-p2",
     "ty": "papeles",
     "c": "vegetal-animal",
     "p": 423,
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Célula",
        "Vegetal"
       ],
       [
        "Tamaño",
        "Entre 20 y 30 µm"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "Forma",
        "Poligonal"
       ],
       [
        "Pared celular",
        "Rígida"
       ]
      ]
     },
     "x": "La célula animal mide entre 10 y 20 µm y no tiene pared."
    },
    {
     "id": "u2t1-q10",
     "ty": "pregunta",
     "c": "eucariota",
     "p": 425,
     "k": "eucariota",
     "q": "Los protistas, los hongos, las plantas y los animales comparten un tipo de célula, con núcleo. ¿Cuál?",
     "o": [
      "*Célula eucariota",
      "Célula procariota",
      "Nucleoide",
      "Virus"
     ],
     "x": "Todos son eucariotas.",
     "reserva": true
    },
    {
     "id": "u2t1-c3",
     "ty": "caso",
     "p": 425,
     "titulo": "Una bacteria se divide",
     "text": "Copia su ADN circular y se parte en dos células.",
     "q": "¿Cómo se llama esa forma de reproducirse?",
     "puerta": "fision-binaria",
     "puertas": [
      "nucleoide",
      "fision-binaria",
      "eucariota"
     ],
     "x": "Fisión binaria: la reproducción habitual de los procariotas.",
     "reserva": true
    }
   ]
  },
  {
   "id": "u2-membrana",
   "title": "La membrana plasmática",
   "frase": "por su frontera",
   "idea": "Una bicapa de fosfolípidos con proteínas que deja pasar algunas sustancias sin gasto (transporte pasivo) y mueve otras gastando ATP (transporte activo, endocitosis y exocitosis).",
   "tramos": [
    {
     "title": "Estructura y transporte pasivo",
     "conceptos": [
      "mosaico",
      "prot-membrana",
      "dif-simple",
      "dif-facilitada",
      "osmosis",
      "dialisis"
     ]
    },
    {
     "title": "Transporte con gasto de energía",
     "conceptos": [
      "transp-activo",
      "potencial",
      "fagocitosis",
      "pinocitosis",
      "exocitosis"
     ]
    }
   ],
   "conceptos": [
    {
     "id": "mosaico",
     "name": "Mosaico fluido",
     "autor": "singer",
     "d": "Modelo de la membrana celular: una doble capa de fosfolípidos en la cual se insertan proteínas, que pueden desplazarse lateralmente.",
     "ej": "La fluidez se debe a los ácidos grasos no saturados; el colesterol le da consistencia."
    },
    {
     "id": "prot-membrana",
     "name": "Proteínas de membrana",
     "d": "Las integrales o intrínsecas atraviesan toda la bicapa; las periféricas o extrínsecas están adosadas por el lado externo o por el interno.",
     "ej": "Algunas glucoproteínas son antígenos, como los del grupo sanguíneo A-B-O."
    },
    {
     "id": "dif-simple",
     "name": "Difusión simple",
     "d": "Transporte pasivo: la sustancia atraviesa la membrana, que le es permeable, a favor de su gradiente.",
     "ej": "Así pasan el agua, el oxígeno y los lípidos pequeños."
    },
    {
     "id": "dif-facilitada",
     "name": "Difusión facilitada",
     "d": "Transporte pasivo que usa proteínas integrales transportadoras (permeasas o carriers), específicas para cada sustancia.",
     "ej": "Así entra la glucosa a las células musculares."
    },
    {
     "id": "osmosis",
     "name": "Ósmosis",
     "d": "La difusión en la que lo que atraviesa la membrana es el disolvente.",
     "ej": "El paso de agua a través de la membrana."
    },
    {
     "id": "dialisis",
     "name": "Diálisis",
     "d": "La difusión en la que lo que atraviesa la membrana es la sustancia disuelta (el soluto).",
     "ej": "Es la contracara de la ósmosis, donde difunde el disolvente."
    },
    {
     "id": "transp-activo",
     "name": "Transporte activo",
     "d": "El que gasta energía de la célula (ATP) para mover sustancias a través de la membrana.",
     "ej": "La bomba de sodio-potasio: por cada ATP expulsa tres Na+ y hace entrar dos K+."
    },
    {
     "id": "potencial",
     "name": "Potencial de membrana",
     "d": "La diferencia eléctrica entre las dos caras de la membrana, por la desigual distribución de los iones: la interna es electronegativa y la externa, electropositiva.",
     "ej": "En las neuronas, un estímulo invierte las cargas y así se transmite el impulso nervioso."
    },
    {
     "id": "fagocitosis",
     "name": "Fagocitosis",
     "d": "La endocitosis de sustancias sólidas.",
     "ej": "La célula envuelve una partícula sólida y la incorpora."
    },
    {
     "id": "pinocitosis",
     "name": "Pinocitosis",
     "d": "La endocitosis de líquidos o soluciones.",
     "ej": "La célula incorpora gotitas de una solución."
    },
    {
     "id": "exocitosis",
     "name": "Exocitosis",
     "d": "El transporte de materiales hacia el espacio extracelular: las vesículas se fusionan con la membrana plasmática y liberan su contenido afuera.",
     "ej": "Los gránulos de secreción, que llevan proteínas de exportación. Requiere calcio."
    }
   ],
   "boletin": [
    {
     "tramo": 1,
     "title": "La frontera de la célula",
     "p": 425,
     "cards": [
      [
       "La membrana plasmática ==separa el cambiante medio externo (extracelular) del relativamente constante medio interno (intracelular)==, y relaciona a la célula con el exterior. Es la frontera estructural y funcional de la célula.",
       "Tiene apenas 75 Å de espesor: solo se ve al microscopio electrónico. Está organizada sobre una matriz de sustancias grasas (==el 85 % son fosfolípidos==), es lipoproteica y tiene ==permeabilidad selectiva==.",
       {
        "pregunta": {
         "v": "La membrana plasmática solo se visualiza al microscopio electrónico.",
         "ok": true,
         "x": "Su espesor es de apenas 75 Å."
        }
       }
      ],
      [
       "Según el ==modelo en **mosaico fluido**, de Singer y Nicholson==, la membrana es ==una doble capa de fosfolípidos en la cual se insertan proteínas==.",
       {
        "ul": [
         "**Proteínas integrales o intrínsecas**: atraviesan totalmente la bicapa.",
         "**Proteínas periféricas o extrínsecas**: están adosadas por el lado externo o por el interno."
        ]
       },
       "Los glúcidos unidos a lípidos o proteínas sobresalen siempre hacia el exterior y forman el [[glicocalix|glicocálix]]. La fluidez de la bicapa se debe a los ácidos grasos no saturados: permite que lípidos y proteínas se desplacen lateralmente. El colesterol le da consistencia.",
       {
        "pregunta": {
         "c": "mosaico",
         "q": "Para el modelo en mosaico fluido, ¿qué es la membrana?",
         "o": [
          "*Una bicapa de fosfolípidos con proteínas insertadas",
          "Una capa rígida de celulosa",
          "Una sola capa de proteínas"
         ],
         "x": "Lo propusieron Singer y Nicholson."
        }
       },
       {
        "pregunta": {
         "c": "prot-membrana",
         "q": "¿Qué proteínas atraviesan totalmente la bicapa?",
         "o": [
          "*Las integrales o intrínsecas",
          "Las periféricas o extrínsecas",
          "Ninguna"
         ],
         "x": "Las periféricas están adosadas a una de las caras."
        }
       }
      ]
     ]
    },
    {
     "title": "Transporte pasivo",
     "p": 427,
     "cards": [
      [
       "La membrana mantiene el medio interno y regula el flujo de sustancias. Sus proteínas tienen función estructural, de permeabilidad, enzimática o de reconocimiento. Hay ==dos tipos de transporte, según el gasto de energía== y las concentraciones a ambos lados.",
       "El [[transp-pasivo|transporte pasivo]] no gasta energía: la sustancia se mueve a favor de su gradiente de concentración. En la **difusión simple**, ==la sustancia atraviesa la membrana, siempre que esta le sea permeable==. Así pasan el agua, el oxígeno y los lípidos pequeños.",
       {
        "pregunta": {
         "c": "dif-simple",
         "q": "¿Qué sustancias pasan por difusión simple?",
         "o": [
          "*El agua, el oxígeno y los lípidos pequeños",
          "La glucosa y el sodio hidratado",
          "Las bacterias"
         ],
         "x": "Atraviesan la membrana a favor de gradiente."
        }
       }
      ],
      [
       "Las moléculas de gran tamaño y las insolubles en lípidos no cruzan solas, aunque el gradiente las favorezca. La **difusión facilitada** ==usa proteínas integrales transportadoras, las permeasas o carriers==. Son específicas: hay una permeasa distinta para cada sustancia.",
       {
        "kase": {
         "name": "La glucosa",
         "meta": "Ejemplo del apunte",
         "text": "Así ingresa la molécula de glucosa al interior de las células musculares."
        }
       },
       {
        "pregunta": {
         "c": "dif-facilitada",
         "v": "La difusión facilitada usa proteínas transportadoras específicas, llamadas permeasas o carriers.",
         "ok": true,
         "x": "Sigue siendo transporte pasivo: a favor de gradiente."
        }
       }
      ],
      [
       "Según qué sea lo que difunde:",
       {
        "rows": [
         {
          "a": "Ósmosis",
          "c": "==Difunde el disolvente.=="
         },
         {
          "a": "Diálisis",
          "c": "==Difunde la sustancia disuelta (el soluto).=="
         }
        ]
       },
       {
        "pregunta": {
         "c": "osmosis",
         "q": "¿Qué difunde en la ósmosis?",
         "o": [
          "*El disolvente",
          "El soluto",
          "Las proteínas"
         ],
         "x": "Si difunde el soluto, es diálisis."
        }
       },
       {
        "pregunta": {
         "c": "dialisis",
         "v": "En la diálisis difunde el disolvente.",
         "ok": false,
         "fix": "Difunde el soluto; el disolvente difunde en la ósmosis."
        }
       }
      ]
     ]
    },
    {
     "tramo": 2,
     "title": "Transporte activo",
     "p": 428,
     "cards": [
      [
       "En el **transporte activo**, ==la célula trabaja y gasta energía==. El catión Na+ tiende a entrar a la célula y el K+, a salir; la célula trabaja para sacar Na+ y hacer entrar K+. Ese mecanismo es la [[bomba-na-k|bomba de sodio-potasio]].",
       "==Por cada ATP que se degrada, expulsa 3 Na+ y hace entrar 2 K+.== La bomba genera una diferencia de potencial eléctrico, necesaria para distintos procesos biológicos.",
       {
        "pregunta": {
         "c": "transp-activo",
         "q": "¿Qué hace la bomba de sodio-potasio por cada ATP?",
         "o": [
          "*Expulsa 3 Na+ y hace entrar 2 K+",
          "Hace entrar 3 Na+ y expulsa 2 K+",
          "Expulsa 2 Na+ y hace entrar 3 K+"
         ],
         "x": "Es transporte activo: gasta ATP."
        }
       }
      ],
      [
       "Las distintas concentraciones de iones a ambos lados de la membrana determinan un **potencial de membrana**: ==la superficie interna es electronegativa y la externa, electropositiva==.",
       "En las neuronas, cuando reciben un estímulo externo, las cargas se invierten para que pueda transmitirse el impulso nervioso.",
       {
        "pregunta": {
         "c": "potencial",
         "v": "En reposo, la superficie interna de la membrana es electropositiva.",
         "ok": false,
         "fix": "Es electronegativa; la externa es electropositiva."
        }
       }
      ]
     ]
    },
    {
     "title": "Endocitosis y exocitosis",
     "p": 428,
     "cards": [
      [
       "La [[endocitosis|endocitosis]] es la ==incorporación de materiales de mayor tamaño==:",
       {
        "rows": [
         {
          "a": "Fagocitosis",
          "c": "==Sustancias sólidas.=="
         },
         {
          "a": "Pinocitosis",
          "c": "==Líquidos o soluciones.=="
         }
        ]
       },
       {
        "pregunta": {
         "c": "fagocitosis",
         "q": "¿Qué incorpora la célula por fagocitosis?",
         "o": [
          "*Sustancias sólidas",
          "Líquidos",
          "Iones sueltos"
         ],
         "x": "La de líquidos es la pinocitosis."
        }
       },
       {
        "pregunta": {
         "c": "pinocitosis",
         "q": "¿Qué incorpora la célula por pinocitosis?",
         "o": [
          "*Líquidos o soluciones",
          "Sustancias sólidas",
          "Gases"
         ],
         "x": "La de sólidos es la fagocitosis."
        }
       }
      ],
      [
       "En la **exocitosis**, la célula ==transporta materiales al espacio extracelular==: vesículas cargadas con desechos, o con materiales útiles para otras células, se fusionan con la membrana plasmática y liberan su contenido en el exterior. Un ejemplo son los gránulos de secreción, que llevan proteínas de exportación.",
       "La fagocitosis, la pinocitosis y la exocitosis gastan ATP, porque implican movimientos de la superficie celular. ==Solo la exocitosis requiere calcio.==",
       {
        "pregunta": {
         "c": "exocitosis",
         "q": "¿Hacia dónde van los materiales en la exocitosis?",
         "o": [
          "*Hacia el espacio extracelular",
          "Hacia el núcleo",
          "Hacia el interior de la célula"
         ],
         "x": "Las vesículas se fusionan con la membrana y liberan su contenido afuera."
        }
       }
      ]
     ]
    }
   ],
   "encuentros": [
    {
     "id": "u2t2-q1",
     "ty": "pregunta",
     "c": "mosaico",
     "p": 426,
     "k": "mosaico",
     "q": "¿Qué modelo describe a la membrana celular como una doble capa de fosfolípidos en la que se insertan proteínas?",
     "o": [
      "*Mosaico fluido",
      "Transporte activo",
      "Potencial de membrana",
      "Ósmosis"
     ],
     "x": "Es el modelo de Singer y Nicholson."
    },
    {
     "id": "u2t2-q2",
     "ty": "pregunta",
     "c": "mosaico",
     "p": 426,
     "k": "mosaico",
     "q": "En la membrana, los lípidos y las proteínas pueden desplazarse lateralmente. ¿Qué modelo lo explica?",
     "o": [
      "*Mosaico fluido",
      "Potencial de membrana",
      "Difusión facilitada",
      "Transporte activo"
     ],
     "x": "La fluidez se debe a los ácidos grasos no saturados."
    },
    {
     "id": "u2t2-q3",
     "ty": "pregunta",
     "c": "mosaico",
     "p": 426,
     "k": "mosaico",
     "q": "Una «solución bidimensional de fosfolípidos con proteínas»: ¿con qué nombre se conoce este modelo de membrana?",
     "o": [
      "*Mosaico fluido",
      "Difusión simple",
      "Potencial de membrana",
      "Exocitosis"
     ],
     "x": "Mosaico por las proteínas; fluido por su movimiento."
    },
    {
     "id": "u2t2-q4",
     "ty": "pregunta",
     "c": "dif-simple",
     "p": 427,
     "k": "dif-simple",
     "q": "¿Cómo se llama el paso de una sustancia a través de la membrana, a favor de su gradiente y sin ayuda de proteínas?",
     "o": [
      "*Difusión simple",
      "Difusión facilitada",
      "Transporte activo",
      "Pinocitosis"
     ],
     "x": "La membrana tiene que ser permeable a esa sustancia."
    },
    {
     "id": "u2t2-q5",
     "ty": "pregunta",
     "c": "dif-simple",
     "p": 427,
     "k": "dif-simple",
     "q": "El oxígeno y los lípidos pequeños atraviesan la membrana directamente, a favor de gradiente. ¿Qué transporte es?",
     "o": [
      "*Difusión simple",
      "Difusión facilitada",
      "Transporte activo",
      "Fagocitosis"
     ],
     "x": "También el agua pasa así."
    },
    {
     "id": "u2t2-q6",
     "ty": "pregunta",
     "c": "dif-simple",
     "p": 427,
     "k": "dif-simple",
     "q": "Es un transporte pasivo que no necesita permeasas: la sustancia cruza sola. ¿Cuál es?",
     "o": [
      "*Difusión simple",
      "Difusión facilitada",
      "Transporte activo",
      "Exocitosis"
     ],
     "x": "La facilitada sí necesita un transportador."
    },
    {
     "id": "u2t2-q7",
     "ty": "pregunta",
     "c": "dif-simple",
     "p": 427,
     "k": "transp-pasivo",
     "q": "La difusión simple, la difusión facilitada y la ósmosis no gastan energía. ¿Qué tipo de transporte son?",
     "o": [
      "*Transporte pasivo",
      "Transporte activo",
      "Endocitosis",
      "Exocitosis"
     ],
     "x": "En el transporte pasivo la sustancia va a favor de su gradiente."
    },
    {
     "id": "u2t2-q8",
     "ty": "pregunta",
     "c": "dif-facilitada",
     "p": 427,
     "k": "dif-facilitada",
     "q": "¿Qué transporte pasivo usa proteínas integrales transportadoras, llamadas permeasas o carriers?",
     "o": [
      "*Difusión facilitada",
      "Difusión simple",
      "Transporte activo",
      "Ósmosis"
     ],
     "x": "Hay una permeasa distinta para cada sustancia."
    },
    {
     "id": "u2t2-q9",
     "ty": "pregunta",
     "c": "dif-facilitada",
     "p": 427,
     "k": "dif-facilitada",
     "q": "La glucosa entra a las células musculares a favor de gradiente, pero con la ayuda de una proteína específica. ¿Qué transporte es?",
     "o": [
      "*Difusión facilitada",
      "Difusión simple",
      "Transporte activo",
      "Pinocitosis"
     ],
     "x": "Es el ejemplo del apunte."
    },
    {
     "id": "u2t2-q10",
     "ty": "pregunta",
     "c": "dif-facilitada",
     "p": 427,
     "k": "dif-facilitada",
     "q": "No gasta energía, pero la sustancia no puede cruzar sola la membrana: necesita un transportador. ¿Qué transporte es?",
     "o": [
      "*Difusión facilitada",
      "Difusión simple",
      "Transporte activo",
      "Exocitosis"
     ],
     "x": "Pasivo, pero con carrier."
    },
    {
     "id": "u2t2-q11",
     "ty": "pregunta",
     "c": "osmosis",
     "p": 427,
     "k": "osmosis",
     "q": "¿Cómo se llama la difusión cuando lo que atraviesa la membrana es el disolvente?",
     "o": [
      "*Ósmosis",
      "Diálisis",
      "Pinocitosis",
      "Exocitosis"
     ],
     "x": "Si pasa el soluto, es diálisis."
    },
    {
     "id": "u2t2-q12",
     "ty": "pregunta",
     "c": "osmosis",
     "p": 427,
     "k": "osmosis",
     "q": "El agua, que es el disolvente, pasa de un lado al otro de una membrana sin gasto de energía. ¿Qué proceso es?",
     "o": [
      "*Ósmosis",
      "Diálisis",
      "Pinocitosis",
      "Transporte activo"
     ],
     "x": "Ósmosis: difunde el disolvente."
    },
    {
     "id": "u2t2-q13",
     "ty": "pregunta",
     "c": "osmosis",
     "p": 427,
     "k": "osmosis",
     "q": "En la diálisis difunde el soluto. ¿En qué proceso difunde, en cambio, el disolvente?",
     "o": [
      "*Ósmosis",
      "Fagocitosis",
      "Pinocitosis",
      "Exocitosis"
     ],
     "x": "Ósmosis y diálisis se distinguen por lo que difunde."
    },
    {
     "id": "u2t2-q14",
     "ty": "pregunta",
     "c": "transp-activo",
     "p": 428,
     "k": "transp-activo",
     "q": "¿Qué transporte a través de la membrana gasta energía de la célula, en forma de ATP?",
     "o": [
      "*Transporte activo",
      "Difusión simple",
      "Difusión facilitada",
      "Ósmosis"
     ],
     "x": "La célula «trabaja» para mover las sustancias."
    },
    {
     "id": "u2t2-q15",
     "ty": "pregunta",
     "c": "transp-activo",
     "p": 428,
     "k": "transp-activo",
     "q": "La célula degrada ATP para sacar sodio y hacer entrar potasio. ¿Qué tipo de transporte es?",
     "o": [
      "*Transporte activo",
      "Difusión facilitada",
      "Ósmosis",
      "Difusión simple"
     ],
     "x": "Es lo que hace la bomba de sodio-potasio."
    },
    {
     "id": "u2t2-q16",
     "ty": "pregunta",
     "c": "transp-activo",
     "p": 428,
     "k": "transp-activo",
     "q": "La difusión ocurre sola. ¿Qué transporte, en cambio, obliga a la célula a trabajar para mover los iones?",
     "o": [
      "*Transporte activo",
      "Difusión simple",
      "Diálisis",
      "Difusión facilitada"
     ],
     "x": "Activo: con gasto de energía."
    },
    {
     "id": "u2t2-q17",
     "ty": "pregunta",
     "c": "transp-activo",
     "p": 428,
     "k": "bomba-na-k",
     "q": "¿Qué mecanismo expulsa tres iones sodio y hace entrar dos de potasio por cada ATP?",
     "o": [
      "*Bomba de sodio-potasio",
      "Mosaico fluido",
      "Difusión facilitada",
      "Potencial de membrana"
     ],
     "x": "Genera una diferencia de potencial eléctrico."
    },
    {
     "id": "u2t2-q18",
     "ty": "pregunta",
     "c": "fagocitosis",
     "p": 428,
     "k": "fagocitosis",
     "q": "¿Cómo se llama la endocitosis de sustancias sólidas?",
     "o": [
      "*Fagocitosis",
      "Pinocitosis",
      "Exocitosis",
      "Ósmosis"
     ],
     "x": "Fago: comer."
    },
    {
     "id": "u2t2-q19",
     "ty": "pregunta",
     "c": "fagocitosis",
     "p": 428,
     "k": "fagocitosis",
     "q": "Una célula incorpora una partícula sólida de gran tamaño. ¿Qué proceso es?",
     "o": [
      "*Fagocitosis",
      "Pinocitosis",
      "Exocitosis",
      "Difusión facilitada"
     ],
     "x": "La endocitosis de sólidos."
    },
    {
     "id": "u2t2-q20",
     "ty": "pregunta",
     "c": "fagocitosis",
     "p": 428,
     "k": "fagocitosis",
     "q": "La pinocitosis incorpora líquidos. ¿Qué tipo de endocitosis incorpora sólidos?",
     "o": [
      "*Fagocitosis",
      "Exocitosis",
      "Ósmosis",
      "Diálisis"
     ],
     "x": "Las dos son formas de endocitosis."
    },
    {
     "id": "u2t2-q21",
     "ty": "pregunta",
     "c": "fagocitosis",
     "p": 428,
     "k": "endocitosis",
     "q": "¿Cómo se llama, en general, la incorporación a la célula de materiales de mayor tamaño, sean sólidos o líquidos?",
     "o": [
      "*Endocitosis",
      "Exocitosis",
      "Ósmosis",
      "Diálisis"
     ],
     "x": "Incluye la fagocitosis y la pinocitosis."
    },
    {
     "id": "u2t2-q22",
     "ty": "pregunta",
     "c": "pinocitosis",
     "p": 428,
     "k": "pinocitosis",
     "q": "¿Cómo se llama la endocitosis de líquidos o soluciones?",
     "o": [
      "*Pinocitosis",
      "Fagocitosis",
      "Exocitosis",
      "Ósmosis"
     ],
     "x": "Pino: beber."
    },
    {
     "id": "u2t2-q23",
     "ty": "pregunta",
     "c": "pinocitosis",
     "p": 428,
     "k": "pinocitosis",
     "q": "Una célula incorpora gotitas de una solución. ¿Qué proceso es?",
     "o": [
      "*Pinocitosis",
      "Fagocitosis",
      "Exocitosis",
      "Diálisis"
     ],
     "x": "La endocitosis de líquidos."
    },
    {
     "id": "u2t2-q24",
     "ty": "pregunta",
     "c": "pinocitosis",
     "p": 428,
     "k": "pinocitosis",
     "q": "La fagocitosis incorpora sólidos. ¿Qué tipo de endocitosis incorpora líquidos?",
     "o": [
      "*Pinocitosis",
      "Exocitosis",
      "Ósmosis",
      "Diálisis"
     ],
     "x": "Fagocitosis: sólidos. Pinocitosis: líquidos."
    },
    {
     "id": "u2t2-q25",
     "ty": "pregunta",
     "c": "exocitosis",
     "p": 429,
     "k": "exocitosis",
     "q": "¿Cómo se llama el transporte de materiales hacia el espacio extracelular, por vesículas que se fusionan con la membrana?",
     "o": [
      "*Exocitosis",
      "Fagocitosis",
      "Pinocitosis",
      "Ósmosis"
     ],
     "x": "Libera desechos o materiales útiles para otras células."
    },
    {
     "id": "u2t2-q26",
     "ty": "pregunta",
     "c": "exocitosis",
     "p": 429,
     "k": "exocitosis",
     "q": "Los gránulos de secreción llevan proteínas de exportación y liberan su contenido afuera de la célula. ¿Por qué proceso?",
     "o": [
      "*Exocitosis",
      "Fagocitosis",
      "Pinocitosis",
      "Difusión simple"
     ],
     "x": "Es el ejemplo de material exocitado."
    },
    {
     "id": "u2t2-q27",
     "ty": "pregunta",
     "c": "exocitosis",
     "p": 429,
     "k": "exocitosis",
     "q": "Gasta ATP, como la fagocitosis y la pinocitosis, pero es el único de los tres que requiere calcio. ¿Qué proceso es?",
     "o": [
      "*Exocitosis",
      "Difusión facilitada",
      "Ósmosis",
      "Diálisis"
     ],
     "x": "Solo la exocitosis requiere Ca++."
    },
    {
     "id": "u2t2-o1",
     "ty": "pregunta",
     "c": "prot-membrana",
     "p": 426,
     "q": "¿Dónde están las proteínas periféricas o extrínsecas de la membrana?",
     "o": [
      "*Adosadas a una de sus caras",
      "Atravesando toda la bicapa",
      "Sueltas en el citoplasma"
     ],
     "x": "Las que atraviesan la bicapa son las integrales."
    },
    {
     "id": "u2t2-o2",
     "ty": "pregunta",
     "c": "dialisis",
     "p": 427,
     "q": "¿Qué difunde en la diálisis?",
     "o": [
      "*El soluto",
      "El disolvente",
      "Las vesículas"
     ],
     "x": "En la ósmosis difunde el disolvente."
    },
    {
     "id": "u2t2-o3",
     "ty": "pregunta",
     "c": "potencial",
     "p": 428,
     "q": "¿Qué pasa con las cargas de la membrana de una neurona cuando recibe un estímulo?",
     "o": [
      "*Se invierten",
      "Desaparecen",
      "No cambian"
     ],
     "x": "Así se transmite el impulso nervioso."
    },
    {
     "id": "u2t2-f1",
     "ty": "formulario",
     "c": "mosaico",
     "p": 426,
     "titulo": "El modelo de membrana",
     "text": "Según el modelo de {0}, la membrana es una doble capa de {1} en la que se insertan {2}.",
     "b": [
      [
       "*mosaico fluido",
       "transporte activo",
       "potencial de membrana"
      ],
      [
       "*fosfolípidos",
       "polisacáridos",
       "esteroides"
      ],
      [
       "*proteínas",
       "nucleótidos",
       "vitaminas"
      ]
     ],
     "x": "El 85 % de las sustancias grasas de la membrana son fosfolípidos.",
     "k": [
      "mosaico",
      "fosfolipidos",
      "proteinas"
     ]
    },
    {
     "id": "u2t2-f2",
     "ty": "formulario",
     "c": "dif-facilitada",
     "p": 427,
     "titulo": "Dos difusiones",
     "text": "En la {0}, la sustancia cruza la membrana a favor de gradiente y sin ayuda; en la {1}, necesita una proteína transportadora o {2}.",
     "b": [
      [
       "*difusión simple",
       "difusión facilitada",
       "pinocitosis"
      ],
      [
       "*difusión facilitada",
       "difusión simple",
       "exocitosis"
      ],
      [
       "*permeasa",
       "enzima",
       "hormona"
      ]
     ],
     "x": "Las dos son transporte pasivo.",
     "k": [
      "dif-simple",
      "dif-facilitada",
      null
     ]
    },
    {
     "id": "u2t2-f3",
     "ty": "formulario",
     "c": "transp-activo",
     "p": 428,
     "titulo": "Con gasto de ATP",
     "text": "El {0} gasta ATP. Un ejemplo es la {1}, que expulsa {2} iones sodio y hace entrar dos de potasio.",
     "b": [
      [
       "*transporte activo",
       "transporte pasivo",
       "mosaico fluido"
      ],
      [
       "*bomba de sodio-potasio",
       "difusión facilitada",
       "ósmosis"
      ],
      [
       "*tres",
       "dos",
       "cinco"
      ]
     ],
     "x": "Por cada ATP: salen 3 Na+ y entran 2 K+.",
     "k": [
      "transp-activo",
      "bomba-na-k",
      null
     ]
    },
    {
     "id": "u2t2-f4",
     "ty": "formulario",
     "c": "fagocitosis",
     "p": 428,
     "titulo": "Entrar y salir",
     "text": "La endocitosis de sólidos es la {0}; la de líquidos, la {1}. La salida de materiales al espacio extracelular es la {2}.",
     "b": [
      [
       "*fagocitosis",
       "pinocitosis",
       "ósmosis"
      ],
      [
       "*pinocitosis",
       "fagocitosis",
       "diálisis"
      ],
      [
       "*exocitosis",
       "endocitosis",
       "difusión simple"
      ]
     ],
     "x": "Las tres gastan ATP.",
     "k": [
      "fagocitosis",
      "pinocitosis",
      "exocitosis"
     ]
    },
    {
     "id": "u2t2-a1",
     "ty": "afirmacion",
     "c": "mosaico",
     "p": 426,
     "s": [
      "=Según Singer y Nicholson, la membrana celular",
      "es una doble capa de fosfolípidos",
      "en la cual se insertan proteínas."
     ],
     "x": "Es el modelo en mosaico fluido."
    },
    {
     "id": "u2t2-a2",
     "ty": "afirmacion",
     "c": "mosaico",
     "p": 426,
     "tipo": "firma",
     "s": [
      "=El modelo en mosaico fluido de la membrana celular",
      "*fue propuesto por Watson y Crick."
     ],
     "fix": "Lo propusieron Singer y Nicholson.",
     "x": "Watson y Crick propusieron la doble hélice del ADN."
    },
    {
     "id": "u2t2-a3",
     "ty": "afirmacion",
     "c": "prot-membrana",
     "p": 426,
     "tipo": "dato",
     "s": [
      "=En la membrana, las proteínas periféricas o extrínsecas",
      "*atraviesan totalmente la bicapa de fosfolípidos."
     ],
     "fix": "Están adosadas por el lado externo o por el interno.",
     "x": "Las que atraviesan la bicapa son las integrales o intrínsecas.",
     "nivel": 2
    },
    {
     "id": "u2t2-a4",
     "ty": "afirmacion",
     "c": "dif-simple",
     "p": 427,
     "s": [
      "=En la difusión simple,",
      "la sustancia atraviesa la membrana a favor de gradiente,",
      "como lo hacen el agua, el oxígeno y los lípidos pequeños."
     ],
     "x": "No gasta energía ni usa transportadores."
    },
    {
     "id": "u2t2-a5",
     "ty": "afirmacion",
     "c": "dif-facilitada",
     "p": 427,
     "tipo": "concepto",
     "s": [
      "=El transporte pasivo que usa permeasas o carriers específicos, como el de la glucosa en las células musculares,",
      "*es la difusión simple."
     ],
     "fix": "Es la difusión facilitada.",
     "x": "En la simple, la sustancia cruza sin transportador.",
     "nivel": 2
    },
    {
     "id": "u2t2-a6",
     "ty": "afirmacion",
     "c": "osmosis",
     "p": 427,
     "tipo": "dato",
     "s": [
      "=En la ósmosis,",
      "*la sustancia que difunde es el soluto."
     ],
     "fix": "Difunde el disolvente.",
     "x": "Si difunde el soluto, es diálisis."
    },
    {
     "id": "u2t2-a7",
     "ty": "afirmacion",
     "c": "transp-activo",
     "p": 428,
     "s": [
      "=La bomba de sodio-potasio,",
      "por cada ATP que se degrada,",
      "expulsa tres iones sodio y hace entrar dos de potasio."
     ],
     "x": "Es transporte activo."
    },
    {
     "id": "u2t2-a8",
     "ty": "afirmacion",
     "c": "transp-activo",
     "p": 428,
     "tipo": "dato",
     "s": [
      "=La bomba de sodio-potasio",
      "*hace entrar sodio a la célula y saca potasio."
     ],
     "fix": "Al revés: saca sodio y hace entrar potasio.",
     "x": "El sodio tiende a entrar y el potasio a salir; la bomba trabaja en contra.",
     "nivel": 2
    },
    {
     "id": "u2t2-a9",
     "ty": "afirmacion",
     "c": "fagocitosis",
     "p": 428,
     "s": [
      "=La incorporación de sustancias sólidas a la célula",
      "es la fagocitosis."
     ],
     "x": "Es un tipo de endocitosis."
    },
    {
     "id": "u2t2-a10",
     "ty": "afirmacion",
     "c": "pinocitosis",
     "p": 428,
     "tipo": "concepto",
     "s": [
      "=La incorporación de líquidos o soluciones a la célula",
      "*es la fagocitosis."
     ],
     "fix": "Es la pinocitosis.",
     "x": "La fagocitosis incorpora sólidos."
    },
    {
     "id": "u2t2-a11",
     "ty": "afirmacion",
     "c": "exocitosis",
     "p": 429,
     "s": [
      "=La fagocitosis, la pinocitosis y la exocitosis gastan ATP,",
      "pero solo la exocitosis",
      "requiere la presencia de calcio."
     ],
     "x": "Gastan ATP porque mueven la superficie celular."
    },
    {
     "id": "u2t2-a12",
     "ty": "afirmacion",
     "c": "exocitosis",
     "p": 429,
     "tipo": "dato",
     "s": [
      "=En la exocitosis,",
      "las vesículas se fusionan con la membrana plasmática",
      "*y liberan su contenido dentro del citoplasma."
     ],
     "fix": "Lo liberan en el exterior de la célula.",
     "x": "Exo: hacia afuera."
    },
    {
     "id": "u2t2-c1",
     "ty": "caso",
     "p": 427,
     "titulo": "Glucosa para el músculo",
     "text": "Afuera de la célula muscular hay más glucosa que adentro, pero la molécula no puede cruzar sola. Entra unida a una proteína transportadora específica, sin gasto de energía.",
     "q": "¿Qué transporte es?",
     "puerta": "dif-facilitada",
     "puertas": [
      "dif-simple",
      "dif-facilitada",
      "transp-activo"
     ],
     "x": "Difusión facilitada: a favor de gradiente, con una permeasa."
    },
    {
     "id": "u2t2-c2",
     "ty": "caso",
     "p": 428,
     "titulo": "Una neurona en reposo",
     "text": "Gasta ATP todo el tiempo para sacar sodio y hacer entrar potasio, aunque los iones tienden a moverse al revés.",
     "q": "¿Qué transporte es?",
     "puerta": "transp-activo",
     "puertas": [
      "dif-facilitada",
      "osmosis",
      "transp-activo"
     ],
     "x": "Transporte activo: la bomba de sodio-potasio."
    },
    {
     "id": "u2t2-c3",
     "ty": "caso",
     "p": 429,
     "titulo": "Una célula que secreta",
     "text": "Empaqueta una proteína en vesículas, que se fusionan con la membrana plasmática y la liberan afuera.",
     "q": "¿Qué proceso es?",
     "puerta": "exocitosis",
     "puertas": [
      "fagocitosis",
      "exocitosis",
      "pinocitosis"
     ],
     "x": "Exocitosis: transporte hacia el espacio extracelular."
    },
    {
     "id": "u2t2-p1",
     "ty": "papeles",
     "c": "transp-activo",
     "p": 428,
     "tipo": "dato",
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Mecanismo",
        "Bomba de sodio-potasio"
       ],
       [
        "Tipo",
        "Transporte activo"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "Energía",
        "*No gasta ATP"
       ],
       [
        "Movimiento",
        "Saca sodio y hace entrar potasio"
       ]
      ]
     },
     "fix": "Gasta ATP: es transporte activo.",
     "x": "Por cada ATP expulsa 3 Na+ y hace entrar 2 K+."
    },
    {
     "id": "u2t2-p2",
     "ty": "papeles",
     "c": "osmosis",
     "p": 427,
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Proceso",
        "Ósmosis"
       ],
       [
        "Tipo",
        "Transporte pasivo"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "Qué difunde",
        "El disolvente"
       ],
       [
        "Si difunde el soluto",
        "Es diálisis"
       ]
      ]
     },
     "x": "Ósmosis: disolvente. Diálisis: soluto."
    },
    {
     "id": "u2t2-q28",
     "ty": "pregunta",
     "c": "mosaico",
     "p": 426,
     "k": "mosaico",
     "q": "Fosfolípidos que se mueven de costado y proteínas insertadas como piezas. ¿Qué modelo de membrana es?",
     "o": [
      "*Mosaico fluido",
      "Transporte activo",
      "Potencial de membrana",
      "Difusión simple"
     ],
     "x": "El modelo en mosaico fluido.",
     "reserva": true
    },
    {
     "id": "u2t2-c4",
     "ty": "caso",
     "p": 427,
     "titulo": "El oxígeno",
     "text": "Afuera de la célula está más concentrado que adentro, y atraviesa directamente la bicapa, sin ayuda ni gasto de energía.",
     "q": "¿Qué transporte es?",
     "puerta": "dif-simple",
     "puertas": [
      "dif-simple",
      "dif-facilitada",
      "transp-activo"
     ],
     "x": "Difusión simple: a favor de gradiente y sin transportador.",
     "reserva": true
    }
   ]
  },
  {
   "id": "u2-organulos",
   "title": "Los orgánulos",
   "frase": "por dentro",
   "idea": "Cada orgánulo tiene su tarea: el núcleo guarda la información, las endomembranas fabrican y despachan, mitocondrias y cloroplastos manejan la energía, y el citoesqueleto da forma y movimiento.",
   "tramos": [
    {
     "title": "Núcleo y endomembranas",
     "conceptos": [
      "nucleo",
      "cromatina",
      "nucleolo",
      "rer",
      "rel",
      "golgi"
     ]
    },
    {
     "title": "Digestión y energía",
     "conceptos": [
      "lisosomas",
      "peroxisomas",
      "mitocondrias",
      "cloroplastos"
     ]
    },
    {
     "title": "Orgánulos no membranosos",
     "conceptos": [
      "ribosomas",
      "citoesqueleto",
      "centriolos",
      "cilios-flagelos"
     ]
    }
   ],
   "conceptos": [
    {
     "id": "nucleo",
     "name": "Núcleo",
     "d": "El centro del trofismo celular y de la herencia: almacena la información genética; en él se replica el ADN y se transcribe a ARNm.",
     "ej": "Consta de envoltura nuclear con poros, cromatina, nucléolo y jugo nuclear."
    },
    {
     "id": "cromatina",
     "name": "Cromatina",
     "d": "El material hereditario disperso en el nucleoplasma durante la interfase: ADN bicatenario, ARN y proteínas histonas.",
     "ej": "Eucromatina: no condensada, transcribiendo. Heterocromatina: condensada."
    },
    {
     "id": "nucleolo",
     "name": "Nucléolo",
     "d": "El organoide más denso del interior nuclear, donde se sintetizan los ARN ribosómicos y se organizan las partículas ribosomales.",
     "ej": "Las subunidades ribosómicas salen después al citoplasma por los poros nucleares."
    },
    {
     "id": "rer",
     "name": "RER",
     "d": "Retículo endoplásmico rugoso: tiene ribosomas adheridos a su membrana y sintetiza proteínas de uso interno y de exportación.",
     "ej": "Histonas, enzimas y proteínas de membrana; hormonas proteicas."
    },
    {
     "id": "rel",
     "name": "REL",
     "d": "Retículo endoplásmico liso: solo membranas, sin ribosomas. Sintetiza sustancias grasas, reserva calcio y detoxifica.",
     "ej": "Triglicéridos, esteroides y fosfolípidos; detoxifica fármacos."
    },
    {
     "id": "golgi",
     "name": "Aparato de Golgi",
     "d": "El organoide de secreción celular: transporta, acumula y secreta macromoléculas de exportación, y forma lisosomas y peroxisomas.",
     "ej": "Cara cis, de formación; cara trans, de maduración, de donde salen las vesículas de secreción."
    },
    {
     "id": "lisosomas",
     "name": "Lisosomas",
     "d": "Organoides membranosos con enzimas hidrolíticas, que digieren materiales intra y extracelulares.",
     "ej": "Las «bolsas suicidas»: autofagia, defensa en los macrófagos, acrosoma del espermatozoide."
    },
    {
     "id": "peroxisomas",
     "name": "Peroxisomas",
     "d": "Orgánulos membranosos que contienen enzimas como peroxidasas y catalasas.",
     "ej": "Sus enzimas se sintetizan en ribosomas libres del citosol; su membrana proviene del retículo."
    },
    {
     "id": "mitocondrias",
     "name": "Mitocondrias",
     "d": "Orgánulos semiautónomos encargados de la respiración celular aerobia.",
     "ej": "Membrana interna plegada en crestas (cadena respiratoria); en la matriz, el ciclo de Krebs."
    },
    {
     "id": "cloroplastos",
     "name": "Cloroplastos",
     "d": "Orgánulos semiautónomos, con doble membrana, donde se realiza la fotosíntesis; están en las células de las plantas.",
     "ej": "Estroma y tilacoides con pigmentos, apilados en granas."
    },
    {
     "id": "ribosomas",
     "name": "Ribosomas",
     "d": "Orgánulos no membranosos que realizan la síntesis de las proteínas: se unen al ARNm y lo traducen.",
     "ej": "En eucariotas son 80 S; en procariotas, 70 S. Libres en el citosol o adheridos al RER."
    },
    {
     "id": "citoesqueleto",
     "name": "Citoesqueleto",
     "d": "El armazón interno de la célula, integrado por microtúbulos, microfilamentos y filamentos intermedios.",
     "ej": "Microtúbulos de tubulina, microfilamentos de actina, filamentos intermedios de queratina."
    },
    {
     "id": "centriolos",
     "name": "Centríolos",
     "d": "Dos cilindros huecos perpendiculares, de nueve tripletes de microtúbulos, que regulan la organización de los microtúbulos.",
     "ej": "Se duplican cuando la célula va a dividirse y forman el huso mitótico."
    },
    {
     "id": "cilios-flagelos",
     "name": "Cilios y flagelos",
     "d": "Prolongaciones móviles de la superficie celular, que permiten la motilidad con gasto de energía.",
     "ej": "Unos son cortos, muchos y de batido; los otros, largos, pocos y en tirabuzón."
    }
   ],
   "boletin": [
    {
     "tramo": 1,
     "title": "El núcleo",
     "p": 429,
     "cards": [
      [
       "Los orgánulos membranosos son: membrana plasmática, núcleo, mitocondrias, RER, REL, aparato de Golgi, lisosomas, vesículas y peroxisomas.",
       "El **núcleo** es ==el centro del trofismo celular y de la herencia==. Consta de envoltura nuclear (una doble membrana atravesada por poros nucleares), cromatina, nucléolo y jugo nuclear. ==Almacena la información genética, y en él se produce la replicación del ADN y la transcripción a ARNm.==",
       {
        "pregunta": {
         "c": "nucleo",
         "q": "¿Qué ocurre dentro del núcleo?",
         "o": [
          "*La replicación del ADN y la transcripción a ARNm",
          "La síntesis de proteínas",
          "La respiración celular"
         ],
         "x": "Además almacena la información genética."
        }
       }
      ],
      [
       "La **cromatina** es el material hereditario disperso en el nucleoplasma. Solo está presente en la interfase, y está compuesta por ADN bicatenario, ARN y proteínas histonas.",
       {
        "ul": [
         "[[eucromatina|Eucromatina]]: ==no está condensada==; está transcribiendo al ARNm.",
         "[[heterocromatina|Heterocromatina]]: ==está condensada==."
        ]
       },
       "El **nucléolo** es un organoide ópticamente más denso: en él ==se sintetizan los ARN ribosómicos y se organizan las partículas ribosomales==, grandes y pequeñas.",
       {
        "pregunta": {
         "c": "cromatina",
         "q": "¿Cuál es la cromatina condensada?",
         "o": [
          "*La heterocromatina",
          "La eucromatina",
          "El nucléolo"
         ],
         "x": "La eucromatina no está condensada: está transcribiendo."
        }
       },
       {
        "pregunta": {
         "c": "nucleolo",
         "q": "¿Qué se sintetiza en el nucléolo?",
         "o": [
          "*Los ARN ribosómicos",
          "Las proteínas de exportación",
          "El ATP"
         ],
         "x": "También se organizan las partículas ribosomales."
        }
       }
      ]
     ]
    },
    {
     "title": "El sistema de endomembranas",
     "p": 430,
     "cards": [
      [
       "El [[endomembranas|sistema de endomembranas]] comprende los retículos endoplásmicos, rugoso y liso, y el complejo de Golgi.",
       "El **retículo endoplásmico rugoso (RER)** ==tiene ribosomas adheridos a su membrana externa==. Sus funciones:",
       {
        "ul": [
         "La síntesis de las ==proteínas de uso interno== de la célula: histonas, enzimas y proteínas de la membrana.",
         "La síntesis de las ==proteínas de exportación==: hormonas proteicas y proteínas extracelulares."
        ]
       },
       {
        "pregunta": {
         "c": "rer",
         "q": "¿Qué tiene adherido el RER a su membrana?",
         "o": [
          "*Ribosomas",
          "Lisosomas",
          "Centríolos"
         ],
         "x": "Por eso sintetiza proteínas."
        }
       }
      ],
      [
       "El **retículo endoplásmico liso (REL)** está constituido exclusivamente por membranas, ==sin ribosomas==. Entre sus funciones:",
       {
        "ul": [
         "==Sintetiza sustancias grasas==: triglicéridos, esteroides, fosfolípidos.",
         "Reserva el ion calcio en las células musculares.",
         "==Detoxifica fármacos== y elementos nocivos para la célula.",
         "Agrega la porción lipídica a las proteínas, para formar lipoproteínas.",
         "Ayuda a mantener la forma celular."
        ]
       },
       {
        "pregunta": {
         "c": "rel",
         "v": "El REL sintetiza las proteínas de exportación.",
         "ok": false,
         "fix": "Eso lo hace el RER; el REL sintetiza sustancias grasas."
        }
       }
      ],
      [
       "El **aparato de Golgi** tiene dos caras: una de formación, o cara cis, y otra de maduración, o cara trans, donde se desprenden las vesículas de secreción. Es ==un organoide de secreción celular==:",
       {
        "ul": [
         "Transporta y secreta las macromoléculas de exportación.",
         "==Forma los lisosomas y los peroxisomas.==",
         "Acumula las sustancias a secretar y las conjuga con azúcares o con lípidos: glucolípidos, glicoproteínas y lipoproteínas.",
         "Provee membrana."
        ]
       },
       {
        "pregunta": {
         "c": "golgi",
         "q": "¿Qué orgánulos forma el aparato de Golgi?",
         "o": [
          "*Los lisosomas y los peroxisomas",
          "Los ribosomas",
          "Las mitocondrias"
         ],
         "x": "Es un organoide de secreción celular."
        }
       }
      ]
     ]
    },
    {
     "tramo": 2,
     "title": "Lisosomas y peroxisomas",
     "p": 432,
     "cards": [
      [
       "Los **lisosomas** son organoides membranosos que ==contienen enzimas hidrolíticas y realizan la digestión de materiales intra y extracelulares==. Se los llama «bolsas suicidas»: si se rompiera su membrana, las enzimas terminarían por destruir a toda la célula.",
       "Se forman a partir del retículo endoplásmico rugoso, y el complejo de Golgi empaqueta las enzimas. Hay más de 50: lipasas, ribonucleasas, fosfatasas. Actúan a pH ácido.",
       {
        "pregunta": {
         "c": "lisosomas",
         "q": "¿Qué contienen los lisosomas?",
         "o": [
          "*Enzimas hidrolíticas",
          "Pigmentos fotosintéticos",
          "ADN propio"
         ],
         "x": "Con ellas digieren materiales de adentro y de afuera de la célula."
        }
       }
      ],
      [
       {
        "h": "Funciones de los lisosomas"
       },
       {
        "ul": [
         "Digestión de material extracelular: por ejemplo, para remodelar el hueso.",
         "Digestión intracelular de lo que ingresó del exterior.",
         "[[autofagia|Autofagia]]: la autodigestión, que renueva organitos viejos.",
         "Defensa: en los macrófagos se desintegran las bacterias fagocitadas.",
         "El acrosoma, un gran lisosoma en la cabeza del espermatozoide, le permite digerir las cubiertas del óvulo."
        ]
       },
       "Los **peroxisomas** contienen enzimas como ==peroxidasas y catalasas==.",
       {
        "pregunta": {
         "c": "lisosomas",
         "v": "En los macrófagos, las bacterias fagocitadas son desintegradas por el sistema lisosomal.",
         "ok": true,
         "x": "Es la función de defensa de los lisosomas."
        }
       },
       {
        "pregunta": {
         "c": "peroxisomas",
         "q": "¿Qué enzimas contienen los peroxisomas?",
         "o": [
          "*Peroxidasas y catalasas",
          "Enzimas hidrolíticas",
          "ADN polimerasas"
         ],
         "x": "Las hidrolíticas están en los lisosomas."
        }
       }
      ]
     ]
    },
    {
     "title": "Mitocondrias y cloroplastos",
     "p": 434,
     "cards": [
      [
       "Las **mitocondrias** son ==orgánulos semiautónomos encargados de la respiración celular aerobia==. La membrana externa es lisa; la interna está muy plegada y forma las [[crestas|crestas mitocondriales]], donde está la cadena respiratoria, con la síntesis de ATP.",
       "En el interior está la matriz mitocondrial, con ribosomas y un ADN similar al de los procariotas. Allí ocurre el ciclo de Krebs. Son semiautónomas porque sintetizan las proteínas de uso propio.",
       {
        "pregunta": {
         "c": "mitocondrias",
         "q": "¿De qué se encargan las mitocondrias?",
         "o": [
          "*De la respiración celular aerobia",
          "De la fotosíntesis",
          "De la digestión celular"
         ],
         "x": "En sus crestas se sintetiza ATP."
        }
       }
      ],
      [
       "Los **cloroplastos** son orgánulos semiautónomos, con doble membrana, que están en ==las células eucariotas fotosintéticas, es decir, en las plantas==. En ellos ==se realiza la fotosíntesis==: a partir de agua y dióxido de carbono se obtiene glucosa, con la energía de la luz.",
       "En su interior está el estroma, con sacos aplanados, los [[tilacoides|tilacoides]], donde están los pigmentos; apilados forman las granas. No hacen fotosíntesis los animales ni los hongos.",
       {
        "pregunta": {
         "c": "cloroplastos",
         "q": "¿Qué proceso se realiza en los cloroplastos?",
         "o": [
          "*La fotosíntesis",
          "La respiración celular",
          "La síntesis de proteínas"
         ],
         "x": "Los pigmentos, como la clorofila, están en los tilacoides."
        }
       }
      ]
     ]
    },
    {
     "tramo": 3,
     "title": "Ribosomas y citoesqueleto",
     "p": 436,
     "cards": [
      [
       "Los orgánulos no membranosos son: ribosomas, centríolos, cilios, flagelos y fibras del citoesqueleto.",
       "Los **ribosomas** ==realizan la síntesis de las proteínas==. Tienen dos subunidades: en eucariotas, 60 S y 40 S (80 S completo); en procariotas, 50 S y 30 S (70 S). El ARNr se sintetiza en el nucléolo. El ribosoma se une al ARNm, y lee y traduce la información que trae del ADN.",
       {
        "ul": [
         "==Libres en el citosol: sintetizan las proteínas de uso interno.==",
         "==Adheridos al RER: las de exportación.=="
        ]
       },
       {
        "pregunta": {
         "c": "ribosomas",
         "q": "¿Qué proteínas sintetizan los ribosomas libres en el citosol?",
         "o": [
          "*Las de uso interno",
          "Las de exportación",
          "Ninguna"
         ],
         "x": "Las de exportación las hacen los adheridos al RER."
        }
       }
      ],
      [
       "El **citoesqueleto** está integrado por tres componentes:",
       {
        "rows": [
         {
          "a": "Microtúbulos",
          "c": "==Cilindros huecos de tubulina.== Mantienen la forma de la célula, posicionan los orgánulos, son el soporte de cilios y flagelos y forman el huso mitótico."
         },
         {
          "a": "Microfilamentos",
          "c": "==Filamentos delgadísimos de actina==, no huecos. Con la miosina, producen la contracción muscular."
         },
         {
          "a": "Filamentos intermedios",
          "c": "Los más resistentes: por ejemplo, los de queratina de la piel."
         }
        ]
       },
       {
        "pregunta": {
         "c": "citoesqueleto",
         "q": "¿De qué proteína están hechos los microtúbulos?",
         "o": [
          "*De tubulina",
          "De actina",
          "De queratina"
         ],
         "x": "Los microfilamentos son de actina."
        }
       }
      ]
     ]
    },
    {
     "title": "Centríolos, cilios y flagelos",
     "p": 437,
     "cards": [
      [
       "Los **centríolos** son dos cilindros huecos, dispuestos perpendicularmente, formados por ==nueve tripletes de microtúbulos==. Regulan la síntesis y la organización de los microtúbulos. Se duplican solo si la célula va a dividirse, y se dirigen a los polos formando el [[huso|huso mitótico]].",
       "El huso mitótico se forma durante la división nuclear y ==es responsable de la distribución equitativa del material hereditario a las células hijas==.",
       {
        "pregunta": {
         "c": "centriolos",
         "v": "Los centríolos están formados por nueve tripletes de microtúbulos.",
         "ok": true,
         "x": "Al dividirse la célula, forman el huso mitótico."
        }
       }
      ],
      [
       "Los **cilios y flagelos** son ==prolongaciones móviles de la superficie celular==: permiten la motilidad, con gasto de energía.",
       {
        "cmp": {
         "cols": [
          "Cilios",
          "Flagelos"
         ],
         "rows": [
          [
           "Largo",
           "Muy cortos",
           "Muy largos"
          ],
          [
           "Cantidad",
           "En gran cantidad",
           "Escasos"
          ],
          [
           "Movimiento",
           "De batido",
           "En tirabuzón o hélice"
          ]
         ]
        }
       },
       "Se organizan a partir de un cuerpo basal, que es un centríolo modificado. Tienen 9 pares de microtúbulos periféricos más 1 par central: el axonema.",
       {
        "pregunta": {
         "c": "cilios-flagelos",
         "q": "¿Cómo son los flagelos, comparados con los cilios?",
         "o": [
          "*Más largos y más escasos",
          "Más cortos y más numerosos",
          "Iguales, pero inmóviles"
         ],
         "x": "Los cilios baten; los flagelos se mueven en tirabuzón."
        }
       }
      ]
     ]
    }
   ],
   "encuentros": [
    {
     "id": "u2t3-q1",
     "ty": "pregunta",
     "c": "nucleo",
     "p": 429,
     "k": "nucleo",
     "q": "¿Qué orgánulo almacena la información genética y es el centro de la herencia de la célula?",
     "o": [
      "*Núcleo",
      "Nucléolo",
      "Mitocondrias",
      "Ribosomas"
     ],
     "x": "También es el centro del trofismo celular."
    },
    {
     "id": "u2t3-q2",
     "ty": "pregunta",
     "c": "nucleo",
     "p": 429,
     "k": "nucleo",
     "q": "En él se produce la replicación del ADN y la transcripción a ARNm. ¿Qué orgánulo es?",
     "o": [
      "*Núcleo",
      "Ribosomas",
      "Aparato de Golgi",
      "RER"
     ],
     "x": "El ARNm sale después por los poros nucleares."
    },
    {
     "id": "u2t3-q3",
     "ty": "pregunta",
     "c": "nucleo",
     "p": 429,
     "k": "nucleo",
     "q": "Tiene una envoltura de doble membrana atravesada por poros, y adentro, cromatina. ¿Qué orgánulo es?",
     "o": [
      "*Núcleo",
      "Mitocondrias",
      "Cloroplastos",
      "Lisosomas"
     ],
     "x": "Envoltura nuclear, cromatina, nucléolo y jugo nuclear."
    },
    {
     "id": "u2t3-q4",
     "ty": "pregunta",
     "c": "nucleolo",
     "p": 430,
     "k": "nucleolo",
     "q": "¿En qué organoide del interior nuclear se sintetizan los ARN ribosómicos?",
     "o": [
      "*Nucléolo",
      "Ribosomas",
      "Aparato de Golgi",
      "RER"
     ],
     "x": "Es ópticamente más denso que el resto."
    },
    {
     "id": "u2t3-q5",
     "ty": "pregunta",
     "c": "nucleolo",
     "p": 430,
     "k": "nucleolo",
     "q": "Allí se organizan las partículas ribosomales, grandes y pequeñas, antes de salir al citoplasma. ¿Qué organoide es?",
     "o": [
      "*Nucléolo",
      "Ribosomas",
      "RER",
      "Centríolos"
     ],
     "x": "El ARNr se une allí a las proteínas ribosomales."
    },
    {
     "id": "u2t3-q6",
     "ty": "pregunta",
     "c": "nucleolo",
     "p": 436,
     "k": "nucleolo",
     "q": "El ARN de los ribosomas no se fabrica en el citoplasma, sino en una zona densa del interior nuclear. ¿Cuál?",
     "o": [
      "*Nucléolo",
      "RER",
      "Aparato de Golgi",
      "Citoesqueleto"
     ],
     "x": "Después las subunidades atraviesan los poros nucleares."
    },
    {
     "id": "u2t3-q7",
     "ty": "pregunta",
     "c": "rer",
     "p": 431,
     "k": "rer",
     "q": "¿Qué orgánulo tiene ribosomas adheridos a su membrana y sintetiza proteínas?",
     "o": [
      "*RER",
      "REL",
      "Aparato de Golgi",
      "Lisosomas"
     ],
     "x": "Retículo endoplásmico rugoso."
    },
    {
     "id": "u2t3-q8",
     "ty": "pregunta",
     "c": "rer",
     "p": 431,
     "k": "rer",
     "q": "Las hormonas proteicas y otras proteínas de exportación se sintetizan en un retículo. ¿En cuál?",
     "o": [
      "*RER",
      "REL",
      "Aparato de Golgi",
      "Peroxisomas"
     ],
     "x": "También sintetiza proteínas de uso interno."
    },
    {
     "id": "u2t3-q9",
     "ty": "pregunta",
     "c": "rer",
     "p": 431,
     "k": "rer",
     "q": "Un retículo no tiene ribosomas y fabrica grasas. ¿Cuál es el otro, el que tiene ribosomas y fabrica proteínas?",
     "o": [
      "*RER",
      "REL",
      "Lisosomas",
      "Mitocondrias"
     ],
     "x": "Rugoso, por los ribosomas adheridos."
    },
    {
     "id": "u2t3-q10",
     "ty": "pregunta",
     "c": "rel",
     "p": 431,
     "k": "rel",
     "q": "¿Qué orgánulo, formado solo por membranas sin ribosomas, sintetiza triglicéridos, esteroides y fosfolípidos?",
     "o": [
      "*REL",
      "RER",
      "Aparato de Golgi",
      "Lisosomas"
     ],
     "x": "Retículo endoplásmico liso."
    },
    {
     "id": "u2t3-q11",
     "ty": "pregunta",
     "c": "rel",
     "p": 432,
     "k": "rel",
     "q": "Detoxifica fármacos y reserva el ion calcio en las células musculares. ¿Qué orgánulo es?",
     "o": [
      "*REL",
      "RER",
      "Lisosomas",
      "Mitocondrias"
     ],
     "x": "Además forma lipoproteínas."
    },
    {
     "id": "u2t3-q12",
     "ty": "pregunta",
     "c": "rel",
     "p": 431,
     "k": "rel",
     "q": "Un retículo fabrica proteínas. ¿Cuál es el otro, el que fabrica sustancias grasas?",
     "o": [
      "*REL",
      "RER",
      "Aparato de Golgi",
      "Ribosomas"
     ],
     "x": "Liso: sin ribosomas."
    },
    {
     "id": "u2t3-q13",
     "ty": "pregunta",
     "c": "golgi",
     "p": 432,
     "k": "golgi",
     "q": "¿Qué organoide de secreción transporta y secreta las macromoléculas de exportación?",
     "o": [
      "*Aparato de Golgi",
      "RER",
      "Lisosomas",
      "Mitocondrias"
     ],
     "x": "También las acumula y las conjuga."
    },
    {
     "id": "u2t3-q14",
     "ty": "pregunta",
     "c": "golgi",
     "p": 432,
     "k": "golgi",
     "q": "Tiene una cara cis, de formación, y una cara trans, de maduración, de donde se desprenden las vesículas de secreción. ¿Qué orgánulo es?",
     "o": [
      "*Aparato de Golgi",
      "RER",
      "REL",
      "Mitocondrias"
     ],
     "x": "Es parte del sistema de endomembranas."
    },
    {
     "id": "u2t3-q15",
     "ty": "pregunta",
     "c": "golgi",
     "p": 432,
     "k": "golgi",
     "q": "Forma los lisosomas y los peroxisomas, y une azúcares o lípidos a las sustancias que se van a secretar. ¿Qué orgánulo es?",
     "o": [
      "*Aparato de Golgi",
      "RER",
      "REL",
      "Nucléolo"
     ],
     "x": "De ahí salen glucolípidos, glicoproteínas y lipoproteínas."
    },
    {
     "id": "u2t3-q16",
     "ty": "pregunta",
     "c": "lisosomas",
     "p": 432,
     "k": "lisosomas",
     "q": "¿Qué organoides membranosos contienen enzimas hidrolíticas y digieren materiales intra y extracelulares?",
     "o": [
      "*Lisosomas",
      "Peroxisomas",
      "Ribosomas",
      "Mitocondrias"
     ],
     "x": "Sus enzimas actúan a pH ácido."
    },
    {
     "id": "u2t3-q17",
     "ty": "pregunta",
     "c": "lisosomas",
     "p": 433,
     "k": "lisosomas",
     "q": "Se los llama «bolsas suicidas»: si su membrana se rompiera, sus enzimas destruirían a toda la célula. ¿Qué orgánulos son?",
     "o": [
      "*Lisosomas",
      "Peroxisomas",
      "Mitocondrias",
      "Cloroplastos"
     ],
     "x": "Por las enzimas hidrolíticas que encierran."
    },
    {
     "id": "u2t3-q18",
     "ty": "pregunta",
     "c": "lisosomas",
     "p": 434,
     "k": "lisosomas",
     "q": "Renuevan los organitos viejos por autofagia y, en los macrófagos, desintegran las bacterias fagocitadas. ¿Qué orgánulos son?",
     "o": [
      "*Lisosomas",
      "Peroxisomas",
      "Ribosomas",
      "Aparato de Golgi"
     ],
     "x": "Digestión intracelular, autofagia y defensa."
    },
    {
     "id": "u2t3-q19",
     "ty": "pregunta",
     "c": "mitocondrias",
     "p": 434,
     "k": "mitocondrias",
     "q": "¿Qué orgánulos semiautónomos se encargan de la respiración celular aerobia?",
     "o": [
      "*Mitocondrias",
      "Cloroplastos",
      "Lisosomas",
      "Ribosomas"
     ],
     "x": "Sintetizan las proteínas de uso propio."
    },
    {
     "id": "u2t3-q20",
     "ty": "pregunta",
     "c": "mitocondrias",
     "p": 434,
     "k": "mitocondrias",
     "q": "Su membrana interna está plegada en crestas, y en su matriz ocurre el ciclo de Krebs. ¿Qué orgánulos son?",
     "o": [
      "*Mitocondrias",
      "Cloroplastos",
      "Lisosomas",
      "Aparato de Golgi"
     ],
     "x": "En las crestas está la cadena respiratoria."
    },
    {
     "id": "u2t3-q21",
     "ty": "pregunta",
     "c": "mitocondrias",
     "p": 435,
     "k": "mitocondrias",
     "q": "Tienen ADN propio, parecido al de los procariotas, y en ellos se sintetiza ATP con oxígeno. ¿Qué orgánulos son?",
     "o": [
      "*Mitocondrias",
      "Lisosomas",
      "Ribosomas",
      "Peroxisomas"
     ],
     "x": "Son semiautónomas."
    },
    {
     "id": "u2t3-q22",
     "ty": "pregunta",
     "c": "cloroplastos",
     "p": 435,
     "k": "cloroplastos",
     "q": "¿En qué orgánulos de las células de las plantas se realiza la fotosíntesis?",
     "o": [
      "*Cloroplastos",
      "Mitocondrias",
      "Lisosomas",
      "Ribosomas"
     ],
     "x": "Tienen doble membrana."
    },
    {
     "id": "u2t3-q23",
     "ty": "pregunta",
     "c": "cloroplastos",
     "p": 435,
     "k": "cloroplastos",
     "q": "Tienen estroma y unos sacos aplanados, los tilacoides, con pigmentos, apilados en granas. ¿Qué orgánulos son?",
     "o": [
      "*Cloroplastos",
      "Mitocondrias",
      "Aparato de Golgi",
      "Lisosomas"
     ],
     "x": "En los tilacoides están los pigmentos fotosintéticos."
    },
    {
     "id": "u2t3-q24",
     "ty": "pregunta",
     "c": "cloroplastos",
     "p": 435,
     "k": "cloroplastos",
     "q": "Unos orgánulos degradan la glucosa para obtener energía. ¿Cuáles, en cambio, la fabrican con la energía de la luz?",
     "o": [
      "*Cloroplastos",
      "Mitocondrias",
      "Ribosomas",
      "Peroxisomas"
     ],
     "x": "A partir de agua y dióxido de carbono."
    },
    {
     "id": "u2t3-q25",
     "ty": "pregunta",
     "c": "ribosomas",
     "p": 436,
     "k": "ribosomas",
     "q": "¿Qué orgánulos no membranosos realizan la síntesis de las proteínas?",
     "o": [
      "*Ribosomas",
      "Lisosomas",
      "Centríolos",
      "Nucléolo"
     ],
     "x": "Se unen al ARNm y lo traducen."
    },
    {
     "id": "u2t3-q26",
     "ty": "pregunta",
     "c": "ribosomas",
     "p": 436,
     "k": "ribosomas",
     "q": "Tienen dos subunidades, están libres en el citosol o adheridos al RER, y leen el ARNm. ¿Qué orgánulos son?",
     "o": [
      "*Ribosomas",
      "Lisosomas",
      "Centríolos",
      "Peroxisomas"
     ],
     "x": "Los libres hacen proteínas de uso interno; los del RER, de exportación."
    },
    {
     "id": "u2t3-q27",
     "ty": "pregunta",
     "c": "ribosomas",
     "p": 436,
     "k": "ribosomas",
     "q": "Los de eucariotas son 80 S y los de procariotas, 70 S. ¿De qué orgánulos se habla?",
     "o": [
      "*Ribosomas",
      "Centríolos",
      "Mitocondrias",
      "Lisosomas"
     ],
     "x": "60 S + 40 S en eucariotas; 50 S + 30 S en procariotas."
    },
    {
     "id": "u2t3-q28",
     "ty": "pregunta",
     "c": "citoesqueleto",
     "p": 437,
     "k": "citoesqueleto",
     "q": "¿Qué estructura de la célula está integrada por microtúbulos, microfilamentos y filamentos intermedios?",
     "o": [
      "*Citoesqueleto",
      "Centríolos",
      "Cilios y flagelos",
      "Aparato de Golgi"
     ],
     "x": "Es su armazón interno."
    },
    {
     "id": "u2t3-q29",
     "ty": "pregunta",
     "c": "citoesqueleto",
     "p": 437,
     "k": "citoesqueleto",
     "q": "Mantiene la forma de la célula y posiciona sus orgánulos, con fibras de tubulina, actina y queratina. ¿Qué es?",
     "o": [
      "*Citoesqueleto",
      "Centríolos",
      "RER",
      "Cilios y flagelos"
     ],
     "x": "Sus tres componentes son fibras de distinto grosor."
    },
    {
     "id": "u2t3-q30",
     "ty": "pregunta",
     "c": "citoesqueleto",
     "p": 437,
     "k": "microtubulos",
     "q": "¿Qué componente del citoesqueleto son cilindros huecos de tubulina, soporte de cilios y flagelos?",
     "o": [
      "*Microtúbulos",
      "Microfilamentos",
      "Centríolos",
      "Ribosomas"
     ],
     "x": "También forman el huso mitótico."
    },
    {
     "id": "u2t3-q31",
     "ty": "pregunta",
     "c": "citoesqueleto",
     "p": 437,
     "k": "microfilamentos",
     "q": "¿Qué componente del citoesqueleto son filamentos de actina que, con la miosina, producen la contracción muscular?",
     "o": [
      "*Microfilamentos",
      "Microtúbulos",
      "Centríolos",
      "Ribosomas"
     ],
     "x": "No son huecos."
    },
    {
     "id": "u2t3-q32",
     "ty": "pregunta",
     "c": "cilios-flagelos",
     "p": 438,
     "k": "cilios-flagelos",
     "q": "¿Qué prolongaciones móviles de la superficie celular permiten la motilidad de la célula?",
     "o": [
      "*Cilios y flagelos",
      "Centríolos",
      "Citoesqueleto",
      "Lisosomas"
     ],
     "x": "Con gasto de energía."
    },
    {
     "id": "u2t3-q33",
     "ty": "pregunta",
     "c": "cilios-flagelos",
     "p": 438,
     "k": "cilios-flagelos",
     "q": "Unos son cortos y numerosos, con movimiento de batido; los otros, largos y escasos, con movimiento en tirabuzón. ¿Qué par de estructuras es?",
     "o": [
      "*Cilios y flagelos",
      "Centríolos",
      "Ribosomas",
      "Citoesqueleto"
     ],
     "x": "Los dos tienen un axonema de microtúbulos."
    },
    {
     "id": "u2t3-q34",
     "ty": "pregunta",
     "c": "cilios-flagelos",
     "p": 438,
     "k": "cilios-flagelos",
     "q": "Se organizan a partir de un cuerpo basal y tienen nueve pares de microtúbulos periféricos más un par central. ¿Qué son?",
     "o": [
      "*Cilios y flagelos",
      "Centríolos",
      "Ribosomas",
      "Lisosomas"
     ],
     "x": "El cuerpo basal es un centríolo modificado."
    },
    {
     "id": "u2t3-o1",
     "ty": "pregunta",
     "c": "cromatina",
     "p": 430,
     "q": "¿Qué cromatina no está condensada y está transcribiendo?",
     "o": [
      "*La eucromatina",
      "La heterocromatina",
      "El nucléolo"
     ],
     "x": "La heterocromatina está condensada."
    },
    {
     "id": "u2t3-o2",
     "ty": "pregunta",
     "c": "peroxisomas",
     "p": 434,
     "q": "¿De dónde proviene la membrana de los peroxisomas?",
     "o": [
      "*Del retículo endoplásmico",
      "Del núcleo",
      "De la mitocondria"
     ],
     "x": "Sus enzimas, en cambio, se sintetizan en ribosomas libres."
    },
    {
     "id": "u2t3-o3",
     "ty": "pregunta",
     "c": "centriolos",
     "p": 437,
     "q": "¿Qué forman los centríolos cuando la célula va a dividirse?",
     "o": [
      "*El huso mitótico",
      "Los ribosomas",
      "Las crestas"
     ],
     "x": "Reparte el material hereditario entre las células hijas."
    },
    {
     "id": "u2t3-f1",
     "ty": "formulario",
     "c": "nucleo",
     "p": 429,
     "titulo": "Dónde está la información",
     "text": "El {0} almacena la información genética: en él se replica el ADN y se transcribe a ARNm. En su interior, el {1} sintetiza los ARN ribosómicos.",
     "b": [
      [
       "*núcleo",
       "nucléolo",
       "lisosoma"
      ],
      [
       "*nucléolo",
       "núcleo",
       "aparato de Golgi"
      ]
     ],
     "x": "El nucléolo es un organoide dentro del núcleo.",
     "k": [
      "nucleo",
      "nucleolo"
     ]
    },
    {
     "id": "u2t3-f2",
     "ty": "formulario",
     "c": "rer",
     "p": 431,
     "titulo": "Dos retículos",
     "text": "El {0} tiene ribosomas adheridos y sintetiza {1}; el {2} no tiene ribosomas y sintetiza sustancias {3}.",
     "b": [
      [
       "*RER",
       "REL",
       "aparato de Golgi"
      ],
      [
       "*proteínas",
       "grasas",
       "ATP"
      ],
      [
       "*REL",
       "RER",
       "núcleo"
      ],
      [
       "*grasas",
       "proteicas",
       "nucleicas"
      ]
     ],
     "x": "Rugoso: proteínas. Liso: grasas.",
     "k": [
      "rer",
      null,
      "rel",
      null
     ]
    },
    {
     "id": "u2t3-f3",
     "ty": "formulario",
     "c": "golgi",
     "p": 432,
     "titulo": "Secreción",
     "text": "El {0} es un organoide de {1}: transporta las macromoléculas de exportación y forma los {2} y los peroxisomas.",
     "b": [
      [
       "*aparato de Golgi",
       "RER",
       "nucléolo"
      ],
      [
       "*secreción",
       "respiración",
       "división"
      ],
      [
       "*lisosomas",
       "ribosomas",
       "centríolos"
      ]
     ],
     "x": "Las vesículas de secreción salen de su cara trans.",
     "k": [
      "golgi",
      null,
      "lisosomas"
     ]
    },
    {
     "id": "u2t3-f4",
     "ty": "formulario",
     "c": "mitocondrias",
     "p": 434,
     "titulo": "Orgánulos de la energía",
     "text": "Las {0} se encargan de la respiración celular aerobia; los {1}, de la fotosíntesis. Los dos son orgánulos {2}.",
     "b": [
      [
       "*mitocondrias",
       "vesículas",
       "ribosomas"
      ],
      [
       "*cloroplastos",
       "lisosomas",
       "centríolos"
      ],
      [
       "*semiautónomos",
       "no membranosos",
       "digestivos"
      ]
     ],
     "x": "Los dos tienen doble membrana.",
     "k": [
      "mitocondrias",
      "cloroplastos",
      null
     ]
    },
    {
     "id": "u2t3-f5",
     "ty": "formulario",
     "c": "ribosomas",
     "p": 436,
     "titulo": "Fábricas de proteínas",
     "text": "Los {0} realizan la síntesis de proteínas. Los libres en el citosol sintetizan las de uso {1}; los adheridos al RER, las de {2}.",
     "b": [
      [
       "*ribosomas",
       "lisosomas",
       "centríolos"
      ],
      [
       "*interno",
       "externo",
       "digestivo"
      ],
      [
       "*exportación",
       "reserva",
       "defensa"
      ]
     ],
     "x": "Son orgánulos no membranosos.",
     "k": [
      "ribosomas",
      null,
      null
     ]
    },
    {
     "id": "u2t3-f6",
     "ty": "formulario",
     "c": "citoesqueleto",
     "p": 437,
     "titulo": "El armazón",
     "text": "El {0} tiene tres componentes: los {1}, cilindros huecos de tubulina; los {2}, de actina; y los filamentos intermedios, los más resistentes.",
     "b": [
      [
       "*citoesqueleto",
       "huso mitótico",
       "axonema"
      ],
      [
       "*microtúbulos",
       "microfilamentos",
       "centríolos"
      ],
      [
       "*microfilamentos",
       "microtúbulos",
       "cilios"
      ]
     ],
     "x": "Tubulina, actina y, por ejemplo, queratina.",
     "k": [
      "citoesqueleto",
      "microtubulos",
      "microfilamentos"
     ]
    },
    {
     "id": "u2t3-a1",
     "ty": "afirmacion",
     "c": "nucleo",
     "p": 429,
     "s": [
      "=En el núcleo",
      "se produce la replicación del ADN",
      "y la transcripción a ARN mensajero."
     ],
     "x": "También se fabrican las subunidades ribosómicas."
    },
    {
     "id": "u2t3-a2",
     "ty": "afirmacion",
     "c": "cromatina",
     "p": 430,
     "tipo": "dato",
     "s": [
      "=La eucromatina",
      "*está condensada y no se transcribe."
     ],
     "fix": "No está condensada: está transcribiendo.",
     "x": "La condensada es la heterocromatina.",
     "nivel": 2
    },
    {
     "id": "u2t3-a3",
     "ty": "afirmacion",
     "c": "rer",
     "p": 431,
     "tipo": "concepto",
     "s": [
      "=El retículo que sintetiza triglicéridos, esteroides y fosfolípidos, y detoxifica fármacos,",
      "*es el RER."
     ],
     "fix": "Es el REL.",
     "x": "El RER sintetiza proteínas.",
     "nivel": 2
    },
    {
     "id": "u2t3-a4",
     "ty": "afirmacion",
     "c": "rer",
     "p": 431,
     "s": [
      "=El retículo endoplásmico rugoso",
      "tiene ribosomas adheridos a su membrana externa",
      "y sintetiza proteínas de uso interno y de exportación."
     ],
     "x": "Se comunica en ciertos puntos con el liso."
    },
    {
     "id": "u2t3-a5",
     "ty": "afirmacion",
     "c": "golgi",
     "p": 432,
     "tipo": "dato",
     "s": [
      "=En el aparato de Golgi,",
      "la cara cis es la de formación",
      "*y las vesículas de secreción se desprenden de esa misma cara."
     ],
     "fix": "Se desprenden de la cara trans, la de maduración.",
     "x": "Cis: formación. Trans: maduración."
    },
    {
     "id": "u2t3-a6",
     "ty": "afirmacion",
     "c": "lisosomas",
     "p": 432,
     "s": [
      "=Los lisosomas",
      "contienen enzimas hidrolíticas",
      "que digieren materiales intra y extracelulares."
     ],
     "x": "Se forman a partir del RER y el Golgi."
    },
    {
     "id": "u2t3-a7",
     "ty": "afirmacion",
     "c": "lisosomas",
     "p": 433,
     "tipo": "concepto",
     "s": [
      "=Los organoides llamados «bolsas suicidas», por las enzimas que encierran,",
      "*son los peroxisomas."
     ],
     "fix": "Son los lisosomas.",
     "x": "Los peroxisomas contienen peroxidasas y catalasas."
    },
    {
     "id": "u2t3-a8",
     "ty": "afirmacion",
     "c": "mitocondrias",
     "p": 434,
     "tipo": "dato",
     "s": [
      "=En la mitocondria,",
      "*la membrana externa está plegada en crestas",
      "y en la matriz ocurre el ciclo de Krebs."
     ],
     "fix": "La plegada es la membrana interna; la externa es lisa.",
     "x": "En las crestas está la cadena respiratoria.",
     "nivel": 2
    },
    {
     "id": "u2t3-a9",
     "ty": "afirmacion",
     "c": "mitocondrias",
     "p": 435,
     "s": [
      "=Las mitocondrias",
      "son semiautónomas",
      "porque sintetizan las proteínas de uso propio."
     ],
     "x": "Tienen ribosomas y ADN mitocondrial."
    },
    {
     "id": "u2t3-a10",
     "ty": "afirmacion",
     "c": "cloroplastos",
     "p": 435,
     "tipo": "dato",
     "s": [
      "=Los cloroplastos",
      "realizan la fotosíntesis",
      "*y se encuentran en las células animales y vegetales."
     ],
     "fix": "Están en las células eucariotas fotosintéticas: las de las plantas.",
     "x": "Los animales no hacen fotosíntesis."
    },
    {
     "id": "u2t3-a11",
     "ty": "afirmacion",
     "c": "ribosomas",
     "p": 436,
     "s": [
      "=Los ribosomas",
      "se unen al ARN mensajero",
      "y leen y traducen la información que trae del ADN."
     ],
     "x": "Coordinan la síntesis de cada proteína."
    },
    {
     "id": "u2t3-a12",
     "ty": "afirmacion",
     "c": "ribosomas",
     "p": 436,
     "tipo": "dato",
     "s": [
      "=Los ribosomas adheridos al RER",
      "*sintetizan las proteínas de uso interno de la célula."
     ],
     "fix": "Sintetizan las de exportación.",
     "x": "Las de uso interno las sintetizan los ribosomas libres.",
     "nivel": 2
    },
    {
     "id": "u2t3-a13",
     "ty": "afirmacion",
     "c": "citoesqueleto",
     "p": 437,
     "tipo": "concepto",
     "s": [
      "=Los cilindros huecos formados por tubulina, soporte de cilios y flagelos,",
      "*son los microfilamentos."
     ],
     "fix": "Son los microtúbulos.",
     "x": "Los microfilamentos son de actina y no son huecos."
    },
    {
     "id": "u2t3-a14",
     "ty": "afirmacion",
     "c": "cilios-flagelos",
     "p": 438,
     "s": [
      "=Entre las prolongaciones móviles de la célula,",
      "los cilios son muy cortos y numerosos",
      "y los flagelos, muy largos y escasos."
     ],
     "x": "Cilios: batido. Flagelos: tirabuzón."
    },
    {
     "id": "u2t3-a15",
     "ty": "afirmacion",
     "c": "centriolos",
     "p": 437,
     "s": [
      "=Los centríolos",
      "están formados por nueve tripletes de microtúbulos",
      "y regulan la síntesis y la organización de los microtúbulos."
     ],
     "x": "Son dos cilindros huecos perpendiculares."
    },
    {
     "id": "u2t3-c1",
     "ty": "caso",
     "p": 431,
     "titulo": "Una hormona proteica",
     "text": "Una célula fabrica una hormona de tipo proteico para liberarla fuera de la célula.",
     "q": "¿En qué orgánulo se sintetiza?",
     "puerta": "rer",
     "puertas": [
      "rel",
      "rer",
      "lisosomas"
     ],
     "x": "En el RER: sintetiza las proteínas de exportación."
    },
    {
     "id": "u2t3-c2",
     "ty": "caso",
     "p": 432,
     "titulo": "Un fármaco",
     "text": "Llega a una célula una sustancia nociva y un orgánulo, formado solo por membranas, la vuelve inofensiva.",
     "q": "¿Qué orgánulo es?",
     "puerta": "rel",
     "puertas": [
      "rer",
      "mitocondrias",
      "rel"
     ],
     "x": "El REL detoxifica fármacos y elementos nocivos."
    },
    {
     "id": "u2t3-c3",
     "ty": "caso",
     "p": 434,
     "titulo": "Mucho ATP",
     "text": "Una célula que consume mucha energía tiene gran cantidad de un orgánulo con la membrana interna plegada en crestas.",
     "q": "¿Qué orgánulo es?",
     "puerta": "mitocondrias",
     "puertas": [
      "cloroplastos",
      "mitocondrias",
      "ribosomas"
     ],
     "x": "Mitocondrias: respiración celular aerobia y síntesis de ATP."
    },
    {
     "id": "u2t3-p1",
     "ty": "papeles",
     "c": "mitocondrias",
     "p": 434,
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Orgánulo",
        "Mitocondria"
       ],
       [
        "Función",
        "Respiración celular aerobia"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "Membrana interna",
        "Plegada en crestas"
       ],
       [
        "En la matriz",
        "Ciclo de Krebs"
       ]
      ]
     },
     "x": "En las crestas está la cadena respiratoria."
    },
    {
     "id": "u2t3-p2",
     "ty": "papeles",
     "c": "ribosomas",
     "p": 436,
     "tipo": "dato",
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Orgánulo",
        "Ribosoma"
       ],
       [
        "Función",
        "Síntesis de proteínas"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "En eucariotas",
        "80 S"
       ],
       [
        "Membrana propia",
        "*Sí, doble"
       ]
      ]
     },
     "fix": "Es un orgánulo no membranoso.",
     "x": "Ribosomas, centríolos, cilios, flagelos y citoesqueleto no tienen membrana."
    },
    {
     "id": "u2t3-p3",
     "ty": "papeles",
     "c": "cilios-flagelos",
     "p": 438,
     "tipo": "dato",
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Estructura",
        "Flagelo"
       ],
       [
        "Función",
        "Motilidad celular"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "Tamaño y cantidad",
        "*Muy corto y muy numeroso"
       ],
       [
        "Movimiento",
        "En tirabuzón o hélice"
       ]
      ]
     },
     "fix": "El flagelo es muy largo y escaso.",
     "x": "Cilios: cortos y muchos. Flagelos: largos y pocos."
    },
    {
     "id": "u2t3-q35",
     "ty": "pregunta",
     "c": "golgi",
     "p": 432,
     "k": "golgi",
     "q": "Recibe lo que fabrica el retículo, lo acumula, le agrega azúcares o lípidos y lo despacha en vesículas de secreción. ¿Qué orgánulo es?",
     "o": [
      "*Aparato de Golgi",
      "RER",
      "Lisosomas",
      "Nucléolo"
     ],
     "x": "El aparato de Golgi: organoide de secreción celular.",
     "reserva": true
    },
    {
     "id": "u2t3-c4",
     "ty": "caso",
     "p": 434,
     "titulo": "Un organito viejo",
     "text": "La célula lo envuelve y lo digiere con enzimas hidrolíticas, para renovar sus componentes.",
     "q": "¿Qué orgánulos hacen ese trabajo?",
     "puerta": "lisosomas",
     "puertas": [
      "golgi",
      "lisosomas",
      "ribosomas"
     ],
     "x": "Lisosomas: es la autofagia.",
     "reserva": true
    }
   ]
  },
  {
   "id": "u2-metabolismo",
   "title": "Metabolismo celular",
   "frase": "con qué energía",
   "idea": "La célula saca energía de la glucosa (glucólisis y después fermentación o respiración aerobia), las plantas la fabrican con luz, y con la información del ADN se arman las proteínas.",
   "tramos": [
    {
     "title": "Respiración celular",
     "conceptos": [
      "resp-celular",
      "glucolisis",
      "fermentacion",
      "krebs",
      "cadena-resp"
     ]
    },
    {
     "title": "Fotosíntesis y síntesis de proteínas",
     "conceptos": [
      "fotosintesis",
      "calvin",
      "gen",
      "transcripcion",
      "traduccion",
      "anticodon"
     ]
    }
   ],
   "conceptos": [
    {
     "id": "resp-celular",
     "name": "Respiración celular",
     "d": "Una serie escalonada de oxidaciones que libera gradualmente la energía de azúcares, grasas o proteínas; es aeróbica o anaeróbica.",
     "ej": "Con oxígeno rinde 30/32 ATP por glucosa; sin oxígeno, solo 2."
    },
    {
     "id": "glucolisis",
     "name": "Glucólisis",
     "d": "El paso común de las dos formas de respirar: en el citosol y sin oxígeno, transforma una glucosa en dos moléculas de ácido pirúvico.",
     "ej": "Diez reacciones, con una ganancia neta de 2 ATP."
    },
    {
     "id": "fermentacion",
     "name": "Fermentación",
     "d": "La ruta que sigue el ácido pirúvico en ausencia de oxígeno: en el citosol, se transforma en ácido láctico o en alcohol etílico.",
     "ej": "Láctica y alcohólica: solo 2 ATP por cada glucosa."
    },
    {
     "id": "krebs",
     "name": "Ciclo de Krebs",
     "d": "La serie de reacciones de la matriz mitocondrial donde el acetil-CoA se oxida hasta CO2: la «vía final común».",
     "ej": "Reduce 3 NADH y 1 FADH2, que pasan a la cadena respiratoria."
    },
    {
     "id": "cadena-resp",
     "name": "Cadena respiratoria",
     "d": "La serie de transportadores de las crestas mitocondriales por la que pasan los electrones del NADH y el FADH2, liberando energía que forma ATP.",
     "ej": "El último aceptor de electrones es el oxígeno: se forma agua."
    },
    {
     "id": "fotosintesis",
     "name": "Fotosíntesis",
     "d": "El proceso por el que los organismos con clorofila capturan energía en forma de luz y la transforman en energía química.",
     "ej": "CO2 y H2O, con luz y clorofila, dan hidratos de carbono y O2."
    },
    {
     "id": "calvin",
     "name": "Ciclo de Calvin",
     "d": "La reacción en la oscuridad o biosintética de la fotosíntesis: independiente de la luz y dependiente de la temperatura.",
     "ej": "Se realiza en el estroma del cloroplasto; la reacción lumínica, en los tilacoides."
    },
    {
     "id": "gen",
     "name": "Gen",
     "d": "La secuencia de bases del ADN que tiene la información de una proteína: la codifica.",
     "ej": "Una serie de codones, desde el de iniciación hasta uno de terminación."
    },
    {
     "id": "transcripcion",
     "name": "Transcripción",
     "d": "El proceso por el cual la información pasa del ADN al ARN.",
     "ej": "La información codificada en el ADN se copia a moléculas de ARN mensajero."
    },
    {
     "id": "traduccion",
     "name": "Traducción",
     "d": "El proceso en el que la información del ARN se usa para construir moléculas de proteínas.",
     "ej": "En el ribosoma, los ARNt acomodan los aminoácidos según los codones del ARNm."
    },
    {
     "id": "anticodon",
     "name": "Anticodón",
     "d": "El triplete del ARN de transferencia que es complementario de un codón del ARNm.",
     "ej": "Está en una de las asas del ARNt, que tiene forma de hoja de trébol."
    }
   ],
   "boletin": [
    {
     "tramo": 1,
     "title": "Respiración y glucólisis",
     "p": 439,
     "cards": [
      [
       "La **respiración celular** es ==una serie escalonada de oxidaciones, que permiten la liberación gradual de la energía== contenida en azúcares, grasas o proteínas. La oxidación es la pérdida de electrones; siempre que una sustancia se oxida, otra se reduce: son reacciones redox.",
       "Puede ser ==aeróbica o anaeróbica, según ocurra en presencia o en ausencia de oxígeno==. Las dos empiezan con un paso en común: la glucólisis, que se realiza en el citosol.",
       {
        "pregunta": {
         "c": "resp-celular",
         "q": "¿Con qué paso empiezan tanto la respiración aeróbica como la anaeróbica?",
         "o": [
          "*Con la glucólisis",
          "Con el ciclo de Krebs",
          "Con la cadena respiratoria"
         ],
         "x": "Se realiza en el citosol."
        }
       }
      ],
      [
       "La **glucólisis** ==se realiza en el citosol y en ausencia de oxígeno==. Son diez reacciones, cada una catalizada por una enzima, que ==transforman una molécula de glucosa en dos moléculas de [[acido-piruvico|ácido pirúvico]]==, un compuesto de tres carbonos.",
       "Al principio gasta dos ATP; después forma cuatro: la ==ganancia neta es de dos ATP==. Además se reducen dos NADH. Ocurre en la mayoría de las células vivas, procariotas y eucariotas. Lo que sigue depende de que haya o no oxígeno.",
       {
        "pregunta": {
         "c": "glucolisis",
         "q": "¿En qué se transforma la glucosa en la glucólisis?",
         "o": [
          "*En dos moléculas de ácido pirúvico",
          "En acetil-CoA",
          "En dióxido de carbono y agua"
         ],
         "x": "Con una ganancia neta de dos ATP."
        }
       }
      ]
     ]
    },
    {
     "title": "Sin oxígeno y con oxígeno",
     "p": 441,
     "cards": [
      [
       "La **fermentación** ocurre en el citosol, cuando el ácido pirúvico sigue otra ruta ==por ausencia de oxígeno==. Se transforma en ácido láctico (fermentación láctica) o en alcohol etílico (fermentación alcohólica).",
       "En los dos casos, ==la ganancia es de solo dos ATP por cada molécula de glucosa==.",
       {
        "pregunta": {
         "c": "fermentacion",
         "v": "La fermentación ocurre en presencia de oxígeno.",
         "ok": false,
         "fix": "Ocurre en ausencia de oxígeno, en el citosol."
        }
       }
      ],
      [
       "Si la célula tiene suficiente oxígeno, el piruvato entra a la mitocondria, pierde un CO2 y forma acetil-CoA.",
       "El acetil-CoA ingresa, ==en la matriz mitocondrial==, al **ciclo de Krebs** o «vía final común», donde ==se oxida hasta convertirse en CO2==. En el ciclo se reducen 3 NADH y 1 FADH2, que después entran en la cadena respiratoria.",
       {
        "pregunta": {
         "c": "krebs",
         "q": "¿Dónde ocurre el ciclo de Krebs?",
         "o": [
          "*En la matriz de la mitocondria",
          "En el citosol",
          "En las crestas mitocondriales"
         ],
         "x": "Allí se degrada el acetil-CoA."
        }
       }
      ],
      [
       "En la **cadena respiratoria**, ==los electrones del NADH y el FADH2 pasan por una serie de transportadores== (los citocromos), situados en las crestas mitocondriales, y liberan energía que forma ATP. ==El último aceptor de electrones es el oxígeno molecular==: se forma agua. Todo el proceso se conoce como fosforilación oxidativa.",
       "La respiración aerobia rinde ==30/32 ATP por glucosa==: el rendimiento en energía es mayor en aerobiosis que en anaerobiosis.",
       {
        "pregunta": {
         "c": "cadena-resp",
         "q": "¿Cuál es el último aceptor de electrones de la cadena respiratoria?",
         "o": [
          "*El oxígeno",
          "El dióxido de carbono",
          "El ácido pirúvico"
         ],
         "x": "Por eso se forma agua."
        }
       },
       {
        "pregunta": {
         "c": "resp-celular",
         "v": "La respiración rinde más energía en aerobiosis que en anaerobiosis.",
         "ok": true,
         "x": "30/32 ATP por glucosa contra solo 2."
        }
       }
      ]
     ]
    },
    {
     "tramo": 2,
     "title": "Fotosíntesis",
     "p": 444,
     "cards": [
      [
       "La **fotosíntesis** es el proceso por el que ==los organismos con clorofila== (las plantas verdes, las algas y algunas bacterias) ==capturan energía en forma de luz y la transforman en energía química==.",
       "En resumen: dióxido de carbono y agua, con luz y clorofila, dan hidratos de carbono y oxígeno.",
       {
        "pregunta": {
         "c": "fotosintesis",
         "q": "¿Qué produce la fotosíntesis?",
         "o": [
          "*Hidratos de carbono y oxígeno",
          "Dióxido de carbono y agua",
          "Ácido pirúvico y ATP"
         ],
         "x": "A partir de CO2 y agua, con la energía de la luz."
        }
       }
      ],
      [
       "Se realiza en dos etapas:",
       {
        "cmp": {
         "cols": [
          "Reacción lumínica",
          "Ciclo de Calvin"
         ],
         "rows": [
          [
           "Otros nombres",
           "Fotoquímica",
           "Reacción en la oscuridad o biosintética"
          ],
          [
           "Luz",
           "==Depende de la luz==",
           "Independiente de la luz"
          ],
          [
           "Temperatura",
           "Independiente",
           "Depende de la temperatura"
          ],
          [
           "Lugar",
           "Superficie de los tilacoides",
           "==Estroma del cloroplasto=="
          ]
         ]
        }
       },
       {
        "pregunta": {
         "c": "calvin",
         "v": "El ciclo de Calvin depende de la luz y ocurre en los tilacoides.",
         "ok": false,
         "fix": "Es independiente de la luz y ocurre en el estroma."
        }
       }
      ]
     ]
    },
    {
     "title": "Síntesis de proteínas",
     "p": 445,
     "cards": [
      [
       "La molécula que genera una característica, estructura o función en un individuo es una proteína. ==La secuencia de bases del ADN que tiene la información de esa proteína se llama **gen**.==",
       {
        "rows": [
         {
          "a": "Transcripción",
          "c": "==La información pasa del ADN al ARN==: se copia a moléculas de ARNm."
         },
         {
          "a": "Traducción",
          "c": "==La información del ARN se usa para construir proteínas.=="
         }
        ]
       },
       {
        "pregunta": {
         "c": "gen",
         "q": "¿Qué es un gen?",
         "o": [
          "*La secuencia de ADN con la información de una proteína",
          "Un triplete de bases del ARNm",
          "Una proteína del núcleo"
         ],
         "x": "El gen codifica la proteína."
        }
       },
       {
        "pregunta": {
         "c": "transcripcion",
         "q": "¿Qué pasa en la transcripción?",
         "o": [
          "*La información pasa del ADN al ARN",
          "El ARN se usa para armar una proteína",
          "El ADN se copia a sí mismo"
         ],
         "x": "Le sigue la traducción."
        }
       }
      ],
      [
       "El ARNm es una secuencia de codones: tripletes que codifican cada uno un aminoácido. Los ARNt transportan los aminoácidos desde el citoplasma hasta el ribosoma. Tienen forma de hoja de trébol, y en una de sus asas está el **anticodón**, ==el triplete complementario del codón==.",
       "El anticodón se acomoda sobre el codón complementario del ARNm. Los aminoácidos se unen entre sí por uniones peptídicas, y los ARNt se sueltan y vuelven al citoplasma. Cada ARNt transporta un solo tipo de aminoácido. Así, en el ribosoma, ==la información del ARNm se traduce en una proteína==.",
       {
        "pregunta": {
         "c": "traduccion",
         "q": "¿Dónde se realiza la traducción?",
         "o": [
          "*En el ribosoma",
          "En el núcleo",
          "En el aparato de Golgi"
         ],
         "x": "Allí se arma el polipéptido."
        }
       },
       {
        "pregunta": {
         "c": "anticodon",
         "v": "El anticodón es un triplete del ARNt, complementario de un codón del ARNm.",
         "ok": true,
         "x": "Así cada aminoácido queda en el lugar que indica el mensaje."
        }
       }
      ]
     ]
    }
   ],
   "encuentros": [
    {
     "id": "u2t4-q1",
     "ty": "pregunta",
     "c": "resp-celular",
     "p": 439,
     "k": "resp-celular",
     "q": "¿Cómo se llama la serie escalonada de oxidaciones que libera de a poco la energía de azúcares, grasas o proteínas?",
     "o": [
      "*Respiración celular",
      "Fotosíntesis",
      "Fermentación",
      "Traducción"
     ],
     "x": "Puede ser aeróbica o anaeróbica."
    },
    {
     "id": "u2t4-q2",
     "ty": "pregunta",
     "c": "resp-celular",
     "p": 439,
     "k": "resp-celular",
     "q": "Es aeróbica o anaeróbica, según haya o no oxígeno, y siempre empieza con la glucólisis. ¿Qué proceso es?",
     "o": [
      "*Respiración celular",
      "Fotosíntesis",
      "Ciclo de Calvin",
      "Transcripción"
     ],
     "x": "La glucólisis es su paso común."
    },
    {
     "id": "u2t4-q3",
     "ty": "pregunta",
     "c": "resp-celular",
     "p": 442,
     "k": "resp-celular",
     "q": "Con oxígeno rinde 30 o 32 ATP por glucosa; sin oxígeno, solo dos. ¿De qué proceso catabólico se habla?",
     "o": [
      "*Respiración celular",
      "Fotosíntesis",
      "Traducción",
      "Ciclo de Calvin"
     ],
     "x": "El rendimiento es mayor en aerobiosis."
    },
    {
     "id": "u2t4-q4",
     "ty": "pregunta",
     "c": "glucolisis",
     "p": 440,
     "k": "glucolisis",
     "q": "¿Qué etapa transforma una molécula de glucosa en dos de ácido pirúvico?",
     "o": [
      "*Glucólisis",
      "Ciclo de Krebs",
      "Cadena respiratoria",
      "Fermentación"
     ],
     "x": "Son diez reacciones."
    },
    {
     "id": "u2t4-q5",
     "ty": "pregunta",
     "c": "glucolisis",
     "p": 440,
     "k": "glucolisis",
     "q": "Ocurre en el citosol, sin oxígeno, y es el paso común de la respiración aerobia y la anaerobia. ¿Qué etapa es?",
     "o": [
      "*Glucólisis",
      "Ciclo de Krebs",
      "Cadena respiratoria",
      "Ciclo de Calvin"
     ],
     "x": "Después viene la fermentación o el ciclo de Krebs."
    },
    {
     "id": "u2t4-q6",
     "ty": "pregunta",
     "c": "glucolisis",
     "p": 441,
     "k": "glucolisis",
     "q": "Deja una ganancia neta de dos ATP y ocurre en casi todas las células, procariotas y eucariotas. ¿Qué etapa es?",
     "o": [
      "*Glucólisis",
      "Cadena respiratoria",
      "Ciclo de Krebs",
      "Fotosíntesis"
     ],
     "x": "Gasta dos ATP y forma cuatro."
    },
    {
     "id": "u2t4-q7",
     "ty": "pregunta",
     "c": "glucolisis",
     "p": 440,
     "k": "acido-piruvico",
     "q": "¿En qué compuesto de tres carbonos queda transformada la glucosa al final de la glucólisis?",
     "o": [
      "*Ácido pirúvico",
      "Acetil-CoA",
      "Ácido láctico",
      "Alcohol etílico"
     ],
     "x": "Una glucosa da dos moléculas de ácido pirúvico."
    },
    {
     "id": "u2t4-q8",
     "ty": "pregunta",
     "c": "fermentacion",
     "p": 441,
     "k": "fermentacion",
     "q": "¿Por qué proceso el ácido pirúvico se transforma en ácido láctico o en alcohol etílico, cuando falta oxígeno?",
     "o": [
      "*Fermentación",
      "Ciclo de Krebs",
      "Cadena respiratoria",
      "Glucólisis"
     ],
     "x": "Ocurre en el citosol."
    },
    {
     "id": "u2t4-q9",
     "ty": "pregunta",
     "c": "fermentacion",
     "p": 441,
     "k": "fermentacion",
     "q": "Puede ser láctica o alcohólica, y deja una ganancia de solo dos ATP por glucosa. ¿Qué proceso es?",
     "o": [
      "*Fermentación",
      "Ciclo de Krebs",
      "Cadena respiratoria",
      "Fotosíntesis"
     ],
     "x": "Rinde mucho menos que la respiración aerobia."
    },
    {
     "id": "u2t4-q10",
     "ty": "pregunta",
     "c": "fermentacion",
     "p": 441,
     "k": "fermentacion",
     "q": "Con oxígeno, el ácido pirúvico entra a la mitocondria. ¿Qué ruta sigue, en cambio, cuando no hay oxígeno?",
     "o": [
      "*Fermentación",
      "Ciclo de Krebs",
      "Cadena respiratoria",
      "Ciclo de Calvin"
     ],
     "x": "Se queda en el citosol y fermenta."
    },
    {
     "id": "u2t4-q11",
     "ty": "pregunta",
     "c": "krebs",
     "p": 442,
     "k": "krebs",
     "q": "¿En qué serie de reacciones de la matriz mitocondrial se degrada el acetil-CoA?",
     "o": [
      "*Ciclo de Krebs",
      "Glucólisis",
      "Cadena respiratoria",
      "Ciclo de Calvin"
     ],
     "x": "Se oxida hasta CO2."
    },
    {
     "id": "u2t4-q12",
     "ty": "pregunta",
     "c": "krebs",
     "p": 442,
     "k": "krebs",
     "q": "Se la conoce como «vía final común»: oxida el acetil-CoA y reduce NADH y FADH2. ¿Qué etapa es?",
     "o": [
      "*Ciclo de Krebs",
      "Glucólisis",
      "Fermentación",
      "Cadena respiratoria"
     ],
     "x": "Los compuestos reducidos van a la cadena respiratoria."
    },
    {
     "id": "u2t4-q13",
     "ty": "pregunta",
     "c": "krebs",
     "p": 443,
     "k": "krebs",
     "q": "La glucólisis ocurre en el citosol. ¿Qué etapa de la respiración aerobia ocurre en la matriz de la mitocondria?",
     "o": [
      "*Ciclo de Krebs",
      "Cadena respiratoria",
      "Fermentación",
      "Ciclo de Calvin"
     ],
     "x": "La cadena respiratoria está en las crestas."
    },
    {
     "id": "u2t4-q14",
     "ty": "pregunta",
     "c": "cadena-resp",
     "p": 443,
     "k": "cadena-resp",
     "q": "¿En qué etapa los electrones del NADH y el FADH2 pasan por una serie de transportadores y liberan energía que forma ATP?",
     "o": [
      "*Cadena respiratoria",
      "Ciclo de Krebs",
      "Glucólisis",
      "Fermentación"
     ],
     "x": "Los transportadores son los citocromos."
    },
    {
     "id": "u2t4-q15",
     "ty": "pregunta",
     "c": "cadena-resp",
     "p": 444,
     "k": "cadena-resp",
     "q": "Ocurre en las crestas mitocondriales, y su último aceptor de electrones es el oxígeno, que forma agua. ¿Qué etapa es?",
     "o": [
      "*Cadena respiratoria",
      "Ciclo de Krebs",
      "Glucólisis",
      "Ciclo de Calvin"
     ],
     "x": "Es la última etapa de la respiración aerobia."
    },
    {
     "id": "u2t4-q16",
     "ty": "pregunta",
     "c": "cadena-resp",
     "p": 442,
     "k": "cadena-resp",
     "q": "El ciclo de Krebs ocurre en la matriz. ¿Qué etapa ocurre en la membrana interna de la mitocondria?",
     "o": [
      "*Cadena respiratoria",
      "Glucólisis",
      "Fermentación",
      "Ciclo de Calvin"
     ],
     "x": "Allí se sintetiza la mayor parte del ATP."
    },
    {
     "id": "u2t4-q17",
     "ty": "pregunta",
     "c": "fotosintesis",
     "p": 444,
     "k": "fotosintesis",
     "q": "¿Por qué proceso los organismos con clorofila capturan la energía de la luz y la transforman en energía química?",
     "o": [
      "*Fotosíntesis",
      "Respiración celular",
      "Fermentación",
      "Glucólisis"
     ],
     "x": "Lo hacen las plantas verdes, las algas y algunas bacterias."
    },
    {
     "id": "u2t4-q18",
     "ty": "pregunta",
     "c": "fotosintesis",
     "p": 444,
     "k": "fotosintesis",
     "q": "A partir de dióxido de carbono y agua, con luz y clorofila, produce hidratos de carbono y oxígeno. ¿Qué proceso es?",
     "o": [
      "*Fotosíntesis",
      "Respiración celular",
      "Fermentación",
      "Ciclo de Krebs"
     ],
     "x": "Tiene una reacción lumínica y una en la oscuridad."
    },
    {
     "id": "u2t4-q19",
     "ty": "pregunta",
     "c": "fotosintesis",
     "p": 444,
     "k": "fotosintesis",
     "q": "Un proceso degrada la glucosa y libera energía. ¿Qué proceso anabólico, en cambio, la fabrica con la energía de la luz?",
     "o": [
      "*Fotosíntesis",
      "Respiración celular",
      "Glucólisis",
      "Fermentación"
     ],
     "x": "Fotosíntesis: anabólica. Respiración: catabólica."
    },
    {
     "id": "u2t4-q20",
     "ty": "pregunta",
     "c": "gen",
     "p": 446,
     "k": "gen",
     "q": "¿Cómo se llama la secuencia de bases del ADN que tiene la información de una proteína?",
     "o": [
      "*Gen",
      "Codón",
      "Anticodón",
      "Nucleótido"
     ],
     "x": "El gen codifica la proteína."
    },
    {
     "id": "u2t4-q21",
     "ty": "pregunta",
     "c": "gen",
     "p": 446,
     "k": "gen",
     "q": "Es un tramo de ADN formado por una serie de codones, desde una señal de inicio hasta una de terminación. ¿Qué es?",
     "o": [
      "*Gen",
      "Codón",
      "Anticodón",
      "Cromatina"
     ],
     "x": "Codifica la información para sintetizar una proteína."
    },
    {
     "id": "u2t4-q22",
     "ty": "pregunta",
     "c": "gen",
     "p": 446,
     "k": "gen",
     "q": "Un codón indica un aminoácido. ¿Qué tramo de ADN tiene la información de una proteína entera?",
     "o": [
      "*Gen",
      "Anticodón",
      "Nucleótido",
      "Codón"
     ],
     "x": "Un gen está constituido por una serie de codones."
    },
    {
     "id": "u2t4-q23",
     "ty": "pregunta",
     "c": "transcripcion",
     "p": 446,
     "k": "transcripcion",
     "q": "¿Cómo se llama el proceso por el cual la información pasa del ADN al ARN?",
     "o": [
      "*Transcripción",
      "Traducción",
      "Replicación",
      "Glucólisis"
     ],
     "x": "Se copia a moléculas de ARNm."
    },
    {
     "id": "u2t4-q24",
     "ty": "pregunta",
     "c": "transcripcion",
     "p": 446,
     "k": "transcripcion",
     "q": "En el núcleo, la información codificada en el ADN se copia a una molécula de ARN mensajero. ¿Qué proceso es?",
     "o": [
      "*Transcripción",
      "Traducción",
      "Replicación",
      "Fermentación"
     ],
     "x": "Después el ARNm sale al citoplasma."
    },
    {
     "id": "u2t4-q25",
     "ty": "pregunta",
     "c": "transcripcion",
     "p": 446,
     "k": "transcripcion",
     "q": "En la replicación, el ADN se copia a ADN. ¿En qué proceso su información se copia, en cambio, a ARN?",
     "o": [
      "*Transcripción",
      "Traducción",
      "Fotosíntesis",
      "Glucólisis"
     ],
     "x": "ADN → ARN: transcripción."
    },
    {
     "id": "u2t4-q26",
     "ty": "pregunta",
     "c": "traduccion",
     "p": 446,
     "k": "traduccion",
     "q": "¿Cómo se llama el proceso en el que la información del ARN se usa para construir una proteína?",
     "o": [
      "*Traducción",
      "Transcripción",
      "Replicación",
      "Fermentación"
     ],
     "x": "Ocurre en el ribosoma."
    },
    {
     "id": "u2t4-q27",
     "ty": "pregunta",
     "c": "traduccion",
     "p": 445,
     "k": "traduccion",
     "q": "En el ribosoma, los ARNt acomodan los aminoácidos según los codones del ARNm, y estos se unen por uniones peptídicas. ¿Qué proceso es?",
     "o": [
      "*Traducción",
      "Transcripción",
      "Replicación",
      "Glucólisis"
     ],
     "x": "Así se arma el polipéptido."
    },
    {
     "id": "u2t4-q28",
     "ty": "pregunta",
     "c": "traduccion",
     "p": 446,
     "k": "traduccion",
     "q": "Un proceso va del ADN al ARN. ¿Cuál va, después, del ARN a la proteína?",
     "o": [
      "*Traducción",
      "Replicación",
      "Fotosíntesis",
      "Transcripción"
     ],
     "x": "ARN → proteína: traducción."
    },
    {
     "id": "u2t4-o1",
     "ty": "pregunta",
     "c": "calvin",
     "p": 445,
     "q": "¿Dónde se realiza el ciclo de Calvin?",
     "o": [
      "*En el estroma del cloroplasto",
      "En los tilacoides",
      "En la matriz mitocondrial"
     ],
     "x": "Es la reacción en la oscuridad de la fotosíntesis."
    },
    {
     "id": "u2t4-o2",
     "ty": "pregunta",
     "c": "anticodon",
     "p": 445,
     "q": "¿En qué molécula está el anticodón?",
     "o": [
      "*En el ARN de transferencia",
      "En el ARN mensajero",
      "En el ADN"
     ],
     "x": "Es complementario del codón del ARNm."
    },
    {
     "id": "u2t4-f1",
     "ty": "formulario",
     "c": "glucolisis",
     "p": 440,
     "titulo": "El paso común",
     "text": "La {0} ocurre en el {1} y en ausencia de oxígeno: transforma una molécula de glucosa en dos de {2}, con una ganancia neta de {3} ATP.",
     "b": [
      [
       "*glucólisis",
       "fermentación",
       "cadena respiratoria"
      ],
      [
       "*citosol",
       "núcleo",
       "estroma"
      ],
      [
       "*ácido pirúvico",
       "acetil-CoA",
       "ácido láctico"
      ],
      [
       "*dos",
       "cuatro",
       "treinta"
      ]
     ],
     "x": "Gasta dos ATP y forma cuatro.",
     "k": [
      "glucolisis",
      null,
      "acido-piruvico",
      null
     ]
    },
    {
     "id": "u2t4-f2",
     "ty": "formulario",
     "c": "krebs",
     "p": 442,
     "titulo": "Con oxígeno",
     "text": "El acetil-CoA se degrada en el {0}, en la matriz de la mitocondria. Los compuestos reducidos pasan a la {1}, en las crestas, donde el último aceptor de electrones es el {2}.",
     "b": [
      [
       "*ciclo de Krebs",
       "ciclo de Calvin",
       "citosol"
      ],
      [
       "*cadena respiratoria",
       "glucólisis",
       "fermentación"
      ],
      [
       "*oxígeno",
       "dióxido de carbono",
       "agua"
      ]
     ],
     "x": "Matriz: ciclo de Krebs. Crestas: cadena respiratoria.",
     "k": [
      "krebs",
      "cadena-resp",
      null
     ]
    },
    {
     "id": "u2t4-f3",
     "ty": "formulario",
     "c": "fotosintesis",
     "p": 444,
     "titulo": "Dos etapas",
     "text": "En la {0}, la reacción lumínica ocurre en los {1} y depende de la luz; el {2} ocurre en el estroma y depende de la temperatura.",
     "b": [
      [
       "*fotosíntesis",
       "respiración celular",
       "fermentación"
      ],
      [
       "*tilacoides",
       "ribosomas",
       "lisosomas"
      ],
      [
       "*ciclo de Calvin",
       "ciclo de Krebs",
       "citosol"
      ]
     ],
     "x": "Lumínica: tilacoides. Calvin: estroma.",
     "k": [
      "fotosintesis",
      "tilacoides",
      "calvin"
     ]
    },
    {
     "id": "u2t4-f4",
     "ty": "formulario",
     "c": "transcripcion",
     "p": 446,
     "titulo": "Del ADN a la proteína",
     "text": "La información del ADN pasa al ARN en la {0}, y del ARN a la proteína en la {1}. El tramo de ADN que codifica una proteína es un {2}.",
     "b": [
      [
       "*transcripción",
       "traducción",
       "replicación"
      ],
      [
       "*traducción",
       "transcripción",
       "replicación"
      ],
      [
       "*gen",
       "codón",
       "anticodón"
      ]
     ],
     "x": "ADN → ARN → proteína.",
     "k": [
      "transcripcion",
      "traduccion",
      "gen"
     ]
    },
    {
     "id": "u2t4-a1",
     "ty": "afirmacion",
     "c": "glucolisis",
     "p": 440,
     "s": [
      "=La glucólisis",
      "se realiza en el citosol, en ausencia de oxígeno,",
      "y transforma una glucosa en dos moléculas de ácido pirúvico."
     ],
     "x": "Es el paso común de las dos respiraciones."
    },
    {
     "id": "u2t4-a2",
     "ty": "afirmacion",
     "c": "glucolisis",
     "p": 440,
     "tipo": "dato",
     "s": [
      "=La glucólisis",
      "*se realiza en la matriz de la mitocondria",
      "y deja una ganancia neta de dos ATP."
     ],
     "fix": "Se realiza en el citosol.",
     "x": "En la matriz ocurre el ciclo de Krebs.",
     "nivel": 2
    },
    {
     "id": "u2t4-a3",
     "ty": "afirmacion",
     "c": "fermentacion",
     "p": 441,
     "tipo": "dato",
     "s": [
      "=La fermentación,",
      "que ocurre en ausencia de oxígeno,",
      "*deja una ganancia de 30 ATP por glucosa."
     ],
     "fix": "Solo dos ATP por glucosa.",
     "x": "30/32 ATP es el rendimiento de la respiración aerobia."
    },
    {
     "id": "u2t4-a4",
     "ty": "afirmacion",
     "c": "fermentacion",
     "p": 441,
     "s": [
      "=En la fermentación,",
      "el ácido pirúvico se transforma en ácido láctico",
      "o en alcohol etílico."
     ],
     "x": "Fermentación láctica y alcohólica."
    },
    {
     "id": "u2t4-a5",
     "ty": "afirmacion",
     "c": "krebs",
     "p": 442,
     "tipo": "concepto",
     "s": [
      "=La etapa de la respiración aerobia que ocurre en las crestas mitocondriales, con los citocromos,",
      "*es el ciclo de Krebs."
     ],
     "fix": "Es la cadena respiratoria.",
     "x": "El ciclo de Krebs ocurre en la matriz.",
     "nivel": 2
    },
    {
     "id": "u2t4-a6",
     "ty": "afirmacion",
     "c": "cadena-resp",
     "p": 444,
     "s": [
      "=En la cadena respiratoria,",
      "el último aceptor de electrones es el oxígeno molecular",
      "y, como consecuencia, se forma agua."
     ],
     "x": "Por eso esta respiración es aerobia."
    },
    {
     "id": "u2t4-a7",
     "ty": "afirmacion",
     "c": "fotosintesis",
     "p": 444,
     "tipo": "dato",
     "s": [
      "=En la fotosíntesis,",
      "la reacción lumínica depende de la luz",
      "*y se lleva a cabo en el estroma del cloroplasto."
     ],
     "fix": "Se lleva a cabo en la superficie de los tilacoides.",
     "x": "En el estroma ocurre el ciclo de Calvin.",
     "nivel": 2
    },
    {
     "id": "u2t4-a8",
     "ty": "afirmacion",
     "c": "fotosintesis",
     "p": 444,
     "s": [
      "=La fotosíntesis",
      "la realizan los organismos con clorofila",
      "y transforma la energía de la luz en energía química."
     ],
     "x": "Plantas verdes, algas y algunas bacterias."
    },
    {
     "id": "u2t4-a9",
     "ty": "afirmacion",
     "c": "transcripcion",
     "p": 446,
     "tipo": "concepto",
     "s": [
      "=El proceso por el cual la información pasa del ADN al ARN",
      "*es la traducción."
     ],
     "fix": "Es la transcripción.",
     "x": "La traducción va del ARN a la proteína."
    },
    {
     "id": "u2t4-a10",
     "ty": "afirmacion",
     "c": "traduccion",
     "p": 446,
     "s": [
      "=El proceso en el que la información del ARN se usa para construir proteínas",
      "es la traducción."
     ],
     "x": "Ocurre en los ribosomas."
    },
    {
     "id": "u2t4-a11",
     "ty": "afirmacion",
     "c": "gen",
     "p": 446,
     "s": [
      "=Un gen",
      "es una secuencia de bases del ADN",
      "que tiene la información de una proteína."
     ],
     "x": "Está constituido por una serie de codones."
    },
    {
     "id": "u2t4-a12",
     "ty": "afirmacion",
     "c": "resp-celular",
     "p": 442,
     "tipo": "dato",
     "s": [
      "=El rendimiento en energía de la respiración celular",
      "*es mayor en anaerobiosis que en aerobiosis."
     ],
     "fix": "Es mayor en aerobiosis.",
     "x": "30/32 ATP con oxígeno; 2 sin oxígeno."
    },
    {
     "id": "u2t4-c1",
     "ty": "caso",
     "p": 441,
     "titulo": "El músculo exigido",
     "text": "En un esfuerzo intenso no llega suficiente oxígeno. El ácido pirúvico no entra a la mitocondria: se queda en el citosol y se transforma en ácido láctico.",
     "q": "¿Qué proceso ocurre?",
     "puerta": "fermentacion",
     "puertas": [
      "krebs",
      "fermentacion",
      "cadena-resp"
     ],
     "x": "Fermentación (láctica): la ruta del ácido pirúvico sin oxígeno."
    },
    {
     "id": "u2t4-c2",
     "ty": "caso",
     "p": 442,
     "titulo": "En la matriz",
     "text": "En una célula con oxígeno, el acetil-CoA entra a una serie de reacciones dentro de la mitocondria y sale como CO2.",
     "q": "¿Qué etapa es?",
     "puerta": "krebs",
     "puertas": [
      "glucolisis",
      "krebs",
      "fermentacion"
     ],
     "x": "Ciclo de Krebs: en la matriz mitocondrial."
    },
    {
     "id": "u2t4-c3",
     "ty": "caso",
     "p": 446,
     "titulo": "Un mensaje en el núcleo",
     "text": "Sobre un tramo de ADN se arma una molécula de ARN mensajero con esa misma información.",
     "q": "¿Qué proceso es?",
     "puerta": "transcripcion",
     "puertas": [
      "traduccion",
      "transcripcion",
      "gen"
     ],
     "x": "Transcripción: la información pasa del ADN al ARN."
    },
    {
     "id": "u2t4-p1",
     "ty": "papeles",
     "c": "calvin",
     "p": 445,
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Etapa",
        "Ciclo de Calvin"
       ],
       [
        "Otro nombre",
        "Reacción en la oscuridad"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "Luz",
        "Es independiente de la luz"
       ],
       [
        "Lugar",
        "Estroma del cloroplasto"
       ]
      ]
     },
     "x": "Depende de la temperatura, no de la luz."
    },
    {
     "id": "u2t4-p2",
     "ty": "papeles",
     "c": "glucolisis",
     "p": 440,
     "tipo": "dato",
     "a": {
      "titulo": "Ficha",
      "fijo": true,
      "campos": [
       [
        "Etapa",
        "Glucólisis"
       ],
       [
        "Lugar",
        "Citosol"
       ]
      ]
     },
     "b": {
      "titulo": "Datos",
      "campos": [
       [
        "Oxígeno",
        "*Lo necesita"
       ],
       [
        "Producto",
        "Dos moléculas de ácido pirúvico"
       ]
      ]
     },
     "fix": "Se realiza en ausencia de oxígeno.",
     "x": "Es el paso común de la respiración aerobia y la anaerobia."
    },
    {
     "id": "u2t4-q29",
     "ty": "pregunta",
     "c": "cadena-resp",
     "p": 443,
     "k": "cadena-resp",
     "q": "Los electrones bajan por los citocromos de las crestas hasta el oxígeno, y la energía que liberan forma ATP. ¿Qué etapa es?",
     "o": [
      "*Cadena respiratoria",
      "Ciclo de Krebs",
      "Glucólisis",
      "Fermentación"
     ],
     "x": "La cadena respiratoria.",
     "reserva": true
    },
    {
     "id": "u2t4-c4",
     "ty": "caso",
     "p": 445,
     "titulo": "En el ribosoma",
     "text": "La secuencia de codones de un ARNm se va convirtiendo en una cadena de aminoácidos.",
     "q": "¿Qué proceso es?",
     "puerta": "traduccion",
     "puertas": [
      "transcripcion",
      "traduccion",
      "glucolisis"
     ],
     "x": "Traducción: la información del ARN se usa para construir la proteína.",
     "reserva": true
    }
   ]
  }
 ],
 "glosario": {
  "membrana-plasmatica": {
   "w": "Membrana plasmática",
   "p": 423,
   "d": "La envoltura de todas las células: separa el medio interno del externo y regula el flujo de sustancias."
  },
  "pared-celular": {
   "w": "Pared celular",
   "p": 425,
   "d": "La cubierta externa, rígida o semirrígida, que rodea a la membrana en procariotas, plantas y hongos; las células animales no la tienen."
  },
  "mesosoma": {
   "w": "Mesosoma",
   "p": 425,
   "d": "Invaginación de la membrana plasmática de los procariotas, relacionada con la división celular y la respiración."
  },
  "glicocalix": {
   "w": "Glicocálix",
   "p": 426,
   "d": "El conjunto de oligosacáridos de glicolípidos y glicoproteínas, que sobresale hacia el exterior de la membrana."
  },
  "transp-pasivo": {
   "w": "Transporte pasivo",
   "p": 427,
   "d": "El transporte a través de la membrana que no gasta energía: la sustancia se mueve a favor de su gradiente."
  },
  "bomba-na-k": {
   "w": "Bomba de sodio-potasio",
   "p": 428,
   "d": "Mecanismo de transporte activo: por cada ATP expulsa tres iones sodio de la célula y hace entrar dos de potasio."
  },
  "endocitosis": {
   "w": "Endocitosis",
   "p": 428,
   "d": "La incorporación de materiales de mayor tamaño a la célula: fagocitosis (sólidos) y pinocitosis (líquidos)."
  },
  "eucromatina": {
   "w": "Eucromatina",
   "p": 430,
   "d": "La cromatina que no está condensada: está transcribiendo al ARNm."
  },
  "heterocromatina": {
   "w": "Heterocromatina",
   "p": 430,
   "d": "La cromatina que está condensada."
  },
  "endomembranas": {
   "w": "Sistema de endomembranas",
   "p": 430,
   "d": "El conjunto de los retículos endoplásmicos, liso y rugoso, y el complejo de Golgi."
  },
  "autofagia": {
   "w": "Autofagia",
   "p": 434,
   "d": "La autodigestión de la célula por sus lisosomas: renueva organitos viejos y elementos del citosol."
  },
  "crestas": {
   "w": "Crestas mitocondriales",
   "p": 434,
   "d": "Los pliegues de la membrana interna de la mitocondria, donde está la cadena respiratoria."
  },
  "tilacoides": {
   "w": "Tilacoides",
   "p": 435,
   "d": "Los sacos aplanados del interior del cloroplasto, donde están los pigmentos; apilados forman las granas."
  },
  "microtubulos": {
   "w": "Microtúbulos",
   "p": 437,
   "d": "Cilindros huecos de tubulina: mantienen la forma de la célula, sostienen cilios y flagelos y forman el huso mitótico."
  },
  "microfilamentos": {
   "w": "Microfilamentos",
   "p": 437,
   "d": "Filamentos delgadísimos de actina, no huecos; con la miosina producen la contracción muscular."
  },
  "huso": {
   "w": "Huso mitótico",
   "p": 439,
   "d": "La estructura de microtúbulos que distribuye equitativamente el material hereditario entre las células hijas."
  },
  "acido-piruvico": {
   "w": "Ácido pirúvico",
   "p": 440,
   "d": "El compuesto de tres carbonos en que queda transformada la glucosa al final de la glucólisis."
  }
 },
 "relaciones": [
  [
   "procariota",
   "nucleoide",
   "guarda ahí su ADN"
  ],
  [
   "eucariota",
   "nucleo",
   "guarda ahí su ADN"
  ],
  [
   "mosaico",
   "prot-membrana",
   "las incluye, insertadas en la bicapa"
  ],
  [
   "transp-activo",
   "potencial",
   "lo genera"
  ],
  [
   "rer",
   "golgi",
   "le envía lo que fabrica"
  ],
  [
   "golgi",
   "lisosomas",
   "los forma"
  ],
  [
   "nucleolo",
   "ribosomas",
   "fabrica sus subunidades"
  ],
  [
   "ribosomas",
   "rer",
   "adheridos, lo hacen rugoso"
  ],
  [
   "centriolos",
   "cilios-flagelos",
   "modificados, son su cuerpo basal"
  ],
  [
   "mitocondrias",
   "krebs",
   "ocurre en su matriz"
  ],
  [
   "mitocondrias",
   "cadena-resp",
   "ocurre en sus crestas"
  ],
  [
   "cloroplastos",
   "fotosintesis",
   "ocurre en ellos"
  ],
  [
   "glucolisis",
   "fermentacion",
   "sin oxígeno, le sigue"
  ],
  [
   "glucolisis",
   "krebs",
   "con oxígeno, le sigue"
  ],
  [
   "krebs",
   "cadena-resp",
   "le entrega NADH y FADH2"
  ],
  [
   "fotosintesis",
   "calvin",
   "es su segunda etapa"
  ],
  [
   "gen",
   "transcripcion",
   "se copia a ARNm"
  ],
  [
   "transcripcion",
   "traduccion",
   "le sigue"
  ],
  [
   "traduccion",
   "ribosomas",
   "ocurre en ellos"
  ]
 ],
 "pares": [
  [
   "procariota",
   "eucariota",
   "la procariota no tiene núcleo ni orgánulos membranosos; la eucariota, sí"
  ],
  [
   "nucleoide",
   "nucleo",
   "el nucleoide es una región sin membrana; el núcleo es un orgánulo con doble membrana"
  ],
  [
   "dif-simple",
   "dif-facilitada",
   "en la simple la sustancia cruza sola; en la facilitada necesita una permeasa. Las dos son pasivas"
  ],
  [
   "dif-facilitada",
   "transp-activo",
   "las dos usan proteínas, pero la difusión facilitada no gasta energía y el transporte activo, sí"
  ],
  [
   "osmosis",
   "dialisis",
   "en la ósmosis difunde el disolvente; en la diálisis, el soluto"
  ],
  [
   "fagocitosis",
   "pinocitosis",
   "la fagocitosis incorpora sólidos; la pinocitosis, líquidos"
  ],
  [
   "fagocitosis",
   "exocitosis",
   "la fagocitosis hace entrar materiales; la exocitosis los saca"
  ],
  [
   "nucleo",
   "nucleolo",
   "el núcleo guarda toda la información; el nucléolo, adentro, fabrica los ARN ribosómicos"
  ],
  [
   "rer",
   "rel",
   "el RER tiene ribosomas y sintetiza proteínas; el REL no tiene y sintetiza grasas"
  ],
  [
   "lisosomas",
   "peroxisomas",
   "los lisosomas tienen enzimas hidrolíticas (digieren); los peroxisomas, peroxidasas y catalasas"
  ],
  [
   "mitocondrias",
   "cloroplastos",
   "las mitocondrias hacen la respiración aerobia; los cloroplastos, la fotosíntesis"
  ],
  [
   "glucolisis",
   "krebs",
   "la glucólisis ocurre en el citosol, sin oxígeno; el ciclo de Krebs, en la matriz mitocondrial, con oxígeno"
  ],
  [
   "krebs",
   "cadena-resp",
   "el ciclo de Krebs ocurre en la matriz; la cadena respiratoria, en las crestas"
  ],
  [
   "fermentacion",
   "resp-celular",
   "la fermentación es la ruta sin oxígeno (2 ATP); la respiración aerobia rinde 30/32 ATP"
  ],
  [
   "krebs",
   "calvin",
   "el de Krebs es de la respiración (mitocondria); el de Calvin, de la fotosíntesis (cloroplasto)"
  ],
  [
   "fotosintesis",
   "resp-celular",
   "la fotosíntesis fabrica glucosa con energía de la luz; la respiración la degrada y libera energía"
  ],
  [
   "transcripcion",
   "traduccion",
   "la transcripción va del ADN al ARN; la traducción, del ARN a la proteína"
  ]
 ]
});
