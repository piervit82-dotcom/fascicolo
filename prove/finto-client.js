// si inietta nella pagina: sostituisce Firebase con il finto backend
window.FBX_PROVA=async()=>{
  const U='http://localhost:8099';let user=null,cbUser=null;
  const post=(p,o)=>fetch(U+p,{method:'POST',body:JSON.stringify(o)}).then(r=>{if(!r.ok)throw new Error('http '+r.status);return r.json()});
  const b64=b=>new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]);f.readAsDataURL(b)});
  const salvato=localStorage.getItem('prova_user');if(salvato)user=JSON.parse(salvato);
  return{
    onUser:cb=>{cbUser=cb;setTimeout(()=>cb(user),50)},
    entra:async()=>{user={uid:window.PROVA_UID||'u1',email:window.PROVA_EMAIL||'pier@prova.it',metadata:{creationTime:window.PROVA_CREATO||'Mon, 01 Dec 2026 10:00:00 GMT'}};localStorage.setItem('prova_user',JSON.stringify(user));cbUser(user)},
    esci:async()=>{user=null;localStorage.removeItem('prova_user')},
    segnaIscritto:d=>post('/set',{uid:'iscritti',s:'tutti',id:user.uid,d}),
    leggiAVita:async em=>{const m=await fetch(U+'/all?uid=avita&s=tutti').then(r=>r.json());return m[em]||null},
    // accesso con email e password (v51): password giusta = 'giusta123', email gia' usata = gia@prova.it
    entraEmail:async(e,p)=>{if(p!=='giusta123'){const x=new Error('no');x.code='auth/invalid-credential';throw x}user={uid:'pw-'+e,email:e,emailVerified:false,providerData:[{providerId:'password'}]};localStorage.setItem('prova_user',JSON.stringify(user));cbUser(user)},
    creaEmail:async(e,p)=>{if(e==='gia@prova.it'){const x=new Error('no');x.code='auth/email-already-in-use';throw x}user={uid:'pw-'+e,email:e,emailVerified:false,providerData:[{providerId:'password'}]};localStorage.setItem('prova_user',JSON.stringify(user));window.PROVA_VERIFICA=(window.PROVA_VERIFICA||0)+1;cbUser(user)},
    nuovaPassword:async e=>{window.PROVA_RESET=e},
    confermaDiNuovo:async()=>{window.PROVA_VERIFICA=(window.PROVA_VERIFICA||0)+1},
    ricarica:async()=>{if(window.PROVA_CONFERMATA&&user)user.emailVerified=true;return user},
    set:(s,id,d)=>post('/set',{uid:user.uid,s,id,d}),
    del:(s,id)=>post('/del',{uid:user.uid,s,id}),
    tutti:s=>fetch(U+'/all?uid='+user.uid+'&s='+s).then(r=>r.json()),
    listen:(s,cb)=>{let since=0,stop=false;const giro=async()=>{if(stop)return;try{const r=await fetch(U+'/changes?uid='+user.uid+'&s='+s+'&since='+since).then(r=>r.json());since=r.ver;if(r.ch.length)cb(r.ch)}catch(e){}setTimeout(giro,500)};giro();return()=>{stop=true}},
    putBlob:async(p,b)=>post('/putblob',{path:user.uid+'/'+p,b64:await b64(b),type:b.type}),
    getBlob:async p=>{const r=await fetch(U+'/getblob?path='+encodeURIComponent(user.uid+'/'+p));if(!r.ok)throw new Error('no');const x=await r.json();const bin=atob(x.b64);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:x.type})},
    delBlob:p=>post('/delblob',{path:user.uid+'/'+p}),
    tuttiDi:(uid,s)=>fetch(U+'/all?uid='+uid+'&s='+s).then(r=>r.json()),
    getBlobDi:async(uid,p)=>{const r=await fetch(U+'/getblob?path='+encodeURIComponent(uid+'/'+p));if(!r.ok)throw new Error('no');const x=await r.json();const bin=atob(x.b64);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:x.type})},
    accessi:async()=>Object.values(await fetch(U+'/all?uid='+user.uid+'&s=accessi').then(r=>r.json())),
    clienti:async()=>{const m=await fetch(U+'/all?uid=cons:'+user.email+'&s=clienti').then(r=>r.json());return Object.entries(m).map(([uid,d])=>({uid,...d}))},
    invita:async(email,d)=>{await post('/set',{uid:user.uid,s:'accessi',id:email,d});await post('/set',{uid:'cons:'+email,s:'clienti',id:user.uid,d:{titolareEmail:d.titolareEmail,locali:d.locali,ruolo:d.ruolo,dal:d.dal}})},
    condCrea:async(c,meta,files)=>{await post('/set',{uid:'cond',s:'meta',id:c,d:meta});for(const f of files)await post('/putblob',{path:'cond/'+c+'/'+f.id,b64:await b64(f.blob),type:f.blob.type})},
    condElenco:async()=>{const m=await fetch(U+'/all?uid=cond&s=meta').then(r=>r.json());return Object.entries(m).filter(([c,d])=>d.owner===user.uid).map(([codice,d])=>({codice,...d}))},
    condAperture:async c=>Object.values(await fetch(U+'/all?uid=cond:'+c+'&s=aperture').then(r=>r.json())).map(x=>x.ts),
    condPulisci:async(c,ids)=>{for(const id of ids)await post('/delblob',{path:'cond/'+c+'/'+id});const m=await fetch(U+'/all?uid=cond&s=meta').then(r=>r.json());await post('/set',{uid:'cond',s:'meta',id:c,d:{...m[c],pulito:true}})},
    condRevoca:async(c,ids)=>{const m=await fetch(U+'/all?uid=cond&s=meta').then(r=>r.json());await post('/set',{uid:'cond',s:'meta',id:c,d:{...m[c],revocato:true,pulito:true}});for(const id of ids)await post('/delblob',{path:'cond/'+c+'/'+id})},
    revoca:async email=>{await post('/del',{uid:user.uid,s:'accessi',id:email});await post('/del',{uid:'cons:'+email,s:'clienti',id:user.uid})}
  };
};

