// Estilo de jogo: quanto de realidade e quanto de história cada carreira tem. Vale nos três esportes e nos modos Dono, Técnico e Jogador.
// Mora em nba/jogo e é copiado pro futebol e pra futebol americano por ferramentas-montagem/levar-estilo.mjs. Não editar as cópias.
// Fica em G.est={b,hist,peças}. O motor lê com J.es(peça,padrão). Carreira antiga não tem G.est e continua como sempre foi.
(function(){const S=globalThis.ESTILO={},J=()=>globalThis.J,esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
// peça: [nome, [[valor, rótulo, explicação]], em que modos e esportes aparece]
S.PC={
 din:["Dinheiro",[["solta","Sobrando","Limite largo. Dá pra juntar craque."],["equil","Na medida","Um respiro a mais do que na vida real."],["real","Contado","O limite de verdade, sem folga."]],"dono"],
 mer:["Negociação",[[0,"Camarada","Os outros times cobram menos pelo que você quer."],[1,"Justa","Cada um puxa pro seu lado."],[2,"Dura","Eles cobram mais caro, e craque custa muito."]],"dono"],
 buro:["Burocracia",[[0,"Nenhuma","Comprou, jogou. Sem fiscal e sem papelada."],[1,"O essencial","Fair play com multa, clube formador e parte na próxima venda."],[2,"Completa","Também registro, tribunal, limite de estrangeiros, perda de pontos e proibição de contratar."]],"dono","fut"],
 les:["Lesões",[[0,"Ninguém se machuca","Todo mundo inteiro, o ano todo."],[1,"Poucas e curtas","Metade das lesões, com volta mais rápida."],[2,"Normais","Acontecem, e às vezes na pior hora."],[3,"Como na vida real","Mais frequentes. Banco bom faz diferença."]],"dono tecnico jogador"],
 can:["Cansaço",[[0,"Desligado","Joga todo dia com a perna inteira."],[1,"Normal","Quem joga sempre precisa de descanso."],[2,"Pesado","Calendário cheio cobra a conta."]],"dono:fut tecnico:fut tecnico:bq jogador"],
 evo:["Evolução",[[0,"Normal","Cada treino soma um pouco."],[1,"Rápida","Você vira craque mais cedo."]],"jogador"],
 pla:["Placar",[[0,"Normal","Resultados parecidos com os de verdade."],[1,"Festa","Jogo mais aberto, com placar alto pros dois lados."]],"dono"]};
S.NV={
 arcade:["Arcade",{dono:"Dinheiro sobrando, ninguém se machuca e o placar é uma festa. Monte o time e vá pro jogo.",tecnico:"Ninguém se machuca. É você, a prancheta e o placar.",jogador:"Você evolui rápido e nunca se machuca. Feito pra dar show."},{din:"solta",mer:0,buro:0,les:0,can:0,evo:1,pla:1},0],
 classico:["Clássico",{dono:"O equilíbrio. Tem conta pra fechar e lesão na hora errada, sem travar o jogo.",tecnico:"O equilíbrio. Lesão e cansaço existem e pesam na medida.",jogador:"O equilíbrio. Treino, descanso e um pouco de sorte."},{din:"equil",mer:1,buro:1,les:2,can:1,evo:0,pla:0},1],
 real:["Realista",{dono:"Dinheiro contado, negociação dura e mais lesões. Cada erro pesa.",fut:"Dinheiro contado, negociação dura, mais lesões e a burocracia inteira do futebol.",tecnico:"Mais lesões e calendário pesado. Banco bom vale ouro.",jogador:"Mais lesões, corpo cobrando e carreira construída aos poucos."},{din:"real",mer:2,buro:2,les:3,can:2,evo:0,pla:0},1]};
S.HI=[[1,"Com história"],[0,"Só o jogo"]];
const HD={dono:["Conversas, promessas, coletivas e o que acontece no vestiário.","Elenco, mercado e partida. Proposta por jogador continua chegando."],tecnico:["Coletivas, vestiário e a sua vida fora do trabalho.","Prancheta, treino e partida. Ninguém te para no corredor."],jogador:["Família, amor, compras, coletiva e conversa.","Jogo, treino e contrato. Mais nada."]};
// como as carreiras de antes funcionam, pra mostrar na tela
const VELHO={din:"equil",mer:1,buro:2,les:2,can:1,evo:0,pla:0,hist:1};
const esp=()=>J()?.esp||"bq",pecas=m=>Object.keys(S.PC).filter(k=>{const[,,md,e]=S.PC[k];return(!e||e==esp())&&md.split(" ").some(x=>x==m||x==m+":"+esp())});S.pecas=pecas;
S.modo=g=>g?.tc?"tecnico":g?.eu||g?.modo=="jog"?"jogador":"dono";
// qual nível combina com as peças. Mexeu em alguma: "meu"
S.nivel=(e,m)=>Object.keys(S.NV).find(k=>pecas(m).every(p=>e[p]==S.NV[k][2][p]))||"meu";
S.novo=(m,k="classico")=>{const e={hist:S.NV[k][3]};for(const p of pecas(m))e[p]=S.NV[k][2][p];e.b=k;return e};
const temVida=g=>esp()!="bq"&&!!(g.eu||g.tc);// Jogador e Técnico do futebol e da futebol americano guardam a história em semvida
S.de=g=>{const m=S.modo(g),e={hist:g.est?.hist??VELHO.hist};for(const p of pecas(m))e[p]=g.est?.[p]??VELHO[p];if(m=="dono"&&g.regra)e.din=g.regra;if(temVida(g))e.hist=(g.eu||g.tc).semvida?0:1;e.b=S.nivel(e,m);return e};
// grava na carreira e acerta o que mora em outro lugar
S.poe=(g,e)=>{const m=S.modo(g),a=S.de(g);g.est={...e,b:S.nivel(e,m)};if(m=="dono"&&e.din)g.regra=e.din;if(e.buro!=null&&(!a||a.buro!=e.buro||g.estr==null))g.estr=e.buro==2?1:0;if(temVida(g)){const c=g.eu||g.tc;if(e.hist)delete c.semvida;else c.semvida=1}if(!e.hist)S.cala?.(g);J()?.suja?.();return g};
// virou "só o jogo": o que estava esperando resposta sai da mesa, sem prêmio nem castigo
S.cala=g=>{g.conv=(g.conv||[]).filter(c=>c.fim||c.tipo=="oferta"||c.tipo=="renovar");g.prom=[];if(g.col&&!g.col.fim)g.col=null;if(g.nov?.at)g.nov.at=null;if(g.enr?.at)g.enr.at=null;if(g.tc?.ev&&!g.tc.ev.r)g.tc.ev=null};
// ---- tela
const CX={};
const corpo=o=>{const{e,m}=o,n=S.nivel(e,m),sg=(k,l,at)=>`<div class="seg">${l.map(([v,t])=>`<button type="button" data-es="${k}|${v}" class="${at==v?"on":""}" aria-pressed="${at==v}">${t}</button>`).join("")}</div>`,nt=x=>`<p class="m">${x}</p>`;
 return`<div class="ops es-n">${Object.entries(S.NV).map(([k,[t,d]])=>`<button type="button" data-es="b|${k}" class="${n==k?"sel-j":""}" aria-pressed="${n==k}"><b>${t}</b><small>${m=="dono"&&d[esp()]||d[m]}</small></button>`).join("")}</div>${n=="meu"?`<p class="m es-meu">Do seu jeito: você misturou peças de mais de um nível.</p>`:""}${o.hist===false?"":`<label>Quanta história?</label>${sg("hist",S.HI,e.hist)}${nt(HD[m][e.hist?0:1])}`}<details${o.ab?" open":""}><summary>Ajustar peça por peça</summary>${pecas(m).map(k=>{const[t,l]=S.PC[k];return`<label>${t}</label>${sg(k,l,e[k])}${nt(l.find(x=>x[0]==e[k])?.[2]||"")}`}).join("")}</details>`};
// painel(id, estilo, modo, {hist:false esconde a pergunta da história, muda:avisa a tela})
S.painel=(id,e,m,o={})=>{const a=CX[id];CX[id]={...o,e,m,ab:a?.ab,tocou:a?.e==e&&a.tocou};return`<div class="estl" data-estl="${esc(id)}">${corpo(CX[id])}</div>`};
// pronto pra carreira aberta: muda na hora
S.daCarreira=(g,salva,o={})=>S.painel("viva",S.de(g),S.modo(g),{...o,viva:1,muda:e=>{S.poe(g,e);salva();o.muda?.(e)}});
if(globalThis.document){const st=document.createElement("style");st.textContent=".estl{display:grid;gap:8px}.estl label{margin:10px 0 0}.estl .m{margin:0}.estl .es-n{margin-top:0}.estl .es-n b,.estl .es-n small{display:block}.estl .es-n small{margin-top:4px}.estl details{border-top:1px solid var(--l);padding-top:4px;margin-top:6px}.estl summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}.estl summary::after{content:\"+\";margin-left:auto;font-size:1.4rem;line-height:1}.estl details[open] summary::after{content:\"−\"}.estl summary:focus-visible{outline:3px solid var(--time);outline-offset:2px}.estl details .m{margin-top:8px}.estl details .seg{margin-top:6px}.estl details label{margin-top:18px}.estl .es-n .sel-j{border-color:var(--time)}@media(min-width:760px){.estl .es-n{grid-template-columns:repeat(3,1fr)}}";document.head.append(st);
 document.addEventListener("click",ev=>{const b=ev.target.closest?.("[data-es]"),c=b?.closest(".estl"),o=c&&CX[c.dataset.estl];if(!o)return;const[k,v]=b.dataset.es.split("|"),e=o.e;if(k=="b"){const h=e.hist;Object.assign(e,S.novo(o.m,v));if(o.tocou||o.viva||o.hist===false)e.hist=h}else if(k=="hist"){e.hist=+v;o.tocou=1}else e[k]=isNaN(+v)?v:+v;e.b=S.nivel(e,o.m);o.ab=c.querySelector("details")?.open;c.innerHTML=corpo(o);c.querySelector(`[data-es="${k}|${v}"]`)?.focus({preventScroll:true});o.muda?.(e)});
 document.addEventListener("toggle",ev=>{const c=ev.target.closest?.(".estl");if(c&&CX[c.dataset.estl])CX[c.dataset.estl].ab=ev.target.open},true)}
})();
