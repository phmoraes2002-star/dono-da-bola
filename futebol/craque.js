// Modo Jogador do futebol, só regras (roda também no Node): peneira, base, profissional, lances, rival que lembra de você, última chance, pênaltis, propostas, seleção e legado.
(function(){const J=globalThis.J,D=globalThis.DADOS,CQ=globalThis.CQ={},cl=J.cl,G=()=>J.G(),e_=()=>G().eu,P=()=>G().js.EU,R=()=>J.R(),RN=()=>J.RN(),T=t=>J.T(t),um=l=>l[Math.floor(R()*l.length)];
// ---------- atributos
CQ.AT={chute:"Finalização",passe:"Passe",drible:"Drible",vel:"Velocidade",fisico:"Físico",marc:"Marcação",cabeca:"Cabeceio",mente:"Cabeça no lugar"};const AK=Object.keys(CQ.AT);
// goleiro usa as mesmas oito gavetas, com outro nome
const ATG={chute:"Reflexo",passe:"Reposição",drible:"Jogo com os pés",vel:"Explosão",fisico:"Envergadura",marc:"Colocação",cabeca:"Bola aérea",mente:"Cabeça no lugar"};CQ.atr=p=>(p||e_()?.pos)=="GOL"?ATG:CQ.AT;const GK=()=>e_()?.pos=="GOL",VD=()=>globalThis.VIDA?.on?.()?globalThis.VIDA:null;CQ.gk=GK;
const PESO={GOL:[.3,.07,.05,.12,.08,.2,.1,.08],ZAG:[.02,.12,.03,.12,.2,.3,.13,.08],LD:[.04,.18,.12,.2,.12,.22,.02,.1],LE:[.04,.18,.12,.2,.12,.22,.02,.1],VOL:[.05,.2,.08,.08,.18,.25,.04,.12],MC:[.1,.27,.14,.08,.12,.12,.02,.15],MEI:[.18,.26,.22,.08,.05,.03,.02,.16],PE:[.2,.15,.26,.22,.05,.02,.02,.08],PD:[.2,.15,.26,.22,.05,.02,.02,.08],ATA:[.34,.08,.12,.14,.1,.01,.12,.09]};
CQ.POS=["GOL","ZAG","LD","LE","VOL","MC","MEI","PE","PD","ATA"];CQ.POSN={GOL:"goleiro",ZAG:"zagueiro",LD:"lateral direito",LE:"lateral esquerdo",VOL:"volante",MC:"meio-campista",MEI:"meia",PE:"ponta esquerda",PD:"ponta direita",ATA:"centroavante"};
CQ.peso=(p,k)=>PESO[p][AK.indexOf(k)];const nota=(at,pos)=>AK.reduce((a,k,i)=>a+at[k]*PESO[pos][i],0);CQ.nota=nota;
CQ.ARQ={completo:["Completo","Bom em tudo, sem ponto fraco.",{}],matador:["Matador","Uma chance basta.",{chute:6,cabeca:2,marc:-4,passe:-3}],magico:["Mágico","Drible e passe que ninguém viu.",{drible:5,passe:4,fisico:-5,cabeca:-3}],veloz:["Foguete","Ganha de qualquer um na corrida.",{vel:7,fisico:-2,cabeca:-2}],guerreiro:["Guerreiro","Dividida é com você.",{fisico:5,marc:5,drible:-4}]};
CQ.ARQG={completo:["Completo","Bom em tudo, sem ponto fraco.",{}],gato:["Gato","Chega em bola que já era gol.",{chute:6,vel:4,cabeca:-4,passe:-3}],paredao:["Paredão","A área é sua. O escanteio também.",{cabeca:6,fisico:5,vel:-4,drible:-3}],pes:["Goleiro-linha","Sai jogando e lança no peito do atacante.",{passe:7,drible:6,chute:-3,cabeca:-2}],gelado:["Gelado","Pênalti? Que pênalti?",{mente:7,marc:4,vel:-3}]};CQ.arqs=p=>p=="GOL"?CQ.ARQG:CQ.ARQ;
CQ.NIV=[{n:"Leve",d:"Área verde larga e evolução rápida.",ch:-.03,bar:1.15,bom:.24,cr:1.1},{n:"Normal",d:"Na medida.",ch:0,bar:1,bom:.16,cr:1},{n:"Difícil",d:"Pouca margem.",ch:.04,bar:.8,bom:.09,cr:.88}];
// régua nova (e.rg): acerto perfeito ajuda muito, mas não garante, e cada gol no mesmo jogo aperta a marcação. Carreira antiga escolhe em Evolução
CQ.NIV2=[{ch:.02,bar:1,bom:.15,pf:.38,mk:.03,cr:1.1},{ch:.06,bar:.84,bom:.1,pf:.28,mk:.05,cr:1},{ch:.11,bar:.68,bom:.05,pf:.2,mk:.07,cr:.88}];const niv=()=>{const e=e_(),i=e.niv??1;return e.rg?{...CQ.NIV[i],...CQ.NIV2[i]}:CQ.NIV[i]};CQ.niv=niv;
// ---------- países e base
const CEE=["Espanha","Itália","Alemanha","França","Portugal","Holanda","Bélgica","Croácia","Polônia","Áustria","Dinamarca","Suécia","Irlanda","Grécia"];
CQ.PNOME={bra:"Brasil",eng:"Inglaterra",esp:"Espanha",ita:"Itália",ger:"Alemanha",fra:"França"};
CQ.VIA={bra:{teste:"A peneira",onde:"Trezentos meninos e um campo de terra. O número nas costas é de esparadrapo.",liga:"Nacional Sub-20",copa:"Copa de Janeiro"},
eng:{teste:"O teste na academia",onde:"Chuva fina, gramado perfeito e um técnico que só anota.",liga:"Liga Sub-21",copa:"Copa Inglesa Sub-18"},
esp:{teste:"A prueba",onde:"Rondo, rondo e mais rondo. Aqui quem perde a bola aparece.",liga:"Liga Juvenil",copa:"Copa Juvenil"},
ita:{teste:"O provino",onde:"Antes da bola, meia hora de quadro tático.",liga:"Liga Sub-19",copa:"Copa Italiana Sub-19"},
ger:{teste:"O teste no centro de formação",onde:"Colete com GPS, cronômetro e zero conversa.",liga:"Liga Sub-19",copa:"Copa da Alemanha Sub-19"},
fra:{teste:"A detecção",onde:"Metade da França acha que é o próximo craque. Só 20 ficam.",liga:"Nacional Sub-19",copa:"Copa Francesa Sub-19"}};
// a regra não deixa menor de 18 trocar de país; dentro da União Europeia, vale a partir dos 16
CQ.idadeIni=(nac,pa)=>nac==CQ.PNOME[pa]||pa!="eng"&&pa!="bra"&&CEE.includes(nac)?16:18;
CQ.regraFifa=(nac,pa)=>CQ.idadeIni(nac,pa)==16?nac==CQ.PNOME[pa]?"Você começa aos 16 anos.":"Você começa aos 16: dentro da União Europeia, a transferência é liberada nessa idade.":"Você começa aos 18: a regra não deixa menor de idade trocar de país pra jogar.";
CQ.nova=(o,semente)=>{const g=J.novo(o.nome,"livre",semente);g.modo="jog";g.nid="jog"+g.nid;const at={},teto={},arq=CQ.arqs(o.pos)[o.arq]||CQ.ARQ.completo,id=CQ.idadeIni(o.nac,o.pais);AK.forEach((k,i)=>{const pe=PESO[o.pos][i],b=arq[2][k]||0;at[k]=Math.round(cl(51+pe*48+b+RN()*1.6+(id-16)*2.4,30,80));teto[k]=Math.round(cl(76+pe*62+b*.8+RN()*3,60,98))});
 g.eu={nome:o.nome||"Craque",pos:o.pos,num:o.num||"10",nac:o.nac,pais:o.pais,pe:o.pe||"d",cara:o.cara,arq:o.arq,at,teto,niv:o.niv??1,rg:1,id,fase:"teste",ener:90,conf:50,vest:60,fama:5,din:0,hist:[],hb:[],mem:{},mom:[],tacas:[],sel:{j:0,g:0,hist:[]},t0:{i:0,res:[],pts:0},stat:{j:0,g:0,a:0}};g.eu.t0.lan=lances(3);return g};
// com o cansaço desligado, o corpo está sempre inteiro
CQ.en=()=>J.es("can",1)?e_().ener:95;
CQ.cresce=(k,v)=>{const e=e_(),i=e.id,m=cl((e.teto[k]-e.at[k])/15,.04,1.2)*(i<=20?1.25:i<=24?1:i<=28?.6:.3);const d=v>0?v*m*niv().cr*(J.es("evo",0)?1.4:1)*.74*(1+(VD()?.cresce()||0)):v;e.at[k]=cl(e.at[k]+d,25,99);return d};
const melhores=()=>{const e=e_();return AK.slice().sort((a,b)=>CQ.peso(e.pos,b)*(e.teto[b]-e.at[b])-CQ.peso(e.pos,a)*(e.teto[a]-e.at[a]))};CQ.melhores=melhores;
const N=()=>nota(e_().at,e_().pos);CQ.N=N;
const sync=()=>{const e=e_(),p=P();if(!p)return;p.o=Math.round(N());p.pt=Math.round(cl(nota(e.teto,e.pos),p.o,98));p.idade=e.id;p.mor=cl(e.conf*.9+17,5,99);J.suja()};CQ.sync=sync;
// ---------- lances: [situação, posições, opções]. opção = [nome, [atributo principal, secundário], tipo, dificuldade]
// tipo: g gol seu, a passe pra gol, c controla o jogo, d defesa
const AF="ATA PE PD MEI MC",TR="ZAG LD LE VOL",L=CQ.L=[
["Bola nas costas da zaga. Só você e o goleiro.",AF,[["Bater no canto",["chute","mente"],"g",.1],["Driblar o goleiro",["drible","vel"],"g",.04],["Rolar pro lado",["passe","mente"],"a",.12]]],
["Cruzamento vindo da direita, na segunda trave.","ATA PE PD ZAG",[["Cabecear firme",["cabeca","fisico"],"g",.02],["Voleio",["chute","drible"],"g",-.08],["Ajeitar pro companheiro",["cabeca","passe"],"a",0]]],
["Na entrada da área, com um palmo de espaço.","ATA PE PD MEI MC VOL",[["Chute colocado",["chute","mente"],"g",0],["Bomba no ângulo",["chute","fisico"],"g",-.07],["Tabela curta",["passe","drible"],"a",.02]]],
["Mano a mano na ponta. O lateral deles já tem amarelo.","PE PD LD LE MEI ATA",[["Partir pra dentro e bater",["drible","chute"],"g",-.02],["Ir à linha e cruzar",["vel","passe"],"a",.03],["Prender e cavar a falta",["drible","mente"],"c",0]]],
["Contra-ataque, três contra três.","ATA PE PD MEI MC LD LE",[["Arrancar sozinho",["vel","chute"],"g",-.04],["Enfiada no meio",["passe","mente"],"a",.04],["Esperar o time chegar",["mente","passe"],"c",.08]]],
["Falta de frente, a 23 metros.","MEI MC PE PD ATA LD LE",[["Por cima da barreira",["chute","mente"],"g",-.09],["Rasteira, por baixo dela",["chute","drible"],"g",-.12],["Cruzar na cabeça do zagueiro",["passe","mente"],"a",0]]],
["O time está nervoso e a bola é sua no meio.","MC VOL MEI ZAG",[["Lançamento de 40 metros",["passe","mente"],"a",-.05],["Acalmar o jogo",["mente","passe"],"c",.1],["Carregar até alguém sair",["drible","fisico"],"c",.02]]],
["Escanteio pra vocês. Todo mundo na área.","ZAG VOL ATA MC",[["Atacar o primeiro pau",["cabeca","vel"],"g",-.02],["Subir no meio da zaga",["cabeca","fisico"],"g",0],["Ficar no rebote",["chute","mente"],"g",-.04]]],
["O craque deles vem na sua direção.",TR+" MC",[["Esperar e dar o bote",["marc","mente"],"d",.05],["Chegar junto",["fisico","marc"],"d",0],["Fechar o corredor",["vel","marc"],"d",.02]]],
["Bola cruzada na sua área.",TR,[["Cortar de cabeça",["cabeca","fisico"],"d",.04],["Marcar o centroavante",["marc","fisico"],"d",.02],["Antecipar",["vel","mente"],"d",-.02]]],
["Eles saem em velocidade, dois contra um.",TR+" MC",[["Fechar o passe",["mente","marc"],"d",0],["Carrinho",["marc","vel"],"d",-.06],["Atrasar a jogada",["mente","vel"],"d",.03]]],
["Você sobe ao ataque e recebe livre na lateral.","LD LE VOL",[["Cruzar de primeira",["passe","vel"],"a",.02],["Cortar pra dentro e bater",["chute","drible"],"g",-.08],["Tocar e voltar",["mente","passe"],"c",.1]]],
["O centroavante sai sozinho na sua cara.","GOL",[["Fechar o ângulo",["marc","mente"],"d",.02],["Se jogar nos pés dele",["vel","fisico"],"d",0],["Esperar em pé até o fim",["chute","mente"],"d",.03]]],
["Chute de fora, no canto, desviando no caminho.","GOL",[["Voar com uma mão só",["chute","vel"],"d",.02],["Dar dois passos e encaixar",["marc","chute"],"d",-.02],["Espalmar pra escanteio",["chute","fisico"],"d",.05]]],
["Escanteio fechado, a pequena área virou ônibus lotado.","GOL",[["Sair e socar",["cabeca","fisico"],"d",.03],["Agarrar no alto",["cabeca","mente"],"d",-.02],["Ficar na linha",["chute","marc"],"d",.01]]],
["Cruzamento rasteiro, dois atacantes chegando.","GOL",[["Antecipar com o pé",["vel","drible"],"d",.01],["Mergulhar na bola",["vel","marc"],"d",.03],["Cobrir o primeiro pau",["marc","mente"],"d",.02]]],
["Cabeçada à queima-roupa. Meio segundo.","GOL",[["No reflexo",["chute","vel"],"d",.02],["Abrir o corpo inteiro",["fisico","marc"],"d",.02],["Adivinhar o canto",["mente","chute"],"d",-.05]]],
["Bola na sua mão e o time deles todo adiantado.","GOL",[["Lançar no peito do atacante",["passe","mente"],"a",-.1],["Sair jogando curto",["drible","passe"],"c",.08],["Segurar e respirar",["mente","marc"],"c",.12]]],
["Recuaram mal. O atacante vem correndo em cima de você.","GOL",[["Dar uma caneta nele",["drible","mente"],"c",-.06],["Chutão pra longe",["passe","fisico"],"c",.14],["Achar o lateral livre",["passe","drible"],"c",.04]]]];
function lances(n){const p=e_()?.pos||G().eu.pos,ok=L.map((l,i)=>i).filter(i=>L[i][1].split(" ").includes(p)),at=ok.filter(i=>L[i][2].some(o=>o[2]!="d")),o=ok.slice().sort(()=>R()-.5).slice(0,n);if(at.length&&!o.some(i=>at.includes(i)))o[0]=um(at);while(o.length<n)o.push(um(ok));return o}CQ.lances=lances;
const BC={g:.33,a:.37,c:.62,d:.56};
CQ.chance=(o,fo)=>{const e=e_(),a=e.at,v=a[o[1][0]]*.68+a[o[1][1]]*.32,j=e.jg;return cl(BC[o[2]]+o[3]+(v-(fo??j?.fo??70))*.011+(CQ.en()-60)*.0014-niv().ch-(j&&o[2]=="g"?j.meu*(niv().mk||0):0)+(j?mAj(o):0)+(VD()?.lance()||0),.05,o[2]=="g"||o[2]=="a"?.74:.9)};
CQ.cor=(o,c)=>{const[a,b]=o[2]=="g"||o[2]=="a"?[.42,.28]:[.66,.5];return c>=a?["Boa","ok"]:c>=b?["Média","am"]:["Difícil","no"]};
// q: null = sorteio; 2 = perfeito, 1 = no verde, 0 = fora
const sai=(c,q)=>q?.campo?q.ok:q==null?R()<c:q==2?niv().pf==null||R()<cl(c+niv().pf,.3,.93):q==1?R()<cl(c+niv().bom,.2,.93):R()<c*.2;
CQ.tenta=(o,q,fo)=>{const ok=sai(CQ.chance(o,fo),q);return{ok,tp:o[2],perf:(q==2||q?.perf)&&ok?1:0,o:o[0],cat:o[1][0]}};
// ---------- rival que lembra: cada clube guarda por onde você machucou ele nesta temporada
CQ.CAT={chute:"o seu chute",cabeca:"a bola aérea",drible:"o seu drible",vel:"a sua corrida",passe:"o seu passe"};
const mAj=o=>{const f=e_().jg?.fecha;if(!f||o[2]=="d"||o[2]=="c")return 0;return o[1][0]==f?-.08:.03};
const lembra=(op,cat,ok)=>{if(!CQ.CAT[cat]||GK())return;const m=e_().mem[op]??={};m[cat]=(m[cat]||0)+(ok?1:.35)};
const foco=op=>{const m=Object.entries(e_().mem[op]||{}).sort((a,b)=>b[1]-a[1]),s=m.reduce((a,x)=>a+x[1],0);return m.length&&m[0][1]>=1&&m[0][1]/s>=.42?m[0][0]:null};
// ---------- teste
CQ.testa=r=>{const e=e_(),t=e.t0;t.res.push(r.ok?r.perf?2:1:0);t.pts+=r.ok?r.perf?3:2:0;t.i++;if(t.i>=3)passa()};
const doPais=pa=>Object.keys(G().ts).filter(t=>T(t).pais==pa).sort((a,b)=>J.forca(b)-J.forca(a));
const passa=()=>{const e=e_(),l=doPais(e.pais),n=e.t0.pts/9*.78+.22*R(),m=(1-n)*(l.length-1),c=l.map((t,i)=>[t,Math.abs(i-m)+R()*2.4]).sort((a,b)=>a[1]-b[1])[0][0];e.clube=c;e.fase="passou"};
// ---------- base: três blocos, um clássico, e a copa em mata-mata
CQ.FOCO={treino:["Treinar depois do treino","Evolui no que mais pesa na sua posição."],descanso:["Descansar direito","Recupera a energia pros jogos grandes."],tecnico:["Ganhar o técnico","Confiança dele vira minuto em campo."],holofote:["Aparecer","Fama sobe, propostas vêm. O técnico torce o nariz."]};
const foca=k=>{const e=e_(),m=melhores(),vd=VD();e.vest??=60;let tx="";if(k.startsWith("viver:")){tx=vd?vd.viver(k.slice(6)):"";e.ener=cl(e.ener+8,15,100)}else if(k=="treino"){CQ.cresce(m[0],1.9);CQ.cresce(m[1],1.3);e.ener=cl(e.ener-9,15,100)}else if(k=="descanso"){e.ener=cl(e.ener+26,15,100);CQ.cresce("fisico",.5)}else if(k=="tecnico"){e.conf=cl(e.conf+13,0,100);CQ.cresce("mente",1);e.ener=cl(e.ener-3,15,100)}else{e.fama=cl(e.fama+5,0,100);e.conf=cl(e.conf-6,0,100);e.ener=cl(e.ener-3,15,100)}for(const x of m.slice(0,3))CQ.cresce(x,.35);if(vd){e.ener=cl(e.ener+vd.en()+(k=="descanso"?vd.bem("casa")?.de||0:0),15,100);vd.passo();vd.sorteia()}sync();return tx};
CQ.foca=foca;
const fBase=t=>43+J.forca(t)*.31;// força do time de base
CQ.entraBase=()=>{const e=e_();e.fase="base";e.bs={bl:0,ko:-1,g:0,j:0,v:0,res:""};e.anoB=(e.anoB||0)+1};
CQ.FB=["Oitavas","Quartas","Semifinal","Final"];
const outroBase=()=>{const e=e_(),l=doPais(e.pais).filter(t=>t!=e.clube&&!(e.bs.vis??=[]).includes(t)),k=e.bs.ko;const c=k>=0?l.slice(0,Math.max(4,18-k*4)):l,t=um(c);e.bs.vis.push(t);return t};
CQ.blocoBase=k=>{const e=e_(),b=e.bs;foca(k);b.bl++;const j=5+Math.floor(R()*3),g=Math.max(0,Math.round(j*({ATA:.5,PE:.35,PD:.35,MEI:.3,MC:.14}[e.pos]||.05)+RN()*.9));b.j+=j;if(GK()){const z=Math.round(j*(.2+R()*.35));b.z=(b.z||0)+z;b.log=`${j} jogos pela base, ${z} sem levar gol.`}else{b.g+=g;b.log=`${j} jogos e ${g} ${g==1?"gol":"gols"} pela base.`}const v=CQ.VIA[e.pais];if(b.bl>=3)b.ko=0;jogoBase(v)};
const jogoBase=v=>{const e=e_(),b=e.bs,op=outroBase(),casa=R()<.5,ko=b.ko>=0;prepara({a:casa?e.clube:op,b:casa?op:e.clube,op,fa:fBase(e.clube)+(casa?1:0),fo:fBase(op)+(ko?b.ko*1.2:0),comp:ko?`${v.copa}, ${CQ.FB[b.ko].toLowerCase()}`:`${v.liga}, clássico`,dec:ko,n:ko&&b.ko==3?1:0,tp:"base",min:MINU})};
CQ.segueBase=()=>{const e=e_(),b=e.bs,j=e.jg,v=CQ.VIA[e.pais];e.jg=null;if(b.ko<0){return}if(!j.w){b.res=`Caiu na copa da base: ${CQ.FB[b.ko].toLowerCase()}`;return fimBase()}if(b.ko==3){b.res=`Campeão: ${v.copa}`;b.camp=1;e.fama=cl(e.fama+8,0,100);e.tacas.push({ano:G().ano,k:"base",n:v.copa,t:e.clube});return fimBase()}b.ko++;jogoBase(v)};
// o que o clube decide no fim da base
const fimBase=()=>{const e=e_(),b=e.bs,f=J.forca(e.clube),n=N();e.hb.push({id:e.id,t:e.clube,j:b.j,g:b.g,r:b.res,c:b.camp||0});const d=n-(f-15);b.dest=d>=0?"sobe":d>=-6||e.id>=20?"empresta":"fica";e.fase="fimbase"};
CQ.podeFicarBase=()=>e_().id<20;
CQ.maisBase=()=>{const e=e_();e.id++;e.ener=90;for(const k of AK)CQ.cresce(k,1.1);CQ.entraBase()};
// clubes que topam pegar emprestado: nível em que você joga
const tomaEmp=()=>{const e=e_(),n=N(),de=P()?.t||e.clube;return Object.keys(G().ts).filter(t=>t!=de&&(e.id>=18||T(t).pais==e.pais)&&J.forca(t)<=J.forca(de)-3).map(t=>[t,Math.abs(J.forca(t)-n-3)+(T(t).pais==e.pais?0:4)+R()*2]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0])};
CQ.profissional=()=>{const e=e_(),g=G(),t=e.clube,p=J.novoJog({id:"EU",n:e.nome,pos:e.pos,h:180,idade:e.id,o:60,pt:80,nac:"",num:e.num},t);p.eu=1;p.sal=+Math.max(.05,.0006*J.forca(t)).toFixed(3);p.anos=3;g.js.EU=p;e.fase="pro";e.verao=1;e.ener=92;e.bs=null;sync();e.emps=null};
CQ.empOps=()=>{const e=e_(),k=G().ano+"|"+G().fase+"|"+G().rod;if(e.emps?.k!=k)e.emps={k,l:tomaEmp()};return e.emps.l};
CQ.empresta=t=>{const e=e_(),p=P();globalThis.VIDA?.mudou?.();p.emp={de:p.t,p:1};p.t=t;e.conf=60;e.emps=null;p.jan=G().temp;sync()};
// ---------- temporada profissional
CQ.time=()=>P()?.t;CQ.titular=()=>{const p=P();return!!G().ts[p.t]&&J.escala(p.t).tit.some(x=>x[0]=="EU")};
CQ.papel=()=>{const p=P();if(CQ.titular())return J.craque(p.t)?.id=="EU"?"craque do time":"titular";return J.escala(p.t).banco.slice(0,5).includes("EU")?"opção no banco":"reserva"};
CQ.comeca=()=>{const e=e_(),g=G();e.verao=0;e.ofs=null;e.mem={};e.rec0=null;const er=J.iniciarTemporada();sync();e.ult=0;e.log="";return er};
const MINU=[24,43,61,79],BANCO=[68,81];
// jogo grande: mata-mata do quarto de final em diante, clássico contra time forte ou vizinho na tabela, última rodada
const grande=(x,d)=>J.grande(x,d,P().t,e_().ult);
// goleiro reserva não entra no fim do jogo: ou é titular, ou joga a copa
const joga_=d=>!GK()||CQ.titular()||d.k=="copa";
CQ.proximo=()=>{const g=G(),t=P().t,d=J.DATAS[g.rod];return d&&g.fase=="temp"?J.meuJogo(d,t):null};
// simula até o próximo jogo grande. Devolve o que aconteceu no caminho
CQ.avanca=()=>{const g=G(),e=e_(),p=P(),a=p.tot.slice(),t=p.t,x0=T(t),v0=[x0.v,x0.e,x0.d];let n=0;while(g.fase=="temp"){const x=CQ.proximo(),d=J.DATAS[g.rod];if(x&&n&&grande(x,d)&&!p.les&&!p.sus&&joga_(d))break;if(n>=9&&!joga_(d))break;if(e.pro!=0&&g.rod==J.JINI&&!e.janVisto){e.janVisto=g.temp;e.jan=1;break}J.jogarData();n++;if(n%4==0)e.ener=cl(e.ener+(CQ.titular()?-1.5:2),15,100)}if(e.janVisto!=g.temp&&g.rod<J.JINI)e.jan=0;
 const b=p.tot,x=T(t);e.log={j:b[0]-a[0],g:b[1]-a[1],a:b[2]-a[2],v:x.v-v0[0],e:x.e-v0[1],d:x.d-v0[2],les:p.les};if(g.fase=="fim")fecha();return e.log};
CQ.bloco=k=>{const t=foca(k);CQ.avanca();return t};
CQ.temJogo=()=>{const g=G(),p=P(),x=CQ.proximo(),d=J.DATAS[g.rod];return x&&!p.les&&!p.sus&&!e_().jan&&joga_(d)&&(grande(x,d)||e_().ult==0&&g.rod==0)?x:null};
// jogo grande com os números do mata-mata: quem já vem com vantagem da ida
CQ.preparaPro=()=>{const g=G(),e=e_(),t=P().t,d=J.DATAS[g.rod],x=CQ.proximo(),op=x.casa==t?x.fora:x.casa,tit=CQ.titular()||GK(),ida=x.ida||0,dec=!!x.dec;
 prepara({a:x.casa,b:x.fora,op,fa:J.hoje(t)+(x.n?0:x.casa==t?1.6:-1.2),fo:J.hoje(op),comp:x.comp,dec,ida,k:x.k,fn:x.fn?1:0,cla:x.cla||null,sede:x.sede||null,n:x.n?1:0,tp:"pro",min:tit?MINU:BANCO,tit:tit?1:0});return e.jg};
const prepara=o=>{const e=e_(),m=o.min.length;e.jg={ga:0,gb:0,i:0,ida:0,meu:0,ass:0,def:0,ac:0,n:0,emb:0,ev:[],ko:o.dec?1:0,...o,min:o.min.slice(),lan:lances(m),fecha:foco(o.op),ini:0,w:null}};CQ.prepara=prepara;
CQ.dif=()=>{const j=e_().jg;return j.ga-j.gb};// ga = seus gols, gb = deles
const lam=()=>{const j=e_().jg,d=(j.fa-j.fo)*.055;return[1.25*Math.exp(cl(d,-1.4,1.3)),1.25*Math.exp(cl(-d,-1.4,1.3))]};
// bola rolando entre um lance e outro. Devolve os gols que saíram
CQ.rola=()=>{const j=e_().jg,m0=j.ini,m1=j.i<j.min.length?j.min[j.i]:90,f=(m1-m0)/90,[la,lb]=lam(),o=[],k=GK()?1.14:.72;for(const[s,l]of[[1,la*(1+j.emb*.35)],[0,lb*(1-j.emb*.2)*(GK()?.36:1)]]){let u=1-Math.exp(-l*f*k);while(R()<u&&o.length<4){o.push([m0+1+Math.floor(R()*Math.max(1,m1-m0-1)),s]);u*=.35}}o.sort((a,b)=>a[0]-b[0]);for(const x of o){x[1]?j.ga++:j.gb++;j.ev.push(x)}j.ini=m1;j.emb=0;return o};
CQ.lanceAt=()=>L[e_().jg.lan[e_().jg.i]];
CQ.aplica=(o,r)=>{const e=e_(),j=e.jg,m=j.min[j.i];j.n++;j.i++;if(r.ok)j.ac++;lembra(j.op,r.cat,r.ok);if(r.ok&&r.tp=="g"){if(j.tp!="base")globalThis.PREMIOS?.golaco(r.o,r.perf,j.comp);j.ga++;j.meu++;j.ev.push([m,1,"eu"])}else if(r.ok&&r.tp=="a"){j.ga++;j.ass++;j.ev.push([m,1,"as"])}else if(r.tp=="c")j.emb=r.ok?1:-.6;else if(r.tp=="d"){if(r.ok)j.def++;else if(R()<(GK()?.6:.42)){j.gb++;j.ev.push([m,0]);r.gol=1}}return r};
// ---------- última chance
const FIN=[["Bater direto pro gol",["chute","mente"],"g",.02],["Cruzar na cabeça do zagueirão",["passe","mente"],"a",.03],["Arrancar e tentar o pênalti",["drible","vel"],"g",0]],FIND=[["Marcar o homem da área",["marc","fisico"],"d",.06],["Sair no chute",["vel","marc"],"d",.02],["Mandar pra arquibancada",["mente","cabeca"],"d",.08]];
CQ.PEN=[["No canto, rasteira",["chute","mente"],"g",.4],["No alto, com força",["chute","fisico"],"g",.33],["Cavadinha",["mente","drible"],"g",.27]];
const FING=[["Subir no meio da área e cabecear",["cabeca","fisico"],"g",-.08],["Atacar o primeiro pau",["cabeca","vel"],"g",-.1],["Lançar na área lá do meio",["passe","mente"],"a",-.04]],FINDG=[["Voar no ângulo",["chute","vel"],"d",.03],["Sair e fechar tudo",["marc","fisico"],"d",.04],["Segurar firme e cair com ela",["mente","marc"],"d",.06]];
CQ.PENG=[["Cair no canto esquerdo",["chute","vel"],"d",-.2],["Cair no canto direito",["chute","marc"],"d",-.2],["Ficar no meio até o fim",["mente","marc"],"d",-.24]];CQ.penOps=()=>GK()?CQ.PENG:CQ.PEN;
CQ.apertou=()=>{const j=e_().jg,d=CQ.dif()+(j.ida||0),x=j.dec?d:CQ.dif();return!j.dc&&Math.abs(x)<=1};
CQ.finais=()=>{const j=e_().jg,d=j.dec?CQ.dif()+j.ida:CQ.dif();if(!j.fin){j.fin=GK()?d<0?"a":R()<.28?"pd":"d":d>0?"d":R()<.22?"p":"a"}if(GK())return j.fin=="a"?FING:j.fin=="pd"?CQ.PENG:FINDG;return j.fin=="d"?FIND:j.fin=="p"?CQ.PEN:FIN};
CQ.chancePen=o=>o[2]=="d"?cl(CQ.chance(o,68),.14,.58):cl(CQ.chance(o,66)+(o[2]=="g"?.02:0),.3,.92);
CQ.chanceF=o=>e_().jg.fin[0]=="p"?CQ.chancePen(o):CQ.chance(o);
CQ.decide=(o,q)=>{const e=e_(),j=e.jg,ok=sai(CQ.chanceF(o),q),d0=CQ.dif();j.dc=1;j.n++;if(ok)j.ac++;const r={ok,tp:o[2],perf:(q==2||q?.perf)&&ok?1:0,o:o[0],pen:j.fin[0]=="p"?1:0,def:o[2]=="d"?1:0};if(o[2]=="d"){if(!ok){j.gb++;r.gol=1;j.ev.push([93,0])}else j.def++}else if(ok){j.ga++;o[2]=="a"?j.ass++:j.meu++;j.ev.push([93,1,o[2]=="a"?"as":"eu"])}if(ok&&o[2]=="g"&&!r.pen&&j.tp!="base")globalThis.PREMIOS?.golaco(o[0],r.perf,j.comp,1);r.d0=d0;r.d1=CQ.dif();const x=r.d1+(j.dec?j.ida:0);if(ok&&(x>=0)){e.fama=cl(e.fama+(j.tp=="base"?1:2.5),0,100);(e.mom??=[]).push({ano:G().ano,comp:j.comp,op:j.op,sel:j.tp=="sel"?1:0,a:j.ga,b:j.gb,o:o[0],tp:o[2],pen:r.pen,perf:r.perf});if(e.mom.length>14)e.mom.shift()}r.x=x;return r};
// ---------- disputa de pênaltis: você bate o quinto
CQ.temPen=()=>{const j=e_().jg;return j.dec&&CQ.dif()+j.ida==0&&!j.pen};
CQ.penIni=()=>{const j=e_().jg;let a=[],b=[];for(let i=0;i<4;i++){a.push(R()<.77?1:0);b.push(R()<.77?1:0)}b.push(R()<.74?1:0);const s=l=>l.reduce((x,y)=>x+y,0);if(GK()){a.push(R()<.77?1:0);b.pop();while(s(a)-s(b)>1||s(a)<s(b)){if(s(a)<s(b))b[b.indexOf(1)]=0;else a[a.indexOf(1)]=0}j.pn={a,b};return j.pn}// só interessa se a sua cobrança ainda vale
 while(Math.abs(s(a)-s(b))>1||s(a)>s(b)){if(s(a)>s(b)){const i=a.indexOf(1);a[i]=0}else{const i=b.indexOf(1);b[i]=0}}j.pn={a,b};return j.pn};
CQ.penBate=(o,q)=>{const j=e_().jg,ok=sai(CQ.chancePen(o),q),n=j.pn,s=l=>l.reduce((x,y)=>x+y,0);o[2]=="d"?n.b.push(ok?0:1):n.a.push(ok?1:0);let x=s(n.a),y=s(n.b),mais=0;while(x==y){const u=R()<.75,v=R()<.72;if(u)x++;if(v)y++;mais++}j.pen=[x,y];j.n++;if(ok)j.ac++;return{ok,tp:o[2],gol:o[2]=="d"&&!ok?1:0,pen:1,perf:q==2&&ok?1:0,o:o[0],x,y,mais}};
// ---------- acabou: joga a data de verdade, com o seu placar
CQ.acaba=()=>{const e=e_(),j=e.jg,g=G(),d=CQ.dif()+(j.dec?j.ida:0);j.w=j.pen?j.pen[0]>j.pen[1]:d>0;j.v=CQ.dif()>0?1:CQ.dif()<0?-1:0;j.fim=1;const pf=(j.ac/Math.max(1,j.n)-.42);e.conf=cl(e.conf+pf*13+(j.meu+j.ass)*2.2+(GK()?j.def*.8+(j.gb==0?3:0):0),0,100);e.vest=cl((e.vest??60)+(j.v>0?1.2:j.v<0?-.8:0)+j.ass*.8,0,100);if(GK()&&j.gb==0)j.zero=1;e.fama=cl(e.fama+j.meu*.9+j.ass*.5+(j.ko&&j.w?.8:0),0,100);e.ener=cl(e.ener-(j.min.length>2?9:4)*(J.es("can",1)>1?1.4:1),15,100);CQ.cresce("mente",.4);e.seca=j.meu?0:(e.seca||0)+1;j.nota=+cl(6.2+pf*2+j.meu*.95+j.ass*.6+j.def*(GK()?.42:.25)+(GK()?(j.gb==0?.7:-.18*(j.gb-1)):0)+(j.v>0?.4:j.v<0?-.3:0),3.5,10).toFixed(1);
 if(j.tp=="pro"){const t=P().t,casa=j.a==t;g.fixo={a:j.a,b:j.b,t,ga:casa?j.ga:j.gb,gb:casa?j.gb:j.ga,g:j.meu,as:j.ass,pen:j.pen?casa?j.pen:[j.pen[1],j.pen[0]]:null,nt:j.def*.25+pf*1.2};J.jogarData();g.fixo=null;e.ult=g.rod;const sd=j.dec?j.w?1:-1:j.v;if(j.cla&&sd){e.conf=cl(e.conf+sd*3,0,100);e.vest=cl((e.vest??60)+sd*5,0,100);e.fama=cl(e.fama+(sd>0?1.5:0),0,100)}else if(j.fn&&sd<0&&!/\(ida\)/.test(j.comp))e.vest=cl((e.vest??60)-5,0,100);sync()}else if(j.tp=="base"){e.bs.j++;e.bs.g+=j.meu;if(j.w)e.bs.v++}else{e.sel.j++;e.sel.g+=j.meu}return j};
CQ.seguePro=()=>{const e=e_();e.jg=null;e.log=null;if(G().fase=="fim")fecha()};
// joga sozinho o que falta da partida
CQ.auto=()=>{const e=e_(),j=e.jg;if(j.fim)return j;while(j.i<j.min.length){CQ.rola();const l=CQ.lanceAt()[2],o=um(l);CQ.aplica(o,CQ.tenta(o,null))}CQ.rola();if(CQ.apertou()){CQ.decide(um(CQ.finais()),null)}if(CQ.temPen()){CQ.penIni();CQ.penBate(um(CQ.penOps()),null)}return CQ.acaba()};
// ---------- fim do ano
CQ.premios=()=>{const g=G(),o=[];const PR=globalThis.PREMIOS;for(const x of PR.de("EU")){o.push(PR.nome(x));if(!(e_().pms??=[]).some(y=>y.ano==g.ano&&y.k==x.k&&y.l==x.l))e_().pms.push({ano:g.ano,k:x.k,l:x.l,t:P().t})}return o};
// os prêmios do mundo saem depois do torneio de seleções, e ele conta no voto
const gala=(bonus=0)=>{const g=G(),e=e_();if(!g.prem?.falta||!e.bal)return;const n0=PRM().length;globalThis.PREMIOS.mundo(bonus);const l=CQ.premios(),nv=PRM().slice(n0);e.bal.pr=l;if(e.hist.at(-1)?.ano==g.ano)e.hist.at(-1).pr=l;e.fama=cl(e.fama+nv.reduce((a,x)=>a+globalThis.PREMIOS.peso(x)*.35,0),2,100)},PRM=()=>globalThis.PREMIOS.de("EU");
const fecha=()=>{const g=G(),e=e_(),p=P();if(e.bal?.ano==g.ano)return;const t=p.t,tit=g.camp.filter(c=>c.ano==g.ano&&c.t==t),b=p.tot,m=b[0]?+(b[3]/b[0]).toFixed(1):0,pr=CQ.premios();for(const c of tit)e.tacas.push({ano:g.ano,k:c.k,n:J.compNome(c.k),t});const x=T(t);e.bal={ano:g.ano,t,j:b[0],g:b[1],a:b[2],m,tit:tit.map(c=>c.k),pr,pos:x.ultP,liga:J.lid(t),su:g.sobe.includes(t)?1:g.cai.includes(t)?-1:0,o:Math.round(N())};e.hist.push({...e.bal,emp:p.emp?1:0});e.stat.j+=b[0];e.stat.g+=b[1];e.stat.a+=b[2];e.din+=p.sal;e.bal.gs=b[4]||0;e.bal.cs=b[5]||0;const hx=e.hist.at(-1);hx.gs=e.bal.gs;hx.cs=e.bal.cs;e.stat.cs=(e.stat.cs||0)+e.bal.cs;e.bal.casa=VD()?.ano()||[];e.fama=cl(e.fama*.82+(GK()?b[5]*.45:0)+tit.length*5+Math.min(20,pr.length*3)+b[1]*.25+b[2]*.15+(m-6.6)*3,2,100);e.jan=0;e.fimAno=1;e.selOk=null;if(!CQ.selecao())gala()};
// verão: três focos, um ano a mais, contrato e propostas
// carreira rápida: a temporada, a base ou a seleção de uma vez
const tudo=(ate,f)=>{let n=0;while(!ate()&&n++<400)f()},foco0=()=>{const e=e_();return e.ener<45?"descanso":e.conf<48?"tecnico":"treino"};
CQ.rapida=()=>{const e=e_();if(G().fase=="livre"){const er=CQ.comeca();if(er)return er}tudo(()=>e.fimAno,()=>{if(e.jg){CQ.auto();CQ.seguePro()}else if(e.jan)CQ.fechaJan();else if(CQ.temJogo())CQ.preparaPro();else CQ.bloco(foco0())});return""};
CQ.rapBase=()=>{const e=e_();tudo(()=>e.fase!="base",()=>{if(e.jg){CQ.auto();CQ.segueBase()}else CQ.blocoBase(foco0())})};
CQ.rapSel=()=>{const e=e_();tudo(()=>!e.selOk||e.selOk.fim,()=>{if(!e.jg)CQ.selJogo();CQ.auto();CQ.segueSel()})};
CQ.virar=ks=>{const g=G(),e=e_(),p=P(),a={...e.at};if(e.seljg)return;gala();J.virarAno();e.id++;const vd=VD(),vt=vd?.teto()||0,env=vd?.envelhece()??1,ini=GK()?34:30;e.nasc=vd?.virar()||"";for(const k of melhores().slice(0,3))e.teto[k]=cl(e.teto[k]+vt,50,99);e.fimAno=0;e.jan=0;e.verao=1;e.ener=95;e.conf=cl(e.conf*.6+22,0,100);const jg=e.bal.j;for(const k of ks)CQ.cresce(k,2.6);for(const k of AK)CQ.cresce(k,(jg>=25?.8:jg>=12?.5:.2)*(e.id<=23?1:.6));if(e.id>ini){const q=(e.id-ini)*env;e.at.vel-=q*.55;e.at.fisico-=q*.45;e.at.drible-=q*.25;e.at.marc-=q*.12}for(const k of AK)e.at[k]=cl(e.at[k],25,99);sync();e.ofs=null;ofertas();return AK.map(k=>[k,+(e.at[k]-a[k]).toFixed(1)]).filter(x=>Math.abs(x[1])>=.1)};
// ---------- propostas: clubes em que você jogaria, um pouco acima e um pouco abaixo
const ofertas=()=>{const g=G(),e=e_(),p=P(),k=g.ano+"|"+g.fase;if(e.ofs?.k==k)return e.ofs.l;const n=N()+(e.fama-30)*.05+(e.id<22?3:0),l=[],livre=p.anos<=0,meu=p.t;if(!p.emp){const c=Object.keys(g.ts).filter(t=>t!=meu&&(e.id>=18||T(t).pais==e.pais)&&J.forca(t)<=n+4&&J.forca(t)>=n-9).map(t=>[t,J.forca(t)+R()*7+(GK()&&!J.elenco(t).some(q=>q.pos=="GOL"&&q.o>=n)?5:0)]).sort((a,b)=>b[1]-a[1]).slice(0,9).map(x=>x[0]),v=J.vale(p);for(const t of c){if(l.length>=(livre?4:3))break;const paga=livre?0:v*(1.05+R()*.4);if(!livre&&(R()>.25+e.fama*.006||J.receita(t)*.5<paga))continue;l.push({t,v:+paga.toFixed(2),sal:+(J.salarioEm(p,t)*(.9+R()*.3)).toFixed(3),anos:3+Math.floor(R()*3)})}
  if(livre&&!l.length){const t=Object.keys(g.ts).filter(t=>t!=meu&&(e.id>=18||T(t).pais==e.pais)).sort((a,b)=>Math.abs(J.forca(a)-n)-Math.abs(J.forca(b)-n))[0];l.push({t,v:0,sal:+J.salarioEm(p,t).toFixed(3),anos:2})}}
 const ren=!p.emp&&p.anos<=1&&N()>=J.forca(meu)-11?{t:meu,ren:1,v:0,sal:+Math.max(p.sal*1.05,J.salarioEm(p,meu)).toFixed(3),anos:e.id>32?1:3}:null;e.ofs={k,l:ren?[ren,...l]:l};return e.ofs.l};CQ.ofertas=ofertas;
// luvas: quem chega de graça leva bem mais, porque o clube não pagou ninguém
CQ.luvas=o=>+(o.ren?o.sal*.2:o.v?o.sal*.25+o.v*.01:o.sal*.5+J.vale(P())*.1).toFixed(3);
CQ.meuPct=()=>(P()?.dir||[]).filter(d=>d.t=="EU").reduce((a,d)=>a+d.c,0);
// o que cai na conta do jogador quando o clube novo paga a transferência. fifa: 5% das vendas entre países pra quem ganha menos de € 150 mil por ano, em contratos a partir de 2027
CQ.parte=o=>{if(o.ren||!o.v)return{dir:0,fifa:0};const p=P(),a=T(p.t),b=T(o.t);return{dir:o.v*CQ.meuPct(),fifa:a&&b&&a.pais!=b.pais&&G().ano>=2027&&p.sal<.15?o.v*.05:0}};
CQ.modos=o=>{const l=CQ.luvas(o),at=o.ren?CQ.meuPct():0,c=Math.max(at,Math.min(.4,(e_().fama>=60?.2:.1)+(o.v||o.ren?0:.1)));return[{k:"sal",n:"Salário maior",sal:+(o.sal*1.12).toFixed(3),luv:+(l*.6).toFixed(3),c:at},{k:"luv",n:"Luvas maiores",sal:o.sal,luv:+(l*1.6).toFixed(3),c:at},...(c>at?[{k:"dir",n:"Parte dos direitos",sal:o.sal,luv:+(l*.5).toFixed(3),c}]:[])]};
CQ.assina=(i,m)=>{const e=e_(),p=P(),o=ofertas()[i],de=p.t,md=CQ.modos(o).find(x=>x.k==m)||{sal:o.sal,luv:CQ.luvas(o),c:o.ren?CQ.meuPct():0},pt=CQ.parte(o);o.sal=md.sal;o.luv=md.luv;o.pct=md.c;o.parte=pt.dir;o.fifa=pt.fifa;e.din+=md.luv+pt.fifa;const meuDir=()=>{p.dir=[...(p.dir||[]).filter(d=>d.t!="EU"),...(md.c?[{t:"EU",c:md.c}]:[])]};if(o.ren){meuDir();p.anos=o.anos;p.sal=o.sal;e.ofs.l.splice(i,1);return o}globalThis.VIDA?.mudou?.();if(o.v)J.passa(p,o.t,o.v,o.sal,o.anos);else J.assina(p,o.t,o.sal,o.anos);meuDir();p.jan=G().temp;e.conf=55;e.ofs.l=[];(e.transf??=[]).push({ano:G().ano,de,pra:o.t,v:o.v,luv:o.luv,parte:o.parte+o.fifa});sync();return o};
CQ.travado=()=>P().anos<=0&&!P().emp;
CQ.podeEmp=()=>{const p=P(),g=G();return!p.emp&&e_().id<=22&&p.jan!=g.temp&&p.anos>1&&!CQ.titular()&&(g.fase=="livre"||e_().jan)};
CQ.fechaJan=()=>{e_().jan=0};
// ---------- seleção: a cada dois anos, no meio do ano, copa continental ou Copa Mundial
/*SELEÇÕES: nome em inglês na base de dados, continente*/
CQ.SEL=J.SEL;
CQ.COPA=J.COPA;
const forcaSel=CQ.forcaSel=J.forcaSel;
CQ.selecao=()=>{const g=G(),e=e_(),p=P();if(!p||!e.fimAno||g.ano%2==0||e.selOk!=null)return e.selOk||null;const f=forcaSel(),ano=g.ano+1,mundo=ano%4==2,meu=CQ.SEL[e.nac];if(!meu){e.selOk=0;return null}const ok=N()+e.fama*.04>=f[e.nac]-3.5&&e.bal.j>=10;if(!ok){e.selOk=0;return null}const l=Object.keys(f).filter(n=>n!=e.nac&&(mundo||CQ.SEL[n][1]==meu[1])).sort((a,b)=>f[b]-f[a]).slice(0,mundo?16:8);e.selOk={ano,n:mundo?"Copa Mundial":CQ.COPA[meu[1]],f,l,r:0,et:mundo?["Oitavas","Quartas","Semifinal","Final"]:["Quartas","Semifinal","Final"],vis:[]};return e.selOk};
CQ.selJogo=()=>{const e=e_(),s=e.selOk,l=s.l.filter(n=>!s.vis.includes(n)),r=s.r+(4-s.et.length),op=um(r>=2?l.slice(0,4):l.slice(0,Math.max(4,l.length)));s.vis.push(op);const j0=N()-s.f[e.nac];prepara({a:e.nac,b:op,op:"sel:"+op,fa:s.f[e.nac]+.8,fo:s.f[op],comp:`${s.n}, ${s.et[s.r].toLowerCase()}`,dec:1,n:1,...(()=>{const k=s.n==J.compNome("mundo")||s.et.length==4?"mundo":"sel_"+J.SEL[e.nac][1],fn=s.r==s.et.length-1?1:0;return{k,fn,sede:fn?globalThis.IDENT.sede(k,s.ano):null}})(),tp:"sel",min:j0>=-1.5?MINU:BANCO,tit:j0>=-1.5?1:0})};
CQ.segueSel=()=>{const e=e_(),s=e.selOk,j=e.jg;e.jg=null;if(!j.w||s.r+1>=s.et.length){const c=j.w;e.sel.hist.push({ano:s.ano,n:s.n,r:c?"Campeão":`Caiu: ${s.et[s.r].toLowerCase()}`,c:c?1:0});if(c){e.tacas.push({ano:s.ano,k:s.et.length==4?"mundo":"sel",n:s.n,sel:e.nac});e.fama=cl(e.fama+22,0,100)}s.fim=1;const m=s.et.length==4;gala(c?m?22:10:s.r==s.et.length-1?m?10:4:s.r==s.et.length-2?m?4:1:0);return c?2:0}s.r++;return 1};
// ---------- legado: o que conta é taça, gol e história
CQ.legado=()=>{const e=e_(),t=e.tacas,PMA=Object.fromEntries((e.pms||[]).map(x=>[x.ano,1])),spm=(e.pms||[]).reduce((a,x)=>a+globalThis.PREMIOS.peso(x)*.8,0),n=k=>t.filter(x=>k(x.k)).length,s=spm+n(k=>k=="mundo")*60+n(k=>k=="sel")*25+n(k=>k=="mun")*34+n(k=>k=="cl"||k=="li")*28+n(k=>k=="el"||k=="sa")*11+n(k=>k=="co")*8+n(k=>k=="ic")*8+n(k=>/^(sc|sue|rec)/.test(k))*3+n(k=>/1$/.test(k))*12+n(k=>k.startsWith("copa"))*7+n(k=>/2$/.test(k))*4+e.hist.reduce((a,h)=>a+h.pr.reduce((b,x)=>b+(x=="Melhor do mundo"?40:h.ano in PMA?0:12),0)+h.g*.45+h.a*.25+(h.cs||0)*.8*(e.pos=="GOL"?1:0)+Math.max(0,h.o-78)*.9,0),l=[[420,"Imortal","Seu nome virou resposta de quiz e nome de menino."],[260,"Lenda","Tem estátua sua na porta do estádio."],[150,"Ídolo","A torcida canta o seu nome até hoje."],[70,"Craque respeitado","Quem viu, sabe."],[25,"Bom jogador","Carreira honesta, e isso é raro."],[-1,"Operário da bola","Viveu de futebol. Quase ninguém consegue."]].find(x=>s>=x[0]);return{s:Math.round(s),n:l[1],d:l[2],tacas:t.filter(x=>x.k!="base").length,g:e.stat.g,a:e.stat.a,j:e.stat.j,cs:e.stat.cs||0,pico:Math.max(0,...e.hist.map(h=>h.o))}};
// ponte com a vida fora de campo
CQ.elo={so:()=>!!e_().semvida,fama:n=>{const e=e_();e.fama=cl(e.fama+n,0,100)},cresce:(k,n)=>CQ.cresce(k,n),get AT(){return CQ.atr()},sync:()=>sync(),custoTotal:()=>0};CQ.arruma=g=>{const e=g?.eu;if(e){e.vest??=60;e.colV??=[]}return g};
CQ.podeParar=()=>e_().id>=30&&e_().fimAno;CQ.devePara=()=>e_().id>=40;CQ.para=()=>{e_().fase="fim"};
})();
