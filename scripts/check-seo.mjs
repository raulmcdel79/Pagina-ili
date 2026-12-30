import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { load } from 'cheerio';
const base='https://www.iliasistentadeanimales.es';
const root='dist';
const checks=[];
const commercialEnabled=process.env.ILI_COMMERCIAL_ENABLED==='true';
if(commercialEnabled && !(process.env.ILI_LEGAL_REVIEWED==='true' && process.env.ILI_LEGAL_NIF?.trim() && process.env.ILI_LEGAL_ADDRESS?.trim() && process.env.ILI_LEGAL_REGISTRATION?.trim())) checks.push('Commercial activation requires reviewed legal data and applicable registration.');
const seenTitles=new Set(), seenDescriptions=new Set(), pages=new Set(), indexed=new Set(), refs=[];
const assert=(condition,message)=>{if(!condition)checks.push(message);};
async function walk(dir){
  for(const name of await readdir(dir)){
    const p=join(dir,name);
    if((await stat(p)).isDirectory()) await walk(p);
    else if(p.endsWith('.html')) {
      // Ignore legacy material under public/blog if present; never emitted as a page.
      const relative=p.slice(root.length+1);
      const route=relative==='index.html'?'/':'/'+relative.replace(/\.html$/,'').replace(/\/index$/,'');
      pages.add(route);
      const $=load(await readFile(p,'utf8'));
      const title=$('title').text().trim();
      const description=$('meta[name=description]').attr('content')?.trim();
      const canonical=$('link[rel=canonical]').attr('href');
      const noindex=$('meta[name=robots]').attr('content')?.includes('noindex');
      if(!noindex)indexed.add(route);
      assert($('h1').length===1,route+' must have exactly one H1');
      assert(title&&!seenTitles.has(title),route+' title missing or duplicated');seenTitles.add(title);
      assert(description&&!seenDescriptions.has(description),route+' description missing or duplicated');seenDescriptions.add(description);
      assert(canonical===base+route,route+' incorrect canonical: '+canonical);
      assert($('html').attr('lang')==='es',route+' wrong language');
      assert($('main').text().trim().length>100,route+' empty HTML content');
      assert(!/600 000 000|Calle de ejemplo|G-XXXXXXXXXX/.test($.html()),route+' placeholder SEO data');
      const mainContent=$('main').clone();
      // The authorized fiscal identifier is intentionally disclosed in the legal notice only.
      const idFields=mainContent.find('[data-legal-nif]');
      if(route==='/legal/aviso-legal'&&commercialEnabled){assert(idFields.length===1,route+' missing/repeated fiscal identifier');idFields.remove();}
      else assert(idFields.length===0,route+' fiscal identifier outside legal notice');
      assert(!/\b(?:[XYZ]\d{7}|\d{8})[A-Z]\b/i.test(mainContent.text()),route+' contains an unexpected personal ID pattern');
      $('script[type="application/ld+json"]').each((_,e)=>{try{const graph=JSON.parse($(e).html())['@graph'];for(const node of graph??[]){if(node['@type']==='FAQPage'){const visible=$('.faq summary').map((_,q)=>$(q).text().trim()).get();assert(node.mainEntity.every(q=>visible.includes(q.name)),route+' FAQ schema differs from visible questions');}}}catch{assert(false,route+' invalid JSON-LD');}});
      if(!route.startsWith('/legal/')&&route!=='/404'){
        assert($('a.floating-contact[href^="https://wa.me/"]').length===1,route+' missing global contact');
        assert(!$.html().includes('A.T.A.D.'),route+' stale brand punctuation');
        const ogImage=$('meta[property="og:image"]').attr('content');
        assert(ogImage?.startsWith(base+'/opt/'),route+' missing optimized social image');
        if(ogImage?.startsWith(base+'/'))refs.push([route,ogImage.slice(base.length)]);
      }
      if(route.startsWith('/servicios/')){
        assert($('main a[href^="https://wa.me/"]').length>=3,route+' insufficient service contact links');
        assert($('.faq details').length>=3,route+' missing practical questions');
      }
      $('img').each((_,e)=>{assert(e.attribs.alt!==undefined,route+' image without alt');assert(e.attribs.width&&e.attribs.height,route+' image without dimensions');if(e.attribs.src?.startsWith('/'))refs.push([route,e.attribs.src]);for(const candidate of (e.attribs.srcset??'').split(',')){const v=candidate.trim().split(/\s+/)[0];if(v?.startsWith('/'))refs.push([route,v]);}});
      $('a[href]').each((_,e)=>{const href=e.attribs.href;if(href.startsWith('/')&&!href.startsWith('//'))refs.push([route,href]);if(href.startsWith('https://wa.me/'))assert(/^https:\/\/wa\.me\/34\d{9}\?/.test(href),route+' malformed Spanish WhatsApp URL');});
      if(process.env.VERCEL_ENV!=='preview'&&!route.startsWith('/legal/')&&route!=='/404')assert(!noindex,route+' inadvertently noindex');
      if(route.startsWith('/legal/')||route==='/404')assert(noindex,route+' should not be indexed');
      if(!commercialEnabled) {
        assert(!$('a[href^="tel:"]').length,route+' telephone booking link in informational mode');
        $('a[href^="https://wa.me/"]').each((_,e)=>{const u=new URL(e.attribs.href);assert(/^Hola Ili, me gustaría (?:recibir información sobre |hablar contigo sobre )/.test(u.searchParams.get('text')||''),route+' WhatsApp link is not a direct information query');});
        assert(!$('.availability-note').length,route+' unwanted availability banner');
        assert(!/35\s?€|130\s?€/.test(mainContent.text()),route+' commercial price visible');
        assert(!$('script[type="application/ld+json"]').text().includes('"@type":"Offer"'),route+' commercial offer in schema');
      }
      if(commercialEnabled&&process.env.VERCEL_ENV==='production'&&route.startsWith('/legal/'))assert(!$('main').text().includes('Versión para revisión:'),route+' legal validation still pending');
    }
  }
}
await walk(root);
for(const [route,href] of refs){
  const uri=decodeURIComponent(href.split(/[?#]/)[0]);
  if(pages.has(uri))continue;
  try { const file=await stat(join(root,uri));assert(file.isFile(),route+' broken link '+href); }catch{assert(false,route+' broken link '+href);}
}
const vercel=JSON.parse(await readFile('vercel.json','utf8'));
for(const redirect of vercel.redirects??[]){
  assert(!pages.has(redirect.source),'Redirect source is still generated: '+redirect.source);
  assert(pages.has(redirect.destination),'Redirect destination missing: '+redirect.destination);
}
const sitemap=load(await readFile(join(root,'sitemap.xml'),'utf8'),{xml:true});
const locations=sitemap('loc').map((_,e)=>sitemap(e).text()).get();
assert(locations.length===new Set(locations).size,'Duplicate sitemap URLs');
assert(locations.length===20,'Unexpected sitemap size: '+locations.length);
for(const loc of locations)assert(loc.startsWith(base)&&pages.has(loc.slice(base.length))&&!loc.includes('/legal/'), 'Invalid sitemap URL: '+loc);
if(process.env.VERCEL_ENV!=='preview')for(const path of indexed)assert(locations.includes(base+path),path+' missing from sitemap');
const robots=await readFile(join(root,'robots.txt'),'utf8');
assert(robots.includes('Sitemap: '+base+'/sitemap.xml')&&!robots.includes('<html'),'robots.txt invalid');
if(checks.length){console.error([...new Set(checks)].join('\n'));process.exit(1);}
console.log('SEO checks passed: '+pages.size+' HTML pages, '+locations.length+' canonical sitemap URLs and '+refs.length+' internal link/image references.');
