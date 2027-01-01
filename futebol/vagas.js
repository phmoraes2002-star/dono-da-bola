// Três vagas de carreira pro Jogador e pro Técnico do futebol e da futebol americano. A vaga 1 usa o nome antigo, então a carreira que já existia continua lá.
// Mora em nba/jogo e vai pros outros por levar-estilo.mjs (o basquete usa o M.guarda de modos-base.js, que faz a mesma coisa).
// o: {rota,ch,modo,esc,bt,avisa,resumo:g=>[nome,detalhe],arruma}
globalThis.VAGAS=o=>{const N=[1,2,3],ch=i=>o.ch+(i>1?"-"+i:""),rota=i=>"salvo/"+o.rota+(i>1?i:""),mem={},V=globalThis.V,{esc,bt,avisa}=o;let t=null,su=null,fila=Promise.resolve();
const manda=(i,s)=>fila=fila.catch(()=>{}).then(()=>fetch(rota(i),{method:"PUT",headers:{"content-type":"application/json"},body:s})),subiu=(i,n)=>{try{localStorage.setItem(ch(i)+":pc",n||"")}catch(e){}globalThis.GUARDA?.livre(ch(i))};
const serve=g=>g?.js&&g.ts&&g.modo==o.modo?g:null,local=i=>{const s=localStorage.getItem(ch(i));if(!s)return null;try{return serve(JSON.parse(s))||{ruim:1}}catch(e){return{ruim:1}}},melhor=(a,b)=>!a||b&&(b.salvo||0)>(a.salvo||0)?b||null:a;
const S={vg:1,ver:0,esc:0,
 // grava na hora o que estiver esperando
 ja(){clearTimeout(t);t=null;const g=su,i=S.vg;if(!g)return;su=null;const s=JSON.stringify(g);mem[i]=g;let cabe=1;try{localStorage.setItem(ch(i),s)}catch(e){cabe=0}const ruim=()=>{if(!cabe)avisa("Não consegui salvar neste aparelho.")};
  manda(i,s).then(r=>{if(r.status==409)avisa("Tem um jogo mais novo salvo no outro aparelho. Recarregue a página.");else if(r.ok)subiu(i,g.nid);else ruim()}).catch(ruim)},
 salva(g){if(!g)return;g.salvo=Date.now();su=g;mem[S.vg]=g;t??=setTimeout(S.ja,500)},
 // lê as três e fica com a versão mais nova de cada uma
 async le(){S.ja();const loc=N.map(i=>melhor(local(i),mem[i])),pc=[null,null,null];let leu=1;
  await Promise.all(N.map(async i=>{try{const r=await fetch(rota(i),{cache:"no-store",signal:AbortSignal.timeout(8000)});if(!r.ok)leu=0;else pc[i-1]=serve(await r.json())}catch(e){leu=0}}));
  if(!leu){loc.forEach((g,i)=>mem[i+1]=melhor(g,pc[i]));return}
  const{r,sobe}=V.concilia(loc,pc,i=>localStorage.getItem(ch(i)+":pc"));r.forEach((g,i)=>{mem[i+1]=g;if(g&&!g.ruim&&!sobe.includes(i+1))subiu(i+1,g.nid)});
  for(const i of sobe){const g=r[i-1];if(!g||g.ruim)continue;const s=JSON.stringify(g);if(loc[i-1]!=g)try{localStorage.setItem(ch(i),s)}catch(e){}try{const q=await manda(i,s);if(q.ok)subiu(i,g.nid)}catch(e){}}},
 // ao abrir a página: com uma carreira só, entra direto; com mais, mostra a lista
 async entra(){await S.le();const l=N.filter(i=>mem[i]);if(l.length==1&&!mem[l[0]].ruim)return S.abre(l[0]);S.ver=l.length?1:0;return null},
 tem:()=>N.some(i=>mem[i]),
 abre(i){S.ja();let g=mem[i];if(!g||g.ruim){avisa("Essa carreira salva está com defeito.");return null}try{g=o.arruma?o.arruma(g):g;globalThis.J.carregar(g)}catch(e){avisa("Essa carreira salva está com defeito.");return null}mem[i]=g;S.vg=i;S.ver=0;return g},
 sai(){S.ja();S.ver=1},
 alvo:()=>S.esc||N.find(i=>!mem[i])||0,nome:i=>!mem[i]?"livre":mem[i].ruim?"com defeito":o.resumo(mem[i])[0],
 // carreira nova: só passa por cima de outra com um segundo toque
 pode(b){const i=S.alvo();if(!i){avisa("Escolha qual vaga a carreira nova vai usar.");document.querySelector(".vagas")?.scrollIntoView({block:"center"});return 0}if(mem[i]&&b.dataset.ok!=i){b.dataset.ok=i;b.textContent=`Toque de novo: apaga a vaga ${i}`;return 0}return i},
 usa(i,g){S.ja();S.vg=i;S.esc=0;S.ver=0;S.salva(g)},
 vagas(){if(!S.tem())return"";const a=S.alvo();return`<div class="vagas"><label>Vaga</label><div class="seg">${N.map(i=>bt("vaga",`${i} · ${esc(S.nome(i))}`,a==i?"on":"",i)).join("")}</div><p class="m" style="margin-top:6px">${!a?"As 3 vagas estão ocupadas. Escolha qual carreira sai.":mem[a]?`A carreira da vaga ${a} (${esc(S.nome(a))}) vai ser apagada. As outras ficam.`:"Suas outras carreiras continuam salvas."}</p></div>`},
 lista(){const l=N.filter(i=>mem[i]),u=l.slice().sort((a,b)=>(mem[b].salvo||0)-(mem[a].salvo||0))[0];return`<h2>Qual carreira hoje?</h2><div class="ops">${l.map(i=>bt("abrir",`<b>${esc(S.nome(i))}</b><br><small>${mem[i].ruim?"Vaga "+i:esc(o.resumo(mem[i])[1])}</small>`,i==u?"p":"",i)).join("")}${bt("outra",l.length<3?"Começar outra":"Começar outra no lugar de uma")}</div>`}};
addEventListener("pagehide",S.ja);document.addEventListener("visibilitychange",()=>{if(document.hidden)S.ja()});return S};
// ritmo: na carreira rápida a temporada passa num toque só. A história fora de campo fica parada enquanto ela estiver ligada
globalThis.JEITO={jogo:["Jogo a jogo","Você entra nos jogos grandes e escolhe o que fazer entre eles."],rapida:["Carreira rápida","A temporada inteira num toque. Você decide clube, contrato e férias."]};
JEITO.de=e=>e.rap?"rapida":"jogo";JEITO.poe=(e,k)=>{e.rap=k=="rapida"?1:0};
JEITO.ops=(bt,v)=>`<label>Ritmo</label><div class="ops" style="margin-top:0">${["jogo","rapida"].map(k=>bt("jeito",`<b>${JEITO[k][0]}</b><br><small>${JEITO[k][1]}</small>`,(v||"jogo")==k?"sel-j":"",k)).join("")}</div>`;
