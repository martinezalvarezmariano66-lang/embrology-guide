// Flashcards de Embriología
// Fuentes: Moore & Persaud "Embriología Clínica" 10ª ed.; Sadler "Langman" 14ª ed.; Carlson "Embriología Humana" 5ª ed.

export const FLASHCARDS = [
  // --- SEMANAS 1-2 ---
  {
    id: 1,
    week: [1, 2],
    categoria: 'Fecundación',
    pregunta: '¿Dónde ocurre normalmente la fecundación?',
    respuesta: 'En la ampolla de la trompa uterina (de Falopio). El espermatozoide penetra la zona pelúcida y la membrana plasmática del ovocito II, completando la meiosis II y formando el cigoto.',
    referencia: 'Moore & Persaud, Cap. 2',
    dificultad: 'básica',
  },
  {
    id: 2,
    week: [1, 2],
    categoria: 'Segmentación',
    pregunta: '¿Qué es la segmentación y cuándo ocurre?',
    respuesta: 'Serie de divisiones mitóticas del cigoto que producen células hijas (blastómeras) de tamaño progresivamente menor, sin crecimiento entre divisiones. Ocurre durante el transporte tubárico (días 2-4).',
    referencia: 'Sadler, Cap. 2',
    dificultad: 'básica',
  },
  {
    id: 3,
    week: [1, 2],
    categoria: 'Blastocisto',
    pregunta: '¿Cuáles son las dos poblaciones celulares del blastocisto?',
    respuesta: '1) Masa celular interna (embrioblasto): origina el embrión propiamente dicho. 2) Masa celular externa (trofoblasto): origina la placenta y membranas extraembrionarias.',
    referencia: 'Moore & Persaud, Cap. 2',
    dificultad: 'intermedia',
  },
  {
    id: 4,
    week: [2],
    categoria: 'Implantación',
    pregunta: '¿Cuándo y cómo se produce la implantación?',
    respuesta: 'Día 6-7: el blastocisto se adhiere al epitelio endometrial. El trofoblasto se diferencia en citotrofoblasto y sincitiotrofoblasto. Este último invade el estroma endometrial. La implantación completa ocurre alrededor del día 10-12.',
    referencia: 'Sadler, Cap. 2',
    dificultad: 'intermedia',
  },
  {
    id: 5,
    week: [2],
    categoria: 'Disco bilaminar',
    pregunta: '¿Qué es el disco embrionario bilaminar?',
    respuesta: 'Estructura formada en la segunda semana compuesta por epiblasto (capa dorsal) e hipoblasto (capa ventral). El epiblasto formará las 3 capas germinales. El hipoblasto contribuye al saco vitelino.',
    referencia: 'Carlson, Cap. 3',
    dificultad: 'intermedia',
  },

  // --- SEMANAS 3-4 ---
  {
    id: 6,
    week: [3, 4],
    categoria: 'Gastrulación',
    pregunta: '¿Qué es la gastrulación y cuál es su importancia?',
    respuesta: 'Proceso que establece las 3 capas germinales (ectodermo, mesodermo, endodermo) a partir del epiblasto. Ocurre en la 3ª semana mediante la línea primitiva. Determina los ejes corporales del embrión.',
    referencia: 'Moore & Persaud, Cap. 3',
    dificultad: 'básica',
  },
  {
    id: 7,
    week: [3, 4],
    categoria: 'Línea primitiva',
    pregunta: '¿Qué es la línea primitiva y qué estructura forma en su extremo craneal?',
    respuesta: 'Engrosamiento del epiblasto en el polo caudal del disco. Las células del epiblasto migran hacia ella e invaginan para formar el mesodermo y el endodermo. En su extremo craneal forma el nódulo primitivo (de Hensen), origen de la notocorda.',
    referencia: 'Sadler, Cap. 3',
    dificultad: 'intermedia',
  },
  {
    id: 8,
    week: [3, 4],
    categoria: 'Notocorda',
    pregunta: '¿Cuál es la función de la notocorda?',
    respuesta: 'La notocorda induce al ectodermo suprayacente (placa neural) a diferenciarse en tubo neural (proceso de inducción neural). También señaliza la formación de los somitas. En el adulto persiste como el núcleo pulposo de los discos intervertebrales.',
    referencia: 'Moore & Persaud, Cap. 3',
    dificultad: 'avanzada',
  },
  {
    id: 9,
    week: [3, 4],
    categoria: 'Neurulación',
    pregunta: '¿Qué es la neurulación y cuándo cierra el tubo neural?',
    respuesta: 'Proceso de formación del tubo neural a partir de la placa neural. El neuroporo craneal cierra el día 24-26 (semana 4). El neuroporo caudal cierra el día 26-28. El fallo en el cierre causa defectos del tubo neural (anencefalia, espina bífida).',
    referencia: 'Sadler, Cap. 3',
    dificultad: 'avanzada',
  },
  {
    id: 10,
    week: [3, 4],
    categoria: 'Corazón primitivo',
    pregunta: '¿Cuándo comienza a latir el corazón primitivo?',
    respuesta: 'El corazón primitivo tubular comienza a latir aproximadamente el día 22-23 (semana 4). Es el primer órgano funcional del embrión. Se origina de las células del mesodermo esplácnico en la región cardiogénica.',
    referencia: 'Moore & Persaud, Cap. 14',
    dificultad: 'básica',
  },
  {
    id: 11,
    week: [3, 4],
    categoria: 'Capas germinales',
    pregunta: '¿Qué tejidos origina cada capa germinal?',
    respuesta: 'Ectodermo: piel, SNC, órganos sensoriales, cresta neural. Mesodermo: músculos, esqueleto, sistema cardiovascular, urogenital, tejido conectivo. Endodermo: revestimiento del tubo digestivo, hígado, páncreas, pulmones.',
    referencia: 'Carlson, Cap. 3',
    dificultad: 'básica',
  },

  // --- SEMANAS 5-6 ---
  {
    id: 12,
    week: [5, 6],
    categoria: 'Extremidades',
    pregunta: '¿Cuándo aparecen las yemas de las extremidades?',
    respuesta: 'Extremidades superiores: semana 5 (día 28-30). Extremidades inferiores: semana 6 (día 32-34). Las superiores siempre se desarrollan antes que las inferiores. Se originan de mesénquima de la placa lateral del mesodermo.',
    referencia: 'Moore & Persaud, Cap. 17',
    dificultad: 'básica',
  },
  {
    id: 13,
    week: [5, 6],
    categoria: 'Arcos faríngeos',
    pregunta: '¿Qué son los arcos faríngeos y qué estructuras forman?',
    respuesta: 'Barras de tejido mesenquimático separadas por bolsas faríngeas y surcos. I arco: maxilar y mandíbula. II arco: huesos del oído medio (estribo, martillo, yunque). III-IV-VI arcos: cartílagos laríngeos, músculos de la deglución.',
    referencia: 'Sadler, Cap. 10',
    dificultad: 'avanzada',
  },
  {
    id: 14,
    week: [5, 6],
    categoria: 'Forma del embrión',
    pregunta: '¿Por qué el embrión adopta la forma de "C" en las semanas 5-6?',
    respuesta: 'Por el plegamiento craneocaudal y lateral del disco embrionario. El crecimiento rápido del SNC genera flexión cefálica. El plegamiento lateral transforma el disco plano en un cuerpo cilíndrico. La membrana cloacal y la cardiogénica quedan en posición ventral.',
    referencia: 'Moore & Persaud, Cap. 6',
    dificultad: 'intermedia',
  },

  // --- SEMANAS 7-8 ---
  {
    id: 15,
    week: [7, 8],
    categoria: 'Cara',
    pregunta: '¿Qué estructuras de la cara se desarrollan en semanas 7-8?',
    respuesta: 'Los procesos faciales (nasales mediales y laterales, maxilares y mandibulares) fusionan para formar el labio superior, el filtrum, el paladar primario. Los pabellones auriculares se forman de los hilillos de la oreja derivados de los arcos 1 y 2.',
    referencia: 'Sadler, Cap. 10',
    dificultad: 'avanzada',
  },
  {
    id: 16,
    week: [7, 8],
    categoria: 'Hernia umbilical fisiológica',
    pregunta: '¿Qué es la hernia umbilical fisiológica?',
    respuesta: 'En semana 6-8, los intestinos en rápido crecimiento hernian hacia el cordón umbilical porque la cavidad abdominal es demasiado pequeña. Regresan al abdomen en la semana 10-12. Es un proceso NORMAL; no confundir con onfalocele patológico.',
    referencia: 'Moore & Persaud, Cap. 11',
    dificultad: 'intermedia',
  },
  {
    id: 17,
    week: [7, 8],
    categoria: 'Organogénesis',
    pregunta: '¿Por qué el período 3-8 semanas es crítico para la organogénesis?',
    respuesta: 'Es el período de mayor susceptibilidad a teratógenos (agentes que causan malformaciones). Los órganos principales se forman durante este tiempo. Un teratógeno en semana 3-4 afecta SNC y corazón; en semana 5-6 afecta extremidades; en semana 7-8 afecta el paladar.',
    referencia: 'Moore & Persaud, Cap. 9',
    dificultad: 'avanzada',
  },

  // --- SEMANAS 9-12 ---
  {
    id: 18,
    week: [9, 10, 11, 12],
    categoria: 'Período fetal',
    pregunta: '¿Cuándo comienza el período fetal y qué lo caracteriza?',
    respuesta: 'Comienza en semana 9. La diferencia respecto al período embrionario es que no hay organogénesis de novo sino maduración y crecimiento de órganos ya formados. El feto es menos susceptible a teratógenos estructurales pero sí a alteraciones funcionales.',
    referencia: 'Carlson, Cap. 7',
    dificultad: 'básica',
  },
  {
    id: 19,
    week: [9, 10, 11, 12],
    categoria: 'Cabeza fetal',
    pregunta: '¿Por qué la cabeza del feto es desproporcionalmente grande en semanas 9-12?',
    respuesta: 'El cerebro crece muy rápidamente en este período (proliferación neuronal). La cabeza representa casi el 50% de la longitud craneocaudal. La relación cabeza/cuerpo se "normaliza" progresivamente hasta el nacimiento, donde representa ~1/4 del total.',
    referencia: 'Sadler, Cap. 7',
    dificultad: 'intermedia',
  },
  {
    id: 20,
    week: [11, 12],
    categoria: 'Sexo fetal',
    pregunta: '¿Cuándo se puede determinar el sexo fetal por ecografía?',
    respuesta: 'Los genitales externos se diferencian entre semanas 9-12. Por ecografía transabdominal, el sexo puede determinarse con mayor confianza desde semana 14-16. La determinación cromosómica (XX/XY) ocurre en la fecundación.',
    referencia: 'Moore & Persaud, Cap. 13',
    dificultad: 'intermedia',
  },

  // --- SEMANAS 13-20 ---
  {
    id: 21,
    week: [13, 14, 15, 16],
    categoria: 'Lanugo y vérnix',
    pregunta: '¿Qué es el lanugo y la vérnix caseosa?',
    respuesta: 'Lanugo: pelo fino que cubre el cuerpo fetal desde semana 13, presente hasta semanas antes del parto. Vérnix caseosa: secreción sebácea blanquecina que protege la piel del feto del líquido amniótico. Ambos aparecen en semana 13-17.',
    referencia: 'Sadler, Cap. 7',
    dificultad: 'básica',
  },
  {
    id: 22,
    week: [16, 17, 18, 19, 20],
    categoria: 'Movimientos fetales',
    pregunta: '¿Cuándo percibe la madre los movimientos fetales por primera vez?',
    respuesta: 'El "quickening" (primer movimiento percibido por la madre) ocurre entre semanas 16-20, típicamente semana 18 en primíparas y semana 16 en multíparas. Los movimientos fetales reales comienzan mucho antes (semana 8-9) pero son demasiado débiles.',
    referencia: 'Moore & Persaud, Cap. 7',
    dificultad: 'básica',
  },
  {
    id: 23,
    week: [20],
    categoria: 'Ecografía morfológica',
    pregunta: '¿Por qué la ecografía de semana 20 es la más importante?',
    respuesta: 'La ecografía morfológica de semana 18-22 permite evaluar todas las estructuras anatómicas fetales: cerebro, corazón (4 cámaras), columna, abdomen, extremidades, labio, paladar, riñones. Es el momento ideal por tamaño y posición fetal.',
    referencia: 'ISUOG Guidelines, 2013',
    dificultad: 'intermedia',
  },

  // --- SEMANAS 21-30 ---
  {
    id: 24,
    week: [22, 23, 24],
    categoria: 'Viabilidad',
    pregunta: '¿Cuál es el límite de viabilidad fetal y por qué?',
    respuesta: 'Semana 22-24 (peso ~500g). El factor limitante principal es la madurez pulmonar: los pulmones necesitan alvéolos funcionales y surfactante suficiente. Los neumocitos tipo II producen surfactante desde semana 20 pero en cantidad insuficiente antes de la semana 24.',
    referencia: 'Carlson, Cap. 7',
    dificultad: 'avanzada',
  },
  {
    id: 25,
    week: [24, 25, 26],
    categoria: 'Surfactante',
    pregunta: '¿Qué es el surfactante pulmonar y por qué es esencial?',
    respuesta: 'Mezcla de fosfolípidos (principalmente DPPC) producida por neumocitos tipo II. Reduce la tensión superficial alveolar, evitando el colapso alveolar en la espiración. Su deficiencia causa Síndrome de Dificultad Respiratoria (SDR) en prematuros.',
    referencia: 'Moore & Persaud, Cap. 12',
    dificultad: 'avanzada',
  },
  {
    id: 26,
    week: [26, 27, 28],
    categoria: 'SNC fetal',
    pregunta: '¿Cuándo aparecen las circunvoluciones cerebrales?',
    respuesta: 'El cerebro es liso (lisencefalia fisiológica) hasta semana 24. Las circunvoluciones primarias (surco central, surco lateral de Silvio) aparecen entre semanas 24-28. Las secundarias y terciarias se desarrollan en el tercer trimestre y primeros meses posnatales.',
    referencia: 'Sadler, Cap. 13',
    dificultad: 'avanzada',
  },

  // --- SEMANAS 31-40 ---
  {
    id: 27,
    week: [31, 32, 33, 34, 35],
    categoria: 'Tejido adiposo',
    pregunta: '¿Cuándo se acumula el tejido adiposo subcutáneo fetal?',
    respuesta: 'La grasa blanca subcutánea se deposita intensamente entre semanas 30-36, dando al feto un aspecto más redondeado. La grasa parda (termogénesis en el RN) se acumula antes, desde semana 17. Ambas son esenciales para la termorregulación postnatal.',
    referencia: 'Moore & Persaud, Cap. 7',
    dificultad: 'intermedia',
  },
  {
    id: 28,
    week: [36, 37, 38, 39, 40],
    categoria: 'Término',
    pregunta: '¿Cuál es la diferencia entre "término", "pretérmino" y "postérmino"?',
    respuesta: 'Pretérmino: < 37 semanas. Término temprano: 37-38+6. Término completo: 39-40+6 (OPTIMAL). Término tardío: 41-41+6. Postérmino: ≥ 42 semanas. Estas definiciones de la ACOG (2013) modificaron la creencia de que cualquier semana entre 37-42 era igualmente segura.',
    referencia: 'ACOG Committee Opinion 579, 2013',
    dificultad: 'avanzada',
  },
  {
    id: 29,
    week: [38, 39, 40],
    categoria: 'Inmunidad',
    pregunta: '¿Qué tipo de inmunidad adquiere el feto a término?',
    respuesta: 'Inmunidad pasiva por transferencia de IgG materna a través de la placenta (receptores FcRn en sincitiotrofoblasto). La transferencia se intensifica en el tercer trimestre. También recibe IgA secretora a través del calostro materno en el posparto.',
    referencia: 'Carlson, Cap. 15',
    dificultad: 'avanzada',
  },
  {
    id: 30,
    week: [1, 40],
    categoria: 'Resumen',
    pregunta: '¿Cuál es la diferencia entre período embrionario y fetal?',
    respuesta: 'Período embrionario (semanas 1-8): formación de órganos (organogénesis); alta susceptibilidad a teratógenos estructurales. Período fetal (semanas 9-40): crecimiento y maduración funcional; susceptibilidad a teratógenos que afectan función (SNC, endócrino).',
    referencia: 'Moore & Persaud, Cap. 1',
    dificultad: 'básica',
  },
]

export function getFlashcardsForWeek(week) {
  return FLASHCARDS.filter(card =>
    card.week.includes(week) ||
    (card.week.length === 2 && card.week[0] <= week && card.week[1] >= week)
  )
}

export function getAllFlashcards() {
  return FLASHCARDS
}
