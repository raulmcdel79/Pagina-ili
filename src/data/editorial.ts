export const magazines = [
  { name: 'Edición 1', image: 'revista-1.png', link: 'https://heyzine.com/flip-book/65b63e29e5.html/' },
  { name: 'Edición 2', image: 'revista-2.png', link: 'https://heyzine.com/flip-book/71923e55b6.html/' },
  { name: 'Edición 3', image: 'revista-3.png', link: 'https://heyzine.com/flip-book/1b213e2e74.html/' }
];
export const testimonials = [
  { quote: 'Iliana es maravillosa y tiene un corazón enorme. Me ayudó a superar el duelo por la pérdida de mi perro. Después de tres meses de profunda tristeza, encontré en ella un apoyo incondicional. Desde el primer momento, me sentí en un lugar seguro donde pude abrirme y ser comprendida como nunca antes. Iliana me dio herramientas y una nueva perspectiva sobre la muerte que me permitieron gestionar mejor mis emociones. Aunque el camino es largo, gracias a ella he salido del pozo en el que me encontraba.', author: 'Alba, tutora de Puzzle', service: 'Acompañamiento en duelo animal', image: 'puzzle.png' },
  { quote: 'Iliana ha sido alguien muy especial para nuestra familia desde que llegamos a Valencia, cuidando de nuestra perrita Lunita con total amor y dedicación. Cada vez que Luna se queda con ella, la llena de amor, cuidados y mimos. Nosotros nos sentimos felices y tranquilos al recibir constantemente fotos y vídeos de lo bien que está. Estamos profundamente agradecidos por su increíble trabajo y por todo el cariño que le da.', author: 'Tatiana, tutora de Luna', service: 'Cuidado animal', image: 'Luna.png' },
  { quote: 'Ili, mil gracias por la dedicatoria. Para mí ha sido un placer conocerte mejor y ver con qué amor has tratado a Bujo y cómo cuidas de todos los peluditos.', author: 'Carmen, tutora de Bujo', service: 'Cuidado animal', image: 'gato-residencia-valencia-1.png' },
  { quote: 'Iliana fue un apoyo fundamental en el momento más difícil. Nuestra perra de 14 años y medio sufría demencia y dolor. Estábamos agotados y no éramos conscientes de la gravedad de la situación. Gracias a la comprensión y la ayuda de Iliana, entendimos que lo más compasivo era dejarla ir. Su guía fue esencial para tomar la decisión correcta y siempre le estaremos agradecidos.', author: 'Kathy, tutora de Cristine', service: 'Acompañamiento en duelo animal', image: 'Billy.png' },
];
export const articles = [
  {
    slug: 'preparar-estancia-perro', title: 'Cómo preparar la estancia de tu perro cuando viajas',
    description: 'Qué información y objetos preparar antes de dejar a tu perro al cuidado de otra persona, para facilitar una estancia tranquila.',
    image: 'ilustracion-preparar-estancia.webp', alt: 'Ilustración de un perro y sus pertenencias preparadas para una estancia',
    intro: 'Organizar los cuidados de tu perro con tiempo ayuda a que su rutina resulte más familiar y a que puedas disfrutar de tu viaje con tranquilidad.',
    sections: [
      { title: 'Comparte sus rutinas', text: 'Anota los horarios habituales de comida, paseos y descanso. Explica qué lugares le gustan, cuáles evita y cómo suele responder ante otros animales o personas. Cuanta más información útil compartas antes, más fácil será adaptar el cuidado.' },
      { title: 'Prepara sus pertenencias', text: 'Consulta qué debes llevar: alimentación habitual, correa, arnés y algún objeto familiar si resulta adecuado. Identifica sus pertenencias y acuerda cómo se gestionarán los cambios de rutina.' },
      { title: 'Deja acordados los contactos', text: 'Confirma fechas, horarios, teléfono de contacto y clínica veterinaria habitual. Si existe una pauta de cuidados prescrita, compártela antes del servicio para revisar si será posible atenderla.' },
      { title: 'Acuerda cómo recibir noticias', text: 'Habla con la cuidadora sobre la frecuencia de los mensajes y fotografías. Lo importante es que sepas cómo contactar y cómo se gestionarán las situaciones imprevistas.' }
    ], related: '/servicios/hotel-perros-valencia', relatedLabel: 'Consultar alojamiento familiar'
  },
  {
    slug: 'elegir-cuidadora-animales', title: 'Qué preguntar antes de elegir una cuidadora de animales',
    description: 'Preguntas prácticas para conocer cómo se organiza el cuidado de tu animal y elegir una opción que respete sus necesidades.',
    image: 'cuidados-perro.png', alt: 'Ilustración de una cuidadora atendiendo a sus compañeros animales',
    intro: 'Confiar el cuidado de un compañero animal a otra persona exige tiempo y comunicación. Antes de decidir, conviene conversar sobre lo que realmente necesita.',
    sections: [
      { title: 'Conocer a la persona', text: 'Pregunta por su experiencia, su manera de trabajar y cómo se adapta a distintos animales. Hablar de las rutinas reales de tu compañero es más útil que buscar una respuesta idéntica para todos.' },
      { title: 'Concretar qué incluye el servicio', text: 'Acordad horarios, duración, paseos, alimentación, descanso y comunicación. Comprueba qué servicios se ofrecen, sus condiciones y qué ocurre si necesitas cambiar fechas.' },
      { title: 'Hablar de necesidades particulares', text: 'Explica si tu animal requiere una atención específica, tiene hábitos especiales o necesita una pauta veterinaria. Así podrá valorarse si el servicio es compatible con sus necesidades.' },
      { title: 'Acordar el contacto', text: 'Pide información sobre cómo recibir noticias y qué pasos se seguirían ante una incidencia. Conocer de antemano los acuerdos evita malentendidos.' }
    ], related: '/servicios', relatedLabel: 'Ver los servicios de Ili'
  },
  {
    slug: 'duelo-animal-respetar-vinculo', title: 'Duelo animal: respetar lo que significa perder a un compañero',
    description: 'Una reflexión sobre el vínculo humano-animal y la importancia de encontrar un espacio de escucha tras una pérdida.',
    image: 'muerte-duelo-animal-perdida-mascota.png', alt: 'Ilustración de una persona abrazando a su compañero animal',
    intro: 'Un animal de compañía forma parte de muchas de nuestras rutinas y recuerdos. Su ausencia puede cambiar la forma en que vivimos momentos cotidianos.',
    sections: [
      { title: 'El vínculo es único', text: 'No hay dos historias iguales. La relación que construimos con un compañero animal tiene un significado personal y merece respeto, sea cual sea la especie o el tiempo compartido.' },
      { title: 'Un espacio para recordar', text: 'A algunas personas les ayuda compartir recuerdos, escribir una carta o conservar una fotografía. No hay obligación de realizar ningún ritual ni de vivir la despedida de una manera determinada.' },
      { title: 'Pedir compañía también es una opción', text: 'No tienes por qué explicar tu dolor a quienes no lo comprenden. Puedes buscar personas de confianza, una escucha respetuosa o acompañamiento especializado en el vínculo humano-animal.' },
      { title: 'Cada proceso tiene su ritmo', text: 'El acompañamiento emocional no sustituye la atención de profesionales de la salud mental. Si necesitas apoyo clínico, busca un profesional cualificado.' }
    ], related: '/duelo-animal', relatedLabel: 'Conocer el acompañamiento en duelo'
  },
  {
    slug: 'paseos-perros-valencia-precio', title: 'Paseador de perros en Valencia: qué influye en el precio de un paseo',
    description: 'Duración, frecuencia, zona y necesidades del perro: qué conviene consultar antes de organizar un paseo personalizado en Valencia.',
    image: 'ilustracion-paseos.webp', alt: 'Ilustración de una cuidadora paseando a un perro',
    intro: 'Cuando buscamos ayuda para pasear a nuestro perro, es natural preguntarse cuánto cuesta. Antes de comparar precios, conviene entender qué estamos comparando.',
    sections: [
      { title: 'El tiempo y el ritmo', text: 'Un paseo de determinada duración no siempre significa la misma experiencia. Un perro puede preferir olfatear despacio o necesitar más oportunidades de explorar. Preguntá por la duración y cómo se adapta a sus necesidades.' },
      { title: 'La frecuencia y la zona', text: 'Un paseo puntual y una rutina semanal pueden requerir una organización diferente. Compartí el barrio, los días y los horarios aproximados para poder concretar qué opción tiene sentido.' },
      { title: 'Qué incluye', text: 'Averiguá si el paseo es individual, cómo se acuerda el recorrido, qué ocurre ante un día complicado y cómo recibirás información sobre tu compañero.' },
      { title: 'Una consulta más útil', text: 'Para hablar con Ili sobre el precio de un paseo en Valencia, contale qué duración y frecuencia tenés en mente, su edad y su barrio. La propuesta se puede valorar con esos datos, sin asumir que todos los perros necesitan lo mismo.' }
    ], related: '/servicios/paseador-perros-valencia', relatedLabel: 'Conocer los paseos personalizados de Ili'
  },
  {
    slug: 'elegir-guarderia-canina-valencia', title: 'Guardería canina en Valencia: cómo saber si es adecuada para tu perro',
    description: 'Qué preguntar sobre descanso, convivencia, adaptación y comunicación antes de elegir una guardería canina para tu perro en Valencia.',
    image: 'ilustracion-guarderia.webp', alt: 'Ilustración de perros jugando con una cuidadora',
    intro: 'Una guardería puede ser una opción cuando necesitamos organizar el cuidado de nuestro perro durante el día. Lo importante es encontrar un entorno que respete su forma de ser.',
    sections: [
      { title: 'No todos los perros necesitan jugar todo el día', text: 'El descanso también forma parte de su bienestar. Preguntá cómo se alternan los momentos de actividad y tranquilidad y qué posibilidades hay de adaptarlos a cada perro.' },
      { title: 'Convivencia y compatibilidad', text: 'Contá cómo se relaciona con otros perros y personas. Un encuentro tranquilo para conocer el entorno y la cuidadora puede aportar más información que esperar que todos se adapten igual.' },
      { title: 'Respetar sus rutinas', text: 'Compartí horarios de comida, descanso y costumbres. Acordá qué pertenencias llevar y cómo se organizará el día.' },
      { title: 'La tranquilidad de su familia', text: 'Preguntá cómo recibirás noticias y cómo se comunicaría cualquier incidencia. Elegir con calma ayuda a construir una relación de confianza entre el tutor, el perro y quien lo cuida.' }
    ], related: '/servicios/guarderia-canina-valencia', relatedLabel: 'Conocer la guardería diurna de Ili'
  },
  {
    slug: 'cuidado-gatos-vacaciones', title: 'Cuidado de gatos en vacaciones: cómo preparar su rutina',
    description: 'Una guía para organizar los cuidados de tu gato durante tus vacaciones: carácter, alimentación, arenero, compañía y comunicación.',
    image: 'ilustracion-gatos.webp', alt: 'Ilustración de una cuidadora junto a un gato',
    intro: 'Preparar una ausencia cuando convivimos con un gato empieza por comprender aquello que le da seguridad: su entorno, sus horarios y sus propias preferencias.',
    sections: [
      { title: 'Conocé sus costumbres', text: 'Anotá sus horarios de alimentación, la ubicación del agua y el arenero, los lugares donde descansa y cómo suele pedir compañía. No hace falta forzar el contacto si prefiere mantenerse a distancia.' },
      { title: 'Organizá las necesidades cotidianas', text: 'Dejá accesibles los artículos que necesitará, acordá cómo se gestionarán sus cuidados y compartí cualquier pauta relevante de su veterinario.' },
      { title: 'Comentá las opciones antes de viajar', text: 'No todos los gatos se sienten igual ante los cambios. Hablá con quien vaya a cuidarlo para valorar qué modalidad se puede adaptar a su carácter, a la duración de tu ausencia y a sus necesidades.' },
      { title: 'Mantené una comunicación sencilla', text: 'Acordá cómo recibir noticias y qué datos facilitar para que sea fácil contactar contigo o con su clínica si fuera necesario. Una buena preparación ayuda a disfrutar del viaje con más tranquilidad.' }
    ], related: '/servicios/cuidado-gatos-valencia', relatedLabel: 'Conocer el cuidado de gatos de Ili'
  }
];
