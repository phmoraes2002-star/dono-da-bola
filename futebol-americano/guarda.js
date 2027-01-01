// Guarda as carreiras de quem joga no site ou na versão da família. Lá o servidor responde 403 em salvo/..., e o localStorage tem só uns 5 MB
// divididos entre os três esportes: duas carreiras de futebol já enchiam. Aqui o navegador faz o papel do PC e guarda no IndexedDB, sem esse limite.
// No PC do dono nada muda: o servidor responde e este arquivo só repassa. Mora em nba/jogo e vai pros outros por levar-estilo.mjs.
(function(){if(!globalThis.document||!globalThis.fetch)return;const S=globalThis.GUARDA={local:0},vai=globalThis.fetch.bind(globalThis),pasta=location.pathname.replace(/[^/]*$/,"");
let bd;const abre=()=>bd??=new Promise((ok,no)=>{const r=indexedDB.open("dono-da-bola",1);r.onupgradeneeded=()=>r.result.createObjectStore("salvo");r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();bd=null};ok(r.result)};r.onerror=r.onblocked=()=>{bd=null;no(r.error||Error("banco ocupado"))}});
const faz=async(modo,f)=>{const d=await abre();return new Promise((ok,no)=>{const t=d.transaction("salvo",modo),q=f(t.objectStore("salvo"));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})};
const diz=(c,t)=>new Response(t,{status:c,headers:{"content-type":"application/json"}});
globalThis.fetch=async(u,o)=>{const s=String(u);if(!/^salvo\/(dono|tecnico|jogador)[23]?$/.test(s))return vai(u,o);const r=await vai(u,o);if(r.status!=403)return r;const k=pasta+s;
 try{if(o?.method!="PUT"){const v=await faz("readonly",b=>b.get(k));S.local=1;return diz(200,v?.t||"null")}
  const g=JSON.parse(o.body),v=await faz("readonly",b=>b.get(k));if(v&&v.nid==g.nid&&v.salvo>g.salvo)return diz(409,"{}");await faz("readwrite",b=>b.put({nid:g.nid,salvo:g.salvo,t:o.body},k));S.local=1;return diz(200,"{}")}catch(e){return r}};
// carreira grande que já está no banco sai do localStorage quando ele passa da metade, pra sobrar espaço pro resto
S.livre=ch=>{if(!S.local)return;try{let n=0;for(const k of Object.keys(localStorage))n+=k.length+localStorage[k].length;if(n>25e5&&(localStorage[ch]||"").length>6e5)localStorage.removeItem(ch)}catch(e){}}})();
