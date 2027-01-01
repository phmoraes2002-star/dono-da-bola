// As histórias dos modos Técnico e Jogador: capítulos com o seu elenco, o que cada um lembra de você e o que isso muda.
// Só regras e textos, sem tela. Tudo é ficção. O modo Dono tem as dele em novela.js. O motor vive sem este arquivo.
(function(){const J=globalThis.J,N=globalThis.ENR={},G=()=>J.G(),P=i=>J.P(i),T=t=>J.T(t),cl=J.cl;
const modo=()=>{const m=G()?.modo;return m=="jog"||m=="tec"?m:null},meu=()=>modo()=="jog"?P("EU")?.t:G().tc?.t,dono=()=>modo()=="jog"?G().eu:G().tc;
const est=()=>G().enr??={at:null,fim:[],prox:3,z:0},az=()=>{const s=est();return J.hr("e"+(s.z=(s.z||0)+1),String(G().nid))};
const elenco=()=>{const t=meu();return t&&t!="FA"?J.elenco(t).filter(p=>p.id!="EU"):[]};
const sb=p=>{const s=J.sobre(p.n);return elenco().some(q=>q.id!=p.id&&J.sobre(q.n)==s)?p.n[0]+". "+s:s};N.curto=sb;
const corta=s=>s.length>86?s.slice(0,84).replace(/\s+\S*$/,"")+"…":s,num=v=>`${v>0?"+":"−"}${Math.abs(v)%1?Math.abs(v).toFixed(1).replace(".",","):Math.abs(v)}`;

// ---------- memória: até 5 momentos por pessoa, e um laço de -100 a 100 que pesa no jogo
N.grava=(p,d,t)=>{d=Math.round(d);if(!p||!d||p.id=="EU"||!modo())return;p.lv=cl((p.lv||0)+d,-100,100);const m=p.mem??=[];m.unshift({d,t,a:G().ano,r:G().fase=="temp"?G().rod:0,f:G().fase,m:meu()});if(m.length>5){let k=1;for(let i=2;i<m.length;i++)if(Math.abs(m[i].d)<Math.abs(m[k].d))k=i;m.splice(k,1)}};
N.disse=(p,d,op)=>N.grava(p,d,`Você escolheu: “${corta(op.replace(/[“”]/g,""))}”`);
N.quando=m=>{const g=G();if(m.a==g.ano&&m.f=="temp"&&g.fase=="temp"){const n=g.rod-m.r;return n<=0?"agora há pouco":n==1?"há 1 jogo":`há ${n} jogos`}return`${J.anoTxt(m.a)}${m.m&&m.m!=meu()?", no "+T(m.m).nome:""}`};
N.laco=p=>{const v=p.lv||0;return v>=40?["Fecha com você",1]:v>=14?["Gosta de você",1]:v<=-40?["Não te engole",-1]:v<=-14?["Magoado com você",-1]:["Neutro",0]};
N.titulo=()=>elenco().forEach(p=>N.grava(p,12,"Vocês foram campeões juntos."));
// quanto o grupo joga por você: poucos décimos de força, pra mais ou pra menos
N.quimica=()=>{const l=elenco().slice(0,9);return l.length?cl(l.reduce((a,p)=>a+cl(p.lv||0,-50,50),0)/l.length*.008,-.2,.2):0};

// ---------- histórias. a/b = laço e moral de cada um; f = marca pra lembrar depois; o resto depende do modo:
// jogador: vest, tecn, fama, ener, din (mi), at:{atributo}. técnico: conf, grupo, torc, cans, fam, cresce
const jovem=(e,i,n)=>e.filter(p=>p.idade<=i&&!p.les&&p.pt-p.o>=n).sort((a,b)=>b.pt-a.pt)[0],velho=(e,i)=>e.filter(p=>p.idade>=i&&!p.les).sort((a,b)=>b.idade-a.idade||b.o-a.o)[0],um=p=>p?[p]:null,tipo=(e,t)=>um(e.slice(0,12).filter(p=>!p.les).sort((a,b)=>(b.per.t==t)-(a.per.t==t))[0]);
const HJ={
armario:{n:"O armário do lado",r:["O veterano"],el:e=>um(velho(e,30)),
 i:{q:"a",t:x=>`Seu armário fica ao lado do de ${x.a}. Faz duas semanas que ele vê você se aquecer e balança a cabeça.`,f:x=>`Na minha idade a gente aprende a olhar. Nunca vi alguém aquecer tão errado. Quer aprender ou quer continuar bonito?`,
  o:[["Me ensina. Do zero.","Cansa, mas fica pra vida",{a:14,ener:-4,at:{mente:1.2}},"rotina"],["Só se vier junto aquele seu giro.","Ele gosta de quem negocia",{a:9,at:{final:.9}},"rotina"],["Meu aquecimento me trouxe até aqui.","Ele não oferece duas vezes",{a:-12,vest:-3},"gelo"]]},
 rotina:{q:"a",t:x=>`Cinco da manhã. Gelo nos joelhos dele, corda na sua mão. ${x.a} fala pouco e corrige muito. Ontem ele errou um passe simples e ficou olhando pra própria mão.`,f:x=>"Eu não vou jogar pra sempre. Alguém vai ter que falar nesse vestiário. Você fala?",
  o:[["Falo. Se você ficar do meu lado.","O grupo começa a te ouvir",{a:8,vest:8},"fimBom"],["Esse papel é seu até você parar.","Respeito antes de tudo",{a:10,tecn:2},()=>az()<.7?"fimBom":"fimMorno"],["Ainda não estou pronto.","Honesto. Fica pra depois",{a:3,at:{mente:.6}},"fimMorno"]]},
 gelo:{q:"a",t:x=>`Você virou o pé no aquecimento. Nada grave, mas ${x.a} viu tudo do armário ao lado. Ele jogou um rolo de fita no seu colo.`,f:x=>"Eu não vou falar nada.",
  o:[["Fala. Eu mereço.","Engolir o orgulho também é treino",{a:14,at:{mente:.8}},"fimBom"],["Valeu pela fita.","Meio pedido de desculpa",{a:5},"fimMorno"],["Então não fala.","A porta fecha",{a:-10,vest:-4},"fimRuim"]]},
 fimBom:{fim:"bom",m:"A voz do vestiário",t:x=>`Antes do jogo, ${x.a} ficou em pé, abriu a boca e apontou pra você. Foi o discurso mais curto da temporada. Ninguém esqueceu.`,e:{a:10,vest:6,tecn:3}},
 fimMorno:{fim:"neutro",m:"Rotina das cinco",t:x=>`Vocês não viraram melhores amigos. Mas toda manhã tem duas cordas no chão, uma ao lado da outra.`,e:{a:4,at:{fisico:.6}}},
 fimRuim:{fim:"ruim",m:"Armário vazio",t:x=>`${x.a} pediu pra trocar de armário. Agora o do lado está vazio, e o vestiário inteiro sabe o motivo.`,e:{a:-8,vest:-5}}},

vaga:{n:"Dois pra uma vaga",r:["O concorrente"],el:e=>um(e.filter(p=>p.pos==G().eu.pos&&!p.les).sort((a,b)=>Math.abs(a.o-P("EU").o)-Math.abs(b.o-P("EU").o))[0]),
 i:{q:"a",t:x=>`O técnico botou você e ${x.a} um contra o outro no treino. A posição é a mesma, e os dois contam os minutos de quadra.`,f:{marrento:"Aproveita a vista, porque essa vaga tem dono.",direto:"Nada pessoal. Mas eu quero jogar, e você tá na frente.",zoeiro:"Bora decidir no par ou ímpar? Brincadeira. Mais ou menos.",calmo:"Um de nós vai sentar. Prefiro que a gente se fale antes."},
  o:[["Que jogue o melhor. Sem truque.","Disputa limpa e muito suor",{a:5,ener:-5,at:{defesa:.9}},"duelo"],["Vamos pedir pra jogar os dois juntos.","Dois contra o problema",{a:9,vest:3,tecn:-2},"juntos"],["Essa conversa já acabou. A vaga é minha.","A frase vai parar na Rede",{a:-14,fama:3},"duelo"]]},
 duelo:{q:"a",t:x=>`Um contra um até 11, com o time inteiro em volta. Está 10 a 10 e a bola é sua. ${x.a} pisou em falso e está mancando, mas não pediu pra parar.`,f:x=>"Tá olhando o quê? Joga.",
  o:[["Parar o jogo e chamar o médico.","O placar fica em 10 a 10 pra sempre",{a:18,vest:6},"fimBom"],["Arremessar de longe, sem encostar nele.","Termina o jogo com cuidado",{a:4,at:{tres:.8}},"fimMorno"],["Passar por cima.","Ganhou. E daí?",{a:-15,vest:-7,tecn:5},"fimRuim"]]},
 juntos:{q:"tec",t:x=>`${x.tec} ouviu os dois na sala dele. Rabiscou uma formação com vocês lado a lado e ficou um tempo olhando pro papel.`,f:x=>"Funciona se um dos dois aceitar pegar menos na bola. Quem?",
  o:[["Eu.","O técnico não esquece isso",{tecn:12,a:10,fama:-2},"fimBom"],["Depende do jogo.","Diplomático",{tecn:3,a:2},()=>az()<.6?"fimBom":"fimMorno"],["Ele.","Ele estava do seu lado, ouvindo",{a:-14,tecn:-4},"fimRuim"]]},
 fimBom:{fim:"bom",m:"10 a 10",t:x=>`Virou piada interna: quando alguém pergunta quem é melhor, você e ${x.a} respondem juntos “dez a dez”.`,e:{a:10,vest:6}},
 fimMorno:{fim:"neutro",m:"Cada um na sua",t:x=>`A disputa continua, só que agora sem cara feia. O técnico agradece em silêncio.`,e:{a:3,tecn:3}},
 fimRuim:{fim:"ruim",m:"Dois lados do banco",t:x=>`Você e ${x.a} sentam nas pontas opostas do banco. O espaço no meio cresceu.`,e:{a:-8,vest:-5}}},

cadeira:{n:"A cadeira 14",r:[],cara:"Sua mãe",el:()=>[],
 i:{q:"mae",t:x=>`Desde a base, sua mãe vê todo jogo seu na cadeira 14, com a mesma blusa. Hoje a cadeira ficou vazia. O telefone tocou no intervalo.`,f:x=>"É uma cirurgia simples, meu amor. Eu só não ia te contar antes do jogo.",
  o:[["Pegar o primeiro voo.","O time entende. O corpo sente",{ener:-6,tecn:-2,f:"voo"},"quarto"],["Jogar por ela hoje e ir amanhã.","Ela ia preferir assim",{fama:3,ener:-3},"quarto"],["Ligar todo dia por vídeo.","De longe, mas presente",{at:{mente:.4}},"quarto"]]},
 quarto:{q:"mae",t:x=>x.s.f.voo?`Você dormiu na poltrona do hospital, com os pés pra fora. A enfermeira pediu uma foto. Sua mãe mandou ela esperar você acordar.`:`Ela está no quarto com a TV ligada no seu jogo. Os vizinhos de corredor já sabem o seu nome, a sua altura e a sua nota de matemática.`,f:x=>"Vai jogar. Eu sigo melhorando toda vez que você faz cesta.",
  o:[["A próxima é sua. Eu aponto pra câmera.","O ginásio inteiro vai entender",{fama:6,vest:4},"fimBom"],["Fico até o médico liberar.","Dois treinos a menos",{ener:6,tecn:-4,at:{mente:1}},"fimBom"],["Pago a melhor equipe e volto pro treino.","Custa US$ 1 mi. Ela queria era companhia",{din:-1,tecn:4},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Blusa da sorte",t:x=>`Ela voltou. A arena mostrou a cadeira 14 no telão e o jogo parou. Ela reclamou que você está magro.`,e:{vest:5,fama:5,ener:10}},
 fimMorno:{fim:"neutro",m:"Tudo certo, de longe",t:x=>`A cirurgia deu certo. Ela mandou uma foto do hospital com a legenda “comida ruim”. Você olhou a foto o dia inteiro.`,e:{ener:3}}},

bola:{n:"De quem é a última bola?",r:["O craque"],el:e=>um(e.find(p=>!p.les)),
 i:{q:"tec",t:x=>`Treino de fim de jogo. ${x.tec} desenha a última jogada com ${x.a} no centro. Ele para, apaga o nome e olha pra você.`,f:x=>"E se a bola vier pra você?",
  o:[["Eu quero.","Coragem tem preço",{tecn:6,a:-6,f:"quero"},"teste"],["Passo pra quem estiver livre.","A resposta que o grupo gosta",{a:9,at:{passe:.8}},"teste"],["A bola é dele. Eu faço o bloqueio.","Humilde. Talvez demais",{a:12,vest:3,tecn:-3},"teste"]]},
 teste:{q:"a",t:x=>x.s.f.quero?`${x.jogo} No último minuto, você estava livre. ${x.a} viu, segurou a bola e chutou marcado por dois.`:`${x.jogo} No último minuto, ${x.a} atraiu dois marcadores e passou pra você sem nem olhar.`,f:x=>x.s.f.quero?"Eu te vi livre. Não passei. Se quer me xingar, xinga agora.":"Eu confiei. Agora me diz: posso confiar de novo?",
  o:[["Na próxima, passa. Eu passo também.","Um acordo entre dois craques",{a:13,vest:4},"fimBom"],["Bora treinar essa jogada até cansar.","Suor junto resolve muita coisa",{a:8,ener:-6,at:{passe:.6,final:.6}},"fimBom"],["Todo mundo viu quem decide aqui.","Você, no caso. Só que em voz alta",{a:-16,fama:5,vest:-5},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Sem olhar",t:x=>`Agora vocês se acham no escuro. Um narrador disse que você e ${x.a} dividem o mesmo cérebro. Os dois discutiram quem ficou com a metade boa.`,e:{a:10,vest:4,at:{passe:.6}}},
 fimRuim:{fim:"ruim",m:"Congelado",t:x=>`${x.a} parou de te passar a bola no fim dos jogos. Ele nega. As imagens, não.`,e:{a:-10,vest:-5}}},

novato:{n:"O garoto que te imita",r:["O garoto"],el:e=>P("EU").exp>=2?um(jovem(e,22,1)):null,
 i:{q:"a",t:x=>`${x.a} comprou o seu tênis, copiou o seu aquecimento e usa a munhequeira no mesmo braço. No treino, tentou a sua jogada e caiu sentado.`,f:x=>"Você faz parecer fácil. Qual é o segredo?",
  o:[["Chega uma hora mais cedo amanhã.","Você ganha uma sombra",{a:15,ener:-4},"noite"],["Eu também caí muito.","Ele precisava ouvir isso",{a:9,at:{mente:.5}},"noite"],["Acha a sua jogada. Essa é minha.","Verdade, mas doeu",{a:-7},"noite"]]},
 noite:{q:"a",t:x=>`Noite ruim do garoto: errou cinco bolas seguidas e ouviu vaia em casa. ${x.a} está sentado no chuveiro há quarenta minutos, de uniforme.`,f:x=>"Acho que eu não sou disso aqui.",
  o:[["Sentar do lado e contar a minha pior noite.","De uniforme também",{a:17,vest:6},"fimBom"],["Falar com o técnico: amanhã ele joga.","Você banca o garoto",{a:10,tecn:-3},()=>az()<.7?"fimBom":"fimMorno"],["Deixar ele sozinho um pouco.","Talvez seja o que ele quer. Talvez não",{a:-8},"fimMorno"]]},
 fimBom:{fim:"bom",m:"A jogada dele",t:x=>`${x.a} inventou um movimento só dele. Na entrevista, disse que aprendeu a cair com você. A torcida achou que era figura de linguagem.`,e:{a:12,vest:5,fama:3}},
 fimMorno:{fim:"neutro",m:"Outro tênis",t:x=>`${x.a} apareceu com um tênis diferente. Cumprimentou você, treinou bem e foi embora cedo.`,e:{a:1}}},

agente:{n:"A pasta do agente",r:[],cara:"Seu agente",el:()=>[],
 i:{q:"ag",t:x=>`Seu agente marcou almoço num lugar caro demais. Ele abre uma pasta com o escudo de outro time e baixa a voz.`,f:x=>"Eles querem você na capa de tudo. É só parecer infeliz por uns dias.",
  o:[["Fecha essa pasta. Eu não finjo.","Ele fecha. Devagar",{vest:4,tecn:3},"vazou"],["Não vou fingir. Mas me conta mais.","Curiosidade não é crime",{f:"ouviu"},"vazou"],["Quantos dias?","O vestiário percebe rápido",{fama:5,vest:-8,tecn:-6,f:"fingiu"},"vazou"]]},
 vazou:{q:"tec",t:x=>`A foto do almoço vazou. ${x.tec} colocou o celular na mesa, virado pra cima, bem na sua frente.`,f:x=>"Só quero saber uma coisa: eu monto esse time com você ou sem você?",
  o:[["Comigo. E troquei de agente hoje.","Custa US$ 0,5 mi e resolve",{tecn:14,vest:6,din:-.5},"fimBom"],["Comigo. O almoço foi ideia dele.","Depende do que você fez antes",{tecn:3},x=>x.s.f.fingiu?"fimRuim":"fimMorno"],["Depende do que vocês oferecem.","Agora virou negócio",{tecn:-14,vest:-8,fama:4},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Palavra dada",t:x=>`${x.tec} mudou o desenho no quadro naquela tarde. Seu nome é o primeiro que ele escreve.`,e:{tecn:7,vest:5}},
 fimMorno:{fim:"neutro",m:"Assunto morto",t:x=>`Em uma semana ninguém falava mais da foto. O restaurante emoldurou.`,e:{}},
 fimRuim:{fim:"ruim",m:"De malas na cabeça",t:x=>`Agora, quando você erra, alguém na arquibancada grita o nome do outro time.`,e:{vest:-6,tecn:-4,fama:-3}}},

quadra:{n:"A quadra da sua rua",r:[],cara:"Um vizinho",el:()=>G().eu.din>=2.5?[]:null,
 i:{q:"viz",t:x=>`Chega um vídeo no seu celular. A quadra onde você aprendeu a jogar vai virar estacionamento. No fundo dá pra ver o seu nome riscado no poste.`,f:x=>"A obra começa em um mês. Achei que você ia querer saber.",
  o:[["Eu compro o terreno.","Custa US$ 2 mi",{din:-2,fama:4,f:"comprou"},"dia"],["Vou levar o time pra jogar aí.","Barulho também para obra",{vest:7,fama:5,ener:-5},"dia"],["Mando uma camisa pra leilão.","Ajuda, de longe",{fama:1,f:"camisa"},"dia"]]},
 dia:{q:"viz",t:x=>x.s.f.camisa?`O leilão pagou a pintura e adiou a obra por um ano. Você foi ver de perto. A rua inteira saiu na calçada.`:`${x.s.f.comprou?"A quadra é sua. ":""}Duas mil pessoas numa rua em que cabem trezentas. Tem gente em cima do telhado e pipoca a preço de playoff.`,f:x=>"Tá vendo aquela menina? Ela não perde aqui faz um ano. Quer jogar contra você.",
  o:[["Jogar pra valer.","Ela não aceita menos que isso",{at:{drible:.8},fama:3},"fimBom"],["Perder no último lance, sem dar na vista.","Ela vai desconfiar",{fama:5},"fimBom"],["Só foto. Meu corpo é caro.","Alguém filma a cara dela",{ener:3,fama:-4},"fimMorno"]]},
 fimBom:{fim:"bom",m:"O nome no poste",t:x=>`A quadra ficou. Riscaram outro nome embaixo do seu, em letra maior: o da menina.`,e:{fama:7,vest:3,ener:4}},
 fimMorno:{fim:"neutro",m:"Quadra pintada",t:x=>`A quadra ficou de pé, com linha nova e aro novo. Seu nome continua no poste. Ninguém te mandou mais vídeo.`,e:{fama:1}}},

cotovelo:{n:"Três centímetros",r:[],el:()=>[],
 i:{q:"tec",t:x=>`${x.tec} congela o vídeo no meio do seu arremesso. Ele mede na tela com uma régua: o seu cotovelo abre três centímetros.`,f:x=>"Se a gente mexer, piora antes de melhorar. Você aguenta errar na frente de todo mundo?",
  o:[["Aguento. Muda tudo.","Semanas feias pela frente",{tecn:8,ener:-6,f:"tudo"},"seca"],["Só nos treinos, por enquanto.","Metade do risco",{tecn:3,ener:-3},"seca"],["Esse arremesso paga as minhas contas.","Ele guarda a régua",{tecn:-9,f:"nao"},"seca"]]},
 seca:{q:"tec",t:x=>x.s.f.nao?`Um rival achou o cotovelo antes de você. Faz três jogos que eles te deixam livre de propósito.`:x.s.f.tudo?`Duas semanas errando. A torcida geme quando a bola sai da sua mão. No treino, você já acertou 61 seguidas.`:`No treino cai tudo. No jogo, o braço lembra do jeito velho e a bola não sabe em quem acreditar.`,f:x=>x.s.f.nao?"A régua ainda está na gaveta.":"Quer voltar pro jeito antigo? Ninguém vai te culpar.",
  o:[["Mais quinhentas bolas por dia.","Dói agora. Fica pra sempre",{ener:-9,at:{tres:2.4}},"fimBom"],["Fico com metade da mudança.","Um pouco melhor, sem drama",{at:{tres:.9}},"fimMorno"],["Deixa como sempre foi.","Conforto também vicia",{tecn:-5},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Só rede",t:x=>`Primeiro arremesso do jogo: nem encostou no aro. No banco, ${x.tec} tirou a régua do bolso e quebrou no meio.`,e:{tecn:7,fama:4,at:{tres:.8}}},
 fimMorno:{fim:"neutro",m:"Um centímetro e meio",t:x=>`O cotovelo fechou metade do caminho. ${x.tec} diz que o resto vem com a idade.`,e:{tecn:2}},
 fimRuim:{fim:"ruim",m:"A régua na gaveta",t:x=>`Os rivais continuam te deixando livre. Às vezes cai. Eles fazem a conta, e a conta fecha pra eles.`,e:{tecn:-3,fama:-2}}},

apelido:{n:"O apelido",r:["Quem inventou"],el:e=>tipo(e,"zoeiro"),
 i:{q:"a",t:x=>`Você escorregou no treino e derrubou a mesa de isotônico inteira. ${x.a} olhou a poça laranja, olhou pra você e te batizou de Garçom.`,f:x=>"Mesa pra dois, por favor.",
  o:[["Anotar o pedido dele na mão.","Quem ri junto manda no apelido",{a:12,vest:6,f:"riu"},"pegou"],["Inventar um apelido pior pra ele.","Guerra declarada, das boas",{a:6,vest:3,at:{mente:.5}},"pegou"],["Pedir pra ele parar com isso.","Agora é que não para mesmo",{a:-10,vest:-4},"pegou"]]},
 pegou:{q:"a",t:x=>`${x.s.f.riu?"O narrador usou “Garçom” ao vivo depois de um passe seu. ":"O apelido chegou na arquibancada. "}Tem um cartaz com uma bandeja desenhada, e ${x.a} jura que não foi ele.`,f:x=>"Tá, a bandeja fui eu. O resto foi a cidade.",
  o:[["Servir todo mundo: hoje eu só quero dar passe.","O apelido vira elogio",{a:9,vest:5,at:{passe:1}},"fimBom"],["Registrar a marca antes que alguém registre.","Seu primo entende disso",{fama:5,din:.3},()=>az()<.6?"fimBom":"fimMorno"],["Fechar a cara até esquecerem.","Eles têm boa memória",{a:-7,fama:-2},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Bandeja de prata",t:x=>`${x.a} te deu uma bandeja de presente, gravada com o seu número. Você serve café nela quando o time ganha fora.`,e:{a:8,vest:5,fama:4}},
 fimMorno:{fim:"neutro",m:"Pegou",t:x=>`O apelido ficou. Você já atende por ele sem perceber. Outro dia assinou assim num formulário do clube.`,e:{fama:1}}},

tenis:{n:"O tênis com o seu nome",r:[],cara:"Seu agente",el:()=>P("EU").exp>=1?[]:null,
 i:{q:"ag",t:x=>`Uma marca quer lançar um tênis com o seu nome. O protótipo é lindo, brilha no escuro e aperta o dedinho.`,f:x=>"Aperta um pouco. O contrato alarga.",
  o:[["Só assino quando o dedinho aprovar.","Eles vão refazer do zero",{fama:-1,f:"espera"},"loja"],["Assino, mas jogo com o meu antigo.","Entram US$ 0,8 mi e um segredo",{din:.8,f:"segredo"},"loja"],["Assino e uso amanhã.","Entram US$ 1 mi. O pé reclama",{din:1,ener:-7,f:"aperta"},"loja"]]},
 loja:{q:"ag",t:x=>x.s.f.espera?`Três meses e nove protótipos depois, o dedinho aprovou. A marca quer cobrar caro: diz que conforto tem preço.`:x.s.f.segredo?`Uma foto em alta definição mostrou: o tênis que você usa em quadra é outro, pintado por cima. A marca ligou pro seu agente. Gritando.`:`O tênis esgotou em um dia. Você perdeu a unha e um garoto escreveu dizendo que o dele também aperta.`,f:x=>x.s.f.espera?"Eles querem saber quanto deve custar. Pela primeira vez alguém pergunta.":"Precisamos de uma resposta até o fim do dia. De preferência uma boa.",
  o:[["Barato. Quero ver esse tênis na rua, não na vitrine.","Menos dinheiro, mais pés",{fama:9,vest:3},x=>x.s.f.espera?"fimBom":"fimMorno"],["Recolhe tudo e faz de novo, direito.","Devolver custa US$ 0,5 mi",{din:-.5,fama:6},"fimBom"],["O problema é do pé, não do tênis.","Vai virar piada",{din:.6,fama:-7},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Cabe em todo mundo",t:x=>`No aquecimento, você contou onze pares na primeira fila. Um deles era três números maior que o dono, amarrado com barbante.`,e:{fama:7,vest:3}},
 fimMorno:{fim:"neutro",m:"Segunda edição",t:x=>`A segunda versão saiu sem alarde e sem apertar. Virou o tênis preferido dos enfermeiros. Ninguém esperava, muito menos a marca.`,e:{fama:3,din:.3}},
 fimRuim:{fim:"ruim",m:"Metade do preço",t:x=>`O tênis está em promoção, numa cesta, ao lado das meias. Seu nome aparece de cabeça pra baixo.`,e:{fama:-5}}},

primo:{n:"Quarenta ingressos",r:[],cara:"Seu primo",el:()=>[],
 i:{q:"pri",t:x=>`Seu primo ligou. Prometeu ingresso pra família inteira no próximo jogo. A família inteira, pelas contas dele, tem quarenta pessoas.`,f:x=>"Quarenta e uma. A tia Zélia arrumou namorado.",
  o:[["Comprar os quarenta e um.","Custa US$ 0,2 mi e a sua paz",{din:-.2,f:"todos"},"jogo"],["Dez ingressos. Você escolhe quem.","A escolha fica com ele. A briga também",{at:{mente:.7},f:"dez"},"jogo"],["Não atender mais hoje.","Ele vai aparecer mesmo assim",{ener:3},"jogo"]]},
 jogo:{q:"pri",t:x=>x.s.f.todos?`Quarenta e um parentes atrás do banco. Tem corneta, tem faixa e tem marmita. Seu tio está dando instrução pro técnico adversário.`:x.s.f.dez?`Ele escolheu dez e brigou com trinta. Agora está sozinho no corredor do ginásio, de gravata, sem coragem de entrar.`:`Ele veio sem ingresso e está na porta com a tia Zélia, o namorado e uma travessa de farofa. O segurança quer saber se é verdade.`,f:x=>"Eu só queria que eles vissem que eu te conheço.",
  o:[["Levar todo mundo pra quadra depois do jogo.","Uma foto que não cabe na foto",{vest:4,fama:4,ener:-2},"fimBom"],["Você trabalha comigo agora. Cuida disso direito.","Ele chora. Depois faz planilha",{din:-.3,ener:5},()=>az()<.7?"fimBom":"fimMorno"],["Isso aqui é o meu trabalho, primo.","Verdade, dita alto demais",{fama:-3,vest:-2},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Setor da família",t:x=>`O clube deu nome àquele pedaço da arquibancada. A tia Zélia casou. Pediu a bola do jogo de presente e conseguiu.`,e:{ener:8,fama:3,vest:3}},
 fimMorno:{fim:"neutro",m:"Planilha",t:x=>`Seu primo agora manda a lista com dois dias de antecedência, em ordem alfabética. Ele se colocou em primeiro.`,e:{ener:3}},
 fimRuim:{fim:"ruim",m:"Domingo sem você",t:x=>`Teve almoço na casa da sua avó. Você soube pela foto. Tinha um prato vazio na ponta da mesa, e ninguém explicou.`,e:{ener:-6,fama:-1}}},

estalo:{n:"O estalo",r:[],cara:"A fisioterapeuta",el:()=>[],
 i:{q:"fis",t:x=>`Você ouviu um estalo no joelho ao subir a escada de casa. Não doeu. A fisioterapeuta apertou três lugares, e no terceiro você mentiu.`,f:x=>"Você fez uma cara. Eu trabalho com caras.",
  o:[["Doeu. No terceiro.","Ela já sabia",{ener:5,at:{mente:.5},f:"contou"},"exame"],["Um pouco. Dá pra jogar?","Metade da verdade",{ener:-2},"exame"],["Que cara? Essa é a minha cara.","Ela escreve alguma coisa",{ener:-7,f:"mentiu"},"exame"]]},
 exame:{q:"fis",t:x=>x.s.f.contou?`O exame mostrou uma inflamação pequena, daquelas que só viram problema quando ninguém fala. Ela montou um plano de três semanas.`:x.s.f.mentiu?`O joelho inchou no intervalo. Ela veio com gelo, sentou no chão do vestiário e não disse “eu avisei”. Foi pior.`:`O joelho aguenta, mas reclama. Ela colocou dois papéis na sua frente: um plano de três semanas e um termo de responsabilidade.`,f:x=>"Seu joelho não lê jornal. Ele não sabe que tem jogo grande.",
  o:[["Três semanas. Do seu jeito.","Chato, lento e certo",{ener:6,tecn:-2,at:{fisico:1.8}},"fimBom"],["Faço o plano e jogo menos minutos.","O técnico precisa concordar",{tecn:3,ener:2,at:{fisico:.7}},()=>az()<.6?"fimBom":"fimMorno"],["Me dá o papel que eu assino.","Coragem ou teimosia",{ener:-10,tecn:3,fama:3},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Escada sem barulho",t:x=>`Você subiu a escada de casa duas vezes, só pra ouvir o silêncio. Mandou o áudio pra ela. Doze segundos de nada.`,e:{ener:12,at:{fisico:.7}}},
 fimMorno:{fim:"neutro",m:"Sabe a previsão do tempo",t:x=>`O joelho melhorou. Só que agora ele avisa quando vai chover, e o time inteiro vem te perguntar.`,e:{ener:4}},
 fimRuim:{fim:"ruim",m:"Gelo até março",t:x=>`Você jogou todas, mancando em metade. Tem um saco de gelo com o seu nome no congelador do clube.`,e:{ener:-10,at:{fisico:-.5}}}},

giz:{n:"A carta de giz de cera",r:[],cara:"O menino da carta",el:()=>G().eu.din>=1?[]:null,
 i:{q:"men",t:x=>`Chegou uma carta escrita com giz de cera. É de um menino de oito anos. Ele diz que você é o segundo melhor jogador do mundo e explica o motivo em quatro páginas.`,f:x=>"O primeiro é o meu irmão. Mas ele parou de jogar.",
  o:[["Responder à mão. Quatro páginas também.","Você perde o cochilo da tarde",{ener:-2,at:{mente:.7},f:"carta"},"irmao"],["Convidar os dois pro jogo.","Quero conhecer o primeiro",{fama:3,f:"convite"},"irmao"],["Mandar uma foto autografada.","O padrão, em papel brilhante",{fama:1},"irmao"]]},
 irmao:{q:"men",t:x=>`${x.s.f.convite?"Eles vieram.":x.s.f.carta?"Ele decorou a sua carta e veio te ver.":"Ele devolveu a foto. Atrás dela, escreveu “obrigado, mas eu queria falar com você”. O clube trouxe os dois."} O irmão tem quinze anos e uma cadeira de rodas nova. Acertou nove arremessos seguidos no aquecimento.`,f:x=>"Viu? Eu falei que ele era o primeiro.",
  o:[["Pedir pro irmão me ensinar esse arremesso.","Ele não sabe que você está falando sério",{fama:4,vest:4,at:{tres:.9}},"fimBom"],["Pagar uma quadra adaptada no bairro deles.","Custa US$ 0,7 mi",{din:-.7,fama:6},"fimBom"],["Tirar a foto e correr pro vestiário.","O jogo já vai começar",{ener:2},"fimMorno"]]},
 fimBom:{fim:"bom",m:"O segundo melhor",t:x=>`O irmão voltou a jogar e já tem time. Chegou outra carta: você continua em segundo, mas agora com mais folga pro terceiro.`,e:{fama:6,vest:4,ener:6}},
 fimMorno:{fim:"neutro",m:"Papel brilhante",t:x=>`A foto dos três ficou boa. Está na parede da casa deles, um pouco abaixo da foto do irmão com a bola.`,e:{fama:2}}},

lasanha:{n:"A lasanha",r:["O cozinheiro"],el:e=>um(e.slice(0,10).filter(p=>!p.les).sort((a,b)=>(b.per.lea||0)-(a.per.lea||0))[0]),
 i:{q:"a",t:x=>`${x.a} convidou o time todo pra jantar na casa dele. Ele cozinhou o dia inteiro. Você foi o único que apareceu, e a lasanha é pra dezoito pessoas.`,f:x=>"O pessoal deve estar no trânsito. Faz três horas.",
  o:[["Comer até não aguentar mais.","Está crua no meio",{a:14,ener:-5,f:"comeu"},"grupo"],["Ligar pra cada um, da cozinha dele.","Alguém vai ouvir umas verdades",{a:8,vest:3,f:"ligou"},"grupo"],["Dizer que também já estava de saída.","Ele guarda a sua parte num pote",{a:-9},"grupo"]]},
 grupo:{q:"a",t:x=>`${x.s.f.ligou?"Às onze da noite chegaram seis, de pijama e sem graça.":x.s.f.comeu?"No dia seguinte você passou mal, e o time inteiro descobriu por quê.":"No dia seguinte tinha um pote com o seu nome na geladeira do clube."} ${x.a} quer tentar de novo na sexta. Desta vez colou um cartaz.`,f:x=>"Agora vai ter opção sem glúten. Eu acho que é sem glúten.",
  o:[["Eu busco o pessoal. Um por um.","Ninguém escapa de você",{a:11,vest:8,ener:-3},"fimBom"],["Cada um leva um prato.","A mesa vai ficar esquisita",{a:6,vest:5},()=>az()<.7?"fimBom":"fimMorno"],["Sexta eu não posso, cara.","Ele tira o cartaz",{a:-12,vest:-4},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Dezoito pratos",t:x=>`Vieram todos, até o técnico, que lavou a louça. Agora tem jantar toda última sexta do mês. A lasanha continua crua no meio e ninguém tem coragem de falar.`,e:{a:9,vest:9}},
 fimMorno:{fim:"neutro",m:"Quatro saladas",t:x=>`Sete pessoas, quatro saladas de batata e um pudim. Deu pra rir. Não deu pra jantar.`,e:{a:4,vest:3}},
 fimRuim:{fim:"ruim",m:"Pote na geladeira",t:x=>`O pote ficou lá até alguém jogar fora. ${x.a} passou a comer no carro, com o rádio ligado.`,e:{a:-9,vest:-4}}},

idolo:{n:"O ídolo no outro banco",r:[],cara:"Seu ídolo",el:()=>[],
 i:{q:"ido",t:x=>`O cara do pôster no seu quarto de infância virou auxiliar técnico de um rival. Hoje ele te esperou no túnel e sabia o seu nome.`,f:x=>"Você corre bem. Mas olha pro chão quando está cansado. Todo mundo já percebeu.",
  o:[["Pedir pra ele me mostrar.","O orgulho espera lá fora",{at:{drible:1.2},f:"pediu"},"poster"],["Contar do pôster.","Ele fica vermelho",{fama:2,at:{mente:.5},f:"poster"},"poster"],["Hoje eu te mostro o chão.","Ele levanta uma sobrancelha",{fama:4,ener:-3},"poster"]]},
 poster:{q:"ido",t:x=>x.s.f.pediu?`Ele chegou às sete da manhã, com joelheira velha e café. Mostrou o drible que acabou com três carreiras. Depois precisou sentar um pouco.`:x.s.f.poster?`Ele mandou entregar um pacote: o pôster original, sem assinatura. No bilhete estava escrito “assina você e me devolve”.`:`Depois do jogo ele voltou ao túnel. Riu, balançou a cabeça e mostrou, com duas moedas no chão, onde você errou o pé.`,f:x=>"Ninguém me avisou que a parte boa passa rápido. Então eu estou te avisando.",
  o:[["Perguntar do que ele se arrepende.","A resposta demora",{at:{mente:1.4}},"fimBom"],["Jogar um contra um, até cinco.","Ele não vai aliviar",{at:{drible:.9,final:.5},ener:-4},"fimBom"],["Agradecer e ir pro ônibus.","Já está todo mundo esperando",{tecn:2},"fimMorno"]]},
 fimBom:{fim:"bom",m:"O outro lado do pôster",t:x=>`Ele te liga depois de toda derrota. Nunca fala do jogo. Pergunta o que você jantou e se dormiu.`,e:{at:{mente:.8,drible:.5},ener:5}},
 fimMorno:{fim:"neutro",m:"Um aceno no túnel",t:x=>`Quando os times se enfrentam, ele acena com a cabeça. Você passou a correr olhando pra frente.`,e:{at:{drible:.4}}}},

insonia:{n:"Três da manhã",r:[],cara:"A psicóloga do clube",el:()=>[],
 i:{q:"psi",t:x=>`Faz dez noites que você acorda às três. O teto do seu quarto tem catorze manchas. A psicóloga do clube ouviu isso e não anotou nada.`,f:x=>"E o que passa na sua cabeça na mancha número quinze?",
  o:[["Que um dia vão descobrir que eu não sou tão bom.","Foi difícil dizer em voz alta",{ener:7,at:{mente:1.2},f:"abriu"},"noite"],["O jogo. Eu jogo ele de novo, inteiro.","Você faz isso desde os doze anos",{ener:3,at:{mente:.6}},"noite"],["Nada. Só preciso de um colchão melhor.","Ela pergunta a marca do colchão",{ener:-4,f:"colchao"},"noite"]]},
 noite:{q:"psi",t:x=>`${x.s.f.colchao?"O colchão novo chegou. Às três da manhã, você estava acordado nele.":x.s.f.abriu?"Você dormiu seis horas seguidas. Depois acordou às três e, desta vez, ligou pra ela.":"As noites melhoraram um pouco. Hoje, às três, o celular acendeu: era um colega acordado também."} Amanhã tem jogo.`,f:x=>"Você não precisa resolver tudo hoje. Só precisa parar de lutar com a madrugada.",
  o:[["Escrever tudo num caderno e fechar.","Dezesseis linhas. A última é curta",{ener:9,at:{mente:.9}},"fimBom"],["Contar pro time que eu não durmo.","Você não era o único",{vest:9,ener:4},"fimBom"],["Tomar mais um café e seguir.","Amanhã você vê isso",{ener:-9},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Catorze manchas",t:x=>`Você mandou pintar o teto. O pintor perguntou se podia deixar uma mancha. Você deixou, e hoje nem lembra onde ela fica.`,e:{ener:13,at:{mente:.7}}},
 fimRuim:{fim:"ruim",m:"Mancha dezoito",t:x=>`Você dormiu no ônibus, no avião e, uma vez, no banco de reservas. A câmera pegou.`,e:{ener:-9,fama:-3,tecn:-3}}},

microfone:{n:"Duas horas de conversa",r:["O assunto"],el:e=>um(e.slice(0,6).find(p=>!p.les)),
 i:{q:"rep",t:x=>`Você foi a um programa de entrevista e ficou duas horas à vontade. No fim, a repórter perguntou de ${x.a}, como quem pergunta as horas.`,f:x=>"Entre nós: ele é tão bom quanto dizem?",
  o:[["Melhor. E ele chega antes de todo mundo.","Verdade e elogio na mesma frase",{a:12,vest:3,f:"elogio"},"corte"],["É. Mas eu ganho dele no treino.","Brincadeira. Será que soa assim?",{a:-3,fama:5,f:"piada"},"corte"],["Prefiro não falar.","O silêncio também dá manchete",{a:-7,fama:2},"corte"]]},
 corte:{q:"a",t:x=>`Das duas horas, a Rede escolheu sete segundos. ${x.s.f.elogio?`O corte diz “chega antes de todo mundo” e a legenda diz “fominha”.`:x.s.f.piada?`O corte diz “eu ganho dele”, sem o riso depois.`:`O corte é só a sua pausa. Quatro segundos de pausa, com música triste.`} ${x.a} está vendo no celular quando você entra.`,f:x=>"Você viu isso? Fala que não é o que parece.",
  o:[["Sentar e ver as duas horas com ele.","Com pipoca. Ele dorme na primeira",{a:15,ener:-2},"fimBom"],["Gravar um vídeo nós dois, zoando o corte.","A Rede adora uma resposta",{a:9,fama:6},"fimBom"],["Se você acredita em corte, problema seu.","Agora parece o que parece",{a:-15,vest:-5},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Versão completa",t:x=>`O vídeo inteiro passou o corte em audiência. Descobriram que, no minuto noventa, você conta como ${x.a} te emprestou dinheiro pra pizza na estreia.`,e:{a:8,fama:5,vest:3}},
 fimRuim:{fim:"ruim",m:"Sete segundos",t:x=>`A entrevista tem duas horas. As pessoas viram sete segundos. ${x.a} também.`,e:{a:-9,vest:-5,fama:2}}},

prova:{n:"A última prova",r:[],cara:"Sua professora",el:()=>[],
 i:{q:"prf",t:x=>`Sua antiga professora de matemática te achou na saída do ginásio. Ela trouxe uma pasta amarela. Falta uma prova, uma só, pra você terminar os estudos.`,f:x=>"Eu guardei a sua carteira. Quer dizer, guardaram outra coisa em cima, mas é a sua.",
  o:[["Me passa a matéria. Vou estudar no avião.","Você vai ouvir piada até lá",{ener:-4,at:{mente:1.3},f:"estuda"},"dia"],["Eu nunca fui bom nisso, professora.","Ela já ouviu essa",{at:{mente:.4}},"dia"],["Eu já ganho mais que a escola inteira.","Ela fecha a pasta devagar",{fama:-3,f:"feio"},"dia"]]},
 dia:{q:"prf",t:x=>x.s.f.feio?`Ela deixou a pasta com o porteiro. Dentro tinha a sua redação do último ano: “O que eu quero ser”. Você não falava só de basquete.`:x.s.f.estuda?`O avião inteiro virou sala de aula. O pivô te tomou a tabuada e o massagista discutiu com o livro. A prova é amanhã, às oito.`:`Ela mandou exercícios por mensagem, um por dia. Você respondeu três. Depois respondeu todos. A prova é amanhã, às oito.`,f:x=>"Pode vir de uniforme. Só não pode colar.",
  o:[["Chegar às sete, com lápis apontado.","Mais nervoso que em final",{ener:-3,at:{mente:1.2},vest:3},"fimBom"],["Pedir mais uma semana pra estudar.","Ela já esperou anos",{at:{mente:.6}},()=>az()<.6?"fimBom":"fimMorno"],["Amanhã tem treino. Deixa pra lá.","A pasta continua amarela",{tecn:2},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Sete e meio",t:x=>`Você tirou sete e meio. Colou a prova no armário, em cima da foto do seu melhor jogo. O time pediu bis e já tem dois matriculados.`,e:{vest:6,fama:5,at:{mente:.8}}},
 fimMorno:{fim:"neutro",m:"A pasta amarela",t:x=>`A pasta está na sua estante. De vez em quando você resolve uma conta, escondido, e confere no fim do livro.`,e:{at:{mente:.4}}}},

juiz:{n:"O juiz e você",r:[],cara:"O juiz",el:()=>[],
 i:{q:"jui",t:x=>`Ele marcou a sua quinta falta em cima de nada. O ginásio veio abaixo. Você olhou pra ele, ele olhou pra você, e os dois sabiam.`,f:x=>"Fala com calma. Eu estou ouvindo.",
  o:[["Você errou. Mas eu também erro.","Ele demora um segundo a mais pra apitar",{tecn:3,at:{mente:.7},f:"calma"},"padaria"],["Bater palma bem devagar.","A arena acompanha. O juiz também sabe contar",{fama:7,tecn:-5,f:"palma"},"padaria"],["Falar o que eu acho, com detalhes.","Dois lances livres pra eles",{fama:3,tecn:-8,f:"palma"},"padaria"]]},
 padaria:{q:"jui",t:x=>`Folga. Você entra numa padaria e ele está na fila, de chinelo, com a filha no colo. ${x.s.f.palma?"A menina te reconheceu e começou a bater palma, bem devagar.":"A menina pergunta se você é o moço educado."}`,f:x=>"Eu revi o lance onze vezes. Errei. Não durmo direito quando erro.",
  o:[["Pagar o pão dele.","A fila inteira filma",{fama:5,at:{mente:.8}},"fimBom"],["Me explica como você enxerga a falta.","Aula grátis entre os sonhos e o pão",{at:{defesa:1.5}},"fimBom"],["Fingir que não vi.","Ele viu que você viu",{},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Dois pães na chapa",t:x=>`Ele continua marcando as suas faltas, só que agora você sabe o motivo de cada uma. A menina manda oi quando ele apita na cidade.`,e:{at:{defesa:.8},tecn:3,fama:2}},
 fimMorno:{fim:"neutro",m:"Fila do pão",t:x=>`Vocês nunca falaram da padaria. No jogo seguinte ele não marcou uma falta duvidosa. Pode ter sido coincidência.`,e:{}}},

aposta:{n:"Do meio da quadra",r:["O apostador"],el:e=>um(e.slice(2,12).filter(p=>!p.les).sort((a,b)=>(b.per.vit||0)-(a.per.vit||0))[0]),
 i:{q:"a",t:x=>`Fim de treino. ${x.a} quer apostar: um arremesso do meio da quadra pra cada um. Quem errar raspa a cabeça. O time já está formando a roda.`,f:x=>"Meu cabelo levou dois anos. Olha a confiança.",
  o:[["Aceito. Você primeiro.","Ele nem piscou",{a:8,vest:4,f:"topou"},"bola"],["Aceito, mas quem perder também lava os uniformes.","Você subiu a aposta",{a:6,vest:6,f:"topou"},"bola"],["Meu cabelo não entra em aposta.","A roda desanima",{a:-5,vest:-3},"bola"]]},
 bola:{q:"a",t:x=>x.s.f.topou?`Ele errou por um palmo. A sua bateu no aro, subiu, e o ginásio inteiro parou de respirar. Caiu dentro. A maquininha apareceu do nada.`:`Sem você, ele apostou com o roupeiro e perdeu. Está sentado numa cadeira no meio da quadra, de toalha no pescoço, olhando pra você.`,f:x=>"Vai logo, antes que eu mude de ideia.",
  o:[["Raspar a dele e depois a minha.","Ninguém fica careca sozinho",{a:18,vest:10},"fimBom"],["Só uma listra. Ele escolhe onde.","Misericórdia com humor",{a:9,vest:4},"fimBom"],["Raspar e postar antes de ele ver no espelho.","Risada garantida, menos a dele",{a:-13,fama:6},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Clube dos carecas",t:x=>`No jogo seguinte, quatro jogadores entraram de cabeça raspada. A torcida achou que era promessa. ${x.a} disse que era, e agora é.`,e:{a:9,vest:8,fama:3}},
 fimRuim:{fim:"ruim",m:"Touca no aquecimento",t:x=>`${x.a} jogou de touca até o técnico mandar tirar. O vídeo passou de três milhões. Ele não ri quando alguém comenta.`,e:{a:-9,vest:-4}}},

muro:{n:"Marca ele",r:[],el:()=>[],
 i:{q:"tec",t:x=>`${x.tec} fechou a porta da sala e colocou uma foto na mesa. É o cestinha do próximo adversário. Ninguém segurou ele neste mês.`,f:x=>"Preciso de alguém disposto a fazer zero ponto e sair feliz. Conhece?",
  o:[["Pode apagar o meu nome do ataque.","Ele apaga na hora",{tecn:12,fama:-3,f:"zero"},"noite"],["Marco. Mas quero a bola no fim.","Um pedido justo",{tecn:5,fama:1},"noite"],["Eu sou pago pra fazer cesta.","Ele guarda a foto",{tecn:-10,fama:2,f:"nao"},"noite"]]},
 noite:{q:"tec",t:x=>x.s.f.nao?`Outro foi no seu lugar e levou 47 pontos. No último quarto, ${x.tec} olhou pro banco e parou em você.`:`Três quartos grudado nele. Você sabe o perfume, o nome do cachorro e que ele puxa a meia antes de ir pra esquerda. ${x.tec} pediu tempo.`,f:x=>x.s.f.nao?"E agora? Continua sendo só cesta?":"Ele cansou. Você também. Quem aguenta mais seis minutos?",
  o:[["Eu. Ele puxou a meia quatro vezes.","Você já sabe pra onde ele vai",{at:{defesa:2},ener:-8,tecn:5},"fimBom"],["Dobra a marcação que eu fecho o resto.","Inteligente, menos heroico",{at:{defesa:1},tecn:4,ener:-3},()=>az()<.65?"fimBom":"fimMorno"],["Troca. Não sinto as pernas.","Honesto. O corpo agradece",{ener:3,tecn:-3},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Meia puxada",t:x=>`Ele errou as seis últimas. Na saída, perguntou como você sabia. Você apontou pra meia. Dizem que agora ele joga sem.`,e:{tecn:8,vest:6,fama:4,at:{defesa:.6}}},
 fimMorno:{fim:"neutro",m:"Trinta e um",t:x=>`Ele fez 31. A média era 38. O estatístico do clube te mandou parabéns, com um gráfico.`,e:{tecn:4}}},

ronco:{n:"O ronco",r:["Quem ronca"],el:e=>um(e.slice(3,13).filter(p=>!p.les).sort((a,b)=>(b.kg||0)-(a.kg||0))[0]),
 i:{q:"a",t:x=>`O hotel lotou e você dividiu o quarto com ${x.a}. Ele ronca. Não é um ronco qualquer: o quadro caiu da parede às duas da manhã.`,f:x=>"Dormi feito um anjo. E você?",
  o:[["A gente precisa conversar sobre esse anjo.","Direto, com olheira",{a:7,ener:-4,f:"falou"},"medico"],["Gravar e usar de toque no celular.","O vestiário vai adorar",{a:-2,vest:7,ener:-4,f:"gravou"},"medico"],["Dormi bem, obrigado.","São mais três noites de viagem",{a:3,ener:-9},"medico"]]},
 medico:{q:"a",t:x=>`${x.s.f.gravou?"O médico ouviu o seu toque de celular e não riu.":x.s.f.falou?"Ele levou a sério e foi ao médico do clube.":"Você cochilou no treino, e o médico quis saber por quê."} O exame saiu: ${x.a} para de respirar quarenta vezes por noite. Tem tratamento, com uma máquina e uma máscara.`,f:x=>"Vou dormir com cara de piloto de avião. Quem vai querer dividir quarto comigo?",
  o:[["Eu. Bota essa máscara, comandante.","Ele ri pela primeira vez no dia",{a:18,vest:4},"fimBom"],["Pede um quarto só pra você. Você merece.","Gentil, e bom pra todo mundo",{a:6,ener:4},"fimMorno"],["Boa pergunta.","Era pra ser piada",{a:-11},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Boa noite, comandante",t:x=>`${x.a} dorme, treina melhor e parou de cochilar no ônibus. Antes de apagar a luz, ele anuncia a altitude e a temperatura lá fora.`,e:{a:10,ener:9,vest:4}},
 fimMorno:{fim:"neutro",m:"Quartos vizinhos",t:x=>`Cada um no seu quarto. Às vezes ele bate na parede pra dar boa noite. Você bate de volta.`,e:{a:4,ener:5}},
 fimRuim:{fim:"ruim",m:"Máscara na mala",t:x=>`Ele leva a máquina nas viagens e não tira da mala. Diz que esqueceu. O quadro do hotel caiu de novo.`,e:{a:-7,ener:-3}}},

musica:{n:"Quem manda no som",r:["O DJ"],el:e=>um(e.slice(1,12).filter(p=>!p.les).sort((a,b)=>(b.per.t=="marrento")-(a.per.t=="marrento"))[0]),
 i:{q:"a",t:x=>`O som do vestiário é de ${x.a} há dois anos. Só que são as mesmas onze músicas há dois anos. Hoje o grupo te empurrou pra perto da caixa.`,f:x=>"Encostou no cabo, perdeu o dedo.",
  o:[["Uma música minha. Se o time perder, nunca mais.","Você apostou o próprio gosto",{a:3,vest:6,f:"uma"},"lista"],["Perguntar por que são essas onze.","Ninguém nunca perguntou",{a:12,f:"porque"},"lista"],["Puxar o cabo.","O silêncio foi enorme",{a:-14,vest:2,f:"cabo"},"lista"]]},
 lista:{q:"a",t:x=>x.s.f.porque?`Eram as músicas do carro do pai dele, na ordem do CD. A faixa sete pula porque o CD era riscado. Ele achou o arquivo com o defeito e tudo.`:x.s.f.uma?`${x.jogo} Sua música tocou antes. Hoje, quando você chegou, ela estava na lista. No lugar doze.`:x.s.f.cabo?`Ele trouxe uma caixa maior. Tem cadeado.`:`O som continuou igual. Ontem, a caixa queimou na faixa sete, e ${x.a} ficou parado olhando pra ela.`,f:x=>"São onze músicas por um motivo. Mas cabe mais coisa aí, eu acho.",
  o:[["Cada um coloca uma. As onze ficam.","A lista vira do time",{a:12,vest:10},"fimBom"],["Dia de jogo é seu. Treino é nosso.","Tratado de paz",{a:6,vest:4},"fimMorno"],["Eu uso fone e pronto.","Cada um no seu mundo",{a:-5,vest:-5},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Faixa sete",t:x=>`A lista tem vinte e nove músicas. Na faixa sete, quando pula, o vestiário inteiro canta o pedaço que falta.`,e:{a:9,vest:8}},
 fimMorno:{fim:"neutro",m:"Tratado do som",t:x=>`O tratado foi assinado num esparadrapo e colado na caixa. Já teve duas violações, as duas do massagista.`,e:{a:3,vest:2}},
 fimRuim:{fim:"ruim",m:"Todo mundo de fone",t:x=>`Hoje são quinze pessoas de fone num vestiário calado. Alguém pediu esparadrapo três vezes e ninguém ouviu.`,e:{a:-5,vest:-6}}},

roupeiro:{n:"Trinta e dois anos de toalha",r:[],cara:"O roupeiro",el:()=>[],
 i:{q:"rou",t:x=>`O roupeiro do clube se aposenta no fim do ano, depois de trinta e dois anos. Ele te contou isso dobrando toalha, sem levantar os olhos.`,f:x=>"Vi quatro ginásios e uns trezentos jogadores. Sabe em quantos jogos eu sentei na arquibancada? Nenhum.",
  o:[["No próximo, você senta na primeira fila.","E quem dobra as toalhas?",{vest:7,f:"fila"},"dia"],["Me conta quem foi o mais bagunceiro.","Você perde a hora. Vale a pena",{at:{mente:.8},ener:2,f:"conta"},"dia"],["Parabéns, chefe. Tem toalha limpa?","Tem. Sempre tem",{vest:-3},"dia"]]},
 dia:{q:"rou",t:x=>`${x.s.f.fila?"Ele foi, de terno emprestado, e levantou três vezes pra recolher copo.":x.s.f.conta?"Ele te contou histórias por uma semana. Você já sabe onde estão enterradas duas alianças e um troféu.":"O armário dele já está quase vazio. Sobrou uma foto do time de trinta anos atrás, com ele no canto, cortado ao meio."} Falta o último jogo dele.`,f:x=>"Não quero festa. Se tiver festa, quem limpa sou eu.",
  o:[["Hoje a gente dobra as toalhas. Você assiste.","Quinze gigantes e muita toalha torta",{vest:12,ener:-3},"fimBom"],["Pagar a viagem que ele nunca fez.","Custa US$ 0,2 mi",{din:-.2,vest:7},"fimBom"],["Respeitar. Sem festa.","Ele pediu, afinal",{vest:1},"fimMorno"]]},
 fimBom:{fim:"bom",m:"A foto inteira",t:x=>`Tiraram a foto do ano com ele no meio, sentado, segurando a bola. As toalhas daquele dia estão tortas até hoje e ninguém deixa mexer.`,e:{vest:9,fama:3,ener:4}},
 fimMorno:{fim:"neutro",m:"Luz apagada",t:x=>`Ele apagou a luz do vestiário, como sempre, e foi embora. No seu armário tinha uma toalha com o seu número bordado.`,e:{vest:3}}}
};
const HT={
caderno:{n:"O caderno do craque",r:["O craque"],el:e=>um(e.find(p=>!p.les)),
 i:{q:"a",t:x=>`${x.a} deixou um caderno na sua mesa. São quarenta jogadas desenhadas à mão. Na capa está escrito “pra quando você cansar das suas”.`,f:x=>"Não é crítica. Tá, é um pouco.",
  o:[["Escolhe três. A gente testa amanhã.","Ele vai dormir com o caderno",{a:13,fam:4},"pagina"],["Por que você não me falou antes?","Abre a conversa",{a:7,grupo:2},"pagina"],["Vou ler. Mas quem desenha sou eu.","O dono gosta. Ele, não",{a:-7,conf:2},"pagina"]]},
 pagina:{q:"a",t:x=>`${x.jogo} No fim, ${x.a} mudou a sua jogada em plena quadra e usou a página 17 do caderno. O banco inteiro virou pra ver a sua cara.`,f:x=>"Eu devia ter avisado. Mas você viu como eles ficaram perdidos?",
  o:[["A página 17 agora é nossa.","O time aprende uma jogada nova",{a:14,fam:7,grupo:4},"fimBom"],["Boa. Da próxima vez, me avisa.","Firme, sem humilhar",{a:5,grupo:2},()=>az()<.6?"fimBom":"fimMorno"],["Banco no próximo treino. Aqui tem comando.","O grupo fica quieto",{a:-17,grupo:-4,conf:4},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Página 17",t:x=>`Outros técnicos já tentam copiar. ${x.a} começou um segundo caderno e pediu pra você escrever a capa.`,e:{a:10,fam:7,grupo:3}},
 fimMorno:{fim:"neutro",m:"Combinado é combinado",t:x=>`Agora ele levanta a mão antes de mudar a jogada. Às vezes você deixa.`,e:{a:3,fam:3}},
 fimRuim:{fim:"ruim",m:"Caderno fechado",t:x=>`${x.a} faz exatamente o que você pede. Nem um passo a mais. O caderno apareceu no lixo do vestiário.`,e:{a:-10,fam:-5}}},

auxiliar:{n:"A proposta do auxiliar",r:[],cara:"Seu auxiliar",el:()=>[],
 i:{q:"aux",t:x=>`Seu auxiliar pede pra falar de porta fechada. Outro time ofereceu pra ele o cargo de técnico principal, e a resposta é até sexta.`,f:x=>"Tudo que eu sei eu aprendi aqui. Se você disser fica, eu fico.",
  o:[["Vai. Você está pronto.","Você perde um braço direito",{grupo:3,fam:-3},"longe"],["Fica até junho. Depois eu mesmo ligo pra eles.","Um favor com data",{fam:5},"perto"],["Quem te garante que lá é melhor?","Ele fica, com uma pulga atrás da orelha",{grupo:-2,fam:2},"perto"]]},
 longe:{q:"aux",t:x=>`Primeiro jogo dele no comando. Ele te ligou do vestiário, vinte minutos antes da bola subir. Dava pra ouvir a respiração.`,f:x=>"Está todo mundo me olhando. O que eu falo?",
  o:[["O que você queria ouvir quando jogava.","Ele anota na mão",{grupo:4,conf:2},"fimBom"],["Pouco. Eles já sabem jogar.","Conselho de quem já errou nisso",{fam:4},"fimBom"],["Agora somos rivais. Se vira.","Ele ri. Você também, mais ou menos",{},"fimMorno"]]},
 perto:{q:"aux",t:x=>`Desde que ficou, ele é o primeiro a chegar. Hoje discordou de você na frente do elenco. O pior: ele estava certo.`,f:x=>"Desculpa. Eu devia ter falado em particular.",
  o:[["Fala na frente de todos mesmo. Ganha o time.","O grupo percebe que pode falar",{grupo:7,fam:5},"fimBom"],["Em particular é melhor.","Justo",{grupo:1},"fimMorno"],["A última palavra aqui é minha.","Ele abaixa os olhos",{grupo:-6,fam:-4},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Escola",t:x=>`Perguntaram quem é o mentor dele. Ele falou de você por onze minutos. O repórter só tinha pedido um nome.`,e:{conf:4,grupo:3,torc:3}},
 fimMorno:{fim:"neutro",m:"Cada um no seu banco",t:x=>`Vocês ainda trocam mensagem de madrugada, sempre sobre basquete. Nunca um “tudo bem?”.`,e:{}},
 fimRuim:{fim:"ruim",m:"Prancheta muda",t:x=>`Ele parou de dar opinião. Você percebeu no quarto jogo seguido em que ninguém te avisou do erro.`,e:{fam:-6,grupo:-2}}},

troca:{n:"A vaga do veterano",r:["O veterano","O garoto"],el:e=>{const a=velho(e.slice(0,9),29),b=jovem(e.filter(p=>p!=a),25,1);return a&&b?[a,b]:null},
 i:{q:"a",t:x=>`Os números são claros: o time cresce quando ${x.b} entra no lugar de ${x.a}. O veterano também leu os números, e chegou antes de você na sua sala.`,f:x=>"Fala logo. Prefiro ouvir de você do que ler por aí.",
  o:[["Preciso de você no banco, e ensinando ele.","Duro e respeitoso",{a:-3,b:9,grupo:4,f:"claro"},"fama"],["A vaga é sua até ele tomar em quadra.","O garoto vai correr atrás",{a:10,b:-5},"fama"],["Não decidi nada ainda.","Todo mundo sabe que decidiu",{a:-10,b:-4,grupo:-2},"fama"]]},
 fama:{q:"b",t:x=>`${x.b} fez o melhor jogo da vida e, na entrevista, esqueceu de agradecer quem ensinou. ${x.a} via pela TV do vestiário. Desligou no meio.`,f:x=>"Professor, eu fui mal ali, né?",
  o:[["Foi. Conserta hoje.","Sem rodeio",{b:4,a:11,grupo:4},"fimBom"],["Amanhã você traz o café da manhã dele.","Duas semanas de pão de queijo",{a:9,b:7},"fimBom"],["Joga bem e deixa o resto comigo.","O veterano ouviu do corredor",{b:3,a:-11},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Passagem de bastão",t:x=>`${x.b} deu o tênis do jogo pra ${x.a}. O veterano disse que era pequeno demais. Está pendurado no armário dele até hoje.`,e:{a:8,b:9,grupo:5}},
 fimRuim:{fim:"ruim",m:"TV desligada",t:x=>`${x.a} cumpre o horário, e só. Os mais velhos pararam de ficar depois do treino.`,e:{a:-9,grupo:-6}}},

quieto:{n:"Nove dias quieto",r:["O quieto"],el:e=>um(e.slice(2,10).filter(p=>!p.les).sort((a,b)=>(b.per.t=="calmo")-(a.per.t=="calmo"))[0]),
 i:{q:"a",t:x=>`${x.a} não conversa com ninguém há nove dias. Treina certo, joga certo e some. O roupeiro achou o almoço dele intacto.`,f:x=>"Tá tudo bem, professor.",
  o:[["Guardar a prancheta e só sentar do lado.","Silêncio também fala",{a:11},"conta"],["Não está. E eu tenho a tarde toda.","Direto ao ponto",{a:7},"conta"],["Então tá. Treino às dez.","Ele esperava que você insistisse",{a:-9,f:"frio"},"conta"]]},
 conta:{q:"a",t:x=>x.s.f.frio?`Ele faltou ao treino. Você foi até a casa dele. A porta estava aberta e a mala, no corredor.`:`No ônibus, ele sentou ao seu lado. Levou uma hora de estrada até falar.`,f:x=>"Prometi que ia no aniversário do meu irmão. Tinha jogo. Ele tem nove anos e não atende mais as minhas ligações.",
  o:[["O avião sai às seis. O jogo é problema nosso.","O dono pode estranhar",{a:19,grupo:4,conf:-3},"fimBom"],["Traz ele. Senta no banco com a gente.","Tem uniforme pequeno na loja",{a:15,torc:3},"fimBom"],["Isso se resolve nas férias.","Ele concorda com a cabeça",{a:-13},"fimRuim"]]},
 fimBom:{fim:"bom",m:"O menor do banco",t:x=>`O irmão de ${x.a} pediu tempo antes de você. O juiz quase deu. Depois do jogo, os dois arremessaram até apagarem a luz.`,e:{a:12,grupo:5,torc:3}},
 fimRuim:{fim:"ruim",m:"Tudo bem, professor",t:x=>`${x.a} continua respondendo que está tudo bem. Você parou de acreditar, e ele percebeu.`,e:{a:-8,grupo:-3}}},

sobrinho:{n:"O sobrinho do dono",r:[],cara:"O dono",el:()=>[],
 i:{q:"dono",t:x=>`O dono aparece no treino com um rapaz de terno e tablet. É o sobrinho dele. Fez um curso de três semanas.`,f:x=>"Ele vai te ajudar com a escalação. Trata bem.",
  o:[["Senta do meu lado e me mostra o que tem.","O dono sorri. O elenco se olha",{conf:6,grupo:-2,f:"lado"},"grafico"],["Bem-vindo. Começa carregando as bolas.","O elenco adora",{conf:-3,grupo:6,f:"bolas"},"grafico"],["Escalação é comigo.","O dono anota mentalmente",{conf:-9,grupo:5},"grafico"]]},
 grafico:{q:"sob",t:x=>`${x.s.f.bolas?"Duas semanas carregando bolas, e ele já sabe o nome do filho de todo mundo.":x.s.f.lado?"Ele fala demais, mas chega cedo e escuta.":"Ele continuou vindo, mesmo sem convite, e senta na última fileira."} Hoje trouxe um gráfico: seu time perde o fôlego sempre no mesmo minuto.`,f:x=>"Posso estar errado. Mas olha o minuto oito do terceiro quarto.",
  o:[["Vamos testar hoje, com o seu nome na ideia.","Se der certo, o dono vai saber",{conf:9,fam:5,cans:-9},"fimBom"],["Vou olhar com calma.","Educado",{conf:1,cans:-3},"fimMorno"],["Tablet não joga.","O tio dele vai ouvir essa",{conf:-8},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Minuto oito",t:x=>`Trocar os titulares um minuto antes mudou o terceiro quarto. O rapaz pediu pra não contarem que foi ele. O tio contou pra cidade inteira.`,e:{conf:8,cans:-8,grupo:3}},
 fimMorno:{fim:"neutro",m:"Pasta de gráficos",t:x=>`Ele deixa um gráfico novo na sua mesa toda segunda. Você já leu três. Um era bom.`,e:{conf:2}},
 fimRuim:{fim:"ruim",m:"Jantar de família",t:x=>`O assunto do jantar de domingo na casa do dono foi você. Ninguém te contou o que foi dito.`,e:{conf:-6}}},

hotel:{n:"Quarto 308",r:["Um","O outro"],el:e=>{const l=e.slice(0,10).filter(p=>!p.les),a=l.find(p=>p.per.t=="marrento")||l[2],b=l.filter(p=>p!=a)[3];return a&&b?[a,b]:null},
 i:{q:"b",t:x=>`${x.a} e ${x.b} brigaram no avião por causa de um jogo de cartas. No hotel, a reserva errada botou os dois no quarto 308.`,f:x=>"Professor, ou troca o quarto, ou troca um de nós.",
  o:[["O quarto fica. Café às sete.","Vai ser uma noite longa",{a:-3,b:-4,f:"fica"},"cafe"],["Troco, se amanhã vocês derem a palestra juntos.","Os dois fazem careta igual",{grupo:4},"cafe"],["Troco. Não quero confusão.","Fácil demais",{a:2,b:2,grupo:-2},"cafe"]]},
 cafe:{q:"a",t:x=>`Sete da manhã. ${x.s.f.fica?"Os dois aparecem juntos, sem dormir, com um baralho":"Cada um dormiu no seu quarto, mas eles aparecem juntos, com um baralho"} e um plano de marcação desenhado no verso do cardápio.`,f:x=>"A gente ainda não se gosta. Mas isso aqui funciona.",
  o:[["Então é assim que a gente marca hoje.","O cardápio vai pro quadro",{a:11,b:11,fam:6,grupo:3},"fimBom"],["Bom plano. Agora dorme, os dois.","Pernas primeiro",{a:5,b:5,cans:-6},"fimMorno"],["Baralho em véspera de jogo? Multa.","Acharam que você ia rir",{a:-12,b:-12,conf:2},"fimRuim"]]},
 fimBom:{fim:"bom",m:"O cardápio do 308",t:x=>`O hotel pediu o cardápio de volta. ${x.a} e ${x.b} pagaram do próprio bolso e mandaram emoldurar.`,e:{a:9,b:9,fam:6,grupo:4}},
 fimMorno:{fim:"neutro",m:"Partida adiada",t:x=>`A briga acabou, o jogo de cartas não. Está 212 a 209.`,e:{a:3,b:3}},
 fimRuim:{fim:"ruim",m:"Quartos separados",t:x=>`Agora eles concordam em uma coisa: em você.`,e:{a:-8,b:-8,grupo:-4}}},

prancheta:{n:"A prancheta sumiu",r:["O capitão"],el:e=>um(e.slice(0,6).filter(p=>!p.les).sort((a,b)=>b.idade-a.idade)[0]),
 i:{q:"aux",t:x=>`A prancheta com as jogadas da semana sumiu do vestiário visitante. No dia seguinte, o próximo adversário treinou de portas fechadas.`,f:x=>"Ou é coincidência, ou eles sabem tudo.",
  o:[["Deixa eles acharem que sabem.","O grupo adora um plano torto",{grupo:5,f:"isca"},"achou"],["Muda tudo hoje à noite.","Seguro e cansativo",{fam:-5,cans:6,f:"muda"},"achou"],["Reclama com a liga.","O dono aprova. A torcida ri",{conf:3,torc:-2},"achou"]]},
 achou:{q:"a",t:x=>`${x.s.f.isca?"Primeira jogada: o time deles correu inteiro pro lado errado. ":x.s.f.muda?"Ninguém lembrava direito das jogadas novas, nem você. ":"A liga respondeu em uma linha: sem provas. "}Na volta, ${x.a} achou a prancheta embaixo de um banco do ônibus. Ela nunca tinha saído dali.`,f:x=>"E agora, o que a gente faz com ela?",
  o:[["Pendura no vestiário. Virou amuleto.","Superstição não perde jogo",{a:8,grupo:7,torc:3},"fimBom"],["Manda uma cópia de presente pra eles.","Vai render na Rede",{torc:7,grupo:3,conf:-2},"fimBom"],["Guarda, e ninguém toca no assunto.","Alguém vai tocar no assunto",{grupo:-1},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Amuleto",t:x=>`Todo mundo encosta na prancheta antes de entrar. ${x.a} encosta duas vezes. A loja do clube já vende miniatura.`,e:{a:6,grupo:6,torc:5}},
 fimMorno:{fim:"neutro",m:"Banco do ônibus",t:x=>`O motorista contou pra um primo, que contou pra um repórter. Durou um dia. Você passou a andar com duas pranchetas.`,e:{}}},

onibus:{n:"O ônibus das cinco",r:["O garoto"],el:e=>um(e.slice(7).filter(p=>p.idade<=24&&!p.les).sort((a,b)=>b.pt-a.pt)[0]),
 i:{q:"a",t:x=>`O porteiro te conta que ${x.a} chega todo dia no ônibus das cinco da manhã. Ele não dirige e não falou pra ninguém, por vergonha.`,f:x=>"Não conta pro grupo, por favor. Eu gosto do ônibus. Dá pra ver vídeo no caminho.",
  o:[["Amanhã eu passo te buscar.","Seis da manhã, com café",{a:17,cans:1},"noite"],["Pedir carona pra um veterano.","O segredo vira amizade",{a:9,grupo:3},"noite"],["Guardar o segredo.","Ele agradece com o olhar",{a:6},"noite"]]},
 noite:{q:"a",t:x=>`Dois titulares gripados. Você olha pro banco e ${x.a} já está de pé, sem agasalho, antes de você chamar.`,f:x=>"Eu sei as jogadas de todo mundo. Vi no ônibus.",
  o:[["Entra. E arremessa sem olhar pra mim.","Tudo ou quase tudo",{a:15},()=>az()<.75?"fimBom":"fimMorno"],["Entra pra marcar. Só isso.","Um passo de cada vez",{a:7},()=>az()<.45?"fimBom":"fimMorno"],["Ainda não, garoto.","Ele senta devagar",{a:-15},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Linha 5",t:x=>`Foram 19 pontos em 14 minutos. No dia seguinte, o motorista do ônibus das cinco usava a camisa de ${x.a}.`,e:{a:12,cresce:"a",torc:5,grupo:4}},
 fimMorno:{fim:"neutro",m:"Quatorze minutos",t:x=>`Ele errou mais do que acertou, mas ninguém mais esqueceu que ele está ali. No ônibus, pediram autógrafo.`,e:{a:4}},
 fimRuim:{fim:"ruim",m:"Agasalho fechado",t:x=>`${x.a} não levantou mais do banco sem ser chamado. O porteiro diz que ele passou a vir no ônibus das nove.`,e:{a:-10,grupo:-2}}},

tempo:{n:"O tempo que você não pediu",r:["O craque"],el:e=>um(e.find(p=>!p.les)),
 i:{q:"rep",t:x=>`Faltando nove segundos, você tinha um tempo pra pedir e não pediu. ${x.a} chutou de longe, torto. A pergunta era só questão de minutos.`,f:x=>"O senhor esqueceu ou foi de propósito?",
  o:[["Foi escolha minha. Eu confio nele.","A culpa toda no seu colo",{a:13,conf:-3,f:"meu"},"video"],["Esqueci. Acontece uma vez por carreira.","Sincero demais?",{torc:3,conf:-4,grupo:3},"video"],["A bola estava com ele. Pergunta pra ele.","O gravador já está virando",{a:-14,grupo:-3,f:"dele"},"video"]]},
 video:{q:"a",t:x=>`${x.a} apareceu na sala de vídeo com a luz apagada. Está vendo o lance sem parar. ${x.s.f.dele?"Ele também viu a sua entrevista.":"Já são trinta e uma vezes."}`,f:x=>x.s.f.dele?"“Pergunta pra ele.” Tá bom. Pergunta.":"Se o senhor pede o tempo, eu pego um copo d'água e acerto. Ou erro igual. Não sei.",
  o:[["Da próxima, você me olha. Se quiser o tempo, pisca.","Um código só de vocês",{a:13,fam:6},"fimBom"],["Desliga isso. Vamos treinar o lance agora.","Meia-noite, luz do ginásio acesa",{a:9,fam:4,cans:4},"fimBom"],["Era pra ter passado. Simples.","Ele já sabia. Não precisava",{a:-12,fam:1},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Uma piscada",t:x=>`Aconteceu de novo: nove segundos, bola com ${x.a}. Ele olhou pra você e não piscou. Caiu limpa. Aí ele piscou.`,e:{a:9,torc:5,conf:5,grupo:3}},
 fimRuim:{fim:"ruim",m:"Trinta e duas vezes",t:x=>`Agora, no fim dos jogos, ${x.a} passa a bola depressa, como quem devolve uma coisa emprestada.`,e:{a:-9,fam:-4}}},

voz:{n:"Sem voz",r:["O capitão"],el:e=>um(e.slice(0,8).filter(p=>!p.les).sort((a,b)=>b.idade-a.idade)[0]),
 i:{q:"med",t:x=>`Você gritou quarenta minutos ontem e hoje não sai nada. O médico examinou a sua garganta com uma lanterna e fez uma careta.`,f:x=>"Cinco dias sem falar. Nem sussurro. O senhor consegue?",
  o:[["Escrever num papel: “o capitão fala por mim”.","Letra feia, ideia boa",{a:13,cans:-6,f:"capitao"},"jogo"],["Comprar um apito e uma lousinha.","O elenco já está rindo",{grupo:5,cans:-3,f:"lousa"},"jogo"],["Sussurrar só o necessário.","Tudo é necessário",{cans:9},"jogo"]]},
 jogo:{q:"a",t:x=>`${x.s.f.capitao?`${x.a} comandou o tempo técnico com a sua prancheta na mão, tremendo.`:x.s.f.lousa?`Você escreveu “DEFESA” na lousinha e a caneta falhou no meio. O time leu “DEFE”.`:`No segundo tempo sua voz acabou de vez. ${x.a} leu os seus lábios e traduziu pro grupo.`} Na volta pra quadra, ele parou do seu lado.`,f:x=>"Professor, eu mudei a última jogada. Eles estavam cansados. Fiz mal?",
  o:[["Sinal de joinha. Dos grandes.","Ele cresce uns dois centímetros",{a:14,grupo:6},"fimBom"],["Escrever: “mudou certo. Me explica amanhã.”","Você quer aprender também",{a:10,fam:6},"fimBom"],["Balançar a cabeça e pegar a prancheta.","Sem voz, mas claro",{a:-12,conf:2},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Cinco dias calado",t:x=>`Sua voz voltou e você já não usa tanto. ${x.a} fala no primeiro tempo técnico de todo jogo. Você ficou bom em ouvir.`,e:{a:9,grupo:6,fam:5,cans:-6}},
 fimRuim:{fim:"ruim",m:"Rouco",t:x=>`A voz voltou pela metade e você gasta tudo no primeiro quarto. ${x.a} finge que não escuta. Às vezes não é fingimento.`,e:{a:-7,cans:7}}},

cozinha:{n:"A dona da cozinha",r:["Quem não come"],el:e=>um(e.filter(p=>p.idade<=25&&!p.les).sort((a,b)=>b.pt-a.pt)[0]),
 i:{q:"coz",t:x=>`A cozinheira do clube te chamou na porta dos fundos. Ela sabe o prato preferido de cada um. E sabe quem parou de comer.`,f:x=>`O ${x.a} pega o prato, dá a volta na mesa e joga tudo fora quando acha que ninguém vê.`,
  o:[["Almoçar com ele. Todo dia, sem dizer por quê.","Você odeia brócolis",{a:10,cans:-2,f:"mesa"},"prato"],["Pedir pra nutricionista cuidar disso.","Correto e frio",{a:2,f:"nutri"},"prato"],["Ele é adulto. Deve estar de dieta.","Ela te olha por cima dos óculos",{a:-6,grupo:-2},"prato"]]},
 prato:{q:"a",t:x=>`${x.s.f.mesa?`No nono almoço, ${x.a} empurrou o prato pro lado e falou.`:x.s.f.nutri?`${x.a} mentiu pra nutricionista e pediu desculpa pra cozinheira. Foi ela que trouxe ele até você.`:`${x.a} ficou tonto no treino e sentou no chão da quadra. Quando todo mundo saiu, ele falou.`}`,f:x=>"Leram meu peso em voz alta na internet. Fizeram uma lista. Eu fiquei em primeiro.",
  o:[["Amanhã ninguém sobe na balança. Nem eu.","Regra nova do clube",{a:16,grupo:6},"fimBom"],["Você joga com esse corpo. Eu te escolhi com ele.","Ele precisa de um tempo pra engolir",{a:14},"fimBom"],["Então para de ler a internet.","Fácil de falar",{a:-9},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Repetiu o prato",t:x=>`A cozinheira apareceu na sua sala sem dizer nada e mostrou dois dedos. ${x.a} tinha repetido. Ela saiu enxugando os olhos no avental.`,e:{a:11,grupo:5,cresce:"a"}},
 fimRuim:{fim:"ruim",m:"A volta na mesa",t:x=>`Ele continua dando a volta na mesa. A cozinheira passou a guardar um prato coberto, com o nome dele. Quase sempre volta cheio.`,e:{a:-8,grupo:-2}}},

filha:{n:"Sábado, três da tarde",r:[],cara:"Sua filha",el:()=>[],
 i:{q:"fil",t:x=>`Sua filha joga a final da escola no sábado, às três. Seu time treina no sábado, às três. Ela deixou o convite na sua mala, dentro da meia.`,f:x=>"Não precisa ir. Eu só coloquei aí pra você saber.",
  o:[["O treino passa pra manhã. Eu vou.","O elenco reclama do horário e entende",{grupo:3,cans:-8,conf:-2,f:"foi"},"final"],["Levar o time inteiro pra ver a final.","Vai ter autógrafo no meio do jogo",{grupo:6,torc:4,cans:-5,f:"time"},"final"],["Peço pra gravarem.","Ela diz tudo bem rápido demais",{cans:7,conf:2},"final"]]},
 final:{q:"fil",t:x=>x.s.f.time?`Quinze gigantes numa arquibancada de madeira. Ela errou o primeiro arremesso, olhou pra vocês e começou a rir. Depois não errou mais.`:x.s.f.foi?`Um a um no placar da sua garganta: você prometeu não gritar. Faltando um minuto, ela olhou pra arquibancada pedindo uma jogada.`:`Você viu a gravação à noite, sozinho. Aos dezoito minutos ela procura alguém na arquibancada. Procura de novo aos vinte e seis.`,f:x=>x.s.f.time||x.s.f.foi?"Vai, fala. Como técnico, só dessa vez.":"A gente ganhou. O técnico delas falou que eu lembro você. Eu não sabia se era bom.",
  o:[["Hoje eu não sou técnico. Joga do seu jeito.","Ela queria ouvir isso e não sabia",{cans:-10,grupo:3},"fimBom"],["Perguntar se ela me ensina essa jogada.","Ela ensina, com desenho",{cans:-7,fam:6},"fimBom"],["Você soltou a bola cedo demais no fim.","Saiu sem querer",{cans:5,grupo:-1},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Jogada três da tarde",t:x=>`Seu time usa uma jogada chamada “três da tarde”. Ninguém de fora sabe de onde veio. Ela cobra direitos autorais em sorvete.`,e:{fam:6,cans:-9,grupo:4}},
 fimMorno:{fim:"neutro",m:"Ela foi treinar",t:x=>`No domingo ela estava no quintal treinando soltar a bola mais tarde. Você foi pegar o rebote. Ninguém falou muito.`,e:{cans:-3}}},

maluca:{n:"A defesa maluca",r:[],cara:"Seu auxiliar",el:()=>[],
 i:{q:"aux",t:x=>`Seu auxiliar passou a noite montando uma defesa com tampinhas de garrafa. São cinco tampinhas, e nenhuma está onde deveria.`,f:x=>"Parece errado. É errado. Mas eles também não vão entender.",
  o:[["Usa cinco minutos hoje. Só cinco.","Pouco risco, muita curiosidade",{fam:3,grupo:3,f:"cinco"},"usa"],["Usa o jogo inteiro.","Se der errado, dá muito errado",{fam:7,conf:-3,cans:3,f:"tudo"},"usa"],["Guarda as tampinhas.","Ele guarda. No bolso, por perto",{fam:-3},"usa"]]},
 usa:{q:"aux",t:x=>`${x.jogo} ${x.s.f.tudo?"O adversário pediu dois tempos seguidos só pra contar quantos defensores você tinha em quadra.":x.s.f.cinco?"Em cinco minutos, eles perderam a bola quatro vezes. Uma delas foi pro pipoqueiro.":"No terceiro quarto nada funcionava. Quando você olhou pro lado, ele já estava com as tampinhas na mão."}`,f:x=>"Agora eles vão estudar isso. A gente faz o quê?",
  o:[["Treina uma versão ainda mais esquisita.","O caos com método",{fam:8,grupo:3,cans:3},"fimBom"],["Guarda pros playoffs.","Arma secreta não se gasta",{fam:4,conf:3},()=>az()<.7?"fimBom":"fimMorno"],["Volta pro básico. Deu sorte.","As tampinhas voltam pro lixo",{fam:-2,grupo:-3},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Cinco tampinhas",t:x=>`Um canal de tática fez um vídeo de quarenta minutos tentando explicar. Chegou perto. Seu auxiliar assistiu três vezes e chorou na segunda.`,e:{fam:9,conf:4,torc:3}},
 fimMorno:{fim:"neutro",m:"Garrafa fechada",t:x=>`Ele ainda anda com as tampinhas no bolso. Nas reuniões longas dá pra ouvir o barulho.`,e:{fam:1}}},

gigante:{n:"O gigante quer chutar de longe",r:["O gigante"],el:e=>um(e.slice(0,12).filter(p=>p.pos=="C"&&!p.les)[0]),
 i:{q:"a",t:x=>`${x.a} ficou depois do treino três semanas seguidas, escondido, arremessando de longe. O zelador contou. E contou também quantas caíram: poucas.`,f:x=>"Meu avô falava que grande assim eu nunca ia passar de baixo da cesta. Quero mandar o vídeo pra ele.",
  o:[["Um arremesso por jogo. Livre, sem culpa.","Pouco pro time, muito pra ele",{a:13,f:"um"},"primeiro"],["Acerta sete de dez no treino e a gente conversa.","Uma meta clara",{a:7,fam:2,f:"meta"},"primeiro"],["Seu lugar é perto do aro.","O avô dele diria o mesmo",{a:-11},"primeiro"]]},
 primeiro:{q:"a",t:x=>`${x.s.f.um?"Já são oito jogos e oito erros. A torcida prende o ar toda vez.":x.s.f.meta?"Ele acertou sete de dez. O zelador é testemunha e assinou o papel.":"Hoje a bola sobrou pra ele, sozinho, longe do aro. Ele pensou, olhou pra você e passou de lado."} O jogo está empatado e eles continuam deixando ${x.a} livre.`,f:x=>"Professor, eles nem olham pra mim. Eu chuto?",
  o:[["Chuta. E não olha pra mim, olha pro aro.","O banco inteiro fica de pé",{a:15,grupo:3},()=>az()<.75?"fimBom":"fimMorno"],["Finge que vai chutar e passa.","Eles pulam. Todos",{a:7,fam:5},"fimBom"],["Pelo amor de Deus, não.","O banco inteiro ouviu",{a:-13,torc:-2},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Vídeo pro avô",t:x=>`O vídeo tem onze segundos. O avô respondeu: “o pé estava na linha”. Depois mandou outra mensagem, só com um coração.`,e:{a:12,torc:5,grupo:4,fam:4}},
 fimMorno:{fim:"neutro",m:"No aro",t:x=>`Bateu no aro, subiu e saiu. O adversário nunca mais deixou ele livre, e abriu um buraco embaixo da cesta. ${x.a} achou graça.`,e:{a:4,fam:3}},
 fimRuim:{fim:"ruim",m:"De baixo da cesta",t:x=>`${x.a} parou de ficar depois do treino. O zelador pergunta por ele e varre a quadra mais cedo.`,e:{a:-10}}},

capitao:{n:"Quem é o capitão?",r:["O mais ouvido","O mais seguido"],el:e=>{const l=e.slice(0,9).filter(p=>!p.les),a=l.slice().sort((x,y)=>y.idade-x.idade)[0],b=l.find(p=>p!=a);return a&&b?[a,b]:null},
 i:{q:"a",t:x=>`Votação pra capitão, em papel dobrado. Deu empate entre ${x.a} e ${x.b}. Um voto veio em branco. Todo mundo está olhando pra você.`,f:x=>"Se for ele, eu apoio. Só não me pede pra gostar.",
  o:[["Os dois. Um fala, o outro mostra.","Divide a faixa ao meio",{a:7,b:7,grupo:3,f:"dois"},"prova"],["É você. O mais velho segura a noite ruim.","O outro engole seco",{a:12,b:-9,f:"a"},"prova"],["Votem de novo até desempatar.","Vai demorar e vai doer",{a:-4,b:-4,grupo:-3},"prova"]]},
 prova:{q:"b",t:x=>`${x.jogo} O juiz chamou o capitão pra uma conversa. ${x.s.f.dois?"Foram os dois, cada um dizendo uma coisa.":x.s.f.a?`Foi ${x.a}. ${x.b} ficou no meio da quadra, segurando o resto do time longe da confusão.`:"Não foi ninguém. Ficou um buraco no meio da quadra."}`,f:x=>"Professor, ser capitão é falar com o juiz? Porque eu acho que é outra coisa.",
  o:[["Então me diz o que é. E diz pra eles.","Ele falou por um minuto. Bastou",{b:13,a:4,grupo:6},"fimBom"],["É fazer isso que você fez hoje.","Ele não sabia que você tinha visto",{b:12,grupo:3},"fimBom"],["É quem eu mandar ser.","Os dois concordam que não gostaram",{a:-9,b:-9,conf:3},"fimRuim"]]},
 fimBom:{fim:"bom",m:"O voto em branco",t:x=>`Descobriram o dono do voto em branco: foi o massagista, que nem podia votar. ${x.a} e ${x.b} fizeram dele capitão por um treino.`,e:{a:8,b:8,grupo:6}},
 fimRuim:{fim:"ruim",m:"Papel dobrado",t:x=>`O time tem um capitão no papel e dois no corredor. Quando alguém pergunta, cada um aponta pra um lado.`,e:{a:-6,b:-6,grupo:-5}}},

aberto:{n:"Microfone aberto",r:["O xingado"],el:e=>um(e.slice(1,9).filter(p=>!p.les).sort((a,b)=>(b.per.t=="direto")-(a.per.t=="direto"))[0]),
 i:{q:"a",t:x=>`A TV colocou microfone em você e você esqueceu. O país inteiro ouviu o que você acha do bloqueio de ${x.a}. Com três palavrões e uma comparação com geladeira.`,f:x=>"Geladeira, professor?",
  o:[["Pedir desculpa na frente do grupo.","No mesmo volume do xingamento",{a:13,grupo:5,f:"pediu"},"ima"],["A geladeira pelo menos não sai do lugar.","Ele segura o riso. Ou não",{a:4,grupo:4},"ima"],["Bloqueia melhor que eu falo melhor.","Troca injusta",{a:-13,conf:2,f:"duro"},"ima"]]},
 ima:{q:"a",t:x=>`Hoje a torcida levou ímãs de geladeira e jogou na quadra. O jogo parou por seis minutos. ${x.s.f.duro?`${x.a} ficou de costas pro banco o tempo todo.`:`${x.a} catou um por um e colou na sua prancheta.`}`,f:x=>x.s.f.duro?"Tá todo mundo rindo de mim. O senhor começou.":"Vou precisar de uma prancheta maior.",
  o:[["Entrar em quadra e catar os ímãs com ele.","Um técnico de joelhos no meio do ginásio",{a:16,torc:6,grupo:4},"fimBom"],["Vender o ímã e doar o dinheiro.","O dono faz a conta e aprova",{a:8,conf:5,torc:4},"fimBom"],["Fingir que não é comigo.","As câmeras já estão em você",{a:-10,torc:-2},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Porta de geladeira",t:x=>`${x.a} fez o melhor bloqueio do ano e ficou parado, duro, braços colados. O ginásio inteiro fez barulho de motor.`,e:{a:10,torc:6,grupo:5}},
 fimRuim:{fim:"ruim",m:"Fora da tomada",t:x=>`O apelido pegou, e ${x.a} odeia. Ele bloqueia bem quando quer. Tem querido pouco.`,e:{a:-10,grupo:-3}}},

atraso:{n:"Onze minutos",r:["O atrasado"],el:e=>um(e.slice(0,5).filter(p=>!p.les).sort((a,b)=>(b.per.t=="marrento")-(a.per.t=="marrento"))[0]),
 i:{q:"a",t:x=>`A regra é sua: quem atrasa não começa jogando. ${x.a} chegou onze minutos depois. O elenco inteiro olhou pro relógio, depois pra você.`,f:x=>"Foi trânsito. Tá, não foi trânsito.",
  o:[["Banco no primeiro quarto. Regra é regra.","O grupo respira aliviado",{a:-7,grupo:7,f:"regra"},"motivo"],["O que foi, então?","Você pergunta antes de punir",{a:9,grupo:-2,f:"ouviu"},"motivo"],["Que não se repita.","Os reservas anotaram isso",{a:2,grupo:-6},"motivo"]]},
 motivo:{q:"a",t:x=>`${x.s.f.ouviu?"Ele contou":x.s.f.regra?"Ele cumpriu o banco sem reclamar e contou depois do jogo":"Ele atrasou de novo e, desta vez, contou"}: toda manhã ele leva um garoto do prédio pra escola. A mãe do garoto está internada. São onze minutos de desvio.`,f:x=>"Não falei porque ia parecer desculpa bonita.",
  o:[["O treino começa onze minutos mais tarde.","A regra continua. O relógio é que muda",{a:16,grupo:6},"fimBom"],["O motorista do clube leva o menino.","Resolve e respeita a regra",{a:9,grupo:4,conf:-1},()=>az()<.7?"fimBom":"fimMorno"],["Bonito. Mas o horário é o mesmo.","Ele já esperava por isso",{a:-13,conf:2},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Dez e onze",t:x=>`O treino começa às dez e onze até hoje, mesmo com a mãe do garoto em casa. Às sextas ele vem junto e apita o coletivo. É rigoroso.`,e:{a:10,grupo:7,torc:2}},
 fimMorno:{fim:"neutro",m:"Banco de trás",t:x=>`O motorista leva o menino. ${x.a} vai junto, no banco de trás, e chega no horário. Quase sempre.`,e:{a:4,grupo:2}},
 fimRuim:{fim:"ruim",m:"Pontual",t:x=>`${x.a} agora chega dez minutos antes de todo mundo. Senta, amarra o tênis e não olha pra sua sala.`,e:{a:-9,grupo:-3}}},

antigo:{n:"O técnico antes de você",r:[],cara:"O técnico antigo",el:()=>[],
 i:{q:"ant",t:x=>`O homem que ocupava a sua cadeira veio buscar uma planta que ficou na sala. Você regou a planta. Ele percebeu.`,f:x=>"Achei que ela ia morrer comigo saindo. Está melhor do que na minha época.",
  o:[["Senta. Me conta o que eu ainda não vi.","Ele fecha a porta",{fam:6,grupo:2,f:"ouviu"},"bilhete"],["Fica com a planta aqui. Vem ver quando quiser.","Ele vai querer",{torc:3,cans:-4},"bilhete"],["A saída é por ali.","Ele leva a planta no colo",{torc:-3,conf:1,f:"frio"},"bilhete"]]},
 bilhete:{q:"ant",t:x=>`${x.s.f.ouviu?"Ele te contou dos vícios do time e de uma gaveta que emperra.":x.s.f.frio?"Dias depois, você achou um envelope dele na gaveta que emperra.":"Na visita seguinte ele trouxe adubo e abriu a gaveta que emperra."} Dentro tinha um caderno: tudo que ele errou aqui, com data.`,f:x=>"Quando me mandaram embora, eu queria queimar isso. Depois achei que podia servir pra alguém.",
  o:[["Ler com ele, página por página.","Metade dos erros você já cometeu",{fam:9,cans:-3,conf:3},"fimBom"],["Chamar ele pra falar com o elenco.","Os mais velhos vão gostar",{grupo:7,torc:3},"fimBom"],["Guardar o caderno e seguir.","Ele pergunta se você leu. Você diz que sim",{fam:1},"fimMorno"]]},
 fimBom:{fim:"bom",m:"A gaveta que emperra",t:x=>`Você começou o seu próprio caderno de erros e já está na página nove. A planta deu flor em pleno inverno.`,e:{fam:6,conf:4,cans:-5}},
 fimMorno:{fim:"neutro",m:"Planta regada",t:x=>`A planta segue viva. O caderno segue na gaveta, e a gaveta segue emperrando.`,e:{}}},

areia:{n:"A quadra de areia",r:[],cara:"O olheiro",el:()=>[],
 i:{q:"olh",t:x=>`Um olheiro te mandou um vídeo de quarenta segundos. Quadra de areia, aro torto, um rapaz descalço que nunca erra. O olheiro não dorme há dois dias.`,f:x=>"Ninguém viu esse menino. Ninguém. Me dá uma semana e uma passagem.",
  o:[["Dá duas passagens. Eu vou junto na folga.","Doze horas de estrada de terra",{cans:6,torc:2,f:"foi"},"teste"],["Vai. Traz ele pra treinar com a gente.","O dono paga a passagem e reclama",{conf:-2,f:"trouxe"},"teste"],["Manda pro departamento certo.","O departamento certo está de férias",{conf:1},"teste"]]},
 teste:{q:"olh",t:x=>`${x.s.f.foi?"Vocês chegaram ao pôr do sol e o rapaz parou o jogo pra oferecer água.":x.s.f.trouxe?"Ele veio treinar com um tênis emprestado, dois números maior.":"O olheiro foi por conta própria e voltou com ele, de ônibus."} O arremesso é de verdade. O resto está tudo por fazer.`,f:x=>"Pronto ele não está. Mas olha o silêncio que faz quando ele arremessa.",
  o:[["Vaga na base, escola e um tênis do tamanho certo.","Não ajuda hoje. Ajuda a vida dele",{torc:6,conf:3,grupo:3},"fimBom"],["Uma semana de treino com o elenco.","Os veteranos vão adotar",{grupo:6,fam:2},()=>az()<.7?"fimBom":"fimMorno"],["Bom arremesso. Boa sorte pra ele.","O olheiro apaga o vídeo",{grupo:-3,torc:-2},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Aro torto",t:x=>`Ele pediu uma coisa só: que o clube arrumasse o aro da quadra de areia. Mandaram um novo. O pessoal de lá reclamou que ficou fácil.`,e:{torc:5,grupo:4,conf:4}},
 fimMorno:{fim:"neutro",m:"Volta em junho",t:x=>`Ele voltou pra casa com um caderno de treino e a promessa de voltar em junho. O olheiro já comprou a passagem.`,e:{torc:1}},
 fimRuim:{fim:"ruim",m:"Outro uniforme",t:x=>`Um rival viu o mesmo vídeo. O olheiro te mandou a foto do rapaz assinando, sem legenda.`,e:{conf:-4,torc:-3}}},

minutos:{n:"Vinte e oito minutos",r:["O craque"],el:e=>um(e.slice(0,3).filter(p=>!p.les).sort((a,b)=>b.idade-a.idade)[0]),
 i:{q:"med",t:x=>`O médico do clube trouxe uma planilha com uma linha vermelha. A linha vermelha é ${x.a}. Vinte e oito minutos por jogo, nem um a mais.`,f:x=>"Ele não vai gostar. O senhor também não. Eu só trago a linha.",
  o:[["Vinte e oito. E eu mesmo aviso.","Vai ser uma conversa curta e difícil",{a:-4,cans:-6,f:"avisou"},"limite"],["Trinta, e ele descansa um treino por semana.","Você negocia com a linha",{a:4,cans:-3},"limite"],["Planilha não ganha jogo.","O médico guarda uma cópia",{a:5,cans:7,f:"nada"},"limite"]]},
 limite:{q:"a",t:x=>`Jogo apertado, seis minutos pro fim. ${x.s.f.nada?`${x.a} já passou de trinta e nove e está com a mão na coxa.`:`${x.a} bateu no limite. Ele tirou o agasalho sozinho e está em pé na sua frente.`}`,f:x=>x.s.f.nada?"Tá tudo bem. Não olha pra minha perna.":"Seis minutos, professor. Ninguém conta pro doutor.",
  o:[["Senta aqui do meu lado e me ajuda a ver.","Ele vira os seus olhos por seis minutos",{a:9,fam:6,cans:-4},"fimBom"],["Três minutos. Os três últimos.","No fio da navalha",{a:8,cans:3},()=>az()<.6?"fimBom":"fimMorno"],["Vai lá e resolve.","Ele foi. Correndo torto",{a:4,cans:9,torc:2},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Pernas de abril",t:x=>`${x.a} reclamou da planilha a temporada inteira. Hoje subiu pra uma enterrada que não dava fazia três anos. Desceu e foi abraçar o médico.`,e:{a:9,cans:-8,conf:4,torc:3}},
 fimMorno:{fim:"neutro",m:"Mais ou menos vinte e oito",t:x=>`O combinado virou “mais ou menos vinte e oito”. O médico inventou uma cor nova pra planilha: laranja nervoso.`,e:{a:3}},
 fimRuim:{fim:"ruim",m:"A linha vermelha",t:x=>`A perna aguentou o jogo e cobrou no treino seguinte. O médico não disse nada. Só trouxe a cópia.`,e:{a:-7,cans:8,conf:-4}}},

recorde:{n:"Faltam dois pontos",r:["O homem do recorde"],el:e=>um(e.slice(0,8).filter(p=>!p.les&&p.idade>=25)[0]),
 i:{q:"a",t:x=>`Jogo ganho, quatro minutos no relógio. ${x.a} está sentado, feliz. Aí o telão avisou: faltam dois pontos pro recorde do clube, que tem trinta anos.`,f:x=>"Eu não sabia. Juro. Mas agora eu sei, né?",
  o:[["Entra. Quatro minutos dão pra dois pontos.","O outro banco não vai gostar",{a:12,torc:6,f:"entrou"},"dono"],["O jogo acabou. O recorde vem na hora certa.","Respeito com o adversário",{a:-6,grupo:3,f:"nao"},"dono"],["Decide você.","Ele preferia que você decidisse",{a:-2,grupo:-2},"dono"]]},
 dono:{q:"a",t:x=>`${x.s.f.entrou?"Ele entrou, errou cinco seguidas de tão nervoso e saiu com o recorde intacto. ":x.s.f.nao?"A torcida vaiou a sua decisão. ":"Ele ficou sentado, olhando pro telão. "}No dia seguinte, o antigo dono do recorde ligou pro clube. Tem setenta e um anos e quer vir ver.`,f:x=>"Ele vai estar na primeira fila. Eu não consigo nem amarrar o tênis.",
  o:[["Apresenta os dois antes do jogo. Só vocês, sem câmera.","Ele precisa saber que o velho torce por ele",{a:13,torc:2},"fimBom"],["Primeira jogada do jogo é sua. Acaba logo com isso.","Rápido, igual tirar curativo",{a:9,fam:3,torc:4},"fimBom"],["É só basquete. Se controla.","Não ajudou ninguém, nunca",{a:-9},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Trinta anos depois",t:x=>`Dois pontos, de tabela, nada bonitos. O velho levantou, foi até a linha e entregou a ${x.a} uma bola murcha: a do recorde dele.`,e:{a:11,torc:8,grupo:4,conf:3}},
 fimMorno:{fim:"neutro",m:"No jogo seguinte",t:x=>`O recorde caiu dois jogos depois, fora de casa, em silêncio. O velho viu pela TV e mandou um telegrama. Ninguém sabia que ainda existia telegrama.`,e:{a:4,torc:2}}},

caixa:{n:"A caixa de sugestões",r:[],cara:"O roupeiro",el:()=>[],
 i:{q:"rou",t:x=>`O roupeiro pendurou uma caixa de sapato na parede do vestiário: “Sugestões. Sem nome.” Em três dias, encheu. Ele despejou tudo na sua mesa.`,f:x=>"Eu separei em três pilhas: elogio, reclamação e desenho. A do meio caiu no chão, de tão alta.",
  o:[["Ler todas em voz alta, na frente do grupo.","Inclusive as sobre você",{grupo:8,conf:-1,f:"alto"},"papel"],["Ler sozinho, com um café forte.","Vai precisar de dois",{cans:3,fam:3},"papel"],["Reconhecer as letras.","O grupo percebe na hora",{grupo:-8,f:"letra"},"papel"]]},
 papel:{q:"rou",t:x=>`${x.s.f.letra?"No dia seguinte a caixa estava vazia, menos por um papel.":x.s.f.alto?"Riram muito, até chegar num papel que ninguém quis assumir.":"No fundo da pilha tinha um papel dobrado oito vezes."} Estava escrito: “o senhor não sabe o nome da minha mulher”.`,f:x=>"Esse não fui eu. A minha o senhor conhece.",
  o:[["Aprender o nome de todas as famílias até sexta.","Quarenta e três nomes e dois cachorros",{grupo:12,cans:2},"fimBom"],["Marcar um churrasco com as famílias.","Todo mundo de crachá, até você",{grupo:9,torc:2,cans:-4},"fimBom"],["Fechar a caixa. Já deu.","A caixa de sapato volta pro lixo",{grupo:-7},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Quarenta e três nomes",t:x=>`Apareceu um papel novo na caixa, dobrado oito vezes: “ela gostou do senhor”. Você nunca descobriu quem foi. Desconfia de quatro.`,e:{grupo:9,cans:-5,fam:3}},
 fimRuim:{fim:"ruim",m:"Caixa de sapato",t:x=>`As sugestões continuam. Agora são ditas baixinho, no estacionamento, quando você passa.`,e:{grupo:-6,conf:-2}}},

rival:{n:"O jantar com o rival",r:[],cara:"O técnico rival",el:()=>[],
 i:{q:"riv",t:x=>`O técnico que mais te venceu na vida te convidou pra jantar. Ele pediu a mesa do fundo e chegou antes. Está mais magro.`,f:x=>"Vou parar no fim do ano. Você é o primeiro a saber, e eu nem gosto de você.",
  o:[["Então por que eu?","Ele estava esperando essa",{cans:-4,f:"porque"},"conta"],["Também não gosto de você. Pede o vinho.","A noite melhora",{cans:-6,torc:1},"conta"],["Bom saber. Isso me ajuda na tabela.","Ele ri menos do que você esperava",{conf:3,f:"frio"},"conta"]]},
 conta:{q:"riv",t:x=>`${x.s.f.porque?"“Porque você era o único que me fazia perder o sono”, ele respondeu. ":x.s.f.frio?"Mesmo assim ele não foi embora. ":"Foram duas garrafas e vinte anos de jogo. "}No guardanapo, ele desenhou a jogada que te venceu quatro vezes e empurrou pro seu lado da mesa.`,f:x=>"Leva. Eu não vou precisar mais. Só não usa contra mim.",
  o:[["Usar contra ele, na próxima vez.","Ele vai entender. Talvez até sorrir",{fam:8,torc:3},"fimBom"],["Desenhar uma minha no verso e devolver.","Troca justa entre velhos inimigos",{fam:6,cans:-6},"fimBom"],["Contar da aposentadoria pra imprensa.","Vai render uma semana",{torc:2,grupo:-6,conf:-3},"fimRuim"]]},
 fimBom:{fim:"bom",m:"Guardanapo",t:x=>`No último jogo contra ele, os dois bancos aplaudiram de pé. Ele pagou o jantar. Faltou a gorjeta, e você descobriu que era de propósito.`,e:{fam:5,torc:4,cans:-6,conf:3}},
 fimRuim:{fim:"ruim",m:"Fonte próxima",t:x=>`A notícia saiu citando “uma fonte próxima”. Ele mandou um guardanapo em branco pra sua sala.`,e:{torc:-4,grupo:-4,cans:5}}},

aeroporto:{n:"Trinta horas no aeroporto",r:["O impaciente","O perdido"],el:e=>{const l=e.filter(p=>!p.les),a=l.slice(0,9).sort((x,y)=>y.idade-x.idade)[0],b=l.filter(p=>p!=a&&p.idade<=25)[0];return a&&b?[a,b]:null},
 i:{q:"a",t:x=>`Nevasca. O avião não sai, os hotéis lotaram e o time dorme no portão 14. ${x.a} já discutiu com três funcionários e uma máquina de salgadinho.`,f:x=>"Eu tenho idade pra dormir no chão? Olha pra mim. Eu não caibo no chão.",
  o:[["Treino no saguão. Bola de meia, cesto de lixo.","Os passageiros fazem a torcida",{a:7,b:6,grupo:7,f:"treino"},"madruga"],["Todo mundo dorme. Eu fico acordado de guarda.","Alguém tem que olhar as malas",{grupo:4,cans:7,a:5},"madruga"],["Cada um se vira até amanhã.","E eles se viram, em grupinhos",{grupo:-6,a:-4},"madruga"]]},
 madruga:{q:"b",t:x=>`Quatro da manhã. ${x.s.f.treino?"O cesto de lixo virou aro oficial e tem placar no quadro de voos. ":""}${x.b} está sozinho na janela, vendo a neve. Ele nunca passou o aniversário longe de casa. É hoje.`,f:x=>"Deixa quieto, professor. Não precisa acordar ninguém.",
  o:[["Acordar todo mundo. E achar um bolo.","A máquina de salgadinho tem bolinho",{b:16,grupo:8,a:4},"fimBom"],["Sentar com ele e ligar pra casa dele.","A mãe dele atende no primeiro toque",{b:15},"fimBom"],["Respeitar e voltar a dormir.","Foi o que ele pediu. Não o que ele queria",{b:-9},"fimMorno"]]},
 fimBom:{fim:"bom",m:"Portão 14",t:x=>`${x.a} cantou parabéns mais alto que todos, num bolinho com um fósforo aceso. O segurança apagou o fósforo e pediu um pedaço.`,e:{a:7,b:10,grupo:8}},
 fimMorno:{fim:"neutro",m:"Embarque às nove",t:x=>`O avião saiu às nove. No café da manhã alguém viu a data no passaporte de ${x.b}, e cantaram atrasado. Ele sorriu atrasado também.`,e:{b:4,grupo:2}}}
};
N.HJ=HJ;N.HT=HT;const H=()=>modo()=="tec"?HT:HJ;N.H=H;

// ---------- andamento
const QUEM={rep:"Repórter",mae:"Sua mãe",ag:"Seu agente",viz:"Um vizinho",aux:"Seu auxiliar",dono:"O dono do time",sob:"O sobrinho do dono",pri:"Seu primo",fis:"A fisioterapeuta",men:"O menino da carta",ido:"Seu ídolo",psi:"A psicóloga do clube",prf:"Sua professora",jui:"O juiz",rou:"O roupeiro",med:"O médico do clube",coz:"A cozinheira",fil:"Sua filha",ant:"O técnico antigo",olh:"O olheiro",riv:"O técnico rival"},val=(v,x)=>typeof v=="function"?v(x):v;
const ctx=s=>{const g=G(),t=T(meu()),A=P(s.el[0]),B=P(s.el[1]),u=g.ult&&(g.ult.casa==t.id||g.ult.fora==t.id)?g.ult:null;let jogo="Fim de jogo.";if(u){const c=u.casa==t.id,a=c?u.a:u.b,b=c?u.b:u.a;jogo=`${a>b?"Vitória":"Derrota"} por ${a} a ${b} contra o ${T(c?u.fora:u.casa).nome}.`}return{s,A,B,a:A&&sb(A),b:B&&sb(B),tec:J.sobre(g.tec[t.tec].n),time:t.nome,jogo}};
const LIM=()=>modo()=="jog"?5:6;
function aplica(s,e,rot){const x=ctx(s),g=G(),d=dono(),o=[],t=T(meu());e=val(e,x)||{};
 const med=(k,n,v,mi=0,inv)=>{const a=d[k];d[k]=cl(d[k]+v,mi,100);const r=Math.round(d[k]-a);if(r)o.push([Math.sign(r)*(inv?-1:1),`${n} ${num(r)}`])};
 for(const[c,p]of[["a",x.A],["b",x.B]])if(e[c]&&p){p.mor=cl(p.mor+e[c]*.7,5,99);N.grava(p,e[c],rot);o.push([Math.sign(e[c]),`${sb(p)} ${e[c]>0?"mais perto de você":"mais longe de você"} (${num(e[c])})`])}
 if(modo()=="jog"){if(e.vest)med("vest","Vestiário",e.vest);if(e.tecn)med("tecn","Técnico",e.tecn);if(e.fama)med("fama","Fama",e.fama);if(e.ener)med("ener","Energia",e.ener,5);
  if(e.din){d.din=+(d.din+e.din).toFixed(2);o.push([Math.sign(e.din),`Conta ${e.din>0?"+":"−"}US$ ${String(Math.abs(e.din)).replace(".",",")} mi`])}
  const E=globalThis.CAR.jog;for(const k in e.at||{}){const v=+E.cresce(k,e.at[k]*1.2).toFixed(1);if(v)o.push([Math.sign(v),`${E.AT[k]} ${num(v)}`])}E.sync()}
 else{if(e.conf)med("conf","Confiança do dono",e.conf);if(e.cans)med("cans","Desgaste",e.cans,0,1);if(e.grupo){elenco().forEach(p=>p.mor=cl(p.mor+e.grupo,5,99));o.push([Math.sign(e.grupo),`Moral do grupo ${num(e.grupo)}`])}if(e.torc){t.torc=cl(t.torc+e.torc,5,99);o.push([Math.sign(e.torc),`Torcida ${num(e.torc)}`])}
  if(e.fam){for(const k of["a"+g.tat[t.id].a,"d"+g.tat[t.id].d])d.fam[k]=cl((d.fam[k]||0)+e.fam,0,100);o.push([Math.sign(e.fam),`Entrosamento ${num(e.fam)}`])}
  if(e.cresce){const p=e.cresce=="b"?x.B:x.A;if(p&&p.o<88){p.o++;p.pt=Math.max(p.pt,p.o);o.push([1,`${sb(p)} evoluiu: nota ${p.o}`])}}globalThis.CAR.tec.entrosa()}
 if(e.f)s.f[e.f]=1;J.suja();return o}
// junta efeitos iguais do capítulo e do final
const junta=l=>{const o=[],i={};for(const x of l){const r=/^(.*?)( \()?([+−])([\d,]+)(\)?)$/.exec(x[1]);if(!r||/US\$/.test(x[1])){o.push(x);continue}const k=r[1].replace(/ mais (perto|longe) de você$/,"|"),v=(r[3]=="+"?1:-1)*parseFloat(r[4].replace(",","."));if(i[k]){i[k].v+=v;i[k].inv=x[0]!=Math.sign(v)}else{i[k]={v,p:o.length,inv:x[0]!=Math.sign(v)};o.push(x)}}for(const k in i){const{v:w,p,inv}=i[k],v=+w.toFixed(1);o[p]=v?[Math.sign(v)*(inv?-1:1),k.endsWith("|")?`${k.slice(0,-1)} mais ${v>0?"perto":"longe"} de você (${num(v)})`:`${k} ${num(v)}`]:null}return o.filter(Boolean)};
const fecha=(s,r,gap)=>{const e=est();e.fim.unshift(r);if(e.fim.length>24)e.fim.length=24;e.at=null;e.prox=(G().fase=="temp"?G().rod:0)+gap;return r};
const base=s=>({k:s.k,ano:G().ano,rod:G().rod,el:s.el,ns:s.ns,t0:s.t0});
function termina(s,k,muda){const n=H()[s.k][k],x=ctx(s),o=junta([...muda,...aplica(s,n.e,`${H()[s.k].n}: ${n.m.toLowerCase()}.`)]);return fecha(s,{...base(s),m:n.m,fim:n.fim,t:n.t(x),muda:o,cap:s.cap+1},modo()=="jog"?11:15)}
const larga=(s,m,t)=>fecha(s,{...base(s),m,fim:"neutro",t,muda:[],cap:s.cap,solta:1},5);
// ordem em que as histórias começaram (a mais recente primeiro): quem nunca apareceu passa na frente
const vi=()=>{const e=est();return e.vi??=e.fim.map(f=>f.k)};
N.comeca=k=>{const el=H()[k].el(elenco());if(!el)return null;const v=vi();v.unshift(k);if(v.length>40)v.length=40;return est().at={k,el:el.map(p=>p.id),ns:el.map(p=>p.n),t0:meu(),no:"i",cap:1,f:{},log:[],lim:G().rod+LIM(),abre:1}};
// confere se a história ainda faz sentido: mesmo time, mesmo ano, todo mundo no elenco
const vale=()=>{const g=G(),e=est(),s=e.at;if(e.ano!=g.ano||e.meu!=meu()){if(s)larga(s,e.meu!=meu()?"Ficou na outra cidade":"Ficou pra trás",e.meu!=meu()?"Você mudou de time antes de a história terminar. Alguns assuntos não cabem na mala.":"A temporada acabou e o assunto ficou pra trás.");e.ano=g.ano;e.meu=meu();e.prox=3;e.at=null}
 else if(s&&g.fase!="temp")larga(s,"Ficou pra trás","Chegaram os playoffs, e agora todo mundo só pensa em uma coisa.");
 else if(s){const f=s.el.findIndex(i=>P(i)?.t!=meu());if(f>=0)larga(s,"Interrompida",`${J.sobre(s.ns[f])} foi embora antes de a história terminar.`)}};
// chamado depois de cada jogo (técnico) ou de cada bloco (jogador). Devolve true se um capítulo abriu agora
N.rodada=()=>{const g=G();if(g.tc&&!J.es("hist",1)||!modo()||!meu()||meu()=="FA")return false;vale();if(g.fase!="temp")return false;const e=est();if(e.at?.abre&&g.rod>=e.at.lim)N.responde(-1);const s=e.at;
 if(s){if(!s.abre&&g.rod>=s.prox){s.abre=1;s.lim=g.rod+LIM();return true}return false}
 if(g.rod<e.prox||g.rod>62)return false;const h=H(),uso=k=>{const i=vi().indexOf(k);return i<0?99:i},l=Object.keys(h).filter(k=>uso(k)>4&&h[k].el(elenco())).map(k=>[uso(k)+az()*4,k]).sort((a,b)=>b[0]-a[0]);return l.length?!!N.comeca(l[0][1]):false};
N.cena=()=>{const g=G(),s=g?.enr?.at;if(!modo()||!s||!s.abre||g.fase!="temp"||s.t0!=meu()||s.el.some(i=>P(i)?.t!=meu()))return null;const h=H()[s.k],n=h[s.no],x=ctx(s),quem=n.q=="a"?x.A:n.q=="b"?x.B:null,fl=typeof n.f=="function"?n.f(x):n.f[quem?.per.t]||n.f.direto;
 return{s,n:h.n,cap:s.cap,q:n.q,quem,tec:n.q=="tec"?g.tec[T(meu()).tec]:null,nome:quem?sb(quem):n.q=="tec"?x.tec:QUEM[n.q],t:n.t(x),f:fl,o:n.o.map(o=>[o[0],o[1]]),el:s.el.map(P),r:h.r,falta:Math.max(0,s.lim-g.rod)}};
N.capMax=()=>2;
N.responde=i=>{const s=est().at;if(!s||!s.abre)return null;const n=H()[s.k][s.no],x=ctx(s),mudo=i<0,o=mudo?n.o.at(-1):n.o[i];if(!o)return null;
 const silencio=n.q=="a"||n.q=="b"?{[n.q]:-9}:modo()=="jog"?(n.q=="tec"?{tecn:-6}:{vest:-4}):n.q=="dono"||n.q=="sob"?{conf:-5}:{grupo:-4};
 const muda=mudo?aplica(s,silencio,"Você não respondeu quando ele te procurou."):aplica(s,o[2],`Você disse: “${corta(o[0])}”`);s.log.push([s.cap,mudo?"Você não respondeu.":o[0]]);const pr=val(o[3],x);
 if(H()[s.k][pr].fim)return{fim:termina(s,pr,muda),muda};
 s.no=pr;s.cap++;s.abre=0;s.prox=G().rod+(modo()=="jog"?1:4+Math.floor(az()*3));return{muda}};
})();
