// O povo da Rede: torcedores (inventados), falas próprias de cada voz, jogadores, clubes, coletivas e festa.
// Tudo aqui é ficção escrita pro jogo e pode ser editado. Campos entre chaves são preenchidos na hora;
// se faltar o dado de algum campo, o jogo pula a frase. {jogs} {vems} {vais} = só o sobrenome.
Object.assign(globalThis.SOCIAL,{
// ---------- torcedores: a = rosto (p pele, h cabelo, c cor do cabelo, o acessórios)
povo:[
 {n:"Dudu da Arquibancada",u:"dudu.setor104",b:"Setor 104, fila F. Rouco desde 2009.",a:{p:3,h:"curto",c:0,o:"barba"},f:{
  bom:["EU TÔ SEM VOZ E É TERÇA-FEIRA","quem não pulou é porque tava filmando","setor 104 fez a diferença sim, me deixa","cheguei em casa agora. minha mulher nem perguntou, só olhou","hoje eu abracei um cara que eu nunca vi na vida"],
  ruim:["eu saí do trabalho mais cedo pra isso","canto até o fim, mas canto puto","o cara do cachorro-quente jogou melhor","silêncio no metrô inteiro voltando","amanhã tô lá de novo, infelizmente"],
  neutro:["quem vai no próximo? sobrou um do meu lado","só acredito vendo do setor 104","tá, e o preço do ingresso, vai mudar?","a arena tava cheia hoje ou foi impressão minha"]}},
 {n:"Carol 3 Pontos",u:"carol3pts",b:"Do corner é minha.",a:{p:1,h:"longo",c:2,o:""},f:{
  bom:["chuá. só isso, chuá","tô mandando esse lance pro meu grupo inteiro da pelada","agora sim tem espaçamento, obrigada universo","fui treinar arremesso depois disso. errei todos, mas fui"],
  ruim:["gente, alguém chuta essa bola pelo amor","três pessoas no garrafão e ninguém no corner. TRÊS","eu com 1,62 abria mais espaço que isso","vou fingir que não vi a seleção de arremesso"],
  neutro:["e o aproveitamento de três dele?","preciso ver isso com o mapa de arremesso na mão","tá, mas quem abre a quadra?"]}},
 {n:"Tio do Garrafão",u:"tiodogarrafao",b:"Churrasco, pivô de costas pra cesta e opinião.",a:{p:1,h:"careca",c:4,o:"bigode"},f:{
  bom:["Rapaz do céu. Abri outra aqui.","ATÉ QUE ENFIM alguém jogando basquete de homem grande","Falei no churrasco de domingo e riram de mim. Cadê vocês agora","Isso merece uma picanha"],
  ruim:["No meu tempo o cara levava uma cotovelada e aprendia","Todo mundo quer chutar de longe. Ninguém quer trombar","Queimei a linguiça por causa desse jogo","Bota eu de pivô. Tô falando sério, bota"],
  neutro:["E pivô, compraram? Não? Então nem me chama","Vou dormir. Me acordem quando tiver pivô","Meu cunhado disse que é bom. Meu cunhado não sabe nada"]}},
 {n:"Bia Ball",u:"biaball.stats",b:"Planilha > achismo.",a:{p:2,h:"coque",c:1,o:"oculos"},f:{
  bom:["Os números já mostravam isso faz umas duas semanas, tá? Só dizendo","Atualizei a planilha sorrindo","Amostra pequena, mas que amostra linda","Não quero ser emocionada, mas o modelo tá emocionado"],
  ruim:["Fiz o gráfico. Não vou postar porque é triste","A defesa em transição tá um crime e eu tenho os dados","Regressão à média, né. Uma hora ela vem buscar","Não é azar quando acontece toda semana"],
  neutro:["Alguém tem o on/off dele? Pergunta séria","Preciso de uns 10 jogos pra opinar","O contrato faz mais sentido do que parece. Fiz a conta","Defina 'bom'"]}},
 {so:1,n:"Juca Rebote",u:"jucarebote",b:"Torço contra. Principalmente contra você.",a:{p:4,h:"dread",c:0,o:""},f:{
  bom:["parabéns pelo título de outubro kkkk","comemora mesmo, dura pouco","tá bom, essa foi boa. não acostuma","quero ver em maio"],
  ruim:["KKKKKKKKKKKK obrigado por isso","meu dia tava ruim. TAVA","continua assim, tá perfeito","salvei pra usar de papel de parede"],
  neutro:["não perguntei","meu time faria melhor","torcedor do {time} já tá planejando a carreata né kk","dorme com essa"]}},
 {so:1,n:"Pri da Quadra",u:"pridaquadra",b:"Mãe do Theo (9, armador) e da Lua (6, dona da bola).",a:{p:2,h:"cacheado",c:1,o:""},f:{
  bom:["O Theo dormiu de uniforme hoje. De uniforme!","Aqui em casa teve grito, vizinho e tudo","A Lua perguntou se pode casar com o time inteiro","Chorei. Era só um jogo de terça, mas chorei"],
  ruim:["Tive que explicar pro Theo que às vezes a gente perde. Ele não aceitou. Nem eu","A Lua desligou a TV sozinha. Seis anos.","Hoje a historinha de dormir vai ser curta"],
  neutro:["O Theo quer saber se ele dá autógrafo","Alguém sabe se criança paga no próximo jogo?","A Lua disse que ele tem cara de legal. Pra mim basta"]}},
 {n:"Léo Contra-Ataque",u:"leocontraataque",b:"Paciência zero.",a:{p:3,h:"topete",c:0,o:""},f:{
  bom:["AGORA. AGORA É A HORA. ALL IN","por que não fizeram isso ANTES???","ok próximo passo: título. bora","rápido, renova todo mundo"],
  ruim:["troca todo mundo. TODO MUNDO","já deu 5 minutos e ninguém foi demitido ainda?","eu avisei no 1º quarto","chega. vou começar a torcer pra vôlei. mentira. ou não"],
  neutro:["e aí???","tá, mas quando estreia","demora demais essa liga","resume pra mim em 3 palavras"]}},
 {n:"Marcão do Aro",u:"marcaodoaro",b:"Corneteiro profissional, federado.",a:{p:1,h:"curto",c:3,o:"barba"},f:{
  bom:["Não vou elogiar. Mas também não vou reclamar. É o meu máximo","Tá. Foi bom. Tirem print","Continuo achando que dava pra ganhar de mais","Um relógio parado também acerta duas vezes por dia"],
  ruim:["Eu juro que tento ser positivo. Juro","Quem escala isso aí? É sorteio?","Minha corneta tá até quente","O técnico tava olhando pra onde, pro lanche?","Devolve meu domingo"],
  neutro:["Já vi esse filme. O final é ruim","Cheiro de arrependimento em 6 meses","Vou guardar minha opinião pra quando der errado"]}},
 {n:"Nanda Triplo-Duplo",u:"nandatd",b:"Otimista por esporte.",a:{p:1,h:"franja",c:5,o:""},f:{
  bom:["TÔ TREMENDO, LIGUEI PRA MINHA MÃE","gente eu AMO esse time com todos os defeitos","sente essa energia!!! SENTE","tatuo ou não tatuo? não respondam, já marquei","melhor dia da semana e olha que hoje eu recebi"],
  ruim:["tá tudo bem!! todo time bom perde às vezes!! (tô chorando)","é processo gente. É PROCESSO","amanhã o sol nasce e a gente ganha","respira. toma água. acredita"],
  neutro:["já gostei","sinto coisas boas vindo aí","manifestando","pode dar muito certo e eu escolho acreditar"]}},
 {n:"Vini Bola Quente",u:"vinibolaquente",b:"faço meme, não faço questão",a:{p:4,h:"afro",c:0,o:""},f:{
  bom:["o adversário: 🧍","eles pediram tempo e o tempo disse não","vou fazer um edit disso com funk em 4 minutos","cinema absoluto","aura +10000"],
  ruim:["aura -5000","o time entrou em modo avião","tá carregando ainda gente, calma... 3%","essa defesa é código aberto","parece eu tentando acordar segunda"],
  neutro:["lore interessante","personagem novo desbloqueado","to fazendo o meme, me dá um minuto","fonte: vozes da minha cabeça"]}},
 {so:1,n:"Seu Osvaldo",u:"osvaldo.1953",b:"73 anos. Vi muita coisa nesta vida. Meu neto que instalou isto.",a:{p:2,h:"lateral",c:4,o:"oculos"},f:{
  bom:["Bonito. Me lembrou os times de 85. Abraços, Osvaldo.","Minha senhora perguntou por que eu estava gritando. Expliquei. Ela entendeu.","Que alegria viver para ver isto. Boa noite a todos.","Muito bem jogado. Passe antes do arremesso, como deve ser."],
  ruim:["No meu tempo se passava a bola. Boa noite.","Desliguei a televisão no terceiro quarto e fui regar as plantas.","Já vi times piores. Poucos. Osvaldo.","Tenham calma com os rapazes. Mas nem tanta."],
  neutro:["Como faço para aumentar a letra deste aplicativo?","Não conheço este rapaz, mas desejo sorte. Osvaldo.","Meu neto diz que é bom negócio. Confio no menino."]}},
 {n:"Rafa Toco",u:"rafatoco",b:"Defesa ganha campeonato. Bloqueio ganha meu coração.",a:{p:4,h:"trancas",c:0,o:"faixa"},f:{
  bom:["OLHA A ROTAÇÃO DEFENSIVA. OLHA. ISSO É ARTE","ninguém vai falar da ajuda do lado fraco? então falo eu","ganhamos na defesa, podem anotar","vontade de emoldurar aquele toco"],
  ruim:["marcar é opcional agora?","deram bandeja o jogo todo. BANDEJA","a transição defensiva foi ver um filme","quem não quer defender pode ir jogar golfe"],
  neutro:["mas ele marca? só quero saber isso","envergadura: ?","troca no bloqueio tranquilo? então pode vir"]}},
 {so:1,n:"Lívia Swish",u:"liviaswish",b:"Fotógrafa de quadra. Falo pouco.",a:{p:1,h:"chanel",c:0,o:""},f:{
  bom:["fiz a foto do ano hoje. chorei editando.","a cara do banco inteiro na última bola 🤍","tem jogo que a gente guarda.","luz linda, time lindo."],
  ruim:["apaguei metade do cartão de memória.","a foto do banco hoje diz tudo.","ninguém olhou pra câmera na saída."],
  neutro:["curiosa.","vou estar na beira da quadra, depois conto.","ele fotografa bem, pelo menos."]}},
 {n:"Gui Crossover",u:"guicrossover",b:"Rua, asfalto, aro torto.",a:{p:5,h:"degrade",c:0,o:"brinco"},f:{
  bom:["quebrou o tornozelo do cara e nem pediu desculpa","isso aí é escola de rua, respeita","mandou o cara comprar pipoca KKKKK","na quadra aqui do bairro só se fala nisso"],
  ruim:["na minha quadra ia pro banco com 2 minutos","faltou malandragem, faltou rua","jogaram com medo. medo não ganha racha"],
  neutro:["traz ele aqui no asfalto que eu te digo se é bom","tem drible? então tem jogo","quero ver na pressão"]}},
 {n:"Tati Draft",u:"tatidraft",b:"Acordo às 5h pra ver jogo de universitário.",a:{p:3,h:"rabo",c:1,o:"oculos"},f:{
  bom:["eu tinha ele no meu top 5 e me chamaram de louca","quem acompanha base já sabia","guardem esse dia, vai envelhecer bem","desenvolvimento, gente. DE-SEN-VOL-VI-MEN-TO"],
  ruim:["e o menino da base lá no banco, vendo tudo","a gente precisa falar das escolhas futuras. urgente","trocaram o futuro por um lanche","minha lista tinha solução pra isso. só digo isso"],
  neutro:["e as escolhas, ainda são nossas?","assisti 11 jogos dele. pergunta o que quiser","o teto é alto, o chão me preocupa"]}},
 {n:"Beto Buzzer",u:"betobuzzer",b:"Palpites errados desde 1998.",a:{p:2,h:"ondulado",c:2,o:"bigode"},f:{
  bom:["Eu ia cravar isso mas fiquei com vergonha","Esse ano vai. (se eu falei, desculpa, não vai mais)","Acertei! Deixa eu ver... não, tinha apostado contra","Meu palpite era derrota por 30. Sigo invicto em errar"],
  ruim:["Culpa minha, eu disse que ia ganhar","Prometo parar de dar palpite. Semana que vem","Apostei um jantar nesse jogo. Vou cozinhar pra 6"],
  neutro:["Vai ser um sucesso. Ou seja, corram","Meu palpite: sim","Se eu disser que gostei, estraga?"]}}
],
// ---------- comentários que falam do assunto do post
cev:{
 trocaBoa:["{vems} por {vais}?? o {outro} tava com pressa de ir pra casa?","confere aí se o {outro} leu direito antes de assinar","{vems} com {craque}... me segura","boa sorte pro {vais}, sem ressentimento. mas QUE TROCA","tô procurando a pegadinha e não acho","aeroporto que horas? vou receber o {vems}"],
 trocaMeio:["{vais} merecia uma despedida melhor","gosto do {vems}, mas {vais} era meu favorito","se o {vems} defender eu assino embaixo","minha camisa do {vais} virou pijama","o {outro} também tá comemorando, isso me preocupa"],
 trocaRuim:["{vais} por ISSO?","alguém tira o celular da mão do {dono}","eu comprei a camisa do {vais} SEMANA PASSADA","o torcedor do {outro} tá rindo de um jeito que me ofende","daqui a dois anos a gente vai ver o {vais} campeão em outro lugar","explica, {dono}. com calma. eu tenho tempo"],
 assina:["{jogs} é bom, só não pode machucar","{anos} ano(s) de {jogs}. tá, eu aceito","{jogs} e {craque} juntos eu quero ver","quanto? US$ {sal} mi? tá barato o quilo do arremesso","bem-vindo, {jogs}. aqui a gente cobra, mas abraça"],
 renova:["{jogs} FICA. pode dormir, cidade","nunca duvidei (duvidei todo dia)","{jogs} aposenta aqui, escreve o que eu tô falando","paga o que ele quiser. ah, já pagou"],
 vitoria:["{jogs} tava com raiva de alguém hoje","{placar} e eu envelheci três anos","{pts} pontos do {jogs}, tá bom pra vocês?","ganhar do {outro} tem outro gosto","ganhou por {aperto}, meu coração não é brinquedo","{surra} de diferença, chamem o conselho tutelar","{craque} e {jogs} no mesmo time devia ser proibido"],
 derrota:["{placar} pro {outro}. pro {outro}!","{jogs} fez {pts} e olhou pro lado procurando ajuda","perder por {aperto} dói mais que perder de 30","{surra} de diferença. eu desliguei antes, me perdoem","o {tecn} pediu tempo pra quê, pra tirar foto?","saudade do {ex}, só isso"],
 show:["{pts}!!! {pts} PONTOS!!!","o defensor do {jogs} vai precisar de férias","{jogs} hoje não pediu licença","guardem o ingresso de hoje, gente","o aro tava do tamanho de uma piscina pro {jogs}","{pts} pontos e a cara de quem foi comprar pão"],
 embalo:["{n} seguidas e eu usando a mesma cueca. não vou lavar","{n} vitórias, ninguém mexe em NADA","{camp}. eu fico lendo isso em voz alta","tô com medo de falar e zicar","o {tecn} merece uma estátua. pequena, mas estátua"],
 crise:["{n} seguidas. eu contei. infelizmente eu contei","o {tecn} dorme como?","cadê o {ex} quando a gente precisa","{craque} não merece isso","{pos}º lugar. olha a que ponto chegamos","eu só quero ganhar UMA pra lembrar como é"],
 lesao:["{n} jogos sem o {jogs}... quem joga na posição dele?","força {jogs} 🙏","cuida dele direito, não apressa","o departamento médico tá pagando hora extra","eu machuquei junto"],
 promessa:["promessa é dívida, {dono}","o {jogs} tá certo de cobrar","depois reclama que o vestiário racha"],
 clima:["se o {jogs} quer ir, deixa ir com dignidade","resolvam isso em casa, não aqui","segurar à força nunca deu certo com ninguém"],
 rumor:["traz o {jogs} pra cá, {dono}!","se o {jogs} vier eu tatuo o número","{jogs}? pelo preço certo eu quero","o {ta} vai pedir um rim","essa novela eu já vi","imagina o {jogs} com o {craque}"],
 trocaLiga:["o {ta} se mexeu e a gente?","{as} no {ta} ficou perigoso, hein","troca pra encher linguiça","e o {time}, tá dormindo?"],
 assinaLiga:["a gente tentou o {jogs}, né? NÉ?","o {ta} tá montando um negócio sério","perdemos o {jogs} pro {ta}. tudo bem. tudo ótimo. tudo bem"],
 playoffs:["já comprei a passagem. e o ingresso. e o calmante","nos playoffs é outro esporte","{craque} em modo playoff eu pago pra ver","quem a gente pega? tanto faz. (não tanto faz)"],
 foraPO:["pelo menos sobra tempo pra família","ano que vem. repito isso desde criança","alguém tem que explicar o que houve com esse elenco"],
 campeaoMeu:["ESPEREI A VIDA TODA POR ISSO","meu pai não viu esse. esse é por ele","amanhã ninguém trabalha nesta cidade","{craque}, me adota","EU TÔ NO CHÃO DA COZINHA","{titulos} com o {dono}. pode construir a estátua","liguei pro meu ex só pra gritar CAMPEÃO"],
 campeao:["parabéns ao {ta}, mas com raiva","ano que vem é a gente","tá, já pode acabar a temporada"],
 loteria:["a bolinha nunca gosta da gente","o {jogs} no {ta} vai ser covardia","troca pela primeira, {dono}! TROCA"],
 projecao:["{jogs} é diferente, já falei aqui","o {ta} perdendo de propósito e nem disfarça"],
 draftMeu:["já amo o {jogs}","quem é {jogs}? brincadeira. mas quem é?","deem tempo pro menino","{jogs}, compra casa perto do ginásio que aqui é família"],
 tecnico:["técnico novo não acerta lance livre","gostei do {jogs}, tem cara de bravo","quanto tempo dura esse?"],
 compra:["bem-vindo. o último dono sumiu na primeira crise","só não aumenta o ingresso","promete pouco e entrega muito, chefe","quem é? tem dinheiro? então serve"],
 venda:["e a gente fica com quem agora?","vendeu a nossa história com nota fiscal","obrigado pelo que foi bom, {dono}","vai fazer falta. ou não. mas acho que vai"],
 mvp:["merecido, sem discussão","roubaram o {craque}","{jogs} tá em outro planeta"],
 aposta:["{jog} no peito... minha avó vai perguntar o que é","dinheiro é dinheiro, mas dói","a camisa era tão bonita"],
 donoTorcida:["TÔ INDO","ele chamou, eu vou","com que roupa? a mesma de sempre, a da sorte"],
 donoElogio:["o {jogs} merece mesmo","chefe elogiando em público é outra coisa"],
 donoAlfineta:["KKKKK chama o {ta} que ele não ouviu","isso aqui vai voltar pra gente, tô sentindo","cadê o social media do {ta}?"],
 donoPista:["FALA LOGO","se for o que eu tô pensando eu desmaio","não faz isso com a gente numa segunda-feira"],
 coletiva:["respondeu bem, vai","enrolou bonito","gostei da sinceridade","fala menos e contrata mais","sinto firmeza"]
},
// companheiros de time comentando, por temperamento
cjog:{
 bom:{direto:["Isso. Próximo.","Trabalho.","É assim que se faz."],zoeiro:["tá pagando o jantar hoje, irmão 😂","eu dei o passe, só pra constar","apaga que os caras vão pedir aumento"],calmo:["Orgulho desse grupo.","Mérito de todo mundo aqui.","Tamo junto, família."],marrento:["Avisamos.","E ainda nem ligamos o motor.","Podem ir se acostumando."]},
 ruim:{direto:["A gente vai resolver.","Sem desculpa.","Treino amanhã, 8h."],zoeiro:["hoje até eu me vaiaria kkk","sai do celular e vem dormir, irmão","amanhã eu volto a ser engraçado"],calmo:["Cabeça erguida. É longo.","Vamos melhorar, obrigado por não largarem.","Um dia de cada vez."],marrento:["Falem agora. Depois não apaga.","Tô anotando os nomes.","Isso vai virar combustível."]}
},
// jornalistas e ex-jogadores comentando o post dos outros
cmid:{
 gigante:{bom:["Me chamem quando precisarem de um pivô.","Aprovado pelo Gigante. Isso vale mais que diploma."],ruim:["Isso aí é basquetebol de quem não tomou café.","Vou precisar de uma cadeira maior pra essa vergonha."],neutro:["Eu e o Bocão vamos brigar por isso no programa."]},
 bocao:{bom:["Eu disse o contrário ontem, mas ninguém lembra, né?","Odeio admitir. Muito bom."],ruim:["Terrível. Terrível! Eu desliguei e fui comer.","Alguém paga essa gente?"],neutro:["Não assisti, mas tenho uma opinião muito forte."]},
 murcha:{bom:["Isso rende um episódio de duas horas e a gente vai gravar.","A gente tá tentando fazer piada, mas foi bom mesmo."],ruim:["Tema do próximo episódio: 'por quê?'","Vamos precisar de um convidado que seja psicólogo."],neutro:["Guardamos pra pauta de quinta."]},
 telao:{bom:["Olhem o lance de novo: a leitura começa antes da bola chegar."],ruim:["Volta o vídeo. O erro é na primeira ajuda."],neutro:["Vou pro telão mostrar isso."]},
 tonico:{bom:["Isso é fundamento, meu amigo. Fundamento!"],ruim:["Falta o básico: pé, base e cabeça levantada."],neutro:["Vamos ver com calma. Basquete não tem pressa."]},
 juninho:{bom:["Joguei com uns caras assim. Não tem como marcar."],ruim:["Vestiário depois disso é um silêncio que vocês não imaginam."],neutro:["Quero ouvir o vestiário antes de falar."]}
},
replica:{
 bom:["é isso!!","não fala que zica","te vejo no ginásio","KKKK melhor comentário","verdade, tenho nem o que dizer","vc falou tudo"],
 ruim:["calma, respira","vc fala isso toda semana","infelizmente concordo","apaga, ainda dá tempo","para de sofrer em público kkk"],
 neutro:["será?","boa pergunta","discordo, mas com carinho","de onde vc tirou isso","tô contigo nessa","fonte?"]
},
// ---------- falas próprias da mídia, por assunto
pv:{
 tonho:{
  vitoria:["Você aí de pijama, levanta desse sofá e aplaude, porque o {time} fez {placar} no {outro} e isso aqui não é novela, é VIDA REAL!","{jogs} com {pts} pontos! Mas é muita ousadia pra um cidadão só! {placar}!","Ganhou por {aperto}, senhoras e senhores! Se você tem pressão alta, meu amigo, por que é que você torce pro {time}?!","{surra} DE DIFERENÇA! Já pode apagar a luz, recolher a cadeira e chamar a faxina!"],
  derrota:["O {outro} chegou, comeu o bolo, levou o guardanapo e ainda pediu pra embrulhar. {placar}.","Tem noite que é melhor ter ido jantar com a sogra. {placar} pro {outro}."],
  show:["{pts} PONTOS! {JOGS}, MEU FILHO, DEIXA UM POUCO PROS OUTROS!","Interditem o ginásio! Chamem as autoridades! {jogs} fez {pts} e saiu andando como se tivesse ido na padaria!","Alguém avisa a família do marcador que ele tá bem, só tá triste! {pts} de {jogs}!"],
  embalo:["{n} SEGUIDAS! Esse time não tem freio, não tem marcha à ré, não tem JUÍZO!","{n} vitórias, minha gente! Já tem criança sendo batizada com o nome de {craque}!"],
  crise:["{n} derrotas... Eu abro o microfone e só sai um suspiro, meu povo."],
  trocaBoa:["{vem} NO {TIME}! Eu tava escovando o dente! ESCOVANDO O DENTE! Agora tem pasta na parede!","Mas que negócio é esse, minha gente?! O {time} foi na feira do {outro} e voltou com {vems} pagando preço de xepa!"],
  trocaRuim:["{vais} foi embora e levou um pedaço de mim. Quem assinou isso? QUEM?!"],
  trocaMeio:["Sai {vais}, entra {vems}! É a dança das cadeiras, e a música não para!"],
  playoffs:["ACABOU A BRINCADEIRA! O {time} tá nos PLAYOFFS e agora quem tem medo fica em casa abraçado no travesseiro!"],
  campeaoMeu:["É CAMPEÃO! É CAMPEÃO! {DONO} COMPROU UM TIME E ENTREGOU UM SONHO! CHORA, {CIDADE}, CHORA QUE HOJE É LÁGRIMA BOA!","O {TIME} É O DONO DO MUNDO! ACORDA O VIZINHO! ACORDA O PREFEITO! ACORDA TODO MUNDO!"],
  estreia:["Eu contei os dias, eu risquei parede, eu conversei com planta, mas ACABOU A ESPERA: tem liga hoje!"],
  assina:["{jogs} de malas prontas pro {time}! Estende o tapete, bota água pro café!"],
  donoTorcida:["O dono chamou, o povo atende! Quem ficar em casa vai ter que explicar pros netos!"],
  compra:["{dono} é o novo dono do {time}! Senta, respira e não mexe no que tá dando certo, criatura!"]},
 leticia:{
  vitoria:["O que mais gostei hoje foi a paciência. O {time} achou a segunda e a terceira opção de ataque, e {jogs} soube a hora de resolver.","Repararam no {jogs} sem a bola? Os {pts} pontos vêm muito daí."],
  derrota:["O {outro} atacou sempre o mesmo lado e o {time} demorou pra ajustar. Isso é vídeo pra amanhã cedo.","Não foi falta de esforço, foi de leitura. Dá pra corrigir, e rápido."],
  show:["{pts} pontos, e o melhor é a seleção de arremesso. {jogs} não forçou quase nada."],
  embalo:["{n} seguidas. O que mudou? A bola tá girando mais e todo mundo sabe o próprio papel."],
  crise:["{n} derrotas e um padrão: o {time} começa bem e se perde quando entra o banco. É ali que eu mexeria."],
  trocaBoa:["{vems} dá ao {time} uma coisa que não tinha: criação quando a jogada quebra. Gostei muito."],
  trocaMeio:["Entendo os dois lados. {vems} encaixa melhor no jeito que o {time} quer jogar."],
  trocaRuim:["{vais} fazia muita coisa que não aparece no placar. O {time} vai sentir isso em fevereiro."],
  playoffs:["Em série longa o adversário descobre o seu ponto fraco no jogo 2. Quero ver qual vai ser a resposta do {time}."],
  campeaoMeu:["Título de quem soube se reinventar durante a série. {craque} vai aparecer na foto, mas olhem o trabalho do grupo inteiro."],
  projecao:["Vi três jogos de {jogs} este mês. O que impressiona é a calma. Parece que já viu tudo antes."]},
 furo:{
  trocaBoa:["Bomba: {vem} está a caminho do {time}, segundo fontes. {vai} vai pro {outro}. As conversas avançaram nas últimas 48 horas."],
  trocaMeio:["O {time} e o {outro} chegaram a um acordo por {vem}, segundo fontes. {vai} faz parte do pacote."],
  trocaRuim:["O {time} aceitou enviar {vai} ao {outro} em negócio que inclui {vem}, dizem fontes. Outros times ficaram surpresos com o preço."],
  assina:["{jog} concordou com um contrato de {anos} ano(s) com o {time}, segundo fontes. A visita à cidade foi decisiva."],
  renova:["{jog} vai ficar: {anos} ano(s) com o {time}, US$ {sal} mi por temporada, segundo fontes. Nunca chegou a ouvir outras propostas."],
  rumor:["Fique de olho em {jog}: o {ta} começou a retornar ligações, segundo fontes.","{jog} é um dos nomes mais comentados entre os executivos esta semana. O {ta} ainda não definiu um preço."],
  lesao:["Os exames de {jog} confirmaram: cerca de {n} jogos fora, segundo fontes. O {time} respirou aliviado, poderia ser pior."],
  campeaoMeu:["O {time} é campeão da liga. Nos corredores da arena, {dono} abraçou funcionário por funcionário."],
  venda:["{dono} fechou a venda do {time} por US$ {sal} bi, segundo fontes. Pessoas próximas dizem que ele já olha pra outra franquia."]},
 pausa:{
  trocaBoa:["Agora, por que o {outro} faria isso? Quando um time aceita uma troca dessas, alguma coisa está acontecendo lá dentro."],
  trocaRuim:["Por que o {time} faria isso agora? Pensem comigo. Ninguém entrega {vais} sem um plano B."],
  rumor:["Quando o {ta} para de desmentir, é porque já começou a ouvir. {jogs} é o nome."],
  clima:["Eu ouço que a situação de {jogs} é mais séria do que o {time} deixa transparecer."],
  compra:["O que me intriga em {dono} não é o preço que pagou. É a pressa."]},
 contas:{
  trocaBoa:["Rápido, a matemática: folha em US$ {folha} mi e o {time} melhorou o elenco. Diretoria trabalhou bem."],
  assina:["{jogs} a US$ {sal} mi por ano. Daqui a duas temporadas, com o teto subindo, isso vai parecer barato."],
  renova:["Renovar {jogs} cedo tira o {time} do mercado aberto. É assim que se evita um leilão."]},
 bocao:{
  vitoria:["Olha, eu não acreditava no {time}. Ainda não acredito. Mas {placar} é {placar}.","{jogs} é bom demais, e olha que eu não gosto de ninguém."],
  derrota:["Eu já vi gente defender melhor em fila de buffet. Horrível, {time}. Horrível."],
  show:["{pts} pontos? Tá bom, {jogs}, você ganhou um hambúrguer meu."],
  embalo:["{n} seguidas contra quem? Quem?! ...Tá, eu olhei a tabela. Tá bom."],
  crise:["{n} derrotas seguidas! Eu perderia menos, e eu não corro desde os anos 90."],
  trocaRuim:["Eu não terminei a faculdade e mesmo assim não faria essa troca."],
  campeaoMeu:["Garanti que o {time} não ganhava. Garanti! Parabéns, {dono}, sua torcida pode me ligar cobrando. Não vou atender."],
  tituloFalhou:["{dono} prometeu título. Bem-vindo ao clube dos que garantem e erram. Eu sou o presidente."]},
 gigante:{
  show:["{jogs}, {pts} pontos. Bem-vindo ao clube dos caras grandes, mesmo se você for baixinho.","{pts}? Eu ligaria pra ele, mas perdi meu celular dentro do meu outro celular."],
  vitoria:["{time} com fome hoje. Gosto de gente com fome."],
  derrota:["Falta um homem grande nesse time. Eu falo isso todo ano porque todo ano é verdade."],
  campeaoMeu:["Anel é anel. Bem-vindo à família, {dono}. O primeiro jantar é por sua conta."],
  mvp:["{jogs}, MVP. Eu só tenho um, e ainda tô bravo com isso."]},
 telao:{
  vitoria:["Vamos ao telão: {jogs} lê a ajuda, espera meio segundo e pronto. O {time} viveu disso hoje."],
  derrota:["Congela a imagem. Três jogadores do {time} olhando a bola. Aí não tem jeito."]},
 juninho:{
  vitoria:["Vitória de vestiário bom. Dá pra ver pelo banco: ninguém sentado na última bola."],
  derrota:["Já perdi jogo assim. No ônibus ninguém fala nada. O importante é o treino de amanhã."],
  crise:["Quando perde {n} seguidas, cada um começa a querer resolver sozinho. É aí que piora."],
  trocaMeio:["Pro jogador, a troca é assim: o telefone toca, você faz a mala e a vida muda. Sorte pros dois, {vems} e {vais}."],
  playoffs:["Playoff o joelho dói menos. Não sei explicar, mas dói menos."]},
 dalva:{
  vitoria:["Decisão certa na hora certa. {jogs} não teve pressa, e quem não tem pressa ganha jogo assim."],
  show:["{pts} pontos com essa naturalidade é trabalho de anos que ninguém viu. Parabéns, {jogs}."],
  campeaoMeu:["Eu sei o que é levantar uma taça. Aproveitem cada segundo, porque passa voando. Parabéns, {time}!"]},
 marta:{
  vitoria:["Arremesso equilibrado, pé no chão. Adoro ver o {time} jogando simples."],
  derrota:["O chute não caiu, acontece. O que não pode é parar de marcar porque o chute não caiu."]},
 sandro:{
  vitoria:["O {time} venceu no garrafão sem precisar de pivô de costas. Basquete moderno é isso."],
  derrota:["Defesa do bloqueio direto ficou no meio do caminho a noite toda. O {outro} agradeceu."],
  draftMeu:["{jogs} tem corpo pra jogar já. A cabeça vem com o tempo, e com um veterano do lado."]},
 tonico:{
  vitoria:["Que beleza de jogo, minha gente! Bola de mão em mão. Dá vontade de voltar pra quadra."],
  derrota:["Não adianta correr se corre pro lado errado. Volta pro fundamento, {time}."]},
 murcha:{
  vitoria:["{time} {placar} {outro}, num jogo que começou como basquete e terminou como terapia de grupo."],
  derrota:["Resumo do jogo do {time}: não. {placar}."],
  trocaBoa:["Passamos 40 minutos tentando defender o lado do {outro} nessa troca. Não conseguimos."],
  trocaRuim:["{vais} por {vems}: a gente leu três vezes achando que tinha uma segunda página."],
  crise:["{n} derrotas seguidas. O {time} já não perde jogos, coleciona."],
  embalo:["{n} vitórias seguidas do {time} e a gente aqui, sem piada. Que situação."],
  foraPO:["A temporada do {time} acabou. Deixa saudade em quem não assistiu."]},
 playoffs:{
  vitoria:["FIM DE JOGO: {time} {placar} {outro}. {jogs}: {pts} pts, {reb} reb, {ast} ast."],
  derrota:["FIM DE JOGO: {time} {placar} {outro}. {jogs} foi o cestinha do time, com {pts}."],
  show:["{jog} hoje: {pts} pontos, {reb} rebotes, {ast} assistências. Onde essa noite entra no ranking da temporada?"]},
 otavio:{vitoria:["Boa noite pra quem é de boa noite e do {time}! {placar}, com {pts} de {jogs}!"],derrota:["Fica o gosto amargo pro {time}. {placar}, e o {outro} vai feliz pra casa."]},
 durval:{vitoria:["{jogs} pediu a bola, recebeu a bola, matou o jogo! {placar}!"],show:["Eu fiquei sem adjetivo no terceiro quarto. {pts} pontos de {jogs}!"]},
 celso:{vitoria:["Que noite na liga! O {time} faz {placar} e {jogs} sai aplaudido de pé!"]},
 brito:{vitoria:["Tem vitória, tem festa, tem {jogs} com {pts}! {placar}!"]},
 fabio:{vitoria:["Pode comemorar, torcedor do {time}! {placar} em cima do {outro}!"]},
 nelsinho:{vitoria:["Olho no banco do {time}: segurou o placar quando os titulares descansaram. Aí se ganha jogo."],trocaBoa:["Pra mim o ganho com {vems} aparece já no primeiro mês."]}
},
// ---------- posts dos jogadores, por temperamento
jog:{
 vitoria:{direto:["Vitória. Descansar e voltar.","Trabalho feito. Próximo."],zoeiro:["{pts} pontos e o {tecn} ainda reclamou da minha defesa 😂","quem me marcou hoje tá convidado pro churrasco, sem mágoa"],calmo:["Obrigado, {cidade}. Vocês empurraram a gente hoje.","Grande vitória do grupo. Gratidão."],marrento:["{pts}. Podia ter sido mais.","Continuem duvidando. Tá funcionando."]},
 show:{direto:["{pts}. A vitória é o que importa."],zoeiro:["mãe, tô na TV 🔥 {pts} pontos","meu fisioterapeuta acabou de me bloquear"],calmo:["Noite especial. Obrigado a quem acreditou antes de todo mundo.","Vou guardar essa bola pra minha avó."],marrento:["{pts}. Perguntem pro marcador.","Eu avisei no aquecimento."]},
 embalo:{direto:["{n} seguidas. Não ganhamos nada ainda."],zoeiro:["{n} seguidas e ninguém deixa eu trocar de meia"],calmo:["Um jogo de cada vez. O grupo tá junto."],marrento:["{n}. Quem é o próximo?"]},
 derrota:{direto:["Culpa nossa. A gente corrige."],zoeiro:["hoje até o aro me deixou no vácuo"],calmo:["Dói. Obrigado a quem ficou até o fim."],marrento:["Guardem essa risada. Vão precisar dela."]},
 assina:{direto:["{time}. Vamos trabalhar."],zoeiro:["já perguntei onde é o melhor hambúrguer de {cidade}. prioridades 🍔"],calmo:["Novo capítulo. Obrigado, {time}, pela confiança. Minha família tá muito feliz."],marrento:["{cidade}, chegou o que faltava."]},
 chegou:{direto:["Cheguei. Quando é o treino?"],zoeiro:["aprendi o nome de 4 companheiros já. faltam 14"],calmo:["Obrigado ao {outro} por tudo. {time}, prazer, tô chegando com muita vontade."],marrento:["O {outro} vai entender o que fez."]},
 tchau:{direto:["Obrigado, {cidade}. É isso."],zoeiro:["me trocaram enquanto eu escolhia o almoço kkk. amo vocês, {cidade}"],calmo:["{cidade}, vocês foram casa. Vou levar cada um comigo. Obrigado por tudo."],marrento:["Tudo bem. Vejo vocês na quadra. Do outro lado."]},
 renova:{direto:["Fico. Tem coisa pra ganhar aqui."],zoeiro:["vão ter que me aturar mais um pouco 😂🖊️"],calmo:["Nunca quis sair. {cidade} é minha casa."],marrento:["Paguei pra ver? Não. Pagaram pra ver."]},
 draftMeu:{direto:["Sonho realizado. Agora começa o trabalho."],zoeiro:["MÃE EU SOU DO {TIME}","alguém me ensina a usar esse boné reto"],calmo:["Essa é pra todo mundo da minha rua. Obrigado, {time}."],marrento:["{n} times passaram a chance? Vou lembrar. Obrigado, {time}."]},
 lesao:{direto:["Vou voltar mais forte."],zoeiro:["{n} jogos de sofá. aceito dica de série"],calmo:["Faz parte. Obrigado pelas mensagens, li todas."],marrento:["{n} jogos? Me deem a metade."]},
 playoffs:{direto:["Playoffs. Modo silencioso ligado."],zoeiro:["avisei minha família que volto em junho"],calmo:["É pra isso que a gente acorda cedo. Vamos, {time}."],marrento:["Rezem pra não cruzar com a gente."]},
 campeao:{direto:["Campeões.","Anel. Era só isso que eu queria."],zoeiro:["CAMPEÃO DO MUNDOOOO alguém achou meu sapato??","vou dormir abraçado no troféu e ninguém vai me impedir"],calmo:["Não tenho palavras. Obrigado a cada um que esteve aqui quando ninguém acreditava.","Mãe, pai: conseguimos."],marrento:["Falaram o ano inteiro. E agora?","Coloquem meu nome na parede. Pode ser grande."]}
},
// ---------- perfil oficial do clube
clube:{
 vitoria:["FIM DE JOGO! {placar} 💪","A gente gostou. Vocês gostaram? {placar}","Vitória em {cidade} é assim."],
 derrota:["Fim de jogo. {placar}. Obrigado a quem ficou até o fim.","Hoje não deu. Levanta que tem mais."],
 show:["{pts}. PONTOS. {JOGS}.","Favor não acordar: {jogs} fez {pts} e tá sonhando igual a gente."],
 trocaBoa:["OFICIAL: bem-vindo, {vem}! 🏀","Tem alguém novo no pedaço. {vem} é {time}!"],trocaMeio:["OFICIAL: {vem} é {time}. Obrigado por tudo, {vai}."],trocaRuim:["OFICIAL: {vem} chega ao {time}. {vai}, obrigado por cada noite."],
 assina:["Papel assinado, camisa separada. Bem-vindo, {jog}!"],renova:["Ele fica. {jog} é nosso. ✍️"],draftMeu:["Escolha nº {n}: {jog}. Bem-vindo à família!"],
 embalo:["{n} seguidas. A gente só tá avisando."],playoffs:["PLAYOFFS. Vistam a camisa. Todos os dias. Até junho."],campeaoMeu:["CAMPEÕES DO MUNDO 🏆","{cidade}, o troféu tá indo pra casa."],
 lesao:["Atualização médica: {jog} fica fora por cerca de {n} jogos. Força, {jogs}!"],tecnico:["Prancheta nova. Bem-vindo, {jog}."],compra:["Novo dono, mesma camisa. Bem-vindo, {dono}."],foraPO:["Obrigado por cada noite. A gente volta melhor."]
},
// ---------- o que o dono fala
resp:{
 agradece:{bom:["Vocês não têm ideia do quanto isso empurra a gente. Obrigado.","Li pro elenco no vestiário. Teve aplauso.","Obrigado. E ó, ainda dá pra melhorar."],ruim:["Tá certo cobrar. Eu também não dormi bem.","Leio tudo. Obrigado por não desistir da gente.","Justo. A gente devia mais hoje."],neutro:["Valeu por acompanhar de perto.","Obrigado. Seguimos."]},
 banca:{bom:["Esse grupo merece cada palavra.","Eu vejo o que eles fazem quando a câmera desliga. É por isso."],ruim:["Eu não troco esse vestiário por nenhum outro.","Quem tá de fora vê o placar. Eu vejo o treino. Confio neles."],neutro:["Meu time é esse e eu fecho com ele.","Confio em cada um. Pode anotar."]},
 provoca:{bom:["Aceita que dói menos.","Tem lugar no camarote pra quem duvidou."],ruim:["Tô printando tudo, tá? Tudo.","Guarda esse post. A gente conversa em junho."],neutro:["Fala mais alto que o ginásio tava barulhento.","Bonito o texto. Agora assiste o jogo."]},
 promete:{bom:["E vai ter mais: esse ano o troféu vem pra cá.","Escutem bem: a gente vai ser campeão."],ruim:["Podem rir agora. A gente vai ser campeão este ano.","Me cobrem: o título vem."],neutro:["Vou falar uma vez só: a gente vai ser campeão.","O plano é um só, e é o título."]}
},
dono:{
 torcida:["Quero ver esse ginásio tremendo. Conto com vocês!","Próximo jogo eu tô na arquibancada, não no camarote. Quem vem comigo?","Barulho. É só isso que eu peço. BARULHO."],
 elogio:["Privilégio ver o {jogs} de perto todo dia. Que jogador.","Cheguei cedo no ginásio hoje. O {jogs} já tava lá fazia uma hora.","Se eu pudesse escolher um só pra começar um time do zero? {jogs}. Fácil."],
 alfineta:["Dizem que o {ta} também tem time de basquete. Vou conferir.","Mandei um abraço pro {ta}. Eles vão precisar.","Alguém avisa o {ta} que defender também conta ponto."],
 pista:["Os próximos dias prometem novidades. Fiquem ligados.","Telefone não para. 👀","Não durmam cedo hoje."],
 festa_torcida:["Esse troféu é de vocês. De quem cantou na chuva, de quem ficou até o fim nas noites ruins. {cidade}, NÓS SOMOS CAMPEÕES!"],
 festa_elenco:["Eu só assino os cheques. Quem sangrou foram eles. Obrigado, meus jogadores. Vocês são eternos."],
 festa_mais:["Aproveitem hoje. Porque amanhã a gente começa a buscar o próximo. E ele também vem pra cá!"]
},
// resposta de quem escreveu o post
tre:{
 furo:{neutro:["Anotado, {dono}. Me liga quando quiser falar.","Obrigado pela resposta. Posso citar?"],provoca:["Só publico o que me contam, {dono}. E me contam muito."],pista:["Meu telefone tá ligado, {dono}."],pergunta:["Se eu soubesse, já tinha publicado."],promete:["Isso vai pra manchete, tudo bem?"]},
 narra:{neutro:["O HOMEM RESPONDEU! Olha o prestígio!","Dono que lê a gente! Boa, {dono}!"],promete:["ANOTEM A DATA! {DONO} PROMETEU!"],provoca:["Ih, rapaz! O dono tá quente hoje!"],comemora:["É CAMPEÃO, {DONO}! Comemora que hoje pode!"]},
 analise:{neutro:["Bom ver dono participando da conversa.","Justo, {dono}. Vamos acompanhar."],provoca:["Tranquilo, {dono}. Se eu errar, eu volto aqui e admito."],banca:["Se o vestiário sente isso, já é meio caminho."],desculpa:["Assumir em público não é comum. Respeito."],pergunta:["Boa pergunta. Eu começaria pela defesa."],promete:["Coragem não falta. Vamos ver o elenco."]},
 resenha:{neutro:["O dono me respondeu. Vou pedir ingresso.","Tá, gostei de você. Hoje."],provoca:["Uh! Ele morde! Gostei!"],promete:["Salvei. Se não ganhar, passo o ano que vem inteiro falando disso."],desculpa:["Dono pedindo desculpa? Vou precisar sentar."]},
 midia:{neutro:["O dono comentou na nossa página, podemos encerrar.","Convite aberto pra uma entrevista, {dono}."],provoca:["Print feito. É pra pauta."],promete:["Fixamos esse comentário. Boa sorte pra todos nós."]}
},
trePv:{
 bocao:{provoca:["Eu fui xingado por 20 mil pessoas toda noite durante 16 anos, {dono}. Vai ter que caprichar."],promete:["Garante? GARANTE? Cuidado que eu sou especialista nisso e nunca dá certo."]},
 gigante:{provoca:["Cuidado, rapaz, que eu sento do seu lado no avião."],agradece:["Tamo junto, chefe. Me manda uma camisa. Tamanho: barraca."]},
 tonho:{agradece:["Que é isso, chefe! Eu que agradeço, e já vou voltar pro chá com gengibre!"],provoca:["Eita! Esse respondeu sem tomar o café da manhã!"]},
 leticia:{provoca:["Tudo bem discordar, {dono}. Te mostro o vídeo quando quiser."],agradece:["Obrigada por ler com atenção. É raro."]},
 pausa:{pista:["Agora, por que o dono do {time} escreveria isso... numa rede social... hoje?"]},
 tonico:{agradece:["Abraço, {dono}! Cuida do fundamento dessa molecada!"]}
},
treJog:{
 agradece:{direto:["Valeu, chefe."],zoeiro:["chefe online?? galera, postura"],calmo:["Obrigado por tudo, de coração."],marrento:["Tamo junto. Agora me passa mais a bola."]},
 elogio:{direto:["Valeu. Amanhã tem mais."],zoeiro:["printado e enviado pro meu agente 😂"],calmo:["Significa muito, chefe."],marrento:["Eu sei. Mas é bom ouvir."]},
 banca:{direto:["É isso. Todo mundo junto."],zoeiro:["agora tô emocionado, que raiva"],calmo:["A gente sente esse apoio."],marrento:["Confiança certa no cara certo."]},
 promete:{direto:["Então vamos buscar."],zoeiro:["chefe, avisa ANTES de prometer kkkk"],calmo:["Vamos trabalhar pra isso."],marrento:["Fechado. Eu entrego."]},
 neutro:{direto:["👊"],zoeiro:["o chefe tá no meu post, ninguém fala besteira"],calmo:["Abraço, chefe."],marrento:["Tá vendo? Até o dono vem."]}
},
// torcida reagindo ao dono
cdono:{
 agradece:["dono que responde é outro nível","elegante. respeito","ele leu!!! ELE LEU","isso é o mínimo, mas a maioria nem o mínimo faz"],
 banca:["os caras devem ter amado isso","fecha com o grupo mesmo","bonito, agora paga o bicho","confio porque ele confia. que perigo"],
 provoca:["KKKKKK o dono é dos nossos","larga o celular, chefe","assessoria dele tá em prantos","nossa, foi pessoal","mandou bem demais"],
 promete:["tirei print","já reservei o dia da carreata","não brinca com meu coração, {dono}","minha terapeuta vai saber disso","se não vier eu volto aqui todo dia"],
 desculpa:["respeito quem assume","tá perdoado. por hoje","palavra bonita, agora quero ver em quadra","errar é humano, repetir é diretoria"],
 elogio:["concordo e assino","não acostuma mal o rapaz","merecido demais"],
 comemora:["CAMPEÃOOOOO","ninguém tira isso da gente","{dono} presidente","pode postar todo dia até outubro"],
 pergunta:["ele tá perguntando pra GENTE?","sim. a resposta é sim","chefe, você que manda","traz um pivô","eu começaria pelo ingresso mais barato"],
 pista:["FALA LOGO","👀👀👀","não faz isso num dia útil","é troca? é TROCA?"],
 neutro:["boa, {dono}","o dono tá online, gente","curti primeiro e li depois","tamo junto","me segue de volta aí","quando sai a camisa nova?"]
},
// ---------- coletivas: p = pergunta, o = [resposta, efeitos (t torcida, m moral, c confiança, n nota, tit promessa de título), retorno]
col:{
 compra:[{p:"{dono}, você acabou de comprar o {time}. O que a torcida pode esperar já no primeiro ano?",o:[["Título. Não vim aqui pra participar.",{t:6,m:1,tit:1},"A cidade pirou. E vai cobrar."],["Trabalho e transparência. O resto é consequência.",{t:2,c:4},"O elenco gostou do tom."],["Primeiro eu vou ouvir. Quem chega mandando erra.",{t:1,c:6,m:2},"O vestiário respeitou."]]}],
 troca:[{p:"A chegada de {vem} muda o tamanho do {time}?",o:[["Muda. Agora a conversa é título.",{t:5,m:2,tit:1},"Torcida nas nuvens, cobrança também."],["{vems} soma, mas quem carrega o time é o grupo.",{m:4,c:3},"O elenco gostou de ouvir."],["Perguntem pros rivais. Eles que estão preocupados.",{t:4,m:-1},"A torcida amou a resposta."]]},{p:"Doeu mandar {vai} embora?",o:[["Doeu. Ele sempre vai ter casa aqui.",{t:3,c:4},"Os jogadores notaram o respeito."],["É negócio. Todo mundo sabe como funciona.",{t:-2,c:-5},"Soou frio no vestiário."],["Doeu menos quando eu vi {vems} treinando.",{t:3,c:-2},"Rendeu risada. Nem todo mundo no elenco riu."]]}],
 trocaRuim:[{p:"Tem gente dizendo que o {time} saiu perdendo nessa troca. O que você responde?",o:[["Me cobrem em abril, não hoje.",{t:1,n:-1},"Ganhou tempo. Pouco."],["Pode ser. Mas eu prefiro errar tentando.",{t:4,n:1},"A sinceridade pegou bem."],["Quem fala isso nunca montou um time.",{t:-4,m:1},"Virou meme antes de você sair da sala."]]}],
 embalo:[{p:"São {n} vitórias seguidas. Já dá pra falar em favorito?",o:[["Dá. Eu falo sem medo.",{t:4,m:2},"Confiança lá em cima."],["Não ganhamos nada ainda.",{m:2,c:3},"Resposta de quem já viu filme parecido."],["Pergunta pro {tecn}, eu só pago a conta.",{t:3,m:2},"A sala inteira riu."]]}],
 crise:[{p:"{n} derrotas seguidas. O {tecn} corre risco?",o:[["Não. Ele tem o meu apoio total.",{m:5,c:3,t:-2},"O vestiário respirou."],["Todo mundo corre risco aqui, inclusive eu.",{t:3,m:-4},"A torcida gostou. O elenco, nem tanto."],["A responsabilidade é minha. Eu montei esse elenco.",{t:3,c:5,n:1},"Assumir pegou bem em todo lugar."]]},{p:"O que você disse pro elenco depois de {n} derrotas seguidas?",o:[["Que eu ainda aposto neles.",{m:6,c:4},"Os jogadores souberam da resposta."],["O que eu disse fica no vestiário.",{c:5},"O elenco agradeceu a discrição."],["Que o próximo a relaxar vai jogar em outro lugar.",{t:3,m:-5,c:-5},"Clima pesado no treino de hoje."]]}],
 playoffs:[{p:"Playoffs. Qual é a meta mínima do {time}?",o:[["O título. Menos que isso é fracasso.",{t:5,m:1,tit:1},"Manchete garantida."],["Uma série de cada vez.",{m:2,c:2},"Resposta clássica, elenco tranquilo."],["Fazer a cidade ter orgulho. Isso a gente já garantiu.",{t:4,m:2},"Bonito. A torcida compartilhou."]]}],
 foraPO:[{p:"O {time} ficou fora dos playoffs. De quem é a culpa?",o:[["Minha.",{t:4,c:5,n:2},"Uma palavra só. Funcionou."],["O elenco sabe que devia mais.",{t:1,m:-5,c:-6},"O vestiário não gostou de ser exposto."],["Lesões e azar. Ano que vem é outro.",{t:-3},"Pouca gente comprou a desculpa."]]}]
},
// ---------- mensagens da festa
festaJog:{direto:["Conseguimos. Obrigado por ter confiado, chefe.","Valeu cada treino. Quero outro."],zoeiro:["CHEFE CADÊ VOCÊ, o {mvp} tá nadando de champanhe!!","posso faltar no treino amanhã? e no resto da vida?"],calmo:["Você cumpriu o que falou pra gente no primeiro dia. Nunca vou esquecer.","Olhei pra arquibancada no final e chorei. Obrigado por isso, {dono}."],marrento:["Eu falei que ia ser campeão. Você também. Só nós dois sabíamos.","Agora pode falar meu nome com o peito cheio."]},
festaPv:{gigante:["Bem-vindo ao clube do anel, {dono}. Não perde ele no sofá, eu já perdi."],bocao:["Parabéns, {dono}. Eu apostei contra e vou ter que comer o meu chapéu. É um chapéu grande."],dalva:["Título se conquista no detalhe, e o {time} cuidou de todos. Parabéns, {dono}!"],tonho:["{DONO}, MEU QUERIDO! O {TIME} É CAMPEÃO E EU NÃO TENHO MAIS VOZ, MAS TENHO CORAÇÃO!"],furo:["Fontes confirmam: hoje ninguém dorme em {cidade}. Parabéns, {dono}."]}
});
globalThis.SOCIAL.torcida=globalThis.SOCIAL.povo.map(p=>p.n);

