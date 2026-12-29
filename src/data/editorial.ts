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
    slug: 'elegir-cuidadora-mascotas', title: 'Qué preguntar antes de elegir una cuidadora de animales',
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
  }
];
