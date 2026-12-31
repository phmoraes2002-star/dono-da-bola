// O último dia da janela de trocas: dez horas, uma por vez. Só regras, sem tela. Vale pro Dono (G.meu) e pro Jogador (g.modo=="jog").
// Quem liga depende de quem precisa da posição, de quem consegue pagar e de quanto o clube topa conversar. Fica em G().dl.
(function(){const J=globalThis.J,Z=globalThis.PRZ={},G=()=>J.G(),P=i=>J.P(i),nome=t=>J.T(t).nome,cl=J.cl,E=()=>globalThis.CAR.jog,jog=()=>G().modo=="jog";
const INI=5;Z.FIM=10;Z.h=n=>`${INI+n}h`;Z.falta=()=>J.PZ()-G().rod;
// hoje é o último dia? Vale antes do último jogo com a janela aberta
Z.dia=()=>{const g=G();return!!g&&g.fase=="temp"&&!g.rodadas&&g.rod==J.PZ()-1&&!(g.dl?.t==g.temp&&g.dl.fim)&&(jog()?!!P("EU")&&P("EU").t!="FA":!!g.meu)};
Z.vivo=()=>{const d=G()?.dl;return Z.dia()&&d?.t==G().temp?d:null};
Z.aviso=()=>{const g=G(),f=Z.falta();if(!g||g.fase!="temp"||g.rodadas||f<1||f>22)return null;return f==1?{q:"hoje",t:"Hoje é o último dia de trocas",d:"Dez horas até a janela fechar."}:f<=12?{q:"fim",t:"A janela de trocas está fechando",d:`Faltam ${f-1} jogo${f==2?"":"s"} até o último dia.`}:{q:"ini",t:"A temporada de trocas esquentou",d:`Os telefones começaram a tocar. O último dia é daqui a ${f-1} jogos.`}};
const diz=(t,k="")=>{const d=G().dl;d.log.unshift([d.h,t,k]);if(d.log.length>40)d.log.length=40};
// quem precisa da posição: o melhor deles ali não passa do seu nível
const melhorDe=(t,pos,menos)=>J.elenco(t).filter(q=>q.pos==pos&&q!=menos&&!(q.les>25))[0]?.o||60;
Z.precisa=(t,p)=>p.o-melhorDe(t,p.pos,p);
// ---------- Jogador: quanto o seu clube topa te ouvir falar em sair
Z.quer=()=>{const g=G(),e=g.eu,p=P("EU"),x=J.T(p.t),cr=E().papel()=="craque do time";return cl(.08+(p.anos==1&&!p.ext?.2:0)+(e.tecn<35?.18:0)+(E().emBaixa()?.15:0)+(x.v<x.d&&p.o>=80?.14:0)-(cr&&x.v>=x.d?.16:0)+(g.dl?.quero||0),.02,.9)};
Z.mapa=()=>{const g=G();if(jog()){const p=P("EU"),ts=Object.keys(g.ts).filter(t=>t!=p.t),pr=ts.filter(t=>Z.precisa(t,p)>=0),ok=pr.filter(t=>!E().pacote(t).erro);return{pos:p.pos,pr,ok}}
 const l=J.elenco(g.meu).filter(p=>p.o>=72||p.quer||p.vitrine).slice(0,9),of=[];for(const p of l)for(const o of J.ofertasPor(p.id)){const n=Z.precisa(o.t,p);if(n>=0||p.quer)of.push({p:p.id,o,n})}return{of,ts:[...new Set(of.map(x=>x.o.t))]}};
Z.abre=()=>{const g=G();if(!Z.dia()||g.dl?.t==g.temp)return g.dl;g.dl={t:g.temp,h:0,log:[],fala:null,usou:[],lig:0,quero:0,fim:0};const m=Z.mapa(),d=g.dl;if(jog()){d.pr=m.pr;d.ok=m.ok;const e=g.eu,x=nome(P("EU").t);diz(`O dia começou. ${m.pr.length?`${m.pr.length} times precisam de alguém como você, e ${m.ok.length||"nenhum"} consegue${m.ok.length>1?"m":""} fechar a conta.`:"Ninguém precisa da sua posição hoje. O telefone deve ficar quieto."}`);if(e.pedT){d.quero=.28;const t=e.pedT.t;e.pedT=null;conversa(t,"ir",`A conversa que você pediu com o ${nome(t)} vai ser resolvida hoje.`)||diz(`O ${nome(t)} saiu da conversa que você pediu: a conta não fecha mais.`,"no")}else if(P("EU").anos==1&&!P("EU").ext)diz(`Seu contrato acaba no verão. O ${x} atende o telefone com mais vontade.`)}
 else{d.ts=m.ts;diz(m.ts.length?`O dia começou. ${m.ts.length} times têm motivo pra ligar: precisam de uma posição sua e conseguem pagar.`:"O dia começou. Ninguém precisa do que você tem, ou ninguém consegue pagar. Se quiser negócio, quem liga é você.")}return d};
const conversa=(t,ch,txt)=>{const d=G().dl,pc=E().pacote(t);if(pc.erro)return null;d.usou.push(t);d.fala={t,j:pc.j.map(q=>q.id),pk:pc.pk.map(k=>k.id),ate:Math.min(Z.FIM,d.h+3),ch:ch||null,r:0,fn:E().funcao(t,pc.j)};d.nova=1;diz(txt||`O ${nome(t)} ligou: você por ${E().lista(pc)}.`,"am");return d.fala};
const pac=f=>{const g=G(),j=f.j.map(P),pk=f.pk.map(i=>g.picks.find(k=>k.id==i));return j.every(q=>q&&q.t==f.t)&&pk.every(k=>k&&k.t==f.t&&!J.usada(k))?{j,pk}:null};Z.pac=pac;
Z.fala=v=>{const d=Z.vivo(),e=G().eu,f=d?.fala;if(!f||f.ch)return"";f.ch=v;if(v=="ir"){e.vest=cl(e.vest-4,0,100);diz("Você disse ao gerente: “Se der negócio, eu vou.”");return"O recado chegou. A resposta sai nas próximas horas."}if(v=="fica"){e.tecn=cl(e.tecn+3,0,100);e.vest=cl(e.vest+3,0,100);diz("Você disse ao gerente: “Eu quero ficar aqui.”");return"“Vou lembrar disso”, disse o gerente. Quem decide é ele."}diz("Você deixou com o agente e foi treinar.");return"Você desligou o telefone."};
// você manda ligar: até duas vezes no dia, e o clima sente
Z.liga=t=>{const d=Z.vivo(),e=G().eu;if(!d)return"";if(d.fala)return"Seu agente já está numa conversa. Uma por vez.";if(d.lig>=2)return"Seu agente já ligou pra quem dava. Agora é esperar.";d.lig++;e.tecn=cl(e.tecn-4,0,100);d.quero=Math.min(.4,d.quero+.14);const x=E().pacote(t);if(x.erro){diz(x.erro,"no");return x.erro}if(Z.precisa(t,P("EU"))<-3&&J.R()<.6){const r=`O ${nome(t)} agradeceu, mas já tem gente melhor na sua posição.`;d.usou.push(t);diz(r,"no");return r}conversa(t,"ir",`Seu agente ligou pro ${nome(t)}, e eles toparam ouvir.`);return`O ${nome(t)} topou conversar.`};
// ---------- uma hora passa
Z.hora=()=>{const g=G(),d=Z.vivo();if(!d)return{fim:1};d.h++;d.nova=0;const u=g.news[0];if(J.R()<(d.h>=7?.7:.4))J.trocaIA();if(g.news[0]!=u&&/^Troca na liga/.test(g.news[0].txt))diz(g.news[0].txt.replace("Troca na liga: ",""),"liga");
 let r={};if(jog()){r=horaJog(d)}else horaDono(d);if(r.troca)return r;if(d.h>=Z.FIM)return{...r,...fecha(d)};return r};
function horaJog(d){const g=G(),e=g.eu,p=P("EU"),x=nome(p.t),f=d.fala;
 if(f){const pc=pac(f);if(!pc||E().pacote(f.t).erro){d.fala=null;diz(`O ${nome(f.t)} saiu: a conta deles mudou no meio do dia.`,"no");return{}}
  if(J.R()<cl(Z.quer()*.5+(f.ch=="ir"?.14:f.ch=="fica"?-.18:0)+f.r*.07,.02,.6)){d.fala=null;d.fim=1;diz(`Fechado: você vai pro ${nome(f.t)}.`,"ok");E().vai(f.t,pc.j[0],"prazo",pc);return{troca:1}}
  const mais=g.picks.filter(k=>k.t==f.t&&!J.usada(k)&&!f.pk.includes(k.id)&&f.pk.length<4).sort((a,b)=>J.valPick(a)-J.valPick(b))[0];
  if(d.h>=f.ate){d.fala=null;diz(`O prazo do ${nome(f.t)} venceu. Eles foram atrás de outro nome.`,"no")}
  else if(f.r<2&&mais&&J.R()<.62){f.r++;f.pk.push(mais.id);diz(`O ${x} disse não e pediu mais. O ${nome(f.t)} colocou outra escolha de ${mais.r}ª rodada.`,"am")}
  else diz(J.um([`O ${x} pediu mais uma hora pra pensar.`,`Os dois gerentes discordam do valor de ${p.n.split(" ")[0]}. Ninguém desligou.`,`Silêncio dos dois lados. Seu agente está roendo a caneta.`]));return{}}
 // telefone novo: só de quem precisa e consegue. Nas últimas horas, todo mundo corre
 const l=d.ok.filter(t=>!d.usou.includes(t)&&t!=p.t);const ch=l.length?cl((.05+Math.min(.16,l.length*.022)+Z.quer()*.38)*(d.h>=7?1.6:1),.02,.72):0;
 if(d.h<Z.FIM&&J.R()<ch){const t=l.map(t=>[t,Z.precisa(t,p)+J.R()*9]).sort((a,b)=>b[1]-a[1])[0][0];if(conversa(t))return{nova:1}}
 if(J.R()<.5)diz(J.um(l.length?["Nada ainda. Seu agente diz que é normal.","Um time perguntou o seu salário e desligou.","O vestiário inteiro está olhando pro celular.",`Um repórter publicou que você fica. Outro, que você vai. Os dois citaram “fontes”.`]:["O telefone não tocou.","Silêncio. Hoje ninguém tem espaço pro seu contrato e pra sua posição ao mesmo tempo.","Seu agente ligou pra saber se o seu telefone estava funcionando."]));return{}}
function horaDono(d){const g=G();for(const c of g.conv)if(c.tipo=="oferta"&&!c.fim&&c.hora!=null&&d.h>=c.hora){c.fim=1;c.ops=[];c.log.push(["ele","Deu a hora. Fechamos com outro time."]);diz(`A proposta do ${nome(c.time)} venceu.`,"no")}
 const ab=g.conv.filter(c=>c.tipo=="oferta"&&!c.fim).length,l=Z.mapa().of.filter(x=>!d.usou.includes(x.o.t+x.p)&&!g.conv.some(c=>c.tipo=="oferta"&&!c.fim&&(c.pid==x.p||c.time==x.o.t)));const ch=l.length?cl((.16+Math.min(.34,l.length*.03))*(d.h>=7?1.5:1)*(ab?.6:1),0,.85):0;
 if(d.h<Z.FIM&&J.R()<ch){const x=l.map(x=>[x,x.n*.6+J.R()*10+(P(x.p).vitrine||P(x.p).quer?5:0)]).sort((a,b)=>b[1]-a[1])[0][0];d.usou.push(x.o.t+x.p);J.poeOferta(x.o,x.p,Math.min(Z.FIM,d.h+2+(J.R()<.4?1:0)));d.nova=1;diz(`O ${nome(x.o.t)} ligou. Quer ${P(x.p).n}. Está no Papo.`,"am")}
 else if(J.R()<.45)diz(J.um(l.length?["Dois times sondaram e não ofereceram nada.","Seu gerente atendeu três ligações. Nenhuma séria.","Um olheiro rival foi visto no seu estacionamento."]:["Telefone mudo. Ninguém precisa do que sobrou, ou ninguém consegue pagar.","Seu gerente testou a linha. Funciona."]))}
function fecha(d){const g=G();if(d.fala){diz(`O relógio zerou com o ${nome(d.fala.t)} ainda na linha.`,"no");d.fala=null}for(const c of g.conv)if(c.tipo=="oferta"&&!c.fim){c.fim=1;c.ops=[];c.log.push(["ele","A janela fechou. Fica pro verão."])}d.fim=1;diz(`${Z.h(Z.FIM)}. A janela fechou.`);return{fim:1}}
// sem tela: as horas correm e o agente cuida
Z.resto=()=>{if(!Z.dia())return{};Z.abre();let r={};for(let i=0;i<=Z.FIM&&!r.fim&&!r.troca;i++){const f=G().dl.fala;if(jog()&&f&&!f.ch)f.ch="nada";r=Z.hora()}return r};
})();
