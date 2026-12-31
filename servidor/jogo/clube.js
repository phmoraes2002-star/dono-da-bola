// O jogador e o clube: participação no time, voz da estrela (reforço, Draft, técnico) e o que vem depois da carreira. Só regras.
(function(){const J=globalThis.J,Q=globalThis.CLUBE={},G=()=>J.G(),P=i=>J.P(i),T=t=>J.T(t),nome=t=>T(t).nome,cl=J.cl,CR=()=>globalThis.CAR,E=()=>CR().jog,e_=()=>G().eu,eu=()=>P("EU"),mi=n=>`US$ ${n>=1000?(n/1000).toFixed(2).replace(".",",")+" bi":n>=10?Math.round(n)+" mi":n.toFixed(1).replace(".",",")+" mi"}`;Q.mi=mi;
const pct=n=>String(+(n*100).toFixed(1)).replace(".",",")+"%";Q.pct=pct;
// ---------- participação: o clube paga com um pedaço do time
Q.valor=()=>{const p=e_()?.part;return p?J.valor(p.t)*p.pc:0};
Q.podeCota=()=>{const g=G(),e=g.eu,p=eu();return!!p&&!E().so()&&g.fase=="temp"&&!e.part&&p.t!="FA"&&p.exp>=3&&p.o>=80&&p.anos>=2&&(!e.cotaT||g.temp-e.cotaT>=3)&&J.folha(p.t)>g.cap&&/craque|estrela/.test(E().papel())};
const cota=p=>({pc:p.o>=90?.015:p.o>=86?.0125:.01,corte:.25});
E().EV.push({k:"cota",se:()=>false,o:[["Topar. Quero um pedaço disso aqui",{vest:4,tecn:3},""],["Só se for um pedaço maior",{},""],["Prefiro o salário inteiro",{mente:.4},"“Justo”, disse o dono. O charuto apagou sozinho."]]});
Q.oferece=()=>{const g=G(),e=g.eu,p=eu(),c=cota(p);e.cotaT=g.temp;return e.ev={k:"cota",t:`O dono do ${nome(p.t)} te chama pra jantar e abre o jogo: o time está sem dinheiro. A folha é de ${mi(J.folha(p.t))} num teto de ${mi(g.cap)}. Ele oferece ${pct(c.pc)} do ${nome(p.t)}, que hoje valem ${mi(J.valor(p.t)*c.pc)}, se você baixar o salário em ${pct(c.corte)} até o fim do contrato. São ${p.anos} anos.`}};
Q.responde=(v,i)=>{if(v.k!="cota")return;const g=G(),e=g.eu,p=eu(),c=cota(p);if(i==2)return;let x=c,t="";if(i==1){if(J.R()<.35+(p.o-80)*.025+E().ef("agente")*.01){x={pc:c.pc*1.5,corte:.35};t="Ele fez a conta no guardanapo duas vezes e topou. "}else{e.tecn=cl(e.tecn-2,0,100);t="“Não abuse.” Mas a primeira proposta continuou na mesa, e você aceitou. "}}
 const antes=p.sal;p.sal=+Math.max(J.minimo(),p.sal*(1-x.corte)).toFixed(1);e.part={t:p.t,pc:+x.pc.toFixed(4),ano:g.ano,pg:+((antes-p.sal)*p.anos).toFixed(1)};J.suja();J.evento(p,`Virou sócio do ${nome(p.t)}, com ${pct(x.pc)}`);J.noticia(`${p.n} aceitou ganhar menos e virou sócio do ${nome(p.t)}, com ${pct(x.pc)} do time.`,"bom","EU");v.r=`${t}Seu salário caiu pra ${mi(p.sal)} por ano, e você agora é dono de ${pct(x.pc)} do ${nome(p.t)}. Quando você parar, essa parte vale dinheiro, desconto e uma cadeira na diretoria.`};
Q.LIM=.06;Q.custoMais=()=>e_().part?J.valor(e_().part.t)*.005:0;
Q.podeMais=()=>{const e=e_(),a=e.part;return!a?"Sem participação":a.pc+.005>Q.LIM+1e-6?`O limite pra jogador é ${pct(Q.LIM)}`:a.ult==G().temp?"Uma compra por temporada":e.din<Q.custoMais()?"Falta dinheiro":""};
Q.compraMais=()=>{const e=e_(),n=Q.podeMais();if(n)return n+".";const c=Q.custoMais();e.din-=c;e.part.pc=+(e.part.pc+.005).toFixed(4);e.part.ult=G().temp;e.part.pg+=c;return`Mais 0,5% por ${mi(c)}. Agora você tem ${pct(e.part.pc)} do ${nome(e.part.t)}.`};
Q.vende=()=>{const e=e_(),a=e.part;if(!a)return"";const v=Q.valor()*.92;e.din+=v;e.part=null;return`Você vendeu sua parte do ${nome(a.t)} por ${mi(v)}.`};
// dividendos no fim da temporada
Q.ano=()=>{const e=e_(),a=e?.part;if(!a)return 0;const v=+(Q.valor()*(.008+T(a.t).v/82*.012)).toFixed(2);e.din+=v;a.div=v;return v};
// ---------- voz: o quanto a franquia te escuta
Q.peso=()=>{const e=e_(),p=eu();if(!p||p.t=="FA")return 0;const pp=E().papel(),t=e.hist.filter(h=>h.t==p.t),anos=t.length,b=(p.o-76)*3.2+Math.min(8,anos)*3+(e.tecn-45)*.35+t.filter(h=>h.f==4).length*9+(e.part?.t==p.t?12:0);return Math.round(cl(b*(pp=="craque do time"?1:pp=="estrela"?.7:/machucado|folga/.test(pp)?.85:.35),0,100))};
Q.nivel=()=>{const n=Q.peso();return n>=78?{i:3,n:"Cara da franquia",d:"Nada grande acontece sem alguém te ligar antes."}:n>=55?{i:2,n:"Voz forte",d:"O gerente pergunta o que você acha. E às vezes faz."}:n>=34?{i:1,n:"É ouvido",d:"Sua opinião chega na mesa. Não senta nela."}:{i:0,n:"Só mais um no elenco",d:"Seja o craque do time, fique e ganhe. Aí eles começam a perguntar."}};
const voz=()=>{const e=e_(),g=G();return e.voz?.t==g.temp?e.voz:e.voz={t:g.temp,n:0}};Q.resta=()=>Math.max(0,Q.nivel().i-voz().n);
Q.podeReforco=()=>{const g=G();return eu()?.t!="FA"&&["livre","temp"].includes(g.fase)&&J.prazoOk()&&Q.resta()>0};
// pede uma posição: o gerente volta com trocas de verdade, sem você no pacote
Q.reforco=pos=>{if(!Q.podeReforco())return{erro:"Agora não dá."};const t=eu().t;voz().n++;const r=CR().busca(t,"pos",pos,["EU"]);e_().refo=r.l;return r.l.length?r:{erro:"O gerente rodou a liga e não achou nada que coubesse na folha."}};
Q.fecha=i=>{const g=G(),e=g.eu,p=eu(),o=e.refo?.[i];if(!o)return{ok:0,t:""};e.refo=null;const n=P(o.r[0]).n,ch=.38+Q.peso()*.005;if(J.R()>ch){e.tecn=cl(e.tecn-3,0,100);return{ok:0,t:`O gerente ouviu, anotou e não ligou de volta. ${n} fica onde está.`}}
 const r=CR().troca(p.t,o);if(r)return{ok:0,t:r};e.vest=cl(e.vest+3,0,100);J.noticia(`Foi ${p.n} quem pediu: ${n} chega ao ${nome(p.t)}.`,"bom","EU");return{ok:1,t:`Fechado. ${n} é do ${nome(p.t)}, e todo mundo sabe quem pediu.`}};
Q.podeTec=()=>{const g=G(),p=eu();return p&&p.t!="FA"&&Q.nivel().i>=2&&Q.resta()>0&&["livre","temp"].includes(g.fase)&&e_().tecT!=g.temp};
Q.trocaTec=()=>{if(!Q.podeTec())return{ok:0,t:"Agora não dá."};const g=G(),e=g.eu,p=eu(),x=T(p.t);voz().n++;e.tecT=g.temp;const ch=.18+(Q.peso()-55)*.012+(x.v<x.d?.22:-.05);if(J.R()<ch){const v=g.tec[x.tec],n=J.tecLivres().filter(c=>c.id!="EU")[0];x.tec=n.id;e.tecn=64;e.vest=cl(e.vest-6,0,100);J.suja();J.noticia(`${v.n} foi demitido do ${x.nome}. ${n.n} assume, e o vestiário diz que a ideia foi de ${p.n}.`,"","EU");return{ok:1,t:`${v.n} caiu. ${n.n} é o novo técnico. Metade do vestiário não gostou do jeito.`}}e.tecn=cl(e.tecn-18,0,100);return{ok:0,t:"O dono disse não. E alguém contou pro técnico."}};
// Draft: na vez do seu time, o gerente te mostra quatro nomes
Q.draft=()=>{const g=G(),p=eu(),e=g.eu;if(g.fase!="draft"||!g.draft||!p||p.t=="FA"||Q.nivel().i<1||e.draT==g.temp)return null;return J.como(p.t,()=>{if(J.draftAvanca(false)=="fim")return null;return{n:g.draft.i+1,l:g.classe.slice().sort((a,b)=>(b.pt*.62+b.o*.45-b.rank*.1)-(a.pt*.62+a.o*.45-a.rank*.1)).slice(0,4).map(c=>c.id)}})};
Q.opina=id=>{const g=G(),e=g.eu,p=eu(),d=Q.draft();if(!d||!d.l.includes(id))return null;e.draT=g.temp;const foi=J.R()<.42+Q.peso()*.0055,esc=foi?id:d.l.filter(i=>i!=id)[0],a=g.classe.find(c=>c.id==id).n,b=g.classe.find(c=>c.id==esc).n;J.como(p.t,()=>J.draftEscolhe(esc));g.conv=[];if(foi){J.noticia(`${p.n} pediu, e o ${nome(p.t)} escolheu ${a} no Draft.`,"bom","EU");e.draftou=[...(e.draftou||[]),{id,n:a,ano:g.ano+1}].slice(-6)}return{foi,t:foi?`${a} é do ${nome(p.t)}. Ele citou você na entrevista.`:`O gerente ouviu e foi de ${b}. “Da próxima vez, quem sabe.”`}};
// ---------- depois da última bola
Q.legado=()=>E().legado();
Q.minimo=()=>{const s=Q.legado().s;return s>=80?.02:s>=48?.025:s>=24?.03:.035};
Q.clube=()=>{const n={};e_().hist.forEach(h=>n[h.t]=(n[h.t]||0)+1);return Object.entries(n).sort((a,b)=>b[1]-a[1])[0]?.[0]||e_().dr?.t};
Q.desc=()=>{const e=e_(),d={},c=Q.clube();if(c&&Q.legado().s>=48)d[c]=.06;if(e.part)d[e.part.t]=(d[e.part.t]||0)+.12;return d};
Q.bolso=()=>e_().din+Q.valor();Q.pede=t=>J.precoPedido(t)*(1-(Q.desc()[t]||0));
Q.times=()=>{const b=Q.bolso(),m=Q.minimo(),d=Q.desc();return Object.keys(G().ts).map(t=>({t,v:Q.pede(t),d:d[t]||0,ok:Q.pede(t)*m<=b})).sort((a,b)=>a.v-b.v)};
// a liga segue sem você. Leva uma cópia da carreira até as férias; a original fica como está
const ferias=c=>{J.carregar(JSON.parse(JSON.stringify(c)));const g=G(),e=g.eu;while(g.fase=="temp")J.jogarRodada();while(g.fase=="playoffs")J.jogarPlayoffs();const vira=g.fase=="draft";if(vira)J.draftAvanca(true);delete g.js.EU;J.suja();if(vira)J.virarAno();
 for(const k in g.prem||{})if(g.prem[k]=="EU")g.prem[k]=null;g.festas=[];g.news=g.news.filter(n=>n.pid!="EU");g.feed=(g.feed||[]).filter(f=>!JSON.stringify(f).includes('"EU"'));g.conv=[];g.prom=[];g.vivo=null;g.ult=null;g.tat={};g.rot={};g.entr={};g.hum={};for(const k in g.js){delete g.js[k].mem;delete g.js[k].lv}for(const k of["eu","enr","olho","dl","neg","exj"])delete g[k];g.neg=null;g.v=1;g.nid=Date.now()+"-"+e.nome;return{g,e}};
const fora=(c,f)=>{const v=G();try{return f()}finally{if(v)J.carregar(v)}};
Q.viraTec=(c,aux)=>fora(c,()=>{J.carregar(c);const s=Q.legado().s,casa=c.eu.part?.t||Q.clube(),{g,e}=ferias(c);while(g.dia<6)J.avancarDia(true);let ax=null;
 if(aux){J.iniciarTemporada();while(g.fase=="temp")J.jogarRodada();while(g.fase=="playoffs")J.jogarPlayoffs();ax={t:casa,v:T(casa).v,d:T(casa).d,f:CR().fez(casa),ano:g.ano};J.virarAno();while(g.dia<6)J.avancarDia(true)}
 g.conv=[];g.prom=[];CR().tec.perfil(g,e.nome,"vestiário");Object.assign(g.tc,{cara:e.cara,o:Math.round(cl(73+s*.05+(aux?4:0),73,84)),rep:Math.round(cl(34+s*.3+(aux?12:0),34,74)),casa,aux:ax,ex:{n:e.nome,l:e.hist.length,s}});g.tec.EU.o=g.tc.o;J.noticia(`${e.nome} largou o tênis e pegou a prancheta.`,"bom");return g});
Q.viraDono=c=>fora(c,()=>{J.carregar(c);const f=Q.bolso(),m=Q.minimo(),d=Q.desc(),{g,e}=ferias(c);delete g.modo;g.regra="equil";g.dono={nome:e.nome,nivel:"ex",fortuna:+f.toFixed(1),nota:60,hist:[],cara:e.cara||null,grupo:m,desc:d,ex:e.nome};g.meu=null;g.us=[];J.noticia(`${e.nome} juntou investidores e quer comprar uma franquia.`,"bom");return g});
})();