// finto per vedi.html: imita anche le regole (scaduto o revocato = permesso negato)
window.FBX_VEDI=async()=>{
  const U='http://localhost:8099';
  return{
    leggi:async c=>{const m=await fetch(U+'/all?uid=cond&s=meta').then(r=>r.json());const d=m[c];if(!d||d.revocato||d.scade<=Date.now()){const e=new Error('no');e.code='permission-denied';throw e}return d},
    segna:async c=>{await fetch(U+'/set',{method:'POST',body:JSON.stringify({uid:'cond:'+c,s:'aperture',id:String(Date.now()),d:{ts:Date.now()}})})},
    indirizzo:async(c,id)=>{const r=await fetch(U+'/getblob?path='+encodeURIComponent('cond/'+c+'/'+id));const x=await r.json();const bin=atob(x.b64);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:x.type}))}
  };
};

// finto per banco.html
window.FBX_BANCO=async()=>{
  const U='http://localhost:8099';let cb=null;const post=(p,o)=>fetch(U+p,{method:'POST',body:JSON.stringify(o)});
  return{
    onUser:f=>{cb=f;setTimeout(()=>f(window.PROVA_TITOLARE===false?null:{email:'titolare@prova.it'}),50)},
    entra:async()=>cb({email:'titolare@prova.it'}),esci:async()=>cb(null),
    leggiIscritti:async()=>{if(window.PROVA_NEGATO){const e=new Error('no');e.code='permission-denied';throw e}const m=await fetch(U+'/all?uid=iscritti&s=tutti').then(r=>r.json());return Object.entries(m).map(([uid,d])=>({uid,...d}))},
    leggiAVita:()=>fetch(U+'/all?uid=avita&s=tutti').then(r=>r.json()),
    leggiBanco:async k=>{const m=await fetch(U+'/all?uid=banco&s=tutti').then(r=>r.json());return m[k]||null},
    scriviBanco:(k,v)=>post('/set',{uid:'banco',s:'tutti',id:k,d:v}),
    dai:(em,d)=>post('/set',{uid:'avita',s:'tutti',id:em,d}),
    togli:em=>post('/del',{uid:'avita',s:'tutti',id:em})
  };
};
