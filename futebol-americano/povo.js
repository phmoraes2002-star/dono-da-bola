// Torcedores inventados, comentários, falas próprias de cada voz, jogadores, clube, coletivas e festa.
// Tudo é ficção. Campos entre chaves são preenchidos na hora; se faltar dado, o jogo pula a frase.
Object.assign(globalThis.SOCIAL??={},{
// cjog
cjog:{
 bom:{"direto":["Isso. Próximo.","Trabalho.","É assim que se faz."],"zoeiro":["tá pagando o jantar hoje, irmão 😂","eu dei o passe, só pra constar","apaga que os caras vão pedir aumento"],"calmo":["Orgulho desse grupo.","Mérito de todo mundo aqui.","Tamo junto, família."],"marrento":["Avisamos.","E ainda nem ligamos o motor.","Podem ir se acostumando."]},
 ruim:{"direto":["A gente vai resolver.","Sem desculpa.","Treino amanhã, 8h."],"zoeiro":["hoje até eu me vaiaria kkk","sai do celular e vem dormir, irmão","amanhã eu volto a ser engraçado"],"calmo":["Cabeça erguida. É longo.","Vamos melhorar, obrigado por não largarem.","Um dia de cada vez."],"marrento":["Falem agora. Depois não apaga.","Tô anotando os nomes.","Isso vai virar combustível."]}
},
// replica
replica:{
 bom:["é isso!!","não fala que zica","te vejo no estádio","KKKK melhor comentário","verdade, tenho nem o que dizer","vc falou tudo"],
 ruim:["calma, respira","vc fala isso toda semana","infelizmente concordo","apaga, ainda dá tempo","para de sofrer em público kkk"],
 neutro:["será?","boa pergunta","discordo, mas com carinho","de onde vc tirou isso","tô contigo nessa","fonte?"]
},
// resp
resp:{
 agradece:{"bom":["Vocês não têm ideia do quanto isso empurra a gente. Obrigado.","Li pro elenco no vestiário. Teve aplauso.","Obrigado. E ó, ainda dá pra melhorar."],"ruim":["Tá certo cobrar. Eu também não dormi bem.","Leio tudo. Obrigado por não desistir da gente.","Justo. A gente devia mais hoje."],"neutro":["Valeu por acompanhar de perto.","Obrigado. Seguimos."]},
 banca:{"bom":["Esse grupo merece cada palavra.","Eu vejo o que eles fazem quando a câmera desliga. É por isso."],"ruim":["Eu não troco esse vestiário por nenhum outro.","Quem tá de fora vê o placar. Eu vejo o treino. Confio neles."],"neutro":["Meu time é esse e eu fecho com ele.","Confio em cada um. Pode anotar."]},
 provoca:{"bom":["Aceita que dói menos.","Tem lugar no camarote pra quem duvidou."],"ruim":["Tô printando tudo, tá? Tudo.","Guarda esse post. A gente conversa em janeiro."],"neutro":["Fala mais alto que o estádio tava barulhento.","Bonito o texto. Agora assiste o jogo."]},
 promete:{"bom":["E vai ter mais: esse ano o troféu vem pra cá.","Escutem bem: a gente vai ser campeão."],"ruim":["Podem rir agora. A gente vai ser campeão este ano.","Me cobrem: o título vem."],"neutro":["Vou falar uma vez só: a gente vai ser campeão.","O plano é um só, e é o título."]}
},
// tre
tre:{
 furo:{"neutro":["Anotado, {dono}. Me liga quando quiser falar.","Obrigado pela resposta. Posso citar?"],"provoca":["Só publico o que me contam, {dono}. E me contam muito."],"pista":["Meu telefone tá ligado, {dono}."],"pergunta":["Se eu soubesse, já tinha publicado."],"promete":["Isso vai pra manchete, tudo bem?"]},
 narra:{"neutro":["O HOMEM RESPONDEU! Olha o prestígio!","Dono que lê a gente! Boa, {dono}!"],"promete":["ANOTEM A DATA! {DONO} PROMETEU!"],"provoca":["Ih, rapaz! O dono tá quente hoje!"],"comemora":["É CAMPEÃO, {DONO}! Comemora que hoje pode!"]},
 analise:{"neutro":["Bom ver dono participando da conversa.","Justo, {dono}. Vamos acompanhar."],"provoca":["Tranquilo, {dono}. Se eu errar, eu volto aqui e admito."],"banca":["Se o vestiário sente isso, já é meio caminho."],"desculpa":["Assumir em público não é comum. Respeito."],"pergunta":["Boa pergunta. Eu começaria pela defesa."],"promete":["Coragem não falta. Vamos ver o elenco."]},
 resenha:{"neutro":["O dono me respondeu. Vou pedir ingresso.","Tá, gostei de você. Hoje."],"provoca":["Uh! Ele morde! Gostei!"],"promete":["Salvei. Se não ganhar, passo o ano que vem inteiro falando disso."],"desculpa":["Dono pedindo desculpa? Vou precisar sentar."]},
 midia:{"neutro":["O dono comentou na nossa página, podemos encerrar.","Convite aberto pra uma entrevista, {dono}."],"provoca":["Print feito. É pra pauta."],"promete":["Fixamos esse comentário. Boa sorte pra todos nós."]}
},
// treJog
treJog:{
 agradece:{"direto":["Valeu, chefe."],"zoeiro":["chefe online?? galera, postura"],"calmo":["Obrigado por tudo, de coração."],"marrento":["Tamo junto. Agora me passa mais a bola."]},
 elogio:{"direto":["Valeu. Amanhã tem mais."],"zoeiro":["printado e enviado pro meu agente 😂"],"calmo":["Significa muito, chefe."],"marrento":["Eu sei. Mas é bom ouvir."]},
 banca:{"direto":["É isso. Todo mundo junto."],"zoeiro":["agora tô emocionado, que raiva"],"calmo":["A gente sente esse apoio."],"marrento":["Confiança certa no cara certo."]},
 promete:{"direto":["Então vamos buscar."],"zoeiro":["chefe, avisa ANTES de prometer kkkk"],"calmo":["Vamos trabalhar pra isso."],"marrento":["Fechado. Eu entrego."]},
 neutro:{"direto":["👊"],"zoeiro":["o chefe tá no meu post, ninguém fala besteira"],"calmo":["Abraço, chefe."],"marrento":["Tá vendo? Até o dono vem."]}
},
// cdono
cdono:{
 agradece:["dono que responde é outro nível","elegante. respeito","ele leu!!! ELE LEU","isso é o mínimo, mas a maioria nem o mínimo faz"],
 banca:["os caras devem ter amado isso","fecha com o grupo mesmo","bonito, agora paga o bicho","confio porque ele confia. que perigo"],
 provoca:["KKKKKK o dono é dos nossos","larga o celular, chefe","assessoria dele tá em prantos","nossa, foi pessoal","mandou bem demais"],
 promete:["tirei print","já reservei o dia da carreata","não brinca com meu coração, {dono}","minha terapeuta vai saber disso","se não vier eu volto aqui todo dia"],
 desculpa:["respeito quem assume","tá perdoado. por hoje","palavra bonita, agora quero ver em campo","errar é humano, repetir é diretoria"],
 elogio:["concordo e assino","não acostuma mal o rapaz","merecido demais"],
 comemora:["CAMPEÃOOOOO","ninguém tira isso da gente","{dono} presidente","pode postar todo dia até setembro"],
 pergunta:["ele tá perguntando pra GENTE?","sim. a resposta é sim","chefe, você que manda","traz um pass rusher","eu começaria pelo ingresso mais barato"],
 pista:["FALA LOGO","👀👀👀","não faz isso num dia útil","é troca? é TROCA?"],
 neutro:["boa, {dono}","o dono tá online, gente","curti primeiro e li depois","tamo junto","me segue de volta aí","quando sai a camisa nova?"]
},
// col
col:{
 compra:[{"p":"{dono}, você acabou de comprar o {time}. O que a torcida pode esperar já no primeiro ano?","o":[["Título. Não vim aqui pra participar.",{"t":6,"m":1,"tit":1},"A cidade pirou. E vai cobrar."],["Trabalho e transparência. O resto é consequência.",{"t":2,"c":4},"O elenco gostou do tom."],["Primeiro eu vou ouvir. Quem chega mandando erra.",{"t":1,"c":6,"m":2},"O vestiário respeitou."]]}],
 troca:[{"p":"A chegada de {vem} muda o tamanho do {time}?","o":[["Muda. Agora a conversa é título.",{"t":5,"m":2,"tit":1},"Torcida nas nuvens, cobrança também."],["{vems} soma, mas quem carrega o time é o grupo.",{"m":4,"c":3},"O elenco gostou de ouvir."],["Perguntem pros rivais. Eles que estão preocupados.",{"t":4,"m":-1},"A torcida amou a resposta."]]},{"p":"Doeu mandar {vai} embora?","o":[["Doeu. Ele sempre vai ter casa aqui.",{"t":3,"c":4},"Os jogadores notaram o respeito."],["É negócio. Todo mundo sabe como funciona.",{"t":-2,"c":-5},"Soou frio no vestiário."],["Doeu menos quando eu vi {vems} treinando.",{"t":3,"c":-2},"Rendeu risada. Nem todo mundo no elenco riu."]]}],
 trocaRuim:[{"p":"Tem gente dizendo que o {time} saiu perdendo nessa troca. O que você responde?","o":[["Me cobrem em janeiro, não hoje.",{"t":1,"n":-1},"Ganhou tempo. Pouco."],["Pode ser. Mas eu prefiro errar tentando.",{"t":4,"n":1},"A sinceridade pegou bem."],["Quem fala isso nunca montou um time.",{"t":-4,"m":1},"Virou meme antes de você sair da sala."]]}],
 embalo:[{"p":"São {n} vitórias seguidas. Já dá pra falar em favorito?","o":[["Dá. Eu falo sem medo.",{"t":4,"m":2},"Confiança lá em cima."],["Não ganhamos nada ainda.",{"m":2,"c":3},"Resposta de quem já viu filme parecido."],["Pergunta pro {tecn}, eu só pago a conta.",{"t":3,"m":2},"A sala inteira riu."]]}],
 crise:[{"p":"{n} derrotas seguidas. O {tecn} corre risco?","o":[["Não. Ele tem o meu apoio total.",{"m":5,"c":3,"t":-2},"O vestiário respirou."],["Todo mundo corre risco aqui, inclusive eu.",{"t":3,"m":-4},"A torcida gostou. O elenco, nem tanto."],["A responsabilidade é minha. Eu montei esse elenco.",{"t":3,"c":5,"n":1},"Assumir pegou bem em todo lugar."]]},{"p":"O que você disse pro elenco depois de {n} derrotas seguidas?","o":[["Que eu ainda aposto neles.",{"m":6,"c":4},"Os jogadores souberam da resposta."],["O que eu disse fica no vestiário.",{"c":5},"O elenco agradeceu a discrição."],["Que o próximo a relaxar vai jogar em outro lugar.",{"t":3,"m":-5,"c":-5},"Clima pesado no treino de hoje."]]}],
 playoffs:[{"p":"Playoffs. Qual é a meta mínima do {time}?","o":[["O título. Menos que isso é fracasso.",{"t":5,"m":1,"tit":1},"Manchete garantida."],["Um jogo de cada vez.",{"m":2,"c":2},"Resposta clássica, elenco tranquilo."],["Fazer a cidade ter orgulho. Isso a gente já garantiu.",{"t":4,"m":2},"Bonito. A torcida compartilhou."]]}],
 foraPO:[{"p":"O {time} ficou fora dos playoffs. De quem é a culpa?","o":[["Minha.",{"t":4,"c":5,"n":2},"Uma palavra só. Funcionou."],["O elenco sabe que devia mais.",{"t":1,"m":-5,"c":-6},"O vestiário não gostou de ser exposto."],["Lesões e azar. Ano que vem é outro.",{"t":-3},"Pouca gente comprou a desculpa."]]}]
},
// festaJog
festaJog:{
 direto:["Conseguimos. Obrigado por ter confiado, chefe.","Valeu cada treino. Quero outro."],
 zoeiro:["CHEFE CADÊ VOCÊ, o {mvp} tá nadando de champanhe!!","posso faltar no treino amanhã? e no resto da vida?"],
 calmo:["Você cumpriu o que falou pra gente no primeiro dia. Nunca vou esquecer.","Olhei pra arquibancada no final e chorei. Obrigado por isso, {dono}."],
 marrento:["Eu falei que ia ser campeão. Você também. Só nós dois sabíamos.","Agora pode falar meu nome com o peito cheio."]
},
// povo
povo:[
 {"n":"Dudu do Tailgate","u":"dudu.tailgate","b":"Chego 5 horas antes. O jogo é detalhe.","a":{"p":3,"h":"curto","c":0,"o":"barba"},"f":{"bom":["a costela ficou pronta e o time ganhou. obrigado, Deus","abracei um cara fantasiado de lobo. não sei quem é","TÔ SEM VOZ E É SEGUNDA-FEIRA"],"ruim":["a costela ficou boa pelo menos","silêncio no estacionamento inteiro","trouxe 12 kg de carne pra ver isso"],"neutro":["quem leva o carvão domingo?","só acredito vendo do estacionamento","e o preço do estacionamento, vai mudar?"]}},
 {"n":"Carol da Red Zone","u":"carolredzone","b":"Sete telas ligadas ao mesmo tempo.","a":{"p":1,"h":"longo","c":2,"o":""},"f":{"bom":["parei as outras seis telas pra ver isso","agora sim um ataque que sabe o que faz","mandei no grupo do fantasy só pra provocar"],"ruim":["chegar na linha de 5 e chutar field goal devia ser crime","três e fora. três e fora. TRÊS E FORA","mudei pro jogo do lado, desculpa"],"neutro":["e o uso dele na red zone, alguém tem?","isso muda meu fantasy? pergunta séria","tá, mas quem recebe o passe?"]}},
 {"n":"Tio da Trincheira","u":"tiodatrincheira","b":"Jogo se ganha na linha. O resto é enfeite.","a":{"p":1,"h":"careca","c":4,"o":"bigode"},"f":{"bom":["OLHA ESSA LINHA. OLHA ESSA LINHA, MEU DEUS","Correram pelo meio e ninguém segurou. Chorei","Isso merece uma picanha pros cinco da frente"],"ruim":["Sem linha não tem quarterback que dê jeito","Todo mundo quer recebedor. Ninguém quer guard","No meu tempo se jogava com o braço quebrado"],"neutro":["E guard, contrataram? Não? Então nem me chama","Falta gente pesada. Sempre falta gente pesada","Vou dormir. Me acordem no Draft"]}},
 {"n":"Bia EPA","u":"biaepa","b":"Planilha > achismo.","a":{"p":2,"h":"coque","c":1,"o":"oculos"},"f":{"bom":["O EPA por jogada já avisava faz três semanas","Foram pra quarta descida e o modelo aplaudiu","Amostra pequena, mas que amostra linda"],"ruim":["Punt na linha de 40 do adversário. Eu tenho os dados e tenho raiva","Regressão à média chegou. Sentou no sofá, inclusive","Fiz o gráfico. Não vou postar porque é triste"],"neutro":["Preciso de umas 200 jogadas pra opinar","O contrato faz mais sentido do que parece. Fiz a conta","Defina 'bom'"]}},
 {"n":"Juca Secador","u":"jucasecador","b":"Torço contra. Principalmente contra você.","a":{"p":4,"h":"dread","c":0,"o":""},"so":1,"f":{"bom":["parabéns pelo título de setembro kkkk","tá bom, essa foi boa. não acostuma","quero ver em janeiro"],"ruim":["KKKKKKKK obrigado por isso","salvei pra usar de papel de parede","continua assim, tá perfeito"],"neutro":["não perguntei","meu time faria melhor","torcedor do {time} já tá planejando a carreata né kk"]}},
 {"n":"Pri do Flag","u":"pridoflag","b":"Mãe do Theo (9, quarterback do flag) e da Lua (6, blitz).","a":{"p":2,"h":"cacheado","c":1,"o":""},"so":1,"f":{"bom":["O Theo dormiu de capacete. De capacete!","A Lua derrubou o irmão comemorando. Falta pessoal, 15 jardas","Chorei. Era só a semana 6, mas chorei"],"ruim":["Tive que explicar pro Theo o que é um punt. Ele não aceitou","A Lua desligou a TV sozinha. Seis anos"],"neutro":["O Theo quer saber se ele dá autógrafo","A Lua disse que ele tem cara de legal. Pra mim basta"]}},
 {"n":"Léo Hail Mary","u":"leohailmary","b":"Paciência zero, bola longa sempre.","a":{"p":3,"h":"topete","c":0,"o":""},"f":{"bom":["AGORA. ALL IN. TROCA TODAS AS ESCOLHAS","ok próximo passo: Grande Jogo. bora","por que não fizeram isso ANTES???"],"ruim":["troca todo mundo. TODO MUNDO","já deu 5 minutos e ninguém foi demitido?","joga pra cima e reza, pior não fica"],"neutro":["e aí???","resume pra mim em 3 palavras","tá, mas quando estreia"]}},
 {"n":"Marcão Corneta","u":"marcaocorneta","b":"Corneteiro profissional, federado.","a":{"p":1,"h":"curto","c":3,"o":"barba"},"f":{"bom":["Não vou elogiar. Mas também não vou reclamar. É o meu máximo","Tá. Foi bom. Tirem print","Continuo achando que dava pra cobrir o spread"],"ruim":["Quem chama essas jogadas? É sorteio?","Minha corneta tá até quente","O coordenador defensivo tava olhando pro lanche?"],"neutro":["Já vi esse filme. O final é ruim","Vou guardar minha opinião pra quando der errado"]}},
 {"n":"Nanda Vamo Time","u":"nandavamo","b":"Otimista por esporte.","a":{"p":1,"h":"franja","c":5,"o":""},"f":{"bom":["TÔ TREMENDO, LIGUEI PRA MINHA MÃE","gente eu AMO esse time com todos os defeitos","tatuo ou não tatuo? já marquei"],"ruim":["tá tudo bem!! todo time bom perde!! (tô chorando)","é processo gente. É PROCESSO","respira. toma água. acredita"],"neutro":["já gostei","sinto coisas boas vindo aí","pode dar muito certo e eu escolho acreditar"]}},
 {"n":"Vini do Meme","u":"vinidomeme","b":"faço meme, não faço questão","a":{"p":4,"h":"afro","c":0,"o":""},"f":{"bom":["o adversário: 🧍","vou fazer um edit disso com funk em 4 minutos","cinema absoluto","aura +10000"],"ruim":["aura -5000","o ataque entrou em modo avião","essa secundária é código aberto","tá carregando ainda gente, calma... 3%"],"neutro":["lore interessante","personagem novo desbloqueado","fonte: vozes da minha cabeça"]}},
 {"n":"Seu Osvaldo","u":"osvaldo.1953","b":"73 anos. Vi muita coisa nesta vida. Meu neto que instalou isto.","a":{"p":2,"h":"lateral","c":4,"o":"oculos"},"so":1,"f":{"bom":["Bonito. Me lembrou os times de 88. Abraços, Osvaldo.","Minha senhora perguntou por que eu gritava. Expliquei a regra. Ela entendeu mais que o juiz.","Muito bem jogado. Boa noite a todos."],"ruim":["No meu tempo se tacklava com os dois braços. Boa noite.","Desliguei no terceiro quarto e fui regar as plantas.","Já vi times piores. Poucos. Osvaldo."],"neutro":["Como faço para aumentar a letra deste aplicativo?","Não conheço este rapaz, mas desejo sorte. Osvaldo."]}},
 {"n":"Rafa Pick Six","u":"rafapicksix","b":"Defesa ganha campeonato.","a":{"p":4,"h":"trancas","c":0,"o":"faixa"},"f":{"bom":["OLHA ESSA COBERTURA. ISSO É ARTE","ninguém vai falar da pressão com quatro homens? então falo eu","ganhamos na defesa, podem anotar"],"ruim":["tacklar é opcional agora?","deram dez jardas de colchão. DEZ","o safety foi ver o filme do Pelé"],"neutro":["mas ele marca? só quero saber isso","joga na slot também? então pode vir"]}},
 {"n":"Tati Mock","u":"tatimock","b":"Já fiz 41 mock drafts este ano.","a":{"p":3,"h":"rabo","c":1,"o":"oculos"},"f":{"bom":["eu tinha ele no meu top 20 e me chamaram de louca","guardem esse dia, vai envelhecer bem","quem viu o jogo do sábado já sabia"],"ruim":["e o novato lá no banco, vendo tudo","a gente precisa falar das escolhas de terceira rodada. urgente","trocaram o futuro por um lanche"],"neutro":["e as escolhas, ainda são nossas?","assisti 11 jogos dele. pergunta o que quiser","o teto é alto, o chão me preocupa"]}},
 {"n":"Beto Palpite","u":"betopalpite","b":"Palpites errados desde 1998.","a":{"p":2,"h":"ondulado","c":2,"o":"bigode"},"f":{"bom":["Eu ia cravar isso mas fiquei com vergonha","Meu palpite era derrota por 30. Sigo invicto em errar"],"ruim":["Culpa minha, eu disse que ia ganhar","Apostei um jantar nesse jogo. Vou cozinhar pra 6"],"neutro":["Vai ser um sucesso. Ou seja, corram","Meu palpite: sim"]}}
],
// cev
cev:{
 trocaBoa:["{vems} por {vais}?? o {outro} tava com pressa de ir pra casa?","{vems} com {craque}... me segura","tô procurando a pegadinha e não acho","aeroporto que horas? vou receber o {vems}"],
 trocaMeio:["{vais} merecia uma despedida melhor","minha camisa do {vais} virou pijama","o {outro} também tá comemorando, isso me preocupa"],
 trocaRuim:["{vais} por ISSO?","alguém tira o celular da mão do {dono}","o torcedor do {outro} tá rindo de um jeito que me ofende","comprei a camisa do {vais} SEMANA PASSADA"],
 assina:["{jogs} é bom, só não pode machucar","{jogs} e {craque} juntos eu quero ver","US$ {sal} mi? com esse teto? tá, eu aceito","bem-vindo, {jogs}. aqui a gente cobra, mas abraça"],
 renova:["{jogs} FICA. pode dormir, cidade","nunca duvidei (duvidei todo dia)","paga o que ele quiser. ah, já pagou"],
 vitoria:["{linha} do {jogs}. e tem gente que não vota nele","{placar} e eu envelheci três anos","ganhar do {outro} tem outro gosto","ganhou por {aperto}, meu coração não é brinquedo","{surra} de diferença, chamem o conselho tutelar","{craque} é diferente, gente"],
 derrota:["{placar} pro {outro}. pro {outro}!","perder por {aperto} dói mais que perder de 30","{surra} de diferença. eu desliguei antes, me perdoem","o {tecn} guardou os tempos pra quê, pra levar pra casa?","saudade do {ex}, só isso"],
 show:["{linha}!!! VOCÊS VIRAM ISSO","quem marcou o {jogs} vai precisar de férias","{jogs} hoje não pediu licença","{linha} e a cara de quem foi comprar pão"],
 embalo:["{n} seguidas e eu usando a mesma meia. não vou lavar","{camp}. eu fico lendo isso em voz alta","tô com medo de falar e zicar","{n} vitórias, ninguém mexe em NADA"],
 crise:["{n} seguidas. eu contei. infelizmente eu contei","o {tecn} dorme como?","{craque} não merece isso","eu só quero ganhar UMA pra lembrar como é"],
 lesao:["{n} semanas sem o {jogs}... quem entra no lugar?","força {jogs} 🙏","cuida dele direito, não apressa"],
 promessa:["promessa é dívida, {dono}","o {jogs} tá certo de cobrar"],
 clima:["se o {jogs} quer ir, deixa ir com dignidade","resolvam isso em casa, não aqui"],
 rumor:["traz o {jogs} pra cá, {dono}!","{jogs}? pelo preço certo eu quero","o {ta} vai pedir duas primeiras","imagina o {jogs} com o {craque}"],
 trocaLiga:["o {ta} se mexeu e a gente?","{as} no {ta} ficou perigoso, hein"],
 assinaLiga:["a gente tentou o {jogs}, né? NÉ?","perdemos o {jogs} pro {ta}. tudo bem. tudo ótimo. tudo bem"],
 playoffs:["já comprei o calmante","janeiro é outro esporte","{craque} em modo playoff eu pago pra ver"],
 foraPO:["pelo menos sobra domingo pra família","ano que vem. repito isso desde criança"],
 campeaoMeu:["ESPEREI A VIDA TODA POR ISSO","meu pai não viu esse. esse é por ele","{craque}, me adota","EU TÔ NO CHÃO DA COZINHA","{titulos} com o {dono}. pode construir a estátua"],
 campeao:["parabéns ao {ta}, mas com raiva","ano que vem é a gente"],
 loteria:["o {jogs} no {ta} vai ser covardia","troca pela primeira, {dono}! TROCA"],
 projecao:["{jogs} é diferente, já falei aqui","o {ta} perdendo de propósito e nem disfarça"],
 draftMeu:["já amo o {jogs}","quem é {jogs}? brincadeira. mas quem é?","deem tempo pro menino"],
 tecnico:["quanto tempo dura esse?","gostei do {jogs}, tem cara de bravo"],
 compra:["só não aumenta o ingresso","promete pouco e entrega muito, chefe"],
 venda:["e a gente fica com quem agora?","obrigado pelo que foi bom, {dono}"],
 mvp:["merecido, sem discussão","roubaram o {craque}"],
 aposta:["dinheiro é dinheiro, mas dói"],
 donoTorcida:["TÔ INDO","ele chamou, eu vou"],
 donoElogio:["o {jogs} merece mesmo"],
 donoAlfineta:["isso aqui vai voltar pra gente, tô sentindo","cadê o social media do {ta}?"],
 donoPista:["FALA LOGO","se for o que eu tô pensando eu desmaio"],
 coletiva:["respondeu bem, vai","enrolou bonito","gostei da sinceridade","fala menos e contrata mais"]
},
// cmid
cmid:{
 bigorna:{"bom":["ISSO! É ASSIM! Alguém me segura que eu vou tirar a camisa!","Olhem o left guard nesse lance. OLHEM."],"ruim":["Eu amo linha ofensiva. Hoje eu não quero falar dela.","Dói ver. Dói no joelho, inclusive."],"neutro":["Vou perguntar pro meu irmão o que ele acha e depois ignorar."]},
 chutao:{"bom":["BUM! Que coisa linda! Que esporte!","Eu tô de casaco e arrepiado."],"ruim":["Ih, rapaz. Isso foi feio. Feio, feio.","E o punter? Foi bem. Só ele."],"neutro":["Isso vai render três horas de programa amanhã."]},
 anselmo:{"bom":["Volta o vídeo: a chamada foi perfeita pra marcação que o adversário mostrou."],"ruim":["Faltou ajuste no intervalo. Ficou escancarado."],"neutro":["Vou esperar o vídeo de cima pra opinar."]},
 nadia:{"bom":["Os números já gostavam disso. Agora os olhos também."],"ruim":["Tentei defender com dados. Os dados pediram pra sair."],"neutro":["Existe um gráfico pra isso, e eu vou fazer."]},
 jarda1:{"bom":["Isso rende episódio duplo."],"ruim":["Tema do próximo episódio: 'por quê?'"],"neutro":["Guardamos pra pauta de terça."]}
},
// pv
pv:{
 teodoro:{vitoria:["Que ABSURDO, {jogs}! {linha}! E o {time} vence: {placar}!","Que jogo! Que fim de jogo! {time} por {aperto}!"],
  derrota:["O {outro} fecha a conta, {placar}, e o torcedor do {time} fica olhando pro nada."],
  show:["Absurdo! ABSURDO! {jogs} com {linha}!"],
  embalo:["{n} seguidas! O {time} esqueceu como é perder!"],
  trocaBoa:["{vem} no {time}! Ajeita a poltrona que essa temporada mudou!"],
  playoffs:["É mata-mata! O {time} tá dentro, e janeiro não perdoa!"],
  campeaoMeu:["O {TIME} É CAMPEÃO DO GRANDE JOGO! {DONO}, PODE CHORAR QUE A TAÇA É SUA!"],
  estreia:["Quinta à noite, luz acesa, a bola tá voando. A liga voltou, minha gente!"]},
 anselmo:{vitoria:["O {time} venceu no pré-snap. {jogs} sabia o que vinha antes da bola sair.","O que decidiu foi a pressão com quatro. Sobrou gente na cobertura."],
  derrota:["O {outro} mostrou uma coisa e fez outra a tarde inteira. O {time} caiu em todas."],
  show:["{linha}, e quase tudo dentro do tempo da jogada. {jogs} não precisou inventar."],
  crise:["{n} derrotas, e o padrão é o mesmo: primeira descida ruim, terceira longa, punt."],
  trocaBoa:["{vems} encaixa como luva no que o {time} já faz. Não precisa mudar nada."],
  trocaRuim:["{vais} fazia o trabalho que não aparece no resumo. O {time} vai sentir em dezembro."],
  embalo:["{n} seguidas. O {tecn} achou a identidade: correr pra abrir o passe."],
  projecao:["{jogs} tem o pacote completo no vídeo. O {ta} não pode errar."]},
 laercio:{vitoria:["Vitória de time maduro. O {time} não se desesperou em nenhum momento."],
  derrota:["Turnover. Pode procurar outra explicação, mas é turnover."],
  playoffs:["Em playoff eu olho três coisas: quarterback, linha e quem protege a bola. O {time} tem duas."],
  trocaMeio:["Entendo os dois lados. O tempo vai dizer se {vems} valia {vais}."]},
 wander:{vitoria:["Olho no segundo escalão do {time}: segurou o jogo quando precisou."],
  derrota:["Faltou perna no último quarto."]},
 bipe:{trocaBoa:["Bomba: {vem} está sendo trocado para o {time}, segundo fontes. {vai} vai para o {outro}."],
  trocaMeio:["Acordo fechado: {vem} no {time}, {vai} no {outro}, segundo fontes."],
  trocaRuim:["O {time} concordou em mandar {vai} ao {outro}. Outros times se surpreenderam com o preço."],
  assina:["{jog} assina com o {time}: {anos} ano(s), US$ {sal} mi em média, segundo o agente."],
  renova:["{jog} e o {time} acertaram a extensão: {anos} ano(s), US$ {sal} mi por ano."],
  lesao:["Os exames de {jog} confirmaram: cerca de {n} semanas fora."],
  campeaoMeu:["O {time} é campeão do Grande Jogo. {dono} levantou o troféu com as duas mãos e não quis soltar."],
  venda:["{dono} fechou a venda do {time} por US$ {sal} bi. Fontes dizem que ele já olha outra franquia."]},
 cochicho:{rumor:["De olho em {jog}: o {ta} passou a retornar ligações."],
  assina:["O {time} fechou com {jog}. A conversa durou menos de um dia."],
  trocaMeio:["Troca: {vem} para o {time}. {vai} faz o caminho inverso."]},
 troco:{assina:["{jogs} a US$ {sal} mi por ano. Com o teto subindo, em duas temporadas vai parecer barato."],
  renova:["Renovar {jogs} agora evita um leilão em março."]},
 bigorna:{vitoria:["Os cinco da frente do {time} hoje! Alguém pague o jantar deles!"],
  derrota:["Já joguei jogos assim. Você toma banho e o cheiro não sai."],
  embalo:["{n} seguidas! Isso é vestiário unido, irmão!"],
  campeaoMeu:["A TRINCHEIRA VENCEU! PARABÉNS, {TIME}!"]},
 chutao:{show:["{jogs}! MEU DEUS DO CÉU! {linha}! COMO QUE MARCA ISSO?"],
  vitoria:["{placar}! O {time} é divertido demais, me processem."],
  crise:["{n} derrotas seguidas. Eu liguei pra lá. Ninguém atende."]},
 frio:{vitoria:["{jogs} tomou boas decisões. É o que separa os bons dos muito bons."],
  derrota:["Detalhe. Sempre é detalhe. Alguém no {time} precisa cobrar isso na segunda."],
  campeaoMeu:["Amanhã já tem gente treinando pra tirar isso de você. Hoje, aproveita, {dono}."]},
 nadia:{vitoria:["O {time} foi agressivo na hora certa, e o jogo recompensou."],
  show:["{linha}. E a taxa de acerto sob pressão foi ainda melhor."]},
 ferraz:{vitoria:["Fim de papo! {time} {placar} {outro}!"],
  show:["{jogs} de novo! {linha}! Que jogador!"]},
 silvano:{vitoria:["É vitória do {time}! {placar}, com {linha} de {jogs}!"],
  derrota:["Não foi o dia do {time}. {placar}."]},
 guto:{vitoria:["Pode soltar o grito, torcedor do {time}! {placar}!"],
  embalo:["{n} em sequência! O {time} tá voando!"]},
 playoffs:{vitoria:["FIM DE JOGO: {time} {placar} {outro}. {jogs}: {linha}."],
  derrota:["FIM DE JOGO: {time} {placar} {outro}."],
  show:["{jog} hoje: {linha}. Onde entra no ranking do ano?"]},
 jarda1:{vitoria:["{time} {placar} {outro}, num jogo que começou como futebol e terminou como terapia."],
  crise:["{n} seguidas. O {time} já não perde jogos, coleciona."],
  foraPO:["A temporada do {time} acabou. Deixa saudade em quem não assistiu."]}
},
// jog
jog:{
 vitoria:{direto:["Vitória. Segunda tem vídeo.","Trabalho feito. Próximo."],
  zoeiro:["ganhamos e o {tecn} sorriu. tenho prova","quem me marcou hoje tá convidado pro churrasco"],
  calmo:["Obrigado, {cidade}. Vocês fizeram barulho na hora certa.","Grande vitória do grupo."],
  marrento:["Podia ter sido mais.","Continuem duvidando. Tá funcionando."]},
 show:{direto:["Número é legal. Vitória é melhor."],
  zoeiro:["mãe, tô na TV 🔥","meu fisioterapeuta acabou de me bloquear"],
  calmo:["Noite especial. Obrigado à linha, sempre."],
  marrento:["Perguntem pra quem tentou marcar.","Eu avisei no aquecimento."]},
 embalo:{direto:["{n} seguidas. Não ganhamos nada ainda."],
  zoeiro:["{n} seguidas e ninguém deixa eu trocar de meia"],
  calmo:["Uma semana de cada vez."],
  marrento:["{n}. Quem é o próximo?"]},
 derrota:{direto:["Culpa nossa. A gente corrige."],
  zoeiro:["hoje até a bola me deixou no vácuo"],
  calmo:["Dói. Obrigado a quem ficou até o fim."],
  marrento:["Marquem a data da volta contra o {outro}. Eu marquei."]},
 assina:{direto:["{time}. Vamos trabalhar."],
  zoeiro:["já perguntei onde é o melhor churrasco de {cidade}"],
  calmo:["Novo capítulo. Obrigado, {time}, pela confiança."],
  marrento:["{cidade}, chegou o que faltava."]},
 chegou:{direto:["Cheguei. Cadê o playbook?"],
  zoeiro:["aprendi o nome de 4 companheiros já. faltam 48"],
  calmo:["Obrigado ao {outro} por tudo. {time}, prazer."],
  marrento:["O {outro} vai entender o que fez."]},
 tchau:{direto:["Obrigado, {cidade}. É isso."],
  zoeiro:["me trocaram enquanto eu escolhia o almoço kkk"],
  calmo:["{cidade}, vocês foram casa. Obrigado por tudo."],
  marrento:["Vejo vocês em campo. Do outro lado."]},
 renova:{direto:["Fico. Tem coisa pra ganhar aqui."],
  zoeiro:["vão ter que me aturar mais um pouco 😂🖊️"],
  calmo:["Nunca quis sair. {cidade} é minha casa."],
  marrento:["Pagaram o que vale."]},
 draftMeu:{direto:["Sonho realizado. Agora começa o trabalho."],
  zoeiro:["MÃE EU SOU DO {TIME}"],
  calmo:["Essa é pra todo mundo da minha rua. Obrigado, {time}."],
  marrento:["Teve time que passou a chance. Vou lembrar. Obrigado, {time}."]},
 lesao:{direto:["Vou voltar mais forte."],
  zoeiro:["{n} semanas de sofá. aceito dica de série"],
  calmo:["Faz parte. Obrigado pelas mensagens."],
  marrento:["{n} semanas? Me deem a metade."]},
 playoffs:{direto:["Playoffs. Modo silencioso ligado."],
  zoeiro:["avisei minha família que volto em fevereiro"],
  calmo:["É pra isso que a gente acorda cedo."],
  marrento:["Rezem pra não cruzar com a gente."]},
 campeao:{direto:["Campeões.","Anel. Era só isso que eu queria."],
  zoeiro:["CAMPEÃO DO MUNDOOOO alguém achou meu capacete??","vou dormir abraçado no troféu"],
  calmo:["Obrigado a cada um que esteve aqui quando ninguém acreditava.","Mãe, pai: conseguimos."],
  marrento:["Falaram o ano inteiro. E agora?","Coloquem meu nome no estádio. Pode ser grande."]}
},
// clube
clube:{
 vitoria:["FIM DE JOGO! {placar} 💪","Vitória em {cidade} é assim.","Mais uma. {camp}.","{placar}. Durma bem, {cidade}."],
 derrota:["Fim de jogo. {placar}. Obrigado a quem ficou até o fim.","{placar}. Cabeça erguida."],
 show:["{JOGS}. {linha}. É isso."],
 trocaBoa:["OFICIAL: bem-vindo, {vem}! 🏈"],
 trocaMeio:["OFICIAL: {vem} é {time}. Obrigado por tudo, {vai}."],
 trocaRuim:["OFICIAL: {vem} chega ao {time}. {vai}, obrigado por cada domingo."],
 assina:["Papel assinado, capacete separado. Bem-vindo, {jog}!"],
 renova:["Ele fica. {jog} é nosso. ✍️"],
 draftMeu:["Escolha nº {n}: {jog}. Bem-vindo à família!"],
 embalo:["{n} seguidas. A gente só tá avisando."],
 playoffs:["PLAYOFFS. Vistam a camisa. Todos os dias."],
 campeaoMeu:["CAMPEÕES DO GRANDE JOGO 🏆","{cidade}, o troféu tá indo pra casa."],
 lesao:["Atualização médica: {jog} fica fora por cerca de {n} semanas. Força!"],
 tecnico:["Prancheta nova. Bem-vindo, {jog}."],
 compra:["Novo dono, mesma camisa. Bem-vindo, {dono}."],
 foraPO:["Obrigado por cada domingo. A gente volta melhor."]
},
// dono
dono:{
 torcida:["Terceira descida deles: eu quero esse estádio tremendo!","Domingo eu tô no estacionamento com vocês, não no camarote.","Barulho. É só isso que eu peço. BARULHO."],
 elogio:["Privilégio ver o {jogs} de perto todo dia.","Cheguei cedo no centro de treinamento. O {jogs} já tava lá fazia uma hora.","Se eu pudesse escolher um só pra começar um time do zero? {jogs}. Fácil."],
 alfineta:["Dizem que o {ta} também tem time de futebol americano. Vou conferir.","Mandei um abraço pro {ta}. Eles vão precisar."],
 pista:["Os próximos dias prometem novidades. Fiquem ligados.","Telefone não para. 👀"],
 festa_torcida:["Esse troféu é de vocês. De quem veio na neve, de quem ficou até o fim nas temporadas ruins. {cidade}, NÓS SOMOS CAMPEÕES!"],
 festa_elenco:["Eu só assino os cheques. Quem sangrou foram eles. Obrigado, meus jogadores. Vocês são eternos."],
 festa_mais:["Aproveitem hoje. Porque amanhã a gente começa a buscar o próximo. E ele também vem pra cá!"]
},
// trePv
trePv:{
 bipe:{"pista":["Meu telefone tá com 100% de bateria, {dono}."]},
 bigorna:{"agradece":["Tamo junto, chefe! Aparece no tailgate!"],"provoca":["Uh! Gostei! Mais alto!"]},
 frio:{"promete":["Prometer é fácil. Eu prefiro treinar. Boa sorte."]},
 anselmo:{"provoca":["Tudo bem discordar, {dono}. Te mostro o vídeo."]},
 teodoro:{"agradece":["Eu que agradeço, chefe! Bora que domingo tem mais!"]}
},
// festaPv
festaPv:{
 teodoro:["{DONO}! O {TIME} É CAMPEÃO DO GRANDE JOGO! Coisa mais linda!"],
 laercio:["Parabéns, {dono}. Montar um time campeão com teto salarial é a coisa mais difícil do esporte."],
 anselmo:["Eu revi o jogo inteiro. Vocês mereceram em cada descida. Parabéns, {dono}!"],
 bigorna:["PARADA, CERVEJA, FANTASIA RIDÍCULA! Faz o desfile direito, {dono}!"],
 bipe:["Fontes confirmam: hoje ninguém dorme em {cidade}. Parabéns, {dono}."]
}
});
globalThis.SOCIAL.torcida=globalThis.SOCIAL.povo.map(p=>p.n);
