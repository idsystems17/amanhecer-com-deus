// Cartões "O que esperar deste livro". Aparecem no dia em que o livro começa (campo `comeca` de plano.ts).
// Os nomes dos livros são iguais aos de scripts/gerar-plano.mjs.
// Tom: curto, acolhedor e sem doutrina. Só fatos que católicos e evangélicos aceitam igualmente.

export type Livro = { resumo: string; observar: string[] }

export const LIVROS: Record<string, Livro> = {
  // ───────── Antigo Testamento ─────────
  'Gênesis': {
    resumo:
      'O livro dos começos: a criação, o dilúvio e a história de uma família, a de Abraão, Isaque, Jacó e José. Quase tudo o que vem depois na Bíblia nasce aqui.',
    observar: [
      'As promessas de Deus a Abraão no capítulo 12. A Bíblia inteira volta a elas.',
      'Ninguém é perfeito: as famílias erram, brigam e se reconciliam.',
      'A história de José (capítulos 37 a 50) se lê quase como um romance.',
    ],
  },
  'Êxodo': {
    resumo:
      'O povo de Israel é escravo no Egito, e Deus o liberta pelas mãos de Moisés. Depois vêm a travessia do mar, o deserto e o encontro no monte Sinai.',
    observar: [
      'Os Dez Mandamentos estão no capítulo 20.',
      'Deus se apresenta como quem ouve o clamor do povo (3:7).',
      'Dos capítulos 25 a 40 há muitos detalhes sobre o tabernáculo, a tenda do encontro com Deus. Não precisa decorar as medidas: repare no cuidado com que tudo é feito.',
    ],
  },
  'Levítico': {
    resumo:
      'É aqui que muita gente para de ler. Respire: este livro tem uma razão de ser. O povo acabou de sair de uma longa escravidão e está acampado ao pé do Sinai. Levítico responde a uma pergunta: como viver perto de um Deus santo? As ofertas, as regras de pureza e as festas dão ritmo e sentido à vida do povo. O nome vem da tribo de Levi, de onde saíam os sacerdotes.',
    observar: [
      'A palavra “santo” aparece o tempo todo. Ela é o fio que costura o livro.',
      '“Amarás o teu próximo como a ti mesmo” está aqui, em Levítico 19:18. Jesus cita esse versículo nos evangelhos.',
      'O cuidado com quem não tem nada: deixar parte da colheita para o pobre e o estrangeiro (19:9-10) e tratar o estrangeiro como um da terra (19:34).',
      'O Dia da Expiação (capítulo 16), as festas do ano (capítulo 23) e o ano do jubileu, em que as terras voltavam às famílias e os escravizados eram libertados (capítulo 25).',
      'Você não precisa entender cada detalhe. Nestes dias o plano traz junto um trecho do Novo Testamento e um Salmo ou Provérbio, para a leitura não pesar.',
    ],
  },
  'Números': {
    resumo:
      'Quarenta anos de caminhada no deserto, entre o Sinai e a entrada na terra prometida. O nome vem dos dois recenseamentos do povo.',
    observar: [
      'A bênção “O Senhor te abençoe e te guarde” está em 6:24-26.',
      'O povo reclama muito, e Deus continua cuidando dele.',
      'A curiosa história de Balaão e sua jumenta (capítulos 22 a 24).',
    ],
  },
  'Deuteronômio': {
    resumo:
      'Os últimos discursos de Moisés antes de o povo entrar na terra prometida. Ele relembra o caminho e repete a lei para uma nova geração.',
    observar: [
      '“Ouve, Israel” e o chamado a amar a Deus de todo o coração (6:4-5), a oração mais conhecida do povo judeu.',
      'Jesus responde às tentações no deserto com frases deste livro.',
      'O livro termina com a morte de Moisés (capítulo 34).',
    ],
  },
  'Josué': {
    resumo:
      'Josué, sucessor de Moisés, conduz o povo na entrada em Canaã. É o livro da conquista e da divisão da terra entre as tribos.',
    observar: [
      '“Esforça-te e tem bom ânimo” (1:9), dito a alguém que estava com medo.',
      'A queda das muralhas de Jericó (capítulo 6).',
      'Os capítulos 13 a 21 são listas de fronteiras e cidades. Pode ler com calma, sem se prender aos nomes.',
    ],
  },
  'Juízes': {
    resumo:
      'Depois de Josué, o povo vive um ciclo que se repete: esquece Deus, sofre, clama e é salvo por um líder, chamado juiz. Depois esquece de novo.',
    observar: [
      'Personagens marcantes: Débora (capítulos 4 e 5), Gideão (6 a 8) e Sansão (13 a 16).',
      'A frase que resume o livro: “cada um fazia o que parecia reto aos seus olhos” (21:25).',
      'Há histórias duras, sobretudo no fim. A Bíblia não esconde o lado escuro das pessoas.',
    ],
  },
  'Rute': {
    resumo:
      'Uma história curta e delicada, em quatro capítulos. Rute, uma estrangeira de Moabe, fica ao lado da sogra Noemi quando as duas perdem tudo.',
    observar: [
      'A declaração de lealdade de Rute: “aonde quer que tu fores, irei eu” (1:16).',
      'Boaz e a bondade que vai além da obrigação.',
      'O final surpreende: Rute é bisavó do rei Davi (4:17).',
    ],
  },
  '1 Samuel': {
    resumo:
      'Israel passa dos juízes para os reis. Acompanhamos Samuel, o último juiz, Saul, o primeiro rei, e a subida do jovem Davi.',
    observar: [
      'A oração de Ana, uma mulher que pedia um filho (capítulos 1 e 2).',
      'Davi e Golias (capítulo 17).',
      'A amizade entre Davi e Jônatas, filho de Saul.',
    ],
  },
  '2 Samuel': {
    resumo:
      'O reinado de Davi, com vitórias, erros graves e dores dentro da própria família.',
    observar: [
      'A promessa de Deus a Davi de uma casa para sempre (capítulo 7).',
      'Davi e Bate-Seba, e o profeta Natã que o confronta (capítulos 11 e 12).',
      'A revolta de Absalão, filho de Davi (capítulos 15 a 18).',
    ],
  },
  '1 Reis': {
    resumo:
      'Do rei Salomão e seu templo até a divisão do reino em dois: Israel, ao norte, e Judá, ao sul. Na segunda metade aparece o profeta Elias.',
    observar: [
      'Salomão pede sabedoria em vez de riquezas (capítulo 3).',
      'A dedicação do templo em Jerusalém (capítulo 8).',
      'Elias no monte Carmelo e, depois, Deus falando num murmúrio suave (capítulos 18 e 19).',
    ],
  },
  '2 Reis': {
    resumo:
      'A sequência dos reis de Israel e de Judá, até a queda dos dois reinos: o do norte para a Assíria e o do sul para a Babilônia.',
    observar: [
      'Os milagres do profeta Eliseu, como a cura de Naamã (capítulo 5).',
      'Os poucos reis que buscaram a Deus, como Ezequias e Josias.',
      'A destruição de Jerusalém e o exílio (capítulo 25). Muitos livros proféticos se passam por volta dessa época.',
    ],
  },
  '1 Crônicas': {
    resumo:
      'Crônicas conta de novo a história dos reis, com outro olhar: o foco está no culto, no templo e na esperança do povo. Este primeiro livro é dedicado a Davi.',
    observar: [
      'Os capítulos 1 a 9 são genealogias. Leia por cima: eles mostram que cada família tinha lugar na história.',
      'No meio das listas, a pequena oração de Jabez (4:9-10).',
      'Davi prepara tudo para o templo que seu filho Salomão vai construir.',
    ],
  },
  '2 Crônicas': {
    resumo:
      'De Salomão até o exílio, contando a história do reino de Judá. O livro valoriza os reis que buscaram a Deus e renovaram o culto.',
    observar: [
      '“Se o meu povo, que se chama pelo meu nome, se humilhar e orar…” (7:14).',
      'As reformas de Ezequias e de Josias.',
      'O livro termina com uma porta aberta: o rei persa Ciro autoriza a volta do povo (36:22-23).',
    ],
  },
  'Esdras': {
    resumo:
      'Depois do exílio na Babilônia, um grupo volta a Jerusalém para reconstruir o templo. Mais tarde chega Esdras, um escriba dedicado à lei de Deus.',
    observar: [
      'O capítulo 2 é uma lista das famílias que voltaram. Pode ler rápido.',
      'O choro e a alegria misturados quando a fundação do templo é lançada (3:12-13).',
      'A reconstrução enfrenta oposição e demora, mas acontece.',
    ],
  },
  'Neemias': {
    resumo:
      'Neemias, servidor do rei da Pérsia, fica sabendo que os muros de Jerusalém estão em ruínas e volta para reconstruí-los. É um livro de oração e de ação.',
    observar: [
      'Neemias ora antes de agir, até em orações de uma frase só.',
      'O muro fica pronto em 52 dias (6:15), apesar das ameaças.',
      'A leitura pública da lei, quando o povo chora e é convidado a se alegrar (capítulo 8).',
    ],
  },
  'Ester': {
    resumo:
      'Na corte da Pérsia, uma jovem judia se torna rainha e arrisca a vida para salvar o seu povo de um plano de extermínio.',
    observar: [
      'A frase de Mardoqueu: “quem sabe se para tal tempo como este chegaste a este reino?” (4:14).',
      'No texto hebraico, Deus não é citado pelo nome nenhuma vez. Mesmo assim, a história está cheia de “coincidências”.',
      'O livro explica a origem da festa de Purim, celebrada pelos judeus até hoje.',
    ],
  },
  'Jó': {
    resumo:
      'Um homem justo perde tudo e pergunta por quê. A maior parte do livro é um longo diálogo em poesia entre Jó e seus amigos.',
    observar: [
      'Os amigos dizem frases que parecem certas, mas no fim Deus diz que eles não falaram corretamente (42:7).',
      'Jó é honesto com Deus, até na dor e na reclamação.',
      'Deus responde do meio de um redemoinho (capítulos 38 a 41), não com explicações, mas mostrando a grandeza da criação.',
    ],
  },
  'Salmos': {
    resumo:
      '150 poemas e orações. Há salmos de louvor, de gratidão, de saudade, de medo e até de raiva. É o livro de orações da Bíblia, e você vai lê-lo aos pouquinhos ao longo do ano.',
    observar: [
      'Os salmistas falam com Deus com toda a sinceridade. Você também pode.',
      'Muitos começam em lamento e terminam em confiança.',
      'Alguns favoritos para guardar: o 23, o 91, o 139. O 119 é o capítulo mais longo da Bíblia.',
    ],
  },
  'Provérbios': {
    resumo:
      'Sabedoria para a vida prática: palavras, trabalho, dinheiro, amizades, família. Boa parte é atribuída ao rei Salomão.',
    observar: [
      'O lema do livro: “o temor do Senhor é o princípio do conhecimento” (1:7).',
      'Os provérbios são frases curtas para pensar devagar, não promessas automáticas.',
      'O último capítulo descreve a “mulher virtuosa” (31:10-31).',
    ],
  },
  'Eclesiastes': {
    resumo:
      'Um sábio procura sentido em tudo: trabalho, prazer, riqueza, conhecimento. E repete: “vaidade de vaidades”, ou seja, tudo passa como um sopro.',
    observar: [
      '“Tudo tem o seu tempo determinado” (capítulo 3).',
      'É um livro honesto sobre as perguntas que todo mundo faz em algum momento.',
      'A conclusão do autor está no final (12:13).',
    ],
  },
  'Cantares': {
    resumo:
      'Também chamado Cântico dos Cânticos: um poema de amor entre a amada e o amado, cheio de imagens da natureza.',
    observar: [
      'O livro celebra o amor e o desejo entre os dois com delicadeza.',
      'Ao longo dos séculos, judeus e cristãos também o leram como figura do amor de Deus pelo seu povo.',
      '“O amor é forte como a morte” (8:6).',
    ],
  },
  'Isaías': {
    resumo:
      'Um dos grandes profetas, que viveu em Jerusalém uns 700 anos antes de Cristo. O livro alterna avisos duros com algumas das promessas de esperança mais bonitas da Bíblia.',
    observar: [
      'A partir do capítulo 40 o tom muda para consolo: “Consolai, consolai o meu povo”.',
      'O “servo sofredor” do capítulo 53, que o Novo Testamento liga a Jesus.',
      'Isaías é um dos livros mais citados no Novo Testamento.',
    ],
  },
  'Jeremias': {
    resumo:
      'Jeremias avisou o povo por décadas e viu Jerusalém ser destruída pela Babilônia. É chamado de “profeta chorão” por causa de sua dor.',
    observar: [
      'Jeremias se sentia jovem e incapaz quando foi chamado (capítulo 1).',
      'A lição do oleiro e do barro (capítulo 18).',
      'A promessa de uma nova aliança, escrita no coração (31:31-34).',
    ],
  },
  'Lamentações': {
    resumo:
      'Cinco poemas de luto pela destruição de Jerusalém. A tradição atribui o livro a Jeremias.',
    observar: [
      'Os quatro primeiros poemas seguem a ordem do alfabeto hebraico, cada estrofe começando com uma letra.',
      'No meio da tristeza: as misericórdias de Deus se renovam a cada manhã (3:22-23).',
      'É um livro que dá permissão para chorar.',
    ],
  },
  'Ezequiel': {
    resumo:
      'Ezequiel era sacerdote e foi levado para o exílio na Babilônia. Suas mensagens vêm em visões fortes e em gestos simbólicos.',
    observar: [
      'A visão de abertura (capítulo 1) é estranha e grandiosa. Não se assuste: é para ser assim.',
      'A promessa de trocar o coração de pedra por um coração de carne (36:26) e o vale de ossos secos que voltam à vida (capítulo 37).',
      'Os capítulos 40 a 48 trazem as medidas de um templo. Leia com calma: o plano põe leituras leves junto.',
    ],
  },
  'Daniel': {
    resumo:
      'Jovens judeus levados para a Babilônia permanecem fiéis a Deus na corte de reis poderosos. A segunda metade traz visões sobre o futuro.',
    observar: [
      'Os três amigos na fornalha (capítulo 3) e Daniel na cova dos leões (capítulo 6).',
      'A escrita misteriosa na parede durante o banquete (capítulo 5).',
      'As visões dos capítulos 7 a 12 usam muitos símbolos e são lidas de formas diferentes. Vale ler sem pressa de entender tudo.',
    ],
  },
  'Oseias': {
    resumo:
      'Deus pede a Oseias que se case com Gômer, uma mulher que lhe será infiel. O casamento vira uma imagem do povo que abandona Deus e do amor que não desiste.',
    observar: [
      'O amor que vai atrás de quem foi embora (capítulos 2 e 3).',
      '“Misericórdia quero, e não sacrifício” (6:6), frase que Jesus cita nos evangelhos.',
      'A ternura do capítulo 11: Deus ensinando o povo a andar, como um pai.',
    ],
  },
  'Joel': {
    resumo:
      'Uma praga de gafanhotos devasta a terra, e Joel chama o povo a voltar para Deus. Depois da destruição, vem a promessa de restauração.',
    observar: [
      '“Rasgai o vosso coração, e não as vossas vestes” (2:13).',
      'Deus promete restituir os anos que o gafanhoto comeu (2:25).',
      'A promessa do Espírito “sobre toda a carne” (2:28), citada por Pedro no livro de Atos.',
    ],
  },
  'Amós': {
    resumo:
      'Amós era pastor e colhedor de sicômoros, uma espécie de figo. Não era profeta de profissão (7:14). Deus o envia a denunciar a injustiça de um povo rico que esquecia os pobres.',
    observar: [
      'Deus não quer festas religiosas sem justiça (capítulo 5).',
      '“Corra o juízo como as águas, e a justiça como ribeiro impetuoso” (5:24).',
      'O livro termina com uma promessa de reconstrução (capítulo 9).',
    ],
  },
  'Obadias': {
    resumo:
      'O livro mais curto do Antigo Testamento: um só capítulo. É uma mensagem contra Edom, povo vizinho que se alegrou com a desgraça de Jerusalém.',
    observar: [
      'Os edomitas descendiam de Esaú, irmão de Jacó. É uma briga de família antiga.',
      'O orgulho é o problema central (versículo 3).',
      'Não se alegrar com a queda do outro (versículo 12).',
    ],
  },
  'Jonas': {
    resumo:
      'Um profeta foge da missão que Deus lhe deu, vai parar dentro de um grande peixe e, no fim, fica bravo porque Deus perdoou os inimigos.',
    observar: [
      'Repare em quem obedece rápido no livro: os marinheiros, o peixe, a cidade de Nínive. O profeta é o último.',
      'A oração de Jonas no fundo do mar (capítulo 2).',
      'O livro termina com uma pergunta de Deus, sem resposta (4:11). A pergunta fica para quem lê.',
    ],
  },
  'Miqueias': {
    resumo:
      'Miqueias fala contra a injustiça de líderes e poderosos e anuncia esperança para depois do julgamento.',
    observar: [
      'A promessa sobre Belém, pequena entre as cidades (5:2), citada no evangelho de Mateus.',
      'O resumo do que Deus pede: praticar a justiça, amar a misericórdia e andar humildemente com Deus (6:8).',
      'O final sobre um Deus que tem prazer em perdoar (7:18-19).',
    ],
  },
  'Naum': {
    resumo:
      'Três capítulos sobre a queda de Nínive, capital da Assíria, o império que oprimiu muitos povos. É a mesma cidade de Jonas, tempos depois.',
    observar: [
      '“O Senhor é bom, uma fortaleza no dia da angústia” (1:7).',
      'Para os povos oprimidos, a queda do opressor era uma boa notícia (1:15).',
      'Compare com Jonas: a cidade que se arrependeu um dia voltou à violência.',
    ],
  },
  'Habacuque': {
    resumo:
      'Em vez de falar ao povo, o profeta discute com Deus: por que o mal parece vencer? O livro é um diálogo honesto que termina em confiança.',
    observar: [
      'É permitido perguntar a Deus “até quando?” (1:2).',
      '“O justo viverá pela sua fé” (2:4), frase que Paulo cita em Romanos.',
      'O final: “ainda que a figueira não floresça… eu me alegrarei no Senhor” (3:17-18).',
    ],
  },
  'Sofonias': {
    resumo:
      'Sofonias anuncia o “dia do Senhor”, um dia de julgamento. Mas o livro termina com uma das imagens mais carinhosas de Deus em toda a Bíblia.',
    observar: [
      'O tom é duro nos primeiros capítulos.',
      'Deus se alegra com o seu povo e canta por causa dele (3:17).',
      'A promessa de reunir os dispersos e os que mancam (3:19).',
    ],
  },
  'Ageu': {
    resumo:
      'Dois capítulos. O povo voltou do exílio, mas parou a reconstrução do templo para cuidar só das próprias casas. Ageu os anima a recomeçar.',
    observar: [
      '“Considerai os vossos caminhos” (1:5), repetido algumas vezes.',
      'O povo ouve e volta ao trabalho em poucas semanas.',
      '“Esforçai-vos… porque eu sou convosco” (2:4).',
    ],
  },
  'Zacarias': {
    resumo:
      'Zacarias profetizou na mesma época que Ageu, também incentivando a reconstrução. O livro tem visões noturnas cheias de símbolos e promessas para o futuro.',
    observar: [
      '“Não por força nem por violência, mas pelo meu Espírito” (4:6).',
      'O rei humilde montado num jumentinho (9:9), lembrado na entrada de Jesus em Jerusalém.',
      'As visões dos capítulos 1 a 6 são simbólicas. Repare na ideia geral, não em cada detalhe.',
    ],
  },
  'Malaquias': {
    resumo:
      'O último livro do Antigo Testamento. Em forma de diálogo, Deus responde às desculpas de um povo que esfriou na fé.',
    observar: [
      'O padrão do livro: Deus fala, o povo responde “Em que…?”, e Deus explica.',
      'Começa com “Eu vos amei, diz o Senhor” (1:2).',
      'Termina anunciando a vinda de Elias, ponte para o Novo Testamento, que começa cerca de 400 anos depois.',
    ],
  },

  // ───────── Novo Testamento ─────────
  'Mateus': {
    resumo:
      'O primeiro evangelho conta a vida, os ensinos, a morte e a ressurreição de Jesus. Mateus mostra muitas vezes como Jesus cumpre as promessas do Antigo Testamento.',
    observar: [
      'O capítulo 1 começa com uma genealogia. Pode ler por cima: ela liga Jesus a Abraão e a Davi.',
      'O Sermão do Monte (capítulos 5 a 7), com as bem-aventuranças e o Pai Nosso.',
      'A expressão “para que se cumprisse” aparece várias vezes.',
    ],
  },
  'Marcos': {
    resumo:
      'O evangelho mais curto e o mais ágil. Marcos conta menos discursos e mais ação: Jesus está sempre indo de um lugar a outro.',
    observar: [
      'A palavra “logo” aparece o tempo todo e dá pressa à leitura.',
      'Os discípulos muitas vezes não entendem. Que bom: a gente também não entende tudo.',
      'Do capítulo 11 em diante, tudo se passa na última semana de Jesus em Jerusalém.',
    ],
  },
  'Lucas': {
    resumo:
      'Um relato organizado da vida de Jesus, feito a partir de uma pesquisa cuidadosa (1:1-4). A tradição o atribui a Lucas, o médico companheiro de Paulo.',
    observar: [
      'Parábolas que só Lucas conta, como o bom samaritano (capítulo 10) e o filho pródigo (capítulo 15).',
      'A atenção às mulheres, aos pobres, aos doentes e aos de fora.',
      'A história continua no livro de Atos, do mesmo autor.',
    ],
  },
  'João': {
    resumo:
      'Diferente dos outros três evangelhos, João escolhe alguns “sinais” de Jesus e longas conversas, para que o leitor creia (20:31).',
    observar: [
      'As frases “Eu sou”: o pão da vida, a luz do mundo, o bom pastor, o caminho, a verdade e a vida.',
      'Conversas pessoais, como com Nicodemos (capítulo 3) e com a mulher samaritana (capítulo 4).',
      'A ternura dos capítulos 13 a 17, na última noite com os discípulos.',
    ],
  },
  'Atos': {
    resumo:
      'Continuação do evangelho de Lucas: o que aconteceu depois da ressurreição. A mensagem sai de Jerusalém e chega até Roma.',
    observar: [
      'O roteiro do livro está em 1:8: Jerusalém, Judeia, Samaria e os confins da terra.',
      'O Pentecostes (capítulo 2).',
      'A primeira metade acompanha Pedro, e a segunda, Paulo e suas viagens.',
    ],
  },
  'Romanos': {
    resumo:
      'A carta mais longa de Paulo, escrita à igreja de Roma antes de ele visitá-la. É a explicação mais completa que ele deu da sua mensagem.',
    observar: [
      'O capítulo 8 começa com “nenhuma condenação” e termina dizendo que nada pode nos separar do amor de Deus.',
      'Os capítulos 1 a 11 são mais densos. Vá devagar, um pedaço por dia.',
      'A partir do capítulo 12, a carta fica bem prática: como viver em comunidade.',
    ],
  },
  '1 Coríntios': {
    resumo:
      'Paulo escreve a uma igreja cheia de problemas: divisões, brigas na justiça, confusão nos cultos. Ele responde a cada questão.',
    observar: [
      'O capítulo 13, sobre o amor, é um dos textos mais conhecidos da Bíblia.',
      'A igreja como um corpo com muitos membros (capítulo 12).',
      'O capítulo 15, sobre a ressurreição.',
    ],
  },
  '2 Coríntios': {
    resumo:
      'A carta mais pessoal de Paulo. Ele fala das próprias fraquezas, sofrimentos e do carinho pela igreja que o criticava.',
    observar: [
      'O Deus de toda consolação, que nos consola para consolarmos os outros (1:3-4).',
      '“A minha graça te basta” (12:9).',
      'Paulo não esconde as lutas. A fé aqui não é vida sem dificuldade.',
    ],
  },
  'Gálatas': {
    resumo:
      'Uma carta curta e intensa sobre a liberdade em Cristo. Paulo está preocupado com as igrejas da Galácia, e isso aparece no tom.',
    observar: [
      'Paulo começa sem os elogios de costume, indo direto ao problema (1:6).',
      'O fruto do Espírito: amor, alegria, paz, paciência… (5:22-23).',
      '“Levai as cargas uns dos outros” (6:2).',
    ],
  },
  'Efésios': {
    resumo:
      'Paulo escreve da prisão sobre o plano de Deus e a vida em comunidade. A carta vai do grandioso ao dia a dia.',
    observar: [
      'Os capítulos 1 a 3 falam do que Deus fez, e os 4 a 6, de como viver por causa disso.',
      'A oração de Paulo pelos leitores (3:14-21).',
      'A “armadura de Deus” (capítulo 6).',
    ],
  },
  'Filipenses': {
    resumo:
      'A carta da alegria, escrita por Paulo enquanto estava preso. É curta, calorosa e cheia de gratidão a uma igreja querida.',
    observar: [
      'As palavras “alegria” e “alegrar-se” aparecem muitas vezes.',
      'O hino sobre Jesus que se humilhou (2:5-11).',
      '“Não andeis ansiosos de coisa alguma” e “posso todas as coisas naquele que me fortalece” (capítulo 4).',
    ],
  },
  'Colossenses': {
    resumo:
      'Paulo escreve da prisão a uma igreja que ele não fundou, mostrando a grandeza de Cristo acima de tudo.',
    observar: [
      'O hino sobre Cristo em 1:15-20.',
      '“Revesti-vos” de bondade, humildade e paciência (capítulo 3).',
      'Conselhos para a vida em casa e no trabalho.',
    ],
  },
  '1 Tessalonicenses': {
    resumo:
      'Provavelmente uma das primeiras cartas de Paulo. Ele encoraja uma igreja nova que sofria perseguição.',
    observar: [
      'O carinho de Paulo, que se compara a uma mãe e a um pai (capítulo 2).',
      'Consolo para quem perdeu pessoas queridas (4:13-18).',
      '“Orai sem cessar. Em tudo dai graças” (5:17-18).',
    ],
  },
  '2 Tessalonicenses': {
    resumo:
      'Uma carta curta para corrigir confusões sobre a volta de Jesus. Alguns também tinham parado de trabalhar.',
    observar: [
      'Paulo pede calma diante de boatos (2:1-2).',
      '“Se alguém não quer trabalhar, também não coma” (3:10).',
      '“Não vos canseis de fazer o bem” (3:13).',
    ],
  },
  '1 Timóteo': {
    resumo:
      'Paulo escreve a Timóteo, jovem que ele ensinou e que agora lidera a igreja em Éfeso. São conselhos de mentor para discípulo.',
    observar: [
      '“Ninguém despreze a tua mocidade” (4:12).',
      'As qualidades esperadas de quem cuida da igreja (capítulo 3).',
      'O alerta sobre o amor ao dinheiro (6:10).',
    ],
  },
  '2 Timóteo': {
    resumo:
      'Paulo está preso e sente que o fim se aproxima. Esta carta tem tom de despedida e de últimos conselhos a um filho na fé.',
    observar: [
      'A lembrança da fé da avó Loide e da mãe Eunice (1:5).',
      'Toda a Escritura é útil para ensinar e formar (3:16).',
      '“Combati o bom combate, acabei a carreira, guardei a fé” (4:7).',
    ],
  },
  'Tito': {
    resumo:
      'Paulo deixou Tito na ilha de Creta para organizar as igrejas. A carta é curta e prática.',
    observar: [
      'O caráter de quem lidera (capítulo 1).',
      'Conselhos para cada idade, de jovens a idosos (capítulo 2).',
      'A bondade de Deus como motivo para fazer o bem (3:4-8).',
    ],
  },
  'Filemom': {
    resumo:
      'Um único capítulo, um bilhete pessoal. Paulo pede a Filemom que receba de volta Onésimo, um escravo que fugiu e se tornou cristão.',
    observar: [
      'Paulo pede que Onésimo seja recebido “não já como servo, mas como irmão amado” (versículo 16).',
      'A delicadeza de Paulo ao pedir, sem mandar.',
      'Ele se oferece para pagar qualquer dívida de Onésimo (versículos 18-19).',
    ],
  },
  'Hebreus': {
    resumo:
      'O autor não se identifica. A carta mostra Jesus como maior que os anjos, que Moisés e que os sacerdotes, para encorajar quem pensava em desistir.',
    observar: [
      'Aqui Levítico faz sentido: sacerdote, sacrifício, santuário, tudo isso volta.',
      'A galeria dos heróis da fé (capítulo 11).',
      '“Corramos com perseverança”, de olhos em Jesus (12:1-2).',
    ],
  },
  'Tiago': {
    resumo:
      'Uma carta muito prática, que lembra o livro de Provérbios. Tiago quer uma fé que se vê nas atitudes.',
    observar: [
      '“A fé, se não tiver as obras, é morta em si mesma” (2:17).',
      'O poder da língua, pequena e capaz de grandes estragos (capítulo 3).',
      'Ser pronto para ouvir e tardio para falar (1:19).',
    ],
  },
  '1 Pedro': {
    resumo:
      'Pedro escreve a cristãos espalhados e maltratados, que se sentiam estrangeiros no mundo. É uma carta de esperança no meio do sofrimento.',
    observar: [
      'A “viva esperança” logo no começo (1:3).',
      'Pedras vivas formando uma casa (2:4-5).',
      'Entregar a Deus toda a ansiedade, porque ele cuida de nós (5:7).',
    ],
  },
  '2 Pedro': {
    resumo:
      'Uma carta de despedida (1:14). Pedro alerta contra falsos mestres e lembra que Deus cumpre o que promete.',
    observar: [
      'A lista de virtudes que se somam umas às outras (1:5-7).',
      'Para Deus, um dia é como mil anos (3:8).',
      'A demora de Deus é paciência, não esquecimento (3:9).',
    ],
  },
  '1 João': {
    resumo:
      'Uma carta sobre amor, luz e verdade, escrita com o carinho de quem chama os leitores de “filhinhos”.',
    observar: [
      '“Deus é amor” (4:8).',
      'Quem diz que ama a Deus é chamado a amar também o irmão (4:20).',
      'A carta foi escrita para que os leitores tenham certeza (5:13).',
    ],
  },
  '2 João': {
    resumo:
      'Um bilhete de um só capítulo, endereçado à “senhora eleita e a seus filhos”. Junta duas coisas: andar na verdade e no amor.',
    observar: [
      'O mandamento antigo e sempre novo: amar uns aos outros (versículo 5).',
      'O autor prefere falar pessoalmente a escrever com papel e tinta (versículo 12).',
    ],
  },
  '3 João': {
    resumo:
      'Outro bilhete de um capítulo, escrito ao amigo Gaio. Elogia a hospitalidade dele e critica Diótrefes, que gostava de ser o primeiro.',
    observar: [
      'O desejo de que o amigo tenha saúde e prospere (versículo 2).',
      'Receber bem quem trabalha pelo evangelho.',
    ],
  },
  'Judas': {
    resumo:
      'Uma carta de um capítulo, escrita por Judas, irmão de Tiago (versículo 1). Ele alerta contra quem distorce a fé.',
    observar: [
      'O pedido para batalhar pela fé (versículo 3).',
      'Ter misericórdia de quem duvida (versículo 22).',
      'Uma das despedidas mais bonitas da Bíblia (versículos 24-25).',
    ],
  },
  'Apocalipse': {
    resumo:
      'João, exilado na ilha de Patmos, recebe uma revelação cheia de visões. É o último livro da Bíblia, e você está quase no fim do ano!',
    observar: [
      'A linguagem é simbólica: animais, números, cores. Existem muitas interpretações. Não se preocupe em decifrar tudo.',
      'As cartas às sete igrejas (capítulos 2 e 3) são as partes mais diretas.',
      'O final: Deus enxugará toda lágrima, e tudo será feito novo (capítulos 21 e 22).',
    ],
  },
}
