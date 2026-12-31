// Quadra e campo de botão: a partida vista de cima, com as peças numeradas e a jogada até o ponto.
// Quem decide o jogo é o motor. Aqui só se desenha: MV.monta(...) devolve a mesa e joga(...) é uma promessa que termina quando a jogada acaba.
// O futebol americano usa uma cópia deste arquivo, feita pelo montar-telas.mjs dele: edite só o original, na pasta da quadra.
(function(){const V=globalThis.V,MV=globalThis.MV={};
const R=Math.random,um=l=>l[Math.floor(R()*l.length)],cl=(x,a,b)=>Math.max(a,Math.min(b,x));
// ---------- velocidade, guardada no aparelho e a mesma da mesa do futebol
const VEL=[1,2,4,8];MV.vel=+localStorage.getItem("ddb-vel")||1;if(!VEL.includes(MV.vel))MV.vel=1;MV.rotulo=()=>`Velocidade ${MV.vel}x`;MV.botao=()=>`<button type="button" data-mv="vel">${MV.rotulo()}</button>`;
document.addEventListener("click",e=>{const b=e.target.closest?.("[data-mv=vel]");if(!b)return;MV.vel=VEL[(VEL.indexOf(MV.vel)+1)%4];localStorage.setItem("ddb-vel",MV.vel);b.textContent=MV.rotulo()});
// ---------- cores
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lum=h=>{const[a,b,c]=rgb(h);return a*.3+b*.59+c*.11},dist=(a,b)=>{const x=rgb(a),y=rgb(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])},hex=(c,p)=>/^#[0-9a-f]{6}$/i.test(c||"")?c:p;
// o visitante troca pro branco (ou pro preto) quando as cores se confundem
const cores=(a,b)=>{const A=[hex(a.cor,"#46536b"),hex(a.cor2,"#ffffff")],B=[hex(b.cor,"#8a3040"),hex(b.cor2,"#ffffff")];if(dist(A[0],B[0])<110){const c=lum(A[0])>170?"#15181f":"#f6f4ee";B[1]=lum(c)>128&&lum(B[0])>200?"#15181f":B[0];B[0]=c}return[A,B]};
// ---------- quem começa jogando. Devolve [{id,num,nome,pos}]
const ficha=(J,i)=>{const p=J.P(i);return p?{id:p.id,num:p.num,nome:J.sobre(p.n),pos:p.pos}:null};
MV.cor2=t=>globalThis.DADOS.times.find(x=>x.id==t)?.cor2;
MV.cinco=t=>{const J=globalThis.J;try{const o=["PG","SG","SF","PF","C"],l=J.escala(t).tit.map(x=>ficha(J,x[0])).filter(Boolean);return l.sort((a,b)=>o.indexOf(a.pos)-o.indexOf(b.pos)).slice(0,5)}catch{return[]}};
MV.elenco=t=>{const J=globalThis.J;try{return J.escala(t).tit.map(x=>ficha(J,x[0])).filter(Boolean)}catch{return[]}};
// ---------- posições: u = distância pro ataque, v = largura
const BQ=[["PG",17.5,7.5],["SG",20.5,1.8],["SF",20.5,13.2],["PF",24.8,3.6],["C",23.6,10.2]];
const ATQ=[["OT",-1.4,15.6],["IOL",-1.4,18.8],["IOL",-1.4,22],["IOL",-1.4,25.2],["OT",-1.4,28.4],["QB",-7.5,22],["RB",-9.5,26.500],["TE",-1.6,32],["WR",-1.4,4],["WR",-1.4,40.500],["WR",-3,9.500]];
const DFS=[["DT",1.9,20.200],["DT",1.9,24],["EDGE",1.9,14.6],["EDGE",1.9,29.6],["LB",7,17.500],["LB",7,27],["CB",5.500,4],["CB",5.500,40.500],["CB",6,10],["S",14,14],["S",14,31]];
const NUMP={OT:70,IOL:62,QB:10,RB:28,TE:85,WR:13,DT:94,EDGE:91,LB:52,CB:23,S:31};
MV.monta=(el,o)=>{const bq=o.sp=="bq",cv=document.createElement("canvas"),w=document.createElement("div");w.className="mv-cx"+(bq?" mv-bq":" mv-fa")+(o.fin?" fin":"");cv.setAttribute("aria-hidden","true");w.append(cv);el.replaceChildren(w);
 const x=cv.getContext("2d"),par=V.parado(),CW=bq?30.4:64,CH=bq?17:45.6,rm=bq?.78:1.55;let W=0,E=1,dpr=1,rr=8,agora=0,ult=0,vivo=true,cam=bq?14:50,treme=0,luz=0,txt=null,spr=new Map,fundo=null,rede=[0,0],conf=[],foco=null,rolo=0;
 const KC=cores(o.t[0],o.t[1]),dir=s=>s?-1:1,L=bq?28:100,LV=bq?15:44,X=(s,u)=>s?L-u:u,ps=[],b={x:L/2,y:LV/2,z:0,d:null,v:null};let posse=bq?(R()<.5?0:1):0,bx=30,solta=false,nada=true;
 const nome=p=>p.nome||"";
 for(const s of[0,1]){const l=(o.t[s].l||[]).slice();if(bq)BQ.forEach(([q,u,v],i)=>{const f=l[i]||{num:[1,3,7,21,32][i]};ps.push({s,i,q,...f,num:f.num||[1,3,7,21,32][i],x:X(s,8+i*1.2),y:2+i*2.7})});else for(const[lado,F]of[["A",ATQ],["D",DFS]])F.forEach(([q,u,v],i)=>{const k=l.findIndex(p=>p.pos==q),f=k>=0?l.splice(k,1)[0]:{};ps.push({s,i,q,lado,...f,num:f.num||NUMP[q]+i%5,x:50+dir(s)*u,y:v})})}
 for(const p of ps){p.tx=p.x;p.ty=p.y;p.f=R()*7;p.pr=1}
 const T=(s,l)=>ps.filter(p=>p.s==s&&(!l||p.lado==l)),acha=(s,q,l)=>T(s,l).find(p=>p.q==q),perto=(l,a,c)=>l.slice().sort((p,q)=>Math.hypot(p.x-a,p.y-c)-Math.hypot(q.x-a,q.y-c))[0];
 // ---- relógio próprio: respeita a velocidade e para se a tela fechar
 let tim=[];const espera=ms=>par?Promise.resolve():new Promise(r=>tim.push([agora+ms,r]));
 const vai=(p,a,c,pr=1)=>{p.tx=a;p.ty=cl(c,.4,LV-.4);p.pr=pr;if(par){p.x=p.tx;p.y=p.ty}};
 const voa=(a,c,d,z=0,q=null)=>new Promise(r=>{b.d=null;if(par){b.x=a;b.y=c;b.d=q;return r()}b.v={x0:b.x,y0:b.y,z0:b.z,a,c,d,z,q,t:0,r}});
 const passa=(q,d)=>voa(q.x,q.y,d||150+Math.hypot(q.x-b.x,q.y-b.y)*(bq?11:7),bq?.8:2.5,q);
 // quem o motor citou e não está em cena entra no lugar de alguém da mesma posição
 const entra=(s,id,q,l)=>{if(id==null)return null;let p=ps.find(p=>p.s==s&&p.id===id);if(p)return p;const f=ficha(globalThis.J,id);if(!f)return null;const op=T(s,l),pe=bq?["PG","SG","SF","PF","C"]:null;p=op.slice().sort((a,z)=>bq?Math.abs(pe.indexOf(a.q)-pe.indexOf(f.pos))-Math.abs(pe.indexOf(z.q)-pe.indexOf(f.pos)):(a.q==f.pos?0:1)-(z.q==f.pos?0:1))[0];Object.assign(p,f,{num:f.num||p.num});return p};
 const grita=(t,s,g=1)=>{txt={t,s,g,t0:agora}},festa=(s,n)=>{if(!par)for(let i=0;i<n;i++)conf.push({x:R()*W,y:-R()*W*.2,v:.06+R()*.1,g:R()*6,c:um([...KC[s],"#ffd566"])})};
 const M={get vivo(){return vivo}};
 // ==================== QUADRA
 const ARO=s=>[X(s,26.4),7.5],ataca=s=>{posse=s;const f=R()<.5;for(const p of T(s)){const[,u,v]=BQ[p.i];vai(p,X(s,u+R()*1.4-.7),f?v:15-v,3.2)}};
 const cesta=async(s,p,n,cai)=>{const[ax,ay]=ARO(s);foco=p;let q=T(s).find(z=>b.d==z)||null;
  if(!q){q=acha(s,"PG");await passa(q,170)}ataca(s);await espera(480);
  if(R()<.45){const m=um(T(s).filter(z=>z!=p&&z!=q));if(m){await passa(m);await espera(120);q=m}}
  const a=(R()*2-1)*1.15,pos=n==3?[7.7,Math.abs(a)>1.05?1.35*Math.sign(a):a]:n==1?[4.4,0]:R()<.62?[1.1,a*.6]:[4.4,a],px=X(s,cl(26.4-Math.cos(pos[1])*pos[0],0,27.2)),py=cl(7.5+Math.sin(pos[1])*pos[0],.9,14.1);
  if(q!=p){vai(p,px,py,2);await espera(280);await passa(p)}else vai(p,px,py,2);
  for(let k=0;k<9&&Math.hypot(p.x-px,p.y-py)>.7;k++)await espera(60);await espera(90);
  const enterra=n==2&&pos[0]<2;await voa(ax,ay,n==3?520:enterra?150:n==1?430:400,enterra?1.5:n==3?5:3.6);
  if(!cai){const d=um(T(1-s)),r=perto(T(1-s),ax,ay)||d;treme=.35;await voa(ax-dir(s)*(1.5+R()*2),ay+(R()*4-2),190,2);await passa(r,150);posse=1-s;return}
  rede[s]=agora||1;if(enterra)treme=.6;grita(`+${n}`,s,n==3?1.25:.95);solta=true;posse=1-s;await espera(n==1?170:270);b.x=X(s,27.3);b.d=null};
 M.cesta=async(s,id,n)=>{const p=entra(s,id)||um(T(s));if(!nada&&posse!=s){// a outra equipe perde a posse: erro de arremesso ou roubo
   const c=1-s;if(R()<.5)await cesta(c,um(T(c)),R()<.5?3:2,false);else{const g=acha(c,"PG");if(b.d?.s!=c)await passa(g,150);ataca(c);await espera(330);const l=perto(T(s),b.x,b.y);foco=l;vai(l,b.x,b.y,2.6);await espera(130);await passa(l,130);treme=.25}}
  nada=false;await cesta(s,p,n,true)};
 // ==================== FUTEBOL AMERICANO. bx = linha da bola, de 0 a 100 da esquerda pra direita
 const prog=s=>s?100-bx:bx,poe=(s,v)=>{bx=s?100-v:v};
 const forma=(s,chute)=>{const f=um([0,1]);for(const p of ps){p.fora=(p.lado=="A")!=(p.s==s);if(p.fora)continue;const F=(p.lado=="A"?ATQ:DFS)[p.i];let u=F[1],v=f?F[2]:44-F[2];if(chute&&p.lado=="A"){if(p.i>4){u=-2.6;v=p.i==5?22:p.i==6?12:p.i==7?32:p.i==8?9:p.i==9?35:22}if(p.q=="QB")u=-7}vai(p,bx+dir(s)*u,v,2.4);if(Math.abs(p.x-p.tx)>45){p.x=p.tx-dir(s)*14}}b.d=null;b.v=null;b.x=bx;b.y=22;b.z=0};
 const toma=async s=>{// troca de posse: chute de saída depois de ponto, punt no resto
  if(nada){nada=false;posse=s;poe(s,24+R()*12);forma(s);return}
  if(solta){solta=false;const c=posse;if(c==s){posse=1-s;poe(1-s,22+R()*10);forma(1-s);await espera(260);const g=prog(1-s);b.y=22;await voa(X(1-s,cl(g+40,0,88)),14+R()*16,520,9);posse=s;poe(s,cl(100-(g+40),12,60))}
   else{b.x=X(c,35);b.y=22;await voa(X(c,92),12+R()*20,520,10);posse=s;poe(s,20+R()*16)}return}
  if(posse!=s){const g=prog(posse),q=acha(posse,"QB","A");if(q)b.x=q.x;b.y=22;const at=cl(g+36+R()*8,0,92);await voa(X(posse,at),12+R()*20,560,9);posse=s;poe(s,cl(100-at,10,70))}};
 const cai=p=>{p.tomba=agora||1},corre=async(p,u,v,ms)=>{vai(p,u,v,1.5);if(b.d!=p)b.d=p;await espera(ms)};
 const fecha=(s,p,n=3)=>T(1-s,"D").sort((a,z)=>Math.hypot(a.x-p.tx,a.y-p.ty)-Math.hypot(z.x-p.tx,z.y-p.ty)).slice(0,n).forEach((d,i)=>vai(d,p.tx+[dir(s)*1.8,-dir(s)*.4,dir(s)*.6][i],p.ty+[0,2,-2][i],1.7));
 // e = {s, tp: passe|corre|erra|para|td|fg|def, de, pa, tipo do touchdown em "por"}
 M.lance=async e=>{const s=e.s,D=dir(s);if(e.tp=="def"){// a defesa pega o passe e devolve até a end zone
    const c=1-s;if(posse!=c||solta||nada)await toma(c);if(prog(c)<35)poe(c,42+R()*20);posse=c;forma(c);await espera(430);const q=acha(c,"QB","A"),l=acha(s,"CB","D");foco=l;await passa(q,130);await espera(260);vai(l,bx+dir(c)*7,30,2);await espera(160);await passa(l,300);fecha(s,q,0);await corre(l,X(s,105),26,Math.max(420,Math.abs(l.x-X(s,105))*13));return ponto(s,l)}
  if(posse!=s||solta||nada)await toma(s);const alvo=e.tp=="td"?58+R()*35:e.tp=="fg"?66+R()*24:0;if(alvo&&prog(s)<alvo-14)poe(s,alvo);if(!alvo&&prog(s)>90)poe(s,88);
  forma(s,e.tp=="fg");const qb=acha(s,"QB","A");await espera(430);
  if(e.tp=="fg"){const k=entra(s,e.de,"K","A")||qb;foco=k;vai(k,bx-D*9.500,20,3);await espera(200);b.v=null;await voa(bx-D*7.500,22,150,.6);vai(k,bx-D*7.800,22,1.4);await espera(210);await voa(X(s,111),22+R()*3-1.5,560,10);grita("É bom!",s);festa(s,26);solta=true;await espera(700);return}
  for(const d of T(1-s,"D"))if(["DT","EDGE"].includes(d.q))vai(d,d.x-D*(1.2+R()*1.6),d.y+(22-d.y)*.12,.35);
  const pega=e.pa!=null?entra(s,e.pa,"WR","A"):null,passe=()=>{const r=pega&&pega!=qb?pega:um(T(s,"A").filter(p=>p.q=="WR"));foco=r;for(const p of T(s,"A"))if((p.q=="WR"||p.q=="TE")&&p!=r)vai(p,bx+D*(6+R()*12),p.y+R()*6-3,1.2);return r};
  if(e.de!=null&&["passe","erra"].includes(e.tp)||e.por=="passe")entra(s,e.de,"QB","A");const q2=acha(s,"QB","A")||qb;
  if(e.tp=="passe"||e.tp=="erra"||e.tp=="td"&&e.por=="passe"){await passa(q2,130);const r=passe(),td=e.tp=="td",g=td?cl(100-prog(s)-(R()<.5?-4:12+R()*10),6,42):6+R()*15,tx=bx+D*Math.min(g,td?106-prog(s):97-prog(s)),ty=cl(r.y+(22-r.y)*(.2+R()*.5),3,41);vai(r,tx,ty,1.6);vai(q2,q2.x-D*2.4,22+R()*4-2,.8);await espera(330+Math.abs(g)*9);
   if(e.tp=="erra"){await voa(tx+D*(2.600+R()*2),ty+(R()<.5?3:-3),330,3.4);await espera(240);return}
   await passa(r,240+Math.abs(g)*7);if(td){if(prog(s)+g<100){fecha(s,r,2);await corre(r,X(s,105),ty+(R()*8-4),Math.abs(X(s,105)-r.x)*18+120)}return ponto(s,r)}
   vai(r,r.x+D*(1+R()*3),ty,1);b.d=r;fecha(s,r);await espera(330);cai(r);bx=cl(r.x,2,98);await espera(170);return}
  const rb=e.pa!=null&&e.tp!="para"?entra(s,e.pa,"RB","A"):acha(s,"RB","A");foco=rb;await passa(q2,110);await espera(60);await passa(rb,120);
  if(e.tp=="td"){const y=um([12,22,33]);vai(rb,bx+D*2,y,1.6);await espera(280);fecha(s,rb,2);await corre(rb,X(s,105),cl(y+R()*8-4,4,40),Math.abs(X(s,105)-rb.x)*17+100);return ponto(s,rb)}
  const g=e.tp=="para"?R()*2.4-1.2:3+R()*8,y=22+R()*18-9,df=e.tp=="para"?entra(1-s,e.de,"LB","D"):null;vai(rb,cl(bx+D*g,3,97),y,1.4);fecha(s,rb);if(df){foco=df;vai(df,rb.tx+D*1.6,y,2.2)}await espera(430);cai(rb);treme=df?.5:.2;bx=cl(rb.tx,3,97);await espera(220)};
 const ponto=async(s,p)=>{b.d=p;foco=p;solta=true;treme=.8;luz=1;grita("Touchdown!",s,1);festa(s,60);let i=0;for(const z of T(p.s,p.lado))if(z!=p&&i<5){const a=i++*1.25;vai(z,p.x+Math.cos(a)*4,p.y+Math.sin(a)*4,2)}await espera(1150);posse=s};
 M.pula=()=>{const l=tim;tim=[];for(const[,r]of l)r()};M.para=()=>{vivo=false};
 // ==================== desenho
 const mede=()=>{const r=w.getBoundingClientRect();if(!r.width)return;dpr=Math.min(2,devicePixelRatio||1);W=r.width;E=W/CW;const H=CH*E;if(cv.width!=Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+"px";spr.clear();fundo=null}rr=Math.max(rm*E,bq?9.5:7.6)};
 const px=(a,c)=>bq?[(a+1.2)*E,(c+1)*E]:[(a-cam+CW/2)*E,(c+.8)*E];
 const quadra=()=>{const f=document.createElement("canvas");f.width=cv.width;f.height=cv.height;const k=f.getContext("2d");k.scale(dpr*E,dpr*E);k.fillStyle=o.fin?"#1b1505":"#20150c";k.fillRect(0,0,CW,CH);k.translate(1.2,1);for(let i=0;i<20;i++){k.fillStyle=["#c98d4f","#c28547","#cf9558"][i*7%3];k.fillRect(-.6,-.5+i*.8,29.2,.82)}k.strokeStyle="#0000001c";k.lineWidth=.03;for(let i=0;i<20;i++)for(let j=0;j<8;j++){k.beginPath();const a=(j*3.9+i*1.7)%29-.5;k.moveTo(a,-.5+i*.8);k.lineTo(a,.3+i*.8);k.stroke()}
  for(const s of[0,1]){k.save();if(!s){k.translate(28,0);k.scale(-1,1)}const c=KC[s][0];k.fillStyle=c+"d8";k.fillRect(0,5.05,5.8,4.9);k.strokeStyle="#fff";k.lineWidth=.1;k.strokeRect(0,5.05,5.8,4.9);k.beginPath();k.arc(5.8,7.5,1.8,-1.571,1.571);k.stroke();k.beginPath();k.moveTo(0,.9);k.lineTo(3,.9);k.arc(1.6,7.5,6.75,-1.36,1.36);k.lineTo(0,14.1);k.stroke();k.beginPath();k.arc(1.6,7.5,1.25,-1.571,1.571);k.stroke();k.restore()}
  k.strokeStyle="#fff";k.lineWidth=.1;k.strokeRect(0,0,28,15);k.beginPath();k.moveTo(14,0);k.lineTo(14,15);k.stroke();k.fillStyle=o.fin?"#e0a63a":KC[1][0]+"c0";k.beginPath();k.arc(14,7.5,1.8,0,7);k.fill();k.stroke();return f};
 const campo=()=>{const H=CH*E,x0=cam-CW/2;x.fillStyle="#1c5a30";x.fillRect(0,0,W,H);for(let i=Math.floor(x0/5)*5;i<x0+CW+5;i+=5){const[a]=px(i,0);x.fillStyle=(i/5)%2?"#2a7a42":"#267340";x.fillRect(a,0,5*E+.6,H)}
  for(const s of[0,1]){const[a]=px(s?100:-10,0);x.fillStyle=KC[s][0];x.globalAlpha=.85;x.fillRect(a,.8*E,10*E,44*E);x.globalAlpha=1;x.save();x.translate(a+5*E,22.8*E);x.rotate(s?1.571:-1.571);x.fillStyle="#ffffffd0";x.font=`700 ${5.200*E}px Bahnschrift,"Arial Narrow",Arial,sans-serif`;x.textAlign="center";x.textBaseline="middle";x.fillText(String(o.t[s].nome||"").toUpperCase(),0,0,40*E);x.restore();x.textBaseline="alphabetic"}
  x.strokeStyle="#ffffffb8";x.lineWidth=Math.max(1,.22*E);x.fillStyle="#ffffffb0";x.font=`700 ${3.200*E}px Bahnschrift,Arial,sans-serif`;x.textAlign="center";for(let i=0;i<=100;i+=5){const[a,c]=px(i,0);if(a<-20||a>W+20)continue;x.beginPath();x.moveTo(a,c);x.lineTo(a,c+44*E);x.stroke();if(i%10==0&&i&&i<100){const n=i>50?100-i:i;x.fillText(n,a,c+7.500*E);x.fillText(n,a,c+39*E)}}
  for(let i=1;i<100;i++){const[a,c]=px(i,0);if(a<0||a>W)continue;for(const v of[.2,16,27,43]){x.beginPath();x.moveTo(a,c+v*E);x.lineTo(a,c+(v+.8)*E);x.stroke()}}
  x.strokeStyle="#fff";x.lineWidth=Math.max(2,.5*E);{const[a,c]=px(-10,0);x.strokeRect(a,c,120*E,44*E)}
  {const[a,c]=px(bx,0);x.strokeStyle="#5fb4ff";x.lineWidth=2;x.beginPath();x.moveTo(a,c);x.lineTo(a,c+44*E);x.stroke()}
  for(const i of[-10,110]){const[a,c]=px(i,18.500);x.strokeStyle="#ffd23d";x.lineWidth=Math.max(2.500,.5*E);x.beginPath();x.moveTo(a,c);x.lineTo(a,c+7*E);x.stroke();for(const v of[0,7]){x.fillStyle="#ffd23d";x.beginPath();x.arc(a,c+v*E,Math.max(2.500,.55*E),0,7);x.fill()}}};
 const peca=p=>{const ch=p.s+"|"+p.num+"|"+(p.id=="EU");let s=spr.get(ch);if(s)return s;const r=rr*dpr,[c,c2]=KC[p.s],k0=lum(c)>150;s=document.createElement("canvas");s.width=s.height=Math.ceil(r*2+4);const k=s.getContext("2d");k.translate(s.width/2,s.height/2);const g=k.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r);g.addColorStop(0,"#ffffff59");g.addColorStop(.6,"#ffffff00");g.addColorStop(1,"#00000040");const C=(R,f)=>{k.fillStyle=f;k.beginPath();k.arc(0,0,R,0,7);k.fill()};C(r,p.id=="EU"?"#ffc83d":"#f4f1e6");C(r*.88,dist(c,c2)<60?k0?"#15181f":"#ffffff":c2);C(r*.76,c);C(r,g);k.font=`700 ${r*(String(p.num).length>1?.95:1.1)}px Bahnschrift,"Arial Narrow",Arial,sans-serif`;k.textAlign="center";k.textBaseline="middle";k.lineWidth=r*.16;k.strokeStyle=k0?"#ffffffb0":"#000000a0";k.lineJoin="round";k.strokeText(p.num,0,r*.06);k.fillStyle=k0?"#10131a":"#fff";k.fillText(p.num,0,r*.06);spr.set(ch,s);return s};
 const rot=(p,f)=>{if(!nome(p))return;const[a,c]=px(p.x,p.y),t=Math.max(11,E*(bq?.95:2)),H=CH*E;x.font=`700 ${t}px Bahnschrift,"Arial Narrow",Arial,sans-serif`;x.textAlign="center";const l=x.measureText(nome(p)).width/2+5,q=cl(a,l+2,W-l-2),y=c+rr+t*1.15>H?c-rr-t*.4:c+rr+t;x.fillStyle=f?"#ffd65aee":"#0b0e14c8";x.beginPath();x.roundRect(q-l,y-t*.86,l*2,t*1.14,3);x.fill();x.fillStyle=f?"#1b1400":"#fff";x.fillText(nome(p),q,y)};
 const pinta=()=>{if(!W)return;const H=CH*E;x.setTransform(dpr,0,0,dpr,0,0);x.save();if(treme>.05&&!par)x.translate((R()-.5)*treme*5,(R()-.5)*treme*5);if(bq){fundo??=quadra();x.drawImage(fundo,0,0,W,H)}else campo();
  if(bq)for(const s of[0,1]){const[a,c]=px(...ARO(s)),f=rede[s]&&agora-rede[s]<420?1-(agora-rede[s])/420:0;x.strokeStyle="#e8ecf4";x.lineWidth=Math.max(2,.16*E);x.beginPath();x.moveTo(a+dir(s)*.5*E,c-.95*E);x.lineTo(a+dir(s)*.5*E,c+.95*E);x.stroke();if(f){x.fillStyle=`rgba(255,220,110,${f*.7})`;x.beginPath();x.arc(a,c,(1+f)*E,0,7);x.fill()}x.fillStyle="#ffffff40";x.strokeStyle="#ff5a1f";x.lineWidth=Math.max(2,.14*E);x.beginPath();x.arc(a,c,.5*E,0,7);x.fill();x.stroke()}
  const l=ps.filter(p=>!p.fora).sort((a,z)=>a.y-z.y);for(const p of l){const[a,c]=px(p.x,p.y);if(a<-rr*2||a>W+rr*2)continue;x.fillStyle="#0005";x.beginPath();x.ellipse(a+rr*.14,c+rr*.26,rr,rr*.94,0,0,7);x.fill()}
  for(const p of l){const[a,c]=px(p.x,p.y);if(a<-rr*2||a>W+rr*2)continue;const s=peca(p),q=p.tomba&&agora-p.tomba<600?Math.sin((agora-p.tomba)/45)*.35:0;if(p==b.d||p==foco){x.strokeStyle=p==foco?"#ffd65a":"#fff";x.lineWidth=2;x.beginPath();x.arc(a,c,rr*1.16,0,7);x.stroke()}x.save();x.translate(a,c);if(q)x.rotate(q);x.drawImage(s,-s.width/2/dpr,-s.height/2/dpr,s.width/dpr,s.height/dpr);x.restore()}
  if(b.d&&b.d!=foco)rot(b.d);if(foco&&!foco.fora)rot(foco,1);
  {const[a,c]=px(b.x,b.y),z=b.z*E*(bq?.45:.9),t=Math.max(bq?4.2:4,E*(bq?.34:.72))*(1+b.z*(bq?.07:.05));x.fillStyle="#0006";x.beginPath();x.ellipse(a+2+z*.15,c+3,t*.9,t*.7,0,0,7);x.fill();x.save();x.translate(a,c-z);x.rotate(rolo);if(bq){x.fillStyle="#f0761e";x.beginPath();x.arc(0,0,t,0,7);x.fill();x.strokeStyle="#3a1705";x.lineWidth=Math.max(.8,t*.14);x.stroke();x.beginPath();x.moveTo(-t,0);x.lineTo(t,0);x.moveTo(0,-t);x.lineTo(0,t);x.stroke()}else{x.fillStyle="#8a4a22";x.strokeStyle="#fff";x.lineWidth=1.200;x.beginPath();x.ellipse(0,0,t*1.45,t*.85,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(-t*.5,0);x.lineTo(t*.5,0);x.stroke()}x.restore()}
  x.restore();for(const c of conf){x.save();x.translate(c.x,c.y);x.rotate(c.g+agora/200);x.fillStyle=c.c;x.fillRect(-3,-1.500,6,3);x.restore()}
  if(txt){const d=agora-txt.t0,vd=txt.t[0]=="+"?620:1250,f=d/vd;if(f>=1)txt=null;else{const g=txt.t[0]=="+",e=Math.min(1,d/130),t=(g?W*.1:W*.13)*txt.g*(1.5-.5*e);x.save();x.globalAlpha=Math.min(1,(1-f)*3)*e;x.font=`700 ${t}px Bahnschrift,"Arial Narrow",Arial,sans-serif`;x.textAlign="center";x.textBaseline="middle";let a=W/2,c=H*.46;if(g){const q=px(...ARO(txt.s));a=cl(q[0]-dir(txt.s)*W*.09,W*.1,W*.9);c=q[1]-H*.16-f*H*.1}else{x.fillStyle="#080b12b8";x.fillRect(0,c-t*.72,W,t*1.4);x.fillStyle=KC[txt.s][0];x.fillRect(0,c-t*.72,W,4);x.fillRect(0,c+t*.68-4,W,4)}x.lineWidth=t*.16;x.lineJoin="round";x.strokeStyle="#0a0c12";x.strokeText(txt.t,a,c);x.fillStyle=g?"#ffd65a":"#fff";x.fillText(txt.t,a,c);x.restore()}}};
 const move=dt=>{const s=dt/1000,sp=bq?9.5:15;for(const p of ps){let a=p.tx,c=p.ty;if(bq&&p.s!=posse){const m=ps.find(q=>q.s!=p.s&&q.i==p.i),h=ARO(m.s),k=foco==m?.2:.28;if(!(p==foco&&p.pr>2.5)){a=m.x+(h[0]-m.x)*k;c=m.y+(h[1]-m.y)*k;p.pr=3}}if(bq){a+=Math.sin(agora/500+p.f)*.35;c+=Math.cos(agora/620+p.f)*.35}const dx=a-p.x,dy=c-p.y,d=Math.hypot(dx,dy);if(d>.02){const v=Math.min(d*9,sp*p.pr)*s,q=Math.min(1,v/d);p.x+=dx*q;p.y+=dy*q}}
  // peças não se sobrepõem
  const mn=rr*2/E*(bq?.94:.86);for(let i=0;i<ps.length;i++){const p=ps[i];if(p.fora)continue;for(let j=i+1;j<ps.length;j++){const q=ps[j];if(q.fora)continue;const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||.01;if(d<mn){const k=(mn-d)/2/d*.5;p.x-=dx*k;p.y-=dy*k;q.x+=dx*k;q.y+=dy*k}}}
  if(b.v){const v=b.v;v.t+=dt;const f=Math.min(1,v.t/v.d),a=v.q?v.q.x:v.a,c=v.q?v.q.y:v.c;b.x=v.x0+(a-v.x0)*f;b.y=v.y0+(c-v.y0)*f;b.z=Math.sin(f*Math.PI)*v.z;rolo+=dt/70;if(f>=1){b.v=null;b.z=0;b.d=v.q;v.r()}}else if(b.d){const p=b.d,k=rr/E*.8;b.x+=(p.x+dir(posse)*k-b.x)*Math.min(1,s*22);b.y+=(p.y+k*.45-b.y)*Math.min(1,s*22);b.z=bq?Math.abs(Math.sin(agora/130))*.5:0}
  if(!bq){const a=cl((b.v||b.d?b.x:bx+dir(posse)*7),-11+CW/2,111-CW/2);cam+=(a-cam)*Math.min(1,s*4.500)}treme*=Math.pow(.02,s);if(conf.length){for(const c of conf)c.y+=c.v*dt*W/390;conf=conf.filter(c=>c.y<CH*E+8)}};
 const anda=t=>{if(!vivo)return;if(!cv.isConnected){vivo=false;return}const q=Math.min(60,ult?t-ult:16);ult=t;let r=q*MV.vel*(bq?1.6:1.15);mede();while(r>0){const d=Math.min(24,r);r-=d;agora+=d;move(d);if(tim.length){const v=tim.filter(z=>z[0]<=agora);if(v.length){tim=tim.filter(z=>z[0]>agora);for(const[,f]of v)f()}}}pinta();requestAnimationFrame(anda)};
 mede();if(!bq){forma(posse);for(const p of ps){p.x=p.tx;p.y=p.ty}}else{b.d=acha(posse,"PG");ataca(posse)}requestAnimationFrame(anda);return M};
// ---------- campo, modos Jogador e Técnico: corre o relógio de um minuto a outro, com as jogadas e os pontos que o motor marcou
// o = {el, t:[esquerda,direita], gs:[[minuto,meu,pontos]], lado: 0 se o meu time está na esquerda, m0, m1, rel(m), ponto(meu,pts) => frase, fala() => frase, fin}
MV.trechoFA=(o,fim)=>{o.el.innerHTML=`<div class="mv-pai"></div><div class="vj" id="vj"></div><div class="bt mv-bt">${MV.botao()}<button type="button" data-mv="fim">Pular</button></div>`;const vj=o.el.querySelector(".vj"),m=MV.monta(o.el.querySelector(".mv-pai"),{sp:"fa",t:o.t,fin:o.fin});let acabou=false;
 const diz=(t,c)=>{const p=document.createElement("p");p.className=c;p.textContent=t;vj.prepend(p);while(vj.children.length>3)vj.lastChild.remove()},ln=[];
 for(const[a,meu,p]of o.gs)ln.push([Math.min(a,o.m1),meu?1:0,p]);const vaos=Math.max(1,Math.round((o.m1-o.m0)/3.5));for(let i=0;i<vaos;i++){const a=o.m0+1+(i+.5)*(o.m1-o.m0-1)/vaos;if(!ln.some(z=>z[2]&&Math.abs(z[0]-a)<1.2))ln.push([Math.floor(a),(i+vaos)%2,0])}ln.sort((a,b)=>a[0]-b[0]);
 const quem=(s,q)=>{const l=(o.t[s].l||[]).filter(p=>p.pos==q);return um(l.length?l:[{}]).id},termina=()=>{if(acabou)return;acabou=true;m.para();o.rel(o.m1);fim()};
 o.el.querySelector("[data-mv=fim]").onclick=()=>{if(acabou)return;for(const z of ln)if(z[2])o.ponto(!!z[1],z[2]);ln.length=0;termina()};
 (async()=>{let falou=0;while(ln.length&&!acabou){const[a,meu,p]=ln[0],s=meu?o.lado:1-o.lado;o.rel(a);const por=R()<.65?"passe":"corre",tp=p==7||p==8||p==6?"td":p?p==3?"fg":"def":um(["passe","corre","passe","erra","para"]);
  await m.lance({s,tp:p&&tp=="def"?"td":tp,por,de:tp=="para"?quem(1-s,"LB"):tp=="fg"?quem(s,"K"):por=="passe"||tp!="td"?quem(s,"QB"):null,pa:tp=="para"||tp=="fg"?null:por=="corre"&&tp=="td"||tp=="corre"?quem(s,"RB"):quem(s,"WR")});if(acabou||!m.vivo)return;ln.shift();
  if(p){diz(o.ponto(!!meu,p),"pt "+(meu?"cs":"fo"));V.torcida(meu?3:1,meu?.12:.04)}else if(o.fala&&falou++%2==0){const f=o.fala(a);if(f)diz(f,"pt nr")}}
  if(!acabou)V.depois(termina,V.parado()?60:300)})()};
})();
