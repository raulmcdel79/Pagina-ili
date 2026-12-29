import { site } from '../data/site';
import { services } from '../data/services';
import { articles } from '../data/editorial';
export const GET = () => {
  const paths=['/','/servicios',...services.map(s=>'/servicios/'+s.slug),'/duelo-animal','/sobre-ili','/opiniones','/contacto','/revista',...articles.map(a=>'/revista/'+a.slug)];
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(path=>'  <url><loc>'+site+path+'</loc></url>').join('\n')+'\n</urlset>\n',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
