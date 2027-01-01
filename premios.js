// Premiações da liga, no voto: cada jornalista tem a própria cabeça e distribui os pontos como na liga (MVP 10, 7, 5, 3 e 1; os outros 5, 3 e 1).
// MVP, defensor, quem mais evoluiu e os quintetos exigem 65 jogos. O motor chama calcula() quando a temporada regular acaba. Sem este arquivo, o motor escolhe sozinho.
(function(){const J=globalThis.J,PR=globalThis.PREMIOS={},G=()=>J.G(),T=t=>J.T(t),RN=()=>J.RN();
// nome, quem dá, peso, arte
PR.N={mvp:["MVP da temporada","100 jornalistas, 10 pontos pro primeiro",30,"basquete"],dpoy:["Defensor do ano","100 jornalistas",18,"escudo"],cal:["Calouro do ano","100 jornalistas",14,"jovem"],sex:["Sexto homem do ano","melhor jogador que sai do banco",12,"basquete"],mip:["Jogador que mais evoluiu","100 jornalistas",12,"cresce"],clu:["Jogador mais decisivo","quem resolve nos minutos finais",13,"figura"],cest:["Cestinha da liga","mais pontos por jogo",16,"figura"],reb:["Líder em rebotes","mais rebotes por jogo",7,"figura"],ast:["Líder em assistências","mais assistências por jogo",7,"figura"],tec:["Técnico do ano","100 jornalistas",17,"prancheta"],
 q1:["Primeiro time da temporada","os cinco melhores do ano",15,"time"],q2:["Segundo time da temporada","do sexto ao décimo",10,"time"],q3:["Terceiro time da temporada","do décimo primeiro ao décimo quinto",8,"time"],d1:["Time de defesa","os cinco melhores marcadores",9,"escudo"],r1:["Time de calouros","os cinco melhores novatos",7,"jovem"],fm:["MVP das Finais","11 votos, no último jogo",26,"basquete"]};
// nome do troféu de verdade (fica fora do site)
PR.TRO={};
PR.info=x=>{const n=PR.N[x.k]||["Prêmio",""];return[n[0],[PR.TRO[x.k],n[1]].filter(Boolean).join(", ")]};PR.nome=x=>PR.info(x)[0];PR.peso=x=>PR.N[x.k]?.[2]||5;PR.art=x=>PR.N[x.k]?.[3]||"figura";PR.PRINC="mvp";PR.FIM="fm";
const vota=PR.vota=(l,pts,n,ruido)=>{const s=new Map(l.map(x=>[x[0],0]));for(let i=0;i<n;i++){const c=l.map(([p,f])=>[p,f+RN()*ruido]).sort((a,b)=>b[1]-a[1]);pts.forEach((v,j)=>c[j]&&s.set(c[j][0],s.get(c[j][0])+v))}return[...s].filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])};
const v1=v=>v.toFixed(1).replace(".",","),num=p=>{const m=J.media(p);return`${v1(m[0])} pontos, ${v1(m[1])} rebotes e ${v1(m[2])} assistências`},df=p=>{const d=J.medDef(p)||[0,0];return`${v1(d[0])} tocos e ${v1(d[1])} roubos por jogo`};
const tecs=PR.tecs=()=>Object.values(G().ts).map(x=>{const g=G(),c=g.tc?.t==x.id?{n:g.tc.nome,eu:1}:g.tec?.[x.tec]||{n:"?"};return{t:x.id,n:c.n,eu:c.eu||0,id:"tec:"+x.id}});
const poe=PR.poe=(k,l,un,txt)=>{if(!l.length)return;const top=l.slice(0,5).map(([p,v])=>({id:p.id,n:p.n,t:p.t,...(p.eu&&p.id!="EU"?{eu:1}:{}),p:v,v:txt(p)})),w=top[0];G().prem.l.push({k,id:w.id,n:w.n,t:w.t,top,un});return w.id};
const time=PR.time=(k,l)=>{if(l.length>=5)G().prem.l.push({k,id:null,xi:l.map(p=>({id:p.id,n:p.n,t:p.t,pos:p.pos}))})};
PR.calcula=sc=>{const g=G();g.prem={l:[],ano:g.ano};const js=Object.values(g.js).filter(p=>g.ts[p.t]&&p.tot?.[0]>=20),l=js.filter(p=>p.tot[0]>=65),ord=(a,f,n=10)=>a.map(p=>[p,f(p)]).sort((x,y)=>y[1]-x[1]).slice(0,n),tit=new Set(Object.keys(g.ts).flatMap(t=>[...J.escala(t).tit.map(x=>x[0]),...J.elenco(t).slice().sort((a,b)=>b.o-a.o).slice(0,5).map(p=>p.id)]));if(!l.length)return null;
 const o={},elei=(k,c,ru,txt,pts=[5,3,1])=>o[k]=poe(k,vota(c,pts,100,ru),"pts",txt);
 elei("mvp",ord(l,sc),2.2,num,[10,7,5,3,1]);
 const def=p=>{const d=J.medDef(p)||[0,0];return d[0]*4.2+d[1]*4+(J.media(p)[1]||0)*.45+(p.o-75)*.12+T(p.t).v*.06};elei("dpoy",ord(l,def),1.1,df);
 const cal=js.filter(p=>p.dr?.[0]==g.ano);elei("cal",ord(cal,sc),2,num);
 elei("sex",ord(js.filter(p=>!tit.has(p.id)&&p.tot[0]>=50),p=>J.media(p)[0]+J.media(p)[2]*.8+J.media(p)[1]*.4+T(p.t).v*.05),1.6,num);
 elei("mip",ord(l.filter(p=>p.st&&p.exp>1&&p.st[0]>4),p=>(J.media(p)[0]-p.st[0])*1.1+(J.media(p)[2]-p.st[2])*.9+(J.media(p)[1]-p.st[1])*.6+(p.o-(p.o0??p.o))*1.2+J.media(p)[0]*.12),1.5,p=>`de ${v1(p.st[0])} pra ${v1(J.media(p)[0])} pontos`);
 elei("clu",ord(l,p=>J.media(p)[0]*.9+p.o*.3+T(p.t).v*.16+RN()*1.4),2,num);
 for(const[k,i,u]of[["cest",0,"por jogo"],["reb",1,"por jogo"],["ast",2,"por jogo"]])o[k]=poe(k,ord(js.filter(p=>p.tot[0]>=58),p=>+J.media(p)[i].toFixed(1),5),u,num);
 {const r=Object.keys(g.ts).sort((a,b)=>J.forca(b)-J.forca(a)),c=tecs().map(x=>[x,T(x.t).v*.62+(r.indexOf(x.t)+1)*.42]).sort((a,b)=>b[1]-a[1]).slice(0,10);elei("tec",c,2.4,x=>`${T(x.t).v} vitórias e ${T(x.t).d} derrotas`)}
 const q=vota(ord(l,sc,26),Array.from({length:15},(_,i)=>5-Math.floor(i/5)*2),60,2.2).map(x=>x[0]);time("q1",q.slice(0,5));time("q2",q.slice(5,10));time("q3",q.slice(10,15));time("d1",ord(l,def,5).map(x=>x[0]));time("r1",ord(cal,sc,5).map(x=>x[0]));
 return{...o,alln:q.slice(0,15)}};
// o MVP das Finais só sai depois do último jogo
PR.finais=()=>{const pr=G().prem,p=pr?.fm!=null&&J.P(pr.fm);if(!pr?.l||!p||pr.l.some(x=>x.k=="fm"))return;const m=p.tpo?.[0]?`${v1(p.tpo[1]/p.tpo[0])} pontos por jogo nos playoffs`:"";pr.l.push({k:"fm",id:p.id,n:p.n,t:p.t,top:[{id:p.id,n:p.n,t:p.t,v:m}]})};
PR.ganhou=(x,id)=>x.xi?x.xi.some(y=>y.id==id):x.id==id;
PR.de=id=>(G().prem?.l||[]).filter(x=>PR.ganhou(x,id)).sort((a,b)=>PR.peso(b)-PR.peso(a));
})();
