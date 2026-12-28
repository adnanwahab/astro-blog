import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const base = '/astro-blog/';
const read = path => readFileSync('dist/' + path, 'utf8');
const pages = readdirSync('dist', { recursive:true }).filter(file=>file.endsWith('.html'));
const essays = pages.filter(p=>/^blog\/.+\/index.html$/.test(p));
assert(essays.length >= 6);
let links = 0;
function verify(href,path) {
  if (/^https:\/\//.test(href)) return;
  if (href.startsWith('#')) {
    assert(read(path).includes('id="'+href.slice(1)+'"'), path+' missing '+href);
    return;
  }
  assert(href.startsWith(base), path+' is missing the Pages base in '+href);
  const target = href.slice(base.length)+(href.endsWith('/')?'index.html':'');
  assert(existsSync('dist/'+target), path+' points at a missing asset '+target);
  links++;
}
for (const path of pages) {
  const html = read(path);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path);
  for(const [,match] of html.matchAll(/(?:href|src)="([^"]+)"/g)) verify(match,path);
  assert(!html.includes('<!-- study -->'));
  assert(html.includes('id="finder"') && html.includes('rel="canonical"'));
}
for(const path of readdirSync('dist/_astro').filter(p=>p.endsWith('.css'))) {
  for(const [,match] of read('_astro/'+path).matchAll(/url\(([^)]+)\)/g))verify(match,path);
}
const feed=read('rss.xml');
assert.equal(feed.match(/<item>/g).length,essays.length);
for(const path of essays) assert(feed.includes(base+path.replace('index.html','')));
for(const slug of ['visualizing-pensieve','simulating-a-city','a-million-particles']) {
  assert(read('blog/'+slug+'/index.html').includes('data-study="'+slug+'"'));
}
assert(read('index.html').includes('id="gallery"'));
console.log('Checked '+pages.length+' HTML pages, '+links+' local links and assets, '+essays.length+' feed entries, the gallery and three studies.');
