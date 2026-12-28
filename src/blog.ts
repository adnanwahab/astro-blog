import matter from 'gray-matter';
import { marked } from 'marked';
const root = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (path = '') => root + path.replace(/^\//, '');
const sequence = ['visualizing-pensieve','simulating-a-city','a-million-particles','project-hologram','common-ground','memory-basin'];
const files = import.meta.glob('./posts/*.md', {eager:true, query:'?raw', import:'default'});
export const posts = Object.entries(files).flatMap(([file, raw]) => {
  const slug = file.split('/').at(-1)!.replace(/\.md$/, '');
  const {data, content} = matter(raw as string);
  if (data.draft || data.private) return [];
  const {title, description, category, date, source} = data;
  if (!title || !description || !category || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Missing metadata in '+file);
  const [intro, rest = ''] = content.split('<!-- study -->');
  const render = (md:string) => marked.parse(md, {async:false});
  const cover = data.cover || (sequence.includes(slug) ? slug : 'observatory');
  return [{
    title, description, category, date, source, slug, intro:render(intro), body:render(rest),
    href:url('blog/'+slug+'/'), image:url('art/'+cover+'.webp'),
    reading:Math.max(1,Math.ceil(content.trim().split(/\s+/).length/220)),
    displayDate:new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}),
  }];
}).sort((a,b)=>b.date.localeCompare(a.date) || sequence.indexOf(a.slug)-sequence.indexOf(b.slug));
export type Post = typeof posts[number];
export const projects = [
  {name:'Digital Pensieve', text:'A museum of interactive experiments with memory. Try rewinding a scene, then look at it through someone else’s eyes.', link:'https://digital-pensieve.fly.dev/', art:'visualizing-pensieve'},
  {name:'HappyBearLandia', text:'A city simulator for testing ideas about housing, streets and the way neighborhoods grow.', link:'https://github.com/adnanwahab/happybearlandia', art:'simulating-a-city'},
  {name:'Helios', text:'A writing and voting experiment. Start with a journal entry and work toward a proposal that other people can change.', link:'https://helioshtml.com/', art:'common-ground'},
  {name:'Memory Basin', text:'Drop a memory into a pool of water, stir the surface, then dive into the details.', link:'https://www.adnanwahab.com/memory-basin',art:'memory-basin'},
];
