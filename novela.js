// A novela do dono: o que cada jogador lembra de você, quem é amigo de quem e histórias em capítulos com o seu elenco.
// Só regras e textos, sem tela. Tudo é ficção. Só funciona com time comprado (modo Dono) e o motor vive sem este arquivo.
(function(){const J=globalThis.J,N=globalThis.NOV={},G=()=>J.G(),P=i=>J.P(i),T=t=>J.T(t),K=()=>J.kit;
const est=()=>G().nov??={at:null,fim:[],prox:3,z:0};N.est=est;
// sorteio próprio, pra não mexer na sequência de sorteios da liga
const az=()=>{const s=est();return J.hr("n"+(s.z=(s.z||0)+1),String(G().nid))};
const elenco=()=>J.elenco(G().meu),sb=p=>{const s=J.sobre(p.n);return p.t==G().meu&&elenco().some(q=>q.id!=p.id&&J.sobre(q.n)==s)?p.n[0]+". "+s:s};N.curto=sb;
// junta efeitos iguais: +12 e +6 na mesma linha viram +18
const junta=l=>{const o=[],i={};for(const x of l){const r=/^(.*?) ([+−])(\d+)$/.exec(x[1]);if(!r){if(!o.some(y=>y[1]==x[1]))o.push(x);continue}const v=(r[2]=="+"?1:-1)*r[3];if(i[r[1]]){i[r[1]].v+=v}else{i[r[1]]={v,k:o.length};o.push(x)}}for(const k in i){const{v,k:p}=i[k];o[p]=v?[Math.sign(v),`${k} ${v>0?"+":"−"}${Math.abs(v)}`]:null}return o.filter(Boolean)};

// ---------- memória: até 5 momentos por pessoa, ficam os mais fortes e o mais recente
N.grava=(p,d,t)=>{d=Math.round(d);if(!p||!d||!G().meu)return;const m=p.mem??=[];m.unshift({d,t,a:G().ano,r:G().fase=="temp"?G().rod:0,f:G().fase,m:G().meu});if(m.length>5){let k=1;for(let i=2;i<m.length;i++)if(Math.abs(m[i].d)<Math.abs(m[k].d))k=i;m.splice(k,1)}};
N.quando=m=>{const g=G();if(m.a==g.ano&&m.f=="temp"&&g.fase=="temp"){const n=g.rod-m.r;return n<=0?"agora há pouco":n==1?"há 1 jogo":`há ${n} jogos`}return`${J.anoTxt(m.a)}${m.m!=g.meu?", no "+T(m.m).nome:""}`};
N.rancoroso=p=>J.hr(p.id,"rancor")>.68;
N.jeito=p=>{const e=p.per,o=[{marrento:"Orgulhoso",direto:"Direto",zoeiro:"Brincalhão",calmo:"Sereno"}[e.t]||"Reservado"];if(e.lea>.6)o.push("Leal");else if(e.vit>.65)o.push("Ambicioso");else if(e.din>.65)o.push("De olho no dinheiro");if(N.rancoroso(p))o.push("Rancoroso");return o};

// ---------- laços: de -100 (não se bicam) a 100 (irmãos)
const ch=(a,b)=>[String(a.id),String(b.id)].sort().join("|");
N.laco=(a,b)=>{const k=ch(a,b),base=Math.round((J.hr(k,"laco")-.5)*130)+(a.ment==b.id||b.ment==a.id?45:0)+(a.per.t==b.per.t?(a.per.t=="marrento"?-22:10):0);return Math.max(-100,Math.min(100,base+(G().lac?.[k]||0)))};
N.mexe=(a,b,n)=>{const l=G().lac??={},k=ch(a,b);l[k]=Math.max(-120,Math.min(120,(l[k]||0)+n))};
N.amigos=p=>elenco().filter(q=>q.id!=p.id&&N.laco(p,q)>=38).sort((a,b)=>N.laco(p,b)-N.laco(p,a)).slice(0,3);
N.rivais=p=>elenco().filter(q=>q.id!=p.id&&N.laco(p,q)<=-38).sort((a,b)=>N.laco(p,a)-N.laco(p,b)).slice(0,2);
// a mágoa e a gratidão grandes chegam nos amigos
N.sente=(p,d,t)=>{N.grava(p,d,t);if(p.t!=G().meu)return[];if(d<=-12){const l=N.amigos(p).slice(0,2);l.forEach(q=>K().fx(q,-3,-3));return l}if(d>=12){N.amigos(p).slice(0,2).forEach(q=>K().fx(q,1,2))}return[]};

// ---------- ligações com o motor
const curto=s=>s.length>86?s.slice(0,84).replace(/\s+\S*$/,"")+"…":s;
N.respondeu=(antes,p,op,tipo,fala)=>{for(const q of elenco()){const d=q.conf-(antes[q.id]??q.conf);if(Math.abs(d)<5)continue;N.sente(q,d,q.id==p.id?({cumpriu:"Você cumpriu a palavra e ainda ouviu ele."}[tipo]||`Você disse: “${curto(op)}”`):`Na conversa com ${sb(p)}, você disse: “${curto(op)}”`)}};
N.promessa=(p,ok,x)=>N.sente(p,ok?14:-28,ok?`Você prometeu ${x} e cumpriu.`:`Você prometeu ${x}. Não aconteceu.`);
N.trocou=(dou,ot)=>{for(const p of dou){N.grava(p,-15,`Você trocou ele pro ${T(ot).nome}.`);if(p.o<74)continue;for(const q of elenco().filter(q=>q.t==G().meu&&q.id!=p.id&&N.laco(p,q)>=38).slice(0,3)){K().fx(q,-5,-5);N.grava(q,-5,`Você trocou ${sb(p)}, amigo dele.`)}}};
N.coletiva=(d,fala)=>{if(Math.abs(d)<2)return;for(const p of elenco().slice(0,3))N.grava(p,d,`Na coletiva, você disse: “${curto(fala)}”`)};
N.titulo=()=>elenco().forEach(p=>N.grava(p,12,"Vocês foram campeões juntos."));

// ---------- histórias
// Efeitos de uma resposta: a/b = [confiança, moral] de cada um; g = moral do grupo; t = torcida; c = caixa (mi); n = sua nota; l = laço entre a e b; p = promessa; f = marca pra lembrar no capítulo seguinte
const H=N.H={
bola:{n:"A bola do último lance",r:["O craque","O outro craque"],
 el(e){const[a,b]=e.filter(p=>!p.les);return a&&b&&b.o>=77&&a.o-b.o<=9?[a,b]:null},
 i:{q:"a",t:x=>`${x.jogo} No fim, a bola foi pro ${x.b}. ${x.a} ficou parado na lateral, com a mão levantada, e saiu direto pro ônibus.`,f:{marrento:"Você paga quem pra decidir jogo? Então por que a bola não vem em mim?",direto:"Nos últimos dois minutos a bola tem que ser minha. Preciso saber se você concorda.",zoeiro:"Chefe, acenei tanto pedindo a bola que um cara da arquibancada acenou de volta.",calmo:"Não quero criar caso. Mas eu treino esse lance desde criança."},
  o:[["A bola é sua. Eu falo com o técnico.","Ele ganha moral. O outro vai ficar sabendo",{a:[9,8],b:[-5,-5],f:"lado"},"b1"],["Quem decide jogada é o técnico, não sou eu.","O grupo respeita. Ele engole seco",{a:[-6,-4],g:2},"b1"],["O melhor lance é o que está livre. Confia no time.","Depende do gênio dele",x=>x.A.per.lea>.45?{a:[5,3],l:8}:{a:[-5,-5]},"b1"]]},
 b1:{q:"b",t:x=>x.s.f.lado?`${x.b} leu na Rede que “o dono já escolheu o dele”. Ninguém sabe quem vazou. Ele te espera no estacionamento, com o carro ligado.`:`${x.b} percebeu que ${x.a} parou de passar a bola pra ele. Foram onze minutos sem um passe. Ele contou.`,f:x=>x.s.f.lado?"Só me diz na cara. Eu sou o segundo nesse time?":"Ele tá me congelando em quadra. Todo mundo viu, menos você?",
  o:[["Não tem segundo. Tem dois caras que eu preciso.","Acalma, se ele acreditar",{b:[7,6]},"dois"],["O time é do outro. Seu papel é ajudar.","Honesto e duro. Ele não esquece",{b:[-13,-10],a:[5,4],l:-18,f:"duro"},"racha"],["Janta com ele hoje. Eu pago.","Os dois frente a frente, sem câmera",{b:[4,3],c:-.1,f:"jantar"},"dois"]]},
 dois:{q:"a",t:x=>x.s.f.jantar?`O jantar durou quatro horas. O garçom postou uma foto: os dois desenhando jogada no guardanapo.`:`Faltando 6 segundos, empate. ${x.a} atrai dois marcadores e olha pro lado. ${x.b} está livre.`,f:x=>x.s.f.jantar?"Ele come com a boca aberta. Mas a jogada é boa. Podemos testar?":"Eu podia ter chutado. Passei. Quero que você saiba que eu passei.",
  o:[["Batiza a jogada com o nome dos dois.","A torcida compra a ideia",{a:[6,8],b:[6,8],l:35,t:3},"fimBom"],["Testa. Se der errado, volta ao que era.","Cauteloso. Pode dar certo ou não",{a:[2,2],b:[2,2],l:12},()=>az()<.62?"fimBom":"fimMorno"],["Gostei, mas quero ver isso valendo título.","Cobra dos dois ao mesmo tempo",x=>x.A.per.vit>.5?{a:[5,6],b:[2,3],l:20}:{a:[-3,-4],l:6},x=>x.A.per.vit>.5?"fimBom":"fimMorno"]]},
 racha:{q:"tec",t:x=>`Dois ônibus. ${x.a} vai num, ${x.b} vai no outro, e o vestiário escolheu lado. ${x.tec} fecha a porta da sua sala.`,f:x=>"Eu treino basquete, não separo briga. Ou você resolve, ou eu coloco um dos dois no banco.",
  o:[["Senta os dois na minha sala. Agora.","Última chance de consertar",{a:[1,1],b:[3,3],f:"sala"},()=>az()<.5?"fimMorno":"fimRuim"],["Pode botar no banco quem não passar a bola.","O técnico manda. Os dois sentem",{a:[-7,-8],b:[-5,-6],g:4},"fimMorno"],["Deixa ferver. Craque joga melhor com raiva.","Você está brincando com fogo",{g:-5,l:-30},()=>az()<.25?"fimMorno":"fimRuim"]]},
 fimBom:{fim:"bom",m:"A dupla",t:x=>`A jogada virou marca registrada. Tem criança fazendo no parque com a camisa dos dois. ${x.a} e ${x.b} agora dividem até o armário.`,e:{a:[6,8],b:[6,8],g:4,t:3,l:40}},
 fimMorno:{fim:"neutro",m:"Trégua",t:x=>`Eles não viraram amigos, mas voltaram a se passar a bola. No basquete, às vezes isso basta.`,e:{g:1,l:5}},
 fimRuim:{fim:"ruim",m:"Um dos dois sobra",t:x=>`${x.b} parou de cumprimentar ${x.a}. O agente dele ligou três vezes nesta semana, e não era pra desejar bom dia.`,e:{b:[-10,-14],a:[-3,-5],g:-4,l:-45,quer:"b"}}},

professor:{n:"O professor e o garoto",r:["O veterano","O garoto"],
 el(e){const a=e.filter(p=>p.idade>=31&&p.per.t!="marrento").sort((x,y)=>y.per.lea-x.per.lea)[0]||e.find(p=>p.idade>=31),b=e.filter(p=>p.idade<=22&&p.pt>p.o+2).sort((x,y)=>y.pt-x.pt)[0];return a&&b?[a,b]:null},
 i:{q:"a",t:x=>`Seis da manhã. A luz do ginásio está acesa e tem dois carros na garagem. ${x.b} treina arremesso. ${x.a} pega o rebote e não fala nada.`,f:x=>`Esse menino tem tudo, menos paciência. Me deixa cuidar dele?`,
  o:[["Ele é seu. Ensina tudo o que você sabe.","O garoto cresce mais rápido. O veterano se sente útil",{a:[8,6],b:[5,5],l:30,f:"sim"},"tomou"],["Cuida, mas o técnico precisa saber.","Tudo dentro da regra",{a:[3,2],b:[2,2],l:15,f:"sim"},"tomou"],["Prefiro que cada um cuide do seu jogo.","Menos confusão, menos crescimento",{a:[-7,-5],b:[-3,-3]},"sozinho"]]},
 tomou:{q:"b",t:x=>`Deu certo até demais. ${x.b} está jogando na vaga de ${x.a}, com os truques de ${x.a}. Ontem o veterano entrou só no segundo quarto e aplaudiu do banco.`,f:x=>`Ele me ensinou a tomar o lugar dele. O que eu falo pro cara?`,
  o:[["Agradece em público. Ele merece ouvir.","Emociona o vestiário",{a:[9,9],b:[4,4],l:20,g:3},"fimBom"],["Nada. O esporte é assim.","Frio. O garoto aprende isso também",{a:[-6,-7],b:[2,1],l:-10},"fimMorno"],["Vocês dois vão jogar juntos. Vou pedir isso.","Bonito no papel. O técnico decide",{a:[5,5],b:[3,3],l:15},()=>az()<.7?"fimBom":"fimMorno"]]},
 sozinho:{q:"b",t:x=>`${x.b} errou nove arremessos seguidos e chutou o banco. A imagem correu o país. ${x.a} viu tudo de braços cruzados: você pediu pra cada um cuidar do seu.`,f:{marrento:"Eu não preciso de babá. Preciso de tempo de quadra.",direto:"Tô travado. E ninguém aqui fala comigo.",zoeiro:"O banco começou, chefe. Mas é sério, tô perdido.",calmo:"Eu deito e fico repassando os erros. Não tô dormindo."},
  o:[["Errei. Vou pedir pro veterano te ajudar.","Você volta atrás, e isso pega bem",{b:[8,8],a:[5,4],l:20},"fimBom"],["Todo craque passou por isso. Aguenta.","Pode endurecer ou quebrar",x=>x.B.per.t=="direto"||x.B.per.t=="marrento"?{b:[4,4]}:{b:[-6,-9]},x=>x.B.per.t=="direto"||x.B.per.t=="marrento"?"fimMorno":"fimRuim"],["Contratei uma psicóloga. Ela te espera amanhã.","Custa US$ 1 mi e mostra cuidado",{b:[10,10],c:-1},"fimBom"]]},
 fimBom:{fim:"bom",m:"Passou o bastão",t:x=>`${x.b} deu entrevista com um tênis velho na mão: é de ${x.a}, com uma frase escrita na sola. Ele não quis mostrar o que está escrito.`,e:{a:[5,8],b:[7,8],g:3,l:35,sobe:"b"}},
 fimMorno:{fim:"neutro",m:"Cada um por si",t:x=>`O garoto segue aprendendo, do jeito dele e no tempo dele. Os dois se respeitam de longe.`,e:{}},
 fimRuim:{fim:"ruim",m:"Talento sozinho",t:x=>`${x.b} parou de chegar cedo. As luzes das seis da manhã não acendem mais.`,e:{b:[-9,-12],g:-2}}},

foto:{n:"A foto das 4 da manhã",r:["O da foto"],
 el(e){const a=e.slice(0,9).filter(p=>p.idade<=30&&!p.les).sort((x,y)=>(y.per.t=="zoeiro")-(x.per.t=="zoeiro")||y.o-x.o)[0];return a?[a]:null},
 i:{q:"rep",t:x=>`Uma repórter te liga antes do café. Ela tem uma foto de ${x.a} saindo de uma festa às 4h da manhã, no dia do jogo. Publica ao meio-dia, com ou sem a sua fala.`,f:x=>`Só quero ser justa. O que o dono do ${x.time} tem a dizer?`,
  o:[["Ele é adulto e joga muito. Próxima pergunta.","Você segura a bronca por ele",{a:[10,6],t:-3,f:"def"},"conversa"],["Aqui tem regra. Ele vai ser multado.","Exemplo pro grupo. Ele fica exposto",{a:[-12,-10],g:2,t:2,f:"multa"},"conversa"],["Me dá um dia. Te devo uma notícia melhor.","A repórter cobra depois",{a:[4,2],f:"divida"},"conversa"]]},
 conversa:{q:"a",t:x=>`${x.a} aparece sem avisar. Está de óculos escuros e não é por estilo. ${x.s.f.multa?"Ele joga o recibo da multa na sua mesa.":"Ele demora pra começar a falar."}`,f:x=>x.s.f.multa?"Você nem me perguntou. Era o velório do meu amigo. A festa foi depois, porque ele pediu festa.":x.s.f.def?"Você nem sabia o que era e me defendeu. Era a despedida de um amigo meu que morreu. Ele pediu festa, não choro.":"Obrigado por segurar. Era a despedida de um amigo meu. Ele deixou pedido: nada de choro, só festa.",
  o:[["Por que você não me contou antes?","Abre espaço pra ele falar",{a:[6,6]},"publico"],["Sinto muito. Tira uns dias, o time espera.","Ele fica fora de 2 jogos e nunca esquece",{a:[13,10],les:["a",2]},"fimBom"],["Sinto muito. Mas hoje tem jogo.","Verdade dita na hora errada",{a:[-9,-8]},"fimRuim"]]},
 publico:{q:"a",t:x=>x.s.f.divida?`A repórter ligou: chegou a hora de pagar o favor. Ela quer a história inteira do amigo de ${x.a}.`:`A história do amigo vazou pela metade, e a parte que vazou é a pior. ${x.a} quer falar, mas não sabe se deve.`,f:x=>"Se eu contar, conto do meu jeito. Você senta do meu lado?",
  o:[["Sento. E quem perguntar besteira fala comigo.","Vocês dois, de frente pras câmeras",{a:[12,10],g:4,t:4},"fimBom"],["Melhor soltar uma nota curta.","Seguro. Ninguém se emociona",{a:[1,0]},"fimMorno"],["Isso é assunto seu, não do clube.","Ele vai sozinho",{a:[-11,-9]},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Do lado dele",t:x=>`No jogo seguinte, ${x.a} escreveu um nome na fita do pulso. O ginásio inteiro aplaudiu de pé. Ele procurou você no camarote.`,e:{a:[6,12],g:4,t:4}},
 fimMorno:{fim:"neutro",m:"Assunto encerrado",t:x=>`A foto durou dois dias. ${x.a} voltou a jogar bem e ninguém mais tocou no assunto, nem ele.`,e:{}},
 fimRuim:{fim:"ruim",m:"Ele não vai contar de novo",t:x=>`${x.a} segue treinando, chega na hora e responde “tudo certo”. Só que agora é sempre isso, “tudo certo”.`,e:{a:[-7,-8],g:-2}}},

casa:{n:"A casa longe de casa",r:["Quem está longe"],
 el(e){const a=e.slice(0,10).filter(p=>!p.les).sort((x,y)=>(y.per.lea+J.hr(y.id,"casa"))-(x.per.lea+J.hr(x.id,"casa")))[0];return a?[a]:null},
 i:{q:"a",t:x=>`${x.a} anda errando lance livre, coisa que ele não erra. O roupeiro te conta baixinho: a família não se adaptou a ${x.cid}, e a mulher dele já olha escola em outra cidade.`,f:{marrento:"Quem te falou isso? ...Tá. É verdade. E aí?",direto:"Minha filha chora pra ir à aula. Eu entro em quadra pensando nisso.",zoeiro:"O cachorro se adaptou. Só o cachorro.",calmo:"Eu dou conta. Só não sei por quanto tempo."},
  o:[["Vou resolver escola e casa. Hoje.","Custa US$ 1,5 mi. O clube cuida da família",{a:[12,9],c:-1.5,f:"escola"},"visita"],["Leva a família no próximo jogo. No meu camarote.","De graça e pessoal",{a:[8,7],f:"camarote"},"visita"],["Entendo, mas preciso de você inteiro.","Ele fecha a porta",{a:[-10,-8]},"mala"]]},
 visita:{q:"a",t:x=>x.s.f.escola?`A filha de ${x.a} fez a primeira amiga na escola nova. Ele te manda um vídeo de 3 segundos, sem legenda.`:`A filha de ${x.a} dormiu no seu camarote no terceiro quarto, abraçada no mascote. A mãe dela riu pela primeira vez em meses.`,f:x=>"Elas querem ficar. Mas querem saber se eu vou ficar também. O que eu respondo?",
  o:[["Responde que você não sai daqui.","É uma promessa: não trocar",{a:[12,10],p:["a","naotrocar"]},"fimBom"],["Que eu quero você aqui. Mas não mando no futuro.","Honesto, sem promessa",{a:[4,3]},"fimMorno"],["Isso a gente conversa na renovação.","Ela perguntou de família e ouviu de contrato",{a:[-8,-7]},"mala"]]},
 mala:{q:"a",t:x=>`A mudança já tem data. ${x.a} vai ficar sozinho num apartamento de hotel até o fim da temporada.`,f:x=>"Elas vão na sexta. Eu precisava que você soubesse por mim.",
  o:[["O avião é meu. Você vai toda folga.","Custa US$ 2 mi. Ainda dá tempo",{a:[14,12],c:-2},"fimMorno"],["Sinto muito. Qualquer coisa, me liga.","Todo mundo diz isso",{a:[-2,-3]},"fimRuim"],["Quer que eu procure um time perto delas?","Você abre a porta da troca",{a:[7,4],vit:"a"},"fimTroca"]]},
 fimBom:{fim:"bom",m:"Virou casa",t:x=>`Compraram uma casa com quintal. ${x.a} avisou o agente: não quer ouvir proposta de ninguém.`,e:{a:[8,12],t:2}},
 fimMorno:{fim:"neutro",m:"Um dia de cada vez",t:x=>`Não está resolvido, mas está melhor. O lance livre voltou a cair.`,e:{a:[2,6]}},
 fimRuim:{fim:"ruim",m:"Hotel, quarto 412",t:x=>`${x.a} chega cedo e sai tarde do ginásio. Todo mundo acha que é dedicação.`,e:{a:[-8,-12]}},
 fimTroca:{fim:"neutro",m:"A porta aberta",t:x=>`${x.a} agradeceu com um abraço comprido. O nome dele já circula entre os outros times. Agora a troca depende de você.`,e:{a:[4,2]}}},

vestiario:{n:"O técnico perdeu o vestiário?",r:["O líder do grupo"],
 el(e){const a=e.slice(0,6).filter(p=>!p.les).sort((x,y)=>(y.per.t=="marrento"||y.per.t=="direto")-(x.per.t=="marrento"||x.per.t=="direto")||y.o-x.o)[0];return a?[a]:null},
 i:{q:"a",t:x=>`${x.a} pede cinco minutos e fala em nome de sete jogadores. Ele trouxe uma lista escrita à mão.`,f:x=>`O ${x.tec} não ouve ninguém. A gente treina três horas no dia de jogo. Ou ele muda, ou a gente para de correr por ele.`,
  o:[["Deixa a lista comigo. Vou falar com ele.","Você vira ponte entre os dois lados",{a:[6,5],f:"ponte"},"tecnico"],["Quem escala e treina é ele. Ponto.","Autoridade. O grupo reclama baixo",{a:[-8,-6],g:-3,f:"firme"},"tecnico"],["Quem são os outros seis?","Você quer nomes. Isso assusta",{a:[-10,-7],g:-4,f:"nomes"},"tecnico"]]},
 tecnico:{q:"tec",t:x=>x.s.f.ponte?`${x.tec} lê a lista inteira em silêncio. Ri no item quatro. No item seis, para de rir.`:x.s.f.nomes?`${x.tec} já sabe da reunião e sabe que você pediu nomes. Metade do grupo não olha pra ele, a outra metade não olha pra você.`:`${x.tec} soube da reunião. Agradece o apoio, mas não parece aliviado.`,f:x=>"Eu treino assim há vinte anos. Se for pra trocar meu jeito, me fala agora, não em abril.",
  o:[["Corta o treino do dia do jogo. O resto é seu.","Cada lado cede um pouco",{a:[6,6],g:5},"teste"],["Seu jeito fica. Mas ouve o grupo uma vez por semana.","Conversa de cinco minutos pode mudar tudo",{g:3,a:[2,2]},"teste"],["O próximo mês decide o seu emprego.","Ameaça. Pode acordar ou quebrar",{g:-2,f:"ameaca"},"teste"]]},
 teste:{q:"tec",t:x=>`${x.jogo} Depois da partida, ${x.tec} reuniu todo mundo no meio da quadra. ${x.s.f.ameaca?"Ninguém sabe se era discurso ou despedida.":"Pela primeira vez, quem falou primeiro foram os jogadores."}`,f:x=>`Pedi pra ${x.a} comandar o próximo treino. Quero ver se ele aguenta ser odiado por três horas.`,
  o:[["Genial. Eu vou assistir.","Você apoia os dois ao mesmo tempo",{a:[5,6],g:4},x=>x.s.f.ameaca&&az()<.4?"fimMorno":"fimBom"],["Só não me machuca ninguém.","Leve, de longe",{g:2},()=>az()<.75?"fimBom":"fimMorno"],["Isso é brincadeira? Tem temporada em jogo.","Você corta o clima",{g:-6,a:[-5,-6]},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Três horas odiado",t:x=>`${x.a} saiu do treino sem voz e pediu desculpas ao técnico. A lista virou quadro na parede do vestiário, com os itens riscados.`,e:{a:[6,8],g:7,t:2}},
 fimMorno:{fim:"neutro",m:"Paz armada",t:x=>`Ninguém se ama ali dentro, mas todo mundo voltou a correr. ${x.tec} passou a treinar uma hora a menos.`,e:{g:2}},
 fimRuim:{fim:"ruim",m:"A lista continua",t:x=>`Apareceu uma segunda lista. Essa não veio pra sua mesa: foi direto pra imprensa.`,e:{a:[-6,-8],g:-7,t:-3}}},

camera:{n:"A câmera no vestiário",r:["O rosto da série"],
 el(e){const a=e.slice(0,5).sort((x,y)=>(y.per.t=="zoeiro")-(x.per.t=="zoeiro")||y.o-x.o)[0];return a?[a]:null},
 i:{q:"prod",t:x=>`Uma produtora quer filmar a temporada do ${x.time} por dentro. Pagam US$ 8 milhões. Querem câmera no vestiário, no avião e na sua sala.`,f:x=>`O protagonista seria ${x.a}. E você, claro. Todo mundo quer saber quem manda aí.`,
  o:[["Fechado. Portas abertas.","Entram US$ 8 mi. O grupo perde a privacidade",{c:8,t:4,g:-4,f:"tudo"},"corte"],["Vestiário não. O resto pode.","Entram US$ 4 mi, com limite",{c:4,t:2,g:1,f:"meio"},"corte"],["Não. O que acontece aqui fica aqui.","O elenco adora. O caixa, nem tanto",{g:6,a:[3,3],f:"nao"},"segredo"]]},
 corte:{q:"a",t:x=>`Vazou um trecho do primeiro episódio. Nele, ${x.a} fala mal de um companheiro sem saber que o microfone estava ligado. Já tem 9 milhões de visualizações.`,f:{marrento:"Eu falei mesmo. Mas não era pra ele ouvir por um trailer.",direto:"Falei besteira e vou pedir desculpa. Mas esse corte não pode ir ao ar.",zoeiro:"Pela primeira vez na vida eu queria ter ficado quieto.",calmo:"Eu tô com vergonha. Dá pra tirar isso?"},
  o:[["Ligo pra produtora e tiro do ar. Custe o que custar.","Devolve US$ 3 mi. Ele te deve essa",{a:[12,10],c:-3},"estreia"],["Fica. E você pede desculpa no episódio 2.","Vira história de verdade",x=>x.A.per.t=="marrento"?{a:[-8,-8],t:3}:{a:[3,2],t:4,g:2},"estreia"],["Isso dá audiência. Deixa rolar.","A torcida ri. O vestiário, não",{a:[-13,-11],g:-6,t:5,f:"rolar"},"estreia"]]},
 segredo:{q:"a",t:x=>`A produtora fechou com um rival. ${x.a} leu a notícia em voz alta no vestiário e ganhou aplausos. Agora ele tem uma ideia.`,f:x=>"E se a gente filmasse o nosso? Celular, zero roteiro, só o que o grupo aprovar.",
  o:[["Adorei. Você é o diretor.","De graça e com a cara do grupo",{a:[8,9],g:4,t:4},"fimBom"],["Pode, mas eu vejo antes de postar.","Seguro, com menos graça",{a:[2,2],t:2},"fimMorno"],["Foco no basquete, gente.","Balde de água fria",{a:[-6,-7],g:-2},"fimMorno"]]},
 estreia:{q:"prod",t:x=>`Noite de estreia. O episódio termina com uma cena sua, sozinho no ginásio vazio, falando ao telefone. Você não lembrava que tinha câmera ali.`,f:x=>"É a melhor cena da série. Mas é a sua vida. Você decide.",
  o:[["Deixa. É quem eu sou.","A torcida te conhece melhor",{t:6,n:2,g:2},x=>x.s.f.rolar?"fimMorno":"fimBom"],["Tira. Isso é meu.","Ninguém fica sabendo",{},x=>x.s.f.rolar?"fimRuim":"fimMorno"],["Se expõe o grupo, expõe a mim também.","O vestiário nota",{g:7,t:3,a:[5,5]},"fimBom"]]},
 fimBom:{fim:"bom",m:"Sucesso de público",t:x=>`Tem gente em outro país usando a camisa do ${x.time} sem saber as regras do basquete. ${x.a} dá autógrafo até pra juiz.`,e:{a:[4,6],t:6,g:3,c:3}},
 fimMorno:{fim:"neutro",m:"Uma temporada só",t:x=>`Teve gente que viu, teve gente que gostou. Semana que vem a internet já está falando de outra coisa.`,e:{t:1}},
 fimRuim:{fim:"ruim",m:"Cancelado",t:x=>`A série acabou no terceiro episódio. O vestiário comemorou mais do que na última vitória.`,e:{t:-3,g:-3}}},

adeus:{n:"O último ano",r:["O veterano"],
 el(e){const a=e.filter(p=>p.idade>=34).sort((x,y)=>y.idade-x.idade||y.o-x.o)[0];return a?[a]:null},
 i:{q:"a",t:x=>`${x.a}, ${x.A.idade} anos, fecha a porta com cuidado. Tem gelo nos dois joelhos e um sorriso que não combina com o gelo.`,f:{marrento:"Esse é meu último ano. E eu não quero despedida de coitado.",direto:"É meu último ano. Você é o primeiro a saber.",zoeiro:"Meu joelho pediu demissão. Eu ainda tô negociando.",calmo:"Acho que é a última temporada. Queria terminar bem."},
  o:[["Vamos fazer a maior despedida que essa liga já viu.","Festa em cada cidade. A torcida ama",{a:[9,9],t:4,f:"festa"},"turne"],["Seu segredo tá guardado comigo.","Só vocês dois sabem",{a:[11,8],f:"segredo"},"turne"],["Ainda dá pra jogar mais dois anos.","Elogio ou pressão? Ele decide",x=>x.A.per.vit>.55?{a:[5,6]}:{a:[-5,-4]},"turne"]]},
 turne:{q:"a",t:x=>x.s.f.segredo?`Alguém descobriu. Um repórter perguntou na saída da quadra e ${x.a} negou tão mal que confirmou.`:`Em todo ginásio ele ganha um presente. Já são três cadeiras de balanço. ${x.a} deu uma pro técnico.`,f:x=>"Meu corpo aguenta um jogo grande. Um só. Qual você quer que seja?",
  o:[["O próximo aqui em casa, com sua família na quadra.","Garantido e emocionante",{a:[8,10],t:4},"fimBom"],["O mais difícil do calendário.","Ele adora desafio. O joelho, menos",{a:[7,8],les:["a",3]},()=>az()<.6?"fimBom":"fimMorno"],["Descansa. Preciso de você nos playoffs.","Frio e lógico",{a:[-5,-3]},"fimMorno"]]},
 fimBom:{fim:"bom",m:"De pé, todo mundo",t:x=>`${x.a} saiu com 2 minutos no relógio e o jogo parou. O adversário aplaudiu. Ele beijou a quadra, reclamou que estava suja e foi abraçar você.`,e:{a:[6,14],g:6,t:7,n:2}},
 fimMorno:{fim:"neutro",m:"Sem música",t:x=>`Não teve grande noite. Teve um veterano ensinando um garoto a amarrar a tornozeleira. Talvez fosse isso mesmo que ele queria.`,e:{a:[2,4],g:2}}},

reserva:{n:"O último do banco",r:["O último do banco","O dono da vaga"],
 el(e){const l=e.filter(p=>!p.les),b=l.slice(9).filter(p=>p.idade<=29).sort((x,y)=>y.o-x.o)[0],a=l.slice(1,6).find(p=>b&&p.pos==b.pos)||l[3];return a&&b?[b,a]:null},
 i:{q:"a",t:x=>`${x.a} jogou 40 segundos nos últimos cinco jogos. Mesmo assim é quem mais grita no banco. O vídeo dele comemorando uma cesta alheia virou febre.`,f:x=>`Chefe, tem camisa minha pra vender na loja? Meu tio procurou e não achou.`,
  o:[["Vai ter amanhã. E a primeira é do seu tio.","Barato e carinhoso",{a:[12,10],t:3,g:2},"entra"],["Te dou coisa melhor: vou pedir uns minutos pra você.","O titular da posição vai notar",{a:[10,10],b:[-4,-4],f:"min"},"entra"],["Seu trabalho é jogar, não vender camisa.","Ele murcha",{a:[-10,-12],g:-3},"entra"]]},
 entra:{q:"b",t:x=>`Três caras com falta demais. ${x.tec} olha pro banco e só sobra ${x.a}. Ele entra, erra o primeiro, erra o segundo e acerta os quatro seguintes. O ginásio grita o nome dele.`,f:x=>x.s.f.min?`Bonita a história. Mas a vaga é minha, né? Você já andou pedindo minutos pra ele.`:`Que noite dele. Só quero saber se muda alguma coisa pra mim.`,
  o:[["Nada muda. Mas ele ganhou um lugar na fila.","Justo com os dois",{b:[4,3],a:[5,5],l:8},"fimBom"],["Quem joga melhor, joga mais.","Disputa aberta",x=>x.B.per.vit>.5?{b:[3,4],a:[6,8]}:{b:[-8,-8],a:[6,8]},()=>az()<.6?"fimBom":"fimMorno"],["Foi uma noite. Amanhã volta ao normal.","Você apaga o fogo dos dois",{b:[5,4],a:[-9,-10],t:-2},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Camisa esgotada",t:x=>`A camisa de ${x.a} esgotou em um dia. O tio comprou onze. Ele segue no banco, gritando igual, só que agora a torcida grita com ele.`,e:{a:[8,12],g:5,t:4,l:12,sobe:"a"}},
 fimMorno:{fim:"neutro",m:"Quarenta segundos",t:x=>`${x.a} voltou pro fim do banco. Quando perguntam daquela noite, ele mostra a tela do celular: é a foto do placar.`,e:{a:[1,2]}}},

fachada:{n:"O nome na fachada",r:["O rosto do time"],
 el(e){const a=e.find(p=>!p.les);return a?[a]:null},
 i:{q:"pat",t:x=>`Uma fábrica de colchões oferece US$ 10 milhões pra colocar o nome na sua arena. A maquete tem um travesseiro de nove metros em cima da porta.`,f:x=>`E ${x.a} deitado nele, claro. De pijama.`,
  o:[["Fechado, com travesseiro e tudo.","Entram US$ 10 mi. A torcida vai comentar",{c:10,t:-6,f:"tudo"},"pijama"],["O nome sim. O travesseiro, nunca.","Entram US$ 6 mi, com alguma dignidade",{c:6,t:-2,f:"nome"},"pijama"],["Essa arena não está à venda.","Bonito e caro",{t:5,n:1,f:"nao"},"vigilia"]]},
 pijama:{q:"a",t:x=>`${x.a} recebeu o roteiro do comercial. Ele acorda, boceja, enterra e volta a dormir. ${x.s.f.tudo?"O pijama tem o rosto do dono da fábrica.":"O pijama, pelo menos, é liso."}`,f:{marrento:"Eu não bocejo. Eu não sei bocejar. Nunca aprendi.",direto:"Ninguém me perguntou se eu queria. Você podia ter perguntado.",zoeiro:"Topo se o travesseiro for meu depois. Durmo mal, chefe.",calmo:"Eu faço, se for importante. Mas é importante?"},
  o:[["Eu apareço no comercial com você. De pijama.","Vergonha dividida é meia vergonha",{a:[11,9],t:4,g:3},"fimBom"],["Você decide. Se não quiser, eu seguro.","Pode custar US$ 2 mi",{a:[9,6],c:-2},()=>az()<.6?"fimBom":"fimMorno"],["Está no contrato. Boa noite.","Ele filma sem dormir",{a:[-11,-10]},"fimRuim"]]},
 vigilia:{q:"pat",t:x=>`O fabricante não desistiu. Mandou cem colchões pra praça da arena, com lençol e tudo, e a torcida resolveu dormir ali na véspera do jogo.`,f:x=>"Eu não planejei isso. Mas olha que cena. Tem uma senhora de touca.",
  o:[["Levar o time pra dar boa noite.","Quatro mil pessoas de meia",{t:7,g:4,a:[5,6]},"fimBom"],["Doar os colchões pra quem precisa, juntos.","Ele topa na hora",{t:5,n:3},"fimBom"],["Chamar a guarda pra tirar tudo.","Alguém filma a senhora de touca",{t:-7},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Bons sonhos",t:x=>`A torcida criou um canto de ninar pro adversário perder o fôlego no último quarto. ${x.a} rege do banco, com uma almofada.`,e:{a:[5,7],t:5,g:3,c:1}},
 fimMorno:{fim:"neutro",m:"Boneco de papelão",t:x=>`Filmaram com um boneco de papelão no lugar dele. Ficou mais expressivo do que o esperado. Tem fã-clube.`,e:{t:1}},
 fimRuim:{fim:"ruim",m:"Pesadelo",t:x=>`O assunto virou piada em três fusos horários. A torcida rival joga travesseiro na quadra toda vez que vocês visitam.`,e:{t:-5,a:[-5,-6]}}},

estatua:{n:"A estátua",r:["O homenageado"],
 el(e){const a=e.slice(0,7).sort((x,y)=>y.idade-x.idade)[0];return a?[a]:null},
 i:{q:"pre",t:x=>`O prefeito quer uma estátua de ${x.a} na praça principal. Já mandou fazer. Ele puxa o pano, orgulhoso, e a sala fica em silêncio.`,f:x=>"O escultor é meu cunhado. Ficou igual, não ficou?",
  o:[["Prefeito, esse aí é um cavalo.","Alguém tinha que dizer",{t:3,n:1,f:"verdade"},"praca"],["Paga US$ 1 mi por outro escultor.","Discreto. O cunhado vai saber",{c:-1,a:[4,3],f:"outro"},"praca"],["Ficou igualzinho.","Você evita olhar pro nariz",{n:-1},"praca"]]},
 praca:{q:"a",t:x=>`${x.s.f.outro?`A nova ficou boa, mas a primeira já estava na praça, e a cidade se apegou a ela.`:x.s.f.verdade?`O prefeito não falou com você por uma semana. A estátua foi pra praça assim mesmo.`:`Inauguração, com banda e criança chorando.`} ${x.a} foi ver de madrugada, de capuz, e te ligou de lá.`,f:{marrento:"Meu nariz é assim? Fala a verdade. De perfil também?",direto:"É horrível. Tem uma fila de gente tirando foto. Não sei o que eu sinto.",zoeiro:"Chefe, eu sou lindo. Dá até pra montar em cima.",calmo:"Meu pai veio ver. Ele chorou. Acho que foi de emoção."},
  o:[["Tô indo aí. Quero uma foto com vocês dois.","Três da manhã, dois malucos numa praça",{a:[13,12],t:3},"fimBom"],["Vira amuleto: quem passa a mão no nariz tem sorte.","A cidade acredita em qualquer coisa",{a:[6,7],t:6},"fimBom"],["Amanhã eu mando tirar.","Tem abaixo-assinado contra",{a:[-3,-2],t:-6},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Nariz polido",t:x=>`O nariz já está brilhando de tanta mão. ${x.a} passa lá antes de todo jogo em casa e diz que o cavalo é ele, com muito orgulho.`,e:{a:[7,10],t:6,g:3}},
 fimMorno:{fim:"neutro",m:"Depósito municipal",t:x=>`A estátua está num depósito, coberta. O vigia de lá jura que ela mudou de posição. ${x.a} paga pra não saber.`,e:{t:-1}}},

rixa:{n:"Os dois que não se falam",r:["Um lado","O outro lado"],
 el(e){const l=e.slice(0,11).filter(p=>!p.les);let m=null,v=-28;for(let i=0;i<l.length;i++)for(let k=i+1;k<l.length;k++){const n=N.laco(l[i],l[k]);if(n<v){v=n;m=[l[i],l[k]]}}return m},
 i:{q:"tec",t:x=>`${x.a} e ${x.b} não se falam há um mês. Usam o massagista de tradutor. Ontem ele traduziu um palavrão e pediu aumento.`,f:x=>"Ninguém lembra como começou. Eu perguntei. Eles também não lembram.",
  o:[["Tranca os dois no elevador do clube.","Vinte minutos de defeito técnico",{l:15,a:[-3,1],b:[-3,1],f:"elevador"},"origem"],["Aumento pro massagista e uma conversa com cada um.","Custa US$ 0,2 mi",{c:-.2,l:10,a:[4,3],b:[4,3]},"origem"],["Dois adultos. Eles que se entendam.","O massagista suspira",{l:-15,g:-3},"origem"]]},
 origem:{q:"b",t:x=>`${x.s.f.elevador?"No minuto dezoito, dentro do elevador, um deles lembrou.":"Foi o massagista quem descobriu."} Era por causa de uma vaga de garagem. ${x.a} parou no lugar de ${x.b} no dia em que o pai dele veio ver o jogo, e o velho teve que andar na chuva.`,f:x=>"Meu pai nem ligou. Quem ligou fui eu. E ele nunca pediu desculpa, porque nunca soube.",
  o:[["Conta pra ele. Exatamente assim.","Ele vai ficar branco",{b:[8,7],a:[3,1],l:40},"fimBom"],["Duas vagas novas, com o nome de cada um.","Lado a lado. Bem lado a lado",{a:[4,4],b:[5,5],l:22},()=>az()<.7?"fimBom":"fimMorno"],["Tudo isso por uma vaga?","Você resumiu. E piorou",{b:[-11,-9],l:-20},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Guarda-chuva",t:x=>`${x.a} comprou um guarda-chuva enorme e foi buscar o pai de ${x.b} no carro. Não estava chovendo. O velho adorou.`,e:{a:[6,8],b:[8,10],l:45,g:5}},
 fimMorno:{fim:"neutro",m:"Bom dia seco",t:x=>`Eles dizem “bom dia”. Só isso, e só de manhã. O massagista manteve o aumento.`,e:{l:10,g:1}},
 fimRuim:{fim:"ruim",m:"Tradutor de férias",t:x=>`O massagista pediu férias. Agora os dois mandam recado por bilhete, e alguém anda corrigindo a gramática de caneta vermelha.`,e:{a:[-4,-6],b:[-6,-8],l:-35,g:-4}}},

dupla:{n:"Os inseparáveis",r:["Um","O irmão que ele escolheu"],
 el(e){const l=e.slice(0,10);let m=null,v=34;for(let i=0;i<l.length;i++)for(let k=i+1;k<l.length;k++){const n=N.laco(l[i],l[k]);if(n>v){v=n;m=[l[i],l[k]]}}return m},
 i:{q:"a",t:x=>`${x.a} e ${x.b} moram no mesmo prédio, vão no mesmo carro e pedem o mesmo sanduíche. Saiu um boato de troca envolvendo só um deles. Os dois vieram juntos.`,f:x=>"A gente não quer saber de quem é o boato. Quer saber se é verdade.",
  o:[["Mentira. E, se um dia mudar, vocês ouvem de mim.","Uma palavra que vai ser cobrada",{a:[9,8],b:[9,8],l:10,f:"disse"},"oferta"],["Nesse negócio ninguém é inseparável.","Verdade fria",{a:[-7,-6],b:[-7,-6],f:"frio"},"oferta"],["Quem contou isso pra vocês?","Os dois se olham",{a:[-3,-3],b:[-3,-3]},"oferta"]]},
 oferta:{q:"b",t:x=>`${x.s.f.disse?"Uma semana depois, a proposta chegou de verdade, por ele.":"O boato cresceu. Já tem camisa montada na internet."} ${x.b} apareceu sozinho desta vez, sem o amigo e sem o sanduíche.`,f:x=>`Se for pra ir um de nós, manda eu. O ${x.a} acabou de comprar o apartamento. Só não conta que eu pedi.`,
  o:[["Não vai ninguém. Pode devolver esse heroísmo.","Ele solta o ar que prendia há dias",{b:[13,11],a:[4,4],l:15},"fimBom"],["Conto, sim. Ele precisa saber o amigo que tem.","Quebra o segredo por um bom motivo",{b:[-3,2],a:[9,9],l:25},"fimBom"],["Vou pensar na sua oferta.","Ele não era uma oferta",{b:[-13,-12],a:[-4,-4]},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Dois sanduíches",t:x=>`A lanchonete batizou o sanduíche com o nome dos dois. Vem cortado ao meio, e a graça é que ninguém pode comer sozinho.`,e:{a:[7,9],b:[7,9],l:25,g:4,t:3}},
 fimRuim:{fim:"ruim",m:"Um banco vazio no carro",t:x=>`Eles continuam indo no mesmo carro. O agente dos dois agora também é o mesmo, e anda ligando muito.`,e:{a:[-7,-8],b:[-9,-10],g:-4}}},

boletim:{n:"O boletim médico",r:["O machucado"],
 el(e){const a=e.filter(p=>p.les>=7).sort((x,y)=>y.o-x.o)[0];return a?[a]:null},
 i:{q:"a",t:x=>`${x.a} está machucado e vendo jogo pela TV da fisioterapia. Contou quarenta e dois furos no teto. O médico diz uma data, ele diz outra, bem mais cedo.`,f:{marrento:"Médico não entende de mim. Eu volto semana que vem.",direto:"Eu tô com medo de esquecerem que eu existo.",zoeiro:"Já sei o nome de todos os furos do teto. O 17 é meu amigo.",calmo:"O pior é a hora do jogo. O corpo levanta sozinho."},
  o:[["Sua vaga está guardada. Leva o tempo que precisar.","Ele precisava ouvir isso de alguém",{a:[12,11],f:"calma"},"banco"],["Vem comentar o jogo comigo no camarote.","Um machucado com muita opinião",{a:[9,10],f:"camarote"},"banco"],["Quanto antes voltar, melhor pra todo mundo.","Ele ouve só a primeira parte",{a:[-5,-4],f:"pressa"},"banco"]]},
 banco:{q:"a",t:x=>x.s.f.camarote?`Ele anotou nove coisas no guardanapo do camarote. O técnico usou duas, e as duas deram certo. Agora ele quer uma credencial.`:x.s.f.pressa?`Pegaram ${x.a} treinando escondido às onze da noite, com a luz do celular. O tornozelo já mostrou o que achou disso.`:`A torcida estendeu uma faixa com o nome dele. ${x.a} viu pela TV e mandou uma foto pra você: a faixa estava com erro de ortografia.`,f:x=>x.s.f.pressa?"Eu não aguento ficar parado. Você que falou pra voltar logo.":"Eu achava que só servia pra jogar. Tô vendo umas coisas daqui de fora.",
  o:[["Fica de auxiliar até sarar. Com prancheta.","Ele já tinha comprado a prancheta",{a:[11,11],g:4},"fimBom"],["Uma semana em casa, com a família. Sem basquete.","Ele reclama no carro. Dorme na chegada",{a:[8,9]},"fimBom"],["Toma uma injeção e joga.","O médico larga a caneta na mesa",{a:[-12,-10],g:-4,les:["a",4]},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Furo 17",t:x=>`${x.a} voltou enxergando o jogo de outro jeito. Na primeira cesta, apontou pro teto do ginásio. Só a fisioterapia entendeu.`,e:{a:[8,12],g:4,t:3}},
 fimRuim:{fim:"ruim",m:"Pressa",t:x=>`A volta ficou mais longe do que estava. O médico agora manda tudo por escrito, com cópia pro advogado.`,e:{a:[-8,-10],t:-3,g:-3}}},

restaurante:{n:"O restaurante",r:["O chef"],
 el(e){const a=e.slice(0,11).filter(p=>!p.les).sort((x,y)=>(y.per.din||0)-(x.per.din||0))[0];return a?[a]:null},
 i:{q:"a",t:x=>`${x.a} abriu um restaurante e quer que você seja o primeiro cliente. A luz é linda. A comida chega. Você mastiga por um bom tempo.`,f:x=>"É receita da minha avó. Quer dizer, é o que eu lembro da receita.",
  o:[["Está horrível. Chama a sua avó.","Você arriscou a amizade pela verdade",{a:[4,2],f:"verdade"},"critico"],["Interessante. Bem interessante.","Ele não é bobo",{a:[2,1]},"critico"],["O melhor que eu já comi!","Ele manda trazer mais",{a:[9,8],f:"mentiu"},"critico"]]},
 critico:{q:"a",t:x=>x.s.f.verdade?`A avó veio de longe, provou, tirou o avental dele e assumiu o fogão. Hoje vem um crítico famoso, e ela não sabe o que é um crítico.`:x.s.f.mentiu?`Animado com o seu elogio, ele abriu mais dois. Um crítico escreveu uma palavra só: “coragem”.`:`O restaurante vive vazio. ${x.a} chega atrasado ao treino com cheiro de alho e contas no bolso.`,f:x=>x.s.f.verdade?"Você vem? Ela perguntou se o patrão come direito.":"Você sabia que era ruim, não sabia?",
  o:[["Levo o time inteiro hoje.","Quinze gigantes com fome salvam qualquer noite",{a:[10,10],g:5},x=>x.s.f.mentiu?"fimMorno":"fimBom"],["Sabia. E agora vou te ajudar a consertar.","Custa US$ 0,5 mi e um cozinheiro",{a:[9,8],c:-.5},"fimBom"],["Fecha isso e volta pro basquete.","Ele guarda o avental na gaveta do vestiário",{a:[-10,-11]},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Mesa da avó",t:x=>`A fila dobra a esquina. A avó de ${x.a} manda em todo mundo, incluindo você. O prato da casa leva o seu nome e é o mais apimentado.`,e:{a:[7,10],g:4,t:3,c:.5}},
 fimMorno:{fim:"neutro",m:"Só no almoço",t:x=>`Sobrou um restaurante dos três, que abre só no almoço. O sanduíche é honesto. ${x.a} também ficou mais.`,e:{a:[2,4]}},
 fimRuim:{fim:"ruim",m:"Passa-se o ponto",t:x=>`A placa diz “passa-se o ponto”. ${x.a} faz o caminho mais longo pra não ver. Dá pra notar no treino.`,e:{a:[-6,-10]}}},

mascote:{n:"O mascote pediu demissão",r:["O substituto"],
 el(e){const a=e.slice(5).filter(p=>!p.les).sort((x,y)=>(y.per.t=="zoeiro")-(x.per.t=="zoeiro"))[0];return a?[a]:null},
 i:{q:"mas",t:x=>`O mascote entra na sua sala, tira a cabeça e senta. Por baixo tem um senhor de sessenta anos, suado, com uma carta na mão. São vinte e um anos de cambalhota.`,f:x=>"Uma criança me chutou ontem. Não foi a primeira. Foi a última.",
  o:[["Um mês de folga e um aumento. A gente te espera.","Custa US$ 0,3 mi",{c:-.3,t:2,f:"folga"},"vazio"],["Quem você queria que usasse essa cabeça?","Ele já pensou nisso",{n:1,g:2,f:"escolhe"},"vazio"],["Tem fila de gente querendo a vaga.","Ele deixa a cabeça na sua mesa",{t:-4},"vazio"]]},
 vazio:{q:"a",t:x=>`Dia de jogo, fantasia vazia. ${x.s.f.escolhe?`O senhor escolheu ${x.a}, que está machucando as costas pra caber ali dentro.`:`${x.a} avisou que não ia ser relacionado e apareceu dentro da fantasia. Os pés ficaram de fora.`}`,f:x=>"Chefe, aqui dentro é muito quente. Eu respeito demais aquele homem.",
  o:[["Entra comigo no intervalo. Eu quero sentir também.","O dono numa fantasia de sessenta quilos",{a:[10,12],t:6,n:2},"fimBom"],["Traz o senhor pra ver. Ele tem que ver isso.","Ele chegou antes de o jogo começar",{a:[8,9],t:4,g:3},"fimBom"],["Sai daí antes que alguém filme.","Já filmaram",{a:[-6,-8],t:-2},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Vinte e dois anos",t:x=>`O senhor voltou, com um ventilador costurado por dentro e um segurança só pra crianças. ${x.a} faz a cambalhota final. Ainda não acertou nenhuma.`,e:{a:[6,9],t:6,g:4}},
 fimMorno:{fim:"neutro",m:"Cabeça na prateleira",t:x=>`A cabeça ficou na prateleira da sua sala. À noite, com a luz apagada, ela parece decepcionada com você.`,e:{t:-2}}},

ingresso:{n:"O setor mais barato",r:["O preferido da torcida"],
 el(e){const a=e.slice(0,12).filter(p=>!p.les).sort((x,y)=>(y.per.lea||0)-(x.per.lea||0))[0];return a?[a]:null},
 i:{q:"tor",t:x=>`A líder da torcida te esperou no estacionamento com uma pasta. Ela tem um gráfico: o ingresso mais barato dobrou de preço em quatro anos. O barulho caiu pela metade.`,f:x=>"Quem grita está ficando do lado de fora. O senhor já ouviu o silêncio do terceiro quarto?",
  o:[["O setor de cima volta ao preço antigo.","Custa US$ 3 mi por temporada",{c:-3,t:9,f:"baixou"},"cartaz"],["Mil ingressos populares por jogo.","Custa US$ 1 mi. Vai ter fila",{c:-1,t:5,f:"mil"},"cartaz"],["Time caro custa caro.","Ela fecha a pasta",{t:-7,c:2},"cartaz"]]},
 cartaz:{q:"a",t:x=>x.s.f.baixou||x.s.f.mil?`O setor de cima lotou e balança. ${x.a} subiu lá depois do jogo, de uniforme, e ficou uma hora. Desceu sem a camisa e sem o tênis.`:`Metade do setor de cima ficou de costas pra quadra o primeiro quarto inteiro. ${x.a} viu e não conseguiu jogar direito.`,f:x=>x.s.f.baixou||x.s.f.mil?"Lá de cima a gente é pequenininho. Eles gritam mesmo assim. Eu queria fazer alguma coisa.":"Minha família sentava ali em cima, no meu primeiro ano. Eles não iam conseguir pagar hoje.",
  o:[["Um treino aberto por mês. E você apresenta.","De graça, com microfone na mão",{a:[8,9],t:6},"fimBom"],["Eu dobro cada ingresso que os jogadores pagarem.","Custa US$ 0,5 mi",{c:-.5,a:[9,8],t:5,g:3},"fimBom"],["Cuida da bola que eu cuido do preço.","Ele devolve o olhar",{a:[-9,-8],t:-3},"fimRuim"]]},
 fimBom:{fim:"bom",m:"O barulho voltou",t:x=>`Mediram o ginásio no último jogo: mais alto que um avião decolando. A líder te mandou o gráfico novo, com um coração desenhado no pico.`,e:{t:8,a:[5,7],g:4,n:2}},
 fimRuim:{fim:"ruim",m:"Silêncio no terceiro quarto",t:x=>`Dá pra ouvir o tênis raspando no chão. O adversário comentou na entrevista que adora jogar aí.`,e:{t:-7,g:-4,n:-2}}},

pai:{n:"O pai do garoto",r:["O garoto"],
 el(e){const a=e.filter(p=>p.idade<=23&&!p.les).sort((x,y)=>y.pt-x.pt)[0];return a?[a]:null},
 i:{q:"pai",t:x=>`O pai de ${x.a} te liga todo dia. Hoje veio pessoalmente, com uma lista: mais minutos, outra posição e uma vaga coberta pra ele.`,f:x=>"Eu treinei esse menino no quintal por quinze anos. Ninguém conhece ele melhor.",
  o:[["Senta. O que ele fazia no quintal que não faz aqui?","A pergunta desarma o homem",{a:[4,3],f:"ouviu"},"filho"],["O senhor fala comigo. Com o técnico, não.","Limite dado com educação",{g:2,f:"limite"},"filho"],["Aqui o senhor é visitante.","Ele saiu batendo a porta coberta",{a:[-7,-6],f:"brigou"},"filho"]]},
 filho:{q:"a",t:x=>`${x.s.f.brigou?"O pai contou tudo na Rede, em nove partes.":x.s.f.ouviu?"O pai falou por duas horas e desenhou o quintal inteiro.":"O pai parou de ligar pra você e passou a ligar pro filho no intervalo dos jogos."} ${x.a} está na sua porta, com o celular desligado na mão.`,f:{marrento:"Eu sei me defender sozinho. Dele também.",direto:"Eu amo ele. Mas queria jogar um jogo sem ouvir a voz dele.",zoeiro:"Meu pai já escalou o seu time, o do rival e o da minha irmã.",calmo:"Ele largou o emprego por mim. Como é que eu falo pra ele parar?"},
  o:[["Fala do jeito que você falou pra mim. Eu fico junto.","Três cadeiras e um copo d'água",{a:[13,11]},"fimBom"],["Dou um trabalho pro seu pai na escolinha do clube.","Custa US$ 0,2 mi e muda o assunto",{a:[9,9],c:-.2},()=>az()<.75?"fimBom":"fimMorno"],["Isso é problema de família.","E ele tinha te trazido o problema",{a:[-10,-9]},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Pai de arquibancada",t:x=>`O pai de ${x.a} agora senta na fileira doze, com pipoca. No último jogo ele não gritou nenhuma instrução. Só o nome do filho.`,e:{a:[8,12],g:2,sobe:"a"}},
 fimMorno:{fim:"neutro",m:"Trinta alunos",t:x=>`A escolinha tem trinta alunos e trinta pais. O pai de ${x.a} te ligou ontem pra reclamar dos pais.`,e:{a:[3,4]}},
 fimRuim:{fim:"ruim",m:"Ligação no intervalo",t:x=>`O telefone toca em todo intervalo. ${x.a} atende no banheiro, com a torneira aberta, e volta menor.`,e:{a:[-8,-11]}}},

aviao:{n:"O avião quebrou",r:["O porta-voz"],
 el(e){const a=e.slice(0,8).filter(p=>!p.les).sort((x,y)=>(y.per.t=="direto")-(x.per.t=="direto"))[0];return a?[a]:null},
 i:{q:"a",t:x=>`O avião do time quebrou de novo. Vocês têm nove horas até o próximo jogo e oito horas de estrada. ${x.a} liga da pista, com vento no telefone.`,f:x=>"O piloto falou “deve dar”. Eu não gosto de “deve” quando o assunto é avião.",
  o:[["Alugo outro agora.","Custa US$ 1,5 mi e chega a tempo",{c:-1.5,a:[8,8],g:5,f:"alugou"},"estrada"],["Ônibus. E eu vou junto.","Oito horas com você no banco da frente",{a:[7,5],g:4,f:"onibus"},"estrada"],["Se o piloto falou que dá, dá.","O silêncio na linha é comprido",{a:[-13,-12],g:-6,f:"voou"},"estrada"]]},
 estrada:{q:"a",t:x=>x.s.f.onibus?`Hora seis. O ônibus parou num posto, o time comeu coxinha e alguém achou um violão. O motorista pediu pra vocês nunca mais consertarem o avião.`:x.s.f.alugou?`O avião alugado era de um cantor sertanejo e tem um lustre. O time chegou descansado. Agora o grupo quer saber do próximo voo.`:`O avião chegou, tremendo. Dois jogadores desceram e beijaram o chão. ${x.a} desceu por último e veio direto falar com você.`,f:x=>x.s.f.onibus?"A gente podia ir de ônibus nas viagens curtas. Fala sério. Olha a cara deles.":"A gente passa mais tempo no ar do que em casa. Precisa ser um avião em que a minha mãe deixe eu entrar.",
  o:[["Troco a companhia aérea. Hoje.","Custa US$ 3 mi. Ninguém mais reza na decolagem",{c:-3,g:9,a:[8,8]},"fimBom"],["Viagem curta de ônibus, longa em avião bom.","Custa US$ 1 mi e agrada quase todos",{c:-1,g:6,a:[6,6]},"fimBom"],["Avião é seguro. É estatística.","Ninguém ali fez estatística",{g:-7,a:[-9,-8]},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Poltrona 14",t:x=>`O grupo pintou o nome de cada um nas poltronas. A sua está na última fila, ao lado do banheiro. Disseram que é brincadeira. Você ainda viaja nela.`,e:{g:6,a:[5,7]}},
 fimRuim:{fim:"ruim",m:"Deve dar",t:x=>`“Deve dar” virou o bordão do vestiário. Usam pra lesão, pra contrato e pra você.`,e:{g:-6,a:[-6,-6]}}},

boato:{n:"O boato da mudança",r:["Quem criou raiz"],
 el(e){const a=e.slice(0,10).filter(p=>!p.les).sort((x,y)=>y.per.lea-x.per.lea||y.idade-x.idade)[0];return a?[a]:null},
 i:{q:"rep",t:x=>`Alguém te viu tomando café com um empresário de outra cidade. Às dez da manhã já era notícia: o ${x.time} vai embora de ${x.cid}. Você só estava tomando café.`,f:x=>"É verdade que o senhor já escolheu o terreno?",
  o:[["O único terreno que eu conheço é este aqui.","Claro e curto",{t:5,n:1,f:"negou"},"faixa"],["Não comento boato.","A cidade ouve um “sim”",{t:-6,g:-2,f:"mudo"},"faixa"],["Toda cidade tem que merecer o time.","Isso vai voltar pra você numa faixa",{t:-11,n:-2,f:"ameaca"},"faixa"]]},
 faixa:{q:"a",t:x=>`${x.s.f.negou?"Metade da cidade acreditou. A outra metade veio pra porta da arena conferir.":x.s.f.ameaca?"A sua frase está numa faixa de quarenta metros, na porta da arena.":"Tem uma vigília na porta da arena, com vela e tudo."} ${x.a} atravessou a multidão a pé pra chegar na sua sala.`,f:x=>"Meu filho nasceu aqui. Eu paguei o jazigo aqui, chefe. Fala comigo.",
  o:[["Vem comigo lá fora. Vou falar sem microfone.","Você sobe num banco da praça",{t:9,a:[10,9],n:2},"fimBom"],["Assino hoje: mais dez anos nesta arena.","Custa US$ 2 mi em garantias",{c:-2,t:11,a:[8,7],g:4},"fimBom"],["Você joga. O resto é comigo.","Ele volta pela multidão, mais devagar",{a:[-11,-9],t:-5},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Só um café",t:x=>`A cafeteria criou o “café do dono”, que vem com um pedacinho de terra de ${x.cid} num vidrinho. ${x.a} tem três na estante.`,e:{t:7,a:[6,7],g:3}},
 fimRuim:{fim:"ruim",m:"Caixas de papelão",t:x=>`Você não vai se mudar. Mas tem gente deixando caixa de papelão na porta da arena todo dia, com fita adesiva e um bilhete.`,e:{t:-8,a:[-5,-6],n:-3}}},

meia:{n:"A meia da sorte",r:["O supersticioso"],
 el(e){const a=e.slice(0,12).filter(p=>!p.les).sort((x,y)=>J.hr(y.id,"meia")-J.hr(x.id,"meia"))[0];return a?[a]:null},
 i:{q:"tec",t:x=>`O técnico veio falar de um assunto delicado. ${x.a} não lava a meia esquerda há dezenove jogos. O vestiário tem uma janela só.`,f:x=>"Ela fica em pé sozinha. Eu vi. Ninguém me contou, eu vi.",
  o:[["Falar com ele, de janela aberta.","Alguém precisa ter coragem",{a:[3,2],g:3,f:"falou"},"lavanderia"],["Mandar instalar um exaustor.","Custa US$ 0,1 mi e respeita a fé",{c:-.1,g:4,a:[6,5],f:"exaustor"},"lavanderia"],["Mandar a lavanderia pegar escondido.","O que pode dar errado?",{a:[-4,-3],f:"roubo"},"lavanderia"]]},
 lavanderia:{q:"a",t:x=>`${x.jogo} ${x.s.f.roubo?"Ele entrou com a meia limpa e errou tudo que tentou. Agora está com a meia na mão, cheirando a lavanda.":x.s.f.exaustor?"O exaustor engoliu a meia. Fez um barulho triste e parou.":"Ele concordou em lavar. A máquina quebrou no meio, com a meia dentro."}`,f:{marrento:"Eu não acredito em sorte. Eu acredito nessa meia.",direto:"Era do meu avô. Ele jogou com ela. Eu nunca contei porque parecia bobo.",zoeiro:"Ela era da família, chefe. Vamos fazer um minuto de silêncio?",calmo:"Eu sei que é só uma meia. Só que eu não sei jogar sem ela."},
  o:[["Resgatar a meia. Eu seguro a lanterna.","Uma da manhã, você de camisa social e chave de fenda",{a:[13,13],g:3},"fimBom"],["Cada um do time dá uma linha e a gente costura outra.","Quinze cores. Feia e única",{a:[10,11],g:7},"fimBom"],["É uma meia.","É a frase mais errada da temporada",{a:[-13,-13],g:-3},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Pé esquerdo",t:x=>`A meia agora é lavada uma vez por mês, à mão, pelo time inteiro, em silêncio. ${x.a} diz que a sorte aumentou. O vestiário, com certeza.`,e:{a:[7,11],g:6,t:2}},
 fimRuim:{fim:"ruim",m:"Lavanda",t:x=>`${x.a} joga com meias novas, macias, brancas. Olha pro pé esquerdo antes de cada lance livre. Depois erra.`,e:{a:[-8,-12],g:-2}}},

vagas:{n:"Onze vagas",r:["O fundador"],
 el(e){const a=e.filter(p=>!p.les&&p.idade>=25).sort((x,y)=>(y.per.lea-y.per.din)-(x.per.lea-x.per.din))[0];return a?[a]:null},
 i:{q:"a",t:x=>`${x.a} abriu uma escolinha com onze vagas. Apareceram trezentas crianças. Ele anotou o nome de todas num caderno e não conseguiu mandar ninguém embora.`,f:x=>"Eu falei que ia dar um jeito. Não tenho jeito nenhum. Você tem?",
  o:[["A arena fica vazia de manhã. É sua.","Trezentas crianças no piso sagrado",{a:[12,11],t:4,f:"arena"},"chuva"],["Pago mais professores e outra quadra.","Custa US$ 1 mi",{c:-1,a:[10,9],t:3,f:"pagou"},"chuva"],["Onze é onze. Sorteia.","Ele guarda o caderno",{a:[-9,-9],f:"sorteio"},"chuva"]]},
 chuva:{q:"a",t:x=>`${x.s.f.arena?"Acharam chiclete no piso, um dente de leite e um bilhete de amor pro mascote.":x.s.f.pagou?"A quadra nova já ficou pequena. Tem fila no portão desde as seis.":"Ele não sorteou. Dividiu onze vagas em trezentas, dez minutos pra cada."} Tem uma menina que vem sozinha, todo dia, de duas conduções. ${x.a} reparou.`,f:x=>"Ela fala que quer ser dona de time. Não jogadora. Dona. Perguntou como faz.",
  o:[["Traz ela pra passar um dia comigo.","Ela faz perguntas melhores que o conselho",{a:[10,9],n:2,t:4},"fimBom"],["Um ônibus pra buscar todas elas.","Custa US$ 0,5 mi por ano",{c:-.5,a:[11,10],t:5},"fimBom"],["Fala pra ela estudar bastante.","Conselho certo, porta fechada",{a:[-3,-3]},"fimMorno"]]},
 fimBom:{fim:"bom",m:"A cadeira dela",t:x=>`A menina sentou na sua cadeira, girou uma vez e disse que o ar-condicionado estava desperdiçando dinheiro. Estava. ${x.a} riu até perder o ar.`,e:{a:[8,11],t:6,n:3,g:3}},
 fimMorno:{fim:"neutro",m:"Caderno cheio",t:x=>`A escolinha continua, apertada. ${x.a} já está no terceiro caderno de nomes. Às vezes deixa um aberto em cima da sua mesa.`,e:{a:[1,3],t:2}}},

contador:{n:"O contador sumiu",r:["O enganado"],
 el(e){const a=e.slice(0,10).filter(p=>!p.les&&p.idade>=24).sort((x,y)=>J.hr(y.id,"conta")-J.hr(x.id,"conta"))[0];return a?[a]:null},
 i:{q:"a",t:x=>`O contador de ${x.a} sumiu, e o dinheiro sumiu com ele. Onze anos de salário. Quem te contou foi o porteiro, porque ele dormiu no carro, no estacionamento do clube.`,f:{marrento:"Não quero pena. Quero o endereço dele.",direto:"Eu assinei tudo sem ler. Tudo. Onze anos.",zoeiro:"Boa notícia: não preciso mais escolher carro. Só tem esse.",calmo:"Eu não contei pra minha esposa ainda. Você é o primeiro."},
  o:[["Meu advogado é seu a partir de agora.","Custa US$ 0,5 mi e assusta contador",{c:-.5,a:[13,11],f:"adv"},"mesa"],["Adianto o que você precisar. Sem papel.","Saem US$ 1 mi do caixa",{c:-1,a:[14,12],f:"dinheiro"},"mesa"],["Sinto muito. O salário cai no dia cinco.","Você viu o banco de trás do carro dele",{a:[-11,-11]},"mesa"]]},
 mesa:{q:"a",t:x=>`${x.s.f.adv?"O advogado achou o contador numa praia e metade do dinheiro numa conta.":x.s.f.dinheiro?"Ele devolveu a primeira parte ontem, em dinheiro, contado três vezes.":"O elenco soube e fez uma vaquinha. Deixaram o envelope no armário dele."} ${x.a} descobriu que mais dois do time usavam o mesmo contador e ainda não sabem.`,f:x=>"Eu queria contar pra eles. Só que aí todo mundo vai saber que eu fui burro.",
  o:[["Burro foi quem roubou. Vamos contar juntos.","A palavra pesa menos dividida",{a:[13,12],g:6},"fimBom"],["Um curso de finanças pra todo o elenco.","Custa US$ 0,2 mi. Sem citar nomes",{c:-.2,a:[8,7],g:4},"fimBom"],["Conta você. Eu fico fora dessa.","Ele conta. Sozinho, gaguejando",{a:[-7,-7]},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Lê antes de assinar",t:x=>`${x.a} dá uma aula por mês pros novatos: “lê antes de assinar”. No fim ele passa um contrato falso, e quem assina paga o almoço.`,e:{a:[9,11],g:6}},
 fimMorno:{fim:"neutro",m:"Conta nova",t:x=>`Os outros dois salvaram o dinheiro a tempo e agradeceram. ${x.a} abriu uma conta nova e confere todo dia, no intervalo do treino.`,e:{a:[2,3],g:2}}},

livro:{n:"O capítulo sobre você",r:["O autor"],
 el(e){const a=e.filter(p=>p.idade>=29&&!p.les).sort((x,y)=>(y.per.t=="direto"||y.per.t=="marrento")-(x.per.t=="direto"||x.per.t=="marrento")||y.o-x.o)[0];return a?[a]:null},
 i:{q:"a",t:x=>`${x.a} está escrevendo um livro. Ele deixou na sua mesa um maço de papel com um clipe. O capítulo nove se chama “O dono”.`,f:x=>"Lê antes de sair. Não pra mudar. Só pra não ouvir de outro.",
  o:[["Ler ali mesmo, na frente dele.","Ele olha pela janela o tempo todo",{a:[8,6],f:"leu"},"nove"],["Não quero ler. Escreve o que quiser.","Confiança ou medo?",{a:[6,5],f:"livre"},"nove"],["Mandar pro advogado primeiro.","O clipe volta torto",{a:[-10,-8],f:"adv"},"nove"]]},
 nove:{q:"a",t:x=>x.s.f.adv?`O advogado devolveu o capítulo com quarenta riscos vermelhos. ${x.a} achou bonito e quer publicar com os riscos.`:x.s.f.leu?`São doze páginas. Onze são duras e justas. A última conta uma coisa boa que você fez e nem lembrava.`:`O capítulo vazou. Diz que você decide rápido e escuta devagar. A cidade inteira está discutindo se é elogio.`,f:x=>"A editora quer que eu tire a parte difícil. O que você faria?",
  o:[["Deixa tudo. E eu escrevo a apresentação.","O criticado abre o livro",{a:[13,11],n:3,t:3},"fimBom"],["Deixa a verdade, tira o que machuca os outros.","Ele corta duas páginas. Eram do técnico",{a:[8,7],g:3},"fimBom"],["Tira. É o melhor pra todos.","Pra todos, ele repete, baixinho",{a:[-10,-10]},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Página cento e doze",t:x=>`O livro esgotou. ${x.a} autografou o seu exemplar: “ao dono, que leu até o fim”. Todo mundo só pergunta da página cento e doze.`,e:{a:[7,9],n:3,t:4}},
 fimRuim:{fim:"ruim",m:"Doze páginas a menos",t:x=>`O livro saiu pulando do capítulo oito pro dez. Nunca se falou tanto de um capítulo que não existe.`,e:{a:[-6,-7],n:-3,t:-2}}},

desafio:{n:"O dono do meio da quadra",r:["O desafiante"],
 el(e){const a=e.slice(0,9).filter(p=>!p.les).sort((x,y)=>(y.per.t=="marrento"||y.per.t=="zoeiro")-(x.per.t=="marrento"||x.per.t=="zoeiro")||J.hr(y.id,"desafio")-J.hr(x.id,"desafio"))[0];return a?[a]:null},
 i:{q:"a",t:x=>`Você atravessou a quadra de sapato no fim do treino. ${x.a} parou tudo, colocou a bola na sua mão e apontou pro aro. Do meio da quadra.`,f:x=>"Se cair, eu lavo o seu carro o mês inteiro. Se não cair, o senhor treina com a gente amanhã.",
  o:[["Tirar o paletó e arremessar.","O ginásio inteiro já parou",{a:[8,9],g:5,f:"chutou"},"treino"],["Chamar o roupeiro pra chutar por mim.","Ele foi campeão da cidade. Ninguém sabia",{a:[6,6],g:6,f:"roupeiro"},"treino"],["Hoje não. Tenho reunião.","Alguém imita uma galinha, bem baixinho",{a:[-5,-6],g:-3},"treino"]]},
 treino:{q:"a",t:x=>x.s.f.chutou?`A bola não chegou nem perto. Hoje, às sete, você está de short, no fim da fila. Já vomitou uma vez, com discrição.`:x.s.f.roupeiro?`Caiu limpa. ${x.a} está lavando o seu carro com uma escova de dente. O roupeiro agora dá autógrafo e quer aumento.`:`Colaram na sua porta um desenho seu, de sapato, fugindo de uma bola. Está bem feito, até. ${x.a} finge que não sabe de nada.`,f:x=>x.s.f.chutou?"Falta só o último exercício. São vinte idas e voltas. O senhor quer parar?":"Ainda dá tempo de o senhor descer lá e treinar com a gente.",
  o:[["Terminar, nem que seja andando.","Eles diminuem o passo pra te acompanhar",{a:[12,12],g:8,n:1},"fimBom"],["Trocar: eu corro, e você faz a minha reunião.","O conselho nunca mais será o mesmo",{a:[11,10],g:5},"fimBom"],["Eu pago vocês pra correr por mim.","Ninguém ri. Era pra rir?",{a:[-9,-9],g:-6},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Camisa 00",t:x=>`Tem uma camisa 00 pendurada no vestiário, com o seu nome. ${x.a} explicou o número: é a sua média de pontos.`,e:{a:[7,9],g:8,t:3}},
 fimRuim:{fim:"ruim",m:"De sapato",t:x=>`Quando você entra no ginásio, alguém sempre rola uma bola até o seu pé. Fica ali parada. Ninguém diz nada.`,e:{a:[-5,-6],g:-5}}}
};
const saiu={trocado:x=>`${x.q} foi embora antes de a história terminar. O armário dele ficou com um bilhete: “A gente se resolve em quadra.”`,tempo:x=>`Chegaram os playoffs e o assunto ficou pra trás. Agora todo mundo só pensa em uma coisa.`};

// ---------- andamento
const nos=k=>H[k],no=s=>nos(s.k)[s.no];
const ctx=s=>{const g=G(),A=P(s.el[0]),B=P(s.el[1]),t=T(g.meu),u=g.ult&&(g.ult.casa==g.meu||g.ult.fora==g.meu)?g.ult:null;let jogo="Fim de jogo.";if(u){const c=u.casa==g.meu,a=c?u.a:u.b,b=c?u.b:u.a;jogo=`${a>b?"Vitória":"Derrota"} por ${a} a ${b} contra o ${T(c?u.fora:u.casa).nome}.`}return{s,A,B,a:A&&sb(A),b:B&&sb(B),tec:J.sobre(g.tec[t.tec].n),time:t.nome,cid:t.cidade,jogo}};
const val=(v,x)=>typeof v=="function"?v(x):v;
const falaDe=(n,x)=>{const f=n.f;if(!f)return"";if(typeof f=="function")return f(x);const p=n.q=="b"?x.B:x.A;return f[p.per.t]||f.direto};
N.nome=s=>H[s.k].n;N.elenco=s=>s.el.map(P);
// aplica efeitos e devolve o que mudou, pra mostrar na tela
function aplica(s,e,rot){const x=ctx(s),k=K(),g=G(),t=T(g.meu),o=[],num=v=>`${v>0?"+":"−"}${Math.abs(Math.round(v))}`;e=val(e,x)||{};
 for(const[c,p]of[["a",x.A],["b",x.B]])if(e[c]&&p){let[d,m]=e[c];if(d<0&&N.rancoroso(p))d*=1.3;const v=p.conf;k.fx(p,d,m);const r=N.sente(p,d,rot);if(Math.abs(p.conf-v)>=1)o.push([d>0?1:-1,`${sb(p)}: confiança ${num(p.conf-v)}`]);if(r.length)o.push([-1,`${r.map(sb).join(" e ")} ${r.length>1?"tomaram":"tomou"} as dores`])}
 if(e.g){elenco().forEach(p=>p.mor=k.cl(p.mor+e.g,5,99));o.push([Math.sign(e.g),`Moral do grupo ${num(e.g)}`])}
 if(e.t){t.torc=k.cl(t.torc+e.t,5,99);o.push([Math.sign(e.t),`Torcida ${num(e.t)}`])}
 if(e.c){t.caixa=+(t.caixa+e.c).toFixed(2);o.push([Math.sign(e.c),`Caixa ${e.c>0?"+":"−"}US$ ${String(Math.abs(e.c)).replace(".",",")} mi`])}
 if(e.n){g.dono.nota=k.cl(g.dono.nota+e.n,0,100);o.push([Math.sign(e.n),`Sua nota ${num(e.n)}`])}
 if(e.l&&x.A&&x.B)N.mexe(x.A,x.B,e.l);
 if(e.f)s.f[e.f]=1;
 if(e.p){k.prometer(e.p[0]=="b"?x.B:x.A,e.p[1]);o.push([0,"Promessa registrada: não trocar"])}
 if(e.quer){const p=e.quer=="b"?x.B:x.A;p.quer=1;o.push([-1,`${sb(p)} quer sair`])}
 if(e.vit){(e.vit=="b"?x.B:x.A).vitrine=1}
 if(e.les){const p=e.les[0]=="b"?x.B:x.A;p.les=Math.max(p.les||0,e.les[1]);o.push([0,`${sb(p)} fora por ${e.les[1]} jogos`]);J.suja()}
 if(e.sobe){const p=e.sobe=="b"?x.B:x.A;if(p.idade<=29&&p.o<90){p.o++;p.pt=Math.max(p.pt,p.o);o.push([1,`${sb(p)} evoluiu: nota ${p.o}`]);J.suja()}}
 return o}
function termina(s,k,muda=[]){const g=G(),e=est(),x=ctx(s),n=nos(s.k)[k],o=junta([...muda,...aplica(s,n.e,`${H[s.k].n}: ${n.m.toLowerCase()}.`)]);const r={k:s.k,ano:g.ano,rod:g.rod,m:n.m,fim:n.fim,t:n.t(x),el:s.el,cap:s.cap+1,muda:o,novo:1};e.fim.unshift(r);if(e.fim.length>24)e.fim.length=24;e.at=null;e.prox=g.rod+6;
 const cor=n.fim=="bom"?"bom":n.fim=="ruim"?"ruim":"";K().noticia(r.t,cor,s.el[0]);for(const i of s.el)if(P(i))K().evento(P(i),`${H[s.k].n}: ${n.m.toLowerCase()}`);return r}
function abandona(s,pq,q){const g=G(),e=est(),t=saiu[pq]({q});const r={k:s.k,ano:g.ano,rod:g.rod,m:pq=="tempo"?"Ficou pra trás":"Interrompida",fim:"neutro",t,el:s.el,cap:s.cap,muda:[],novo:pq!="tempo"};e.fim.unshift(r);e.at=null;e.prox=g.rod+5;return r}
// ordem em que as histórias começaram (a mais recente primeiro): quem nunca apareceu passa na frente
const vi=()=>{const e=est();return e.vi??=e.fim.map(f=>f.k)};
N.comeca=k=>{const e=est(),e0=elenco();const el=H[k].el(e0);if(!el)return null;const v=vi();v.unshift(k);if(v.length>40)v.length=40;e.at={k,el:el.map(p=>p.id),no:"i",cap:1,f:{},log:[],desde:G().rod,lim:G().rod+6,abre:1};return e.at};
N.rodada=()=>{const g=G();if(!J.es("hist",1)||!g.meu||g.fase!="temp")return;const e=est();if(e.meu!=g.meu||e.ano!=g.ano){e.at=null;e.meu=g.meu;e.ano=g.ano;e.prox=3}
 const s=e.at;if(s){const f=s.el.find(i=>P(i)?.t!=g.meu);if(f){abandona(s,"trocado",P(f)?sb(P(f)):"Ele");return}
  if(s.abre){if(g.rod>=s.lim)N.responde(-1)}else if(g.rod>=s.prox){s.abre=1;s.lim=g.rod+6}return}
 if(g.rod<e.prox||g.rod>66)return;const uso=k=>{const i=vi().indexOf(k);return i<0?99:i},l=Object.keys(H).filter(k=>uso(k)>4&&H[k].el(elenco())).map(k=>[uso(k)+az()*4,k]).sort((a,b)=>b[0]-a[0]);if(l.length)N.comeca(l[0][1])};
const EXT={rep:"Repórter",prod:"Produtora",pat:"O patrocinador",pre:"O prefeito",mas:"O mascote",tor:"A líder da torcida",pai:"O pai do garoto"};
// a cena que espera resposta (ou null)
N.cena=()=>{const g=G(),s=g?.nov?.at;if(!g?.meu||!s||!s.abre||s.el.some(i=>P(i)?.t!=g.meu))return null;const n=no(s),x=ctx(s);return{s,n:H[s.k].n,cap:s.cap,q:n.q,quem:n.q=="a"?x.A:n.q=="b"?x.B:null,tec:n.q=="tec"?g.tec[T(g.meu).tec]:null,ext:EXT[n.q]||null,t:n.t(x),f:falaDe(n,x),o:n.o.map(o=>[o[0],o[1]]),el:s.el.map(P),falta:Math.max(0,s.lim-g.rod)}};
// i = resposta escolhida; -1 = deixou passar
N.responde=i=>{const e=est(),s=e.at;if(!s||!s.abre)return null;const n=no(s),x=ctx(s),mudo=i<0,o=mudo?n.o.at(-1):n.o[i];if(!o)return null;
 const muda=mudo?aplica(s,EXT[n.q]?{t:-3}:{[n.q=="b"?"b":"a"]:[-8,-6]},"Você não respondeu quando ele te procurou."):aplica(s,o[2],`Você disse: “${curto(o[0])}”`);s.log.push([s.cap,mudo?"Você não respondeu.":o[0]]);const pr=val(o[3],x);
 if(nos(s.k)[pr].fim){const r=termina(s,pr,muda);if(!mudo)r.novo=0;return{fim:r,muda:r.muda}}
 s.no=pr;s.cap++;s.abre=0;s.prox=G().rod+4+Math.floor(az()*3);return{muda,segue:1}};
N.encerra=()=>{const s=G().nov?.at;if(s)abandona(s,"tempo")};
N.capMax=k=>k=="bola"||k=="vestiario"||k=="camera"||k=="foto"||k=="casa"?4:3;
N.recap=s=>s.log.map(([c,t])=>`Capítulo ${c}: ${t}`);
N.visto=()=>{const f=G().nov?.fim[0];if(f)f.novo=0};
})();
