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

const studio = read('triptych/index.html');
const embeds = [...studio.matchAll(/<iframe\b[^>]*data-url="([^"]+)"/g)].map(match=>match[1]);
assert.deepEqual(embeds,[
  'https://helioshtml.com/public/nanoswarm.html?embed=swarm',
  base+'arasaka/', base+'llamatools/'
]);
for (const target of embeds) verify(target,'triptych/index.html');
assert.equal((read('arasaka/index.html').match(/class="beacon /g)||[]).length,3);
assert.equal((read('llamatools/index.html').match(/data-terms=/g)||[]).length,essays.length);
console.log('Checked the three Triptych embeds, three signals, and the searchable shelf.');
