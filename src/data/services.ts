export const plannedSummaries: Record<string, string> = {
  'paseador-perros-valencia': 'Paseos individuales adaptados a la edad, energía y rutina de cada perro.',
  'guarderia-canina-valencia': 'Cuidado diurno respetuoso, con juego, descanso y compañía.',
  'hotel-perros-valencia': 'Una propuesta de alojamiento familiar, con rutinas adaptadas y visita previa.',
  'cuidado-gatos-valencia': 'Atención personalizada que respeta el carácter, el espacio y las rutinas de cada gato.',
  'cuidados-especiales-animales-valencia': 'Cuidados adaptados a animales mayores y necesidades específicas, según pautas veterinarias.',
  'acompanamiento-veterinario-valencia': 'Apoyo a las familias para organizar visitas veterinarias programadas.',
  'estimulacion-cognitiva-perros-valencia': 'Juegos de olfato, descubrimiento y actividades adaptadas a cada perro.',
};
export const plannedApproaches: Record<string, string> = {
  'paseador-perros-valencia': 'La propuesta parte de conocer las rutinas, preferencias y necesidades del perro para adaptar cada paseo.',
  'guarderia-canina-valencia': 'La compatibilidad, el carácter, los hábitos y el descanso de cada animal serían la base del cuidado diurno.',
  'hotel-perros-valencia': 'El planteamiento del alojamiento contempla una visita previa obligatoria junto al tutor y una adaptación progresiva al espacio, con especial atención a los hábitos, la alimentación y la compatibilidad.',
  'cuidado-gatos-valencia': 'El cuidado propuesto tendría en cuenta las rutinas, el carácter, la alimentación y las necesidades específicas del gato.',
  'cuidados-especiales-animales-valencia': 'Se valorarían previamente cada necesidad y las indicaciones del profesional veterinario. No incluye diagnóstico, prescripción ni tratamiento veterinario.',
  'acompanamiento-veterinario-valencia': 'El enfoque contempla acordar previamente la cita, el transporte y las autorizaciones pertinentes. Las decisiones clínicas corresponden al veterinario y al tutor.',
  'estimulacion-cognitiva-perros-valencia': 'La idea es favorecer actividades que el perro disfrute sin forzarlo. No sustituye una valoración profesional de salud o conducta.',
};
export type Faq = { question: string; answer: string };
export type Service = {
  slug: string; name: string; title: string; description: string; intro: string;
  photo: string; alt: string; suitable: string; details: string[];
  approach: string; faqs: Faq[];
  preStay?: { title: string; requirement: string; paragraphs: string[] };
};
export const services: Service[] = [
  {
    slug: 'paseador-perros-valencia', name: 'Paseos personalizados',
    title: 'Paseadora de perros en Valencia',
    description: 'Paseos individuales para perros en Valencia, adaptados a su edad, energía y rutina. Información y disponibilidad con Ili.',
    intro: 'Un paseo no es solo salir a la calle. Es tiempo para olfatear, explorar y disfrutar del entorno a su propio ritmo. Cada perro tiene una historia y unas necesidades distintas.',
    photo: 'ilustracion-paseos.webp', alt: 'Ilustración de una cuidadora paseando a un perro por un jardín mediterráneo',
    suitable: 'Para perros de diferentes edades y niveles de energía, y familias que necesitan ayuda para incorporar paseos a su rutina diaria.',
    details: ['Paseos individuales adaptados a su ritmo y energía.', 'Rutas seguras y variadas, respetando sus necesidades.', 'Socialización controlada si la familia lo desea y resulta apropiada.', 'Resumen del paseo y fotos para la familia.'],
    approach: 'Antes del primer paseo, me interesa conocer su rutina, los lugares habituales, sus preferencias y cualquier situación que le incomode. Así podemos acordar una experiencia adecuada para él.',
    faqs: [
      { question: '¿Paseas a varios perros juntos?', answer: 'El servicio de paseo personalizado se realiza de forma individual para adaptar el ritmo y la atención.' },
      { question: '¿Puedo reservar paseos regulares?', answer: 'Sí, podemos valorar una rutina de paseos recurrentes según la disponibilidad y las necesidades de tu perro.' },
      { question: '¿Cuánto cuesta un paseo?', answer: 'Consulta indicando la duración, zona y frecuencia que necesitas para conocer las condiciones de tu servicio.' }
    ]
  },
  {
    slug: 'guarderia-canina-valencia', name: 'Guardería diurna',
    title: 'Guardería canina diurna en Valencia',
    description: 'Cuidado de día para perros en Valencia, con descanso, juegos supervisados y comunicación con su familia. Consulta disponibilidad.',
    intro: 'Si tu perro pasa muchas horas solo mientras trabajas, el cuidado diurno puede ofrecerle compañía, juego y descanso en una rutina adaptada a él.',
    photo: 'ilustracion-guarderia.webp', alt: 'Ilustración de perros jugando en un jardín con una cuidadora',
    suitable: 'Para familias que trabajan, tienen compromisos puntuales o buscan compañía durante unas horas para su perro.',
    details: ['Actividades y juegos supervisados.', 'Momentos de descanso y tranquilidad.', 'Grupos reducidos y compatibles cuando corresponda.', 'Información, fotografías y vídeos durante el cuidado.'],
    approach: 'Hablaremos primero de su carácter, hábitos, convivencia con otros perros y horarios. La compatibilidad y las necesidades de cada animal determinan si el servicio puede ser adecuado.',
    faqs: [
      { question: '¿Cómo puedo reservar un día de guardería?', answer: 'Contáctame con la fecha, horario y las necesidades de tu perro. Te confirmaré la disponibilidad y cómo preparar el encuentro.' },
      { question: '¿Y si mi perro necesita tranquilidad?', answer: 'Valoramos su forma de relacionarse, sus rutinas y sus momentos de descanso antes de acordar el cuidado.' },
      { question: '¿Puedo recibir noticias durante el día?', answer: 'Sí, mantengo comunicación con la familia y comparto fotos y vídeos durante el servicio.' }
    ]
  },
  {
    slug: 'hotel-perros-valencia', name: 'Alojamiento familiar',
    title: 'Hotel y alojamiento familiar para perros en Valencia',
    description: 'Hotel familiar para perros en Valencia, con rutinas adaptadas y comunicación diaria. Visita previa obligatoria con su tutor.',
    intro: 'Cuando viajas, quieres saber que tu compañero está acompañado y que sus rutinas se respetan. La propuesta de Ili es un cuidado familiar y sin jaulas, acordado con cada familia.',
    photo: 'ilustracion-alojamiento.webp', alt: 'Ilustración de un perro descansando en una cama acogedora dentro de un hogar',
    suitable: 'Para familias que tienen un viaje, un fin de semana fuera u otras fechas en las que necesitan organizar el cuidado de su perro.',
    details: ['Entorno de hogar y atención personalizada.', 'Rutinas de alimentación, paseo y descanso acordadas previamente.', 'Juego y compañía según el carácter del perro.', 'Actualizaciones sobre cómo está tu compañero.'],
    approach: 'Antes de confirmar una estancia, es imprescindible conocernos en una visita previa con tu perro. También revisamos sus hábitos, alimentación, necesidades particulares, compatibilidad y contactos de su familia. Consulta disponibilidad y condiciones para las fechas concretas.',
    preStay: {
      title: 'La importancia de conocernos antes de la estancia',
      requirement: 'No se aceptan perros en el hotel sin una visita previa junto a su tutor. Sin este encuentro, no se puede realizar la estancia.',
      paragraphs: [
        'Para mí, una estancia en el hotel comienza mucho antes del día de llegada.',
        'Por eso, siempre considero necesaria una visita previa junto al tutor, para que el animal tenga la oportunidad de conocer el espacio, explorar el entorno y familiarizarse conmigo sin la presión de tener que quedarse.',
        'Durante esta visita, también es muy valioso que el animal pueda observar la interacción entre su tutor y yo, ya que esto puede ayudarle a construir una primera asociación positiva con el lugar y con la persona que estará a su cuidado.',
        'Así, cuando llegue el momento de quedarse unos días, no estará entrando en un espacio completamente desconocido, sino regresando a un entorno que ya ha tenido la oportunidad de conocer.',
        'Porque respetar sus tiempos, sus emociones y sus necesidades también forma parte de cuidar de él.'
      ]
    },
    faqs: [
      { question: '¿Es obligatoria la visita previa antes de la estancia?', answer: 'Sí. La visita previa con el perro y su tutor es imprescindible para reservar una estancia en el hotel. No se aceptan perros sin ese encuentro, por respeto a su bienestar.' },
      { question: '¿Puedo consultar una estancia de varias noches?', answer: 'Sí. Indícame las fechas de entrada y salida para valorar disponibilidad y organizar la visita previa obligatoria.' },
      { question: '¿Se mantienen sus rutinas?', answer: 'La idea es respetar sus horarios y rutinas en la medida en que se hayan acordado antes del cuidado.' },
      { question: '¿Cómo sabré si mi perro está bien?', answer: 'Mantendremos contacto durante la estancia con información y actualizaciones sobre su día.' }
    ]
  },
  {
    slug: 'cuidado-gatos-valencia', name: 'Cuidado de gatos',
    title: 'Cuidadora de gatos en Valencia',
    description: 'Cuidado personalizado de gatos en Valencia. Cuéntame sus rutinas, carácter y las fechas para encontrar la opción adecuada.',
    intro: 'Cada gato tiene una forma distinta de relacionarse con su entorno. Algunos buscan compañía y otros necesitan espacio y tranquilidad. La atención debe adaptarse a su carácter, rutinas y necesidades.',
    photo: 'ilustracion-gatos.webp', alt: 'Ilustración de una cuidadora atendiendo a un gato naranja en su hogar',
    suitable: 'Para tutores de gatos que necesitan organizar sus cuidados durante una ausencia, unas vacaciones o una situación concreta.',
    details: ['Atención a sus rutinas habituales de alimentación y descanso.', 'Respeto de su espacio y preferencias.', 'Seguimiento de sus necesidades particulares.', 'Comunicación con la familia.'],
    approach: 'Cuéntame las fechas, el carácter de tu gato, su alimentación y si tiene necesidades específicas. Valoraremos qué modalidad de cuidado resulta adecuada antes de organizarlo.',
    faqs: [
      { question: '¿Atiendes a gatos que no conocen a otras personas?', answer: 'Podemos valorar cómo se relaciona tu gato con personas nuevas y acordar un cuidado que respete sus tiempos.' },
      { question: '¿Cómo se organizan los cuidados durante mis vacaciones?', answer: 'Escríbeme con las fechas, la zona y sus rutinas. Te confirmaré qué opciones puedo ofrecerte.' },
      { question: '¿Puedo consultar necesidades de medicación?', answer: 'Sí. Indícame la pauta de su veterinario para valorar previamente si puedo adaptarme a sus necesidades.' }
    ]
  },
  {
    slug: 'cuidados-especiales-animales-valencia', name: 'Cuidados especiales',
    title: 'Cuidados especiales de animales de compañía en Valencia',
    description: 'Cuidados personalizados para animales mayores o con necesidades específicas en Valencia. Apoyo según las pautas de su veterinario.',
    intro: 'Hay animales que requieren más paciencia, una rutina especial o ayuda adicional en sus cuidados cotidianos. Ofrezco atención individualizada y comunicación con su familia.',
    photo: 'ilustracion-cuidados-especiales.webp', alt: 'Ilustración de una cuidadora acompañando a un perro mayor',
    suitable: 'Para familias con animales mayores, necesidades particulares de cuidado o tratamientos prescritos por su profesional veterinario.',
    details: ['Rutinas ajustadas a sus necesidades y descanso.', 'Seguimiento de los cuidados previamente acordados.', 'Valoración de ayuda con medicación prescrita por su veterinario, cuando proceda.', 'Comunicación con la familia y coordinación con su clínica si es necesario.'],
    approach: 'Las necesidades concretas se revisan antes de aceptar el servicio. Cualquier ayuda relacionada con la medicación se ajustará a la pauta veterinaria y a lo que pueda realizarse de forma segura y autorizada. No ofrezco diagnóstico ni tratamiento veterinario.',
    faqs: [
      { question: '¿Puedes cuidar de animales mayores?', answer: 'Sí, valoramos la movilidad, rutinas, descanso y necesidades de cada animal antes de confirmar el servicio.' },
      { question: '¿Puedes ayudar con medicación?', answer: 'Podemos valorar la ayuda con una pauta veterinaria ya prescrita, según el caso y las condiciones del servicio.' },
      { question: '¿Sustituye a una consulta veterinaria?', answer: 'No. Los cuidados son complementarios a la atención profesional veterinaria y no incluyen diagnóstico ni prescripción.' }
    ]
  },
  {
    slug: 'acompanamiento-veterinario-valencia', name: 'Visitas al veterinario',
    title: 'Acompañamiento a visitas veterinarias en Valencia',
    description: 'Ayuda para organizar y acompañar a tu compañero animal en sus citas veterinarias en Valencia. Consulta fecha, clínica y necesidades.',
    intro: 'A veces resulta complicado compaginar una revisión veterinaria con los horarios del día a día. Puedo ayudarte a organizar y acompañar a tu animal en las visitas previamente acordadas.',
    photo: 'ilustracion-veterinario.webp', alt: 'Ilustración de una cuidadora acompañando a un perro en una consulta veterinaria',
    suitable: 'Para familias que necesitan apoyo con una cita programada, revisión o gestión relacionada con su clínica veterinaria.',
    details: ['Organización previa de la cita y del acompañamiento.', 'Manejo tranquilo y respetuoso.', 'Recogida de informes o indicaciones, cuando proceda.', 'Comunicación a la familia de la información facilitada por la clínica.'],
    approach: 'Acordamos la clínica, cita, transporte y las autorizaciones necesarias antes del servicio. Las decisiones clínicas corresponden al veterinario y a la persona responsable del animal.',
    faqs: [
      { question: '¿Acompañas a mi animal durante la consulta?', answer: 'Es parte del servicio cuando se ha acordado y la clínica lo permite.' },
      { question: '¿Se puede solicitar para una urgencia?', answer: 'Este servicio se coordina previamente. Ante una urgencia, contacta directamente con un centro veterinario.' },
      { question: '¿Cómo recibo las indicaciones del veterinario?', answer: 'Podemos acordar cómo trasladarte la información que facilite la clínica, siguiendo sus indicaciones.' }
    ]
  },
  {
    slug: 'estimulacion-cognitiva-perros-valencia', name: 'Juegos cognitivos',
    title: 'Juegos y estimulación cognitiva para perros en Valencia',
    description: 'Sesiones de juegos de olfato, puzles y actividades adaptadas a tu perro en Valencia. Consulta con Ili.',
    intro: 'El juego es también una oportunidad para explorar el mundo y relacionarse de una forma positiva. Las actividades se adaptan a la edad, intereses y nivel de cada perro.',
    photo: 'ilustracion-juegos.webp', alt: 'Ilustración de un perro explorando un juego de olfato',
    suitable: 'Para familias que desean incorporar actividades de olfato, descubrimiento y entretenimiento a la rutina de su perro.',
    details: ['Juegos de olfato y búsqueda adaptados.', 'Puzles y juguetes interactivos adecuados al perro.', 'Actividades a su ritmo con pausas.', 'Ejercicios que favorecen el vínculo y una experiencia positiva.'],
    approach: 'Priorizo actividades que el perro pueda disfrutar sin forzarlo. Si existe un problema de conducta o de salud, conviene valorarlo con el profesional que corresponda.',
    faqs: [
      { question: '¿Sirve para perros mayores?', answer: 'Las actividades pueden adaptarse a su energía y movilidad, siempre que resulte apropiado para sus necesidades.' },
      { question: '¿Es un servicio de adiestramiento?', answer: 'La propuesta está centrada en juegos y estimulación adaptada; no sustituye un tratamiento especializado de conducta.' },
      { question: '¿Cómo consulto una sesión?', answer: 'Cuéntame cómo es tu perro, sus intereses y qué te gustaría incorporar a su rutina.' }
    ]
  }
];
