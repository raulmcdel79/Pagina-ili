import { commercialEnabled } from './legal';
export { commercialEnabled };
export const launchNote = 'Propuesta en preparación. Las reservas y contrataciones todavía no están disponibles en esta web.';
import { PHONE_TEL, MAILTO_ADDRESS } from '../../constants/contact';

export const site = 'https://www.iliasistentadeanimales.es';
export const brand = 'Ili · Asistencia a tutores de animales';
export const phone = '+34' + PHONE_TEL.replace(/\D/g, '');
export const formattedPhone = '+34 ' + PHONE_TEL.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
export const email = MAILTO_ADDRESS;
export const wa = (message = 'Hola Ili, me gustaría consultar disponibilidad para el cuidado de mi compañero animal.') =>
  'https://wa.me/' + phone.replace('+', '') + '?text=' + encodeURIComponent(message);
export const mail = (subject = 'Consulta desde la web de Ili', body = 'Hola Ili, me gustaría recibir información.\n\nGracias.') =>
  'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

export const social = [
  { label: 'Instagram', href: 'https://www.instagram.com/iliteo/' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/17KMuSVEW9/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@iliteoanimalesdomesticos' },
];

export const organization = {
  '@type': 'Organization', '@id': site + '/#organizacion',
  name: 'Ili · A.T.A.D. Asistencia a Tutores de Animales Domésticos',
  url: site + '/', logo: site + '/imagenes/logo.png',
  ...(commercialEnabled ? { telephone: phone } : {}), email,
  areaServed: { '@type': 'City', name: 'Valencia', containedInPlace: { '@type': 'Country', name: 'España' } },
  sameAs: social.map(s => s.href),
};
export const person = {
  '@type': 'Person', '@id': site + '/#iliana', name: 'Iliana Nicolón',
  url: site + '/sobre-ili', image: site + '/imagenes/sobre-ili.png',
  worksFor: { '@id': organization['@id'] },
  jobTitle: 'Proyecto de asistencia a tutores de animales y acompañamiento en duelo animal',
};
const commercialFaq = [
  { question: '¿En qué zona de Valencia trabajas?', answer: 'Los servicios de cuidado se ofrecen en Valencia capital. Escríbeme indicando tu barrio, servicio y fechas para confirmar si puedo ayudarte.' },
  { question: '¿Cómo reservo un servicio?', answer: 'Envíame un mensaje por WhatsApp o correo con las fechas, el tipo de cuidado y las necesidades de tu animal. Concretaremos la disponibilidad y las condiciones antes de reservar.' },
  { question: '¿Los paseos son individuales?', answer: 'Sí. Los paseos personalizados se adaptan al ritmo, la edad y las necesidades de cada perro.' },
  { question: '¿Cuidas también de gatos?', answer: 'Sí, atiendo a gatos y sus familias. Cuéntame cómo es tu gato y qué cuidados necesita para valorar la opción adecuada.' },
  { question: '¿Qué pasa si mi animal necesita medicación?', answer: 'Podemos valorar sus necesidades y la pauta de su veterinario antes de acordar el servicio. No sustituye una atención veterinaria.' },
  { question: '¿Ofreces ayuda tras perder a un animal?', answer: 'Sí, dispongo de un servicio específico de acompañamiento emocional en duelo animal, con sesiones individuales y un programa de cuatro sesiones.' },
];

export const faqHome = commercialEnabled ? commercialFaq : [
  { question: '¿Qué servicios contempla el proyecto?', answer: 'Paseos personalizados, guardería de día, alojamiento familiar, cuidado de gatos, cuidados especiales, visitas veterinarias, juegos cognitivos y acompañamiento emocional en duelo animal. Puedes conocer el enfoque de cada propuesta en sus respectivas páginas.' },
  { question: '¿Se pueden reservar los servicios desde la web?', answer: 'No. La web es actualmente informativa. Los servicios descritos son propuestas del proyecto y las reservas y contrataciones no están habilitadas.' },
  { question: '¿Dónde puedo leer sobre cuidados y bienestar animal?', answer: 'En la revista T.E.O. encontrarás artículos y recursos educativos sobre convivencia, bienestar animal y el vínculo humano-animal.' },
];
