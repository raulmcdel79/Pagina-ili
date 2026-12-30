// Practical information that can be shared without guessing exact tariffs or coverage.
type Guide = { intro: string; prepare: string[]; price: string; reading: string[] };
export const serviceGuides: Record<string, Guide> = {
  'paseador-perros-valencia': {
    intro: 'El paseo empieza por conocer al perro: su ritmo, las calles por las que suele pasar y qué necesita para disfrutar del entorno.',
    prepare: ['Barrio y recorrido habitual, si lo tiene.', 'Duración aproximada y frecuencia de los paseos.', 'Arnés o correa habitual, edad, preferencias y situaciones que le incomoden.'],
    price: 'Consultá la tarifa indicando duración, frecuencia y zona. Así podemos valorar qué opción se ajusta al paseo que necesita tu perro.',
    reading: ['elegir-cuidadora-animales', 'paseos-perros-valencia-precio']
  },
  'guarderia-canina-valencia': {
    intro: 'No todos los perros buscan lo mismo durante el día. Hay quienes necesitan mucho descanso, otros disfrutan de explorar y algunos requieren una adaptación más tranquila.',
    prepare: ['Fecha y franja horaria aproximada.', 'Rutinas de comida, descanso y paseo.', 'Cómo se relaciona con otros perros y si hay necesidades especiales.'],
    price: 'Escribime con el tiempo de cuidado y las fechas para conocer las condiciones de la guardería diurna.',
    reading: ['elegir-cuidadora-animales', 'elegir-guarderia-canina-valencia']
  },
  'hotel-perros-valencia': {
    intro: 'Una estancia familiar requiere conocernos antes. La visita previa con el tutor y el perro es imprescindible; no se trata de llegar y dejarlo en un lugar desconocido.',
    prepare: ['Fechas de entrada y salida.', 'Alimentación, descanso, hábitos, compatibilidad y necesidades particulares.', 'Contacto de emergencia y clínica veterinaria habitual; acordá qué pertenencias llevar.'],
    price: 'Consultá las condiciones de alojamiento para las fechas concretas. Antes de organizar la estancia, hablaremos también de la visita previa obligatoria.',
    reading: ['preparar-estancia-perro', 'elegir-cuidadora-animales']
  },
  'cuidado-gatos-valencia': {
    intro: 'El objetivo es respetar el territorio, los tiempos y la manera de relacionarse de cada gato, sin forzar la interacción.',
    prepare: ['Fechas de ausencia y zona.', 'Alimentación, agua, arenero, escondites y rutinas.', 'Carácter, convivencia con otros animales y cuidados particulares.'],
    price: 'La modalidad y el tiempo de cuidado se comentan según sus rutinas, fechas y necesidades. Escribime para conocer las opciones.',
    reading: ['cuidado-gatos-vacaciones', 'elegir-cuidadora-animales']
  },
  'cuidados-especiales-animales-valencia': {
    intro: 'Cada etapa de la vida merece paciencia. Las necesidades cotidianas y las indicaciones veterinarias, cuando existan, orientan la conversación.',
    prepare: ['Edad, movilidad y rutinas de tu animal.', 'Cuidados necesarios y pauta de su veterinario si procede.', 'Qué ayudas necesita y durante cuánto tiempo.'],
    price: 'Consultá las necesidades y el tiempo de cuidado previsto. Es importante valorar primero qué apoyo se puede ofrecer.',
    reading: ['elegir-cuidadora-animales']
  },
  'acompanamiento-veterinario-valencia': {
    intro: 'La coordinación con la familia y la clínica ayuda a que una visita programada resulte más organizada.',
    prepare: ['Fecha, hora y nombre de la clínica.', 'Cómo se desplaza habitualmente y qué necesita durante el traslado.', 'Contacto del tutor y autorizaciones que indique la clínica.'],
    price: 'Escribime con la clínica, fecha y necesidades del acompañamiento para conocer las condiciones.',
    reading: ['elegir-cuidadora-animales']
  },
  'estimulacion-cognitiva-perros-valencia': {
    intro: 'Olfatear, explorar y resolver pequeños retos son actividades que pueden enriquecer su día cuando respetamos lo que el perro disfruta.',
    prepare: ['Edad y nivel de actividad.', 'Juegos o actividades que ya disfruta.', 'Preferencias, limitaciones y cualquier indicación profesional relevante.'],
    price: 'Consultá el tipo de actividad y el tiempo que querés dedicar. Valoraremos qué formato tiene sentido para tu compañero.',
    reading: ['paseos-perros-valencia-precio']
  }
};