// ---------- reforço de frases pros momentos que mais se repetem
(function(){const S=globalThis.SOCIAL,ev=(n,o)=>{for(const k in o)(S.ev[n][k]??=[]).push(...o[k])},jg=(n,o)=>{for(const k in o)S.jog[n][k].push(...o[k])},pv=(v,o)=>{for(const k in o)((S.pv[v]??={})[k]??=[]).push(...o[k])};
ev("vitoria",{torcida:["cheguei rouco, mas cheguei feliz","{jogs} fez a mágica e eu fiz barulho. trabalho em equipe","ganhar do {outro} e dormir: não tem remédio melhor","{surra} de diferença. fui comprar pipoca no terceiro quarto sem culpa","ganhamos por {aperto}. perdi uns {aperto} anos de vida também","{camp}. repete comigo: {camp}","meu chefe torce pro {outro}. amanhã vai ser um dia LINDO"],midia:["{jogs} hoje: {pts} pontos e a sensação de que o {outro} não sabia onde ele estava.","{placar}. O {time} fez o serviço em cima do {outro}.","Três coisas da vitória do {time}: {jogs}, a defesa e a cara do banco do {outro}.","{time} vence e vai a {camp}. Tá na hora de levar a sério?"],analise:["O {time} ganhou nos rebotes e na paciência. {placar}.","O {outro} tentou dobrar em {jogs}, e aí sobrou gente livre. Boa leitura do {time}.","Vitória com assinatura do {tecn}: rotação curta e ninguém fora do lugar.","Por {aperto} pontos dá pra dizer que foi sorte. Mas a última defesa não foi."],narra:["ACABOU! ACABOU! {placar}! {jogs} sai de braço erguido!","O {outro} ainda tá procurando {jogs} na quadra, minha gente! {placar}!","Vitória por {aperto}, no sufoco, no susto, no CORAÇÃO!"]});
ev("derrota",{torcida:["tá. TÁ. amanhã eu volto a acreditar","perder pro {outro} devia dar direito a folga","por {aperto}. POR {aperto}. eu vou morar no travesseiro","{surra} de diferença, eu fui embora no intervalo e não me arrependo","{craque} jogando sozinho contra cinco, de novo","não quero conversar hoje. {placar}.","olhei o placar, olhei pra parede, olhei o placar de novo"],midia:["{placar}. O {outro} mandou no segundo tempo.","{jogs} tentou, com {pts} pontos. O resto do {time} assistiu de um lugar ótimo.","Noite ruim do {time}. O {outro} agradece e segue viagem.","O {time} cai pra {camp}. Preocupa ou é cedo?"],analise:["O {time} chutou mal, mas o problema foi a volta pra defesa.","Banco do {outro} engoliu o do {time}. Ali foi o jogo.","Perder por {aperto} deixa lição: a última posse precisa ter dono.","Por {surra} não tem ajuste tático que explique. Faltou energia."],narra:["Não deu pro {time}. O {outro} leva a melhor, {placar}.","Silêncio no ginásio. {placar}. Vai doer até amanhã de manhã."],resenha:["Se defesa fosse prova, o {time} tinha entregado em branco.","{placar}? Eu cochilei e acordei com o jogo perdido.","Alguém conta pro {time} que pode marcar o outro lado também."]});
ev("show",{torcida:["{pts} pontos e eu gritando com a televisão como se ela escutasse","hoje eu vi {jogs} fazer {pts}. vou contar isso até os 80 anos","{pts}. alguém confere se o {jogs} é de carne e osso","meu filho vai se chamar {jogs}. minha esposa ainda não sabe"],midia:["{pts} pontos, {reb} rebotes, {ast} assistências. {jog} teve uma dessas noites.","A noite foi de {jogs}. Os outros nove estavam lá pra completar a foto."],analise:["O {outro} mudou de marcador quatro vezes. {jogs} fez {pts} do mesmo jeito.","{pts} pontos quase sem drible sobrando. {jogs} está jogando muito fácil."],narra:["{JOGS}! {JOGS}! {JOGS}! {pts} PONTOS, E EU SÓ TENHO UMA GARGANTA!"],resenha:["{pts}? O marcador dele devia pedir música triste."]});
ev("embalo",{torcida:["{n} seguidas e eu já tô insuportável no trabalho","{n}. não olho pra tabela. (olhei. {pos}º)","{n} seguidas, e o pessoal do condomínio já me conhece pelo grito"],midia:["{n} vitórias seguidas. Quem para o {time}?","A última derrota do {time} já parece de outra temporada. São {n} seguidas."],analise:["{n} seguidas não é só tabela fácil. O {time} melhorou nos dois lados da quadra.","Com {n} vitórias seguidas, {tecn} achou a rotação dele."],narra:["{n}! {n} VITÓRIAS SEGUIDAS! Tranca a porta que o {time} tá solto!"],resenha:["{n} seguidas. Parei de fazer piada com o {time}. Volto quando perderem."]});
ev("crise",{torcida:["{n} seguidas. comecei a fazer cerâmica","o cachorro sai da sala quando eu ligo o jogo. ele sabe","{n} derrotas. eu tô bem. (não tô)","já pode falar em ano que vem ou ainda é cedo?"],midia:["{n} derrotas seguidas do {time}. De quem é a conta?","O {time} não vence há {n} jogos, e o próximo não ajuda."],analise:["{n} derrotas depois, o ataque do {time} virou bola parada e reza.","O {time} tá uma posse atrasado em tudo. Foram {n} derrotas assim."],resenha:["{n} seguidas! Até eu já teria ganhado uma por acidente.","O {time} transformou perder em rotina. Tem até horário."]});
jg("vitoria",{direto:["Boa vitória. Tem coisa pra corrigir.","Um de cada vez."],zoeiro:["ganhamos e o {tecn} sorriu. tenho prova","quem falou que eu não defendo? tá, eu falei. mas hoje defendi"],calmo:["Que noite. Obrigado por cada grito.","Orgulho desse time. Até a próxima."],marrento:["O {outro} fala muito. Hoje ficou quieto.","Durmam bem. A gente dorme."]});
jg("derrota",{direto:["Não foi o nosso jogo. Amanhã tem treino."],zoeiro:["se alguém achou meu arremesso, favor devolver"],calmo:["Erramos, aprendemos, voltamos. Tamo junto."],marrento:["Marquem a data da volta contra o {outro}. Eu marquei."]});
jg("show",{direto:["Bola caiu. Time venceu ou não, amanhã treina igual."],zoeiro:["{pts}. e o {craque} ainda disse que eu tava livre demais"],calmo:["{pts} pontos, e o melhor foi ver minha família na primeira fila."],marrento:["{pts}. Dobraram, triplicaram. Tanto faz."]});
S.clube.vitoria.push("{placar}. Durma bem, {cidade}.","Mais uma. {camp}.","{jogs} hoje: {pts} pontos e nenhum pedido de desculpas.");S.clube.derrota.push("{placar}. Cabeça erguida.","Resultado final: {placar}. Próximo capítulo em breve.");S.clube.embalo.push("{n} 🔥","Contagem atualizada: {n}.");
pv("leticia",{vitoria:["O jogo mudou quando {tecn} colocou mais altura em quadra. O {outro} não achou resposta."],derrota:["{jogs} fez {pts}, mas precisou de muita bola pra isso. O {time} tem que ajudar mais."]});
pv("bocao",{vitoria:["{time}, parabéns. Agora ganhem de alguém que eu respeite."],derrota:["Não vou mentir: dormi no terceiro quarto e não perdi nada."]});
pv("tonico",{show:["Vi muita gente grande jogar, e {jogs} com {pts} hoje foi coisa de gente grande."],embalo:["{n} seguidas, minha gente! Quando a bola gira, a vitória vem."],crise:["{n} derrotas... Para tudo, junta a turma e volta pro passe. É o começo de tudo."]});
pv("dalva",{derrota:["Dia ruim todo mundo tem. O que conta é como o {time} entra em quadra no próximo."],crise:["Depois de {n} derrotas, o líder precisa falar menos e jogar mais. {craque}, é a sua hora."]});
pv("marta",{show:["Olhem a mecânica do {jogs}. {pts} pontos saem fácil quando o arremesso é sempre igual."],embalo:["{n} seguidas, e o que eu mais gosto é a confiança pra chutar sem medo."]});
pv("sandro",{crise:["{n} derrotas, e o rebote defensivo é o culpado número um."],show:["Tentaram trocar a marcação, dobrar, fazer zona. {pts} de {jogs}. Sem resposta."]});
pv("nelsinho",{derrota:["O {time} até competiu, mas o {outro} teve mais opção saindo do banco."],crise:["Com {n} derrotas, eu mexeria no quinteto. Nem que seja pra dar um susto."]});
pv("durval",{derrota:["Fim de papo! {placar}! O {time} vai ter que conversar no vestiário."],embalo:["{n} EM SEQUÊNCIA! O {time} não sabe mais o que é perder!"]});
pv("fabio",{derrota:["O {outro} estraga a noite do torcedor do {time}. {placar}."],show:["{pts} PONTOS! Pode levantar e aplaudir {jogs}, ninguém vai te julgar!"]});
pv("celso",{show:["{jogs} em noite de gala! {pts} pontos! Que privilégio narrar isso!"],derrota:["Não foi a noite do {time}. {placar}, e vida que segue."]});
pv("brito",{derrota:["O {time} lutou, mas parou no {outro}. {placar}."],embalo:["{n} vitórias seguidas, e o {time} continua com fome!"]});
pv("telao",{show:["Vou precisar do telão inteiro pra mostrar os {pts} pontos de {jogs}."]});
})();
