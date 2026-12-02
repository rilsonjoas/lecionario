/**
 * Páscoa — Ciclo C — conteúdo ancorado no RCL (leituras reais).
 *
 * Mesmo padrão de easter-A.ts. Ver esse arquivo para a explicação
 * completa da estrutura (7 semanas fixas, índice = date.getDay()).
 *
 * Escrito em 2026-08-18.
 */

interface DailyPrayer {
  title: string;
  text: string;
  author?: string;
  source?: string;
}

interface MeditationResource {
  prompt: string;
  questions?: string[];
  duration?: string;
}

export interface DevotionalEntry {
  prayer: DailyPrayer;
  meditation: MeditationResource;
}

export interface DevotionalSlot extends DevotionalEntry {
  occurrences?: Record<number, DevotionalEntry>;
}

function t(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

// Páscoa 1 — Domingo da Ressurreição — Atos 10:34-43 · Salmo 118:1-2, 14-24 · 1 Coríntios 15:19-26 · João 20:1-18
const week1: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Este É o Dia Que o Senhor Fez',
      text: t(`Senhor ressuscitado, hoje celebramos: "este é o dia que
        o Senhor fez; regozijemo-nos, e alegremo-nos nele." Depois de
        toda a jornada quaresmal e da semana mais sombria do
        calendário, chega o dia que reordena o sentido de todos os
        outros dias. Que minha alegria hoje seja concreta e real.
        Aleluia! Amém.`),
    },
    meditation: {
      prompt: t(`O salmo, cantado séculos antes de Cristo, encontra
        cumprimento pleno precisamente hoje — a pedra rejeitada pelos
        edificadores tornou-se pedra angular de tudo.`),
      questions: [
        'Como distinguir, na sua experiência, entre alegria automática (esperada da data) e alegria genuinamente vivida?',
        'Que "pedra rejeitada" na sua vida você já viu Deus transformar em fundamento?',
        'O que significaria viver hoje, concretamente, à luz de "este é o dia que o Senhor fez"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Do Senhor Procedeu Isto, e É Maravilhoso',
          text: t(`Senhor ressuscitado, no Salmo 118, reconhecemos que a
            pedra rejeitada se tornou cabeça de esquina e que "do Senhor
            procedeu isto, e é maravilhoso aos nossos olhos". Desperta
            meu assombro diante da tua graça que vence a morte. Amém.`),
        },
        meditation: {
          prompt: t(`A ressurreição não é obra de engenho humano, mas
            maravilha exclusiva de Deus que transforma rejeição em
            fundamento eterno.`),
          questions: [
            'O que hoje desperta em você admiração genuína diante do agir de Deus?',
            'Onde você precisa parar de tentar explicar tudo e simplesmente se alegrar na graça?',
            'Como celebrar este Domingo de Páscoa com gratidão visível?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deus Não Faz Acepção de Pessoas',
      text: t(`Senhor, Pedro declara diante de Cornélio: "na verdade
        reconheço que Deus não faz acepção de pessoas; mas que lhe é
        aceitável aquele que, em qualquer nação, o teme e pratica o
        que é justo." A ressurreição alcança toda nação, sem
        distinção. Que eu viva essa mesma amplitude hoje. Amém.`),
    },
    meditation: {
      prompt: t(`Este discurso marca a primeira vez que o evangelho é
        anunciado explicitamente a um gentio — um momento decisivo que
        redefiniu as fronteiras da própria igreja primitiva.`),
      questions: [
        'Que fronteira social ou cultural você ainda hesita em cruzar com a boa notícia?',
        'Você trata a ressurreição como reservada a "gente como eu", ou genuinamente universal?',
        'Como a amplitude do anúncio de Pedro desafia limites que você talvez nem perceba que carrega?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mandou-nos Pregar ao Povo e Testificar',
          text: t(`Senhor Jesus, em Atos 10, Pedro lembra que nos
            mandaste pregar e testificar que foste constituído por Deus
            como Juiz e Salvador. Dá-me coragem serena para dar razão da
            minha fé onde eu estiver hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A ressurreição de Cristo não é segredo guardado em
            círculo fechado; ela envia testemunhas a anunciar paz e
            perdão a todos os povos.`),
          questions: [
            'Com quem você pode compartilhar hoje uma palavra simples de esperança em Cristo?',
            'O que costuma travar seu testemunho no dia a dia?',
            'Como unir convicção firme e mansidão ao falar de Jesus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Testemunhas Predeterminadas',
      text: t(`Senhor, Pedro descreve os apóstolos como "testemunhas
        predeterminadas por Deus... que comemos e bebemos juntamente
        com ele depois que ressurgiu." Testemunho coletivo, não
        experiência isolada. Que eu reconheça hoje as testemunhas que
        sustentam minha própria fé. Amém.`),
    },
    meditation: {
      prompt: t(`O testemunho da ressurreição não vem de uma pessoa
        isolada, mas de um grupo que compartilhou refeições concretas
        com o Cristo ressuscitado — evidência coletiva, não visão
        privada.`),
      questions: [
        'Quem são as testemunhas cuja fé sustenta ou confirma a sua?',
        'Você vive sua fé de forma mais isolada ou mais comunitária?',
        'O que significaria buscar mais essa confirmação comunitária esta semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deus o Ressuscitou ao Terceiro Dia e Fez Que Se Manifestasse',
          text: t(`Senhor, em Atos 10, não apenas ressuscitaste Jesus ao
            terceiro dia, mas fizeste com que Ele se manifestasse
            abertamente aos seus. Manifesta tua presença viva na minha
            rotina de hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O Cristo ressurreto não permanece oculto; Ele se
            dá a conhecer em encontros reais que fortalecem os
            discípulos para a missão.`),
          questions: [
            'Em que momento recente você percebeu Jesus se manifestando com clareza no seu caminho?',
            'Como a comunhão com outros cristãos ajuda você a reconhecer Cristo?',
            'Que passo de fé você pode dar hoje apoiado nessa presença?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Cristo as Primícias',
      text: t(`Senhor, Paulo declara: "Cristo foi ressuscitado dentre
        os mortos, sendo ele as primícias dos que dormem." Não evento
        isolado, mas a primeira colheita de uma safra maior que
        também me inclui. Que eu confie hoje que minha própria
        ressurreição segue esse mesmo padrão já inaugurado. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem agrícola das "primícias" conecta a
        ressurreição de Cristo diretamente ao destino futuro de todos
        que pertencem a ele — não exceção única, mas início de um
        padrão que se completará.`),
      questions: [
        'Como a imagem das "primícias" muda sua compreensão da própria esperança de ressurreição?',
        'Você vive mais consciente de fazer parte dessa "colheita" maior, ou isolado dela?',
        'O que significaria hoje descansar nessa certeza — que o que aconteceu com Cristo também acontecerá com você?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Esperamos em Cristo Só Nesta Vida',
          text: t(`Senhor, em 1 Coríntios 15, Paulo lembra que, se nossa
              esperança em Cristo valesse só para esta vida, seríamos os
              mais infelizes de todos os homens. Obrigado porque a
              ressurreição abre um horizonte eterno que dá sentido ao
              presente. Amém.`),
        },
        meditation: {
          prompt: t(`A fé cristã não é apenas terapia para o agora; ela
            se apoia na ressurreição real que vence a morte e garante o
            futuro em Deus.`),
          questions: [
            'Em que momentos você reduz o evangelho apenas a bem-estar imediato?',
            'Como a esperança da eternidade muda sua coragem diante de perdas presentes?',
            'Que decisão de hoje ganha outro peso quando vista à luz da eternidade?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Último Inimigo a Ser Destruído É a Morte',
      text: t(`Senhor, Paulo declara: "o último inimigo a ser
        destruído é a morte." Nomear a morte como inimigo, não como
        parte natural e aceitável da existência, muda como devo
        encará-la. Que eu viva hoje sem fingir paz com o que tu mesmo
        chamas de inimigo. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo se recusa a suavizar ou naturalizar a morte —
        ele a nomeia diretamente como inimigo a ser derrotado, não
        como parte aceitável e neutra do ciclo da vida.`),
      questions: [
        'Você tende a "fazer as pazes" com a morte de forma que talvez minimize a vitória real que Cristo conquistou sobre ela?',
        'Como nomear a morte como "inimigo" — não neutra — muda sua forma de enfrentar luto ou perda?',
        'O que significaria hoje esperar ativamente pela destruição final desse inimigo, não apenas resignar-se a ele?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Em Cristo Todos Serão Vivificados',
          text: t(`Senhor Jesus, em 1 Coríntios 15, assim como em Adão
              todos morrem, em ti todos serão vivificados. Agradeço
              porque o teu reinado avança até colocar todo inimigo
              debaixo dos teus pés. Amém.`),
        },
        meditation: {
          prompt: t(`Pertencer a Cristo significa sair da esfera da
            morte para entrar na esfera da vida que Ele mesmo
            comunica.`),
          questions: [
            'Onde você precisa experimentar hoje a vida de Cristo vencendo o desânimo?',
            'Como o reinado presente de Jesus traz esperança diante das notícias difíceis do mundo?',
            'Quem precisa ouvir de você uma palavra de ânimo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ao Dizer Isso, Voltou-se para Trás',
      text: t(`Senhor Jesus, Maria Madalena não te reconheceu de
        imediato junto ao sepulcro — pensou que fosses o jardineiro.
        Só quando chamaste seu nome, "Maria!", ela se voltou e
        reconheceu. Que eu escute hoje meu próprio nome, chamado por
        ti, em meio à minha própria confusão. Amém.`),
    },
    meditation: {
      prompt: t(`O reconhecimento de Maria não vem de argumento
        teológico, mas do próprio Jesus chamando seu nome — algo
        pessoal e íntimo, em meio à dor real da perda que ela ainda
        sentia.`),
      questions: [
        'Já houve um momento em que você sentiu Deus "chamar seu nome" pessoalmente, em meio à confusão ou luto?',
        'Você tende a reconhecer Deus mais por argumento racional, ou por esse tipo de encontro pessoal e direto?',
        'O que significaria, hoje, parar de procurar respostas genéricas e escutar seu próprio nome sendo chamado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Por Que Choras? A Quem Buscas?',
          text: t(`Senhor Jesus, junto ao túmulo vazio, acolheste as
              lágrimas de Maria com duas perguntas mansas: "por que
              choras? a quem buscas?" Obrigado porque não desprezas o
              meu pranto, mas vens ao encontro da minha busca. Amém.`),
        },
        meditation: {
          prompt: t(`Antes de se revelar pelo nome, Jesus escuta a dor
            de Maria: a ressurreição não ignora o luto humano, mas o
            atravessa com ternura.`),
          questions: [
            'Que dor ou pergunta sincera você traz hoje diante de Jesus?',
            'Como você responde quando Jesus pergunta ao seu coração: "a quem buscas?"',
            'Onde você precisa acolher o choro de alguém sem pressa de dar respostas prontas?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Vi o Senhor!',
      text: t(`Senhor, encerramos esta primeira semana pascal com o
        anúncio direto de Maria Madalena: "Vi o Senhor!" Não uma
        teoria, mas testemunho pessoal. Que meu próprio testemunho
        esta semana carregue essa mesma simplicidade e certeza. Amém.`),
    },
    meditation: {
      prompt: t(`Maria Madalena torna-se a primeira pregadora do
        evangelho da ressurreição com apenas quatro palavras diretas —
        um modelo de testemunho simples que não precisa de elaboração
        teológica complexa para ser eficaz.`),
      questions: [
        'Esta primeira semana pascal — das primícias de Cristo ao chamado pelo nome — o que você mais quer levar adiante?',
        'Como você anunciaria, hoje, com a mesma simplicidade de Maria, o que já experimentou de Deus?',
        'O que significaria entrar na segunda semana da Páscoa carregando esse testemunho direto?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Me Detenhas, Porque Ainda Não Subi',
          text: t(`Senhor Jesus, ao encerrar esta semana, ensinas a
              Maria que a comunhão contigo agora se abre para um novo
              tempo. Entra comigo na segunda semana da Páscoa renovando
              minha fé no Cristo vivo. Amém.`),
        },
        meditation: {
          prompt: t(`O encontro com o Ressuscitado não nos prende ao
            passado, mas nos envia adiante com alegria e esperança.`),
          questions: [
            'O que mais fortaleceu sua fé nesta primeira semana da Páscoa?',
            'Que apego ao passado você precisa soltar para viver o novo de Cristo?',
            'Com que disposição você entra na segunda semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 2 — Atos 5:27-32 · Salmo 118:14-29 · Apocalipse 1:4-8 · João 20:19-31
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Importa Antes Obedecer a Deus que aos Homens',
      text: t(`Senhor, diante do sinédrio, Pedro e os apóstolos
        declararam sem hesitação: "importa antes obedecer a Deus que
        aos homens." Uma prioridade clara mesmo sob ameaça direta. Que
        eu tenha essa mesma clareza quando autoridade humana e
        fidelidade a ti entrarem em conflito. Amém.`),
    },
    meditation: {
      prompt: t(`Esta declaração não nasce de rebeldia genérica contra
        autoridade, mas de uma situação específica onde obedecer aos
        homens exigiria desobedecer diretamente ao chamado
        recebido de Deus.`),
      questions: [
        'Você já enfrentou um conflito real entre obediência a uma autoridade humana e fidelidade a Deus?',
        'Como discernir quando esse conflito é genuíno, e não apenas desculpa para desobediência conveniente?',
        'O que sustentaria você a manter essa prioridade, como os apóstolos mantiveram, sob pressão real?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nós Somos Testemunhas Destas Palavras',
          text: t(`Senhor, diante do conselho, Pedro e os apóstolos
              afirmaram: "nós somos testemunhas destas palavras, e bem
              assim o Espírito Santo, que Deus deu àqueles que lhe
              obedecem." Dá-me a companhia do teu Espírito para sustentar
              minha fidelidade hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O testemunho cristão nunca é solitário: o próprio
            Espírito Santo testifica junto aos que escolhem obedecer a
            Deus.`),
          questions: [
            'Em que momento você sentiu o Espírito Santo dando firmeza à sua consciência?',
            'Como a obediência cotidiana abre espaço para perceber mais a ação do Espírito?',
            'Onde você precisa escolher a fidelidade a Deus hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deus... Elevou-o a Príncipe e Salvador',
      text: t(`Senhor, Pedro proclama: "Deus, com a sua destra, o
        elevou a Príncipe e Salvador, para dar a Israel o
        arrependimento e remissão de pecados." A exaltação de Cristo
        não é fim em si — tem propósito específico: minha remissão.
        Que eu receba hoje esse arrependimento e perdão oferecidos.
        Amém.`),
    },
    meditation: {
      prompt: t(`Pedro liga diretamente a exaltação de Cristo ao
        propósito concreto de oferecer arrependimento e perdão — a
        glorificação não é apenas sobre quem Cristo é, mas sobre o que
        ele oferece a quem o recebe.`),
      questions: [
        'Você recebe a exaltação de Cristo mais como fato distante, ou como oferta concreta de arrependimento e perdão para você?',
        'Que área específica pede hoje esse arrependimento genuíno de sua parte?',
        'O que significaria receber essa remissão não como conceito, mas como realidade vivida agora?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Deus de Nossos Pais Ressuscitou a Jesus',
          text: t(`Senhor, em Atos 5, Pedro conecta a ressurreição de
              Jesus à fidelidade antiga do Deus dos pais: o mesmo Deus
              que prometeu no passado agiu com poder no madeiro e no
              túmulo. Firma minha fé na tua constância. Amém.`),
        },
        meditation: {
          prompt: t(`A história de Deus é contínua: a cruz e a
            ressurreição não rompem com as promessas antigas, mas as
            levam ao cumprimento pleno.`),
          questions: [
            'Como lembrar da fidelidade de Deus em gerações passadas fortalece sua confiança hoje?',
            'Que promessa antiga de Deus sustenta seu coração nesta semana?',
            'De que modo você pode agradecer hoje pela constância do Senhor?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Esta É a Porta do Senhor',
      text: t(`Senhor, o salmista declara: "esta é a porta do Senhor;
        por ela os justos entrarão." A mesma pedra rejeitada que se
        tornou angular agora também se torna porta — caminho de
        entrada, não apenas fundamento. Que eu entre hoje por essa
        porta específica, não por atalhos que só parecem levar ao
        mesmo lugar. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo combina duas imagens arquitetônicas para
        descrever o mesmo Senhor — pedra angular que sustenta, porta
        que permite entrada — sugerindo que a ressurreição não é
        apenas fundamento distante, mas caminho concreto e acessível.`),
      questions: [
        'Você tem buscado "atalhos" espirituais em vez de entrar pela porta específica que Cristo oferece?',
        'O que significa, concretamente, "entrar" por essa porta hoje, não apenas admirá-la de longe?',
        'Como a imagem de uma porta — não apenas de um fundamento — muda sua ideia de acesso à vida ressuscitada?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Louvar-te-ei, Porque Me Ouviste',
          text: t(`Senhor, no Salmo 118, o louvor brota da resposta
              concreta: "louvar-te-ei, porque me ouviste, e te fizeste a
              minha salvação." Que eu não esqueça de voltar para
              agradecer quando respondes às minhas orações. Amém.`),
        },
        meditation: {
          prompt: t(`A gratidão no Salmo 118 é memória viva: quem foi
            socorrido na angústia transforma o livramento em cântico.`),
          questions: [
            'Que oração respondida recentemente merece um agradecimento explícito hoje?',
            'Por que às vezes somos rápidos para pedir e lentos para louvar?',
            'Como cultivar um coração mais agradecido nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Primogênito dos Mortos',
      text: t(`Senhor Jesus, João te descreve como "a fiel
        testemunha, o primogênito dos mortos e o Príncipe dos reis da
        terra." Três títulos que resumem tua obra completa — testemunho
        fiel, vitória sobre a morte, autoridade suprema. Que eu confie
        hoje nos três, não apenas num deles. Amém.`),
    },
    meditation: {
      prompt: t(`Esta saudação inicial do Apocalipse condensa em três
        frases toda a obra de Cristo — fidelidade em vida, vitória
        sobre a morte, autoridade sobre toda a criação — um resumo
        denso para orientar a leitura que segue.`),
      questions: [
        'Desses três títulos — testemunha fiel, primogênito dos mortos, príncipe dos reis — qual você mais precisa lembrar hoje?',
        'Como a combinação dos três, não apenas um isoladamente, muda sua confiança em Cristo?',
        'O que significaria viver hoje sob a autoridade específica descrita nesse título final?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Àquele Que Nos Ama, e em Seu Sangue Nos Lavou',
          text: t(`Senhor Jesus, em Apocalipse 1, a doxologia começa
              com o teu amor presente: "àquele que nos ama" e nos
              libertou dos nossos pecados, fazendo-nos reino e
              sacerdotes para Deus. Que eu viva hoje nessa dignidade
              recebida por graça. Amém.`),
        },
        meditation: {
          prompt: t(`O verbo está no presente ("nos ama"): o amor de
            Cristo não é apenas lembrança da cruz, mas realidade ativa
            que nos constitui povo sacerdotal hoje.`),
          questions: [
            'Como muda seu dia saber que Jesus ama você no tempo presente, exatamente como você está?',
            'O que significa exercer sua vocação de "sacerdote" intercedendo por outros hoje?',
            'Que culpa lavada pelo sangue de Cristo você não precisa mais carregar?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se Eu Não Vir o Sinal dos Cravos',
      text: t(`Senhor, Tomé exigiu: "se eu não vir o sinal dos cravos
        nas mãos... de maneira nenhuma crerei." Não repreendeste essa
        exigência — vieste até ele, oferecendo exatamente o que
        pedira. Que eu traga minhas próprias dúvidas honestas a ti,
        sem medo de julgamento. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus não pune o pedido de Tomé por evidência
        concreta — ele volta especificamente para atendê-lo, mostrando
        que dúvida honesta, trazida abertamente, recebe resposta, não
        rejeição.`),
      questions: [
        'Que dúvida você tem escondido, com medo de que seja "fé insuficiente" para trazer a Deus?',
        'Como a resposta gentil de Jesus a Tomé muda sua disposição de trazer suas próprias exigências?',
        'O que significaria imitar a honestidade de Tomé, em vez de fingir certeza que você não sente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Que Vem com as Nuvens',
          text: t(`Senhor Jesus, em Apocalipse 1, declaras ser o Alfa e
              o Ômega, aquele que é, que era e que há de vir, o
              Todo-Poderoso. Em meio às incertezas do tempo presente,
              ancora minha esperança na tua volta. Amém.`),
        },
        meditation: {
          prompt: t(`O livro do Apocalipse abre com a certeza de que a
            história não está à deriva: Cristo é o princípio e o fim, e
            voltará em glória.`),
          questions: [
            'O que hoje faz você sentir que o mundo está fora de controle?',
            'Como a certeza de que Jesus é o Alfa e o Ômega traz serenidade ao seu coração?',
            'Como viver hoje com os olhos erguidos para a esperança do Reino?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Senhor Meu, e Deus Meu!',
      text: t(`Senhor Jesus, diante da evidência oferecida, Tomé
        respondeu com a confissão mais completa do evangelho: "Senhor
        meu, e Deus meu!" Da dúvida mais profunda à confissão mais
        plena, num só encontro. Que minha própria dúvida, quando
        confrontada com tua presença, chegue à mesma confissão. Amém.`),
    },
    meditation: {
      prompt: t(`A resposta de Tomé é notável por sua completude
        teológica — não apenas reconhecimento de que Jesus estava
        vivo, mas confissão explícita de sua divindade plena, "Deus
        meu".`),
      questions: [
        'Sua própria jornada de dúvida já chegou a algum momento de confissão tão plena quanto a de Tomé?',
        'O que você precisaria "ver" ou experimentar hoje para que sua dúvida se transformasse em confissão semelhante?',
        'Como a confissão de Tomé — vinda justamente do mais cético do grupo — encoraja sua própria caminhada?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Sejas Incrédulo, Mas Crente',
          text: t(`Senhor Jesus, em João 20, estendeste a mão a Tomé
              com paciência e firmeza: "não sejas incrédulo, mas
              crente." Quando a hesitação me paralisa, chama-me com a
              mesma mansidão à confiança viva em ti. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não humilha Tomé pela dúvida; Ele o convida
            a dar o passo seguinte da confiança diante da prova
            amorosa de suas feridas.`),
          questions: [
            'Em que área da sua vida Jesus está convidando você hoje a passar da hesitação para a confiança?',
            'Como você costuma lidar com pessoas que têm dúvidas sinceras sobre a fé?',
            'Que passo de confiança você pode dar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Bem-Aventurados os Que Não Viram e Creram',
      text: t(`Senhor, encerramos esta semana com tua palavra a Tomé:
        "bem-aventurados os que não viram e creram." Essa bênção é
        minha, hoje, tanto quanto foi para os primeiros ouvintes. Que
        eu viva à altura dela, com fé confiante, não cega. Amém.`),
    },
    meditation: {
      prompt: t(`Esta bênção final do evangelho é dirigida diretamente
        a todo leitor futuro que creria sem o privilégio de ter visto
        Jesus fisicamente ressuscitado — incluindo você, hoje.`),
      questions: [
        'Esta semana — da prioridade de obedecer a Deus à confissão plena de Tomé — o que você mais quer levar adiante?',
        'Como essa bênção específica, endereçada a quem "não viu", muda como você vê sua própria fé?',
        'O que significaria entrar na terceira semana da Páscoa vivendo concretamente essa bem-aventurança?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Alegraram-se os Discípulos Vendo o Senhor',
          text: t(`Senhor Jesus, ao fechar esta semana, lembro da
              alegria dos discípulos quando te viram no meio deles.
              Entra comigo na terceira semana da Páscoa renovando a
              alegria da tua presença viva. Amém.`),
        },
        meditation: {
          prompt: t(`A presença do Ressuscitado transforma medo em
            júbilo: é dessa alegria que seguimos para a terceira semana
            da Páscoa.`),
          questions: [
            'O que mais fortaleceu sua fé nesta segunda semana da Páscoa?',
            'Como você pode cultivar a alegria da presença de Cristo na próxima semana?',
            'Com que disposição você entra na terceira semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 3 — Atos 9:1-20 · Salmo 30 · Apocalipse 5:11-14 · João 21:1-19
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Saulo, Saulo, Por Que Me Persegues?',
      text: t(`Senhor, no caminho de Damasco, perguntaste a Saulo:
        "Saulo, Saulo, por que me persegues?" — identificando-te
        pessoalmente com aqueles que ele perseguia. Que eu reconheça
        hoje onde talvez, sem perceber, esteja te perseguindo através
        de outros. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus não pergunta "por que persegues meus
        seguidores", mas "por que me persegues" — identificando-se
        diretamente com a igreja perseguida, uma união que Saulo
        jamais havia considerado.`),
      questions: [
        'Você já feriu, sem perceber, alguém tão próximo de Deus que a ferida alcançou o próprio Deus?',
        'Como essa identificação de Jesus com os perseguidos muda sua forma de tratar quem sofre injustamente?',
        'O que significaria hoje reconhecer e corrigir uma "perseguição" que você talvez nem soubesse que praticava?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quem És, Senhor?',
          text: t(`Senhor Jesus, caído por terra diante da tua luz,
              Saulo fez a pergunta que mudou tudo: "quem és, Senhor?"
              Quando minhas certezas religiosas ruírem, dá-me humildade
              para perguntar quem tu és de verdade e ouvir tua voz.
              Amém.`),
        },
        meditation: {
          prompt: t(`A conversão de Saulo começa quando o zelo cego dá
            lugar à pergunta humilde: reconhecer que podemos estar
            errados abre espaço para encontrar o Cristo vivo.`),
          questions: [
            'Que certeza rígida sua Deus tem desafiado ultimamente?',
            'Como você reage quando a Palavra de Deus confronta seus preconceitos?',
            'O que você deseja conhecer mais profundamente sobre quem Jesus é hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Levanta-te e Entra na Cidade',
      text: t(`Senhor, depois de derrubar Saulo com a luz, tua
        instrução foi simples: "levanta-te e entra na cidade, e lá te
        será dito o que te cumpre fazer." Não revelação completa
        imediata, mas passo seguinte concreto e suficiente. Que eu
        confie hoje nesse mesmo padrão — um passo de cada vez. Amém.`),
    },
    meditation: {
      prompt: t(`Deus não revela a Saulo todo o plano de sua vida
        futura de uma só vez — apenas o próximo passo concreto,
        confiando que mais instrução viria no tempo certo, através de
        outra pessoa.`),
      questions: [
        'Você espera revelação completa antes de agir, ou consegue confiar no próximo passo concreto, como Saulo precisou confiar?',
        'Que "cidade" você precisa entrar hoje, mesmo sem saber ainda o que encontrará lá?',
        'Como essa revelação gradual, passo a passo, desafia sua ansiedade sobre o futuro distante?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tornaste o Meu Pranto em Folguedo',
          text: t(`Senhor, no Salmo 30, o salmista canta: "tornaste o
              meu pranto em folguedo; desataste o meu pano de saco, e me
              cingiste de alegria." O choro pode durar uma noite, mas a
              alegria vem pela manhã. Sustenta minha esperança hoje.
              Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 30 celebra a virada operada por Deus: a
            dor não tem a última palavra porque o Senhor transforma
            luto em louvor.`),
          questions: [
            'De que "noite" de tristeza Deus já trouxe você para uma manhã de alívio?',
            'Onde você precisa esperar hoje pelo amanhecer da graça de Deus?',
            'Como compartilhar essa esperança com alguém que está atravessando um luto?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eis-me Aqui, Senhor',
      text: t(`Senhor, quando chamaste Ananias em visão para ir ao
        encontro de Saulo — o perseguidor que ele temia — Ananias
        respondeu primeiro com obediência: "eis-me aqui, Senhor,"
        antes mesmo de expressar sua hesitação legítima. Que minha
        obediência preceda minhas objeções, como a dele. Amém.`),
    },
    meditation: {
      prompt: t(`Ananias expressa disponibilidade imediata ("eis-me
        aqui") antes de trazer sua preocupação genuína sobre a
        reputação perigosa de Saulo — obediência inicial que não
        elimina a honestidade da hesitação seguinte.`),
      questions: [
        'Você tende a levar suas objeções a Deus antes ou depois de expressar disponibilidade básica de obedecer?',
        'Que "Saulo" — pessoa que te causa medo legítimo — Deus poderia estar te chamando a se aproximar?',
        'Como equilibrar obediência genuína com honestidade sobre o medo real, como Ananias fez?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Saulo, Irmão, o Senhor Jesus Me Enviou',
          text: t(`Senhor, ao entrar na casa de Judas, Ananias chamou
              o antigo perseguidor de "irmão". Que tua graça cure meus
              receios e me dê coragem para estender a mão a quem antes
              eu temia. Amém.`),
        },
        meditation: {
          prompt: t(`A primeira palavra cristã que Saulo ouve de um
            discípulo é "irmão": a reconciliação em Cristo transforma
            inimigos em família.`),
          questions: [
            'Há alguém que você ainda trata com distância ou desconfiança, mas que Deus convida a acolher como irmão?',
            'Como o gesto de Ananias mostra o poder da obediência simples?',
            'Que atitude de acolhida você pode praticar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Um Vaso Escolhido',
      text: t(`Senhor, respondeste à hesitação de Ananias afirmando
        sobre Saulo: "este é para mim um vaso escolhido." O mesmo
        homem que perseguia a igreja seria transformado em seu maior
        missionário. Que eu não desista de ninguém que hoje parece
        adversário demais para ser instrumento teu. Amém.`),
    },
    meditation: {
      prompt: t(`Deus escolhe deliberadamente, como "vaso escolhido",
        exatamente a pessoa que a comunidade cristã tinha mais razão
        para temer e evitar — uma escolha que desafia todo cálculo
        humano razoável.`),
      questions: [
        'Existe alguém que você classificou como "impossível" ou "perigoso demais" para ser transformado por Deus?',
        'Como a escolha de Saulo como "vaso escolhido" desafia seus próprios limites sobre quem Deus pode usar?',
        'O que significaria hoje orar especificamente por essa pessoa que parece adversária demais?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Digno É o Cordeiro Que Foi Morto',
          text: t(`Senhor Jesus, em Apocalipse 5, miríades de anjos e
              toda a criação cantam: "digno é o Cordeiro, que foi morto,
              de receber o poder, e riquezas, e sabedoria, e força, e
              honra, e glória, e ações de graças." Uno meu louvor ao
              cântico do céu hoje. Amém.`),
        },
        meditation: {
          prompt: t(`No centro do trono em Apocalipse 5 está o Cordeiro
            que foi morto: sua dignidade para governar a história vem
            do amor que se entregou por nós.`),
          questions: [
            'O que hoje merece sair do centro da sua atenção para que o Cordeiro ocupe o primeiro lugar?',
            'Como unir sua adoração pessoal ao louvor de toda a igreja no mundo inteiro?',
            'Que motivo de ação de graças você quer oferecer a Cristo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Lançai a Rede à Direita do Barco',
      text: t(`Senhor Jesus, depois de uma noite inteira de pesca sem
        resultado, instruíste os discípulos: "lançai a rede à direita
        do barco, e achareis." Uma instrução simples que mudou tudo.
        Que eu esteja disposto hoje a tentar de novo, do jeito que tu
        indicares, mesmo depois de esforço frustrado. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução de Jesus não é complexa nem
        surpreendente em si — apenas obediência simples a uma direção
        específica, depois de um esforço próprio que já havia
        fracassado repetidamente durante a noite toda.`),
      questions: [
        'Que "noite inteira" de esforço frustrado você já viveu antes de receber uma instrução simples que mudou tudo?',
        'Você está disposto a tentar de novo, de forma diferente, mesmo depois de esforço próprio esgotado?',
        'Como reconhecer a "voz" que oferece essa direção específica, em meio ao cansaço e frustração?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vinde, Jantai',
          text: t(`Senhor Jesus, na praia da Galileia, já tinhas
              preparado brasas, peixe e pão para os discípulos
              cansados, dizendo: "vinde, jantai." Obrigado porque
              cuidas do nosso cansaço físico antes mesmo de nos enviar
              de novo. Amém.`),
        },
        meditation: {
          prompt: t(`Em João 21, o Ressuscitado prepara o café da manhã
            para amigos exaustos: a graça cuida do corpo e da alma com
            hospitalidade simples.`),
          questions: [
            'Em meio ao seu cansaço atual, você tem aceitado o convite de Jesus para descansar e se alimentar nele?',
            'Como você pode oferecer cuidado simples e prático a alguém cansado hoje?',
            'Que refeição ou pausa de hoje pode se tornar momento de gratidão?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Simão, Filho de João, Amas-me Mais do Que Estes?',
      text: t(`Senhor Jesus, perguntaste a Pedro três vezes: "amas-me
        mais do que estes?" — ecoando as três negações que ele
        cometera. Não repreensão adicional, mas restauração
        deliberada. Que eu receba hoje essa mesma restauração para
        qualquer falha que ainda me pesa. Amém.`),
    },
    meditation: {
      prompt: t(`As três perguntas de Jesus correspondem
        deliberadamente às três negações de Pedro — não coincidência,
        mas restauração intencional, desfazendo especificamente o
        dano causado por cada negação anterior.`),
      questions: [
        'Que falha repetida você carrega que ainda precisa dessa restauração deliberada e específica, não apenas perdão genérico?',
        'Como a atenção de Jesus ao detalhe — três perguntas para três negações — muda sua confiança na restauração dele?',
        'O que significaria receber hoje, concretamente, essa mesma restauração ponto a ponto?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Apascenta as Minhas Ovelhas',
          text: t(`Senhor Jesus, a cada resposta de Pedro, confiaste-lhe
              novamente o cuidado do teu rebanho: "apascenta as minhas
              ovelhas." Obrigado porque a tua restauração não apenas
              perdoa o passado, mas devolve propósito e serviço. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não deixa Pedro na arquibancada por causa da
            queda; Ele o restaura pelo amor e o comissiona para cuidar
            dos outros.`),
          questions: [
            'Há alguma falha passada que faz você acreditar que não serve mais para servir a Deus?',
            'Como o perdão de Jesus libera você para cuidar de outras pessoas com mais humildade?',
            'Quem precisa do seu cuidado e paciência hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Segue-me',
      text: t(`Senhor, encerramos esta semana com tua palavra final e
        simples a Pedro: "segue-me." Depois de toda a restauração,
        depois de toda a revelação sobre o futuro, o chamado se resume
        a isso. Que essa seja também minha resposta hoje, simples e
        direta. Amém.`),
    },
    meditation: {
      prompt: t(`Depois de toda a conversa elaborada sobre amor,
        restauração e até profecia sobre a própria morte de Pedro,
        Jesus encerra com o chamado mais simples possível — o mesmo
        que abriu o ministério dele anos antes.`),
      questions: [
        'Esta semana — da conversão de Saulo à restauração de Pedro — o que você mais quer levar adiante?',
        'Depois de tanta reflexão, o que significaria responder hoje com essa mesma simplicidade — apenas "seguir"?',
        'Como você quer entrar na quarta semana da Páscoa, à luz desse chamado direto?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Logo Pregava a Cristo nas Sinagogas',
          text: t(`Senhor Jesus, ao encerrar esta semana, lembro que
              Saulo, restaurado, começou logo a anunciar que tu és o
              Filho de Deus. Entra comigo na quarta semana da Páscoa
              renovando meu testemunho simples de quem tu és. Amém.`),
        },
        meditation: {
          prompt: t(`Tanto Saulo quanto Pedro são transformados pelo
            encontro com o Ressuscitado e seguem adiante anunciando e
            cuidando do rebanho.`),
          questions: [
            'O que mais falou ao seu coração nesta terceira semana da Páscoa?',
            'Qual é o próximo passo simples de seguimento que Jesus pede de você?',
            'Com que disposição você entra na quarta semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 4 — Atos 9:36-43 · Salmo 23 · Apocalipse 7:9-17 · João 10:22-30
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Cheia de Boas Obras e Esmolas',
      text: t(`Senhor, Tabita era descrita como "cheia de boas obras e
        esmolas que fazia." Uma vida marcada por generosidade
        concreta, tão significativa que sua morte deixou uma
        comunidade inteira em luto visível. Que minha própria vida
        seja lembrada por esse tipo de fruto tangível. Amém.`),
    },
    meditation: {
      prompt: t(`A identidade de Tabita não é definida por posição ou
        eloquência, mas pela soma acumulada de gestos concretos de
        cuidado — uma reputação construída ação por ação, não por
        um único feito notável.`),
      questions: [
        'Como você gostaria de ser lembrado — pelas suas palavras, ou pelas "boas obras e esmolas" concretas que deixou?',
        'Que gesto pequeno e concreto de generosidade você poderia praticar hoje, no estilo de Tabita?',
        'Existe alguém que, como as viúvas do relato, poderia testemunhar sobre um cuidado concreto que você já ofereceu?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mostrando as Túnicas e Vestes Que Dorcas Fizera',
          text: t(`Senhor, em Atos 9, as viúvas choravam mostrando as
              túnicas e roupas que Dorcas fizera enquanto estava com
              elas. Ensina-me a servir com as mãos no dia a dia de
              forma que aqueça e proteja quem está perto. Amém.`),
        },
        meditation: {
          prompt: t(`O serviço discreto de Dorcas deixou marcas
            tangíveis na vida dos mais vulneráveis: a fé se tece também
            no cuidado paciente com as necessidades básicas do próximo.`),
          questions: [
            'Que habilidade prática sua pode abençoar alguém nesta semana?',
            'Você valoriza os serviços silenciosos tanto quanto os papéis mais visíveis?',
            'Quem ao seu redor precisa de um gesto prático de cuidado hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tabita, Levanta-te',
      text: t(`Senhor, Pedro orou diante do corpo de Tabita e depois
        ordenou: "Tabita, levanta-te." A vida que parecia
        definitivamente encerrada foi restaurada por uma palavra
        simples, apoiada em oração sincera. Que eu confie hoje que
        nada está definitivamente encerrado para ti. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro não age por impulso ou fórmula mágica — ele
        ora primeiro, deliberadamente, antes de pronunciar a palavra
        de restauração, situando o milagre dentro da dependência
        de Deus, não do próprio poder.`),
      questions: [
        'Que situação na sua vida parece "definitivamente encerrada", como a morte de Tabita parecia?',
        'Como a ordem de oração primeiro, ação depois, no exemplo de Pedro, poderia moldar sua própria resposta a uma situação difícil?',
        'O que significaria confiar hoje que Deus ainda restaura o que parece perdido?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E Muitos Creram no Senhor',
          text: t(`Senhor, quando a notícia da restauração de Tabita
              correu por Jope, muitos creram em ti. Que o teu agir na
              minha vida e na minha comunidade desperte fé genuína em
              quem observa de perto. Amém.`),
        },
        meditation: {
          prompt: t(`A compaixão e o poder de Deus manifestados na
            comunidade tornam-se testemunho vivo que atrai outros para
            Cristo.`),
          questions: [
            'Como sua comunidade pode tornar visível o cuidado de Cristo para o bairro ao redor?',
            'Que resposta de Deus na sua história você pode compartilhar para encorajar alguém?',
            'Onde você precisa orar hoje esperando ver o poder restaurador de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nada Me Faltará',
      text: t(`Senhor, meu pastor, "nada me faltará." Uma declaração
        de suficiência completa, não de escassez controlada. Que eu
        viva hoje confiando nessa provisão plena, em vez de operar a
        partir do medo de escassez. Amém.`),
    },
    meditation: {
      prompt: t(`A declaração inicial do Salmo 23 estabelece o tom
        para tudo o que segue — não escassez gerenciada com esforço,
        mas suficiência genuína garantida pela presença do pastor.`),
      questions: [
        'Você vive mais a partir de mentalidade de escassez, ou da confiança de que "nada faltará" sob o cuidado de Deus?',
        'Que necessidade específica você tem tentado suprir por conta própria, com ansiedade, em vez de confiar nessa provisão?',
        'O que significaria hoje descansar concretamente nessa suficiência prometida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Refrigera a Minha Alma',
          text: t(`Senhor, no Salmo 23, não apenas me conduzes às águas
              tranquilas, mas refrigeras a minha alma cansada. Renova
              hoje minhas forças interiores para que eu caminhe com
              serenidade. Amém.`),
        },
        meditation: {
          prompt: t(`O Bom Pastor conhece o ritmo das ovelhas: Ele
            sabe quando é hora de parar junto às águas tranquilas para
            restaurar o vigor da alma.`),
          questions: [
            'O que tem drenado sua alma ultimamente sem que você perceba?',
            'Como criar hoje um espaço real de descanso na presença de Deus?',
            'Que preocupação você pode soltar agora para receber refrigério?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nunca Mais Terão Fome, Nunca Mais Terão Sede',
      text: t(`Senhor, João descreve a multidão diante do trono:
        "nunca mais terão fome, nunca mais terão sede... e Deus lhes
        enxugará dos olhos toda lágrima." Uma visão de suficiência
        completa e final. Que essa esperança sustente hoje a fome ou
        sede que ainda sinto. Amém.`),
    },
    meditation: {
      prompt: t(`A visão do Apocalipse não promete apenas alívio
        temporário, mas cessação completa e definitiva de toda fome,
        sede e lágrima — uma suficiência que nenhuma provisão
        terrena consegue igualar.`),
      questions: [
        'Que "fome" ou "sede" — literal ou figurada — você carrega hoje que essa visão final poderia colocar em perspectiva?',
        'Como viver hoje já orientado por essa esperança de suficiência completa e final?',
        'O que significaria confiar que suas lágrimas atuais têm um fim garantido, mesmo que ainda não visível?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Cordeiro Que Está no Meio do Trono os Apascentará',
          text: t(`Senhor Jesus, em Apocalipse 7, o Cordeiro que se
              entregou por nós é também o Pastor que nos guia às fontes
              das águas da vida. Conduz-me hoje para perto dessas fontes
              que não secam. Amém.`),
        },
        meditation: {
          prompt: t(`No Apocalipse, o Cordeiro e o Pastor são o mesmo
            Cristo: aquele que deu a vida pelo rebanho é quem o conduz
            à plenitude eterna.`),
          questions: [
            'Como a imagem do Cordeiro-Pastor consola você diante das lutas desta semana?',
            'Onde você tem buscado saciar sua sede fora das fontes de Cristo?',
            'Que esperança eterna você quer guardar no coração hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'As Minhas Ovelhas Ouvem a Minha Voz',
      text: t(`Senhor Jesus, declaraste: "as minhas ovelhas ouvem a
        minha voz, e eu as conheço, e elas me seguem." Um
        reconhecimento mútuo e íntimo, não anônimo. Que eu cultive
        hoje essa familiaridade com tua voz, em meio a tantas outras
        vozes concorrentes. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus descreve uma relação de reconhecimento mútuo e
        pessoal — não apenas obediência a comandos genéricos, mas
        familiaridade construída ao longo do tempo, como entre
        pastor e ovelhas que se conhecem de verdade.`),
      questions: [
        'Você reconheceria facilmente a "voz" de Jesus em meio a tantas outras vozes que competem por sua atenção hoje?',
        'O que ajudaria a cultivar essa familiaridade mais profunda, além de ouvir esporadicamente?',
        'Como distinguir, na prática, a voz do bom pastor de vozes que apenas imitam autoridade?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'As Obras Que Eu Faço em Nome de Meu Pai',
          text: t(`Senhor Jesus, em João 10, diante de quem exigia
              respostas impacientes, apontaste para as tuas obras como
              testemunho fiel de quem és. Que minha fé também se mostre
              em frutos visíveis e coerentes hoje. Amém.`),
        },
        meditation: {
          prompt: t(`As ações de compaixão e verdade de Jesus falam por
            si mesmas: a coerência entre palavra e obra revela a
            presença do Pai.`),
          questions: [
            'Suas atitudes recentes confirmam o que você diz crer sobre Jesus?',
            'Que obra simples de bondade pode falar mais alto do que longos argumentos hoje?',
            'Onde você precisa alinhar melhor sua fala e sua prática?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Jamais Perecerão',
      text: t(`Senhor Jesus, prometeste: "eu lhes dou a vida eterna, e
        jamais perecerão; e ninguém as arrebatará da minha mão." Uma
        segurança que não depende da minha própria força de segurar,
        mas da tua de nunca soltar. Que eu descanse hoje nessa
        garantia. Amém.`),
    },
    meditation: {
      prompt: t(`A segurança prometida por Jesus não está localizada
        na capacidade da ovelha de se segurar firme, mas na mão do
        pastor que não solta — a garantia repousa sobre ele, não
        sobre o esforço próprio.`),
      questions: [
        'Você tende a se preocupar mais com sua própria capacidade de "se segurar", em vez de confiar na mão que já te segura?',
        'Como essa promessa muda sua ansiedade diante de dúvidas sobre a própria fé ou perseverança?',
        'O que significaria descansar hoje concretamente nessa garantia, sem se esforçar para "merecê-la"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Meu Pai, Que Mas Deu, É Maior Do Que Todos',
          text: t(`Senhor Jesus, em João 10, somas a tua mão à mão do
              Pai para guardar os teus: ninguém pode arrebatar o que o
              Pai te confiou. Aquieta meus temores na grandeza desse
              abraço divino. Amém.`),
        },
        meditation: {
          prompt: t(`Estamos guardados duplamente: na mão do Filho e na
            mão do Pai, que é maior do que todas as ameaças.`),
          questions: [
            'Que medo sobre o futuro precisa ser entregue hoje à guarda do Pai e do Filho?',
            'Como essa dupla proteção muda sua coragem para obedecer a Deus?',
            'Que motivo de paz você pode agradecer agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eu e o Pai Somos Um',
      text: t(`Senhor, encerramos esta semana com tua declaração
        direta: "eu e o Pai somos um." A segurança das ovelhas não vem
        de uma promessa isolada, mas da própria unidade entre tu e o
        Pai, garantindo tudo o mais. Que eu confie hoje nessa unidade
        como fundamento de tudo. Amém.`),
    },
    meditation: {
      prompt: t(`Esta declaração final conecta a segurança prometida
        às ovelhas com a própria natureza de Jesus — a garantia não é
        arbitrária, mas fundamentada na unidade essencial entre
        Filho e Pai.`),
      questions: [
        'Esta semana — da restauração de Tabita à segurança inabalável do rebanho — o que você mais quer levar adiante?',
        'Como a unidade entre Pai e Filho, fundamento dessa segurança, muda sua confiança na promessa recebida?',
        'O que significaria entrar na quinta semana da Páscoa descansando nessa unidade divina?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'De Toda Nação, Tribo, Povo e Língua',
          text: t(`Senhor, ao fechar esta semana com Apocalipse 7,
              contemplo a grande multidão que ninguém pode contar,
              reunida diante do Cordeiro. Entra comigo na quinta semana
              da Páscoa alargando meu amor por todo o teu povo. Amém.`),
        },
        meditation: {
          prompt: t(`O rebanho do Bom Pastor reúne gente de todas as
            culturas e línguas, lavada pela graça do Cordeiro.`),
          questions: [
            'O que mais fortaleceu sua confiança nesta quarta semana da Páscoa?',
            'Como você pode acolher melhor quem pensa ou vive diferente na comunidade cristã?',
            'Com que disposição você entra na quinta semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 5 — Atos 11:1-18 · Salmo 148 · Apocalipse 21:1-6 · João 13:31-35
const week5: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Não Chames Tu Comum ao Que Deus Purificou',
      text: t(`Senhor, na visão de Pedro, a voz do céu instruiu: "não
        chames tu comum ao que Deus purificou." Uma correção direta a
        categorias que Pedro havia herdado, mas que já não refletiam
        tua vontade presente. Que eu esteja disposto hoje a
        reexaminar minhas próprias categorias herdadas. Amém.`),
    },
    meditation: {
      prompt: t(`A visão de Pedro desafia diretamente categorias
        religiosas que ele havia mantido a vida toda como sagradas e
        inquestionáveis — a purificação de Deus redefine o que era
        considerado impuro.`),
      questions: [
        'Que categoria — "isso é impróprio para gente como nós" — você talvez precise reexaminar hoje?',
        'Como distinguir entre convicção genuína e preconceito herdado disfarçado de convicção?',
        'O que significaria, concretamente, deixar Deus redefinir uma categoria que você considerava fixa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Espírito Me Disse Que Fosse com Eles',
          text: t(`Senhor, em Atos 11, Pedro obedeceu ao Espírito sem
              hesitar, entrando na casa de gentios antes mesmo de ter
              todas as explicações. Dá-me coragem para seguir a direção
              do teu Espírito além da minha zona de conforto. Amém.`),
        },
        meditation: {
          prompt: t(`A obediência de Pedro ao Espírito abriu as portas
            da igreja para os gentios: muitas vezes entendemos o plano
            de Deus depois de dar o passo, não antes.`),
          questions: [
            'Onde você tem hesitado em agir porque quer garantias completas antes de obedecer?',
            'Que barreira de conforto pessoal precisa ser atravessada hoje?',
            'Como cultivar mais sensibilidade à voz do Espírito?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Quem Era Eu, para Que Pudesse Resistir a Deus?',
      text: t(`Senhor, diante da evidência clara de que tu havias dado
        aos gentios o mesmo dom concedido aos judeus, Pedro
        perguntou: "quem era eu, para que pudesse resistir a Deus?"
        Uma humildade que reconhece limite diante da tua ação clara.
        Ensina-me essa mesma humildade hoje. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro reconhece que sua própria opinião, por mais
        arraigada que fosse, não podia resistir à evidência clara da
        ação de Deus — humildade genuína diante de fatos que
        desafiam convicção pessoal.`),
      questions: [
        'Você já teve que abandonar uma posição firme diante de evidência clara de que Deus estava agindo de forma diferente do esperado?',
        'O que tornaria mais fácil, para você, essa mesma humildade diante de evidência inconveniente?',
        'Como reconhecer, hoje, um limite legítimo à sua própria certeza sobre o que Deus pode ou não fazer?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Apaziguaram-se, e Glorificaram a Deus',
          text: t(`Senhor, quando os irmãos ouviram o relato de Pedro,
              deixaram a crítica de lado e glorificaram a Deus pela
              graça concedida aos gentios. Ensina-me a celebrar a tua
              obra nos outros em vez de resistir a ela. Amém.`),
        },
        meditation: {
          prompt: t(`Em Atos 11, a escuta paciente transforma suspeita
            em doxologia: a comunidade reconhece que Deus também deu
            arrependimento para a vida a outros povos.`),
          questions: [
            'Você costuma ouvir até o fim antes de criticar o que não entende de imediato?',
            'Onde Deus está agindo hoje de um jeito que pede de você gratidão em vez de suspeita?',
            'Como contribuir para a paz e a unidade na sua comunidade?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Louvai-o, Sol e Lua',
      text: t(`Senhor, o salmista convoca toda a criação — "sol e
        lua... estrelas luzentes... monstros marinhos... feras e todo
        o gado" — a louvar-te. Um coro cósmico que ultrapassa a
        capacidade humana de louvor isolado. Que eu me una hoje a essa
        sinfonia maior. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo convoca uma variedade extraordinária de
        elementos da criação ao louvor — não apenas seres humanos, mas
        toda a ordem criada, sugerindo que o louvor genuíno é
        cósmico, não apenas individual.`),
      questions: [
        'Você experimenta o louvor mais como ato individual isolado, ou como participação num coro cósmico maior?',
        'Que elemento da criação ao seu redor hoje poderia te lembrar a participar desse louvor mais amplo?',
        'Como essa visão ampla do louvor muda a forma como você encara um momento comum do seu dia?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Exaltado É Só o Seu Nome',
          text: t(`Senhor, no Salmo 148, reis e povos, jovens e velhos
              são chamados a louvar-te porque só o teu nome é exaltado.
              Liberta meu coração da busca por aplauso humano e firma
              minha alegria em adorar-te. Amém.`),
        },
        meditation: {
          prompt: t(`Quando toda a humanidade e a criação se voltam
            para Deus, as hierarquias de vaidade perdem força e só o
            Senhor permanece no centro.`),
          questions: [
            'Em que situações você tem buscado mais aprovação humana do que a glória de Deus?',
            'Como lembrar que todas as idades e condições têm lugar no louvor a Deus?',
            'Que motivo simples de louvor você pode oferecer hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eis Que Faço Novas Todas as Coisas',
      text: t(`Senhor, aquele assentado no trono declara: "eis que
        faço novas todas as coisas." Não apenas remendo do que já
        existe, mas renovação completa e radical. Que eu confie hoje
        que nada está tão desgastado que esteja além dessa promessa de
        renovação total. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa não é de reparo parcial, mas de renovação
        completa — "todas as coisas" — uma esperança que alcança até
        o que parece mais irremediavelmente desgastado ou perdido.`),
      questions: [
        'Que área da sua vida você já classificou como desgastada demais para ser renovada?',
        'Como a promessa de "fazer novas todas as coisas" — não apenas algumas — muda essa avaliação?',
        'O que significaria hoje esperar ativamente por essa renovação, em vez de se resignar ao desgaste?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Aqui o Tabernáculo de Deus com os Homens',
          text: t(`Senhor, em Apocalipse 21, a grande promessa da nova
              Jerusalém é a tua habitação direta conosco: seremos o teu
              povo e tu mesmo estarás conosco. Aquece meu coração hoje
              com essa promessa de comunhão plena. Amém.`),
        },
        meditation: {
          prompt: t(`O centro do novo céu e da nova terra não é um
            cenário distante, mas Deus habitando pessoalmente com o seu
            povo para sempre.`),
          questions: [
            'Como a promessa da presença plena de Deus ilumina seus momentos de solidão hoje?',
            'O que hoje aproxima você da comunhão com Deus no meio da semana?',
            'Que esperança concreta você pode partilhar com alguém desanimado?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Haverá Mais Morte, Nem Haverá Mais Pranto',
      text: t(`Senhor, a visão final promete: "não haverá mais morte,
        nem haverá mais pranto, nem lamento, nem dor; porque já as
        primeiras coisas são passadas." Uma esperança específica e
        completa, não vaga generalidade sobre "tudo vai ficar bem".
        Que essa esperança sustente minha dor específica hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A visão nomeia especificamente cada forma de
        sofrimento a ser eliminada — morte, pranto, lamento, dor — uma
        promessa detalhada, não uma generalidade vaga sobre bem-estar
        futuro indefinido.`),
      questions: [
        'Qual dessas quatro — morte, pranto, lamento, dor — pesa mais especificamente sobre você hoje?',
        'Como uma promessa específica, nomeando exatamente seu sofrimento, sustenta melhor do que uma generalidade vaga?',
        'O que significaria hoje trazer essa dor específica diante dessa promessa específica?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Quem Tiver Sede, de Graça Lhe Darei',
          text: t(`Senhor, em Apocalipse 21, prometes dar de graça da
              fonte da água da vida a quem tiver sede. Reconheço minha
              sede interior e venho beber de ti sem tentar comprar tua
              graça. Amém.`),
        },
        meditation: {
          prompt: t(`Mesmo na visão da eternidade, a salvação
            permanece pura graça: a água da vida é dada gratuitamente a
            quem reconhece sua sede.`),
          questions: [
            'De que você tem sentido mais sede interior ultimamente?',
            'Você tem tentado saciar essa sede em fontes que não sustentam?',
            'Como receber hoje, com simplicidade, a graça gratuita de Cristo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Um Novo Mandamento Vos Dou',
      text: t(`Senhor Jesus, na véspera da tua morte, instruíste: "um
        novo mandamento vos dou: que vos ameis uns aos outros; assim
        como eu vos amei." Não um mandamento entre muitos, mas o
        resumo e a marca distintiva de quem te segue. Que eu viva hoje
        marcado por esse amor específico. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus apresenta este mandamento no momento mais
        vulnerável e íntimo — a última ceia, véspera da traição e da
        cruz — dando a ele um peso e uma urgência que nenhum outro
        contexto poderia oferecer.`),
      questions: [
        'Você vive de forma que esse amor específico — "assim como eu vos amei" — é reconhecível por quem observa de fora?',
        'Que relação específica hoje pede esse tipo de amor, medido pelo padrão de Jesus, não pelo seu próprio?',
        'Como o momento em que Jesus deu esse mandamento — véspera da cruz — muda o peso que você atribui a ele?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Agora É Glorificado o Filho do Homem',
          text: t(`Senhor Jesus, no cenáculo, disseste que naquela hora
              da entrega o Filho do Homem era glorificado e Deus nele.
              Ensina-me a enxergar tua glória não na ostentação, mas no
              amor que serve até o fim. Amém.`),
        },
        meditation: {
          prompt: t(`Em João 13, a glória de Cristo brilha justamente na
            entrega da cruz: o amor sacrificial redefine o que é
            verdadeira grandeza.`),
          questions: [
            'Onde você ainda mede grandeza por poder ou visibilidade em vez de serviço?',
            'Que gesto humilde de serviço você pode praticar hoje?',
            'Como o exemplo de Jesus transforma sua forma de amar?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nisto Conhecerão Todos que Sois Meus Discípulos',
      text: t(`Senhor, encerramos esta semana com tua palavra final:
        "nisto conhecerão todos que sois meus discípulos, se tiverdes
        amor uns aos outros." O critério de identificação não é
        doutrina correta isolada, mas amor visível. Que esse seja o
        sinal reconhecível da minha própria fé hoje. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus estabelece o amor mútuo, não a correção
        doutrinária isolada ou o desempenho religioso, como o sinal
        primário e reconhecível de autêntico discipulado diante do
        mundo observador.`),
      questions: [
        'Esta semana — da visão que redefine categorias ao mandamento novo do amor — o que você mais quer levar adiante?',
        'Se esse fosse o único critério visível, alguém reconheceria você como discípulo pelo seu amor concreto?',
        'Como você quer entrar na sexta semana da Páscoa, à luz desse sinal distintivo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Assim Como Eu Vos Amei, Que Também Vos Ameis',
          text: t(`Senhor Jesus, ao fechar esta semana, peço que a
              medida do teu amor por mim molde meu trato com os irmãos
              na sexta semana da Páscoa. Faz do amor a marca real dos
              meus dias. Amém.`),
        },
        meditation: {
          prompt: t(`O padrão do mandamento novo não é amar como o
            outro merece, mas amar como Cristo nos amou primeiro.`),
          questions: [
            'O que mais falou ao seu coração nesta quinta semana da Páscoa?',
            'Quem precisa experimentar hoje um gesto concreto do amor de Cristo através de você?',
            'Com que disposição você entra na sexta semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 6 — Atos 16:9-15 · Salmo 67 · Apocalipse 22:12-14, 16-17, 20-21 · João 14:23-29
const week6: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Passa à Macedônia e Ajuda-nos',
      text: t(`Senhor, através de uma visão noturna, um homem
        macedônio suplicou a Paulo: "passa à Macedônia e ajuda-nos."
        Um pedido que reorientou toda a direção missionária de Paulo.
        Que eu esteja atento hoje a chamados inesperados que possam
        redirecionar meus próprios planos. Amém.`),
    },
    meditation: {
      prompt: t(`Esta visão marca um momento decisivo — a entrada do
        evangelho na Europa — que começou não com planejamento
        estratégico de Paulo, mas com um chamado recebido em sonho,
        vindo de fora de seus planos originais.`),
      questions: [
        'Você já teve seus planos redirecionados por um chamado inesperado que, olhando em retrospecto, foi de Deus?',
        'Como permanecer aberto a esse tipo de redirecionamento sem perder discernimento sobre o que é genuíno?',
        'Que "Macedônia" — necessidade inesperada — pode estar pedindo sua ajuda hoje, fora do seu plano original?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Procuramos Logo Partir Para a Macedônia',
          text: t(`Senhor, assim que Paulo teve a visão, ele e seus
              companheiros concluíram que os chamavas e procuraram logo
              partir. Dá-me prontidão para responder quando tua direção
              se torna clara. Amém.`),
        },
        meditation: {
          prompt: t(`A resposta em Atos 16 é imediata e comunitária: o
            grupo discerne junto o chamado de Deus e se coloca a
            caminho sem demora.`),
          questions: [
            'Com quem você costuma discernir decisões importantes na sua caminhada de fé?',
            'Que passo você já sabe que Deus está pedindo, mas tem adiado?',
            'Como agir hoje com prontidão serena?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Senhor Lhe Abriu o Coração',
      text: t(`Senhor, Lídia escutava Paulo, "e o Senhor lhe abriu o
        coração para atender às coisas que Paulo dizia." A abertura
        para receber a mensagem foi tua obra, não apenas persuasão
        humana. Que meu próprio coração esteja aberto hoje para o que
        tu queres me dizer. Amém.`),
    },
    meditation: {
      prompt: t(`Lucas atribui explicitamente a Deus, não à
        eloquência de Paulo, a abertura do coração de Lídia — a
        receptividade genuína à Palavra é descrita como obra divina,
        não apenas conquista de argumentação humana.`),
      questions: [
        'Você reconhece, nos momentos em que sua fé cresceu, mais o esforço de convencimento humano ou essa abertura divina do coração?',
        'O que significaria orar hoje, especificamente, por essa abertura de coração — sua própria ou de alguém específico?',
        'Como essa dependência de Deus muda a forma como você compartilha sua fé com outros?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Entrai em Minha Casa e Ficai Ali',
          text: t(`Senhor, depois de crer e ser batizada com sua casa,
              Lídia abriu as portas do próprio lar para acolher os
              missionários. Faz da minha casa um espaço de hospitalidade
              simples e serviço ao teu Reino. Amém.`),
        },
        meditation: {
          prompt: t(`Em Filipos, a primeira igreja da Europa nasce na
            casa de Lídia: a fé autêntica abre imediatamente a mesa e o
            lar aos irmãos.`),
          questions: [
            'Como você pode usar seu lar ou seu tempo para abençoar alguém esta semana?',
            'O que às vezes fecha nossa porta para a hospitalidade simples?',
            'Quem você poderia acolher com carinho hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deus Nos Tem Abençoado',
      text: t(`Senhor, o salmista declara: "a terra tem produzido o
        seu fruto; e Deus, o nosso Deus, tem nos abençoado." Uma
        bênção que se conecta ao propósito maior: "temam-no todas as
        extremidades da terra." Que minha própria bênção recebida
        aponte além de mim mesmo. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo não trata a bênção recebida como fim em si
        mesma — ela existe para que "todas as extremidades da terra"
        temam a Deus, ligando prosperidade pessoal a testemunho
        mais amplo.`),
      questions: [
        'Você trata as bênçãos que recebe como fim em si mesmas, ou como parte de um propósito maior de testemunho?',
        'Que bênção concreta você recebeu recentemente que poderia apontar outros para Deus?',
        'O que significaria hoje compartilhar essa bênção de forma que glorifique a Deus, não apenas a si mesmo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Se Conheça na Terra o Teu Caminho',
          text: t(`Senhor, no Salmo 67, pedimos tua misericórdia e
              bênção para que teu caminho seja conhecido na terra e tua
              salvação entre todas as nações. Que minha vida reflita
              tua luz onde eu passar hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 67 liga a bênção sobre o povo de Deus ao
            testemunho missionário: somos abençoados para ser bênção às
            nações.`),
          questions: [
            'Como suas atitudes no trabalho ou na vizinhança tornam o caminho de Deus conhecido?',
            'Por que vale a pena orar pela bênção de Deus com foco no bem dos outros?',
            'Que motivo de gratidão você quer oferecer hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Faremos Nele Morada',
      text: t(`Senhor Jesus, prometeste: "se alguém me amar, guardará
        a minha palavra; e meu Pai o amará, e viremos a ele, e faremos
        nele morada." Não visita passageira, mas residência
        permanente. Que meu coração hoje seja morada digna dessa
        presença constante. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa não é de visitas ocasionais, mas de
        "morada" — presença permanente e estabelecida, condicionada
        ao amor expresso através da obediência à palavra recebida.`),
      questions: [
        'Você trata a presença de Deus como visitante ocasional ou como morador permanente do seu coração?',
        'O que significaria, na prática diária, "guardar a palavra" como sinal desse amor que convida a presença divina?',
        'Como essa promessa de morada permanente muda a forma como você organiza sua vida interior?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Consolador Vos Ensinará Todas as Coisas',
          text: t(`Senhor Jesus, prometeste que o Pai enviaria o
              Espírito Santo em teu nome para nos ensinar todas as
              coisas e fazer-nos lembrar tudo o que disseste. Ilumina
              minha memória e meu coração pela tua Palavra hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Em João 14, o Espírito Santo não traz uma novidade
            desconectada de Jesus; Ele traz à memória e aplica ao
            coração as palavras vivas de Cristo.`),
          questions: [
            'Que palavra de Jesus tem voltado à sua memória nos momentos de decisão?',
            'Como você pode depender mais do ensino do Espírito ao ler a Bíblia?',
            'Que versículo ou ensino de Cristo você quer guardar no coração hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deixo-vos a Paz, a Minha Paz Vos Dou',
      text: t(`Senhor Jesus, prometeste: "deixo-vos a paz, a minha paz
        vos dou; eu não vo-la dou como o mundo a dá." Uma paz de
        qualidade diferente — não ausência de conflito, mas presença
        estável em meio a ele. Que eu receba hoje essa paz
        específica, não a versão frágil que o mundo oferece. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus distingue explicitamente sua paz da paz
        oferecida "pelo mundo" — uma diferenciação que sugere que a
        paz do mundo depende de circunstâncias favoráveis, enquanto a
        dele permanece independente delas.`),
      questions: [
        'Como distinguir, na sua experiência, entre a paz frágil "do mundo" e a paz mais profunda que Jesus promete?',
        'Que circunstância atual está testando se sua paz depende de condições externas ou de algo mais estável?',
        'O que significaria receber hoje concretamente essa paz "diferente", não apenas esperar por ela?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Se Turbe o Vosso Coração, Nem Se Atemorize',
          text: t(`Senhor Jesus, em João 14, somas à tua paz um
              convite direto contra o medo: "não se turbe o vosso
              coração, nem se atemorize." Acalma hoje as minhas
              inquietações diante do que não controlo. Amém.`),
        },
        meditation: {
          prompt: t(`A paz de Cristo não é apenas sentimento calmo; ela
            é força interior que impede o medo de tomar o controle do
            coração.`),
          questions: [
            'Que temor específico está tentando roubar sua tranquilidade hoje?',
            'Como entregar esse medo em oração e receber a paz de Cristo?',
            'Quem ao seu redor precisa de uma presença serena hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Pai É Maior do Que Eu',
      text: t(`Senhor Jesus, disseste aos discípulos: "se me amásseis,
        alegrar-vos-íeis de que eu vá para o Pai; porque o Pai é maior
        do que eu." Alegria diante da tua partida, não apenas
        tristeza — porque o propósito maior superava a perda
        imediata. Ajuda-me a ver esse mesmo padrão nas minhas próprias
        perdas. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus pede uma resposta emocional aparentemente
        contraintuitiva — alegria diante de sua partida — porque a
        compreensão do propósito maior deveria superar a tristeza
        imediata da separação.`),
      questions: [
        'Existe alguma "partida" ou perda na sua vida que, com o tempo, você percebeu servir a um propósito maior?',
        'Como equilibrar tristeza genuína por uma perda com essa alegria mais profunda pelo propósito que ela serve?',
        'O que significaria hoje confiar que uma dificuldade atual também serve a algo maior que você ainda não vê?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E o Espírito e a Esposa Dizem: Vem!',
          text: t(`Senhor Jesus, em Apocalipse 22, a igreja inteira
              clama com o Espírito: "Vem!" Que a saudade da tua vinda
              não me torne passivo, mas desperte meu amor e minha
              esperança ativa hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O encerramento da Bíblia une o Espírito e a igreja
            em um só desejo: a vinda plena de Cristo, que renovará
            todas as coisas.`),
          questions: [
            'Você vive com expectativa alegre pela volta de Cristo ou raramente pensa nela?',
            'Como a esperança do "Vem, Senhor Jesus" orienta suas prioridades de hoje?',
            'Que convite à água da vida você pode estender a alguém hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Para Que, Quando Acontecer, Vós Creiais',
      text: t(`Senhor, encerramos esta semana com tua palavra: "eu
        vo-lo disse agora, antes que aconteça, para que, quando
        acontecer, vós creiais." Amanhã celebramos a Ascensão. Que
        tua palavra antecipada me prepare hoje para o que ainda vou
        viver. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus revela informação com antecedência
        especificamente para fortalecer a fé futura — não para
        satisfazer curiosidade presente, mas para que o cumprimento
        confirme, em vez de abalar, a confiança dos discípulos.`),
      questions: [
        'Esta semana — do chamado macedônio à promessa de paz diferente — o que você mais quer levar adiante?',
        'Que palavra de Deus você já recebeu "antes que aconteça" e que precisa lembrar agora?',
        'Como você quer entrar na última semana da Páscoa, à luz dessa preparação antecipada?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Certamente Cedo Venho. Ora Vem, Senhor Jesus',
          text: t(`Senhor Jesus, ao fechar esta semana, respondo à tua
              promessa com a oração da igreja: "Amém. Ora vem, Senhor
              Jesus!" Entra comigo na sétima semana da Páscoa guardando
              meu coração na tua paz. Amém.`),
        },
        meditation: {
          prompt: t(`A certeza de que Cristo vem sustenta a igreja
            entre a Ascensão e Pentecostes: caminhamos com esperança
            firme.`),
          questions: [
            'O que mais fortaleceu sua paz nesta sexta semana da Páscoa?',
            'Como você quer viver a última semana do tempo pascal?',
            'Com que oração você entra na sétima semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 7 — Atos 16:16-34 · Salmo 97 · Apocalipse 22:12-14, 16-17, 20-21 · João 17:20-26
const week7: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Pela Meia-Noite Paulo e Silas Oravam e Cantavam',
      text: t(`Senhor, presos injustamente, com os pés no tronco,
        "pela meia-noite Paulo e Silas oravam e cantavam hinos a
        Deus, enquanto os presos os escutavam." Louvor em meio à
        pior circunstância, não apenas depois da libertação. Que eu
        encontre hoje essa mesma capacidade de louvar antes do
        alívio chegar. Amém.`),
    },
    meditation: {
      prompt: t(`O louvor de Paulo e Silas acontece precisamente no
        momento de maior sofrimento e injustiça — não como resposta
        ao alívio já recebido, mas como testemunho ativo em meio à
        própria provação.`),
      questions: [
        'Você associa louvor mais com momentos de alívio, ou consegue, como Paulo e Silas, louvar em meio à própria dificuldade?',
        'Quem, ao seu redor, poderia estar "escutando" seu louvor em meio a uma dificuldade que você atravessa?',
        'O que significaria hoje cantar, mesmo antes de ver a libertação chegar?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sobreveio Um Tão Grande Terremoto',
          text: t(`Senhor, em Atos 16, enquanto Paulo e Silas oravam na
              noite escura, um grande terremoto abalou os alicerces do
              cárcere e abriu todas as portas. Confio que nenhuma
              prisão é fechada demais para o teu agir soberano. Amém.`),
        },
        meditation: {
          prompt: t(`A oração e o louvor na meia-noite abrem espaço para
            a intervenção de Deus que solta não apenas os apóstolos,
            mas todos os prisioneiros ao redor.`),
          questions: [
            'Que situação parece trancada hoje que você precisa entregar em oração persistente?',
            'Como sua fé pode abençoar outras pessoas que estão "na mesma cela" de dificuldade?',
            'Que motivo de esperança você guarda hoje diante de portas fechadas?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Te Faças Nenhum Mal',
      text: t(`Senhor, quando o carcereiro, vendo as portas abertas,
        ia se suicidar por desespero, Paulo gritou: "não te faças
        nenhum mal, porque todos aqui estamos." Um gesto de cuidado
        pelo próprio carcereiro que os prendia. Ensina-me a estender
        esse mesmo cuidado a quem, à primeira vista, parece
        adversário. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo escolhe deliberadamente permanecer na prisão
        aberta — quando a fuga seria fácil — precisamente para salvar
        a vida do homem responsável por sua própria prisão injusta.`),
      questions: [
        'Você já teve a oportunidade de escapar de uma situação injusta, mas escolheu ficar por cuidado com alguém mais vulnerável na mesma situação?',
        'Quem, hoje, você poderia tratar com esse tipo de cuidado inesperado, mesmo sendo tecnicamente seu "carcereiro"?',
        'O que significaria priorizar o bem de outra pessoa mesmo em meio à própria provação?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Lavou-lhes os Vergões, e Logo Foi Batizado',
          text: t(`Senhor, o mesmo carcereiro que antes apertava o
              tronco agora lava as feridas de Paulo e Silas e os acolhe
              à mesa em festa. Que teu evangelho produza hoje
              reconciliações tão reais quanto essa. Amém.`),
        },
        meditation: {
          prompt: t(`A conversão do carcereiro se vê imediatamente em
            gestos concretos: cuidar das feridas, abrir a casa e
            celebrar com alegria.`),
          questions: [
            'Que relacionamento tenso precisa hoje de um gesto concreto de cuidado em vez de distância?',
            'Como a graça de Deus transforma antigos adversários em irmãos à mesma mesa?',
            'Que atitude prática de reconciliação você pode tomar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Crê no Senhor Jesus e Serás Salvo',
      text: t(`Senhor, à pergunta desesperada do carcereiro — "que me
        é necessário fazer para me salvar?" — a resposta de Paulo foi
        direta e simples: "crê no Senhor Jesus e serás salvo, tu e tua
        casa." Nenhuma complicação desnecessária diante de uma
        pergunta genuína. Que minha própria resposta a quem pergunta
        seja igualmente clara. Amém.`),
    },
    meditation: {
      prompt: t(`Diante de uma pergunta urgente e genuína, Paulo não
        oferece um sistema teológico complexo, mas a resposta mais
        simples e direta possível — clareza que respeita a urgência
        real do momento.`),
      questions: [
        'Você tende a complicar demais sua resposta quando alguém faz uma pergunta genuína e urgente sobre fé?',
        'Como cultivar essa mesma clareza simples e direta de Paulo, sem perder profundidade quando apropriado?',
        'O que significaria hoje oferecer uma resposta clara a alguém que talvez esteja perguntando, mesmo sem palavras?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Alegrou-se Muito com Toda a Sua Casa',
          text: t(`Senhor, em Atos 16, a fé alcançou o carcereiro e toda
              a sua casa, enchendo o lar de alegria por ter crido em
              Deus. Abençoa minha família e meu círculo próximo com essa
              mesma alegria da salvação. Amém.`),
        },
        meditation: {
          prompt: t(`A boa notícia não transforma apenas indivíduos
            isolados; ela renova lares inteiros com paz e alegria.`),
          questions: [
            'Por quem da sua casa ou família você tem orado com perseverança?',
            'Como sua fé tem trazido alegria e leveza para dentro do seu lar?',
            'Que gesto de carinho você pode ter hoje com quem mora ou convive com você?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Senhor Reina, Regozije-se a Terra',
      text: t(`Senhor, o salmista proclama: "o Senhor reina,
        regozije-se a terra; alegrem-se as numerosas ilhas." Um
        reinado que alcança até os lugares mais remotos. Que eu
        celebre hoje esse reinado, mesmo nas áreas da minha vida que
        parecem mais distantes ou esquecidas. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo estende deliberadamente o alcance do reinado
        de Deus às "numerosas ilhas" — lugares remotos e isolados —
        sugerindo que nenhuma área, por mais distante que pareça,
        está fora desse domínio.`),
      questions: [
        'Que área "remota" da sua própria vida você tem tratado como fora do alcance do reinado de Deus?',
        'Como a extensão desse reinado até lugares distantes muda sua confiança sobre situações que parecem esquecidas?',
        'O que significaria hoje convidar deliberadamente esse reinado para uma "ilha" isolada da sua vida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Luz Semeia-se Para o Justo',
          text: t(`Senhor, no Salmo 97, declaras que a luz é semeada
              para o justo e a alegria para os retos de coração. Mesmo
              quando ainda não vejo a colheita, confio que tua luz já
              está germinando no meu caminho. Amém.`),
        },
        meditation: {
          prompt: t(`A imagem de "semear luz" sugere que a alegria de
            Deus cresce aos poucos, como semente lançada na terra, até
            iluminar toda a estação.`),
          questions: [
            'Onde você percebe pequenas sementes de luz e alegria brotando na sua semana?',
            'Como esperar com paciência quando os frutos da fidelidade ainda estão embaixo da terra?',
            'Que motivo de gratidão você pode semear hoje na vida de alguém?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Para Que Sejam Um, Como Nós Somos Um',
      text: t(`Senhor Jesus, oraste por todos que viriam a crer:
        "para que todos sejam um; assim como tu, ó Pai, és em mim, e
        eu em ti, que também eles sejam um em nós." Uma oração que me
        inclui diretamente, mesmo sem ter estado lá. Que eu viva hoje
        à altura dessa unidade pela qual oraste. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus estende explicitamente esta oração final além
        do círculo imediato dos discípulos presentes, alcançando
        "aqueles que pela sua palavra hão de crer" — incluindo
        diretamente todo crente futuro, você incluído.`),
      questions: [
        'Como saber que essa oração específica de Jesus foi feita pensando também em você, séculos antes de você nascer, muda sua fé?',
        'Que divisão você poderia ajudar a curar hoje, em resposta direta a essa oração de Jesus por unidade?',
        'O que significaria viver hoje como resposta concreta a uma oração que Jesus fez pensando em você?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pai, Aqueles Que Me Deste Quero Que Onde Eu Estou',
          text: t(`Senhor Jesus, em João 17, expressaste teu desejo
              mais profundo: estar conosco para sempre, para que
              contemplemos a tua glória. Obrigado porque não nos amas de
              longe, mas desejas nossa companhia eterna. Amém.`),
        },
        meditation: {
          prompt: t(`Na oração sacerdotal, Jesus revela que o alvo
            final da salvação é a comunhão face a face: estarmos onde
            Ele está.`),
          questions: [
            'Como saber que Jesus deseja estar com você muda sua forma de orar hoje?',
            'Em que momentos você mais sente saudade dessa comunhão plena com Cristo?',
            'Que tempo silencioso você pode separar hoje para estar com Ele?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Para Que o Mundo Conheça Que Tu Me Enviaste',
      text: t(`Senhor Jesus, oraste que a unidade dos crentes servisse
        a um propósito: "para que o mundo conheça que tu me
        enviaste, e que os amaste a eles, assim como me amaste a
        mim." A unidade não é fim em si — é testemunho visível ao
        mundo. Que minha comunidade reflita hoje esse propósito. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus conecta diretamente a unidade dos crentes ao
        testemunho perante "o mundo" — a comunhão interna da igreja
        tem propósito externo declarado, não apenas conforto
        interno isolado.`),
      questions: [
        'Sua comunidade de fé é reconhecível "pelo mundo" como testemunho de amor, ou passa despercebida?',
        'O que significaria buscar unidade não apenas para conforto interno, mas para esse propósito declarado por Jesus?',
        'Como você poderia contribuir hoje para que essa unidade seja mais visível a quem observa de fora?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Lhes Fiz Conhecer o Teu Nome',
          text: t(`Senhor Jesus, em João 17, declaras ter feito
              conhecido o nome do Pai e prometes continuar fazendo-o
              conhecido. Continua revelando a mim o coração amoroso do
              Pai a cada dia. Amém.`),
        },
        meditation: {
          prompt: t(`O conhecimento de Deus não termina no passado:
            Jesus continua nos conduzindo a uma intimidade cada vez
            mais profunda com o amor do Pai.`),
          questions: [
            'O que você aprendeu recentemente sobre o caráter amoroso de Deus?',
            'Como sua vida pode tornar o nome do Pai mais conhecido por quem convive com você?',
            'Que passo de confiança você pode dar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Também Eu Neles Esteja',
      text: t(`Senhor, encerramos toda a estação pascal com a
        promessa final de Jesus: "para que haja neles aquele amor com
        que me amaste, e também eu neles esteja." Amanhã celebramos
        Pentecostes — o cumprimento concreto dessa promessa de
        presença permanente. Prepara meu coração para receber. Amém.`),
    },
    meditation: {
      prompt: t(`Esta oração final de Jesus, feita na véspera de sua
        própria prisão, projeta diretamente para o que a igreja
        celebraria em Pentecostes — a chegada do Espírito que
        tornaria real essa presença permanente pedida.`),
      questions: [
        'Toda esta estação pascal — do túmulo vazio à prisão de Filipos — o que você mais quer levar para Pentecostes?',
        'Como você se sente preparado, ou não, para receber amanhã o Espírito que a igreja celebrará?',
        'O que significaria entrar em Pentecostes já vivendo essa presença pela qual Jesus orou?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Sou a Raiz e a Geração de Davi, a Resplandecente Estrela',
          text: t(`Senhor Jesus, ao encerrar toda a estação pascal,
              contemplo-te como a resplandecente estrela da manhã.
              Prepara meu coração nesta véspera de Pentecostes para
              receber o sopro vivo do teu Espírito. Amém.`),
        },
        meditation: {
          prompt: t(`Na véspera de Pentecostes, Cristo, a estrela da
            manhã, anuncia um novo dia para a igreja impulsionada pelo
            Espírito Santo.`),
          questions: [
            'O que mais marcou sua caminhada ao longo destas sete semanas da Páscoa?',
            'De que maneira você deseja que o Espírito Santo renove sua fé neste Pentecostes?',
            'Com que oração simples você entra na celebração de amanhã?',
          ],
        },
      },
    },
  },
];

const easterC: Record<number, DevotionalSlot[]> = {
  1: week1,
  2: week2,
  3: week3,
  4: week4,
  5: week5,
  6: week6,
  7: week7,
};

export default easterC;
