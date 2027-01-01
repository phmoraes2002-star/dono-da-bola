// Série com memória (o adversário se adapta ao que você faz) e momento decisivo (a última bola do jogo). A parte de regras roda também no Node.
(function(){const J=globalThis.J,X=globalThis.TAT,cl=J.cl,G=()=>J.G(),T=t=>J.T(t),P=i=>J.P(i),MO=globalThis.MOM={},eu=()=>{const g=G();return g?.modo=="jog"?g.js.EU?.t:g?.modo=="tec"?g.tc?.t:null};
// ---------- série com memória
MO.CAT={tres:["o chute de três","o perímetro"],aro:["a infiltração","o garrafão"],passe:["o passe","as linhas de passe"]};
const AT={tres:"as bolas de três",gar:"o jogo no garrafão",craque:"a bola no craque",equil:"a bola girando"},DF={homem:"a marcação individual",zona:"a zona",dobra:"a dobra",pressao:"a pressão"};
const RESP={tres:"pressao",gar:"zona",craque:"dobra",equil:"pressao"};
MO.cat=o=>o[5]||o[1][0]=="rebote"?null:o[4]?"passe":o[1][0]=="tres"?"tres":["final","drible"].includes(o[1][0])?"aro":null;
const serie=()=>{const g=G(),t=eu();return g?.fase=="playoffs"&&t&&g.po?.s.find(s=>(s.a==t||s.b==t)&&s.va<4&&s.vb<4)||null};
// memória da série atual: u = quanto cada caminho te rendeu, com os jogos recentes pesando mais; foco = o que eles fecharam
const mem=()=>{const g=G(),s=serie();if(!s)return null;const k=g.temp+"|"+g.po.r+"|"+s.a+s.b;if(g.po.mm?.k!=k)g.po.mm={k,u:{},n:0,foco:null};return g.po.mm};MO.mem=mem;
MO.usa=(o,ok)=>{const v=G().vivo,c=MO.cat(o);if(!v?.po||!c)return;(v.us??={})[c]=(v.us[c]||0)+(ok?1:.4)};
const maior=(u,min,fatia)=>{const l=Object.entries(u).sort((a,b)=>b[1]-a[1]),s=l.reduce((a,x)=>a+x[1],0);return l.length&&l[0][1]>=min&&l[0][1]/s>=fatia?l[0][0]:null};
// chamado quando a partida termina, antes de a liga andar
MO.jogo=v=>{if(!v?.po)return;const m=mem(),g=G();if(!m)return;const op=v.meu==v.casa?v.fora:v.casa,c=g.tec[T(op).tec]?.o||78;m.n++;
 if(g.modo=="jog"){for(const k in m.u)m.u[k]*=.5;for(const k in v.us||{})m.u[k]=(m.u[k]||0)+v.us[k];m.foco=maior(m.u,1.2,.45)}
 else{const u={},d={};for(const[a,b]of v.hist){if(a)u[a]=(u[a]||0)+1;if(b)d[b]=(d[b]||0)+1}for(const[z,n]of[["u",u],["d",d]]){const o=m[z]||{};for(const k in o)o[k]*=.5;for(const k in n)o[k]=(o[k]||0)+n[k];m[z]=o}
  // técnico bom lê a série; o fraco às vezes não percebe
  const le=J.hr(m.k+m.n,"le")<cl((c-58)/30,.35,.92);m.foco=le?maior(m.u,2,.5):null;m.fd=le?maior(m.d,2,.5):null}};
// quanto o lance o muda por causa da série
MO.aj=o=>{const g=G();if(g?.modo!="jog"||g.fase!="playoffs"||!g.po)return 0;const m=g.po.mm,c=MO.cat(o);if(!m?.foco||!c||m!==mem())return 0;return c==m.foco?(g.eu.video?-.03:-.085):.04};
// tática do computador contra o seu time: responde ao que você mais repetiu
MO.cpu=(t,op,enc)=>{const g=G();if(g?.modo!="tec"||g.fase!="playoffs"||op!=g.tc?.t)return null;const s=serie();if(!s||s.a!=t&&s.b!=t)return null;const m=mem(),r={};if(m.foco)r.d=RESP[m.foco];if(m.fd)r.a=Object.keys(X.ATQ).map(k=>[k,enc(k)+X.M[m.fd][k]]).sort((a,b)=>b[1]-a[1])[0][0];return r};
MO.aviso=()=>{const g=G(),m=mem();if(!m||!m.n)return"";if(g.modo=="jog"){if(!m.foco)return"Eles ainda não acharam o seu jeito de jogar. Variar os lances está funcionando.";return g.eu.video?`No vídeo deu pra ver: eles fecharam ${MO.CAT[m.foco][1]}. Os outros caminhos abriram.`:"Eles mudaram a marcação por sua causa. Estude o adversário pra saber o que fecharam."}
 return m.foco||m.fd?`${m.foco?`Eles viram ${AT[m.foco]} e ajustaram a defesa.`:""}${m.fd?` ${m.foco?"Também a":"A"}charam um jeito de atacar ${DF[m.fd]}.`:""} Repetir o plano vai custar caro.`:"O técnico deles ainda não leu o seu plano."};
// no meio do jogo dá pra perceber mesmo sem estudar
MO.dica=()=>{const g=G(),v=g.vivo,m=v?.po&&g.po?.mm;return m?.foco&&(g.eu.video||v.i>0)?`Eles fecharam ${MO.CAT[m.foco][1]}.`:""};

// ---------- momento decisivo do jogador
MO.ATQ=[["Três pra decidir",["tres","mente"],3,-.1],["Infiltrar e finalizar",["drible","final"],2,-.02],["Passe pro homem livre",["passe","mente"],2,.02,1]];
MO.ATQ3=[["Três na cara dele",["tres","mente"],3,-.1],["Sair do bloqueio e chutar",["tres","fisico"],3,-.08],["Achar o arremessador livre",["passe","mente"],3,-.05,1]];
MO.DEFE=[["Grudar nele, sem falta",["defesa","fisico"],2,.05,0,1],["Tentar o roubo",["defesa","drible"],3,-.08,0,1],["Fechar o garrafão com o pivô",["defesa","mente"],2,.02,0,1]];
MO.dif=v=>{const[a,b]=X.placar(v);return v.meu==v.casa?a-b:b-a};
MO.tem=v=>!!v&&v.q>=4&&!v.dc&&Math.abs(MO.dif(v))<=3;
MO.ops=v=>{const d=MO.dif(v);return d>0?MO.DEFE:d==-3?MO.ATQ3:MO.ATQ};
MO.chance=(v,o)=>{const d=MO.dif(v),op=v.meu==v.casa?v.fora:v.casa;return cl(globalThis.CAR.jog.chance(o,op)+(d==3?.14:0)-.04,.08,.86)};
const soma=(v,meu,id,n)=>{if(!n)return;const l=(meu==(v.meu==v.casa))?v.qa:v.qb;l[l.length-1]+=n;(v.pt??={})[id]=(v.pt[id]||0)+n};
// q = qualidade do toque, como em E.lance. Mexe direto no placar: não sobra tempo pra mais nada
MO.joga=(o,q)=>{const g=G(),v=g.vivo,E=globalThis.CAR.jog,c=MO.chance(v,o),ok=q==null?J.R()<c:q==2?J.R()<E.perf(c):q==1?J.R()<cl(c+E.niv().bom,.25,.92):J.R()<c*.18,d=MO.dif(v),antes=X.placar(v),op=v.meu==v.casa?v.fora:v.casa;let ele=0;
 if(o[5]){if(!ok){ele=d==3?3:2;soma(v,false,X.time(op).craque.id,ele)}else v.df=(v.df||0)+1}
 else if(ok){if(o[4]){const p=J.escala(v.meu).tit.map(x=>P(x[0])).filter(p=>!p.eu).sort((a,b)=>X.perfil(b)[o[2]==3?"tres":"gar"]-X.perfil(a)[o[2]==3?"tres":"gar"])[0];soma(v,true,p.id,o[2]);v.am++}else{soma(v,true,"EU",o[2]);v.pm+=o[2]}}
 v.ac+=ok?1:0;v.i++;v.dc={ok:ok?1:0,def:o[5]?1:0};const f=MO.dif(v),r={ok,def:o[5]?1:0,passe:o[4]?1:0,pts:o[2],ele,d0:d,d1:f,perf:q==2&&ok?1:0,o:o[0]};
 E.fama(ok?(f>0||o[5]?3:1.5)+(v.po?1.5:0):-.6);if(ok&&(f>=0||o[5]))MO.guarda(g.eu,v,r,antes);return r};
MO.guarda=(onde,v,r,antes)=>{const g=G(),po=v.po&&g.po?g.po.r:-1;(onde.mom??=[]).push({ano:g.ano,po,n:v.po?X.proximo(v.meu)?.n||0:g.rod+1,casa:v.casa,fora:v.fora,meu:v.meu,a:antes,b:X.placar(v),ok:1,def:r.def,passe:r.passe,pts:r.pts,perf:r.perf,o:r.o,pid:r.pid||null});
 // guarda os 12 que mais pesaram
 if(onde.mom.length>12){const i=onde.mom.map((m,i)=>[m.po*10+m.perf*3+i*.01,i]).sort((a,b)=>a[0]-b[0])[0][1];onde.mom.splice(i,1)}};
MO.onde=m=>m.po>=0?`${J.RODPO[m.po]}, jogo ${m.n}`:`Jogo ${m.n} da temporada`;
MO.frase=(ok,def,d1)=>ok?def?"O ginásio inteiro de pé. Vocês seguraram.":d1>0?"No estouro do cronômetro!":"Empatou! Vai ter prorrogação.":def?d1<0?"Ele acertou. Silêncio.":"Ele acertou. Vai ter prorrogação.":d1==0?"Não caiu. Vai ter prorrogação.":"A bola bate no aro e sai.";

if(!globalThis.document)return;
// ---------- tela
const V=globalThis.V,M=globalThis.M,CN=globalThis.CENA;const LENTA=2.3;MO.LENTA=LENTA;let raf=0,pulso=0;
const escuro=d=>{d.classList.add("c-dec")};MO.clima=(s=9,ate=5)=>{const d=M.$("#pl");if(!d.classList.contains("c-dec")){escuro(d);clearInterval(pulso);const c=M.$("#vc");if(c&&CN.k())pulso=setInterval(()=>{if(!c.isConnected||s<=ate)return clearInterval(pulso);c.textContent="0:"+String(--s).padStart(2,"0")},700);else if(c)c.textContent="0:"+String(ate).padStart(2,"0")}V.coracao?.(8)};
// barra de tempo, usada nos lances, na última bola e nos jogos antes da liga
MO.mira=({o,c,bar=1,rapida=0,lenta=1,fim})=>{const lg=Math.max(7,c*52*bar*(lenta>1?.86:1)),x0=18+Math.random()*(70-lg),pf=Math.max(3.4,lg*.24),px=x0+lg/2-pf/2;let t0=null,pos=0,solto=0;const vel=((1050+c*450)*(.5+bar/2)+rapida)*lenta;
 M.meio(`<h2>${o[0]}</h2><p>${lenta>1?"O tempo parou. Solte no amarelo.":"Toque quando a linha passar no verde. No amarelo é perfeito."}</p><div class="mira"><i style="left:${x0}%;width:${lg}%"></i><i style="left:${px}%;width:${pf}%"></i><b id="mk"></b></div><button class="p solta" id="so">${o[5]?"Agora!":o[4]?"Passar":"Soltar"}</button>`);
 cancelAnimationFrame(raf);const m=M.$("#mk"),anda=t=>{if(solto||!m.isConnected)return;t0??=t;const f=((t-t0)%(2*vel))/vel;pos=(f<=1?f:2-f)*100;m.style.left=pos+"%";raf=requestAnimationFrame(anda)};raf=requestAnimationFrame(anda);
 const s=ev=>{ev.preventDefault();if(solto)return;solto=1;V.depois(()=>fim(pos>=px&&pos<=px+pf?2:pos>=x0&&pos<=x0+lg?1:0),lenta>1?420:260)},b=M.$("#so");b.addEventListener("pointerdown",s);b.addEventListener("click",s);b.focus({preventScroll:true})};
const cf=c=>c>=.62?["Boa","ok"]:c>=.45?["Média","am"]:["Difícil","no"];MO.cf=cf;
MO.botoes=(l,ch,a)=>`<div class="lanc">${l.map((o,i)=>{const[n,c]=cf(ch(o));return`<button data-a="${a}" data-v="${i}"><span>${o[0]}</span><small>${o[5]?"defesa":o[4]?`passe pra ${o[2]}`:`${o[2]} ponto${o[2]>1?"s":""}`}<br><span class="${c}">${n}</span></small></button>`}).join("")}</div>`;
MO.situa=d=>d>0?`Ganhando por ${d}, e a bola é deles`:d<0?`Perdendo por ${-d}, e a bola é sua`:"Empatado, e a bola é sua";
// a jogada final em câmera lenta. depois(r) roda quando acabou
MO.mostra=({r,quem,frase,depois,placar=M.placarJa})=>{const k=CN.k(),lc=CN.lance({quem,ok:!!r.ok,def:r.def,passe:!!r.passe,pts:r.pts,perfeito:r.perf&&r.ok,cls:r.ok?"ok":"no",lenta:LENTA,texto:r.ok?r.def?"Segurou!":r.d1>0?"Decisivo!":"Empatou!":r.def?"Caiu pra eles":"Não caiu"});M.meio(`${lc.h}<p class="dec-f" ${k?`style="animation:abreV .4s ${(.62*LENTA*k).toFixed(2)}s both"`:""}>${frase}</p>`,"cen");lc.anda();V.depois(()=>{placar?.();if(r.ok)V.torcida(5,.17)},620*LENTA*k);V.depois(depois,620*LENTA*k+1900)};
// ---------- momentos guardados
MO.lista=l=>l?.length?`<h2>Momentos decisivos</h2><div class="cx mom">${l.map((m,i)=>[m,i]).reverse().map(([m,i])=>{const h=m.meu==m.casa,a=h?m.b[0]:m.b[1],b=h?m.b[1]:m.b[0],op=h?m.fora:m.casa;return`<div class="j">${M.logo(op).replace("<img",'<img class="ft" style="object-fit:contain"')}<span class="x"><b>${M.esc(m.o)}</b><small>${MO.onde(m)}, ${J.anoTxt(m.ano)}. ${a} a ${b} contra o ${M.nomeT(op)}</small></span>${M.bt("momento","Rever","",i)}</div>`}).join("")}</div>`:"";
M.comum.momento=i=>{const g=G(),l=(g.eu||g.tc).mom,m=l?.[+i];if(!m)return 1;const tit=MO.onde(m),v={casa:m.casa,fora:m.fora,meu:m.meu,qa:[m.a[0]],qb:[m.a[1]],pt:{}},h=m.meu==m.casa;M.abreVivo(v,tit).querySelector(".vivo").classList.add("rev");M.placarJa();M.$("#pc").textContent=J.anoTxt(m.ano);M.$("#vq").textContent="Última bola";MO.clima();
 const p=m.pid&&P(m.pid),cr=M.cor[m.meu],c2=M.cor2[m.meu],quem=g.eu?V.rosto("EU",cr,V.vt(m.meu,c2),g.eu.cara):p?p.f?`fotos/${p.id}.png`:V.rosto(p.id,cr,V.vt(m.meu,c2)):null,d0=h?m.a[0]-m.a[1]:m.a[1]-m.a[0],d1=h?m.b[0]-m.b[1]:m.b[1]-m.b[0];M.meio(`<h2>${MO.situa(d0)}</h2>`,"cen");
 V.depois(()=>{v.qa=[m.b[0]];v.qb=[m.b[1]];MO.mostra({r:{...m,d1},quem,frase:MO.frase(1,m.def,d1),depois:()=>{const x=document.createElement("div");x.className="bt";x.innerHTML=`<button data-a="momento" data-v="${i}">Ver de novo</button><button class="p" data-a="cenaFecha">Fechar</button>`;M.$("#meio").append(x)}})},CN.k()?1500:100);return 1};
})();
