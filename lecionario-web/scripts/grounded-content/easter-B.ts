/**
 * Páscoa — Ciclo B — conteúdo ancorado no RCL (leituras reais).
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

// Páscoa 1 — Domingo da Ressurreição — Atos 10:34-43 · Salmo 118:1-2, 14-24 · 1 Coríntios 5:6b-8 · João 20:1-18
const week1: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Regozijemo-nos e Alegremo-nos Nele',
      text: t(`Senhor ressuscitado, hoje celebramos: "este é o dia que
        o Senhor fez; regozijemo-nos, e alegremo-nos nele." Depois de
        quarenta dias de jornada quaresmal e da semana mais sombria do
        calendário, chega o dia que muda o sentido de todos os outros.
        Que minha alegria hoje seja genuína, não apenas cerimonial.
        Aleluia! Amém.`),
    },
    meditation: {
      prompt: t(`O salmo, escrito séculos antes, encontra seu
        cumprimento pleno precisamente hoje — a pedra rejeitada pelos
        edificadores tornou-se a pedra angular de tudo.`),
      questions: [
        'Como distinguir, na sua própria experiência, entre alegria cerimonial (esperada da data) e alegria genuína?',
        'Que "pedra rejeitada" na sua vida você já viu Deus transformar em fundamento?',
        'O que significaria viver hoje, concretamente, à luz da afirmação "este é o dia que o Senhor fez"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Destra do Senhor Faz Proezas',
          text: t(`Senhor ressuscitado, no Salmo 118 cantamos: "a destra
            do Senhor se exalta, a destra do Senhor faz proezas." A
            ressurreição é o ato poderoso pelo qual mudaste a história
            e abriste caminho onde só havia pedra selada. Amém.`),
        },
        meditation: {
          prompt: t(`O cântico de vitória do Salmo 118 celebra não a
            força humana, mas a mão direita de Deus agindo de modo
            decisivo para livrar da morte.`),
          questions: [
            'Onde você precisa confiar hoje na força de Deus em vez de apenas nos seus próprios esforços?',
            'Que livramento ou "proeza" de Deus em sua vida merece ser lembrada neste Domingo de Páscoa?',
            'Como você pode expressar gratidão concreta pela vitória de Cristo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Faz Acepção de Pessoas',
      text: t(`Senhor, Pedro proclama diante de Cornélio, um gentio:
        "Deus não faz acepção de pessoas; mas que lhe é aceitável
        aquele que, em qualquer nação, o teme e pratica o que é
        justo." A ressurreição não conhece fronteiras étnicas ou
        sociais. Que eu viva essa mesma amplitude sem barreiras hoje.
        Amém.`),
    },
    meditation: {
      prompt: t(`Este discurso marca a primeira vez que o evangelho é
        anunciado explicitamente a um gentio — um momento decisivo de
        expansão que a própria igreja primitiva levou tempo para
        aceitar plenamente.`),
      questions: [
        'Que fronteira social ou cultural você ainda hesita em cruzar com o evangelho?',
        'Você trata a boa notícia como reservada a "gente como eu", ou genuinamente universal?',
        'Como a amplitude do anúncio de Pedro desafia limites que você talvez nem perceba que impõe?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos os Profetas Dão Testemunho Dele',
          text: t(`Senhor Jesus, Pedro anuncia em Atos 10 que todos os
            profetas dão testemunho de ti: quem crê em teu nome recebe
            remissão dos pecados. Obrigado porque o perdão não é
            conquista nossa, mas dom oferecido em teu nome. Amém.`),
        },
        meditation: {
          prompt: t(`A ressurreição confirma toda a Escritura: a
            história inteira aponta para Cristo como aquele que oferece
            perdão e recomeço a todo que crê.`),
          questions: [
            'Você vive hoje como alguém que já recebeu perdão em Cristo ou ainda tenta pagar culpas antigas?',
            'Como a certeza do perdão transforma sua disposição para perdoar outros?',
            'A quem você pode estender hoje uma palavra de graça e recomeço?',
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
        privada e solitária.`),
      questions: [
        'Quem são as testemunhas cuja fé sustenta ou confirma a sua?',
        'Você vive sua fé de forma mais isolada ou mais comunitária?',
        'O que significaria buscar mais essa confirmação em comunidade esta semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Juiz dos Vivos e dos Mortos',
          text: t(`Senhor Jesus, Pedro proclama que foste constituído
            por Deus como Juiz dos vivos e dos mortos. Que a certeza de
            que a história prestará contas a ti me dê coragem para
            praticar a justiça e a misericórdia hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O Cristo ressuscitado não é apenas consolo
            privado; Ele é o Senhor da história, diante de quem toda
            injustiça será julgada com retidão.`),
          questions: [
            'Como saber que Jesus é o Juiz justo alivia seu coração diante de injustiças que você não consegue resolver?',
            'Há alguma decisão de hoje que precisa ser alinhada com a verdade de Cristo?',
            'De que modo você pode praticar justiça e misericórdia no seu círculo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Expurgai o Fermento Velho',
      text: t(`Senhor, Paulo instrui: "expurgai o fermento velho, para
        que sejais massa nova... porque Cristo, nossa páscoa, já foi
        sacrificado." A ressurreição pede purificação ativa, não
        apenas celebração passiva. Que hábito velho preciso expurgar
        hoje, à luz dessa páscoa cumprida? Amém.`),
    },
    meditation: {
      prompt: t(`Paulo usa a imagem da purificação da casa antes da
        Páscoa judaica — remover todo fermento velho — como metáfora
        para a transformação moral que deveria acompanhar a fé na
        ressurreição, não apenas celebrá-la teoricamente.`),
      questions: [
        'Que "fermento velho" — hábito, atitude, padrão — você reconhece que ainda não expurgou?',
        'Como a celebração da Páscoa deveria se traduzir em mudança concreta, não apenas em sentimento?',
        'O que significaria começar hoje esse processo de purificação ativa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porque Cristo, Nossa Páscoa, Foi Sacrificado',
          text: t(`Senhor Jesus, em 1 Coríntios 5, Paulo te chama de
            "nossa páscoa" sacrificada por nós. Obrigado porque nossa
            libertação não depende da nossa perfeição, mas do teu
            sacrifício suficiente que nos torna massa nova. Amém.`),
        },
        meditation: {
          prompt: t(`Antes de pedir mudança de vida, Paulo lembra o
            fundamento: Cristo já foi sacrificado por nós; é a partir
            dessa liberdade conquistada que limpamos a casa.`),
          questions: [
            'Você tenta se purificar para ser aceito ou se renova porque já foi libertado por Cristo?',
            'O que significa viver hoje como "massa nova" em Cristo?',
            'Que atitude nova você quer cultivar nesta semana da Páscoa?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Com os Ázimos da Sinceridade e da Verdade',
      text: t(`Senhor, Paulo conclui: "celebremos a festa... com os
        ázimos da sinceridade e da verdade." A celebração pascal pede
        autenticidade, não fachada. Que minha celebração hoje seja
        genuína, livre da hipocrisia que às vezes acompanha rituais
        repetidos. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo opõe deliberadamente "sinceridade e verdade" a
        "malícia e corrupção" — a celebração cristã genuína exige
        integridade interior, não apenas observância externa
        correta.`),
      questions: [
        'Sua celebração da Páscoa este ano tem sido mais sincera ou mais automática, por hábito?',
        'O que significaria celebrar hoje "com sinceridade e verdade", examinando sua própria motivação?',
        'Existe alguma área de falta de sinceridade que a luz da ressurreição está expondo em você?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Com o Fermento da Malícia',
          text: t(`Senhor, em 1 Coríntios 5, pedes que celebremos a
            festa sem o fermento da malícia e da maldade. Limpa minhas
            intenções ocultas e dá-me transparência diante de ti e dos
            irmãos. Amém.`),
        },
        meditation: {
          prompt: t(`A festa cristã é contínua: não dura apenas um
            domingo, mas todo o caminhar de quem escolhe transparência e
            verdade no lugar da duplicidade.`),
          questions: [
            'Onde você percebe que às vezes usa máscaras para parecer mais espiritual do que realmente está?',
            'Como a verdade de Cristo traz alívio em vez de peso quando somos sinceros?',
            'Que conversa honesta você precisa ter com Deus hoje?',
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
          title: 'O Outro Discípulo Viu, e Creu',
          text: t(`Senhor Jesus, em João 20, o discípulo amado entrou
            no sepulcro vazio, viu os lençóis dobrados e creu. Dá-me
            olhos atentos para os sinais discretos da tua ressurreição
            no meio da minha semana. Amém.`),
        },
        meditation: {
          prompt: t(`Os lençóis dobrados com cuidado mostram que não
            houve roubo apressado, mas vitória serena sobre a morte.`),
          questions: [
            'Que sinais discretos da presença de Deus você tem notado esta semana?',
            'Você precisa de grandes espetáculos para crer ou consegue descansar nos sinais simples da graça?',
            'Como fortalecer hoje sua confiança no Cristo vivo?',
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
        um modelo de testemunho simples que não precisa de
        elaboração teológica complexa para ser eficaz.`),
      questions: [
        'Esta primeira semana pascal — da acepção de pessoas ao chamado pelo nome — o que você mais quer levar adiante?',
        'Como você anunciaria, hoje, com a mesma simplicidade de Maria, o que já experimentou de Deus?',
        'O que significaria entrar na segunda semana da Páscoa carregando esse testemunho direto?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vai Para Meus Irmãos e Dize-lhes',
          text: t(`Senhor Jesus, ao enviar Maria Madalena aos teus
            irmãos, transformaste o luto dela em missão. Envia-me
            também para a segunda semana da Páscoa com palavras de
            esperança para quem ainda chora. Amém.`),
        },
        meditation: {
          prompt: t(`O encontro com o Ressuscitado nunca termina em
            contemplação fechada; ele sempre envia em direção aos
            irmãos.`),
          questions: [
            'Quem hoje precisa ouvir de você uma palavra simples de consolo e esperança?',
            'O que mais marcou seu coração nesta primeira semana da Páscoa?',
            'Com que disposição você entra na segunda semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 2 — Atos 4:32-35 · Salmo 133 · 1 João 1:1-2:2 · João 20:19-31
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Um Só o Coração e Uma Só a Alma',
      text: t(`Senhor, a multidão dos que criam "era um só o coração e
        uma só a alma, e ninguém dizia que coisa alguma das que
        possuía era sua própria." Uma unidade que se expressava até em
        questões materiais. Que minha própria comunidade de fé busque
        essa mesma unidade concreta hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A descrição de Atos 4 vai além de simpatia ou boas
        intenções — a unidade de coração se traduzia em disposição
        real de compartilhar bens, um teste concreto de comunhão
        genuína.`),
      questions: [
        'Sua comunidade de fé reflete algo dessa unidade profunda, ou permanece mais superficial?',
        'O que significaria, para você, tratar seus próprios bens com essa mesma disposição generosa?',
        'Que passo concreto você poderia dar esta semana em direção a essa unidade de coração e alma?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Com Grande Poder os Apóstolos Davam Testemunho',
          text: t(`Senhor, em Atos 4, os apóstolos davam testemunho da
            ressurreição com grande poder, e em todos eles havia
            abundante graça. Que o testemunho da igreja hoje nasça da
            mesma graça abundante e da comunhão verdadeira. Amém.`),
        },
        meditation: {
          prompt: t(`Em Atos 4, o poder do testemunho e a generosidade
            comunitária caminham juntos: a graça abundante se vê tanto
            na palavra anunciada quanto no cuidado mútuo.`),
          questions: [
            'Onde você tem visto a graça de Deus operar com poder na vida da sua comunidade?',
            'Como sua atitude diante dos recursos materiais confirma ou contradiz sua fé na ressurreição?',
            'Que gesto simples de partilha você pode praticar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Havia Entre Eles Necessitado Algum',
      text: t(`Senhor, o resultado da generosidade da igreja primitiva
        era concreto: "não havia entre eles necessitado algum." Não
        apenas boas intenções, mas resultado mensurável. Que minha
        própria generosidade produza esse mesmo efeito tangível ao
        meu redor. Amém.`),
    },
    meditation: {
      prompt: t(`Lucas registra um resultado concreto e verificável da
        generosidade da igreja primitiva — não apenas um ideal
        espiritual abstrato, mas necessidades materiais reais sendo
        supridas de fato.`),
      questions: [
        'Você mede sua generosidade por intenção ou por resultado concreto e verificável?',
        'Existe alguém, hoje, cuja necessidade concreta você poderia ajudar a suprir?',
        'O que impede sua comunidade de alcançar esse mesmo padrão — "não havia necessitado algum"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Repartia-se a Cada Um Segundo a Sua Necessidade',
          text: t(`Senhor, na igreja primitiva, cada pessoa recebia
            conforme sua necessidade real, sem humilhação nem favor
            seletivo. Ensina-me a enxergar as necessidades concretas de
            quem está perto e a responder com discrição e amor. Amém.`),
        },
        meditation: {
          prompt: t(`A distribuição segundo a necessidade exige atenção
            pessoal: conhecer de perto os irmãos para saber quem passa
            por aperto silencioso.`),
          questions: [
            'Você conhece de perto as necessidades reais das pessoas da sua comunidade ou família?',
            'Como ajudar alguém mantendo a dignidade e o respeito de quem recebe?',
            'Que recurso — tempo, escuta, alimento, dinheiro — você pode repartir nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Quão Bom É que os Irmãos Vivam em União',
      text: t(`Senhor, o salmista celebra: "quão bom e quão suave é
        que os irmãos vivam em união... porque ali o Senhor ordenou a
        bênção, a vida para sempre." A união fraterna não é apenas
        agradável — atrai bênção divina específica. Que eu cultive
        essa união hoje, onde estiver fragmentada. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo liga diretamente a união fraterna à presença
        e bênção de Deus — não são duas coisas separadas, mas a união
        genuína é descrita como o próprio lugar onde a bênção é
        "ordenada".`),
      questions: [
        'Onde você percebe fragmentação, em vez de união, entre irmãos na fé?',
        'O que significaria buscar ativamente essa união, sabendo que ali "o Senhor ordena a bênção"?',
        'Que primeiro passo concreto você poderia dar hoje em direção à reconciliação com alguém?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Como o Orvalho de Hermom',
          text: t(`Senhor, no Salmo 133, a comunhão dos irmãos é
            comparada ao orvalho que desce sobre os montes de Sião,
            refrescando a terra seca. Que minha presença nos ambientes
            em que vivo traga frescor e paz, nunca atrito inútil. Amém.`),
        },
        meditation: {
          prompt: t(`O orvalho age em silêncio e renova a vegetação:
            assim também a unidade fraterna sustenta a vida espiritual
            de toda a comunidade.`),
          questions: [
            'Sua fala e sua postura têm trazido frescor ou desgaste para os grupos dos quais você participa?',
            'O que hoje você pode deixar de alimentar (fofoca, impaciência, disputa) para proteger a paz?',
            'Como ser um instrumento de concórdia no seu dia?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se Andarmos na Luz',
      text: t(`Senhor, João escreve: "se andarmos na luz, como ele na
        luz está, temos comunhão uns com os outros, e o sangue de
        Jesus... nos purifica de todo pecado." A comunhão genuína
        depende de viver na luz, não na escuridão escondida. Que eu
        ande hoje sem esconder o que preciso trazer à luz. Amém.`),
    },
    meditation: {
      prompt: t(`João conecta diretamente "andar na luz" com comunhão
        genuína — a honestidade sobre o próprio pecado, em vez de
        escondê-lo, é o que abre espaço para relacionamento real, não
        aparência de perfeição.`),
      questions: [
        'Que área da sua vida você mantém "na escuridão", escondida até de pessoas próximas?',
        'O que impede você de trazer isso à luz, mesmo sabendo que a purificação depende disso?',
        'Como a comunhão genuína muda quando é praticada na luz, não na aparência controlada?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Que Ouvimos, o Que Vimos com os Nossos Olhos',
          text: t(`Senhor, em 1 João 1, os apóstolos anunciam o Verbo da
            vida que ouviram, viram e tocaram, para que nossa alegria
            seja completa. Obrigado porque a fé cristã se apoia em
            encontro real contigo, não em fábulas. Amém.`),
        },
        meditation: {
          prompt: t(`A carta de João começa afirmando a encarnação
            concreta de Jesus: o Deus eterno se deixou ouvir, ver e
            tocar para nos inserir na comunhão com o Pai.`),
          questions: [
            'O que torna sua fé em Cristo real e concreta no cotidiano, além das ideias?',
            'Como sua comunhão com Deus tem alimentado sua alegria verdadeira?',
            'Com quem você pode compartilhar hoje algo vivo que Deus tem feito?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se Confessarmos os Nossos Pecados',
      text: t(`Senhor, João promete: "se confessarmos os nossos
        pecados, ele é fiel e justo para nos perdoar os pecados, e nos
        purificar de toda injustiça." Uma promessa condicionada
        apenas à confissão honesta. Que eu confesse hoje o que ainda
        não trouxe abertamente a ti. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa de João não depende de méritos ou
        performance — apenas da confissão honesta, apoiada no caráter
        fiel e justo de Deus, não na dignidade de quem confessa.`),
      questions: [
        'O que você ainda não confessou abertamente a Deus, talvez por vergonha ou medo?',
        'Como a promessa de fidelidade e justiça de Deus — não seu próprio mérito — muda sua disposição de confessar?',
        'O que significaria buscar hoje essa purificação através de confissão simples e direta?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Temos Um Advogado Para com o Pai',
          text: t(`Senhor Jesus, em 1 João 2, lembras que, se alguém
            pecar, temos um Advogado junto ao Pai: tu mesmo, o Justo,
            propiciação pelos nossos pecados. Não me aproximo de ti
            esmagado pelo medo, mas amparado pela tua intercessão. Amém.`),
        },
        meditation: {
          prompt: t(`João escreve para que não pequemos, mas também
            para que não nos desesperemos quando falhamos: Cristo mesmo
            é nosso defensor fiel diante do Pai.`),
          questions: [
            'Quando você tropeça, tende a se afastar de Deus por vergonha ou a correr para o seu Advogado?',
            'Como a certeza da intercessão de Cristo muda sua luta contra o pecado?',
            'Que peso de culpa você precisa entregar hoje aos pés de Jesus?',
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
          title: 'Assim Como o Pai Me Enviou, Também Eu Vos Envio',
          text: t(`Senhor Jesus, em João 20, sopraste sobre os
            discípulos dizendo: "recebei o Espírito Santo" e os
            enviaste ao mundo como o Pai te enviou. Não me deixes
            trancado no conforto, mas envia-me com teu Espírito. Amém.`),
        },
        meditation: {
          prompt: t(`A ressurreição abre as portas trancadas: Jesus dá
            sua paz, sopra o Espírito e confia aos discípulos a
            continuidade da sua missão.`),
          questions: [
            'Onde você tem permanecido "de portas fechadas" por medo de se expor?',
            'O que significa ser enviado por Jesus hoje no seu trabalho, família ou bairro?',
            'Como depender do sopro do Espírito Santo nessa missão?',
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
        'Esta semana — da unidade da igreja primitiva à bênção de Tomé — o que você mais quer levar adiante?',
        'Como essa bênção específica, endereçada a quem "não viu", muda como você vê sua própria fé?',
        'O que significaria entrar na terceira semana da Páscoa vivendo concretamente essa bem-aventurança?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Crendo Tenhais Vida em Seu Nome',
          text: t(`Senhor Jesus, João escreveu os teus sinais para que
            creiamos que és o Cristo, o Filho de Deus, e crendo
            tenhamos vida em teu nome. Entra comigo na terceira semana
            da Páscoa renovando essa vida plena em mim. Amém.`),
        },
        meditation: {
          prompt: t(`O propósito do evangelho não é curiosidade
            histórica, mas vida: crer em Jesus é receber comunhão viva
            que transforma o presente e o futuro.`),
          questions: [
            'O que tem alimentado sua fé esta semana nas leituras e orações?',
            'Em que área da sua vida você precisa experimentar mais da "vida em seu nome"?',
            'Com que disposição você entra na terceira semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 3 — Atos 3:12-19 · Salmo 4 · 1 João 3:1-7 · Lucas 24:36-48
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Vós Negastes o Santo e Justo',
      text: t(`Senhor, Pedro confronta diretamente a multidão: "vós
        negastes o Santo e Justo, e pedistes que se vos desse um
        homicida." Uma acusação dura, mas seguida imediatamente de
        misericórdia: "eu sei que o fizestes por ignorância." Ajuda-me
        a receber correção sem me destruir sob o peso dela. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro combina confronto direto com misericórdia
        explícita — a verdade sobre o pecado da multidão não é
        suavizada, mas também não é apresentada sem o reconhecimento
        de que agiram "por ignorância".`),
      questions: [
        'Você tende a evitar confronto direto sobre erro real, ou a apresentá-lo sem misericórdia junto?',
        'Como a combinação de Pedro — verdade dura e graça imediata — poderia moldar uma conversa difícil que você precisa ter?',
        'Existe algo que você fez "por ignorância" que ainda carrega como culpa desproporcional?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Por Que Olhais Para Nós?',
          text: t(`Senhor, diante do espanto do povo pela cura do coxo,
            Pedro recusou o protagonismo: "por que olhais para nós, como
            se por nossa própria virtude fizéssemos este andar?" Guarda
            meu coração da vaidade e aponta tudo o que faço para a tua
            glória. Amém.`),
        },
        meditation: {
          prompt: t(`Em Atos 3, o apóstolo desvia imediatamente a
            atenção de si para o Nome de Jesus: o instrumento nunca
            toma o lugar do Autor da vida.`),
          questions: [
            'Em que momentos você sente tentação de buscar reconhecimento pessoal pelo bem que faz?',
            'Como praticar hoje o serviço discreto que aponta para Cristo?',
            'Que talento ou conquista sua precisa ser entregue hoje para a glória de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Arrependei-vos e Convertei-vos',
      text: t(`Senhor, Pedro convida: "arrependei-vos, pois, e
        convertei-vos, para que sejam apagados os vossos pecados, de
        sorte que venham os tempos de refrigério." Arrependimento não
        como fardo, mas como caminho para refrigério genuíno. Que eu
        busque hoje esse mesmo caminho. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro apresenta o arrependimento não como punição
        adicional, mas como porta para "tempos de refrigério" — uma
        reformulação que transforma a confissão de fardo em
        alívio.`),
      questions: [
        'Você associa arrependimento mais com fardo e vergonha, ou com o "refrigério" que Pedro promete?',
        'Que área da sua vida precisa desse tipo de conversão hoje?',
        'O que significaria buscar arrependimento genuíno esperando alívio real, não apenas culpa aliviada temporariamente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deus Glorificou a Seu Filho Jesus',
          text: t(`Senhor, em Atos 3, proclamas que o Deus de Abraão,
            Isaque e Jacó glorificou a teu Filho Jesus, o Príncipe da
            vida. Obrigado porque a tua fidelidade atravessa gerações e
            cumpre cada promessa em Cristo. Amém.`),
        },
        meditation: {
          prompt: t(`O título "Príncipe da vida" em Atos 3 contrasta
            com a morte: aquele que foi entregue pelos homens é o
            próprio autor da vida que cura e restaura.`),
          questions: [
            'Onde você precisa da ação do "Príncipe da vida" trazendo vigor novo à sua rotina?',
            'Como a fidelidade de Deus na história fortalece sua confiança hoje?',
            'Que promessa bíblica sustenta sua esperança nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Sabei que o Senhor Separou para Si o Piedoso',
      text: t(`Senhor, o salmista declara: "sabei que o Senhor
        separou para si aquele que é piedoso; o Senhor me ouve quando
        eu clamo a ele." Uma confiança tranquila, mesmo cercado por
        quem "converte a glória em infâmia". Que eu descanse hoje
        nessa mesma certeza de ser ouvido. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo é escrito em contexto de oposição real
        ("filhos dos homens, até quando convertereis a minha glória em
        infâmia") — a confiança não nega o conflito, mas repousa
        apesar dele.`),
      questions: [
        'Você enfrenta hoje algum tipo de oposição ou desonra injusta que precisa levar a Deus?',
        'Como a certeza de que "o Senhor separou para si o piedoso" muda sua forma de responder a essa oposição?',
        'O que significaria clamar hoje, confiando que serás ouvido, como o salmista confiava?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Em Paz Também Me Deitarei e Dormirei',
          text: t(`Senhor, o Salmo 4 termina com descanso profundo: "em
            paz também me deitarei e dormirei, porque só tu, Senhor, me
            fazes habitar em segurança." Acalma minha mente agitada ao
            fim do dia para que eu repouse em ti. Amém.`),
        },
        meditation: {
          prompt: t(`O sono tranquilo do salmista não vem da ausência de
            problemas, mas da certeza de que Deus vigia enquanto
            descansamos.`),
          questions: [
            'O que costuma roubar seu sono ou sua paz mental à noite?',
            'Como entregar deliberadamente suas preocupações a Deus antes de dormir?',
            'Que motivo de alegria silenciosa você pode guardar no coração hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Vede Que Grande Amor',
      text: t(`Senhor, João exclama: "vede que grande amor nos tem
        concedido o Pai: que fôssemos chamados filhos de Deus; e nós o
        somos." Não título simbólico, mas identidade real e presente.
        Que eu viva hoje consciente dessa filiação genuína, não
        apenas conceitual. Amém.`),
    },
    meditation: {
      prompt: t(`João insiste que a filiação divina não é apenas
        título honorário ou esperança futura — "e nós o somos" —
        realidade presente e concreta, já efetiva agora.`),
      questions: [
        'Você vive mais consciente de ser "filho de Deus" como fato presente, ou como ideia distante?',
        'Como essa identidade mudaria uma decisão específica que você enfrenta hoje?',
        'O que significaria receber hoje esse "grande amor" não como conceito, mas como realidade vivida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Qualquer Que Nele Tem Esta Esperança Purifica-se',
          text: t(`Senhor, em 1 João 3, quem espera ver-te como és
            purifica-se a si mesmo, assim como tu és puro. Que a
            esperança do teu retorno molde minhas escolhas e meus
            hábitos já no dia de hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A esperança cristã não é passiva: olhar para
            Cristo purifica o presente e orienta o caráter para a
            semelhança com Ele.`),
          questions: [
            'Que hábito ou pensamento precisa de purificação hoje à luz da esperança em Cristo?',
            'Como sua expectativa pelo futuro de Deus influencia suas decisões cotidianas?',
            'Onde você precisa pedir ajuda ao Espírito para viver com mais inteireza?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ainda Não É Manifesto o Que Havemos de Ser',
      text: t(`Senhor, João admite honestamente: "ainda não é
        manifesto o que havemos de ser. Mas sabemos que, quando ele se
        manifestar, seremos semelhantes a ele." Há mistério genuíno
        sobre meu futuro completo — e isso não diminui a esperança.
        Que eu viva em paz com essa incerteza parcial. Amém.`),
    },
    meditation: {
      prompt: t(`João combina honestidade sobre o que ainda não se
        sabe completamente ("ainda não é manifesto") com confiança
        clara sobre a direção geral ("seremos semelhantes a ele") —
        mistério e certeza convivendo.`),
      questions: [
        'Você consegue viver em paz com aspectos do seu futuro espiritual que permanecem, honestamente, incertos?',
        'O que significa, para você, que um dia será "semelhante a ele", mesmo sem saber os detalhes completos?',
        'Como essa esperança, mesmo parcial, muda a forma como você vive hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nele Não Há Pecado',
          text: t(`Senhor Jesus, em 1 João 3, lembras que te
            manifestaste para tirar os nossos pecados, e em ti não há
            pecado. Livra-me de me acostumar com o mal e ensina-me a
            permanecer em ti. Amém.`),
        },
        meditation: {
          prompt: t(`Permanecer em Cristo é o antídoto contra a
            acomodação moral: quanto mais perto dele vivemos, mais
            clara fica a diferença entre luz e trevas.`),
          questions: [
            'Há algum pecado pequeno que você tem tolerado por hábito?',
            'O que ajuda você a "permanecer em Cristo" ao longo de um dia corrido?',
            'Como buscar hoje uma vida mais alinhada com a pureza de Jesus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Olhai as Minhas Mãos e os Meus Pés',
      text: t(`Senhor Jesus, diante do medo dos discípulos, que
        pensavam ver um espírito, ofereceste prova concreta: "olhai as
        minhas mãos e os meus pés, que sou eu mesmo; apalpai-me e
        vede." Tua ressurreição é física, não apenas espiritual
        abstrata. Que eu confie nessa realidade concreta hoje. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus insiste deliberadamente na realidade física da
        ressurreição — não fantasma, não visão espiritual apenas, mas
        corpo tangível, com marcas reais das feridas ainda
        visíveis.`),
      questions: [
        'Você tende a espiritualizar demais a ressurreição, perdendo de vista sua realidade concreta e física?',
        'Como a insistência de Jesus em ser tocado muda sua compreensão da esperança da ressurreição para você mesmo?',
        'O que significaria confiar hoje numa fé que não teme evidência concreta, como Jesus não temeu?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Abriu-lhes o Entendimento Para Compreenderem as Escrituras',
          text: t(`Senhor Jesus, em Lucas 24, não apenas mostraste tuas
            mãos, mas abriste o entendimento dos discípulos para
            compreenderem as Escrituras. Ilumina minha mente hoje para
            ler tua Palavra com fé viva. Amém.`),
        },
        meditation: {
          prompt: t(`A compreensão plena da Bíblia é dom do Cristo
            ressuscitado: Ele mesmo conecta toda a Escritura à sua
            morte, ressurreição e missão.`),
          questions: [
            'Você costuma pedir a Jesus que abra seu entendimento antes de ler as Escrituras?',
            'Que texto bíblico ganhou sentido novo para você recentemente?',
            'Como a leitura da Palavra pode guiar uma escolha sua hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Vós Sois Testemunhas Destas Coisas',
      text: t(`Senhor, encerramos esta semana com tua palavra final
        aos discípulos: "vós sois testemunhas destas coisas." O
        mesmo chamado que receberam então chega até mim hoje. Que eu
        viva à altura desse título — testemunha, não apenas
        espectador. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus encerra o encontro não com mais explicação
        teológica, mas com comissionamento direto — os discípulos
        deixam de ser apenas receptores da revelação para se
        tornarem seus transmissores.`),
      questions: [
        'Esta semana — da correção misericordiosa de Pedro à comissão final de Jesus — o que você mais quer levar adiante?',
        'Você vive mais como espectador da fé ou como testemunha ativa dela?',
        'Como você quer entrar na quarta semana da Páscoa, à luz dessa comissão recebida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Em Seu Nome Se Pregasse o Arrependimento',
          text: t(`Senhor Jesus, ao encerrar esta semana, lembro que o
            teu plano alcança todas as nações, começando por Jerusalém.
            Dá-me coragem para anunciar arrependimento e perdão com
            humildade na quarta semana da Páscoa. Amém.`),
        },
        meditation: {
          prompt: t(`A missão começa perto de casa ("começando por
            Jerusalém") e se estende a todas as nações: cada cristão é
            chamado a testemunhar onde está.`),
          questions: [
            'Quem na sua "Jerusalém" — família, amigos, trabalho — precisa ouvir uma palavra de graça?',
            'O que mais fortaleceu sua fé nesta terceira semana da Páscoa?',
            'Com que disposição você entra na quarta semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 4 — Atos 4:5-12 · Salmo 23 · 1 João 3:16-24 · João 10:11-18
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Em Nenhum Outro Há Salvação',
      text: t(`Senhor, diante das autoridades, Pedro declarou sem
        rodeios: "em nenhum outro há salvação; porque debaixo do céu
        nenhum outro nome há, dado entre os homens, em que devamos ser
        salvos." Uma exclusividade que hoje soa contracultural. Que eu
        tenha essa mesma clareza, sem hesitação envergonhada. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro faz essa declaração exclusiva precisamente
        diante de quem tinha poder para prendê-lo — a clareza da
        convicção não diminui diante de consequência real e
        imediata.`),
      questions: [
        'Você hesita em afirmar clareza sobre sua fé quando isso poderia gerar desconforto social?',
        'O que sustentava a coragem de Pedro diante de autoridades reais e ameaçadoras?',
        'Como manter essa clareza sem perder a humildade e o respeito por quem discorda?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pedro, Cheio do Espírito Santo, Disse',
          text: t(`Senhor, em Atos 4, Pedro não respondeu ao tribunal
            com habilidade retórica própria, mas "cheio do Espírito
            Santo". Quando eu precisar dar razão da minha fé sob
            pressão, dá-me as palavras certas pelo teu Espírito. Amém.`),
        },
        meditation: {
          prompt: t(`A coragem dos apóstolos diante do Sinédrio não
            nasce de temperamento ousado, mas da plenitude do Espírito
            prometida por Jesus para a hora da prova.`),
          questions: [
            'Em que situações você costuma confiar mais na sua própria articulação do que na ajuda do Espírito?',
            'Como a presença do Espírito Santo transforma o medo em serenidade?',
            'Que conversa difícil você precisa entregar hoje à direção de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Pedra Rejeitada pelos Edificadores',
      text: t(`Senhor, Pedro cita novamente o salmo: "ele é a pedra
        que foi rejeitada por vós, os edificadores, a qual foi posta
        como pedra angular." A rejeição humana não invalidou o
        propósito divino. Que eu confie nisso quando algo meu for
        rejeitado injustamente. Amém.`),
    },
    meditation: {
      prompt: t(`A mesma imagem do Salmo 118, citada no Domingo de
        Páscoa, reaparece aqui diante das autoridades — a rejeição não
        apenas não impediu, mas se tornou parte do próprio plano de
        Deus.`),
      questions: [
        'Que rejeição você sofreu que, olhando em retrospecto, Deus usou de forma que você não esperava?',
        'Como essa imagem repetida — pedra rejeitada, pedra angular — muda sua confiança diante de rejeição atual?',
        'O que significaria confiar hoje que a rejeição não tem a palavra final sobre o seu valor?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Por Meio Deste Foi Este Curado',
          text: t(`Senhor Jesus, Pedro deixou claro que o homem coxo
            estava são diante de todos pelo teu Nome, e não por força
            humana. Que toda restauração em minha vida aponte com
            clareza para a tua graça. Amém.`),
        },
        meditation: {
          prompt: t(`A cura do homem diante do templo torna-se sinal
            visível de que o Cristo crucificado está vivo e continua
            erguendo quem estava caído.`),
          questions: [
            'Que área da sua vida precisa ser erguida hoje pelo poder do Nome de Jesus?',
            'Como você costuma reconhecer e agradecer pelas pequenas restaurações do dia a dia?',
            'Quem ao seu redor precisa de um gesto de encorajamento em nome de Cristo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Tua Vara e o Teu Cajado me Consolam',
      text: t(`Senhor, meu pastor, "ainda que eu ande pelo vale da
        sombra da morte, não temerei mal algum, porque tu estás
        comigo; a tua vara e o teu cajado me consolam." Instrumentos
        de correção e proteção, ambos consoladores. Que eu aceite hoje
        tanto tua correção quanto tua proteção como consolo. Amém.`),
    },
    meditation: {
      prompt: t(`A vara e o cajado eram, literalmente, instrumentos de
        disciplina e de defesa usados por pastores reais — o salmo os
        descreve, surpreendentemente, como fonte de consolo, não de
        medo.`),
      questions: [
        'Você recebe a correção de Deus mais como ameaça ou como consolo, como o salmo descreve?',
        'Que "vale da sombra da morte" você atravessa hoje, precisando dessa companhia?',
        'O que significaria confiar que até a disciplina de Deus, como a vara do pastor, é forma de cuidado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Guia-me Pelas Veredas da Justiça',
          text: t(`Senhor, no Salmo 23, não apenas me alimentas, mas
            conduzes meus passos "pelas veredas da justiça, por amor do
            teu nome". Orienta minhas escolhas de hoje pelo caminho
            reto, mesmo quando atalhos parecem mais fáceis. Amém.`),
        },
        meditation: {
          prompt: t(`O cuidado do Bom Pastor inclui direção ética: Ele
            não deixa as ovelhas vagarem sem rumo, mas as guia por
            caminhos retos que honram o seu nome.`),
          questions: [
            'Em que decisão atual você está sendo tentado a escolher um atalho em vez da vereda da justiça?',
            'Como a confiança no Pastor dá coragem para agir com integridade?',
            'Que passo reto você precisa dar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Amemos de Palavra, Nem de Língua',
      text: t(`Senhor, João instrui: "não amemos de palavra, nem de
        língua, mas por obras e em verdade." O amor genuíno se prova
        em ação concreta, não em declaração. Que meu amor hoje se
        expresse por obras específicas, não apenas sentimento
        declarado. Amém.`),
    },
    meditation: {
      prompt: t(`João contrasta diretamente amor verbal com amor
        praticado — a genuinidade do amor cristão, para ele, se prova
        especificamente na disposição de agir, não apenas de
        declarar sentimento.`),
      questions: [
        'Seu amor por alguém próximo tem se expressado mais em palavras ou em ações concretas recentemente?',
        'Que "obra" específica você poderia realizar hoje que comunicaria amor melhor do que qualquer palavra?',
        'Existe alguém a quem você declara amor, mas cujas necessidades concretas você tem ignorado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se o Nosso Coração Nos Condenar, Maior É Deus',
          text: t(`Senhor, em 1 João 3, quando minha consciência me
            acusa e me sinto pequeno demais diante de ti, lembras que
            "maior é Deus do que o nosso coração, e conhece todas as
            coisas". Aquieta meu coração na tua graça soberana. Amém.`),
        },
        meditation: {
          prompt: t(`A voz da autocondenação nem sempre é a voz de
            Deus: João lembra que Deus conhece tudo e sua misericórdia
            é maior do que nossas acusações internas.`),
          questions: [
            'Em que momentos você percebe que seu próprio coração tem sido mais severo com você do que Deus é?',
            'Como descansar na verdade de que Deus conhece tudo e ainda assim nos ama em Cristo?',
            'Que culpa antiga você precisa entregar hoje à graça maior de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Sou o Bom Pastor; Dou a Minha Vida pelas Ovelhas',
      text: t(`Senhor Jesus, declaraste: "eu sou o bom pastor; o bom
        pastor dá a sua vida pelas ovelhas." Não mercenário que foge
        do perigo, mas pastor que permanece até o fim. Que eu confie
        hoje nessa disposição tua de nunca me abandonar diante da
        ameaça. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus contrasta deliberadamente o "bom pastor" com o
        "mercenário" — a diferença não está na presença durante a
        calmaria, mas na permanência precisamente quando o lobo
        aparece.`),
      questions: [
        'Você já experimentou alguém agir como "mercenário" — presente só enquanto conveniente — em vez de pastor fiel?',
        'Como a promessa de Jesus de nunca fugir muda sua confiança diante de uma ameaça atual?',
        'O que significaria imitar esse tipo de fidelidade em algum relacionamento onde você é responsável por outros?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Conheço as Minhas Ovelhas, e das Minhas Sou Conhecido',
          text: t(`Senhor Jesus, em João 10, a tua relação conosco não
            é anônima nem distante: "conheço as minhas ovelhas, e das
            minhas sou conhecido." Obrigado por me conheceres pelo nome
            e cuidares da minha história inteira. Amém.`),
        },
        meditation: {
          prompt: t(`O conhecimento mútuo entre o Pastor e as ovelhas
            espelha a intimidade entre o Pai e o Filho: somos conhecidos
            pessoalmente por Cristo.`),
          questions: [
            'Como muda seu dia saber que Jesus conhece suas lutas silenciosas sem que você precise explicá-las por inteiro?',
            'O que hoje aprofunda o seu conhecimento pessoal de Jesus?',
            'Onde você precisa confiar mais no cuidado atento do Bom Pastor?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tenho Ainda Outras Ovelhas',
      text: t(`Senhor Jesus, disseste: "tenho ainda outras ovelhas que
        não são deste aprisco; a essas também me importa conduzir...
        e haverá um rebanho e um pastor." Teu cuidado se estende além
        das fronteiras que eu talvez trace. Que eu reconheça hoje
        "outras ovelhas" que ainda não considerei parte do rebanho.
        Amém.`),
    },
    meditation: {
      prompt: t(`Jesus antecipa deliberadamente a expansão do rebanho
        para além das fronteiras conhecidas de Israel — um só rebanho
        futuro que incluiria pessoas ainda fora da experiência
        imediata dos discípulos.`),
      questions: [
        'Quem você já classificou, consciente ou inconscientemente, como fora do "aprisco" que merece cuidado?',
        'Como essa promessa de Jesus desafia fronteiras que sua própria comunidade talvez trace sem perceber?',
        'O que significaria buscar ativamente essas "outras ovelhas" esta semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ouvirão a Minha Voz',
          text: t(`Senhor Jesus, prometeste que outras ovelhas ouvirão
            a tua voz e se unirão ao teu único rebanho. Usa minha vida
            como eco fiel da tua palavra mansa e verdadeira para quem
            ainda está longe. Amém.`),
        },
        meditation: {
          prompt: t(`A unidade do rebanho não nasce de uniformidade
            humana, mas de muitos povos diferentes ouvindo e seguindo a
            mesma voz do Bom Pastor.`),
          questions: [
            'Como você pode ser hoje um eco fiel da voz acolhedora de Jesus?',
            'Que preconceito precisa ser deixado de lado para acolher quem é diferente?',
            'Por quem você pode orar hoje para que ouça a voz do Pastor?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ninguém Ma Tira de Mim',
      text: t(`Senhor, encerramos esta semana com tua declaração de
        soberania sobre a própria morte: "ninguém ma tira de mim, mas
        eu de mim mesmo a dou; tenho autoridade para a dar, e tenho
        autoridade para retomá-la." Nem mesmo a cruz foi imposta sem
        teu consentimento ativo. Que eu confie nessa soberania sobre
        tudo o que me ameaça. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus insiste que sua morte não foi imposta por
        circunstâncias fora de controle, mas dada voluntariamente,
        com autoridade plena tanto para entregar a vida quanto para
        retomá-la.`),
      questions: [
        'Esta semana — da declaração ousada de Pedro à soberania do Bom Pastor — o que te ensinou sobre confiança diante da ameaça?',
        'Como a soberania de Jesus sobre a própria morte muda sua confiança diante do que você teme perder?',
        'O que significaria entrar na quinta semana da Páscoa descansando nessa autoridade que Jesus mesmo reivindica?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nisto Conhecemos a Caridade: Que Ele Deu a Sua Vida',
          text: t(`Senhor Jesus, ao fechar esta semana, lembro com
            1 João 3 que conhecemos o amor verdadeiro porque deste a
            tua vida por nós. Ensina-me a entrar na quinta semana da
            Páscoa disposto a servir aos irmãos com generosidade. Amém.`),
        },
        meditation: {
          prompt: t(`O amor de Deus não é conceito abstrato; ele tem a
            forma concreta da entrega voluntária de Cristo por nós, que
            inspira nossa entrega pelos outros.`),
          questions: [
            'De que forma prática você pode "dar a vida" — tempo, atenção, serviço — por alguém na próxima semana?',
            'O que mais confortou seu coração nesta quarta semana da Páscoa?',
            'Com que disposição você entra na quinta semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 5 — Atos 8:26-40 · Salmo 22:25-31 · 1 João 4:7-21 · João 15:1-8
const week5: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Entendes, Porventura, o Que Estás Lendo?',
      text: t(`Senhor, Filipe perguntou ao eunuco etíope: "entendes,
        porventura, o que estás lendo?" E o eunuco respondeu com
        humildade: "como poderei entender, se alguém não me
        ensinar?" Que eu tenha essa mesma humildade diante do que
        ainda não compreendo nas Escrituras. Amém.`),
    },
    meditation: {
      prompt: t(`O eunuco, apesar de sua posição de poder e riqueza,
        admite abertamente sua necessidade de ensino — uma humildade
        intelectual que abre espaço para o encontro transformador que
        se segue.`),
      questions: [
        'Você tende a fingir entendimento que não tem, por orgulho ou vergonha de perguntar?',
        'Quem, na sua vida, poderia desempenhar o papel de Filipe, ajudando você a entender algo que ainda confunde?',
        'O que significaria abordar hoje um texto difícil da Escritura com essa mesma humildade do eunuco?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Levanta-te, e Vai Para a Banda do Sul',
          text: t(`Senhor, em Atos 8, Filipe deixou um ministério
            visível em Samaria para obedecer a um chamado específico no
            caminho deserto de Gaza. Dá-me ouvidos prontos para seguir
            tua direção mesmo quando ela parece contraintuitiva. Amém.`),
        },
        meditation: {
          prompt: t(`A obediência de Filipe mostra que Deus valoriza o
            encontro com uma única pessoa no deserto tanto quanto as
            multidões da cidade.`),
          questions: [
            'Você costuma medir a importância do que faz pela quantidade de pessoas ou pela fidelidade a Deus?',
            'Há alguma pessoa "no caminho deserto" que Deus colocou diante de você hoje?',
            'O que ajuda você a discernir e obedecer prontamente aos impulsos do Espírito?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eis Aqui Água; Que Impede que Eu Seja Batizado?',
      text: t(`Senhor, assim que compreendeu quem era Jesus, o eunuco
        perguntou sem hesitação: "eis aqui água; que impede que eu
        seja batizado?" Uma resposta imediata à revelação recebida.
        Que minha própria resposta a ti seja tão pronta e sem
        obstáculos autoimpostos. Amém.`),
    },
    meditation: {
      prompt: t(`A pergunta do eunuco é retórica — ele já sabe que
        nada deveria impedir, e a narrativa confirma isso ao não
        registrar hesitação alguma de Filipe antes do batismo
        imediato.`),
      questions: [
        'Que "obstáculo" você tem imaginado existir entre você e um passo de fé que, na verdade, não existe?',
        'Como a prontidão do eunuco desafia sua própria tendência a adiar respostas claras a Deus?',
        'O que significaria remover hoje um obstáculo autoimposto que você mesmo criou?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E Foi Jubiloso o Seu Caminho',
          text: t(`Senhor, depois do batismo, o eunuco seguiu viagem
            "jubiloso pelo seu caminho", mesmo sem ter mais Filipe ao
            lado. Que a alegria de pertencer a ti permaneça firme em
            mim quando sigo minha estrada cotidiana. Amém.`),
        },
        meditation: {
          prompt: t(`A alegria do eunuco não dependia da presença
            contínua do pregador, mas do Cristo vivo que ele acabara de
            abraçar pela fé.`),
          questions: [
            'Sua alegria espiritual depende muito de pessoas e ambientes específicos ou está enraizada em Cristo?',
            'Como manter vivo o júbilo da fé na rotina comum da semana?',
            'Que motivo de alegria em Cristo você pode carregar consigo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Os Mansos Comerão e Se Fartarão',
      text: t(`Senhor, o salmista promete: "os mansos comerão e se
        fartarão; louvarão ao Senhor os que o buscam." Não os
        poderosos, mas os mansos — sendo saciados plenamente, não
        apenas sobrevivendo. Que eu confie hoje nessa provisão
        específica para quem busca, sem exigir, a tua mesa. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo escolhe deliberadamente "os mansos" como
        destinatários da fartura prometida — não conquista pela
        força, mas satisfação concedida a quem busca com humildade,
        exatamente o tipo de encontro que Filipe teve com o eunuco
        etíope.`),
      questions: [
        'Você busca a Deus mais como quem exige respostas, ou como alguém manso, disposto a receber o que for dado?',
        'Que "fartura" espiritual você tem procurado por esforço próprio, quando poderia simplesmente vir buscar e receber?',
        'O que significaria hoje se aproximar da mesa de Deus com essa mesma mansidão, confiando que haverá fartura?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos os Limites da Terra Se Lembrarão',
          text: t(`Senhor, no Salmo 22, o louvor se abre para todas as
            famílias das nações: "todos os limites da terra se
            lembrarão e se converterão ao Senhor." Alarga minha visão
            para amar e interceder por povos além do meu horizonte.
            Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 22, que começa no grito da cruz, termina
            em adoração universal: o sofrimento de Cristo gera uma
            família que alcança os confins da terra.`),
          questions: [
            'Sua oração costuma ficar restrita ao seu círculo imediato ou inclui o mundo inteiro de Deus?',
            'Como a certeza de que todas as nações pertencem ao Senhor muda seu olhar sobre os outros?',
            'Por quem, distante ou próximo, você pode interceder hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deus É Amor',
      text: t(`Senhor, João declara diretamente: "Deus é amor." Não
        apenas "Deus ama" — uma ação entre outras — mas amor como a
        própria essência de quem tu és. Que essa verdade fundamental
        molde hoje toda a minha compreensão de quem se dirige a mim.
        Amém.`),
    },
    meditation: {
      prompt: t(`A afirmação de João vai além de descrever uma
        qualidade de Deus entre várias — ela identifica o amor como a
        própria natureza essencial de Deus, o ponto de partida para
        entender tudo o mais sobre ele.`),
      questions: [
        'Sua imagem de Deus é moldada primeiro por essa verdade — "Deus é amor" — ou por outras características primeiro?',
        'Como reordenar sua compreensão de Deus, colocando o amor como ponto de partida, mudaria sua oração hoje?',
        'O que significaria tratar cada interação com Deus hoje à luz dessa identidade essencial dele?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nós o Amamos a Ele Porque Ele Nos Amou Primeiro',
          text: t(`Senhor, em 1 João 4, lembras que a iniciativa sempre
            foi tua: "nós o amamos a ele porque ele nos amou primeiro."
            Descansa minha alma nessa verdade para que meu amor não
            seja esforço ansioso, mas resposta grata. Amém.`),
        },
        meditation: {
          prompt: t(`O amor cristão é sempre resposta: não amamos para
            conquistar o afeto de Deus, mas porque já fomos alcançados
            por Ele antes de qualquer gesto nosso.`),
          questions: [
            'Onde você ainda sente que precisa "provar" seu amor para ser aceito por Deus?',
            'Como viver hoje a partir da tranquilidade de quem já é amado primeiro?',
            'A quem você pode amar hoje por pura gratidão, sem esperar retorno?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Perfeito Amor Lança Fora o Medo',
      text: t(`Senhor, João ensina: "no amor não há medo; antes o
        perfeito amor lança fora o medo." Meu medo muitas vezes revela
        onde ainda não recebi plenamente esse amor. Que eu permita
        hoje que teu amor expulse o medo específico que carrego.
        Amém.`),
    },
    meditation: {
      prompt: t(`João estabelece uma relação inversamente proporcional
        entre amor experimentado e medo sentido — o crescimento em um
        naturalmente diminui a presença do outro, sem eliminar a
        possibilidade de crescer mais.`),
      questions: [
        'Que medo específico você carrega hoje que talvez revele uma área onde ainda não recebeu plenamente o amor de Deus?',
        'Como distinguir entre medo saudável (prudência) e o medo que o "perfeito amor" deveria expulsar?',
        'O que significaria, concretamente, abrir esse medo específico à ação desse amor hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quem Não Ama a Seu Irmão, Ao Qual Viu',
          text: t(`Senhor, em 1 João 4, confrontas minha espiritualidade
            com uma pergunta simples: como amar a ti, a quem não vejo,
            se não amo o irmão que está diante dos meus olhos? Torna
            meu amor visível nos relacionamentos reais de hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O amor a Deus não pode ser separado do amor ao
            próximo: as pessoas concretas ao nosso redor são o lugar
            onde a fé se mostra verdadeira.`),
          questions: [
            'Com que pessoa próxima você tem tido mais dificuldade de exercitar paciência e amor?',
            'Como evitar uma espiritualidade abstrata que ignora quem está ao lado?',
            'Que gesto simples de cuidado você pode ter hoje com alguém difícil?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eu Sou a Videira; Vós Sois as Varas',
      text: t(`Senhor Jesus, declaraste: "eu sou a videira; vós sois
        as varas. Quem permanece em mim e eu nele, esse dá muito
        fruto; porque sem mim nada podeis fazer." Não parceria entre
        iguais, mas dependência vital e constante. Que eu reconheça
        hoje essa dependência, sem tentar produzir fruto por conta
        própria. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem da videira estabelece uma dependência que
        não é ocasional, mas contínua e vital — a vara separada da
        videira não apenas produz menos fruto, mas seca completamente
        e perde toda capacidade produtiva.`),
      questions: [
        'Em que área você tem tentado "dar fruto" com esforço próprio, desconectado da fonte real?',
        'O que significa, na prática diária, "permanecer" na videira, não apenas visitá-la ocasionalmente?',
        'Como reconhecer os sinais de que você está tentando produzir sem essa conexão vital constante?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E Limpa Toda a Que Dá Fruto, Para Que Dê Mais',
          text: t(`Senhor Jesus, em João 15, o Pai é o lavrador que
            poda os ramos que já dão fruto para que dêem ainda mais.
            Quando a poda doer na minha rotina, ajuda-me a confiar no
            cuidado sábio de quem quer minha fecundidade. Amém.`),
        },
        meditation: {
          prompt: t(`A poda não é rejeição do ramo; ao contrário, o
            lavrador poda justamente o ramo vivo para retirar excessos
            que drenam a seiva.`),
          questions: [
            'Que excesso, distração ou atividade boa Deus pode estar podando na sua vida agora?',
            'Como diferenciar a poda amorosa de Deus de um simples contratempo?',
            'Que fruto mais maduro você espera ver crescer depois desta estação?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nisto É Glorificado Meu Pai',
      text: t(`Senhor, encerramos esta semana com tua palavra: "nisto
        é glorificado meu Pai, que deis muito fruto." O propósito
        final do fruto não é minha própria satisfação, mas a glória
        do Pai. Que eu viva hoje orientado por esse propósito maior.
        Amém.`),
    },
    meditation: {
      prompt: t(`Jesus conecta diretamente o fruto produzido pelos
        discípulos com a glória do Pai — o propósito da produtividade
        espiritual não termina no próprio discípulo, mas aponta para
        além dele.`),
      questions: [
        'Esta semana — da humildade do eunuco à dependência vital da videira — o que você mais quer levar adiante?',
        'Você mede o "fruto" da sua vida mais pela própria satisfação, ou pela glória que traz a Deus?',
        'Como você quer entrar na sexta semana da Páscoa, à luz dessa reflexão sobre permanecer e frutificar?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Vós Estiverdes em Mim, e as Minhas Palavras',
          text: t(`Senhor Jesus, ao encerrar esta semana, prometes que
            se permanecermos em ti e tuas palavras permanecerem em nós,
            pediremos o que quisermos e nos será feito. Alinha meus
            desejos à tua Palavra na sexta semana da Páscoa. Amém.`),
        },
        meditation: {
          prompt: t(`A oração atendida em João 15 nasce da sintonia:
            quando a palavra de Cristo habita em nós, nossos pedidos
            passam a refletir o coração do próprio Pai.`),
          questions: [
            'Como a leitura diária da Escritura tem moldado o que você pede em oração?',
            'O que mais falou ao seu coração nesta quinta semana da Páscoa?',
            'Com que disposição você entra na sexta semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 6 — Atos 10:44-48 · Salmo 98 · 1 João 5:1-6 · João 15:9-17
const week6: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Também Sobre os Gentios Se Derramou o Espírito',
      text: t(`Senhor, os crentes judeus "maravilharam-se de que
        também sobre os gentios se derramasse o dom do Espírito
        Santo." Tua obra ultrapassou expectativas até dos mais fiéis.
        Que eu permaneça aberto a formas surpreendentes de tua ação,
        mesmo quando desafiam minhas categorias. Amém.`),
    },
    meditation: {
      prompt: t(`A surpresa genuína dos crentes judeus mostra que até
        pessoas de fé sincera podem ter expectativas limitadas demais
        sobre onde e em quem Deus escolhe agir.`),
      questions: [
        'Você já ficou surpreso — talvez até desconfortável — ao ver Deus agir de forma que não esperava, em alguém inesperado?',
        'Que categoria ou expectativa sua sobre "quem" Deus alcança poderia estar limitando demais sua visão?',
        'Como imitar a disposição desses primeiros crentes de reconhecer e aceitar essa surpresa, em vez de resistir a ela?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ainda Pedro Falava Estas Palavras',
          text: t(`Senhor, em Atos 10, antes mesmo de Pedro terminar o
            sermão, o Espírito Santo caiu sobre todos os que ouviam a
            palavra. Obrigado porque tua graça não espera nossos
            rituais ficarem prontos para agir com poder. Amém.`),
        },
        meditation: {
          prompt: t(`O Espírito interrompe o discurso humano: onde há
            corações abertos para ouvir a Palavra, Deus já começa a
            transformar.`),
          questions: [
            'Em que momento você percebeu Deus agindo antes mesmo que você terminasse de planejar ou entender?',
            'Como manter seu coração mais atento à ação livre do Espírito do que aos seus roteiros?',
            'Que palavra de Deus você quer ouvir hoje com disposição aberta?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Pode Alguém Recusar a Água?',
      text: t(`Senhor, diante da evidência clara da obra do Espírito,
        Pedro perguntou: "pode alguém porventura recusar a água para
        que não sejam batizados estes que também, como nós, receberam
        o Espírito Santo?" Que eu não erga barreiras onde tu já
        removeste. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro reconhece que a evidência da obra de Deus deve
        preceder e determinar a resposta da igreja, não o contrário —
        a estrutura humana se ajusta à ação divina já observada, não
        o inverso.`),
      questions: [
        'Você já ergueu, sem perceber, alguma barreira que Deus já havia removido?',
        'Como reconhecer, na prática, quando a evidência da obra de Deus deveria mudar sua própria resistência?',
        'O que significaria hoje deixar de "recusar a água" a alguém que Deus já recebeu?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Rogaram-lhe Que Ficasse Alguns Dias',
          text: t(`Senhor, depois do batismo, os novos irmãos na fé
            pediram a Pedro que ficasse alguns dias com eles. Ensina-me
            a não abandonar quem está começando na caminhada, mas a
            oferecer presença paciente e comunhão. Amém.`),
        },
        meditation: {
          prompt: t(`A conversão em Cesareia não termina na água: ela
            inaugura uma convivência real entre judeus e gentios que
            antes nem se sentavam à mesma mesa.`),
          questions: [
            'Quem na sua comunidade ou família está dando os primeiros passos na fé e precisa de companhia?',
            'Como você pode investir tempo paciente em alguém esta semana?',
            'Que distância social você pode encurtar por amor a Cristo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Cantai ao Senhor um Cântico Novo',
      text: t(`Senhor, o salmista convida: "cantai ao Senhor um
        cântico novo, porque ele tem feito maravilhas." Um novo
        cântico para uma nova obra — não repetir mecanicamente o
        antigo, mas celebrar o que Deus está fazendo agora. Que eu
        encontre hoje palavras novas para o que tu tens feito
        recentemente. Amém.`),
    },
    meditation: {
      prompt: t(`O convite a um "cântico novo" sugere que a resposta
        de louvor deveria acompanhar e refletir ações novas e
        específicas de Deus, não apenas repetir fórmulas antigas sem
        conexão com a realidade presente.`),
      questions: [
        'Que "maravilha" recente de Deus na sua vida ainda não recebeu de você um "cântico novo" — reconhecimento específico?',
        'Você tende a louvar com fórmulas antigas repetidas, ou busca linguagem nova para experiências novas?',
        'O que significaria hoje compor, mesmo informalmente, esse cântico novo pessoal?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos os Confins da Terra Viram a Salvação',
          text: t(`Senhor, no Salmo 98, os rios batem palmas e os montes
            exultam porque toda a terra viu a salvação do nosso Deus.
            Que minha alegria diante da tua justiça seja tão ampla
            quanto a criação inteira. Amém.`),
        },
        meditation: {
          prompt: t(`A salvação de Deus não é segredo de um grupo
            pequeno: ela alcança todos os confins da terra e desperta o
            júbilo de toda a criação.`),
          questions: [
            'Onde você enxerga hoje sinais da bondade de Deus na criação ao seu redor?',
            'Como sua alegria em Deus pode se tornar mais visível para quem convive com você?',
            'Que motivo de louvor você quer agradecer antes de dormir hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Todo Aquele Que É Nascido de Deus Vence o Mundo',
      text: t(`Senhor, João declara: "todo o que é nascido de Deus
        vence o mundo; e esta é a vitória que vence o mundo: a nossa
        fé." Não vitória por força própria, mas pela fé que já
        pertence a quem nasceu de novo. Que eu viva hoje reivindicando
        essa vitória já dada. Amém.`),
    },
    meditation: {
      prompt: t(`João identifica a "vitória" não com conquista futura
        distante, mas com a própria fé já presente no crente —
        vitória como identidade atual, não apenas esperança adiada.`),
      questions: [
        'Você vive mais como alguém em batalha incerta, ou como alguém que já carrega a vitória, como João descreve?',
        'Que "mundo" — pressão, tentação, sistema de valores contrário — você precisa vencer hoje através dessa fé?',
        'O que significaria reivindicar essa vitória já dada, em vez de lutar como se ainda não a tivesse?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Os Seus Mandamentos Não São Pesados',
          text: t(`Senhor, em 1 João 5, lembras que amar a ti é guardar
            os teus mandamentos, e "os seus mandamentos não são
            pesados". Cura em mim a visão de que obedecer-te é fardo e
            ensina-me a caminhar na leveza do amor. Amém.`),
        },
        meditation: {
          prompt: t(`Para quem nasceu de Deus, a obediência deixa de
            ser peso externo e se torna resposta livre de um coração
            transformado pelo amor.`),
          questions: [
            'Em que momentos a vida cristã tem parecido pesada para você, e por quê?',
            'Como voltar ao amor de Deus devolve leveza à obediência?',
            'Que atitude de amor você pode praticar hoje com alegria?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ninguém Tem Maior Amor do Que Este',
      text: t(`Senhor Jesus, declaraste: "ninguém tem maior amor do
        que este, de dar alguém a sua vida pelos seus amigos." O
        padrão máximo de amor, que tu mesmo vivestes primeiro. Que eu
        busque, nas minhas próprias medidas, viver segundo esse
        padrão. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus define o amor supremo não como sentimento
        intenso, mas como disposição concreta de sacrifício pelo
        outro — um padrão que ele mesmo cumpriria literalmente dias
        depois desta conversa.`),
      questions: [
        'Como esse padrão — dar a vida pelos amigos — se traduz em gestos menores, mas reais, na sua rotina?',
        'Existe alguém por quem você resiste a fazer um sacrifício real, mesmo pequeno?',
        'O que significaria viver hoje um pouco mais próximo desse padrão máximo de amor?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que a Minha Alegria Permaneça em Vós',
          text: t(`Senhor Jesus, em João 15, explicaste que tudo isso
            nos disseste para que a tua alegria permaneça em nós e a
            nossa alegria seja completa. Que eu não confunda fé séria
            com tristeza, mas guarde tua alegria no coração. Amém.`),
        },
        meditation: {
          prompt: t(`A alegria de Jesus não é euforia passageira; ela
            nasce de permanecer no amor do Pai e transborda em vida
            plena.`),
          questions: [
            'O que tem roubado a alegria de Cristo do seu coração nos últimos dias?',
            'Como permanecer no amor de Jesus alimenta uma alegria mais estável?',
            'De que maneira você pode repartir essa alegria com alguém hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Já Não Vos Chamo Servos, Mas Amigos',
      text: t(`Senhor Jesus, declaraste: "já não vos chamo servos,
        porque o servo não sabe o que faz o seu senhor; mas chamei-vos
        amigos, porque tudo quanto ouvi de meu Pai vos dei a
        conhecer." Uma promoção de relacionamento, não apenas de
        título. Que eu viva hoje como amigo, não apenas servo
        obediente. Amém.`),
    },
    meditation: {
      prompt: t(`A diferença que Jesus estabelece entre servo e amigo
        está no acesso ao conhecimento e à intimidade — o amigo é
        incluído no propósito e no coração, não apenas instruído a
        obedecer sem explicação.`),
      questions: [
        'Você se relaciona com Deus mais como servo cumprindo ordens, ou como amigo incluído em seus propósitos?',
        'O que significa, para você, ter acesso ao "que o Senhor faz", não apenas receber instruções isoladas?',
        'Como essa amizade oferecida por Jesus muda sua forma de orar hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Me Escolhestes Vós a Mim, Mas Eu Vos Escolhi',
          text: t(`Senhor Jesus, em João 15, lembras que a iniciativa
            da nossa vocação é tua: "eu vos escolhi a vós, e vos
            nomeei, para que vades e deis fruto, e o vosso fruto
            permaneça." Firma minha confiança nessa escolha graciosa.
            Amém.`),
        },
        meditation: {
          prompt: t(`Saber que fomos escolhidos por Jesus antes de
            qualquer mérito nosso tira o peso da insegurança e nos
            envia para dar fruto duradouro.`),
          questions: [
            'Como saber que Jesus escolheu você muda sua disposição para servir sem medo de falhar?',
            'Que "fruto que permanece" você deseja cultivar nesta estação da vida?',
            'Onde você precisa confiar mais na graça de quem o chamou?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Que Vos Ameis Uns aos Outros',
      text: t(`Senhor, encerramos esta semana com teu mandamento
        central: "isto vos mando: que vos ameis uns aos outros."
        Amanhã celebramos a Ascensão — o início de uma nova forma da
        tua presença entre nós. Que eu viva hoje já esse mandamento
        simples e essencial. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus reduz o mandamento final desta longa conversa a
        uma única instrução essencial — não múltiplas regras
        complexas, mas o amor mútuo como resumo de tudo o mais que
        ele ensinou.`),
      questions: [
        'Esta semana — da surpresa da inclusão dos gentios ao mandamento simples do amor — o que você mais quer levar adiante?',
        'Se tivesse que resumir sua fé em um único mandamento, como Jesus fez aqui, o que diria?',
        'Como você quer entrar na última semana da Páscoa, à luz desse mandamento essencial?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Como o Pai Me Amou, Também Eu Vos Amei',
          text: t(`Senhor Jesus, ao fechar esta semana, peço graça para
            permanecer no teu amor, assim como tu permaneceste no amor
            do Pai. Entra comigo na última semana da Páscoa guardando
            meu coração nessa fonte. Amém.`),
        },
        meditation: {
          prompt: t(`O amor com que Jesus nos ama tem a mesma medida
            do amor eterno do Pai por Ele: é desse lugar seguro que
            entramos na sétima semana da Páscoa.`),
          questions: [
            'O que mais falou ao seu coração nesta sexta semana da Páscoa?',
            'Como você pode permanecer conscientemente no amor de Jesus na próxima semana?',
            'Com que oração você entra na sétima semana da Páscoa?',
          ],
        },
      },
    },
  },
];

// Páscoa 7 — Atos 1:15-17, 21-26 · Salmo 1 · 1 João 5:9-13 · João 17:6-19
const week7: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Convinha Que Se Cumprisse a Escritura',
      text: t(`Senhor, Pedro, diante da vaga deixada por Judas,
        reconheceu: "convinha que se cumprisse a escritura." Mesmo a
        traição mais dolorosa encontrou lugar dentro do teu propósito
        maior. Que eu confie hoje que nem mesmo minha maior decepção
        escapa ao teu cuidado soberano. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro processa a traição de Judas — provavelmente a
        experiência mais dolorosa do grupo apostólico — através da
        lente da Escritura cumprida, sem minimizar a dor, mas
        situando-a dentro de um propósito maior.`),
      questions: [
        'Que traição ou decepção você carrega que ainda não conseguiu situar dentro de um propósito maior?',
        'Como a resposta de Pedro — nem negação nem desespero, mas reconhecimento de propósito — poderia orientar sua própria dor?',
        'O que significaria confiar hoje que Deus segue trabalhando mesmo através das piores traições humanas?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Um Destes Seja Feito Testemunha Conosco',
          text: t(`Senhor, em Atos 1, o critério para escolher quem
              completaria o grupo dos doze não foi prestígio, mas ter
              caminhado contigo desde o princípio para ser testemunha da
              tua ressurreição. Firma minha vida nessa fidelidade
              constante. Amém.`),
        },
        meditation: {
          prompt: t(`O testemunho apostólico nasce da convivência real
            com Jesus ao longo do tempo, não de aparição passageira.`),
          questions: [
            'O que sustenta sua fidelidade a Cristo nos dias comuns, quando não há nada de extraordinário acontecendo?',
            'Quem tem sido exemplo de constância cristã na sua caminhada?',
            'Como você pode ser uma testemunha fiel da ressurreição hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deitaram Sortes a Respeito Deles',
      text: t(`Senhor, para escolher o substituto de Judas, os
        apóstolos oraram e "deitaram sortes... e caiu a sorte sobre
        Matias." Um método que hoje pareceria estranho, mas que
        revela dependência genuína de tua orientação em decisões
        difíceis. Guia hoje minha própria decisão incerta. Amém.`),
    },
    meditation: {
      prompt: t(`O método usado pelos apóstolos — lançar sortes,
        precedido de oração explícita — reflete uma cultura diferente
        da nossa, mas revela um princípio permanente: buscar
        ativamente a orientação de Deus antes de decisões
        importantes.`),
      questions: [
        'Que decisão importante você enfrenta hoje sem ter buscado, com a mesma intencionalidade dos apóstolos, a orientação de Deus?',
        'Como você discerne a vontade de Deus em decisões onde não há resposta óbvia?',
        'O que significaria orar antes de decidir, como os apóstolos oraram antes de lançar sortes?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tu, Senhor, Conhecedor dos Corações de Todos',
          text: t(`Senhor, antes de qualquer escolha, os apóstolos se
              dirigiram a ti como "conhecedor dos corações de todos".
              Diante do que não consigo enxergar nas pessoas ou em mim
              mesmo, confio na tua sabedoria que vê por dentro. Amém.`),
        },
        meditation: {
          prompt: t(`A oração de Atos 1 reconhece o limite do olhar
            humano: só Deus conhece as motivações profundas de cada
            coração.`),
          questions: [
            'Em que decisão recente você confiou mais nas aparências do que na oração?',
            'Como saber que Deus conhece seu coração inteiro traz alívio e responsabilidade hoje?',
            'Que escolha você precisa entregar hoje ao Senhor que vê por dentro?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Como a Árvore Plantada Junto às Correntes de Águas',
      text: t(`Senhor, o salmista descreve quem medita na tua lei
        "como a árvore plantada junto às correntes de águas, a qual
        dá o seu fruto na estação própria." Não fruto forçado, mas
        fruto natural de raízes bem nutridas. Que eu esteja hoje bem
        enraizado em ti. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem da árvore enfatiza que o fruto vem
        naturalmente de estar bem plantado e nutrido, não de esforço
        direto para produzi-lo — a raiz determina o fruto, não a
        pressão externa.`),
      questions: [
        'Você tem investido mais em "produzir fruto" diretamente, ou em estar bem enraizado nas fontes certas?',
        'O que significaria, concretamente, estar "plantado junto às correntes de águas" na sua rotina de fé?',
        'Que raiz precisa de mais atenção hoje para que o fruto certo venha, na estação própria, sem forçar?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Bem-Aventurado o Varão Que Não Anda Segundo o Conselho',
          text: t(`Senhor, no Salmo 1, a felicidade verdadeira começa
              por saber onde não se assentar e onde encontrar prazer: na
              tua lei de dia e de noite. Guarda minha mente das vozes
              que esfriam minha fé. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 1 mostra que ninguém é neutro: ou somos
            moldados pelos conselhos ao redor ou pela meditação
            constante na Palavra de Deus.`),
          questions: [
            'Que vozes ou ambientes têm influenciado mais seus pensamentos ultimamente?',
            'Como reservar um momento de dia e de noite para ruminar a Palavra de Deus?',
            'Que prazer saudável você encontra hoje na comunhão com Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deus Nos Deu a Vida Eterna',
      text: t(`Senhor, João declara: "Deus nos deu a vida eterna; e
        esta vida está em seu Filho." Um dom já concedido, não apenas
        prometido para o futuro distante. Que eu viva hoje como
        alguém que já possui essa vida, não apenas espera por ela.
        Amém.`),
    },
    meditation: {
      prompt: t(`João usa o tempo verbal do passado — "deu", não
        "dará" — enfatizando que a vida eterna é posse presente do
        crente, localizada especificamente "no Filho", não em méritos
        próprios.`),
      questions: [
        'Você vive mais como alguém esperando a vida eterna no futuro, ou como quem já a possui agora, "no Filho"?',
        'Como essa posse presente muda a forma como você encara a ansiedade sobre o futuro?',
        'O que significaria viver hoje já a partir dessa certeza, não apenas na expectativa dela?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quem Tem o Filho Tem a Vida',
          text: t(`Senhor, em 1 João 5, o testemunho de Deus é direto e
              simples: "quem tem o Filho tem a vida." Livra-me de buscar
              plenitude em fórmulas complicadas quando a própria vida
              está em pertencer a Cristo. Amém.`),
        },
        meditation: {
          prompt: t(`A segurança cristã não repousa em sentimentos
            oscilantes, mas no fato objetivo de ter o Filho de Deus
            pela fé.`),
          questions: [
            'O que às vezes faz você duvidar da sua segurança em Cristo?',
            'Como a simplicidade de "quem tem o Filho tem a vida" acalma seu coração hoje?',
            'De que maneira você pode testemunhar essa vida com serenidade?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Santifica-os na Verdade',
      text: t(`Senhor Jesus, oraste pelos discípulos: "santifica-os na
        verdade, a tua palavra é a verdade." Não pedes que sejam
        removidos do mundo, mas transformados dentro dele pela
        verdade. Que a tua palavra me santifique hoje, onde quer que
        eu esteja. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus não ora pela remoção dos discípulos do mundo
        difícil onde vivem, mas pela transformação interior deles
        através da verdade — permanecer no mundo, mas
        genuinamente diferente dele.`),
      questions: [
        'Você busca mais escapar de contextos difíceis, ou ser transformado pela verdade dentro deles?',
        'Que área da sua vida precisa hoje dessa santificação específica pela Palavra?',
        'Como viver "no mundo, mas não do mundo" de forma concreta, não apenas como frase repetida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Tenham a Minha Alegria Completa',
          text: t(`Senhor Jesus, em João 17, oraste em voz alta no
              mundo para que os discípulos tivessem a tua alegria
              completa em si mesmos. Que eu ouça hoje a tua oração por
              mim e caminhe com alegria firme. Amém.`),
        },
        meditation: {
          prompt: t(`Saber que Jesus intercede por nós diante do Pai
            gera alegria completa mesmo em meio às tensões do mundo.`),
          questions: [
            'Como saber que Jesus ora por você fortalece seu ânimo hoje?',
            'Onde você precisa trocar desânimo por confiança na intercessão de Cristo?',
            'Que gesto de bondade pode expressar essa alegria hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Assim Como Tu Me Enviaste ao Mundo',
      text: t(`Senhor Jesus, oraste: "assim como tu me enviaste ao
        mundo, também eu os enviarei ao mundo." Um envio que espelha
        o teu próprio, com o mesmo propósito e urgência. Que eu
        reconheça hoje meu próprio envio, não apenas minha
        permanência passiva. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus estabelece uma continuidade direta entre sua
        própria missão e a dos discípulos — o mesmo padrão de envio,
        não uma tarefa menor ou secundária, mas participação real na
        mesma missão.`),
      questions: [
        'Você vive mais consciente de ser "enviado", com propósito específico, ou apenas de estar presente sem missão clara?',
        'Como a comparação direta com o próprio envio de Jesus muda a seriedade com que você encara sua missão?',
        'O que significaria viver hoje, concretamente, como alguém enviado, não apenas presente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Guarda-os do Mal',
          text: t(`Senhor Jesus, em João 17, não pediste ao Pai que nos
              tirasse do mundo, mas que nos guardasse do mal. Protege
              minha mente e minhas atitudes hoje nos ambientes em que
              fui enviado a servir. Amém.`),
        },
        meditation: {
          prompt: t(`A proteção pedida por Jesus não é isolamento em
            redoma, mas preservação espiritual no meio da missão
            cotidiana.`),
          questions: [
            'Em que ambiente do seu dia você mais precisa pedir que Deus o guarde do mal?',
            'Como manter o coração íntegro sem se afastar das pessoas que precisam de Cristo?',
            'Que atitude prática protege sua comunhão com Deus hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Por Eles Eu Me Santifico',
      text: t(`Senhor, encerramos toda a estação pascal com tua
        declaração final: "por eles eu me santifico, para que também
        eles sejam santificados na verdade." Amanhã celebramos
        Pentecostes — a chegada do Espírito que torna essa
        santificação realidade vivida na igreja. Prepara meu coração
        para receber. Amém.`),
    },
    meditation: {
      prompt: t(`Esta oração de Jesus, feita na véspera de sua própria
        prisão e morte, projeta diretamente para o que a igreja
        celebraria em Pentecostes — a chegada do Espírito que tornaria
        real essa santificação pedida.`),
      questions: [
        'Toda esta estação pascal — do sepulcro vazio à oração final de Jesus — o que você mais quer levar para Pentecostes?',
        'Como você se sente preparado, ou não, para receber amanhã o Espírito que a igreja celebrará?',
        'O que significaria entrar em Pentecostes já vivendo a santificação pela qual Jesus orou?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eles Não São do Mundo, Como Eu Não Sou',
          text: t(`Senhor Jesus, ao concluir o tempo pascal, firma em
              mim a identidade de quem pertence a ti e aguarda com
              expectativa o sopro renovador de Pentecostes amanhã. Amém.`),
        },
        meditation: {
          prompt: t(`Na véspera de Pentecostes, a oração sacerdotal de
            Jesus lembra que nossa identidade vem de cima, capacitada
            pelo Espírito para amar o mundo sem nos perder nele.`),
          questions: [
            'O que mais marcou sua caminhada ao longo destas sete semanas da Páscoa?',
            'De que maneira você deseja ser renovado pelo Espírito Santo neste Pentecostes?',
            'Com que oração simples você entra na celebração de amanhã?',
          ],
        },
      },
    },
  },
];

const easterB: Record<number, DevotionalSlot[]> = {
  1: week1,
  2: week2,
  3: week3,
  4: week4,
  5: week5,
  6: week6,
  7: week7,
};

export default easterB;
