import {url,posts} from '../blog';
function escape(value:string){return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
export function GET({site}:{site:URL}){
  const items=posts.map(post=>{
    const href=new URL(post.href,site).href;
    return '<item><title>'+escape(post.title)+'</title><link>'+href+'</link><guid>'+href+'</guid><pubDate>'+new Date(post.date+'T12:00:00Z').toUTCString()+'</pubDate><description>'+escape(post.description)+'</description></item>';
  });
  return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Adnan Wahab</title><link>'+new URL(url(),site).href+'</link><description>Interactive essays on games, simulations, and memory.</description><language>en</language>'+items.join('')+'</channel></rss>',{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
