// finto backend Firebase per le prove in locale
const http=require('http');
const D={};const B={};let ver=0;const LOG=[];
const body=r=>new Promise(ok=>{let b='';r.on('data',c=>b+=c);r.on('end',()=>ok(b?JSON.parse(b):{}))});
http.createServer(async(q,r)=>{
  r.setHeader('Access-Control-Allow-Origin','*');r.setHeader('Access-Control-Allow-Headers','*');
  if(q.method==='OPTIONS'){r.end();return}
  const u=new URL(q.url,'http://x');const p=u.pathname;const j=o=>{r.setHeader('Content-Type','application/json');r.end(JSON.stringify(o))};
  if(p==='/set'){const b=await body(q);(D[b.uid]??={});(D[b.uid][b.s]??={});D[b.uid][b.s][b.id]=b.d;LOG.push({v:++ver,uid:b.uid,s:b.s,id:b.id,d:b.d});return j({ok:1})}
  if(p==='/del'){const b=await body(q);if(D[b.uid]&&D[b.uid][b.s]&&D[b.uid][b.s][b.id]){delete D[b.uid][b.s][b.id];LOG.push({v:++ver,uid:b.uid,s:b.s,id:b.id,removed:true})}return j({ok:1})}
  if(p==='/all'){const m=(D[u.searchParams.get('uid')]||{})[u.searchParams.get('s')]||{};return j(m)}
  if(p==='/changes'){const since=+u.searchParams.get('since'),uid=u.searchParams.get('uid'),s=u.searchParams.get('s');
    return j({ver,ch:LOG.filter(x=>x.v>since&&x.uid===uid&&x.s===s).map(x=>({id:x.id,data:x.d,removed:!!x.removed}))})}
  if(p==='/putblob'){const b=await body(q);B[b.path]={b64:b.b64,type:b.type};return j({ok:1})}
  if(p==='/getblob'){const x=B[u.searchParams.get('path')];if(!x){r.statusCode=404;return j({})}return j(x)}
  if(p==='/delblob'){const b=await body(q);delete B[b.path];return j({ok:1})}
  if(p==='/stato'){return j({D,blobs:Object.keys(B)})}
  r.statusCode=404;r.end();
}).listen(8099,()=>console.log('finto pronto'));
