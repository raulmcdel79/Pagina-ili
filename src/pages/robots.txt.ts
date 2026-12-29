import { site } from '../data/site';
export const GET = () => new Response('User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
