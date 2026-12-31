import { defineConfig } from 'astro/config';
import { readFileSync, writeFileSync } from 'node:fs';
import { staticSlashRedirects } from './src/lib/static-redirects.mjs';

const pdfLicense=readFileSync(new URL('./docs/PDF-LIBRARY-LICENSES.md',import.meta.url),'utf8').replace(/\*\//g,'* /');
const pdfLicenseBanner={
  name:'preserve-calendar-pdf-license-notices',
  apply:'build',
  enforce:'post',
  generateBundle(_options,bundle){
    for(const chunk of Object.values(bundle)){
      if(chunk.type!=='chunk')continue;
      const ids=Object.keys(chunk.modules||{});
      if(ids.some(id=>/node_modules[\\/](?:pdf-lib|@pdf-lib[\\/]|pako|tslib)[\\/]/.test(id))){
        chunk.code+='\n/*! ConvertDigits PDF third-party license notices\n'+pdfLicense+'\n*/\n';
      }
    }
  }
};
export default defineConfig({
  site:'https://convertdigits.com',output:'static',trailingSlash:'always',
  build:{format:'directory'},
  integrations:[{name:'canonical-static-redirects',hooks:{'astro:build:done':({dir})=>{
    const sitemap=readFileSync(new URL('sitemap.xml',dir),'utf8');
    writeFileSync(new URL('_redirects',dir),staticSlashRedirects(sitemap));
  }}}],
  vite:{plugins:[pdfLicenseBanner]}
});