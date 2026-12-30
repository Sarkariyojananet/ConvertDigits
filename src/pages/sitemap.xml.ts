import {categories} from '../data/categories';
import type {APIRoute} from 'astro';
const stablePages=['/','/about/','/contact/','/editorial-guidelines/','/privacy/','/terms/'];
const routes=[...stablePages,...categories.filter(c=>c.tools.some(t=>'href' in t)).map(c=>'/tools/'+c.id+'/'),...categories.flatMap(c=>c.tools.filter(t=>'href' in t).map(t=>t.href))];
export const GET: APIRoute=({site})=>{
 const urls=[...new Set(routes)].map(path=>new URL(path,site).href);
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</loc></url>').join('\n')+'\n</urlset>\n';
 return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};