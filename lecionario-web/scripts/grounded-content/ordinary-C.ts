/**
 * Tempo Comum — Ciclo C — conteúdo ancorado no RCL (leituras reais).
 *
 * Mesmo padrão de scripts/grounded-content/ordinary-A.ts e ordinary-B.ts:
 * cada semana é um array de 7 DevotionalEntry, índice = date.getDay()
 * (0 = domingo … 6 = sábado). A chave numérica é o Próprio real do RCL
 * (4 a 29) — o Ciclo C nunca precisa do Próprio 3 no intervalo
 * 2015-2045 calculado em 2026-08-16 (ver ROADMAP.md 1.2a).
 *
 * Cobertura: Ciclo C completo, Próprios 4-29 (26 semanas, 182 dias),
 * mais `trinityWeekC` pros 6 dias entre a Trindade e o 1º Próprio.
 * Escrito em 2026-08-18, já em cima do RCL corrigido — sem o processo
 * de descoberta e correção que o Ciclo A precisou (ver ROADMAP 1.2a).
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

export type DevotionalSlot =
  | DevotionalEntry
  | {
      default: DevotionalEntry;
      occurrences?: Record<number, DevotionalEntry>;
    };

function t(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Semana da Trindade — os 6 dias entre o Domingo da Santíssima
 * Trindade e o primeiro Próprio real do Tempo Comum (Trindade+1 a
 * Trindade+6, todo ano). Ancorado nas leituras do Domingo da Trindade
 * do Ciclo C: Provérbios 8:1-4, 22-31 · Salmo 8 · Romanos 5:1-5 ·
 * João 16:12-15.
 */
export const trinityWeekC: DevotionalEntry[] = [
  {
    prayer: {
      title: 'Antes de Haver Abismos',
      text: t(`Senhor, Provérbios descreve a Sabedoria clamando desde a
        eternidade: "antes de haver abismos, fui gerada... quando
        preparava os céus, aí estava eu." Tua sabedoria não é uma ideia
        tardia, um remendo depois que as coisas deram errado — ela
        estava presente desde a fundação do mundo, "como arquiteto",
        ao teu lado. Ajuda-me a confiar que há ordem e propósito por
        trás mesmo do que parece caos na minha vida hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A Sabedoria em Provérbios 8 não é abstrata — ela é
        quase uma pessoa, presente "como arquiteto" na criação do
        mundo, alegrando-se "com os filhos dos homens" antes mesmo de
        eles existirem.`),
      questions: [
        'Você costuma buscar a sabedoria de Deus como algo distante e teórico, ou como presença ativa e próxima?',
        'Que decisão você está enfrentando agora que se beneficiaria de pedir, deliberadamente, a sabedoria que "estava lá desde o princípio"?',
        'O texto diz que a Sabedoria "achava suas delícias com os filhos dos homens" — isso muda como você imagina o interesse de Deus por você?',
      ],
    },
  },
  {
    prayer: {
      title: 'Que É o Homem?',
      text: t(`Senhor, Senhor nosso, o salmista olha para os céus —
        "obra dos teus dedos, a lua e as estrelas" — e pergunta: "que
        é o homem, para que te lembres dele?" Diante da imensidão do
        que criaste, minha pequenez deveria me esmagar. Mas o salmo não
        termina em desespero: tu me coroaste "de glória e de honra".
        Ajuda-me a viver essa tensão — pequeno diante do universo,
        e ainda assim lembrado por ti. Amém.`),
    },
    meditation: {
      prompt: t(`O Salmo 8 não resolve a tensão entre a vastidão da
        criação e a atenção pessoal de Deus — ele simplesmente afirma
        as duas coisas, lado a lado, como verdade.`),
      questions: [
        'Quando você contempla algo vasto — o céu estrelado, o oceano — sua reação é de insignificância ou de assombro por ser notado mesmo assim?',
        'O salmo fala de "domínio sobre as obras" de Deus — que responsabilidade isso implica sobre como você trata o que foi confiado a você?',
        'Como equilibrar humildade genuína com a certeza de que Deus se lembra de você especificamente?',
      ],
    },
  },
  {
    prayer: {
      title: 'A Tribulação Produz Perseverança',
      text: t(`Senhor, Paulo escreve uma cadeia que soa quase absurda:
        "gloriemo-nos nas tribulações; sabendo que a tribulação produz
        a perseverança, e a perseverança a experiência, e a
        experiência a esperança." Não é que a dor seja boa em si —
        é que tu és capaz de tecer, através dela, algo que não viria
        de outra forma. Não me deixes desperdiçar o que estou
        atravessando fugindo dele antes da hora. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não diz que devemos fingir que a tribulação não
        dói — ele diz que podemos "gloriar-nos" nela por causa do que
        ela produz, uma cadeia deliberada até chegar à esperança "que
        não desaponta".`),
      questions: [
        'Existe alguma tribulação atual na sua vida em que você consegue, honestamente, começar a ver perseverança sendo formada?',
        'Qual foi uma dificuldade passada que, olhando para trás, produziu em você algo que você não trocaria?',
        'O que significa, na prática, "gloriar-se" numa tribulação sem minimizar a dor real dela?',
      ],
    },
  },
  {
    prayer: {
      title: 'O Amor de Deus Derramado',
      text: t(`Senhor, a cadeia de Paulo termina assim: "a esperança
        não desaponta, porquanto o amor de Deus está derramado em
        nossos corações pelo Espírito Santo que nos foi dado." A
        esperança cristã não é otimismo genérico — ela se apoia em
        algo concreto, já dado: o teu próprio amor, derramado, não
        apenas prometido. Que eu viva hoje a partir dessa certeza, não
        da ansiedade sobre o que ainda não aconteceu. Amém.`),
    },
    meditation: {
      prompt: t(`"Derramado" é uma palavra de abundância, não de doses
        cuidadosamente medidas — Paulo descreve o amor de Deus como
        algo já dado em excesso, não como recompensa a ser conquistada.`),
      questions: [
        'Você vive mais a partir da certeza de um amor já derramado ou da ansiedade de precisar merecê-lo?',
        'Como a presença do Espírito Santo muda a forma como você entende a esperança — ela é sentimento ou presença real?',
        'O que mudaria hoje se você tratasse o amor de Deus como algo já concedido, não como algo a conquistar?',
      ],
    },
  },
  {
    prayer: {
      title: 'Ainda Tenho Muito Que Vos Dizer',
      text: t(`Senhor Jesus, disseste aos discípulos: "ainda tenho
        muito que vos dizer; mas vós não o podeis suportar agora."
        Não me revelaste tudo de uma vez — respeitaste a capacidade
        deles de receber, prometendo o Espírito da verdade para
        guiá-los "a toda a verdade" com o tempo. Dá-me paciência com o
        que ainda não entendo, confiando que a revelação continua,
        passo a passo, e não toda de uma vez. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus reconhece explicitamente um limite na
        capacidade dos discípulos de receber verdade naquele momento —
        e promete que o Espírito continuaria o trabalho depois da sua
        partida, não de uma vez, mas ao longo do tempo.`),
      questions: [
        'Existe algo sobre Deus ou sobre sua própria vida que você sente que ainda "não pode suportar" entender completamente?',
        'Como você tem experimentado o Espírito Santo "guiando" você a mais verdade ao longo do tempo, e não de uma vez?',
        'Que paciência essa passagem pede de você em relação ao que ainda não compreende?',
      ],
    },
  },
  {
    prayer: {
      title: 'Tudo Quanto o Pai Tem É Meu',
      text: t(`Senhor, encerramos esta semana entre a Trindade e o
        Tempo Comum com tuas palavras: "tudo quanto o Pai tem é meu;
        por isso eu vos disse que ele, recebendo do que é meu, vo-lo
        anunciará." Pai, Filho e Espírito — não três fontes separadas
        de verdade, mas uma só, comunicada de formas diferentes. Que eu
        entre no Tempo Comum que se aproxima lembrando que tudo o que
        recebo de ti vem dessa unidade completa. Amém.`),
    },
    meditation: {
      prompt: t(`João 16:15 resume, numa frase curta, a doutrina da
        Trindade que celebramos este domingo: Pai, Filho e Espírito
        partilham a mesma substância e a mesma verdade, comunicada em
        movimento — do Pai, pelo Filho, através do Espírito.`),
      questions: [
        'Como esta semana sobre a Trindade mudou, mesmo que sutilmente, sua imagem de Deus?',
        'Você tende a se relacionar mais com o Pai, com o Filho ou com o Espírito? O que isso revela?',
        'O que você quer levar desta semana para os meses comuns do ano litúrgico que se aproximam?',
      ],
    },
  },
];

// Próprio 4 — 1 Reis 18:20-21, (22-29), 30-39 · Salmo 96 · Gálatas 1:1-12 · Lucas 7:1-10
const proper4: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Até Quando Coxeareis Entre Dois Pensamentos?',
        text: t(`Senhor, no Monte Carmelo Elias perguntou ao povo: "até
        quando coxeareis entre dois pensamentos? Se o Senhor é Deus,
        segui-o; mas se Baal, segui-o." Não havia neutralidade
        possível — só indecisão disfarçada. Examina hoje as áreas da
        minha vida onde tenho tentado servir a dois senhores ao mesmo
        tempo, e dá-me a coragem de Elias para escolher, de forma
        clara, a quem realmente sirvo. Amém.`),
      },
      meditation: {
        prompt: t(`O povo "não lhe respondeu nada" quando Elias fez a
        pergunta — o silêncio era, ele mesmo, uma forma de resposta:
        indecisão prolongada que só o fogo do altar resolveria.`),
        questions: [
          'Onde na sua vida você tem "coxeado entre dois pensamentos" em vez de decidir claramente?',
          'Por que a indecisão às vezes parece mais segura do que um compromisso claro, mesmo quando não é?',
          'O que seria, para você, um "altar" hoje — um lugar concreto onde colocar sua fé à prova?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Reparou o Altar Que Estava Quebrado',
          text: t(
            `Senhor, antes de pedir que o fogo caísse, Elias "reparou o altar do Senhor que estava quebrado". Muitas vezes quero respostas grandiosas sem antes restaurar a base da minha comunhão contigo. Ajuda-me a cuidar do altar hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A oração poderosa de Elias veio depois de um trabalho paciente de reconstrução: doze pedras colocadas de volta no lugar.`,
          ),
          questions: [
            'Que "pedra" do seu altar diário (oração, Palavra, comunhão) precisa ser reparada hoje?',
            'Por que a fidelidade nas bases precede as respostas visíveis de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Senhor É Deus!',
        text: t(`Senhor, quando o fogo caiu e consumiu o holocausto, a
        lenha, as pedras e até a água do rego, o povo "prostraram-se
        todos com o rosto em terra e disseram: O Senhor é Deus! O
        Senhor é Deus!" Não bastou o argumento — foi preciso a
        experiência viva do teu poder. Que eu não dependa só de
        conhecimento sobre ti, mas continue buscando te experimentar
        de verdade, hoje. Amém.`),
      },
      meditation: {
        prompt: t(`A resposta do povo — repetida duas vezes, "O Senhor
        é Deus!" — veio depois de uma demonstração concreta, não de
        um argumento teológico abstrato.`),
        questions: [
          'Você consegue lembrar de um momento em que experimentou Deus de forma tão concreta que não teve dúvida?',
          'Por que às vezes precisamos de mais do que argumentos para realmente nos convencermos de algo espiritual?',
          'Que "fogo" você gostaria de ver Deus enviar hoje, numa área de dúvida da sua vida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Este Povo Saiba Que Tu Fizeste Voltar o Seu Coração',
          text: t(
            `Senhor, Elias orou para que o fogo caísse não para exibir poder pessoal, mas "para que este povo saiba que tu, Senhor, és Deus, e que tu fizeste voltar o seu coração". Que minha fé aponte sempre para ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O objetivo final do milagre no Carmelo não era derrotar adversários, mas reconquistar o coração do povo para Deus.`,
          ),
          questions: [
            'Em que área o seu coração precisa voltar para Deus hoje?',
            'Suas orações buscam mais a sua própria glória ou que outros reconheçam quem Deus é?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Cantai ao Senhor um Cântico Novo',
        text: t(`Senhor, o salmista convoca "todos os moradores da
        terra" a "cantar ao Senhor um cântico novo" e "anunciar entre
        as nações a sua glória". Louvor não é privado — é testemunho
        público. Dá-me coragem de anunciar o que sei de ti não só nas
        minhas orações silenciosas, mas entre as pessoas ao meu redor,
        hoje. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo é explicitamente missionário — "anunciai
        entre as nações a sua glória" — o louvor a Deus não fica
        contido, ele transborda para além da comunidade de fé.`),
        questions: [
          'Seu louvor a Deus é mais privado ou você já o compartilhou publicamente, mesmo que de forma simples?',
          'O que significaria "cantar um cântico novo" — não repetir só o que sempre foi dito, mas expressar algo genuíno hoje?',
          'Quem, ao seu redor, precisa ouvir de você algo sobre a glória de Deus esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ele Vem Julgar a Terra Com Justiça',
          text: t(
            `Senhor, o salmista convida os campos e as árvores a jubilarem porque tu vens julgar o mundo com justiça e fidelidade. Que a certeza do teu governo justo traga paz ao meu coração hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Na Bíblia, a vinda de Deus para julgar é motivo de alegria para toda a criação, pois significa o fim da injustiça.`,
          ),
          questions: [
            'Saber que Deus julgará tudo com retidão traz mais temor ou alívio para você hoje?',
            'Como praticar justiça e verdade nas pequenas escolhas deste dia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Segundo os Homens',
        text: t(`Senhor, Paulo insiste, logo no início de Gálatas, que o
        evangelho que ele prega "não é segundo os homens" — não veio
        de tradição humana nem de invenção própria, mas de revelação.
        Protege-me de aceitar como verdade espiritual qualquer coisa
        só porque é popular ou conveniente. Ajuda-me a discernir o que
        realmente vem de ti. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo estava disposto a confrontar até "um anjo do
        céu" que pregasse outro evangelho — sua lealdade era à
        revelação recebida, não à autoridade ou popularidade de quem
        falava.`),
        questions: [
          'Como você distingue entre o que realmente vem de Deus e o que é apenas tradição humana confortável?',
          'Já houve um momento em que você precisou discordar de uma autoridade respeitada por causa de uma convicção mais profunda?',
          'O que te dá segurança de que aquilo em que você crê realmente "não é segundo os homens"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porventura Procuro Eu Agora o Favor dos Homens?',
          text: t(
            `Senhor, Paulo pergunta sem rodeios: "Se eu ainda estivesse procurando agradar aos homens, não seria servo de Cristo." Liberta-me da escravidão de querer agradar a todos e firma-me no teu favor. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Buscar aprovação humana a todo custo é incompatível com a liberdade de servir a Cristo com integridade.`,
          ),
          questions: [
            'Em que situação você tem cedido por medo de desagradar pessoas?',
            'O que mudaria hoje se você buscasse primeiro a aprovação de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Sou Digno',
        text: t(`Senhor Jesus, o centurião, homem de autoridade
        reconhecida, disse: "não sou digno de que entres debaixo do
        meu telhado... dize, porém, uma palavra, e seja o meu servo
        curado." Ele entendeu algo que muitos religiosos da época não
        entenderam: que a tua palavra tem poder independente da tua
        presença física. Aumenta minha fé para confiar na tua palavra
        mesmo quando não vejo evidência imediata. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus "admirou-se" da fé do centurião e declarou:
        "nem mesmo em Israel encontrei tamanha fé" — vindo de um
        estrangeiro, homem de autoridade militar romana, não de
        alguém da comunidade religiosa esperada.`),
        questions: [
          'Onde você já viu fé genuína em pessoas de quem menos esperava?',
          'O centurião confiava na palavra de Jesus sem exigir presença física — como isso desafia sua própria forma de confiar em Deus?',
          'Que "servo doente" na sua vida você precisa entregar à palavra de Jesus hoje, confiando sem precisar de prova visível primeiro?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Também Sou Homem Sujeito à Autoridade',
          text: t(
            `Senhor Jesus, o centurião reconheceu a tua autoridade porque ele mesmo vivia sob autoridade. Que eu não trate tua palavra como sugestão, mas confie no poder da tua ordem sobre toda enfermidade e caos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Entender autoridade espiritual significa saber que uma única palavra de Cristo basta para mover realidades inteiras.`,
          ),
          questions: [
            'Em que área da sua vida você precisa apenas de uma palavra de Jesus hoje?',
            'Sua postura diante de Cristo é de quem negocia ou de quem reconhece sua autoridade?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ama à Nossa Nação',
        text: t(`Senhor, os anciãos judeus intercederam pelo centurião
        dizendo que ele "é digno... porque ama à nossa nação, e ele
        mesmo nos edificou a sinagoga." A fé dele se expressava em
        ação concreta, generosa, mesmo sendo estrangeiro à comunidade
        de fé. Ajuda-me a expressar minha fé não só em palavras, mas
        em generosidade prática com quem está ao meu redor. Amém.`),
      },
      meditation: {
        prompt: t(`O centurião era romano, ocupante estrangeiro, e ainda
        assim havia construído a sinagoga local — um gesto de amor
        concreto por uma comunidade que não era originalmente a sua.`),
        questions: [
          'Você já fez algo generoso e concreto por uma comunidade que não é "a sua"?',
          'Como a generosidade prática do centurião se conecta com a fé extraordinária que Jesus elogiou nele?',
          'O que uma pessoa observando sua vida diria sobre o que você "edificou" para os outros?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Enquanto os Amigos Intercediam Por Ele',
          text: t(
            `Senhor, o centurião mandou amigos e anciãos falarem em seu favor, e depois reconheceu sua própria indignidade diante de ti. Ensina-me a caminhar com amigos que intercedem e com humildade que confia na tua graça. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A humildade do centurião aparece na forma como ele não exige atenção direta, mas confia na misericórdia de Jesus.`,
          ),
          questions: [
            'Por quem você pode interceder hoje diante de Jesus?',
            'Como equilibrar humildade pessoal e ousadia na fé?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Encontraram o Servo com Saúde',
        text: t(`Senhor, encerramos esta semana com a simplicidade do
        final da história: os enviados "voltando para casa...
        encontraram o servo com saúde." Nenhum drama adicional — só a
        palavra de Jesus, cumprida. Que eu confie que às vezes a
        resposta às minhas orações será exatamente assim: simples,
        real, sem necessidade de mais explicação. Amém.`),
      },
      meditation: {
        prompt: t(`O relato termina sem cerimônia — não há descrição
        do momento exato da cura, só a constatação factual de que ela
        aconteceu, exatamente como a palavra de Jesus havia prometido.`),
        questions: [
          'Você já recebeu uma resposta de oração de forma simples, sem drama, e quase deixou passar despercebida?',
          'Por que às vezes esperamos que respostas de Deus venham acompanhadas de sinais dramáticos?',
          'O que essa semana sobre fé — de Elias no Carmelo ao centurião — te ensinou sobre confiar na palavra de Deus mesmo sem ver o processo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Altar Reparado, Palavra Confiada',
          text: t(
            `Senhor, ao fechar esta semana, levo comigo o exemplo de Elias que reparou o altar e do centurião que confiou na tua palavra. Guia meus passos na próxima semana com decisão clara e fé simples. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Decisão clara diante de Deus e confiança simples na palavra de Cristo abrem a caminhada do Tempo Comum.`,
          ),
          questions: [
            'Qual decisão clara você quer manter na próxima semana?',
            'Onde você precisa confiar mais na palavra de Jesus sem exigir sinais visíveis?',
          ],
        },
      },
    },
  },
];

// Próprio 5 — 1 Reis 17:8-16, (17-24) · Salmo 146 · Gálatas 1:11-24 · Lucas 7:11-17
const proper5: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'A Farinha da Panela Não se Acabou',
        text: t(`Senhor, pediste a uma viúva estrangeira, prestes a
        preparar sua última refeição antes de morrer de fome, que
        primeiro fizesse um bolo para o teu profeta. Foi um pedido
        absurdo — e ela obedeceu mesmo assim. "A farinha da panela não
        se acabou, e o azeite da botija não faltou." Ensina-me a
        confiar na tua provisão mesmo quando o que pedes parece
        contrário à lógica da escassez que sinto. Amém.`),
      },
      meditation: {
        prompt: t(`A viúva de Sarepta não era israelita — era
        estrangeira, numa terra de fome, e Elias pede a ela o que
        parecia impossível: dar antes de garantir o próprio sustento.`),
        questions: [
          'Já houve um momento em que Deus pediu de você algo que parecia contrário à sua lógica de escassez?',
          'Como você reage quando é chamado a dar generosamente antes de ter certeza de que sobrará o suficiente para você?',
          'O milagre aqui não foi instantâneo, mas contínuo — "a farinha não se acabou" dia após dia. Onde você precisa dessa provisão diária, não de uma solução única?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Temas; Vai, Faze Conforme a Tua Palavra',
          text: t(
            `Senhor, antes de prometer a provisão, Elias disse à viúva: "Não temas." O medo da falta costuma paralisar minha generosidade. Liberta-me do medo da escassez para que eu dê o primeiro passo em obediência. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A ordem "não temas" precede a promessa de que a farinha não faltará; a fé age antes de ver o estoque cheio.`,
          ),
          questions: [
            'Que medo de faltar tem travado sua generosidade hoje?',
            'Qual pequeno passo de confiança você pode dar mesmo sem garantias completas?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vieste Aqui para Trazer à Memória o Meu Pecado?',
        text: t(`Senhor, quando o filho da viúva adoeceu e morreu, a
        primeira reação dela foi de acusação: "que tenho eu contigo,
        homem de Deus? Vieste aqui para trazer à memória o meu
        pecado?" A dor faz com que até quem já viu tua provisão
        duvide da tua bondade. Não me condenes quando, na dor, minhas
        primeiras palavras também soam como acusação em vez de
        confiança. Amém.`),
      },
      meditation: {
        prompt: t(`A mesma mulher que havia experimentado o milagre
        diário da farinha reage à morte do filho com suspeita e
        acusação — provisão passada nem sempre impede desespero
        presente.`),
        questions: [
          'Por que experiências passadas de fidelidade de Deus às vezes não bastam para sustentar a fé diante de uma nova crise?',
          'Você já reagiu a uma dor recente atribuindo culpa a Deus, mesmo tendo visto sua bondade antes?',
          'O que significaria, para você, trazer sua dor honestamente a Deus, como a viúva fez, em vez de escondê-la?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Palavra do Senhor na Tua Boca É Verdade',
          text: t(
            `Senhor, depois de ver o filho devolvido à vida, a viúva declarou: "Nisto conheço agora que tu és homem de Deus, e que a palavra do Senhor na tua boca é verdade." Firma minha fé na tua Palavra mesmo quando não entendo o caminho. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A crise profunda levou a viúva de Sarepta de uma fé hesitante para a confissão convicta de que a palavra de Deus é verdadeira.`,
          ),
          questions: [
            'Como uma provação difícil já aprofundou sua convicção na verdade de Deus?',
            'Em que área você precisa confiar hoje que a Palavra de Deus é verdade?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Senhor Guarda os Estrangeiros',
        text: t(`Senhor, o salmista canta que tu "guardas os
        estrangeiros" e "sustentas o órfão e a viúva" — os mais
        vulneráveis da sociedade antiga são, especificamente, objeto
        do teu cuidado. Que eu não trate essas palavras como poesia
        distante, mas como convite a cuidar de quem está à margem ao
        meu redor, do jeito que tu cuidas. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo lista categorias específicas de
        vulnerabilidade — estrangeiro, órfão, viúva — como objeto
        direto e nomeado do cuidado de Deus, não de uma bondade
        genérica e abstrata.`),
        questions: [
          'Quem, na sua comunidade hoje, ocupa o lugar do "estrangeiro, órfão ou viúva" — vulnerável e à margem?',
          'Como sua vida prática reflete (ou não) esse cuidado específico que o salmo atribui a Deus?',
          'O salmo diz que Deus "solta os presos" e "levanta os abatidos" — que área da sua vida precisa dessa libertação hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Abre os Olhos aos Cegos',
          text: t(
            `Senhor, o salmo celebra que tu abres os olhos aos cegos e levantas os abatidos. Abre meus olhos hoje para enxergar quem está abatido perto de mim e precisa de uma mão estendida. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Enxergar a vulnerabilidade ao redor é parte da cura que Deus opera em nossos olhos.`,
          ),
          questions: [
            'Quem perto de você está abatido hoje e precisa de uma palavra ou gesto de apoio?',
            'Como você pode ser resposta à oração de alguém nesta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Recebi de Homem Algum',
        text: t(`Senhor, Paulo conta sua própria história de conversão —
        de perseguidor violento da igreja a apóstolo — insistindo que
        "não recebi de homem algum, nem me foi ensinado; mas o recebi
        por revelação de Jesus Cristo." Tu podes transformar até quem
        parece o candidato menos provável. Não permita que eu duvide
        do teu poder de mudar alguém — inclusive a mim mesmo. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não esconde seu passado como perseguidor — "eu
        perseguia sobremaneira a igreja de Deus, e a assolava" — ele
        usa essa história explicitamente como testemunho do poder
        transformador de Deus.`),
        questions: [
          'Existe algo do seu passado que você esconde em vez de usar como testemunho de como Deus te transformou?',
          'Você já subestimou a possibilidade de mudança genuína em alguém, baseado no histórico dessa pessoa?',
          'Paulo atribui sua transformação inteiramente à graça, não ao próprio mérito. Como isso muda a forma como você vê sua própria história?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Glorificavam a Deus a Meu Respeito',
          text: t(
            `Senhor, as igrejas da Judeia, ouvindo que o antigo perseguidor agora anunciava a fé, "glorificavam a Deus a meu respeito". Que a minha transformação aponte para a tua graça, não para mim. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O verdadeiro testemunho não chama atenção para o nosso passado, mas leva outros a glorificar a Deus pela mudança.`,
          ),
          questions: [
            'O que na sua vida hoje leva as pessoas a glorificarem a Deus?',
            'Por quem você pode orar hoje crendo no mesmo poder transformador?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Moço, a Ti Digo: Levanta-te',
        text: t(`Senhor Jesus, ao encontrar o cortejo fúnebre de um
        jovem, filho único de uma viúva, "encheu-se de compaixão por
        ela" antes de qualquer pedido. Não foi a fé dela que provocou
        o milagre — foi a tua compaixão espontânea diante do
        sofrimento. Que eu confie que tu vês minha dor mesmo quando eu
        não tenho forças para pedir nada. Amém.`),
      },
      meditation: {
        prompt: t(`Diferente de outros milagres do evangelho, ninguém
        pediu nada a Jesus aqui — ele viu o cortejo, teve compaixão
        por iniciativa própria, e agiu antes de qualquer súplica.`),
        questions: [
          'Você tende a achar que precisa "merecer" ou "pedir corretamente" a atenção de Deus antes que ele aja?',
          'Como a compaixão espontânea de Jesus, sem pedido prévio, muda sua imagem de como Deus se relaciona com você na dor?',
          'Que "cortejo fúnebre" — perda, luto, desistência — na sua vida você gostaria que Jesus interrompesse hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Chores',
          text: t(
            `Senhor Jesus, antes de tocar o esquife, disseste à mãe enlutada: "Não chores." Tua compaixão não é fria nem distante; ela se aproxima da lágrima humana com poder para consolar e restaurar. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus não ignora o choro da viúva; ele se aproxima com ternura antes mesmo de ordenar que o jovem se levante.`,
          ),
          questions: [
            'Que tristeza sua precisa ouvir hoje o consolo próximo de Jesus?',
            'Como você pode consolar alguém que chora esta semana sem usar frases prontas?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Deus Visitou o Seu Povo',
        text: t(`Senhor, diante do milagre, a multidão glorificou a Deus
        dizendo: "um grande profeta se levantou entre nós" e "Deus
        visitou o seu povo." Eles reconheceram, corretamente, que algo
        divino estava presente naquele momento comum. Ajuda-me a
        reconhecer tua visita nos momentos ordinários da minha semana,
        não só nos extraordinários. Amém.`),
      },
      meditation: {
        prompt: t(`A palavra usada — "visitou" — carrega peso teológico:
        é a mesma linguagem usada para descrever Deus intervindo
        diretamente na história do seu povo, não apenas observando de
        longe.`),
        questions: [
          'Onde você reconheceu, recentemente, que Deus "visitou" uma situação comum da sua vida?',
          'O que significa viver atento o suficiente para perceber essas visitas, em vez de deixá-las passar despercebidas?',
          'Como a fama desse milagre "se espalhou por toda a Judéia" — de que forma sua própria experiência de Deus poderia encorajar outros?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deu-o à Sua Mãe',
          text: t(
            `Senhor Jesus, depois de levantar o jovem, tu "o deste à sua mãe". Tua graça não apenas devolve vida, mas restaura laços de família e amparo. Cuida hoje dos vínculos da minha casa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Em uma sociedade sem previdência, devolver o filho único à viúva era também devolver-lhe futuro, amparo e comunidade.`,
          ),
          questions: [
            'Que vínculo familiar ou comunitário precisa de restauração e cuidado hoje?',
            'Como você pode ser apoio prático para alguém que se sente desamparado?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Guarda a Verdade para Sempre',
        text: t(`Senhor, encerramos a semana com a promessa do salmo: "o
        Senhor reinará para sempre... o Senhor guarda a verdade para
        sempre." Da viúva de Sarepta à viúva de Naim, tua fidelidade
        atravessa gerações — o mesmo Deus que multiplicou a farinha é
        quem ressuscitou o jovem. Que eu leve essa confiança para a
        semana que vem: tu não mudas, mesmo quando minhas
        circunstâncias mudam. Amém.`),
      },
      meditation: {
        prompt: t(`As duas histórias desta semana — a viúva de Sarepta
        e a viúva de Naim — são separadas por séculos, mas revelam o
        mesmo caráter de Deus: atenção específica aos mais
        vulneráveis, mesmo quando parece tarde demais.`),
        questions: [
          'Que padrão você percebe conectando as duas histórias de viúvas desta semana?',
          'Em que área da sua vida você precisa lembrar que "o Senhor guarda a verdade para sempre" — que ele não muda mesmo quando tudo ao redor muda?',
          'O que você quer levar desta semana sobre provisão e compaixão para os dias comuns que vêm pela frente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Compaixão Que Visita e Sustenta',
          text: t(
            `Senhor, ao fechar a semana, agradeço porque tua provisão sustenta na escassez e tua compaixão visita no luto. Que eu entre na próxima semana com olhos abertos para servir aos vulneráveis. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A semana mostrou que Deus cuida tanto do pão diário quanto da dor mais profunda, chamando-nos à mesma compaixão.`,
          ),
          questions: [
            'Onde você percebeu a provisão ou compaixão de Deus nesta semana?',
            'Qual gesto de cuidado você quer levar para a semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 6 — 1 Reis 21:1-10, (11-14), 15-21a · Salmo 5:1-8 · Gálatas 2:15-21 · Lucas 7:36-8:3
const proper6: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Guarde-me o Senhor de Que Eu Te Dê a Herança',
        text: t(`Senhor, quando Acabe pediu a vinha de Nabote — herança
        de família — ele recusou: "guarde-me o Senhor de que eu te dê
        a herança de meus pais." Havia coisas que Nabote não estava
        disposto a negociar, mesmo diante da pressão de um rei.
        Mostra-me quais são as "heranças" da minha fé que não devo
        negociar por conveniência ou pressão, seja qual for a
        oferta. Amém.`),
      },
      meditation: {
        prompt: t(`Nabote tinha todo motivo prático para aceitar a
        oferta generosa de Acabe — e recusou por princípio, por
        fidelidade a algo maior do que ganho imediato.`),
        questions: [
          'Existe algo na sua vida que você recusaria negociar, mesmo diante de uma oferta vantajosa?',
          'De onde vem essa firmeza — de convicção genuína ou de teimosia? Como diferenciar as duas?',
          'Que pressão você está sentindo hoje para abrir mão de algo que deveria manter?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Acabe Deitou-se Sobre a Sua Cama, Desgostoso',
          text: t(
            `Senhor, mesmo tendo um reino inteiro, Acabe ficou amuado por não conseguir a pequena vinha do vizinho. Guarda-me da cobiça infantil que me impede de agradecer pelo que já me deste. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A cobiça faz o coração esquecer todas as bênçãos já recebidas e fixar-se apenas no único item que pertence ao outro.`,
          ),
          questions: [
            'O que você já possui hoje pelo qual ainda não agradeceu por estar olhando para o que falta?',
            'Como cultivar contentamento diante das comparações do dia a dia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Governas Tu Agora?',
        text: t(`Senhor, diante da recusa de Nabote, Jezabel perguntou
        com desprezo: "governas tu agora no reino de Israel?" — e
        depois orquestrou um julgamento falso para matar o homem
        inocente e tomar a vinha. O poder usado sem freio se torna
        instrumento de injustiça. Guarda meu coração de usar qualquer
        autoridade que tenho — em casa, no trabalho — para atropelar
        quem tem menos poder do que eu. Amém.`),
      },
      meditation: {
        prompt: t(`A resposta de Jezabel revela uma visão de poder sem
        limites — "eu te darei a vinha" — que trata a lei e a justiça
        como obstáculos a serem contornados, não respeitados.`),
        questions: [
          'Você já viu — ou exerceu — poder de forma que atropelou a justiça devida a alguém mais vulnerável?',
          'O que protege você de se tornar alguém que usa autoridade sem freio, como Jezabel?',
          'Como a história de Nabote te desafia a defender quem está sendo injustiçado, mesmo quando é arriscado?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Viste Como Acabe Se Humilha Perante Mim?',
          text: t(
            `Senhor, quando Elias confrontou Acabe, o rei rasgou as vestes e se humilhou, e tu adiaste o juízo. Obrigado porque a tua misericórdia responde até ao arrependimento tardio de quem antes errou muito. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Mesmo diante de um pecado grave, Deus observa com atenção quando o coração humano se humilha diante da verdade.`,
          ),
          questions: [
            'Há algum erro que você precisa reconhecer com humildade hoje, sem adiamento?',
            'Como a paciência de Deus com Acabe te ensina a não desistir de ninguém?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Pela Manhã Te Apresento a Minha Oração',
        text: t(`Senhor, o salmista descreve um ritmo: "pela manhã ouves
        a minha voz... pela manhã te apresento a minha oração, e
        vigio." Não é oração ocasional, é hábito diário, alerta,
        expectante. Ensina-me essa disciplina — não apenas orar quando
        a crise chega, mas cultivar o hábito diário de me apresentar
        diante de ti antes que o dia comece. Amém.`),
      },
      meditation: {
        prompt: t(`"Vigio" sugere expectativa ativa — o salmista não só
        ora e segue em frente, mas fica alerta, observando como Deus
        responderá.`),
        questions: [
          'Como é o seu ritmo atual de oração — reativo, só em crises, ou disciplinado, diário?',
          'O que significaria "vigiar" depois de orar — permanecer atento à resposta de Deus, em vez de seguir sem esperar nada?',
          'Que mudança prática, ainda que pequena, ajudaria você a criar um hábito matinal de oração?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Guia-me na Tua Justiça',
          text: t(
            `Senhor, o salmista pede: "Guia-me, Senhor, na tua justiça, por causa dos meus inimigos; endireita diante de mim o teu caminho." Não confio na minha própria bússola; dirige meus passos hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Orar pela manhã é pedir direção clara antes que as pressões do dia escolham o caminho por nós.`,
          ),
          questions: [
            'Qual decisão de hoje precisa mais da direção justa de Deus?',
            'O que significa andar no caminho endireitado por Deus no seu trabalho ou família?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Já Estou Crucificado com Cristo',
        text: t(`Senhor, Paulo declara algo radical: "já estou
        crucificado com Cristo; e vivo, não mais eu, mas Cristo vive
        em mim." Não é apenas melhoria moral — é morte e vida nova. Eu
        confesso que muitas vezes tento reformar o "eu" antigo em vez
        de reconhecer que ele precisa morrer para que tu vivas em mim
        de verdade. Ensina-me essa entrega mais profunda. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não fala de autoaperfeiçoamento gradual, mas de
        uma identidade inteiramente nova — "não mais eu, mas Cristo
        vive em mim" — uma substituição, não uma reforma.`),
        questions: [
          'Você tende a buscar melhorar seu "eu antigo" ou a reconhecer que ele precisa, de fato, morrer?',
          'O que significaria, na prática hoje, viver "não mais eu, mas Cristo em mim"?',
          'Que área da sua vida você ainda tenta controlar em vez de entregar a essa nova identidade?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Filho de Deus Me Amou e Se Entregou Por Mim',
          text: t(
            `Senhor Jesus, a minha fé não se apoia em méritos da lei, mas no Filho de Deus, "que me amou e se entregou a si mesmo por mim". Que essa certeza pessoal aqueça meu coração hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Paulo torna a cruz profundamente pessoal: Cristo não morreu apenas por uma multidão anônima, mas por mim.`,
          ),
          questions: [
            'Como lembrar que Cristo se entregou pessoalmente por você muda sua forma de enfrentar o dia?',
            'Onde você ainda tenta merecer o amor que já foi dado na cruz?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Perdoados os Seus Pecados',
        text: t(`Senhor Jesus, uma mulher conhecida como pecadora
        entrou na casa de um fariseu, chorou aos teus pés, e os
        enxugou com os cabelos. Enquanto o anfitrião te julgava por
        permitir isso, tu disseste a ela: "perdoados são os teus
        pecados... vai-te em paz." Tu vês além da reputação que os
        outros me atribuem — vês o coração que se aproxima de ti com
        humildade. Recebe-me como recebeste ela. Amém.`),
      },
      meditation: {
        prompt: t(`O fariseu julga tanto a mulher quanto a Jesus por
        aceitar a atenção dela — mas Jesus contrasta a hospitalidade
        fria do anfitrião com a devoção extravagante da mulher: "a
        quem pouco é perdoado, pouco ama".`),
        questions: [
          'Você já foi, como o fariseu, mais rápido em julgar do que em reconhecer devoção genuína em alguém?',
          'O que a atitude da mulher — vulnerável, extravagante, sem se importar com a opinião alheia — ensina sobre gratidão real?',
          'Existe alguma reputação (própria ou de outra pessoa) que está impedindo você de reconhecer graça acontecendo diante de você?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Tua Fé Te Salvou; Vai-te em Paz',
          text: t(
            `Senhor Jesus, diante de uma mesa cheia de olhares críticos, tu despediste aquela mulher em paz. Quando o peso do julgamento alheio tentar me paralisar, firma-me na paz do teu perdão. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A última palavra sobre quem se aproxima de Jesus com arrependimento não é a opinião da sala, mas a paz pronunciada por ele.`,
          ),
          questions: [
            'De que olhar crítico você precisa se libertar hoje para viver na paz de Cristo?',
            'Como acolher sem julgamento alguém que busca recomeçar na fé?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Quem Pouco É Perdoado',
        text: t(`Senhor, disseste ao fariseu que "aquele a quem pouco é
        perdoado, pouco ama." Não é que a mulher tivesse pecado mais
        do que o fariseu — é que ela reconhecia sua necessidade de
        perdão, enquanto ele não. Livra-me da cegueira espiritual que
        vem de me achar já suficientemente justo. Ajuda-me a
        reconhecer o quanto preciso da tua graça, todos os dias. Amém.`),
      },
      meditation: {
        prompt: t(`A parábola de Jesus (dois devedores, um com dívida
        maior) não compara quantidade de pecado, mas consciência dele
        — o fariseu não amava menos porque pecava menos, mas porque
        não reconhecia sua própria dívida.`),
        questions: [
          'Você se identifica mais com a mulher, consciente de sua necessidade, ou com o fariseu, seguro da própria retidão?',
          'Como a autopercepção de "já ser bom o suficiente" pode, paradoxalmente, te afastar de amar mais a Deus?',
          'O que ajudaria você a reconhecer, com mais honestidade, o tamanho da graça que já recebeu?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Tendo Eles Com Que Pagar, Perdoou a Ambos',
          text: t(
            `Senhor Jesus, na parábola dos dois devedores, nenhum dos dois tinha como pagar a dívida, e o credor perdoou a ambos. Que eu nunca me esqueça de que vivo inteiramente da tua graça gratuita. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Tanto a dívida grande quanto a pequena são impagáveis sem a misericórdia gratuita do credor.`,
          ),
          questions: [
            'Onde você tem esquecido que tudo o que tem diante de Deus é graça?',
            'A quem você pode estender perdão gratuito hoje, lembrando do que já foi perdoado a você?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Mulheres Que o Serviam com os Seus Bens',
        text: t(`Senhor, encerramos a semana com uma nota breve mas
        importante: mulheres como Maria Madalena, Joana e Suzana
        "serviam com os seus bens" o teu ministério e o dos discípulos.
        Elas eram parte essencial, ainda que menos visível, da tua
        obra. Que eu valorize o serviço discreto — de recursos, tempo,
        apoio — tanto quanto valorizo o que é público e visível. Amém.`),
      },
      meditation: {
        prompt: t(`O texto nomeia essas mulheres especificamente e
        registra seu papel concreto de sustento financeiro e prático
        — um detalhe que facilmente passaria despercebido, mas que
        Lucas fez questão de preservar.`),
        questions: [
          'Que forma de serviço discreto — financeiro, prático, nos bastidores — você tem oferecido ou poderia oferecer?',
          'Você tende a valorizar mais o serviço visível do que o serviço "dos bastidores"? Por quê?',
          'O que esta semana — da vinha de Nabote à mulher perdoada às discípulas que serviam — te ensinou sobre integridade e graça?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Gratidão Que Se Torna Serviço',
          text: t(
            `Senhor, ao encerrar a semana, agradeço pela graça que perdoa, pela cruz que renova nossa identidade e pelo exemplo das discípulas que serviam com alegria. Guia meus passos na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quem foi muito perdoado ama muito, e esse amor se traduz em serviço generoso e discreto no dia a dia.`,
          ),
          questions: [
            'O que mais despertou gratidão em você nesta semana?',
            'Como você quer servir de forma prática na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 7 — 1 Reis 19:1-4, (5-7), 8-15a · Salmo 42, 43 · Gálatas 3:23-29 · Lucas 8:26-39
const proper7: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Já Basta, Ó Senhor',
        text: t(`Senhor, depois da grande vitória no Carmelo, Elias fugiu
        de Jezabel e, exausto, pediu para morrer: "já basta, ó Senhor;
        toma agora a minha vida." O ápice espiritual foi seguido de
        colapso emocional profundo. Não me deixes pensar que
        experiências fortes de fé me tornam imune ao esgotamento e ao
        desespero — e não me deixes esconder isso de ti quando
        acontecer. Amém.`),
      },
      meditation: {
        prompt: t(`Elias, que acabara de ver fogo cair do céu diante de
        todo o povo, entra em colapso poucos versículos depois — a
        Bíblia não esconde a fragilidade emocional nem dos maiores
        profetas.`),
        questions: [
          'Você já experimentou um colapso emocional logo depois de um momento de vitória ou grande esforço espiritual?',
          'Por que às vezes é depois do triunfo, não durante a crise, que a exaustão finalmente aparece?',
          'O que significa para você que a Bíblia registra o desespero de Elias sem julgá-lo por isso?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Só Fiquei, e Buscam a Minha Vida',
          text: t(
            `Senhor, no cansaço extremo, Elias achou que estava completamente sozinho. Quando o esgotamento distorcer minha visão e me fizer sentir isolado, lembra-me dos sete mil que tu ainda preservas. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A exaustão estreita a percepção e faz parecer que estamos sozinhos, mesmo quando Deus continua sustentando muitos outros.`,
          ),
          questions: [
            'Em que momentos de cansaço você costuma sentir que está carregando tudo sozinho?',
            'Quem Deus já colocou ao seu lado que você talvez tenha esquecido de agradecer?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Levantou-se, Comeu e Bebeu',
        text: t(`Senhor, antes de qualquer palavra de correção ou
        chamado, respondeste ao desespero de Elias com um anjo
        trazendo pão e água, e a instrução simples: "levanta-te e
        come." O cuidado com o corpo veio antes do cuidado com a
        alma. Ensina-me a não desprezar as necessidades básicas — sono,
        comida, descanso — como parte legítima de como cuidas de
        mim. Amém.`),
      },
      meditation: {
        prompt: t(`Deus não repreende Elias por seu desespero nem exige
        que ele "supere" espiritualmente antes de comer — a resposta
        divina começa com cuidado físico básico, repetido duas vezes.`),
        questions: [
          'Você tende a tratar suas necessidades físicas — sono, alimentação, descanso — como secundárias diante de crises espirituais ou emocionais?',
          'Como essa passagem desafia a ideia de que "força espiritual" significa ignorar limites do corpo?',
          'Que forma concreta de autocuidado você está negligenciando enquanto tenta lidar com algo maior?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porque Mui Comprido Te Será o Caminho',
          text: t(
            `Senhor, o anjo tocou Elias pela segunda vez dizendo que o caminho seria longo demais para ele sem alimento. Obrigado porque tu nos preparas hoje para caminhadas que ainda nem começamos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O descanso e o sustento que Deus dá hoje não são perda de tempo; são preparo para a próxima etapa da jornada.`,
          ),
          questions: [
            'Você tem respeitado o tempo de preparo antes de assumir novas demandas?',
            'De que descanso simples seu corpo e mente precisam hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Uma Voz Mansa e Delicada',
        text: t(`Senhor, no Horebe, não estavas no vento forte, nem no
        terremoto, nem no fogo — mas numa "voz mansa e delicada".
        Elias esperava uma manifestação dramática do teu poder, e a
        encontrou, em vez disso, no sussurro. Ensina-me a procurar tua
        voz não só nos eventos grandiosos, mas no silêncio quieto onde
        realmente costumas falar. Amém.`),
      },
      meditation: {
        prompt: t(`A sequência é deliberada: vento, terremoto, fogo —
        cada um um símbolo tradicional de teofania — e o Senhor não
        está em nenhum deles. Ele está na quietude que vem depois.`),
        questions: [
          'Você já esperou por uma resposta dramática de Deus e a encontrou, em vez disso, numa quietude sutil?',
          'O que dificulta ouvir a "voz mansa e delicada" no meio do barulho da sua vida?',
          'Que espaço de silêncio você poderia criar esta semana para simplesmente escutar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Que Fazes Aqui, Elias?',
          text: t(
            `Senhor, na caverna, não chegaste com condenação, mas com uma pergunta simples: "Que fazes aqui, Elias?" Ajuda-me a responder com honestidade quando sondas o lugar onde me escondi. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A pergunta de Deus convida Elias a sair da caverna do medo e retomar o propósito com direção renovada.`,
          ),
          questions: [
            'De que responsabilidade ou chamado você tem se escondido ultimamente?',
            'O que você responderia hoje se Deus perguntasse: "O que você está fazendo aí?"',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Há Judeu Nem Grego',
        text: t(`Senhor, Paulo escreve que em Cristo "não há judeu nem
        grego; não há escravo nem livre; não há homem nem mulher;
        porque todos vós sois um em Cristo Jesus." As categorias que
        dividiam profundamente o mundo antigo — e ainda dividem o
        nosso — são superadas pela unidade que tu criaste. Examina meu
        coração por qualquer divisão que eu ainda cultivo contrária a
        essa unidade. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo escolhe deliberadamente as três divisões mais
        profundas e enraizadas de sua época — étnica, social, de
        gênero — e declara que todas são superadas "em Cristo Jesus".`),
        questions: [
          'Que divisões — de classe, etnia, gênero, ou outras — você ainda carrega, mesmo que sutilmente, dentro da comunidade de fé?',
          'Como a unidade que Paulo descreve deveria mudar a forma como sua igreja ou comunidade trata diferenças?',
          'O que significa, na prática, tratar alguém muito diferente de você como igualmente "um em Cristo"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Revestidos de Cristo Pelo Batismo',
          text: t(
            `Senhor, Paulo lembra que todos os que fomos batizados em Cristo de Cristo nos revestimos. Que a minha identidade mais profunda não venha de rótulos humanos, mas de pertencer a ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Estar revestido de Cristo significa que nossa dignidade e comunhão vêm dele, não de status social ou origem.`,
          ),
          questions: [
            'Qual rótulo humano tem definido demais a forma como você se vê ou vê os outros?',
            'Como viver hoje a partir da identidade de quem foi revestido de Cristo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Legião',
        text: t(`Senhor Jesus, ao homem endemoninhado que vivia entre os
        sepulcros perguntaste: "qual é o teu nome?" — e a resposta foi
        "Legião", revelando a fragmentação profunda daquela pessoa.
        Tu não temeste se aproximar do que a sociedade havia rejeitado
        e acorrentado. Aproxima-te também das partes fragmentadas de
        mim que tenho medo de nomear. Amém.`),
      },
      meditation: {
        prompt: t(`O homem vivia "nos sepulcros", acorrentado, isolado —
        exatamente o tipo de pessoa que a comunidade preferia manter
        à distância. Jesus vai diretamente até ele, sem hesitação.`),
        questions: [
          'Existe alguma parte fragmentada ou "acorrentada" de você que você evita nomear, mesmo diante de Deus?',
          'Você tende a se afastar de pessoas visivelmente sofrendo, como a comunidade fazia com esse homem, ou a se aproximar como Jesus fez?',
          'O que significaria, para você, deixar Jesus perguntar diretamente: "qual é o teu nome" — sobre o que está te fragmentando?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Que Tenho Eu Contigo, Jesus, Filho do Deus Altíssimo?',
          text: t(
            `Senhor Jesus, até os poderes das trevas reconheceram tua autoridade absoluta. Quando a minha mente estiver agitada e dividida, firma-me na certeza de que nada foge ao teu domínio. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A presença de Jesus impõe ordem onde havia tormento, mostrando que nenhuma opressão resiste à sua palavra.`,
          ),
          questions: [
            'Onde você precisa convidar a autoridade pacífica de Jesus hoje?',
            'Como a certeza do senhorio de Cristo acalma seus temores?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vestido e em Perfeito Juízo',
        text: t(`Senhor, depois da libertação, encontraram o homem
        "sentado aos pés de Jesus, vestido e em perfeito juízo" — uma
        transformação tão completa que assustou a multidão. Restauras
        não apenas de forma parcial, mas de forma integral: mente,
        corpo, dignidade. Continua essa obra de restauração completa
        em mim, mesmo quando o processo é lento. Amém.`),
      },
      meditation: {
        prompt: t(`A reação da multidão é medo, não alegria — a
        transformação foi tão radical que ela perturbou expectativas,
        mesmo sendo boa.`),
        questions: [
          'Você já viu uma transformação tão radical em alguém — ou em si mesmo — que gerou desconforto em vez de celebração ao redor?',
          'O que significa, para você, restauração "completa" — mente, corpo e dignidade — em vez de apenas alívio parcial?',
          'Por que o medo às vezes é a primeira reação humana diante de uma obra genuína de Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sentado aos Pés de Jesus',
          text: t(
            `Senhor Jesus, antes de ser enviado de volta para casa, o homem liberto estava "sentado aos pés de Jesus", aprendendo contigo. Ensina-me a priorizar esse lugar de discípulo antes de sair correndo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Sentar-se aos pés de Jesus é a postura do discípulo que recebe paz e instrução antes de testemunhar.`,
          ),
          questions: [
            'Você tem dedicado tempo para sentar-se aos pés de Jesus antes de agir?',
            'O que Jesus está te ensinando neste momento de quietude?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Anuncia Quão Grandes Coisas Deus Te Fez',
        text: t(`Senhor, encerramos a semana com teu pedido ao homem
        liberto: em vez de te seguir fisicamente, ele deveria voltar
        para casa e "anunciar quão grandes coisas Deus te fez." Nem
        toda vocação é sair — algumas são ficar e testemunhar onde já
        se está. Mostra-me onde já estou e o que já fizeste em mim,
        para que eu possa contar disso hoje mesmo. Amém.`),
      },
      meditation: {
        prompt: t(`Diferente de outros que Jesus chama para segui-lo, a
        este homem ele dá instrução oposta: voltar para casa e
        testemunhar ali mesmo, na comunidade que antes o temia.`),
        questions: [
          'Você já sentiu vontade de "sair" — mudar de contexto — quando na verdade sua vocação era testemunhar exatamente onde já está?',
          'O que "grandes coisas" Deus já fez em você que você ainda não contou a ninguém?',
          'Esta semana — de Elias no Horebe ao homem liberto em Gerasa — o que te ensinou sobre a forma como Deus se aproxima do sofrimento humano?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Da Caverna ao Testemunho em Casa',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque cuidas do corpo exausto como cuidaste de Elias e restauras a dignidade como fizeste em Gerasa. Guia meus passos na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus cuida da exaustão na caverna e envia de volta ao lar quem foi restaurado, para que a graça alcance os de perto.`,
          ),
          questions: [
            'Onde você sentiu o cuidado restaurador de Deus nesta semana?',
            'A quem na sua casa ou vizinhança você pode testemunhar da bondade de Deus na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 8 — 2 Reis 2:1-2, 6-14 · Salmo 77:1-2, 11-20 · Gálatas 5:1, 13-25 · Lucas 9:51-62
// Próprio 8 — 2 Reis 2:1-2, 6-14 · Salmo 77:1-2, 11-20 · Gálatas 5:1, 13-25 · Lucas 9:51-62
const proper8: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Não Te Deixarei',
        text: t(`Senhor, três vezes Elias disse a Eliseu para ficar para
        trás, e três vezes Eliseu respondeu: "vive o Senhor, e vive a
        tua alma, que não te deixarei." Sua lealdade não vacilou,
        mesmo sem saber exatamente o que viria. Ensina-me esse tipo de
        perseverança discipular — continuar seguindo mesmo quando não
        entendo completamente para onde o caminho leva. Amém.`),
      },
      meditation: {
        prompt: t(`A repetição — três recusas de Elias, três respostas
        idênticas de Eliseu — enfatiza a determinação inabalável do
        discípulo, mesmo sem saber que estava prestes a testemunhar
        algo extraordinário.`),
        questions: [
          'Você já perseverou em seguir alguém ou algo, mesmo sem entender completamente para onde estava indo?',
          'O que sustenta esse tipo de lealdade quando o caminho não está claro?',
          'Que "não te deixarei" você precisa dizer hoje — a Deus, a um compromisso, a uma pessoa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Onde Está o Senhor, Deus de Elias?',
          text: t(
            `Senhor, ao ficar só diante do Jordão, Eliseu tomou o manto que caíra de Elias, feriu as águas e perguntou: "Onde está o Senhor, Deus de Elias?" Ensina-me a confiar que o teu poder não se aposenta com os antigos, mas continua presente hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A mesma presença que sustentou Elias atravessou o rio com Eliseu; Deus é fiel através das transições de geração.`,
          ),
          questions: [
            'Em que transição da sua vida você precisa lembrar que o mesmo Deus de ontem continua agindo hoje?',
            'Que passo de fé você precisa dar diante do seu "Jordão" hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Dobrada Porção do Teu Espírito',
        text: t(`Senhor, quando Elias perguntou o que Eliseu desejava
        antes de partir, a resposta não foi riqueza ou poder, mas:
        "peço-te que haja sobre mim dobrada porção de teu espírito."
        O maior desejo de Eliseu era continuar a obra espiritual que
        havia visto em seu mestre. Examina meus próprios desejos mais
        profundos — são voltados para o que realmente importa? Amém.`),
      },
      meditation: {
        prompt: t(`Elias chama o pedido de "coisa difícil" — não porque
        fosse ganancioso, mas porque exigia que Eliseu realmente
        testemunhasse o momento da partida, uma condição que ele não
        controlava.`),
        questions: [
          'Se pudesse pedir uma única coisa espiritual hoje, o que seria — e o que isso revela sobre suas prioridades reais?',
          'Você busca continuar o legado espiritual de quem te formou na fé, ou está construindo algo desconectado disso?',
          'O que significa, para você, um pedido "difícil" que exige presença e atenção genuínas, não apenas desejo passivo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Me Vires Quando For Tomado de Ti',
          text: t(
            `Senhor, a condição para Eliseu receber o que pediu era permanecer atento até o fim: "se me vires". Guarda-me da distração que perde o momento de graça por falta de vigilância. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A atenção fiel até o último instante mostra que Eliseu não buscava apenas um título, mas comunhão real.`,
          ),
          questions: [
            'O que tem distraído sua atenção espiritual nos últimos dias?',
            'Como praticar presença atenta diante de Deus hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Recordarei os Feitos do Senhor',
        text: t(`Senhor, o salmista, em angústia, decide deliberadamente:
        "recordarei os feitos do Senhor; sim, me lembrarei das tuas
        maravilhas da antiguidade." A memória ativa da tua fidelidade
        passada se torna âncora na aflição presente. Ajuda-me a
        cultivar essa disciplina — lembrar conscientemente o que já
        fizeste, especialmente quando a dúvida aperta. Amém.`),
      },
      meditation: {
        prompt: t(`O salmista não nega a angústia presente ("no dia da
        minha angústia busco ao Senhor") — ele responde a ela com
        memória deliberada e ativa da fidelidade passada de Deus.`),
        questions: [
          'Você tem o hábito de lembrar conscientemente as "maravilhas" que Deus já fez na sua vida, especialmente em momentos difíceis?',
          'Que memória específica de fidelidade de Deus você poderia recuperar hoje como âncora?',
          'Como registrar essas memórias — num diário, numa conversa — poderia ajudar você no futuro?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'No Mar Foi o Teu Caminho',
          text: t(
            `Senhor, o salmista lembra que no mar abriste caminho e nas muitas águas as tuas pegadas não se conheceram. Mesmo quando não vejo rastros claros do teu agir, confio que tu estás abrindo passagem. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `As pegadas de Deus no fundo do mar não ficam visíveis na superfície, mas o caminho seguro foi aberto para o povo passar.`,
          ),
          questions: [
            'Onde você precisa confiar que Deus está agindo mesmo sem ver sinais visíveis ainda?',
            'Como essa confiança muda a forma como você enfrenta o dia de hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Para a Liberdade Cristo Nos Libertou',
        text: t(`Senhor, Paulo declara: "para a liberdade Cristo nos
        libertou; permanecei, pois, firmes e não vos dobreis novamente
        a um jogo de escravidão." Tantas vezes volto, por hábito ou
        medo, a formas de escravidão espiritual das quais já fui
        liberto. Ajuda-me a permanecer firme na liberdade que me
        deste, em vez de recair em correntes antigas. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo usa a metáfora de retornar a um "jogo de
        escravidão" — sugerindo que a liberdade cristã exige
        vigilância ativa; ela pode ser abandonada por escolha, mesmo
        depois de conquistada.`),
        questions: [
          'A que "escravidão" antiga — legalismo, vergonha, perfeccionismo — você já foi tentado a voltar, mesmo depois de liberto dela?',
          'O que significa "permanecer firme" na liberdade em vez de tratá-la como conquista automática e permanente?',
          'Como distinguir liberdade genuína de licenciosidade — usar a liberdade "para dar ocasião à carne", como Paulo alerta?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Servi Uns aos Outros Pelo Amor',
          text: t(
            `Senhor, Paulo lembra que a verdadeira liberdade não é desculpa para o egoísmo, mas convite: "servi uns aos outros pelo amor". Que minha liberdade em Cristo se expresse no cuidado ao próximo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Na lógica do evangelho, somos libertos não para viver só para nós, mas para amar e servir livremente.`,
          ),
          questions: [
            'Como você tem usado a liberdade que Cristo te deu: para seu conforto ou para servir alguém?',
            'Quem você pode servir hoje por amor?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Fruto do Espírito',
        text: t(`Senhor, Paulo contrasta as "obras da carne" com "o
        fruto do Espírito: o amor, o gozo, a paz, a longanimidade, a
        benignidade, a bondade, a fidelidade, a mansidão, o domínio
        próprio." Nove qualidades, um só fruto — não um cardápio de
        onde escolher, mas um caráter integrado que só o teu Espírito
        pode produzir em mim. Cultiva esse fruto completo na minha
        vida, não apenas as partes mais fáceis. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo usa "fruto" no singular, não "frutos" — sugerindo
        que essas nove qualidades crescem juntas, como aspectos de um
        único caráter formado pelo Espírito, não virtudes isoladas
        para escolher.`),
        questions: [
          'Das nove qualidades listadas, quais você sente mais desenvolvidas em você, e quais mais frágeis?',
          'Por que "fruto" no singular — e não uma lista de opções — muda a forma de pensar sobre crescimento espiritual?',
          'O que significa deixar o Espírito produzir esse fruto, em vez de tentar produzi-lo pelo próprio esforço?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Vivemos no Espírito, Andemos Também no Espírito',
          text: t(
            `Senhor, Paulo conclui: "Se vivemos no Espírito, andemos também no Espírito." Não quero apenas afirmar verdades espirituais em teoria, mas caminhar no ritmo do teu Espírito em cada conversa hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Andar no Espírito é alinhar o passo diário — reações, falas e escolhas — à direção do Espírito que habita em nós.`,
          ),
          questions: [
            'Em que momento do seu dia é mais difícil manter o passo no Espírito?',
            'Qual qualidade do fruto do Espírito você precisa pedir especialmente hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Firmou o Rosto para Ir a Jerusalém',
        text: t(`Senhor Jesus, quando "se completavam os dias" para tua
        partida, "manifestou o firme propósito de ir a Jerusalém" —
        sabendo o que te aguardava ali. Não hesitaste diante do
        caminho difícil que levava à cruz. Dá-me esse mesmo tipo de
        determinação diante do que sei que preciso enfrentar, mesmo
        quando o caminho é custoso. Amém.`),
      },
      meditation: {
        prompt: t(`A expressão original sugere um gesto físico
        deliberado — "firmou o rosto" — uma decisão de vontade
        visível, não uma resignação passiva diante do sofrimento que
        viria.`),
        questions: [
          'Existe algo que você sabe que precisa enfrentar, mas continua adiando por medo do custo?',
          'O que significa "firmar o rosto" para uma direção difícil — determinação visível, não apenas intenção interna?',
          'Como a determinação de Jesus rumo a Jerusalém desafia sua própria resistência a caminhos custosos?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Querendo Fazer Descer Fogo do Céu',
          text: t(
            `Senhor Jesus, quando uma aldeia samaritana te recusou hospedagem, Tiago e João quiseram chamar fogo do céu, mas tu os repreendeste. Guarda-me da impaciência vingativa diante da rejeição. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus recusa usar poder espiritual para punir quem o rejeita; o caminho para Jerusalém é de misericórdia, não de vingança.`,
          ),
          questions: [
            'Como você costuma reagir quando é rejeitado ou mal interpretado: com vingança ou com mansidão?',
            'Onde você precisa da paciência de Jesus diante de alguém difícil hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ninguém Que Olha para Trás',
        text: t(`Senhor, encerramos a semana com tua palavra exigente:
        "ninguém que lança mão do arado e olha para trás é apto para
        o reino de Deus." Não é rejeição de responsabilidades
        familiares, mas alerta contra o discipulado hesitante,
        dividido entre o chamado e o conforto do que já é conhecido.
        Fortalece minha disposição de seguir sem olhar constantemente
        para trás. Amém.`),
      },
      meditation: {
        prompt: t(`As três respostas de Jesus a possíveis seguidores
        nesta passagem são deliberadamente exigentes — ele não
        suaviza o custo do discipulado para tornar o convite mais
        atraente.`),
        questions: [
          'Que "arado" você já pegou nas mãos, mas continua olhando para trás em vez de seguir em frente?',
          'Por que Jesus recusa suavizar o custo do discipulado, mesmo correndo o risco de afastar seguidores em potencial?',
          'Esta semana — de Eliseu recusando ficar para trás a Jesus firmando o rosto para Jerusalém — o que te ensinou sobre compromisso sem hesitação?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fidelidade Que Segue Adiante no Espírito',
          text: t(
            `Senhor, ao encerrar a semana, peço que o teu Espírito produza em mim constância para não olhar para trás e amor para servir na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A perseverança de Eliseu, a liberdade de Gálatas 5 e o rosto firme de Jesus apontam para um discipulado inteiro e livre.`,
          ),
          questions: [
            'O que mais fortaleceu sua decisão de seguir Jesus nesta semana?',
            'Qual passo firme você quer dar na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 9 — 2 Reis 5:1-14 · Salmo 30 · Gálatas 6:(1-6), 7-16 · Lucas 10:1-11, 16-20
const proper9: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Havia Lepra',
        text: t(`Senhor, Naamã era "grande homem diante do seu senhor",
        "homem valente" — e ainda assim, no meio de tanto sucesso e
        reconhecimento, "era leproso". Nenhum status humano protege
        contra a fragilidade real que carregamos. Ajuda-me a
        reconhecer honestamente minhas próprias fraquezas escondidas,
        em vez de escondê-las atrás de conquistas visíveis. Amém.`),
      },
      meditation: {
        prompt: t(`O texto justapõe deliberadamente o prestígio de
        Naamã com sua condição — "grande... porém leproso" — uma
        combinação que a cultura antiga considerava chocante.`),
        questions: [
          'Que "lepra" escondida você carrega atrás de uma fachada de sucesso ou competência?',
          'Por que é mais difícil admitir fragilidade quando já se tem reconhecimento e status?',
          'Quem, como a jovem escrava desta história, poderia te apontar para a cura, se você estivesse disposto a ouvir?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Menina Cativa Que Apontou o Profeta',
          text: t(
            `Senhor, em meio ao poder de reis e generais, foi uma menina cativa, sem voz nem título, quem indicou o caminho da cura para Naamã. Dá-me humildade para ouvir a tua voz vinda até dos lugares mais improváveis. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus frequentemente usa pessoas pequenas e sem prestígio para abrir portas que os poderosos não enxergam.`,
          ),
          questions: [
            'Você tem dado ouvidos a conselhos vindos de pessoas simples ou fora do seu círculo habitual?',
            'Como você pode ser uma voz de esperança hoje para alguém que sofre ao seu redor?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vai, Lava-te Sete Vezes',
        text: t(`Senhor, Naamã esperava um ritual grandioso, digno de um
        general — e recebeu apenas a instrução simples de Eliseu: vai
        e lava-te sete vezes no Jordão. A cura estava disponível na
        simplicidade, não na grandiosidade que ele esperava. Ensina-me
        a aceitar tuas instruções simples, mesmo quando meu orgulho
        preferiria algo mais impressionante. Amém.`),
      },
      meditation: {
        prompt: t(`Eliseu nem sequer sai para receber Naamã
        pessoalmente — envia apenas um mensageiro com uma instrução
        anticlimática, testando se o general aceitaria a simplicidade
        do processo ou exigiria algo à altura do seu status.`),
        questions: [
          'Você já rejeitou uma solução simples para um problema porque esperava algo mais "à altura" da sua dor?',
          'O que o orgulho de Naamã revela sobre como às vezes tratamos a instrução de Deus quando ela parece pequena demais?',
          'Que "Jordão" simples você está evitando mergulhar, esperando um milagre mais espetacular em vez disso?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Sua Carne Tornou Como a Carne de Um Menino',
          text: t(
            `Senhor, quando Naamã enfim desceu ao Jordão e obedeceu, sua pele foi restaurada como a de uma criança. Obrigado porque a obediência humilde abre espaço para uma renovação que o orgulho nunca alcançaria. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Os servos de Naamã o ajudaram a vencer o orgulho: se o profeta pedisse algo difícil, ele faria; quanto mais algo simples!`,
          ),
          questions: [
            'Quem tem te ajudado a enxergar quando o orgulho está atrapalhando sua obediência?',
            'Qual passo simples de obediência você precisa dar hoje sem complicar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Choro Pode Durar Uma Noite',
        text: t(`Senhor, o salmista promete: "o choro pode durar uma
        noite; pela manhã, porém, vem o cântico de júbilo." Não
        prometes ausência de sofrimento, mas que ele não é a palavra
        final. Sustenta-me nas noites longas com essa esperança —
        que a manhã, mesmo que demore, virá. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não minimiza a realidade da noite de choro —
        ele a reconhece plenamente, apenas insiste que ela não é
        permanente.`),
        questions: [
          'Em que área da sua vida você está numa "noite" prolongada, esperando pela manhã?',
          'Como a promessa de que o choro "pode durar uma noite" — não que ele desaparece instantaneamente — muda sua expectativa sobre cura?',
          'Que "cântico de júbilo" passado você pode lembrar hoje como evidência de que as manhãs de fato chegam?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tornaste o Meu Pranto em Folguedo',
          text: t(
            `Senhor, o salmista agradece: "Tornaste o meu pranto em folguedo; desataste o meu pano de saco, e me cingiste de alegria." Confio que tu podes transformar até minhas tristezas mais pesadas em louvor. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A alegria do Salmo 30 não ignora o luto; ela nasce da ação restauradora de Deus que troca o pano de saco pela veste de festa.`,
          ),
          questions: [
            'Onde você já viu Deus transformar um tempo de choro em motivo de gratidão?',
            'Que peso você quer entregar a Deus hoje para receber a alegria dele?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Quem Semeia no Espírito',
        text: t(`Senhor, Paulo alerta: "tudo o que o homem semear, isso
        também ceifará... quem semeia no Espírito, do Espírito
        ceifará a vida eterna." Examina onde tenho semeado meu tempo,
        atenção e energia — no que é passageiro ou no que realmente
        permanece. Ajuda-me a não me cansar de "fazer o bem", mesmo
        quando o fruto demora a aparecer. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo reconhece explicitamente que fazer o bem
        continuamente é cansativo — "não nos cansemos" — a colheita
        não é imediata, exige perseverança sustentada.`),
        questions: [
          'Onde você tem semeado mais tempo e energia recentemente — no que edifica ou no que é passageiro?',
          'Que "cansaço de fazer o bem" você está sentindo agora, e o que ajudaria a sustentar sua perseverança?',
          'Como a metáfora de semear e colher muda sua paciência diante de resultados que ainda não apareceram?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Longe Esteja de Mim Gloriar-me Senão na Cruz',
          text: t(
            `Senhor, Paulo declara: "Longe esteja de mim gloriar-me, a não ser na cruz de nosso Senhor Jesus Cristo." O que realmente importa não são rótulos externos, mas ser nova criatura em ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Em Gálatas 6, a cruz relativiza todo orgulho humano e coloca a nova criação no centro da vida cristã.`,
          ),
          questions: [
            'Em que conquistas ou rótulos você tem se apoiado mais do que na cruz de Cristo?',
            'O que significa viver hoje como "nova criatura"?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Seara É Grande',
        text: t(`Senhor Jesus, ao enviar os setenta discípulos disseste:
        "a seara é grande, mas os trabalhadores são poucos; rogai,
        pois, ao Senhor da seara que mande trabalhadores." Antes de
        pedir para ir, ensinaste a orar por mais quem fosse. Ajuda-me
        a orar genuinamente por mais obreiros, mesmo que a resposta
        seja eu mesmo sendo chamado a servir mais. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus manda os discípulos orarem antes de enviá-los
        — reconhecendo que a disposição de trabalhar nasce primeiro da
        oração, não do dever ou da obrigação.`),
        questions: [
          'Você ora genuinamente por mais "trabalhadores" na obra de Deus, mesmo sabendo que a resposta pode envolver você mesmo?',
          'Onde você percebe uma "seara grande" — necessidade real — ao seu redor que carece de mais gente disposta a servir?',
          'O que significa ir "como cordeiros ao meio de lobos" — vulnerabilidade, não força — como método de missão?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Paz Seja Nesta Casa',
          text: t(
            `Senhor Jesus, ensinaste os enviados a dizer primeiro ao entrar em qualquer casa: "Paz seja nesta casa." Que a minha presença nos lugares por onde passo hoje leve paz, e não agitação ou contenda. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A missão cristã começa oferecendo paz concreta aos lares e ambientes onde entramos.`,
          ),
          questions: [
            'As pessoas sentem paz quando você entra em um ambiente ou conversa?',
            'Para qual casa ou família você quer desejar e levar a paz de Cristo hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Alegrai-vos Porque os Vossos Nomes Estão Escritos',
        text: t(`Senhor, quando os setenta voltaram exultantes porque
        "até os demônios se nos submetem", corrigiste sutilmente a
        prioridade deles: "alegrai-vos porque os vossos nomes estão
        escritos nos céus." Não é o resultado visível do ministério
        que deve ser minha maior alegria, mas a certeza de pertencer a
        ti. Reorganiza minhas prioridades nessa direção. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não desvaloriza o poder que os discípulos
        experimentaram, mas redireciona a fonte da alegria deles — de
        conquista visível para identidade segura.`),
        questions: [
          'Sua alegria depende mais de resultados visíveis (sucesso, reconhecimento) ou da certeza de pertencer a Deus?',
          'O que significaria, na prática, alegrar-se primeiro por "estar escrito nos céus" do que por qualquer conquista específica?',
          'Como essa correção de Jesus desafia a forma como você mede seu próprio valor ou sucesso espiritual?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quem Vos Ouve a Mim Me Ouve',
          text: t(
            `Senhor Jesus, disseste aos discípulos enviados: "Quem vos ouve a vós, a mim me ouve." Dá-me responsabilidade e humildade para representar bem a tua voz em cada palavra e gesto de hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ser enviado por Cristo traz tanto segurança quanto responsabilidade: representamos o Senhor diante de quem nos ouve.`,
          ),
          questions: [
            'Suas atitudes recentes têm refletido bem o coração de Jesus para quem observa de fora?',
            'Onde você precisa pedir sabedoria antes de falar em nome da sua fé?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Nem Alforge, Nem Alparcas',
        text: t(`Senhor, encerramos a semana lembrando tua instrução de
        ir sem bolsa, sem alforge, sem provisões extras — dependência
        radical da tua provisão através da hospitalidade alheia. Tira
        de mim a falsa segurança de achar que preciso estar
        completamente preparado antes de servir. Ensina-me a
        dependência confiante que essa missão exigia. Amém.`),
      },
      meditation: {
        prompt: t(`A instrução de viajar sem provisões não era
        impraticável — era pedagógica: forçava os discípulos a
        depender ativamente da provisão de Deus através de outras
        pessoas, não do próprio planejamento.`),
        questions: [
          'Você tende a adiar servir ou obedecer até se sentir "completamente preparado"? O que essa passagem desafia nisso?',
          'Como a cura de Naamã e o envio dos setenta, ambos desta semana, se conectam pelo tema da dependência simples, não da autossuficiência?',
          'Que forma de dependência confiante em Deus — não em seu próprio preparo — você é chamado a praticar esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Humildade Que Cura, Alegria Que Permanece',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque a tua graça cura quem se humilha e escreve nosso nome nos céus. Guia meus passos na próxima semana com paz e dependência de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Descer ao Jordão com humildade e alegrar-se por pertencer a Deus resumem a liberdade de quem serve sem orgulho.`,
          ),
          questions: [
            'O que mais marcou sua semana entre Naamã, Gálatas 6 e Lucas 10?',
            'Como você quer levar paz e humildade para a semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 10 — Amós 7:7-17 · Salmo 82 · Colossenses 1:1-14 · Lucas 10:25-37
const proper10: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Um Prumo no Meio do Meu Povo',
        text: t(`Senhor, mostraste a Amós um prumo — instrumento de
        medição exata, usado para verificar se um muro está reto — e
        disseste: "eu porei o prumo no meio do meu povo Israel."
        Não julgas por impressão superficial, mas por padrão exato.
        Examina minha vida com esse mesmo prumo, e mostra-me onde
        estou desalinhado do que deveria ser reto. Amém.`),
      },
      meditation: {
        prompt: t(`O prumo é uma imagem de precisão implacável — não
        há como negociar com ele; ou a parede está reta ou não está,
        sem meio-termo subjetivo.`),
        questions: [
          'Que "prumo" — padrão claro e objetivo — você usa para avaliar honestamente sua própria vida espiritual?',
          'Onde você suspeita, se for honesto, que está "torto" em relação ao que Deus pede?',
          'Por que às vezes preferimos avaliações vagas e subjetivas a um padrão claro como um prumo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Passarei Mais Por Ele',
          text: t(
            `Senhor, depois de perdoar duas vezes nos pedidos de Amós, diante do prumo disseste: "Não passarei mais por ele." Que a tua paciência não me torne acomodado, mas desperto para me alinhar contigo hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A longanimidade de Deus não é indiferença ao erro; há momentos em que a verdade exige correção firme.`,
          ),
          questions: [
            'Você tem confundido a paciência de Deus com aprovação de algo que precisa mudar?',
            'Qual ajuste simples você pode fazer hoje para se alinhar ao prumo de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Eu Não Sou Profeta',
        text: t(`Senhor, quando Amazias tentou calar Amós, ele
        respondeu: "eu não sou profeta, nem filho de profeta, mas
        boieiro... mas o Senhor me tirou de após o gado, e o Senhor me
        disse: vai, profetiza." Amós não tinha credencial religiosa
        formal — só o teu chamado direto. Não me deixes desqualificar
        o que tu queres fazer através de mim só porque não pareço a
        pessoa "certa" para isso. Amém.`),
      },
      meditation: {
        prompt: t(`Amós rejeita explicitamente qualquer título
        profissional religioso — ele era pastor de gado e cultivador,
        um outsider completo no establishment religioso que ele foi
        chamado a confrontar.`),
        questions: [
          'Você já se sentiu "não qualificado" para algo que sentia que Deus estava te chamando a fazer?',
          'Que credencial ou título você acha que precisaria ter antes de agir sobre um chamado de Deus?',
          'Como a história de Amós desafia a ideia de que só "profissionais religiosos" podem ser usados por Deus de forma significativa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Terra Não Pode Suportar Todas as Suas Palavras',
          text: t(
            `Senhor, o sacerdote Amazias reclamou que a terra não suportava as palavras de Amós, porque a verdade incomodava o poder. Dá-me coragem para permanecer fiel à tua Palavra mesmo quando ela não é popular. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quem fala a verdade de Deus em ambientes acomodados frequentemente encontra resistência institucional.`,
          ),
          questions: [
            'Em que ambiente você tem evitado falar ou viver a verdade por medo de gerar desconforto?',
            'Como unir firmeza na verdade e mansidão ao responder a críticas?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Fazei Justiça ao Pobre e ao Órfão',
        text: t(`Senhor, o salmista clama por justiça aos poderosos que
        "julgam injustamente" e mostram "respeito às pessoas dos
        ímpios": "fazei justiça ao pobre e ao órfão; procedei
        retamente com o aflito e o desamparado." Examina onde tenho
        sido conivente, mesmo passivamente, com injustiça contra os
        mais vulneráveis ao meu redor. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo é dirigido a "deuses" — figuras de autoridade
        e poder — cobrando delas especificamente responsabilidade
        pela proteção dos vulneráveis, não apenas caridade opcional.`),
        questions: [
          'Onde você tem alguma forma de autoridade ou influência que poderia ser usada para proteger quem é mais vulnerável?',
          'Você já foi, mesmo que passivamente, conivente com uma injustiça por conveniência ou medo de confronto?',
          'O que significa, concretamente esta semana, "fazer justiça ao pobre e ao órfão" na sua própria esfera de influência?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Levanta-te, Ó Deus, Julga a Terra',
          text: t(
            `Senhor, o salmo termina com um clamor: "Levanta-te, ó Deus, julga a terra, pois tu possuis todas as nações." Confio que a última palavra sobre a história não pertence aos injustos, mas a ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O clamor por justiça nasce da certeza de que Deus é o Juiz soberano de todas as nações.`,
          ),
          questions: [
            'Que injustiça atual você quer entregar hoje em oração ao Juiz de toda a terra?',
            'Como manter a esperança ativa sem cair no cinismo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Frutificando e Crescendo',
        text: t(`Senhor, Paulo descreve o evangelho como algo vivo,
        "frutificando e crescendo" desde que os colossenses o
        ouviram. A fé genuína não fica estática — ela produz mudança
        contínua e visível. Examina se minha própria fé está
        crescendo e frutificando, ou se estagnou em algum ponto do
        caminho. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo usa linguagem orgânica e ativa — "frutificando
        e crescendo" — para descrever o evangelho, não como doutrina
        estática mas como força viva em movimento contínuo.`),
        questions: [
          'Sua fé, hoje, está mais "frutificando e crescendo" ou estagnada em relação a algum tempo atrás?',
          'O que alimentaria esse crescimento contínuo, na prática, esta semana?',
          'Como você reconheceria "fruto" genuíno da sua fé na vida de outras pessoas ao seu redor?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nos Transportou Para o Reino do Filho do Seu Amor',
          text: t(
            `Senhor, Paulo dá graças porque nos livraste do império das trevas e nos transportaste para o Reino do Filho do teu amor. Que eu viva hoje na luz e na liberdade desse novo Reino. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A vida cristã não é apenas esforço para melhorar; é viver na realidade de quem já foi transferido para o Reino do Filho amado.`,
          ),
          questions: [
            'Onde você ainda age como se pertencesse ao império das trevas (medo, culpa, egoísmo)?',
            'Pelo que você pode dar graças ao Pai hoje em Colossenses 1?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Quem É o Meu Próximo?',
        text: t(`Senhor Jesus, o doutor da lei, "querendo justificar-se",
        perguntou "quem é o meu próximo?" — tentando limitar o
        alcance do mandamento. Tua resposta, através da parábola do
        samaritano, ampliou a pergunta em vez de respondê-la
        diretamente: não "quem devo amar", mas "como ser próximo de
        alguém". Desafia meus próprios limites de quem considero digno
        do meu amor. Amém.`),
      },
      meditation: {
        prompt: t(`A pergunta original era sobre limites — "quem
        conta?" — e Jesus a transforma numa pergunta sobre ação —
        "quem agiu como próximo?" — deslocando o foco de definição
        para prática.`),
        questions: [
          'Que grupo de pessoas você, como o doutor da lei, tenta silenciosamente excluir da categoria de "próximo"?',
          'A pergunta de Jesus é sobre ação, não definição. Como isso muda sua forma de pensar sobre amor ao próximo?',
          'Quem, na sua vida, seria o "samaritano" — alguém de quem você não esperaria compaixão, mas que a demonstrou?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Amarás ao Senhor... e ao Teu Próximo',
          text: t(
            `Senhor Jesus, antes da parábola, o próprio doutor da lei resumiu a Escritura: amar a Deus de todo o ser e ao próximo como a si mesmo. Que o meu amor a ti se prove no cuidado concreto ao próximo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O amor a Deus e o amor ao próximo são inseparáveis; não há espiritualidade verdadeira que ignore o ferido na estrada.`,
          ),
          questions: [
            'Quem está "na beira da estrada" no seu caminho hoje precisando de atenção?',
            'Como você pode amar a Deus amando alguém na prática hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Encheu-se de Compaixão',
        text: t(`Senhor, o sacerdote e o levita "passaram de largo" —
        mas o samaritano, "vendo-o, encheu-se de compaixão." A
        diferença não foi conhecimento religioso, mas ação movida por
        compaixão real diante do sofrimento concreto. Não me deixes
        ter conhecimento sobre compaixão sem praticá-la quando o
        sofrimento está bem diante de mim. Amém.`),
      },
      meditation: {
        prompt: t(`Os dois primeiros a passar eram figuras religiosas
        estabelecidas; o único que agiu era de um grupo étnico
        desprezado pelos judeus — a parábola inverte deliberadamente
        as expectativas de quem representaria virtude.`),
        questions: [
          'Você já "passou de largo" diante de um sofrimento concreto, apesar de ter conhecimento religioso ou moral sobre o que fazer?',
          'Por que às vezes conhecimento e proximidade institucional com a fé não se traduzem em compaixão prática?',
          'Diante de quem você é chamado a "encher-se de compaixão" concretamente esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Cuida Dele, e Tudo o Que de Mais Gastares',
          text: t(
            `Senhor Jesus, o samaritano não apenas fez um curativo rápido; ele pagou a hospedaria e se comprometeu com a recuperação do ferido. Dá-me um amor que não foge do custo e da continuidade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A compaixão verdadeira envolve tempo, recursos e acompanhamento, não apenas um gesto simbólico de passagem.`,
          ),
          questions: [
            'Que cuidado contínuo você pode oferecer a alguém em vez de apenas uma ajuda pontual?',
            'O que costuma te fazer "passar de largo": pressa, medo ou comodidade?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vai, e Faze Tu o Mesmo',
        text: t(`Senhor, encerramos a semana com tua instrução final ao
        doutor da lei: "vai, e faze tu o mesmo." Não bastava
        reconhecer intelectualmente quem agiu corretamente — era
        preciso agir da mesma forma. Que o conhecimento que ganho
        estudando tua Palavra sempre me leve à ação prática, não fique
        apenas na compreensão. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não termina a conversa com uma definição
        satisfatória — ele termina com um imperativo de ação, deixando
        claro que a resposta certa à pergunta é viver de determinada
        forma, não apenas concordar com ela.`),
        questions: [
          'Que verdade você já reconhece intelectualmente, mas ainda não "faz" na prática?',
          'Esta semana — do prumo de Amós à parábola do samaritano — o que te desafiou mais a agir, não apenas a concordar?',
          'Qual seria um passo concreto, ainda que pequeno, para "fazer o mesmo" que o samaritano fez, esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Alinhados ao Prumo, Prontos Para Servir',
          text: t(
            `Senhor, ao fechar a semana, peço que o teu prumo alinhe meu coração e que a tua compaixão mova minhas mãos na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Justiça diante de Deus e misericórdia na estrada caminham juntas na vida de quem foi alcançado pelo Reino.`,
          ),
          questions: [
            'Onde você precisa alinhar sua vida ao prumo de Deus na semana que começa?',
            'Quem você quer servir como próximo nos próximos dias?',
          ],
        },
      },
    },
  },
];

// Próprio 11 — Amós 8:1-12 · Salmo 52 · Colossenses 1:15-28 · Lucas 10:38-42
const proper11: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Chegou o Fim',
        text: t(`Senhor, diante de um cesto de frutos maduros — sinal de
        que a colheita estava completa —, disseste a Amós: "chegou o
        fim sobre o meu povo Israel." A imagem pacífica escondia um
        anúncio grave: o tempo de resposta havia se esgotado. Ajuda-me
        a não confundir aparência tranquila com ausência de
        consequências reais para escolhas persistentes. Amém.`),
      },
      meditation: {
        prompt: t(`O jogo de palavras em hebraico entre "fruto maduro" e
        "fim" comunica uma verdade desconfortável: maturidade pode
        significar tanto plenitude quanto o limite final de
        paciência.`),
        questions: [
          'Existe uma área da sua vida onde você tem adiado mudança, confiando que "ainda há tempo"?',
          'Como você distingue entre paciência genuína de Deus e complacência sua diante de padrões que precisam mudar?',
          'O que essa imagem — fruto maduro sinalizando o fim, não a celebração — desafia na sua percepção sobre consequências?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fome Não de Pão, Mas de Ouvir a Palavra',
          text: t(
            `Senhor, Amós advertiu sobre dias de fome não de pão, nem sede de água, mas de ouvir as tuas palavras. Que eu nunca trate o acesso livre à tua Palavra como algo banal, mas me alimente dela enquanto há tempo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A pior escassez não é a falta de bens materiais, mas a ausência da voz de Deus quando o coração se fecha para ela.`,
          ),
          questions: [
            'Você tem aproveitado o acesso que tem à Palavra de Deus ou a deixado fechada por dias?',
            'Que prática simples pode alimentar sua alma com a Escritura hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Balanças Enganadoras',
        text: t(`Senhor, Amós denuncia quem "pisa os necessitados" com
        "balanças enganadoras" — pequenas fraudes cotidianas contra os
        pobres, disfarçadas de prática comercial normal. A injustiça
        muitas vezes não é dramática, mas rotineira e disfarçada.
        Examina minhas próprias "balanças" — onde tenho sido desonesto
        de formas pequenas e normalizadas. Amém.`),
      },
      meditation: {
        prompt: t(`As fraudes descritas são pequenas e sistemáticas —
        "diminuindo a medida, aumentando o preço" — o tipo de
        injustiça que se esconde na rotina, não em atos únicos e
        óbvios.`),
        questions: [
          'Que pequenas desonestidades você já normalizou como "apenas como as coisas funcionam"?',
          'Como injustiças sistemáticas e pequenas podem, somadas, causar dano tão grande quanto atos únicos e óbvios?',
          'O que significaria examinar suas próprias práticas — financeiras, profissionais — com o rigor que Amós exige aqui?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quando Passará a Festa Para Vendermos Trigo?',
          text: t(
            `Senhor, os comerciantes de Amós cumpriam o rito religioso só esperando a hora de voltar a explorar os outros. Livra-me de uma fé de calendário que não transforma minha ética na segunda-feira. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus rejeita a religiosidade impaciente que separa o culto do compromisso com a justiça no trabalho.`,
          ),
          questions: [
            'Sua fé no domingo tem moldado suas decisões financeiras e profissionais durante a semana?',
            'Onde você precisa praticar integridade hoje no seu trabalho?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Uma Oliveira Verde',
        text: t(`Senhor, diante da arrogância de quem confia "na
        abundância das suas riquezas", o salmista declara: "eu sou
        qual oliveira verde na casa de Deus; confio na bondade de
        Deus para sempre." Não é a segurança material que sustenta
        essa confiança, mas a proximidade contigo. Enraíza-me também
        assim — não na minha própria força, mas na tua bondade
        constante. Amém.`),
      },
      meditation: {
        prompt: t(`A oliveira verde, plantada "na casa de Deus",
        contrasta deliberadamente com o homem poderoso do início do
        salmo, cuja segurança dependia inteiramente de riqueza
        acumulada.`),
        questions: [
          'Sua sensação de segurança hoje depende mais de recursos próprios ou de confiança na bondade constante de Deus?',
          'O que significa, na prática, estar "enraizado na casa de Deus" como fonte de estabilidade?',
          'Como a imagem de uma árvore verde e viva, em vez de estagnada, descreve o tipo de fé que você deseja cultivar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Esperarei no Teu Nome, Porque É Bom',
          text: t(
            `Senhor, o salmista conclui: "Louvar-te-ei para sempre, porque tu o fizeste; e esperarei no teu nome, porque é bom diante dos teus santos." Que a minha esperança descanse no teu caráter, não no meu controle. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Esperar no nome de Deus diante da comunidade de fé fortalece a confiança mútua na bondade divina.`,
          ),
          questions: [
            'Que motivo de gratidão você pode compartilhar com outro irmão na fé hoje?',
            'Como esperar em Deus com paciência em uma situação ainda aberta?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Antes de Todas as Coisas',
        text: t(`Senhor Jesus, Paulo descreve tua supremacia total: "ele
        é antes de todas as coisas, e nele subsistem todas as coisas."
        Não és apenas parte importante da minha vida — és o
        fundamento sobre o qual tudo o mais se sustenta. Ajuda-me a
        viver de acordo com essa realidade, não te tratando como
        acréscimo, mas como centro. Amém.`),
      },
      meditation: {
        prompt: t(`O hino cristológico de Colossenses 1 é uma das
        declarações mais elevadas de toda a Bíblia sobre a
        centralidade cósmica de Cristo — "nele subsistem todas as
        coisas", não apenas foram criadas por ele.`),
        questions: [
          'Sua vida prática reflete Cristo como "antes de todas as coisas" ou como um item entre vários outros importantes?',
          'O que mudaria concretamente esta semana se você organizasse suas decisões a partir dessa centralidade?',
          'Como essa visão cósmica de Cristo muda a forma como você encara problemas que parecem, no momento, enormes?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Cristo em Vós, Esperança da Glória',
          text: t(
            `Senhor, Paulo chama de mistério glorioso esta verdade: "Cristo em vós, esperança da glória". Não caminho sozinho; a tua presença habita em mim e sustenta meu futuro. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A grandeza cósmica de Cristo em Colossenses 1 se une à intimidade de sua habitação em nós.`,
          ),
          questions: [
            'Como lembrar que Cristo habita em você muda sua disposição diante das tarefas de hoje?',
            'Onde você precisa confiar mais na esperança que vem dele?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Maria Escolheu a Boa Parte',
        text: t(`Senhor Jesus, enquanto Marta "andava preocupada com
        muito serviço", Maria "sentando-se aos pés do Senhor, ouvia a
        sua palavra." Disseste que Maria "escolheu a boa parte" — não
        porque o serviço de Marta fosse errado, mas porque, naquele
        momento, ouvir era mais necessário. Ajuda-me a discernir
        quando parar de fazer e simplesmente ouvir. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não condena o serviço de Marta como tal — ele
        nomeia a ansiedade dela ("estás ansiosa e perturbada com
        muitas coisas") como o verdadeiro problema, não a atividade em
        si.`),
        questions: [
          'Você se identifica mais com Marta, ansiosa em atividade, ou com Maria, presente e atenta?',
          'Que "muito serviço" você usa, talvez sem perceber, para evitar a quietude de simplesmente ouvir a Deus?',
          'O que significaria, esta semana, escolher deliberadamente "a boa parte" em algum momento do seu dia?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Marta o Recebeu em Sua Casa',
          text: t(
            `Senhor Jesus, antes da correção, o texto registra que Marta teve a iniciativa generosa de te receber em sua casa. Ensina-me a unir a hospitalidade ativa de Marta com o coração sereno de Maria aos teus pés. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Marta não é vilã; ela abriu a porta para Jesus. O desafio é não deixar o serviço sufocar a comunhão com o Hóspede.`,
          ),
          questions: [
            'Como você pode servir hoje sem perder a paz de quem está na presença de Jesus?',
            'Em que momento do dia você vai parar para ouvir antes de fazer?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Poucas São Necessárias',
        text: t(`Senhor, disseste a Marta: "estás ansiosa e perturbada
        com muitas coisas; entretanto poucas são necessárias, ou mesmo
        uma só." Tantas vezes multiplico preocupações e tarefas que,
        no fim, não são essenciais. Ajuda-me a simplificar — a
        identificar o "uma só" que realmente importa hoje, e soltar o
        resto. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus reduz deliberadamente a lista de necessidades
        de Marta a quase nada — "uma só" — um convite radical à
        simplicidade em meio à multiplicação ansiosa de tarefas.`),
        questions: [
          'Se tivesse que escolher apenas "uma coisa necessária" hoje, o que seria?',
          'Quanto da sua ansiedade vem de tratar como essencial o que, na verdade, é secundário?',
          'O que ajudaria você a soltar, com mais frequência, o "muito serviço" desnecessário?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Senhor, Não Te Importas?',
          text: t(
            `Senhor Jesus, na agitação, Marta chegou a questionar se tu te importavas com o peso dela. Quando o cansaço me fizer duvidar do teu cuidado, acalma meu coração e mostra-me o que realmente importa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A ansiedade distorce até a forma como vemos Jesus, fazendo parecer que ele não se importa com nosso cansaço.`,
          ),
          questions: [
            'Que sobrecarga atual tem feito você se sentir ressentido ou incompreendido?',
            'O que você pode soltar hoje para descansar no cuidado de Jesus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Que Não Lhe Será Tirada',
        text: t(`Senhor, encerramos a semana com a promessa de que a
        "boa parte" escolhida por Maria "não lhe será tirada." Ao
        contrário de riqueza, status ou qualquer conquista terrena, o
        tempo genuíno de intimidade contigo é permanente, não
        vulnerável a perda. Que eu invista com prioridade no que
        realmente permanece. Amém.`),
      },
      meditation: {
        prompt: t(`A garantia de que a "boa parte" "não lhe será
        tirada" contrasta com tudo o que Amós denunciou nesta
        semana — riquezas, colheitas, segurança material, todas
        vulneráveis e passageiras.`),
        questions: [
          'O que, na sua vida, você tem tratado como permanente mas que, na verdade, pode ser tirado?',
          'Esta semana — de Amós ao encontro de Marta e Maria — o que te ensinou sobre investir no que realmente permanece?',
          'Que hábito concreto ajudaria você a escolher, com mais regularidade, "a boa parte" que não pode ser tirada?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Cristo no Centro, Coração em Paz',
          text: t(
            `Senhor, ao encerrar a semana, peço que Cristo permaneça antes de todas as coisas na minha agenda e que eu entre na próxima semana escolhendo a boa parte aos teus pés. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Centralidade de Cristo e quietude aos seus pés protegem o coração tanto da injustiça quanto da ansiedade.`,
          ),
          questions: [
            'Onde você conseguiu simplificar sua rotina nesta semana?',
            'Qual prioridade você quer proteger aos pés de Jesus na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 12 — Oséias 1:2-10 · Salmo 85 · Colossenses 2:6-15, (16-19) · Lucas 11:1-13
const proper12: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Toma por Esposa Uma Mulher de Prostituições',
        text: t(`Senhor, o pedido chocante a Oséias — casar com Gomer,
        conhecida por sua infidelidade — não era arbitrário: era um
        retrato vivo da tua relação com um povo infiel. Que dor deve
        ter sido viver isso na própria pele, para que o povo
        entendesse o que representava tua fidelidade diante da nossa
        traição. Examina minha própria infidelidade a ti, e não me
        deixes minimizá-la. Amém.`),
      },
      meditation: {
        prompt: t(`Deus pede a Oséias que vivesse, literalmente, a
        experiência de amar alguém infiel — não como punição, mas
        como forma de tornar tangível uma verdade espiritual que
        palavras sozinhas não comunicariam.`),
        questions: [
          'Você já experimentou, em relacionamentos humanos, algo que te ajudou a entender melhor a fidelidade — ou infidelidade — a Deus?',
          'Como a disposição de Oséias em viver essa história dolorosa por obediência desafia sua própria disposição de obedecer, mesmo custosamente?',
          'Em que áreas você reconhece infidelidade própria a Deus que normalmente evita examinar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Terra Se Prostituiu Desviando-se do Senhor',
          text: t(
            `Senhor, a infidelidade em Oséias não era apenas um erro isolado, mas um coração que se acostumou a buscar segurança em outros amores. Atrai meu coração de volta para a aliança contigo hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Idolatria na Bíblia é sempre tratada como infidelidade relacional, não apenas erro intelectual.`,
          ),
          questions: [
            'O que tem competido com Deus pelo primeiro lugar na sua confiança e afeto?',
            'Que passo concreto você pode dar hoje para renovar sua fidelidade a Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Filhos do Deus Vivo',
        text: t(`Senhor, apesar do julgamento anunciado através dos
        nomes simbólicos dos filhos de Oséias — "não é meu povo",
        "não compadecida" — a profecia termina com reversão:
        "no lugar onde se lhes dizia: Vós não sois meu povo, se lhes
        dirá: Vós sois os filhos do Deus vivo." Tua última palavra
        sobre quem já rejeitaste nunca é rejeição definitiva. Amém.`),
      },
      meditation: {
        prompt: t(`A estrutura da profecia é deliberada: julgamento
        severo seguido de reversão completa — os mesmos nomes que
        significavam rejeição se tornam, no fim, nomes de restauração.`),
        questions: [
          'Existe algo no seu passado que você trata como rejeição permanente, mas que Deus talvez já esteja revertendo?',
          'Como essa reversão — de "não é meu povo" para "filhos do Deus vivo" — muda sua compreensão sobre a natureza última do julgamento de Deus?',
          'O que significaria confiar que a última palavra de Deus sobre você é sempre restauração, não condenação?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Grande Será o Dia de Jezreel',
          text: t(
            `Senhor, até o nome de juízo se transforma em promessa de restauração e colheita no teu plano. Obrigado porque tu sabes reescrever histórias que pareciam encerradas pela falha humana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus não apaga a história, mas a redime, transformando lugares de derrota em lugares de novo começo.`,
          ),
          questions: [
            'Onde você precisa crer que Deus pode transformar uma falha passada em novo começo?',
            'Como a graça de Deus te dá coragem para recomeçar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Justiça e a Paz Se Beijaram',
        text: t(`Senhor, o salmista descreve uma imagem de reconciliação
        completa: "a benignidade e a fidelidade se encontraram; a
        justiça e a paz se beijaram." São qualidades que parecem, às
        vezes, contraditórias — justiça exige acerto de contas, paz
        pede acolhimento — mas em ti elas se harmonizam sem conflito.
        Ensina-me a buscar essa mesma harmonia nas minhas
        relações. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem poética de qualidades abstratas — justiça,
        paz, benignidade, fidelidade — se "encontrando" e "se
        beijando" comunica uma reconciliação que a linguagem racional
        sozinha dificilmente captaria.`),
        questions: [
          'Onde na sua vida justiça e paz parecem estar em conflito, exigindo que você escolha uma em detrimento da outra?',
          'Como Deus consegue unir essas qualidades sem contradição, e o que isso ensina sobre buscar as duas simultaneamente?',
          'Que relacionamento na sua vida precisaria dessa mesma "reconciliação" entre acerto de contas e acolhimento?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Verdade Brotará da Terra',
          text: t(
            `Senhor, o salmo canta que "a verdade brotará da terra, e a justiça olhará desde os céus". Que a honestidade e a retidão floresçam no meu cotidiano como resposta à tua fidelidade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quando o céu e a terra se encontram na graça de Deus, a verdade deixa de ser abstrata e brota na vida comum.`,
          ),
          questions: [
            'Em que conversa ou decisão de hoje você precisa deixar a verdade brotar com mansidão?',
            'Como a paz de Deus pode governar suas reações hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Arraigados e Edificados Nele',
        text: t(`Senhor, Paulo pede que estejamos "arraigados e
        edificados" em Cristo, alertando contra quem nos faria "presa
        sua, por meio de filosofias e vãs sutilezas." Há tantas
        formas atraentes de pensamento que competem pela minha
        confiança. Mantém minhas raízes firmes em ti, para que eu não
        seja facilmente levado por qualquer ideia convincente. Amém.`),
      },
      meditation: {
        prompt: t(`As metáforas combinadas — raízes ("arraigados") e
        construção ("edificados") — sugerem tanto crescimento orgânico
        quanto estrutura deliberada, dois aspectos complementares de
        uma fé estável.`),
        questions: [
          'Que "filosofias e vãs sutilezas" competem hoje pela sua confiança, tentando afastar você de Cristo como centro?',
          'Você sente suas raízes espirituais firmes ou facilmente abaladas por ideias novas e convincentes?',
          'O que ajudaria você a estar mais "edificado" — estruturalmente firme — na sua fé?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Riscando a Cédula Que Era Contra Nós',
          text: t(
            `Senhor Jesus, na cruz tu riscaste a cédula de dívida que era contra nós e a cravaste no madeiro. Obrigado porque nenhuma acusação antiga tem mais poder sobre quem está em ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A cruz de Cristo quitou por completo a dívida espiritual que não podíamos pagar, desarmando toda acusação.`,
          ),
          questions: [
            'Que culpa antiga você ainda carrega como se a cédula não tivesse sido cravada na cruz?',
            'Como viver hoje na liberdade de quem teve a dívida perdoada?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ensina-nos a Orar',
        text: t(`Senhor Jesus, um discípulo te pediu: "ensina-nos a
        orar" — e tu deste um modelo simples, direto, sem
        formalidades excessivas: "Pai... dá-nos cada dia o nosso pão
        cotidiano." Livra-me da ideia de que oração precisa ser
        eloquente para ser genuína. Ensina-me também essa
        simplicidade confiante. Amém.`),
      },
      meditation: {
        prompt: t(`O modelo de oração que Jesus ensina é notavelmente
        breve e direto — pedidos concretos, cotidianos, sem retórica
        elaborada — um contraste com orações religiosas mais
        performáticas da época.`),
        questions: [
          'Você sente que precisa "orar bem" com palavras elaboradas, ou consegue orar com a simplicidade que Jesus ensinou?',
          'O que significa pedir "o pão cotidiano" — provisão diária, não acumulada — como modelo de confiança?',
          'Como o pedido de perdão junto ao compromisso de perdoar ("perdoa-nos... pois também nós perdoamos") desafia sua própria oração?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Santificado Seja o Teu Nome, Venha o Teu Reino',
          text: t(
            `Senhor Jesus, antes de nos ensinar a pedir pelo pão de cada dia, ensinaste a desejar que o teu nome seja santificado e o teu Reino venha. Alinha meus pedidos de hoje com o que mais importa para ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O Pai Nosso reordena nossos desejos: primeiro a honra de Deus e o seu Reino, depois o sustento e a proteção diária.`,
          ),
          questions: [
            'Suas orações começam mais pelas suas urgências ou pela adoração e entrega ao Reino de Deus?',
            'O que significa pedir que o Reino de Deus venha na sua casa hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Pedi, e Dar-se-vos-á',
        text: t(`Senhor, depois de ensinar a orar, encorajaste
        persistência: "pedi, e dar-se-vos-á; buscai e achareis; batei,
        e abrir-se-vos-á." Não é oração de uma vez só, mas insistência
        confiante. Ajuda-me a não desistir de pedir, mesmo quando a
        resposta demora a chegar. Amém.`),
      },
      meditation: {
        prompt: t(`Os três verbos — pedir, buscar, bater — no tempo
        contínuo do grego original sugerem ação repetida, não um único
        pedido seguido de espera passiva.`),
        questions: [
          'Existe algo que você parou de pedir a Deus porque a resposta demorou demais?',
          'O que a persistência ensinada aqui — pedir continuamente, não apenas uma vez — muda sobre como você deveria orar?',
          'Que pedido você precisa retomar hoje, com renovada confiança?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pela Sua Importunação Se Levantará',
          text: t(
            `Senhor Jesus, contaste a parábola do amigo à meia-noite para mostrar que tu não te incomodas com nossa insistência em oração. Dá-me coragem para bater à tua porta sem vergonha hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus nunca está dormindo nem irritado com nossas batidas; a parábola encoraja ousadia confiante na oração.`,
          ),
          questions: [
            'Por quem você precisa interceder com insistência hoje, como quem bate à porta à meia-noite?',
            'O que faz você hesitar em incomodar a Deus com pedidos recorrentes?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Quanto Mais Dará o Pai Celestial',
        text: t(`Senhor, encerramos a semana com tua garantia: "se vós,
        pois, sendo maus, sabeis dar boas dádivas aos vossos filhos,
        quanto mais dará o Pai celestial o Espírito Santo àqueles que
        lho pedirem." Se até pais imperfeitos sabem cuidar dos filhos,
        quanto mais tu, Pai perfeito, cuidas de mim. Que eu peça com
        essa confiança essa semana. Amém.`),
      },
      meditation: {
        prompt: t(`O argumento de Jesus é do menor para o maior — se
        até humanos imperfeitos ("sendo maus") sabem cuidar bem dos
        filhos, a bondade de Deus é necessariamente maior, não menor.`),
        questions: [
          'Você tende a duvidar da bondade de Deus mais do que confiaria na bondade de um pai humano imperfeito? Por quê?',
          'Esta semana — da fidelidade de Oséias à confiança ensinada na oração — o que te ensinou sobre a natureza da bondade de Deus?',
          'Que pedido específico você quer levar a Deus hoje, confiando nessa promessa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Arraigados em Cristo, Confiantes no Pai',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque tua dívida foi cravada na cruz e o Pai dá o Espírito Santo a quem pede. Que eu entre na próxima semana orando com simplicidade e confiança. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Identidade firme em Cristo e confiança infantil no Pai formam a base de uma vida de oração perseverante.`,
          ),
          questions: [
            'O que mais fortaleceu sua vida de oração nesta semana?',
            'Qual pedido você quer levar com perseverança na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 13 — Oséias 11:1-11 · Salmo 107:1-9, 43 · Colossenses 3:1-11 · Lucas 12:13-21
const proper13: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Quando Israel Era Menino, Eu o Amei',
        text: t(`Senhor, através de Oséias revelas um amor paternal
        profundo: "quando Israel era menino, eu o amei... eu ensinei
        aos de Efraim a andar; tomei-os nos meus braços." Mesmo diante
        da rejeição repetida, tua memória do amor original permanece.
        Lembra-me, quando me afasto, do amor que tiveste por mim desde
        o princípio. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem é intensamente parental — ensinar a andar,
        carregar nos braços — contrastando a ternura do cuidado
        original de Deus com a rejeição repetida que se seguiu.`),
        questions: [
          'Você consegue lembrar de um momento em que sentiu, de forma concreta, esse cuidado parental de Deus?',
          'Como a memória de um amor original pode sustentar uma relação mesmo diante de afastamento repetido?',
          'De que forma você tem "se afastado" apesar do cuidado contínuo de Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Com Cordas de Amor os Atraí',
          text: t(
            `Senhor, dizes em Oséias: "Atraí-os com cordas humanas, com laços de amor." Tu não nos arrastas à força, mas nos conquistas com bondade paciente. Obrigado por tua paciência comigo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O amor de Deus guia com ternura e paciência, mesmo quando não reconhecemos sua mão nos sustentando.`,
          ),
          questions: [
            'Onde você percebe os "laços de amor" de Deus te atraindo de volta hoje?',
            'Como responder a essa ternura com gratidão prática?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Eu Sou Deus e Não Homem',
        text: t(`Senhor, mesmo diante da infidelidade de Israel,
        decides: "não executarei o furor da minha ira... porque eu
        sou Deus e não homem." Um humano provavelmente teria desistido
        — tu não. Tua paciência não segue os limites da paciência
        humana. Que eu confie nessa diferença quando temo ter
        esgotado tua misericórdia. Amém.`),
      },
      meditation: {
        prompt: t(`Deus explicitamente contrasta sua própria natureza
        com a humana — "eu sou Deus e não homem" — como explicação
        para uma paciência que excede qualquer padrão humano razoável.`),
        questions: [
          'Você já temeu ter esgotado a paciência de Deus, tratando-a como se fosse limitada como a humana?',
          'Como essa diferença — "Deus e não homem" — muda a forma como você imagina os limites da misericórdia divina?',
          'O que significaria confiar nessa paciência sem usá-la como desculpa para continuar se afastando?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Meu Coração Está Comovido Dentro de Mim',
          text: t(
            `Senhor, antes de poupar o povo, revelas teu coração: "O meu coração está comovido dentro de mim, todas as minhas compaixões à uma se acendem." Tua misericórdia não é fria, mas compassiva e viva. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A compaixão de Deus em Oséias 11 é profunda e visceral; ele sofre com o afastamento dos filhos e se alegra em restaurá-los.`,
          ),
          questions: [
            'Como saber que Deus se comove por você muda sua forma de orar hoje?',
            'Por quem você pode ter compaixão hoje refletindo esse coração de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ele Satisfaz a Alma Sedenta',
        text: t(`Senhor, o salmista descreve peregrinos "desgarrados
        pelo deserto", "famintos e sedentos", que "clamaram ao Senhor
        na sua tribulação, e ele os livrou." Não importa quão perdido
        me sinta, tua provisão alcança até o deserto mais distante.
        Guia-me quando estiver desgarrado, e satisfaz minha própria
        sede espiritual hoje. Amém.`),
      },
      meditation: {
        prompt: t(`O padrão do salmo se repete: desgarramento, clamor,
        libertação — uma estrutura que se aplica a múltiplas formas de
        sofrimento ao longo do texto, sugerindo um princípio universal
        de resposta divina.`),
        questions: [
          'Em que sentido você se sente "desgarrado pelo deserto" agora — sem direção clara?',
          'O padrão do salmo sugere que o clamor precede a libertação. O que impede você de clamar mais abertamente?',
          'Que "fome e sede" espiritual você reconhece em si mesmo hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Louvem ao Senhor Pela Sua Bondade',
          text: t(
            `Senhor, o salmo repete: "Louvem ao Senhor pela sua bondade, e pelas suas maravilhas para com os filhos dos homens." Que a minha gratidão seja tão constante quanto os teus livramentos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O refrão do Salmo 107 lembra que toda resposta de Deus merece ser celebrada com louvor explícito.`,
          ),
          questions: [
            'Por qual livramento passado você pode louvar a Deus hoje?',
            'Como transformar a gratidão em hábito diário?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Buscai as Coisas que São de Cima',
        text: t(`Senhor, Paulo instrui: "buscai as coisas que são de
        cima... pensai nas coisas que são de cima, e não nas que são
        da terra." Não é negação da vida terrena, mas reorientação de
        prioridade — deixar que o que é eterno molde o que é
        temporal, não o contrário. Reordena minhas prioridades hoje
        nessa direção. Amém.`),
      },
      meditation: {
        prompt: t(`A repetição — "buscai... pensai" — nas mesmas coisas
        "de cima" enfatiza que essa reorientação exige atenção
        deliberada e contínua, não uma decisão única.`),
        questions: [
          'No seu dia a dia, quanto do seu pensamento é dedicado ao que é temporal versus ao que é eterno?',
          'O que significa, na prática, "buscar as coisas de cima" sem negligenciar responsabilidades terrenas reais?',
          'Que hábito diário ajudaria você a reorientar seu pensamento nessa direção?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Cristo É Tudo, e em Todos',
          text: t(
            `Senhor, em Colossenses 3, não há mais barreiras que dividam, porque "Cristo é tudo, e em todos". Que essa verdade guie o modo como trato cada pessoa hoje, com respeito e graça. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quando Cristo é tudo para nós, caem os preconceitos e nasce um novo modo de viver em comunidade.`,
          ),
          questions: [
            'Que atitude do "velho homem" (ira, malícia, mentira) você precisa despir hoje?',
            'Como viver de modo que Cristo seja visível em suas relações?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Que Farei? Não Tenho Onde Recolher',
        text: t(`Senhor Jesus, o homem rico da tua parábola, diante de
        uma colheita abundante, perguntou apenas a si mesmo: "que
        farei?" — sem nenhum pensamento sobre generosidade ou sobre
        ti. Sua abundância se tornou ocasião de isolamento, não de
        partilha. Examina minha própria reação diante da abundância —
        ela me leva a acumular ou a compartilhar? Amém.`),
      },
      meditation: {
        prompt: t(`Toda a deliberação interna do homem rico usa
        pronomes na primeira pessoa — "meus celeiros", "meus bens",
        "minha alma" — um monólogo inteiramente centrado em si mesmo,
        sem nenhuma menção a Deus ou a outros.`),
        questions: [
          'Ao enfrentar abundância ou sucesso, sua primeira reação tende a ser acumular ou compartilhar?',
          'O que a ausência total de Deus no raciocínio do homem rico revela sobre o verdadeiro perigo da autossuficiência?',
          'Que "celeiro maior" você está construindo, e para quem realmente serve?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Acautelai-vos e Guardai-vos da Avareza',
          text: t(
            `Senhor Jesus, advertiste: "Acautelai-vos e guardai-vos da avareza; porque a vida de qualquer não consiste na abundância do que possui." Liberta meu coração da ilusão de que ter mais me trará paz. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A vida verdadeira não é medida pelo tamanho da conta bancária ou dos celeiros, mas pela comunhão com Deus.`,
          ),
          questions: [
            'Onde a avareza ou a busca por acúmulo tem roubado sua paz?',
            'Que gesto de generosidade pode quebrar esse ciclo hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Insensato, Esta Noite Te Pedirão a Tua Alma',
        text: t(`Senhor, o julgamento sobre o homem rico foi abrupto:
        "insensato, esta noite te pedirão a tua alma; e o que tens
        preparado, para quem será?" Toda a segurança dele, construída
        em bens acumulados, se revelou ilusória diante da mortalidade.
        Ajuda-me a viver com a consciência honesta de que a vida não
        me pertence indefinidamente. Amém.`),
      },
      meditation: {
        prompt: t(`A palavra "insensato" na parábola não se refere à
        falta de inteligência prática — o homem havia planejado bem —
        mas à cegueira espiritual de não considerar Deus nem a
        mortalidade em seu planejamento.`),
        questions: [
          'Como a consciência da própria mortalidade deveria mudar suas decisões práticas sobre acumular versus compartilhar?',
          'Você já confundiu planejamento financeiro competente com sabedoria espiritual genuína?',
          'O que você "tem preparado" que, se a vida terminasse hoje, seria para quem?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Descansa, Come, Bebe e Folga',
          text: t(
            `Senhor, o rico planejava descansar nos bens acumulados, esquecendo que só tu sustentas o amanhã. Ensina-me a descansar em ti hoje, e não na ilusão de controle sobre o futuro. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Confiar o futuro a bens materiais é construir sobre areia; só Deus garante o nosso amanhã.`,
          ),
          questions: [
            'Em que planos você tem esquecido de incluir a vontade de Deus?',
            'Como viver hoje com leveza e propósito eterno?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Rico Para com Deus',
        text: t(`Senhor, encerramos a semana com a frase final da
        parábola: "assim é aquele que para si ajunta tesouros, e não
        é rico para com Deus." Existe uma riqueza que não se mede em
        celeiros, mas em relação genuína contigo e generosidade com os
        outros. Que eu busque essa riqueza esta semana, mais do que
        qualquer acúmulo material. Amém.`),
      },
      meditation: {
        prompt: t(`A frase final contrasta dois tipos de riqueza —
        "para si" versus "para com Deus" — sugerindo que a verdadeira
        medida de prosperidade não está no volume acumulado, mas na
        direção do coração.`),
        questions: [
          'Esta semana — do amor paternal de Oséias ao homem rico insensato — o que te ensinou sobre a diferença entre acumular e ser genuinamente rico?',
          'O que significaria, concretamente, ser "rico para com Deus" em vez de apenas "rico para si"?',
          'Que passo prático você pode dar esta semana para redirecionar acúmulo em generosidade?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Atraídos Pelo Amor, Livres da Avareza',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque nos atrais com laços de amor e nos chamas a buscar as coisas de cima. Guia meus passos na próxima semana com generosidade e foco eterno. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quem se sabe amado por Deus não precisa acumular celeiros para se sentir seguro.`,
          ),
          questions: [
            'O que você aprendeu sobre generosidade e prioridades nesta semana?',
            'Qual atitude prática de partilha você quer levar para a próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 14 — Isaías 1:1, 10-20 · Salmo 50:1-8, 22-23 · Hebreus 11:1-3, 8-16 · Lucas 12:32-40
const proper14: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Estou Farto dos Holocaustos',
        text: t(`Senhor, através de Isaías declaras: "de que me serve a
        mim a multidão de vossos sacrifícios? Estou farto." Ritual
        religioso sem justiça real te repugna, não te agrada. Examina
        minha própria religiosidade — ela é substituto conveniente
        para obediência real, ou expressão genuína de uma vida
        transformada? Amém.`),
      },
      meditation: {
        prompt: t(`Deus não rejeita o sistema sacrificial em si — ele
        rejeita sacrifícios oferecidos por mãos "cheias de sangue",
        praticados sem qualquer compromisso com justiça na vida
        cotidiana.`),
        questions: [
          'Você já usou prática religiosa — culto, oração, rituais — como substituto conveniente para mudança real de comportamento?',
          'O que significa, na prática, que Deus prefere justiça a rituais quando os dois entram em conflito?',
          'Que "ofertas vãs" você talvez esteja oferecendo a Deus, sem o compromisso real que ele pede junto?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aprendei a Fazer o Bem; Procurai o Que É Justo',
          text: t(
            `Senhor, em Isaías 1, tu não apenas reprovas a hipocrisia, mas mostras o caminho: "Aprendei a fazer o bem; procurai o que é justo; ajudai o oprimido; fazei justiça ao órfão." Transforma minha fé em cuidado prático. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A verdadeira conversão envolve aprender ativamente a fazer o bem e defender quem não tem voz.`,
          ),
          questions: [
            'Em que área você precisa "aprender a fazer o bem" de forma mais intencional esta semana?',
            'Quem ao seu redor precisa de defesa ou apoio concreto hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Brancos Como a Neve',
        text: t(`Senhor, depois de toda a acusação severa, ofereces algo
        surpreendente: "ainda que os vossos pecados são como a
        escarlata, eles se tornarão brancos como a neve." O
        julgamento não é a última palavra — é convite ao arrependimento
        genuíno, com promessa real de transformação. Recebe meu
        arrependimento hoje com essa mesma generosidade. Amém.`),
      },
      meditation: {
        prompt: t(`A oferta de transformação vem logo depois da
        acusação mais dura do capítulo — Deus não suaviza o pecado,
        mas também não o trata como definitivo e sem remédio.`),
        questions: [
          'Você tende a focar mais na severidade da acusação de Deus contra o pecado ou na generosidade da oferta de transformação que a segue?',
          'O que significa, para você, que mesmo pecado descrito como "escarlata" pode se tornar "branco como a neve"?',
          'Que área da sua vida você precisa trazer honestamente a Deus hoje, confiando nessa promessa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vinde Então, e Argui-me, Diz o Senhor',
          text: t(
            `Senhor, em vez de fechar a porta, tu convidas: "Vinde então, e argui-me." Obrigado porque nos chamas para conversar contigo com sinceridade e receber teu perdão purificador. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus abre espaço para o diálogo honesto e o arrependimento que restaura a aliança.`,
          ),
          questions: [
            'O que você tem evitado conversar com Deus ultimamente?',
            'Como responder hoje ao convite de se aproximar dele sem medo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Aquele Que Oferece Ações de Graças Me Glorifica',
        text: t(`Senhor, o salmista registra tua declaração: "aquele que
        oferece por sacrifício ações de graças me glorifica." Não é
        ritual elaborado que te honra mais, mas gratidão genuína,
        expressa de coração. Ensina-me a cultivar essa gratidão real,
        não apenas performática. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo, como Isaías, contrasta ritual vazio com
        substância real — aqui, especificamente, gratidão sincera
        como a verdadeira forma de honrar a Deus.`),
        questions: [
          'Sua gratidão a Deus é mais expressa em palavras ritualizadas ou em ações de graças genuínas do coração?',
          'Que motivo concreto de gratidão você poderia trazer a Deus hoje, de forma específica?',
          'Como cultivar gratidão diária muda a qualidade da sua relação com Deus, comparado a rituais isolados?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Invoca-me no Dia da Angústia',
          text: t(
            `Senhor, prometes no Salmo 50: "Invoca-me no dia da angústia; eu te livrarei, e tu me glorificarás." Que na hora da pressão eu corra primeiro para ti, e depois lembre de te agradecer. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus não quer nossos sacrifícios para suprir uma falta dele; ele quer nossa confiança na angústia e nossa gratidão no livramento.`,
          ),
          questions: [
            'Quando a angústia aperta, qual tem sido seu primeiro refúgio?',
            'Por qual livramento passado você pode glorificar a Deus hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Saiu, Sem Saber para Onde Ia',
        text: t(`Senhor, Abraão "sendo chamado, obedeceu, saindo para um
        lugar que havia de receber por herança; e saiu, sem saber para
        onde ia." A fé dele não exigia mapa completo — apenas
        confiança suficiente para o primeiro passo. Ajuda-me a dar
        passos de obediência mesmo quando não vejo o caminho completo
        à frente. Amém.`),
      },
      meditation: {
        prompt: t(`O texto enfatiza deliberadamente a incerteza — "sem
        saber para onde ia" — a fé de Abraão não era baseada em
        informação completa, mas em confiança no caráter de quem
        chamava.`),
        questions: [
          'Existe um chamado atual em sua vida onde você exige um "mapa completo" antes de dar o primeiro passo?',
          'Como a disposição de Abraão de sair "sem saber para onde ia" desafia sua necessidade de certeza total antes de agir?',
          'Que primeiro passo de obediência você poderia dar hoje, mesmo sem ver o caminho inteiro?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Fé É o Firme Fundamento',
          text: t(
            `Senhor, Hebreus define a fé como "o firme fundamento das coisas que se esperam, e a prova das coisas que se não veem". Firma meu coração naquilo que tu prometeste, mesmo antes de ver realizado. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A fé bíblica não é otimismo vago; é confiança sólida apoiada na fidelidade de Deus.`,
          ),
          questions: [
            'Em que área você precisa caminhar hoje pela fé e não apenas pelo que os olhos veem?',
            'O que sustenta sua esperança quando os resultados demoram?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Temas, Ó Pequeno Rebanho',
        text: t(`Senhor Jesus, disseste: "não temas, ó pequeno rebanho!
        porque a vosso Pai agradou dar-vos o reino." Antes de qualquer
        instrução sobre desapego material, vem essa garantia de
        segurança fundamental. Que essa certeza — de que já me deste o
        que mais importa — liberte-me do medo que alimenta o
        acúmulo ansioso. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus fala de um "pequeno rebanho" — reconhecendo
        explicitamente a vulnerabilidade real dos discípulos — mas
        fundamenta a coragem deles não em força própria, mas no prazer
        do Pai em dar o reino.`),
        questions: [
          'Você reconhece o medo, mesmo sutil, que alimenta seu próprio desejo de acumular segurança material?',
          'Como a certeza de já pertencer ao reino de Deus poderia libertar você desse medo hoje?',
          'O que significa ser um "pequeno rebanho" — vulnerável, mas não desamparado?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fazei Para Vós Bolsas Que Não Envelheçam',
          text: t(
            `Senhor Jesus, convidaste a investir em "um tesouro nos céus que nunca acaba, aonde não chega o ladrão e a traça não rói". Ensina-me a praticar generosidade que constrói tesouro eterno. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Tudo o que acumulamos só para nós se desgasta; o que partilhamos por amor ao Reino permanece para sempre.`,
          ),
          questions: [
            'Qual gesto de generosidade você pode praticar hoje pensando no tesouro eterno?',
            'O que tem consumido seus recursos sem deixar fruto duradouro?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Onde Estiver o Vosso Tesouro',
        text: t(`Senhor, disseste: "onde estiver o vosso tesouro, aí
        estará também o vosso coração." Não é apenas questão de
        posses, mas de direção do afeto — o que priorizo revela, com
        precisão, o que realmente amo. Examina meus tesouros atuais, e
        mostra-me se meu coração está alinhado com o que realmente
        importa. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus inverte a expectativa comum — normalmente
        pensamos que o coração determina onde investimos, mas ele
        sugere o oposto: onde investimos molda e revela o coração.`),
        questions: [
          'Se alguém observasse apenas onde você investe tempo, dinheiro e atenção, o que concluiria sobre seus verdadeiros valores?',
          'Existe uma discrepância entre o que você diz valorizar e onde realmente está seu "tesouro"?',
          'Que mudança prática de investimento — tempo, recursos — alinharia melhor seu coração com o que você quer priorizar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Estejam Cingidos os Vossos Lombos',
          text: t(
            `Senhor Jesus, pediste que estejamos prontos, com os lombos cingidos e as candeias acesas. Mantém minha fé desperta e ativa, não adormecida no conforto da rotina. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Estar com a candeia acesa significa viver cada dia com amor, serviço e expectativa pela presença do Senhor.`,
          ),
          questions: [
            'Onde a rotina tem apagado um pouco a chama da sua vigilância espiritual?',
            'Como manter sua "candeia acesa" nas tarefas simples de hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Numa Hora em Que Não Penseis',
        text: t(`Senhor, encerramos a semana com o alerta: "numa hora em
        que não penseis, virá o Filho do homem." Vigilância constante,
        não pânico ocasional, é o que pedes. Que eu viva esta semana —
        e todas as que vêm — com essa prontidão tranquila, não
        ansiosa, sabendo que estás sempre próximo. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem dos "servos vigiando" é de expectativa
        alegre, não medo — Jesus promete que ele mesmo os servirá
        quando chegar, invertendo a hierarquia esperada entre senhor e
        servos.`),
        questions: [
          'Sua expectativa da vinda de Cristo é mais de ansiedade ou de esperança alegre?',
          'Esta semana — de "estou farto de sacrifícios" à vigilância confiante — o que te ensinou sobre o que Deus realmente valoriza em você?',
          'O que significa viver "vigiando" de forma tranquila, não temerosa, esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Justiça, Gratidão e Fé Que Caminha',
          text: t(
            `Senhor, ao encerrar a semana, peço que a minha fé una justiça prática, gratidão sincera e obediência confiante como a de Abraão. Guia meus passos na semana que começa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Justiça no cotidiano, gratidão no louvor e vigilância serena formam o retrato de quem espera pelo Senhor.`,
          ),
          questions: [
            'O que mais desafiou você nesta semana entre Isaías 1, Hebreus 11 e Lucas 12?',
            'Qual passo de fé e generosidade você quer dar na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 15 — Isaías 5:1-7 · Salmo 80:1-2, 8-19 · Hebreus 11:29-12:2 · Lucas 12:49-56
const proper15: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Uma Canção de Amor a Respeito da Sua Vinha',
        text: t(`Senhor, Isaías canta uma "canção de amor" sobre uma
        vinha cuidadosamente plantada, cercada e cultivada — que ainda
        assim "deu uvas bravas". Tanto cuidado investido, e o
        resultado foi decepção. Examina o que tenho produzido com todo
        o cuidado que investiste em mim — estou dando fruto digno
        desse investimento? Amém.`),
      },
      meditation: {
        prompt: t(`O gênero da "canção de amor" torna a decepção ainda
        mais pungente — não é uma lista fria de queixas, mas uma
        expressão de mágoa genuína, de quem investiu com carinho e não
        viu o resultado esperado.`),
        questions: [
          'Você já decepcionou alguém que investiu genuinamente em você, apesar de todo o cuidado recebido?',
          'O que significa reconhecer que Deus não apenas exige fruto, mas se magoa genuinamente quando não o encontra?',
          'Que "uvas bravas" você reconhece na sua própria vida, apesar do cuidado que Deus investiu nela?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Que Mais Se Podia Fazer à Minha Vinha?',
          text: t(
            `Senhor, perguntas com franqueza na canção de Isaías: "Que mais se podia fazer à minha vinha que eu lhe não tenha feito?" Reconheço quanto já recebi de ti em graça e cuidado. Não quero desperdiçar teu investimento. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus não cobra colheita sem antes preparar a terra, cercar, cavar e cuidar pacientemente da vinha.`,
          ),
          questions: [
            'Por quais cuidados específicos de Deus na sua vida você precisa agradecer hoje?',
            'Que fruto bom você quer produzir em resposta a tanto cuidado?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Esperava Juízo, Eis Aqui Derramamento de Sangue',
        text: t(`Senhor, o jogo de palavras final de Isaías é devastador
        no original: esperavas "juízo" (mishpat) e encontraste
        "derramamento de sangue" (mispach); esperavas "justiça"
        (tsedaqah) e encontraste "clamor" (tse'aqah). Palavras quase
        idênticas, resultados opostos — a diferença sutil entre o que
        esperavas e o que recebeste. Ajuda-me a não confundir aparência
        de justiça com justiça real. Amém.`),
      },
      meditation: {
        prompt: t(`O trocadilho hebraico é praticamente impossível de
        traduzir perfeitamente, mas seu efeito é claro: a distância
        entre o que Deus esperava e o que encontrou era, ao mesmo
        tempo, sutil na forma e enorme no resultado.`),
        questions: [
          'Onde você já confundiu aparência de justiça com justiça real, por causa de semelhanças superficiais?',
          'Que áreas da sua vida ou comunidade têm apenas a forma da justiça, mas não a substância?',
          'O que ajudaria você a discernir, com mais clareza, a diferença sutil mas crucial entre os dois?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tirarei a Sua Sebe, e Será Pastada',
          text: t(
            `Senhor, em Isaías 5, a perda da proteção é consequência de persistir em uvas bravas. Guarda-me da teimosia que só aprende quando a cerca é retirada, e dá-me coração sensível à tua correção hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A disciplina de Deus visa despertar quem se acomodou na ingratidão e na injustiça.`,
          ),
          questions: [
            'Em que área você precisa responder logo à correção suave de Deus?',
            'Como praticar justiça simples nas suas relações de hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Trouxeste do Egito uma Videira',
        text: t(`Senhor, o salmista retoma a imagem da vinha, mas com
        súplica em vez de acusação: "trouxeste do Egito uma videira...
        volta-te, nós te rogamos; atende do céu, e vê, e visita esta
        videira." Onde Isaías anuncia julgamento, o salmo clama por
        restauração. Ensina-me a trazer minha própria decadência a ti
        com esse mesmo clamor honesto por restauração. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo usa a mesma imagem da vinha que Isaías, mas
        como oração de súplica desesperada, não como acusação —
        mostrando que a mesma verdade pode ser recebida com
        arrependimento e clamor, não apenas resignação ao juízo.`),
        questions: [
          'Diante de uma falha reconhecida, sua tendência é resignação silenciosa ou clamor ativo por restauração?',
          'O que significa "clamar" a Deus por restauração, em vez de simplesmente aceitar as consequências passivamente?',
          'Que área da sua vida você quer trazer diante de Deus hoje com esse mesmo tipo de súplica honesta?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Faze Resplandecer o Teu Rosto Sobre Nós',
          text: t(
            `Senhor, o refrão do Salmo 80 suplica: "Restaura-nos, ó Deus dos Exércitos; faze resplandecer o teu rosto, e seremos salvos." A nossa verdadeira restauração começa quando voltamos para a luz da tua presença. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Não basta melhorar por fora; a vida floresce quando o rosto de Deus brilha sobre nós em favor e graça.`,
          ),
          questions: [
            'Onde você precisa pedir hoje: "Restaura-nos, Senhor"?',
            'Como buscar a face de Deus antes de buscar soluções rápidas?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Uma Tão Grande Nuvem de Testemunhas',
        text: t(`Senhor, depois de listar exemplos de fé de gerações
        passadas, o autor de Hebreus conclui: "tendo pois tão grande
        nuvem de testemunhas ao redor de nós... corramos com paciência
        a carreira que nos está proposta." Não corro sozinho — há uma
        multidão de fiéis que vieram antes de mim, testemunhando que a
        fé vale a pena. Fortalece-me com essa comunhão invisível. Amém.`),
      },
      meditation: {
        prompt: t(`A "nuvem de testemunhas" não são espectadores
        passivos, mas exemplos ativos que encorajam — a mesma fé
        praticada por Abraão, Moisés e outros continua disponível como
        modelo e inspiração hoje.`),
        questions: [
          'Que exemplos de fé — de pessoas da Bíblia, da história ou da sua própria vida — mais te encorajam a continuar quando você quer desistir?',
          'Como a ideia de correr "cercado" por uma nuvem de testemunhas muda a experiência solitária da luta espiritual?',
          'Que "peso" você precisa "despojar" para correr com mais liberdade a carreira da fé?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Olhando Para Jesus, Autor e Consumador da Fé',
          text: t(
            `Senhor Jesus, para não cansar nem desanimar na corrida, preciso manter os olhos em ti, "autor e consumador da fé", que suportaste a cruz pela alegria que te estava proposta. Firma meu olhar em ti hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `As testemunhas encorajam, mas só Jesus sustenta a corrida até o fim; olhar para ele renova o fôlego.`,
          ),
          questions: [
            'O que tem desviado seu olhar de Jesus nesta semana?',
            'Como lembrar da alegria que espera por você em Cristo ajuda a perseverar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vim Lançar Fogo à Terra',
        text: t(`Senhor Jesus, disseste algo perturbador: "vim lançar
        fogo à terra; e que mais quero, se já está aceso?" Não vieste
        oferecer conforto fácil, mas transformação radical, mesmo que
        dolorosa. Não me deixes buscar um evangelho confortável demais
        para ser verdadeiro, evitando o fogo purificador que
        realmente preciso. Amém.`),
      },
      meditation: {
        prompt: t(`A linguagem do fogo aqui não é destruição
        arbitrária, mas purificação urgente — Jesus expressa quase
        impaciência por ver essa transformação já em curso se
        completar.`),
        questions: [
          'Você tende a preferir uma versão confortável do evangelho, evitando a transformação radical que ele pede?',
          'Que "fogo" purificador você suspeita que precisa passar, mesmo sabendo que será doloroso?',
          'Como a urgência de Jesus aqui — "que mais quero, se já está aceso" — desafia sua própria pressa (ou falta dela) em relação à transformação espiritual?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tenho de Ser Batizado Com Um Batismo',
          text: t(
            `Senhor Jesus, falaste da tua própria angústia até que o batismo da cruz se cumprisse. Obrigado porque não exigiste de nós um caminho que tu mesmo não tenhas trilhado primeiro por amor. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Antes de falar das divisões que o evangelho causa, Jesus aponta para a própria entrega na cruz.`,
          ),
          questions: [
            'Como o amor de Jesus na cruz dá sentido às renúncias que ele pede de nós?',
            'O que você precisa entregar hoje em resposta à entrega dele?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Trazer Paz, Mas Dissensão',
        text: t(`Senhor, disseste que não vieste "trazer paz à terra...
        mas antes dissensão" — até dentro de famílias. Seguir-te
        genuinamente pode custar relações confortáveis. Dá-me coragem
        para os conflitos que a fidelidade a ti eventualmente
        exigirá, sem buscar conflito desnecessário por si só. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não celebra a divisão como um bem em si — ele a
        reconhece como consequência inevitável de um compromisso
        radical que nem todos ao redor compartilharão.`),
        questions: [
          'Você já enfrentou tensão em relacionamentos por causa de um compromisso genuíno com sua fé?',
          'Como distinguir divisão que vem de fidelidade genuína daquela que vem de teimosia ou de julgamento desnecessário?',
          'Que relação na sua vida está sob tensão por causa de convicções que você não está disposto a abandonar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fidelidade Sem Perder a Ternura',
          text: t(
            `Senhor Jesus, quando a lealdade a ti gerar incompreensão até entre pessoas próximas, dá-me firmeza para não negociar a verdade e mansidão para continuar amando quem discorda. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Seguir Jesus pode criar tensões reais, mas nunca nos autoriza a tratar os outros com dureza ou desprezo.`,
          ),
          questions: [
            'Como manter firmeza nas convicções e amor respeitoso nas relações familiares?',
            'Por quem na sua família você quer orar hoje com ternura?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Como Não Sabeis Discernir Este Tempo?',
        text: t(`Senhor, encerramos a semana com tua crítica: "sabeis
        discernir a face da terra e do céu; como não sabeis então
        discernir este tempo?" Sabemos ler sinais óbvios, mas
        resistimos a ler os sinais espirituais mais importantes.
        Abre meus olhos para discernir o que realmente importa neste
        momento da minha vida. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não questiona a capacidade de discernimento das
        pessoas — elas claramente sabem ler o clima — ele questiona a
        vontade delas de aplicar esse mesmo discernimento a questões
        espirituais urgentes.`),
        questions: [
          'Esta semana — da vinha decepcionante de Isaías ao fogo urgente de Jesus — o que você percebe que Deus está tentando te mostrar agora?',
          'Que "sinais do tempo" espirituais você tem evitado discernir, apesar de perceber outros sinais claramente?',
          'O que ajudaria você a aplicar mais discernimento espiritual à sua própria vida esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Olhos em Jesus, Fruto Verdadeiro',
          text: t(
            `Senhor, ao encerrar a semana, peço que eu corra a carreira com os olhos em Jesus e produza frutos de justiça que alegrem o teu coração na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Discernir o tempo presente leva a abandonar pesos inúteis e correr com perseverança olhando para Cristo.`,
          ),
          questions: [
            'Que peso você quer deixar para trás ao iniciar a próxima semana?',
            'Qual fruto de justiça você quer cultivar nos próximos dias?',
          ],
        },
      },
    },
  },
];

// Próprio 16 — Jeremias 1:4-10 · Salmo 71:1-6 · Hebreus 12:18-29 · Lucas 13:10-17
const proper16: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Para Arrancar e Plantar, Derribar e Edificar',
        text: t(`Senhor, ao chamar Jeremias, definiste um propósito
        amplo: "eis que te dei... autoridade... para arrancar e
        derribar, para destruir e arruinar, para edificar e para
        plantar." Um chamado que inclui tanto demolição quanto
        construção. Ajuda-me a aceitar que parte do meu próprio
        chamado também pode exigir derrubar antes de plantar. Amém.`),
      },
      meditation: {
        prompt: t(`O chamado de Jeremias não é só de construção
        positiva — inclui explicitamente arrancar, derribar e destruir
        antes de edificar e plantar, um padrão desconfortável, mas
        necessário, de reforma genuína.`),
        questions: [
          'Que "arrancar e derribar" você tem evitado, preferindo pular direto para "edificar e plantar"?',
          'Como aceitar que reforma genuína, pessoal ou comunitária, muitas vezes exige demolição antes de construção?',
          'O que você precisaria derrubar hoje para que algo novo e melhor pudesse ser plantado no lugar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Antes Que Te Formasse no Ventre, Te Conheci',
          text: t(
            `Senhor, antes mesmo de Jeremias nascer, tu já o conhecias e o consagraste. Obrigado porque minha vida não é um acidente tardio; tu me conheces desde o princípio e tens propósito para os meus dias. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O chamado de Deus precede nossas inseguranças; somos conhecidos por ele antes de qualquer conquista ou falha.`,
          ),
          questions: [
            'Como saber que Deus já te conhecia antes de você nascer traz paz para suas inseguranças de hoje?',
            'Em que área você precisa confiar mais no propósito de Deus para você?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Digas: Eu Sou um Menino',
        text: t(`Senhor, Jeremias protestou: "não sei falar; porque sou
        um menino" — e respondeste rejeitando essa desculpa: "não
        digas: eu sou um menino." Minhas próprias inseguranças e
        limitações não são desculpa válida diante do teu chamado.
        Fortalece-me para agir mesmo quando me sinto despreparado. Amém.`),
      },
      meditation: {
        prompt: t(`Deus não nega a inexperiência de Jeremias, mas
        recusa aceitá-la como razão para inação — a suficiência viria
        da presença divina, não da preparação prévia do profeta.`),
        questions: [
          'Que "sou um menino" — desculpa de inadequação — você usa para adiar um chamado que reconhece internamente?',
          'Como a promessa "eu sou contigo para te livrar" muda a equação entre preparo próprio e suficiência divina?',
          'O que você faria diferente hoje se realmente confiasse que sua fraqueza não é obstáculo ao chamado de Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Que Ponho as Minhas Palavras na Tua Boca',
          text: t(
            `Senhor, estendeste a mão, tocaste a boca de Jeremias e disseste: "Eis que ponho as minhas palavras na tua boca." Quando eu não souber o que dizer, dá-me a tua palavra no momento certo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus não apenas envia; ele capacita e coloca suas palavras na boca de quem reconhece sua própria limitação.`,
          ),
          questions: [
            'Em que conversa difícil desta semana você precisa pedir que Deus coloque as palavras certas na sua boca?',
            'Como depender mais da capacitação de Deus do que da sua própria eloquência?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Esperarei Continuamente e Te Louvarei Cada Vez Mais',
        text: t(`Senhor, o salmista declara: "eu esperarei continuamente,
        e te louvarei cada vez mais." Não louvor decrescente com o
        tempo, mas crescente — quanto mais vivo, mais tenho razão para
        louvar. Que minha própria fé, com os anos, produza esse mesmo
        aumento, não o desgaste do hábito repetido. Amém.`),
      },
      meditation: {
        prompt: t(`O salmista, já na velhice (conforme o restante do
        salmo), não descreve louvor cansado ou diminuído — promete o
        oposto: aumento contínuo, um padrão raro de fé que cresce, não
        míngua, com o tempo.`),
        questions: [
          'Sua fé, com o passar dos anos, tem crescido em louvor ou se acomodado em hábito repetido?',
          'O que sustentaria em você esse mesmo padrão do salmista — louvor que aumenta, não diminui, com a idade?',
          'Como cultivar hoje um louvor que genuinamente cresce "cada vez mais", não apenas se mantém constante?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sê Tu a Minha Habitação Forte',
          text: t(
            `Senhor, o salmista pede: "Sê tu a minha habitação forte, à qual possa recorrer continuamente." Em meio às pressões do dia, quero correr para ti como meu abrigo habitual. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus não é apenas abrigo de emergência; ele é habitação contínua para quem confia nele desde a juventude.`,
          ),
          questions: [
            'Você tem recorrido a Deus apenas nas emergências ou habitado nele no dia a dia?',
            'Como fazer da oração um refúgio contínuo hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Um Reino que Não Pode Ser Abalado',
        text: t(`Senhor, o autor de Hebreus contrasta o monte Sinai
        aterrorizante com o Monte Sião, "a Jerusalém celestial" —
        "recebendo nós um reino que não pode ser abalado." Tantas
        coisas na minha vida são instáveis e passageiras. Ajuda-me a
        ancorar minha segurança no que realmente permanece, não no que
        pode ser abalado. Amém.`),
      },
      meditation: {
        prompt: t(`A comparação entre os dois montes — um de terror
        físico, outro de acolhimento festivo — representa a mudança
        radical na forma de se aproximar de Deus trazida por Cristo.`),
        questions: [
          'O que na sua vida você trata como estável, mas que na verdade "pode ser abalado"?',
          'Como a promessa de "um reino que não pode ser abalado" muda sua reação diante da instabilidade presente?',
          'O que significa, na prática, "retermos a graça" e servir "com reverência e temor" diante dessa segurança?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sirvamos a Deus Agradavelmente Com Reverência',
          text: t(
            `Senhor, porque recebemos um Reino inabalável, retenhamos a graça e te sirvamos de modo agradável, com reverência e santo temor. Que a minha gratidão nunca se torne descuidada diante da tua santidade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A segurança do Reino inabalável não produz indiferença, mas serviço alegre e reverente.`,
          ),
          questions: [
            'Sua confiança na graça de Deus tem produzido reverência e zelo no serviço?',
            'Como servir a Deus com alegria e respeito hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Estás Livre da Tua Enfermidade',
        text: t(`Senhor Jesus, ao ver uma mulher encurvada havia dezoito
        anos, imediatamente a chamaste e disseste: "estás livre da tua
        enfermidade." Ela não pediu — tu tomaste a iniciativa,
        respondendo a um sofrimento prolongado que ninguém mais parecia
        notar. Vê também as áreas da minha vida que carrego há anos,
        sem que eu tenha coragem de pedir libertação. Amém.`),
      },
      meditation: {
        prompt: t(`A mulher não pede cura — Jesus a nota, a chama, e age
        por iniciativa própria, diante de dezoito anos de sofrimento
        que a sinagoga inteira parecia ter aceitado como normal.`),
        questions: [
          'Existe algum sofrimento prolongado na sua vida que você já parou de esperar que fosse resolvido?',
          'Como a iniciativa de Jesus, sem pedido prévio, desafia a ideia de que você precisa "merecer" ou "pedir corretamente" a atenção de Deus?',
          'Quem ao seu redor carrega um fardo há tanto tempo que a comunidade já parou de notar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Logo Se Endireitou, e Glorificava a Deus',
          text: t(
            `Senhor Jesus, assim que impuseste as mãos sobre ela, "logo se endireitou, e glorificava a Deus". Ergue o que está encurvado em mim pelo peso dos anos, para que eu volte a olhar para cima com louvor. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O toque de Jesus devolve a postura ereta e o louvor a quem passou anos olhando apenas para o chão.`,
          ),
          questions: [
            'Que peso antigo tem mantido seu olhar preso ao chão em vez de erguido para Deus?',
            'Como o toque restaurador de Jesus pode renovar seu ânimo hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Esta Filha de Abraão',
        text: t(`Senhor, diante da indignação do chefe da sinagoga por
        curares no sábado, defendeste a mulher chamando-a de "esta
        filha de Abraão" — dignidade e pertencimento, não apenas caso
        clínico. Ajuda-me a reconhecer, em quem sofre ao meu redor,
        não um problema a resolver, mas uma pessoa com dignidade
        plena. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus argumenta a partir da lógica do próprio
        auditório religioso — se cuidam de animais no sábado, quanto
        mais deveriam cuidar de "uma filha de Abraão" presa há tanto
        tempo.`),
        questions: [
          'Você já tratou alguém sofrendo mais como "problema" a resolver do que como pessoa com dignidade plena?',
          'Como o título "filha de Abraão" — pertencimento à comunidade de fé — muda a urgência de cuidar dela?',
          'Que regra ou tradição você já priorizou, mesmo que inadvertidamente, acima do cuidado humano genuíno?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Convinha Soltar Desta Prisão no Dia de Sábado?',
          text: t(
            `Senhor Jesus, mostraste que o verdadeiro descanso do sábado existe para libertar, não para manter pessoas presas por formalismo. Dá-me um coração que sempre coloca a compaixão acima da rigidez. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O sábado foi feito para a vida e a libertação; qualquer regra religiosa que ignora a dor humana perde o seu sentido.`,
          ),
          questions: [
            'Onde você precisa escolher a compaixão em vez da rigidez hoje?',
            'Como honrar a Deus cuidando concretamente de alguém nesta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Todo o Povo Se Alegrava',
        text: t(`Senhor, encerramos a semana com a reação da multidão:
        "todo o povo se alegrava por todas as coisas gloriosas que
        eram feitas por ele." Enquanto os líderes religiosos se
        indignavam com regras quebradas, o povo comum reconhecia
        graça acontecendo diante deles. Ajuda-me a manter essa
        capacidade de alegria diante do que és, sem me perder em
        legalismo. Amém.`),
      },
      meditation: {
        prompt: t(`O contraste final é nítido: os "adversários"
        envergonhados versus "todo o povo" alegre — a mesma ação
        gerando reações opostas dependendo de onde estava o foco de
        cada grupo.`),
        questions: [
          'Esta semana — do chamado de Jeremias à cura da mulher encurvada — o que te ensinou sobre a diferença entre regra e graça genuína?',
          'Você tende a reagir a manifestações da graça de Deus mais com indignação (por regras quebradas) ou com alegria genuína?',
          'O que ajudaria você a cultivar mais dessa alegria simples diante das "coisas gloriosas" que Deus ainda faz?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Reino Inabalável, Graça Que Endireita',
          text: t(
            `Senhor, ao encerrar a semana, agradeço pelo Reino que não pode ser abalado e pela graça que endireita quem estava encurvado. Guia meus passos na próxima semana com coragem e alegria. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Confiar no Reino inabalável e celebrar a graça libertadora de Cristo preparam o coração para a semana que começa.`,
          ),
          questions: [
            'O que mais fortaleceu sua confiança nesta semana?',
            'Como você quer praticar compaixão e coragem na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 17 — Jeremias 2:4-13 · Salmo 81:1, 10-16 · Hebreus 13:1-8, 15-16 · Lucas 14:1, 7-14
const proper17: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Que Injustiça Acharam em Mim?',
        text: t(`Senhor, através de Jeremias perguntas: "que injustiça
        acharam em mim vossos pais, para se afastarem de mim?" Não há
        falha da tua parte que justifique o afastamento — só
        inconstância humana buscando "vaidade" em vez de fidelidade.
        Examina honestamente meus próprios motivos quando me afasto de
        ti. Amém.`),
      },
      meditation: {
        prompt: t(`A pergunta retórica de Deus não busca resposta —
        ela expõe a irracionalidade do afastamento: não havia razão
        legítima, apenas escolha livre de algo inferior.`),
        questions: [
          'Quando você já se afastou de Deus, havia realmente uma "injustiça" da parte dele, ou você buscava algo mais conveniente?',
          'O que a "vaidade" — coisas de nenhum proveito real — tem oferecido a você que parece atraente, mas não sustenta de fato?',
          'Como essa pergunta de Deus — sincera, não retórica de raiva — muda a forma como você entende seu próprio afastamento?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Disseram: Onde Está o Senhor?',
          text: t(
            `Senhor, em Jeremias 2, até os que conheciam a tua lei deixaram de perguntar: "Onde está o Senhor?" Guarda-me de viver a rotina religiosa no piloto automático, sem buscar de verdade a tua presença viva. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O afastamento raramente começa com rebeldia aberta; muitas vezes começa quando simplesmente paramos de buscar a Deus no dia a dia.`,
          ),
          questions: [
            'Em que área da sua rotina você tem agido sem perguntar pela direção de Deus?',
            'Como retomar hoje uma busca consciente pela presença dele?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Cisternas Rotas Que Não Retêm as Águas',
        text: t(`Senhor, dizes que "o meu povo fez duas maldades: a mim
        me deixaram, o manancial de águas vivas, e cavaram para si
        cisternas rotas, que não retêm as águas." Trocamos fonte
        infalível por armazenamento defeituoso. Examina quais
        "cisternas rotas" tenho cavado, esperando que satisfaçam sede
        que só tu podes saciar. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem é dupla — não apenas abandono da fonte, mas
        o esforço extra de "cavar" algo pior — o pecado exige mais
        trabalho do que confiar em Deus, e ainda assim não funciona.`),
        questions: [
          'Que "cisternas rotas" você tem cavado — trabalhando duro para conseguir algo que não sacia de verdade?',
          'Por que às vezes preferimos esforço próprio, mesmo ineficaz, a depender simplesmente da provisão de Deus?',
          'O que significaria voltar ao "manancial de águas vivas" hoje, em vez de continuar reparando cisternas quebradas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Manancial de Águas Vivas',
          text: t(
            `Senhor, tu és o manancial de águas vivas que nunca seca. Hoje eu paro de tentar encher reservatórios rachados e volto a beber diretamente da tua graça e da tua Palavra. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A água viva corre continuamente da fonte; não precisa ser estocada com ansiedade por quem permanece perto de Deus.`,
          ),
          questions: [
            'O que hoje está secando sua alma por estar longe da fonte?',
            'Que tempo específico você vai separar hoje para beber da Palavra?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Abre Bem a Tua Boca, e Eu a Encherei',
        text: t(`Senhor, o salmista registra tua promessa: "abre bem a
        tua boca, e eu a encherei." Uma imagem de expectativa
        confiante — não sobrevivência mínima, mas abundância. Ainda
        assim, "o meu povo não ouviu a minha voz". Não me deixes
        recusar a abundância que ofereces por teimosia ou distração.
        Amém.`),
      },
      meditation: {
        prompt: t(`A imagem de "abrir bem a boca" sugere expectativa
        infantil e confiante, mas o salmo lamenta que o povo, mesmo
        assim, não a aceitou — a recusa não vem de falta de oferta,
        mas de falta de disposição.`),
        questions: [
          'O que impede você de "abrir a boca" — expectativa confiante — diante da provisão que Deus oferece?',
          'Você já recusou abundância genuína de Deus porque estava distraído com outras coisas?',
          'O que mudaria se você vivesse esta semana com essa expectativa infantil de que Deus quer encher, não apenas manter?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se o Meu Povo Me Ouvisse',
          text: t(
            `Senhor, dizes com ternura no Salmo 81: "Ah, se o meu povo me ouvisse! Se Israel andasse nos meus caminhos!" Dá-me ouvidos dispostos para não perder o melhor que tens preparado para mim. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A obediência não é perda de liberdade; é o caminho pelo qual Deus nos alimenta com o melhor do trigo e mel da rocha.`,
          ),
          questions: [
            'Onde a teimosia tem impedido você de experimentar a paz da obediência?',
            'Qual instrução simples de Deus você quer ouvir e seguir hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Vos Esqueçais da Hospitalidade',
        text: t(`Senhor, o autor de Hebreus instrui: "não vos esqueçais
        da hospitalidade, porque por ela alguns, sem o saberem,
        hospedaram anjos." Cada pessoa que recebo pode carregar mais
        significado do que percebo no momento. Ajuda-me a praticar
        hospitalidade genuína, sem calcular antecipadamente quem
        "merece" minha atenção. Amém.`),
      },
      meditation: {
        prompt: t(`A referência a "hospedar anjos sem o saber" remete a
        histórias como a de Abraão em Mamre — a hospitalidade genuína
        não sabe, de antemão, o valor completo de quem está recebendo.`),
        questions: [
          'Como você pratica hospitalidade hoje — de forma calculada, ou aberta ao inesperado?',
          'Quem, recentemente, você recebeu (ou poderia receber) sem saber completamente o valor dessa presença na sua vida?',
          'O que significaria viver com mais abertura a receber estranhos, confiando que Deus pode estar presente de formas inesperadas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Jesus Cristo É o Mesmo Ontem, e Hoje, e Eternamente',
          text: t(
            `Senhor Jesus, em Hebreus 13 lemos: "Jesus Cristo é o mesmo ontem, e hoje, e eternamente." Em meio a tantas mudanças e incertezas, descanso na tua fidelidade imutável e na promessa de que nunca me deixarás. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A constância de Cristo é a âncora que nos permite amar os irmãos, acolher estranhos e viver sem avareza.`,
          ),
          questions: [
            'Como a imutabilidade de Jesus traz segurança para enfrentar as mudanças desta semana?',
            'Que preocupação financeira ou pessoal você precisa entregar a quem prometeu nunca te desamparar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Reclina-te no Último Lugar',
        text: t(`Senhor Jesus, ao ver convidados escolhendo os melhores
        lugares num banquete, aconselhaste: "reclina-te no último
        lugar." Não é falsa modéstia — é confiança de que o
        reconhecimento verdadeiro não precisa ser conquistado à força.
        Livra-me da ansiedade de garantir meu próprio lugar de
        destaque. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus observa o comportamento social real dos
        convidados antes de propor a parábola — sua instrução nasce
        de uma dinâmica humana universal de busca por status, não de
        um cenário abstrato.`),
        questions: [
          'Você já se pegou, como os convidados observados por Jesus, competindo sutilmente por posição ou reconhecimento?',
          'O que significaria genuinamente "reclinar-se no último lugar", sem esperar secretamente ser promovido?',
          'Como distinguir humildade real da falsa humildade que ainda busca elogio pela própria modéstia?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todo Aquele Que Se Exalta Será Humilhado',
          text: t(
            `Senhor Jesus, ensinaste que "qualquer que a si mesmo se exalta será humilhado, e aquele que a si mesmo se humilha será exaltado". Guarda-me da autopromoção e dá-me humildade verdadeira. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `No Reino de Deus, o caminho para cima passa pela humildade sincera, não pela disputa de lugares.`,
          ),
          questions: [
            'Onde você tem buscado reconhecimento humano em vez de descansar na aprovação de Deus?',
            'Como praticar humildade discreta no seu trabalho ou família hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Convida os Pobres, os Aleijados, os Mancos',
        text: t(`Senhor, disseste também: "quando deres um banquete,
        convida os pobres, os aleijados, os mancos e os cegos" — quem
        não pode retribuir o favor. A generosidade que realmente
        importa é a que não espera retorno. Examina minha própria
        generosidade — ela é calculada ou genuinamente livre? Amém.`),
      },
      meditation: {
        prompt: t(`Jesus especifica exatamente as pessoas socialmente
        menos "úteis" para retribuição — a instrução desafia
        diretamente a lógica de reciprocidade que governa a maior
        parte da hospitalidade social.`),
        questions: [
          'Sua generosidade tende a ser calculada — esperando retorno, mesmo que social — ou genuinamente livre?',
          'Quem em sua vida ou comunidade se encaixaria hoje na categoria de "quem não pode retribuir"?',
          'O que impede você de praticar esse tipo de generosidade sem cálculo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Chames Só os Teus Amigos ou Vizinhos Ricos',
          text: t(
            `Senhor Jesus, confrontaste o hábito de convidar apenas quem pode retribuir o convite. Alarga minha mesa e meu coração para incluir quem costuma ficar de fora. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A mesa do cristão reflete a graça de Deus quando se abre para quem não tem moeda de troca social.`,
          ),
          questions: [
            'Quem você pode incluir, convidar ou ajudar hoje sem esperar nada em troca?',
            'Como a sua hospitalidade pode refletir melhor a graça gratuita de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Retribuído na Ressurreição dos Justos',
        text: t(`Senhor, encerramos a semana com tua promessa: quem
        pratica generosidade sem esperar retorno "será
        bem-aventurado; porque eles não têm com que te retribuir; pois
        retribuído te será na ressurreição dos justos." A recompensa
        real não é imediata, mas certa. Ajuda-me a viver com essa
        paciência que confia numa recompensa além do presente. Amém.`),
      },
      meditation: {
        prompt: t(`A promessa desloca a recompensa para além do
        horizonte imediato — "na ressurreição dos justos" — exigindo
        uma fé que investe sem esperar retorno visível e rápido.`),
        questions: [
          'Esta semana — das cisternas rotas de Jeremias à generosidade sem cálculo de Jesus — o que te ensinou sobre onde buscar recompensa verdadeira?',
          'Você consegue investir em generosidade genuína confiando numa recompensa que talvez não veja logo?',
          'Que ato concreto de generosidade sem cálculo você pode praticar esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sacrifício de Louvor e Beneficência',
          text: t(
            `Senhor, ao encerrar a semana, lembro de Hebreus 13: "Não vos esqueçais da beneficência e comunicação, porque com tais sacrifícios Deus se agrada." Guia meus passos na próxima semana com humildade e mãos abertas. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Beber da fonte viva de Deus nos liberta das cisternas rotas e nos capacita a praticar o bem sem esperar retorno.`,
          ),
          questions: [
            'O que mais marcou sua semana entre Jeremias 2, Hebreus 13 e Lucas 14?',
            'Qual gesto de beneficência você quer praticar na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 18 — Jeremias 18:1-11 · Salmo 139:1-6, 13-18 · Filemom 1:1-21 · Lucas 14:25-33
const proper18: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Como o Barro na Mão do Oleiro',
        text: t(`Senhor, observando o oleiro remodelar um vaso
        estragado, revelaste: "como o barro na mão do oleiro, assim
        sois vós na minha mão." Quando algo em mim se estraga, tu não
        descartas — tu remodelas. Confio nesse processo, mesmo quando
        implica pressão e reformulação dolorosa. Amém.`),
      },
      meditation: {
        prompt: t(`O oleiro não joga fora o barro estragado — ele o
        remodela "conforme pareceu bem aos seus olhos", uma imagem de
        paciência criativa diante da falha, não de descarte.`),
        questions: [
          'Você já experimentou ser "remodelado" por Deus depois de algo em você ter se "estragado"?',
          'Como essa imagem — barro sendo refeito, não descartado — muda sua visão sobre falhas próprias?',
          'Que área da sua vida está atualmente "nas mãos do oleiro", sendo remodelada de forma que ainda não entende completamente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Desce à Casa do Oleiro',
          text: t(
            `Senhor, antes de falar a Jeremias, tu o mandaste descer à casa do oleiro para ver com os próprios olhos. Dá-me um coração disposto a descer e aprender com o que fazes nas coisas simples do meu dia. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A sabedoria muitas vezes exige descer do orgulho para observar pacientemente o trabalho silencioso de Deus.`,
          ),
          questions: [
            'Onde você precisa ser mais paciente com o ritmo lento do Oleiro na sua vida?',
            'O que Deus está moldando em você neste momento?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Convertei-vos Pois Agora',
        text: t(`Senhor, mesmo diante de julgamento anunciado, o convite
        permanece aberto: "convertei-vos pois agora cada um do seu mau
        caminho." O anúncio de consequências nunca fecha a porta do
        arrependimento enquanto ainda há tempo. Que eu responda hoje,
        sem adiar, a qualquer convite de mudança que reconheço
        necessário. Amém.`),
      },
      meditation: {
        prompt: t(`A promessa de Deus de "arrepender-se do mal" caso
        haja conversão genuína revela uma relação dinâmica, não
        determinismo fixo — a resposta humana genuinamente importa e
        pode mudar o curso anunciado.`),
        questions: [
          'Existe um "mau caminho" que você reconhece, mas continua adiando abandonar?',
          'Como a disposição de Deus de reconsiderar, diante de arrependimento real, muda sua urgência em responder hoje?',
          'O que significaria "converter-se agora", sem mais adiamento, numa área específica da sua vida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fazei Bons os Vossos Caminhos e as Vossas Ações',
          text: t(
            `Senhor, em Jeremias 18, o chamado é concreto: melhorar os caminhos e as ações. Não quero ficar apenas em intenções abstratas; dá-me graça para mudar atitudes reais hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O arrependimento verdadeiro se traduz em mudança concreta de direção e de hábitos diários.`,
          ),
          questions: [
            'Qual hábito pequeno, mas concreto, você precisa corrigir hoje?',
            'Como transformar boas intenções em obediência prática nesta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Tu Me Sondas, e Me Conheces',
        text: t(`Senhor, o salmista declara: "tu me sondas, e me
        conheces... tal conhecimento é maravilhoso demais para mim."
        Não há nada em mim escondido de ti — meus pensamentos, meu
        andar, meu deitar. Que essa consciência não me aterrorize,
        mas me console: sou plenamente conhecido, e ainda assim
        amado. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo descreve um conhecimento total e íntimo —
        "antes de haver palavra na minha língua" — e ainda assim
        conclui em maravilhamento grato, não em vergonha ou medo.`),
        questions: [
          'A ideia de ser completamente conhecido por Deus, em cada pensamento e ação, te causa mais conforto ou desconforto?',
          'O que mudaria se você vivesse com a certeza plena de "esmeradamente tecido" — formado com cuidado deliberado, não acidente?',
          'Como transformar o conhecimento total de Deus sobre você de fonte de medo em fonte de intimidade genuína?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Os Teus Olhos Viram o Meu Corpo Ainda Informe',
          text: t(
            `Senhor, antes mesmo de qualquer dia meu existir, todos eles estavam escritos no teu livro. Descanso hoje na certeza de que minha vida foi tecida por tuas mãos com cuidado e propósito. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Não somos fruto do acaso; fomos pensados e formados com atenção pessoal pelo Criador.`,
          ),
          questions: [
            'Como lembrar que seus dias estão nas mãos de Deus acalma sua ansiedade sobre o futuro?',
            'Pelo que você pode louvar a Deus no Salmo 139 hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Já Como Escravo, Mas Como Irmão',
        text: t(`Senhor, Paulo pede a Filemom que receba Onésimo, antes
        escravo fugitivo, "não já como escravo, antes mais do que
        escravo, como irmão amado." O evangelho transforma
        radicalmente as relações humanas mais estabelecidas. Examina
        onde ainda trato alguém segundo categorias antigas de status,
        quando o evangelho pede algo novo. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não usa sua autoridade apostólica para exigir
        — "embora tenha em Cristo plena liberdade para te mandar" —
        ele opta por apelar ao amor, deixando a decisão genuinamente
        livre a Filemom.`),
        questions: [
          'Existe uma relação em sua vida onde categorias antigas de status ou poder precisam ser transformadas pelo evangelho?',
          'Por que Paulo escolhe apelar ao amor em vez de exigir com autoridade, mesmo tendo esse direito?',
          'O que significa reconhecer alguém como "irmão amado" que a sociedade categoriza de forma inferior?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Em Alguma Coisa Te Fez Dano, Põe Isso na Minha Conta',
          text: t(
            `Senhor, Paulo assumiu a dívida de Onésimo diante de Filemom: "Põe isso na minha conta." Obrigado porque em Cristo fizeste o mesmo por mim, pagando o que eu jamais poderia quitar. Ensina-me a perdoar assim. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O gesto de Paulo em Filemom reflete o próprio evangelho: Cristo assume a nossa dívida para nos reconciliar.`,
          ),
          questions: [
            'Há alguém que te causou dano e a quem você pode oferecer perdão gratuito hoje?',
            'Como a graça recebida de Cristo facilita a reconciliação com quem falhou com você?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Pode Ser Meu Discípulo',
        text: t(`Senhor Jesus, tuas palavras são chocantes: "se alguém
        vier a mim, e não aborrecer a pai e mãe... não pode ser meu
        discípulo." Não é ódio literal, mas prioridade absoluta —
        nenhuma lealdade, por mais legítima, pode competir com meu
        compromisso contigo. Examina onde coloco outras lealdades
        acima da minha entrega a ti. Amém.`),
      },
      meditation: {
        prompt: t(`A linguagem hiperbólica semítica de "aborrecer"
        expressava contraste de prioridade extrema, não ódio literal —
        um recurso retórico comum que enfatizava o quanto o
        discipulado exigia primazia absoluta.`),
        questions: [
          'Que relação ou lealdade você teria dificuldade de subordinar ao seu compromisso com Cristo, se fosse necessário?',
          'Como distinguir prioridade absoluta a Deus de negligência real das responsabilidades familiares?',
          'O que essa exigência radical revela sobre a seriedade com que Jesus trata o discipulado, em contraste com um compromisso superficial?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Levar a Sua Cruz e Vir Após Mim',
          text: t(
            `Senhor Jesus, disseste que quem não leva a sua cruz e não vem após ti não pode ser teu discípulo. Dá-me firmeza para aceitar as renúncias diárias que o seguimento fiel exige. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Tomar a cruz não é procurar sofrimento sem sentido, mas permanecer fiel a Cristo mesmo quando a obediência custa caro.`,
          ),
          questions: [
            'Que pequena renúncia diária você tem evitado fazer para seguir Jesus mais de perto?',
            'Como a cruz de Cristo fortalece você para carregar a sua hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Calcular as Despesas',
        text: t(`Senhor, perguntaste: "qual de vós, querendo edificar
        uma torre, não se senta primeiro a calcular as despesas?"
        Discipulado exige avaliação honesta do custo, não entusiasmo
        impulsivo que depois esfria. Ajuda-me a contar o custo
        real de te seguir, e ainda assim escolher segui-lo com os
        olhos abertos. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não desencoraja o discipulado com essas
        parábolas — ele deseja compromisso informado e duradouro, não
        entusiasmo momentâneo que colapsa diante da primeira
        dificuldade real.`),
        questions: [
          'Você já começou algo espiritualmente com entusiasmo, mas sem calcular o custo real, e depois desistiu?',
          'O que significaria, hoje, "calcular o custo" honesto do seu próprio discipulado?',
          'Como um compromisso informado, contando o custo, é diferente — e mais duradouro — do que entusiasmo impulsivo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Não Aconteça Que, Havendo Posto os Alicerces...',
          text: t(
            `Senhor Jesus, ninguém começa uma torre sem pensar em como terminá-la. Dá-me perseverança para não ser cristão apenas de começos empolgados, mas de fidelidade até o fim. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O discipulado maduro valoriza a constância ao longo dos anos mais do que a emoção de um único momento.`,
          ),
          questions: [
            'Em que área você começou bem, mas precisa renovar a perseverança hoje?',
            'O que sustenta sua constância nos dias comuns?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Renunciar a Tudo Quanto Possui',
        text: t(`Senhor, encerramos a semana com a exigência final:
        "todo aquele dentre vós que não renuncia a tudo quanto possui,
        não pode ser meu discípulo." Não é necessariamente abandono
        literal de posses, mas disposição interior de soltar qualquer
        coisa que compita com meu compromisso contigo. Examina o que
        ainda me apego com mais força do que a ti. Amém.`),
      },
      meditation: {
        prompt: t(`A exigência final resume as parábolas anteriores —
        seguir Jesus exige disposição total, não parcial, mesmo que a
        prática concreta dessa renúncia varie de pessoa para pessoa.`),
        questions: [
          'Esta semana — do barro remodelado à renúncia radical exigida por Jesus — o que te ensinou sobre o tipo de entrega que Deus pede?',
          'O que você mais teria dificuldade de "renunciar" se Deus pedisse isso claramente?',
          'Como distinguir renúncia interior genuína de abandono literal desnecessário de responsabilidades legítimas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nas Mãos do Oleiro, Livres Para Seguir',
          text: t(
            `Senhor, ao encerrar a semana, entrego-me novamente às tuas mãos de Oleiro. Remodela o que for preciso e dá-me um coração reconciliado e firme para a semana que começa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ser moldado por Deus e reconciliar-se com os irmãos preparam o coração para seguir Cristo sem reservas.`,
          ),
          questions: [
            'O que você aprendeu sobre entrega e reconciliação nesta semana?',
            'Qual passo prático de perseverança você quer dar na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 19 — Jeremias 4:11-12, 22-28 · Salmo 14 · 1 Timóteo 1:12-17 · Lucas 15:1-10
const proper19: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'São Sábios para Fazerem o Mal',
        text: t(`Senhor, dizes do teu povo: "são sábios para fazerem o
        mal, mas não sabem fazer o bem." Uma inteligência real,
        desperdiçada em direção errada — sabedoria prática torcida
        contra seu próprio propósito. Examina onde tenho usado minha
        própria capacidade e engenho para fins que não te
        glorificam. Amém.`),
      },
      meditation: {
        prompt: t(`A acusação não é de estupidez, mas de sabedoria mal
        direcionada — as mesmas capacidades que poderiam produzir bem
        são empregadas, com competência real, para o mal.`),
        questions: [
          'Existe alguma capacidade ou talento seu que você já usou de forma competente, mas para fins que não honravam a Deus?',
          'O que significa "não saber fazer o bem" mesmo tendo inteligência suficiente para o mal?',
          'Como redirecionar sua própria sabedoria e engenho para propósitos que realmente glorificam Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porque Não Me Conhecem, São Filhos Néscios',
          text: t(
            `Senhor, em Jeremias 4, a raiz da insensatez era não te conhecer de verdade. Que a minha inteligência e criatividade estejam sempre ancoradas no conhecimento íntimo do teu caráter. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Conhecer a Deus transforma a direção dos nossos talentos, tirando-os do egoísmo e colocando-os a serviço do bem.`,
          ),
          questions: [
            'Como você pode usar um talento seu para fazer o bem de forma intencional hoje?',
            'O que falta para você conhecer a Deus mais profundamente além da teoria?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'De Todo Não a Consumirei',
        text: t(`Senhor, mesmo diante de um julgamento devastador
        anunciado — "toda a terra ficará assolada" —, prometes: "de
        todo, porém, não a consumirei." Mesmo no meio da disciplina
        mais severa, tu preservas um remanescente, uma esperança que
        não se apaga completamente. Agarro-me a essa promessa quando
        as consequências das minhas próprias falhas parecem
        totais. Amém.`),
      },
      meditation: {
        prompt: t(`A promessa de preservação parcial em meio a um
        julgamento quase total revela um padrão constante no caráter
        de Deus: mesmo a disciplina mais severa nunca é destruição
        completa e definitiva.`),
        questions: [
          'Você já viveu um período de consequências severas que, olhando para trás, ainda continha algum resquício de esperança preservada?',
          'O que significa confiar que Deus "não consumirá de todo", mesmo diante das piores consequências das suas próprias escolhas?',
          'Como essa promessa muda sua forma de enfrentar disciplina ou correção difícil hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Terra Estava Sem Forma e Vazia',
          text: t(
            `Senhor, Jeremias vê a terra voltar ao caos "sem forma e vazia" diante do pecado, mas tu continuas sendo o Criador que traz luz e ordem outra vez. Refaz o que parece em ruínas em mim. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O pecado desfaz a criação, mas a misericórdia de Deus preserva sempre uma semente de nova criação.`,
          ),
          questions: [
            'Onde você precisa convidar o Espírito de Deus para trazer ordem ao caos hoje?',
            'Que sinal pequeno de esperança você já consegue enxergar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Diz o Néscio no Seu Coração',
        text: t(`Senhor, o salmista descreve alguém que declara "não há
        Deus" e, consequentemente, se corrompe. A negação prática da
        tua existência não é apenas erro intelectual, mas leva a
        consequências morais concretas. Examina se, mesmo confessando
        crer em ti, algumas áreas da minha vida funcionam como se
        Deus não existisse. Amém.`),
      },
      meditation: {
        prompt: t(`A "negação" do salmo não é necessariamente ateísmo
        filosófico formal, mas viver como se Deus não observasse —
        uma negação prática mais comum do que a teórica.`),
        questions: [
          'Existe alguma área da sua vida onde você age, na prática, como se Deus não estivesse observando?',
          'Como distinguir crença intelectual em Deus de uma vida que realmente reflete essa crença em cada decisão?',
          'O que ajudaria você a viver de forma mais consistente com o que professa crer?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Oxalá Viesse de Sião a Salvação',
          text: t(
            `Senhor, o Salmo 14 termina com um anseio: "Oxalá viesse de Sião a salvação de Israel!" Quando o mundo parecer corrupto demais, sustenta em mim a alegria pela tua redenção que já chegou em Cristo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Diante da corrupção humana, a esperança do salmista não está em reformas superficiais, mas na salvação que vem de Deus.`,
          ),
          questions: [
            'O que hoje tem roubado sua alegria na salvação de Cristo?',
            'Como você pode expressar esperança cristã em um ambiente cínico?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Dos Quais Sou Eu o Principal',
        text: t(`Senhor, Paulo declara, sem meias palavras: "Cristo
        Jesus veio ao mundo para salvar os pecadores, dos quais sou eu
        o principal." Não uma falsa modéstia, mas honestidade profunda
        sobre sua própria história de perseguição violenta da igreja.
        Ajuda-me a essa mesma honestidade sobre minha própria condição
        diante da tua graça. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo usa o presente do verbo — "sou eu o principal",
        não "era" — sugerindo que a consciência da própria condição de
        pecador permanece viva, não como culpa paralisante, mas como
        humildade constante.`),
        questions: [
          'Você mantém uma consciência honesta e presente da sua própria necessidade de graça, ou ela diminui com o tempo?',
          'Como Paulo transforma sua pior história — perseguidor da igreja — em testemunho da paciência de Deus, em vez de escondê-la?',
          'O que significaria para você usar sua própria história de falha como testemunho, não como vergonha escondida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Em Mim Mostrasse Toda a Sua Longanimidade',
          text: t(
            `Senhor Jesus, Paulo entendeu que foi alcançado para servir de exemplo da tua longanimidade a todos os que haveriam de crer. Que a paciência que tiveste comigo encoraje outros a voltarem para ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ninguém está longe demais da graça; a misericórdia de Cristo com Paulo prova que há esperança para todos.`,
          ),
          questions: [
            'Para quem a sua história de graça pode servir de encorajamento hoje?',
            'Você já desistiu de orar por alguém por achar que a pessoa está longe demais?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Este Recebe Pecadores, e Come com Eles',
        text: t(`Senhor Jesus, os fariseus murmuravam contra ti porque
        "recebes pecadores, e comes com eles" — a acusação era,
        involuntariamente, exatamente o que fazias de bom. Que eu não
        seja como eles, criticando aquilo que deveria me atrair mais
        para ti: tua disposição de receber quem outros rejeitam. Amém.`),
      },
      meditation: {
        prompt: t(`A acusação dos fariseus, pensada como condenação, é
        de fato uma descrição precisa e positiva do evangelho — Jesus
        realmente recebe pecadores e come com eles, sem hesitação.`),
        questions: [
          'Você já criticou, mesmo que involuntariamente, algo em Deus ou na igreja que na verdade era graça genuína em ação?',
          'Como a acusação dos fariseus, sendo verdadeira, revela o coração real do evangelho?',
          'Quem, ao seu redor, você trataria com a mesma reserva que os fariseus tratavam os "pecadores e publicanos"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Alegrai-vos Comigo, Porque Achei',
          text: t(
            `Senhor Jesus, tanto na ovelha quanto na dracma perdida, quem encontra chama amigos e vizinhos para celebrar. Dá-me um coração que se alegra sinceramente com cada passo de retorno ao teu Reino. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O evangelho de Lucas 15 é marcado por festa compartilhada; a graça nunca é celebrada em silêncio frio.`,
          ),
          questions: [
            'Qual motivo de alegria espiritual você pode celebrar com alguém hoje?',
            'Como acolher com festa quem está dando os primeiros passos de volta à fé?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vai Após a Perdida Até Que a Encontre',
        text: t(`Senhor, na parábola da ovelha perdida, o pastor deixa
        as noventa e nove "e vai após a perdida até que a encontre."
        Não espera passivamente que ela retorne — busca ativamente,
        com persistência. Obrigado por me buscares dessa forma mesmo
        quando eu me afastei sem perceber completamente. Amém.`),
      },
      meditation: {
        prompt: t(`A busca do pastor é ativa e persistente — "até que a
        encontre" — não uma busca que desiste após tentativa breve,
        mas compromisso total com o resgate da ovelha perdida.`),
        questions: [
          'Você já sentiu essa busca ativa de Deus num momento em que estava afastado, mesmo sem procurá-lo primeiro?',
          'O que significa que Deus busca "até encontrar", não desiste diante de resistência ou tempo prolongado?',
          'Quem em sua vida você é chamado a buscar dessa mesma forma persistente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Põe-na Sobre os Seus Ombros, Cheio de Júbilo',
          text: t(
            `Senhor Jesus, quando encontras a ovelha cansada, tu não a tocas com vara, mas a colocas sobre os ombros, cheio de júbilo. Obrigado porque nos carregas quando não temos forças para voltar. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A restauração de Cristo não é humilhante; o Pastor carrega nos ombros quem se perdeu e festeja o retorno.`,
          ),
          questions: [
            'Em que área você precisa deixar Jesus te carregar hoje em vez de tentar provar força?',
            'Como tratar com a mesma ternura alguém que errou?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Maior Alegria no Céu',
        text: t(`Senhor, encerramos a semana com tua declaração: "haverá
        maior alegria no céu por um pecador que se arrepende, do que
        por noventa e nove justos que não necessitam de
        arrependimento." A celebração pelo retorno de quem se perdeu é
        genuína e desproporcional. Ajuda-me a compartilhar dessa
        mesma alegria pelo arrependimento de outros, sem inveja ou
        ressentimento. Amém.`),
      },
      meditation: {
        prompt: t(`A comparação numérica — mais alegria por um do que
        por noventa e nove — desafia deliberadamente a lógica humana
        de proporcionalidade, revelando um coração paternal, não
        contábil.`),
        questions: [
          'Esta semana — da sabedoria torcida em Jeremias à busca ativa do pastor — o que te ensinou sobre o coração de Deus por quem se perde?',
          'Você consegue genuinamente se alegrar pelo retorno de alguém, mesmo que sua própria fidelidade pareça "menos celebrada" em comparação?',
          'Que "ovelha perdida" em sua vida ou comunidade você poderia buscar ativamente esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Longanimidade Que Busca e Celebra',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque tua longanimidade alcançou até o principal dos pecadores e teu amor busca quem se perdeu. Guia meus passos na próxima semana com humildade e alegria. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Humildade diante da própria necessidade de graça e alegria pelo resgate dos outros marcam o discípulo maduro.`,
          ),
          questions: [
            'O que mais tocou você nesta semana entre 1 Timóteo 1 e Lucas 15?',
            'Quem você quer alcançar com acolhimento e paciência na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 20 — Jeremias 8:18-9:1 · Salmo 79:1-9 · 1 Timóteo 2:1-7 · Lucas 16:1-13
const proper20: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Quem Me Dera Que a Minha Cabeça Se Tornasse em Águas',
        text: t(`Senhor, Jeremias, o "profeta chorão", clama: "quem me
        dera que a minha cabeça se tornasse em águas, e os meus olhos
        numa fonte de lágrimas, para que eu chorasse de dia e de noite
        os mortos da filha do meu povo!" A dor profunda diante do
        pecado alheio não é fraqueza, mas compaixão genuína. Ensina-me
        a chorar pelo que também te entristece. Amém.`),
      },
      meditation: {
        prompt: t(`Jeremias não profetiza julgamento com distanciamento
        frio — ele chora enquanto anuncia, mostrando que amor e
        confronto podem, e devem, coexistir.`),
        questions: [
          'Você consegue confrontar o que está errado ao seu redor com a mesma compaixão chorosa de Jeremias, em vez de frieza ou julgamento distante?',
          'O que já te fez chorar profundamente diante de uma situação de injustiça ou afastamento espiritual?',
          'Como cultivar essa capacidade de sentir a dor de Deus pelo que entristece a ele?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Há Bálsamo em Gileade?',
          text: t(
            `Senhor, Jeremias pergunta com dor: "Porventura não há bálsamo em Gileade? Não há lá médico?" Quando as feridas da alma parecem sem remédio, lembra-me de que a cura continua em ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A pergunta de Jeremias expõe que o remédio existia, mas o povo recusava ir ao Médico verdadeiro.`,
          ),
          questions: [
            'Onde você tem buscado alívio para feridas da alma em vez de ir diretamente a Deus?',
            'Por quem você pode orar hoje pedindo cura e restauração?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ninguém Há Que Se Arrependa',
        text: t(`Senhor, através de Jeremias lamentas: "ninguém há que
        se arrependa da sua maldade, dizendo: que fiz eu?" Não é a
        falha em si que mais entristece, mas a ausência total de
        autoexame honesto. Ajuda-me a nunca perder essa disposição de
        me perguntar, com sinceridade, o que fiz de errado. Amém.`),
      },
      meditation: {
        prompt: t(`A lamentação divina não é sobre pecado isolado, mas
        sobre a ausência completa de reflexão — "que fiz eu?" nunca é
        perguntado, revelando uma cegueira mais profunda que o próprio
        erro.`),
        questions: [
          'Você mantém o hábito regular de se perguntar honestamente "que fiz eu?" diante de suas próprias falhas?',
          'O que dificulta esse tipo de autoexame sincero na sua vida cotidiana?',
          'Que prática — diário, oração, conversa honesta — poderia ajudar você a cultivar mais autorreflexão genuína?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Passou a Sega, Findou o Verão',
          text: t(
            `Senhor, o povo lamentou tarde demais: "Passou a sega, findou o verão, e nós não estamos salvos." Não me deixes adiar para amanhã a resposta de arrependimento que pedes hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O tempo da colheita é uma janela de oportunidade; adiar indefinidamente a mudança tem custo real.`,
          ),
          questions: [
            'Que decisão espiritual você tem empurrado para depois?',
            'O que você pode ajustar hoje enquanto é tempo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Até Quando, Senhor?',
        text: t(`Senhor, o salmista, diante da devastação de Jerusalém,
        clama: "até quando, Senhor? Indignar-te-ás para sempre?" É
        permitido, diante de sofrimento prolongado, perguntar
        honestamente quanto tempo mais. Recebe minha própria pergunta
        "até quando" sobre o que ainda espero que mudes na minha
        vida. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não esconde a impaciência diante do
        sofrimento contínuo — o "até quando" é oração legítima, não
        falta de fé, dirigida diretamente a Deus.`),
        questions: [
          'Existe um "até quando" que você tem hesitado perguntar honestamente a Deus?',
          'Como a permissão bíblica para essa pergunta muda sua forma de orar sobre situações prolongadas de dor?',
          'O que significa trazer impaciência genuína a Deus em vez de escondê-la atrás de resignação forçada?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ajuda-nos, Ó Deus da Nossa Salvação',
          text: t(
            `Senhor, no Salmo 79, o povo apela: "Ajuda-nos, ó Deus da nossa salvação, pela glória do teu nome; e livra-nos, e perdoa os nossos pecados por amor do teu nome." Minha esperança está no teu nome fiel. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Mesmo após falhas graves, podemos apelar à glória e à misericórdia do nome de Deus.`,
          ),
          questions: [
            'Onde você precisa pedir hoje o livramento e o perdão de Deus?',
            'Como confiar na misericórdia de Deus renova sua esperança?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Deseja Que Todos os Homens Sejam Salvos',
        text: t(`Senhor, Paulo escreve que "deseja que todos os homens
        sejam salvos e cheguem ao pleno conhecimento da verdade" — um
        desejo universal, não restrito a um grupo específico. Amplia
        meu coração para orar genuinamente por todos, mesmo por quem
        considero mais distante da fé. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo instrui oração especificamente por "reis" e
        "todos os que exercem autoridade" — incluindo figuras de poder
        que talvez fossem hostis à igreja, mostrando que o desejo
        divino de salvação não conhece fronteiras políticas.`),
        questions: [
          'Você ora regularmente por pessoas em posição de autoridade, mesmo aquelas com quem discorda profundamente?',
          'O que significa compartilhar o desejo universal de Deus — "todos os homens sejam salvos" — em vez de limitar sua oração a grupos específicos?',
          'Quem você tem excluído, mesmo inconscientemente, das suas orações por salvação?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Um Só Mediador Entre Deus e os Homens',
          text: t(
            `Senhor, há "um só Deus, e um só Mediador entre Deus e os homens, Jesus Cristo homem", que se deu em resgate por todos. Obrigado porque o acesso ao Pai está aberto em Cristo para qualquer pessoa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus é o único e suficiente Mediador; não precisamos de outros intermediários nem de méritos próprios para chegar a Deus.`,
          ),
          questions: [
            'Você tem vivido na liberdade de quem tem acesso direto ao Pai por meio de Jesus?',
            'Por quem você pode orar hoje apresentando esse único Mediador?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Presta Contas da Tua Mordomia',
        text: t(`Senhor Jesus, na parábola, o senhor exige do mordomo:
        "presta contas da tua mordomia." Tudo o que tenho — tempo,
        recursos, capacidades — é confiado a mim, não possuído
        absolutamente. Ajuda-me a viver com essa consciência de
        mordomia, não de posse independente. Amém.`),
      },
      meditation: {
        prompt: t(`A parábola pressupõe, desde o início, que nada
        pertence verdadeiramente ao mordomo — ele administra recursos
        de outro, uma verdade que se aplica igualmente a tudo o que
        cada pessoa considera "seu".`),
        questions: [
          'Você vive mais como dono absoluto dos seus recursos ou como mordomo prestando contas a Deus?',
          'Se precisasse "prestar contas" hoje de como usou seu tempo e recursos, o que essa avaliação revelaria?',
          'O que mudaria na sua forma de administrar recursos se você levasse a sério essa consciência de mordomia?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fazei Para Vós Amigos Com as Riquezas',
          text: t(
            `Senhor Jesus, ensinaste a usar os recursos passageiros deste mundo para abençoar pessoas e fazer amigos que nos recebam nas moradas eternas. Que o meu dinheiro sirva a pessoas, e nunca o contrário. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Os bens materiais são ferramentas temporárias; usados com sabedoria, abençoam vidas e geram fruto eterno.`,
          ),
          questions: [
            'Como você pode usar um recurso seu esta semana para abençoar alguém concretamente?',
            'Você tem usado dinheiro para servir pessoas ou usado pessoas para ganhar dinheiro?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Fiel no Pouco, Fiel no Muito',
        text: t(`Senhor, disseste: "quem é fiel no pouco, também é fiel
        no muito." A fidelidade genuína se revela nos detalhes
        pequenos, não apenas nas grandes ocasiões visíveis. Examina
        minha fidelidade nas coisas pequenas e ordinárias do meu dia a
        dia, que ninguém mais nota. Amém.`),
      },
      meditation: {
        prompt: t(`O princípio funciona como teste de caráter — a
        fidelidade em pequenas responsabilidades, invisíveis à maioria,
        prevê e determina como a mesma pessoa lidaria com
        responsabilidades maiores.`),
        questions: [
          'Como está sua fidelidade nas pequenas responsabilidades cotidianas que ninguém observa ou elogia?',
          'Existe alguma área "pequena" da sua vida onde você tem sido negligente, esperando ser fiel apenas quando algo "grande" surgir?',
          'O que significaria tratar cada pequena responsabilidade como teste real de caráter?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quem Vos Confiará as Verdadeiras Riquezas?',
          text: t(
            `Senhor Jesus, perguntaste: "Se nas riquezas injustas não fostes fiéis, quem vos confiará as verdadeiras?" Dá-me integridade nas tarefas comuns de hoje como preparo para o que realmente importa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A forma como lidamos com dinheiro e deveres cotidianos revela se estamos prontos para responsabilidades espirituais maiores.`,
          ),
          questions: [
            'Qual pequena tarefa de hoje merece sua integridade total?',
            'Como honrar a Deus nas pequenas decisões financeiras desta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Podeis Servir a Deus e a Riquezas',
        text: t(`Senhor, encerramos a semana com tua declaração final:
        "nenhum servo pode servir a dois senhores... não podeis servir
        a Deus e a riquezas." Não é possível dividir lealdade suprema.
        Examina onde ainda tento servir dois senhores, e ajuda-me a
        escolher, com clareza, a quem realmente sirvo. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não condena riqueza em si, mas a tentativa de
        tratá-la como senhor supremo ao lado de Deus — a incompatibilidade
        está na exigência de lealdade última, não na posse material.`),
        questions: [
          'Esta semana — do choro compassivo de Jeremias à mordomia fiel — o que te ensinou sobre onde depositar sua lealdade suprema?',
          'Onde você percebe, honestamente, uma divisão de lealdade entre Deus e outra coisa que compete por primazia?',
          'O que significaria, concretamente esta semana, escolher com clareza a quem você realmente serve?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Um Só Senhor, Mordomia Fiel',
          text: t(
            `Senhor, ao encerrar a semana, escolho servir somente a ti e administrar com fidelidade tudo o que me confiaste. Guia meus passos na próxima semana com compaixão e integridade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Servir a um só Senhor liberta o coração da ansiedade e transforma nossos recursos em instrumentos de amor.`,
          ),
          questions: [
            'O que você aprendeu sobre fidelidade no pouco nesta semana?',
            'Qual gesto concreto de generosidade você quer praticar na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 21 — Jeremias 32:1-3a, 6-15 · Salmo 91:1-6, 14-16 · 1 Timóteo 6:6-19 · Lucas 16:19-31
const proper21: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Compra o Meu Campo',
        text: t(`Senhor, no meio do cerco babilônico, com Jerusalém
        prestes a cair, mandaste Jeremias comprar um campo — um ato de
        esperança concreta enquanto tudo parecia perdido. Não era
        ingenuidade, era fé de que a restauração viria depois do
        julgamento. Ensina-me a fazer investimentos de esperança
        mesmo em meio às minhas próprias crises. Amém.`),
      },
      meditation: {
        prompt: t(`A compra do campo, num momento de destruição
        iminente e completa, seria vista como financeiramente
        absurda por qualquer padrão racional — era, precisamente por
        isso, um ato profético de fé.`),
        questions: [
          'Existe algum "investimento de esperança" que você poderia fazer hoje, mesmo em meio a circunstâncias que parecem desesperadoras?',
          'Como distinguir fé genuína de ingenuidade irresponsável nesse tipo de decisão?',
          'Que ação concreta — não apenas sentimento interno — expressaria sua esperança na restauração que Deus promete?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ainda Se Comprarão Casas e Campos Nesta Terra',
          text: t(
            `Senhor, prometeste a Jeremias: "Ainda se comprarão casas, campos e vinhas nesta terra." Quando tudo ao redor parece ruir, firma meu coração na certeza de que o teu futuro é maior que a crise presente. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A esperança cristã não nega a queda presente, mas sabe que Deus já preparou o recomeço depois dela.`,
          ),
          questions: [
            'Onde você precisa crer hoje que Deus ainda vai reconstruir o que parece perdido?',
            'Como agir com esperança prática mesmo em tempos incertos?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Assinei a Escritura e a Selei',
        text: t(`Senhor, Jeremias documentou cuidadosamente a compra —
        "assinei a escritura e a selei, chamei testemunhas" —
        tornando pública e formal sua fé na restauração futura. A
        esperança verdadeira se registra, se testemunha, não fica
        apenas em pensamento privado. Ajuda-me a testemunhar
        publicamente minha própria esperança em ti. Amém.`),
      },
      meditation: {
        prompt: t(`O cuidado legal e público do processo — testemunhas,
        documentação selada — transforma um gesto de fé pessoal em
        testemunho público e verificável para gerações futuras.`),
        questions: [
          'Você tende a manter sua esperança em Deus como algo privado, ou já a testemunhou publicamente de forma concreta?',
          'O que significa "documentar" sua fé — através de decisões visíveis, não apenas convicções internas?',
          'Que testemunho público de esperança você poderia oferecer a alguém que está numa crise semelhante à dele?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Põe-nas Num Vaso de Barro Para Que Se Conservem',
          text: t(
            `Senhor, mandaste guardar as escrituras da compra em um vaso de barro para que durassem muitos dias. Ensina-me a guardar com cuidado as promessas que já recebi de ti para os dias de espera longa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Lembrar e registrar as promessas de Deus preserva a esperança durante os anos silenciosos de espera.`,
          ),
          questions: [
            'Qual promessa de Deus você precisa "guardar em vaso de barro" para reler quando o desânimo bater?',
            'Como você costuma registrar o que Deus tem falado com você?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Debaixo das Suas Asas Encontras Refúgio',
        text: t(`Senhor, o salmista descreve: "ele te cobre com as suas
        penas, e debaixo das suas asas encontras refúgio." Uma imagem
        de proteção íntima e maternal, não distante. Que eu busque
        esse refúgio hoje, especialmente nas áreas onde me sinto mais
        exposto e vulnerável. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem das "asas" evoca proteção maternal íntima
        — não distância de um Deus poderoso e remoto, mas
        proximidade calorosa de quem cobre e abriga.`),
        questions: [
          'Onde você mais se sente vulnerável e exposto hoje, precisando desse refúgio?',
          'Como a imagem maternal de "asas" muda a forma como você imagina a proteção de Deus, se você tende a pensar nele apenas como poder distante?',
          'O que significa, na prática, "buscar refúgio" em Deus em vez de tentar se proteger sozinho?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porque a Mim Se Apegou Com Amor, Eu o Livrarei',
          text: t(
            `Senhor, no final do Salmo 91, prometes: "Porque a mim se apegou com amor, eu o livrarei." Que a minha segurança não esteja em fórmulas de proteção, mas em me apegar a ti com amor sincero. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A proteção do Salmo 91 nasce de um relacionamento de amor e confiança, não de superstição religiosa.`,
          ),
          questions: [
            'O que significa "apegar-se a Deus com amor" no meio das pressões desta semana?',
            'Como essa promessa acalma seus medos hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Nada Trouxe para Este Mundo',
        text: t(`Senhor, Paulo lembra a verdade simples e desconfortável:
        "nada trouxe para este mundo, e nada podemos daqui levar."
        Toda acumulação é, no fim, temporária. Ajuda-me a viver com
        contentamento genuíno, não perseguindo riqueza como se ela
        fosse permanente ou definidora do meu valor. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não condena posse ou trabalho, mas identifica
        o "amor ao dinheiro" — não o dinheiro em si — como "raiz de
        todos os males", uma distinção importante entre ter recursos e
        ser dominado por eles.`),
        questions: [
          'Você vive com o contentamento genuíno que Paulo descreve, ou uma ansiedade constante por acumular mais?',
          'Como a certeza de que "nada podemos daqui levar" muda suas prioridades práticas de investimento de tempo e recursos?',
          'Onde você percebe, honestamente, sinais de que ama o dinheiro mais do que deveria?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Grande Ganho É a Piedade Com Contentamento',
          text: t(
            `Senhor, Paulo ensina que "grande ganho é a piedade com contentamento". Livra-me da corrida sem fim por ter mais e ensina-me a descansar com gratidão no que já tenho hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O contentamento cristão não é passividade preguiçosa; é paz interior que não depende do próximo consumo.`,
          ),
          questions: [
            'O que hoje você já tem que é suficiente para agradecer com contentamento?',
            'Onde a comparação com os outros tem roubado sua paz?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Um Mendigo, Chamado Lázaro',
        text: t(`Senhor Jesus, na tua parábola, o mendigo Lázaro é
        nomeado — algo raro nas tuas histórias — enquanto o homem rico
        permanece sem nome. A dignidade de quem sofre à porta importa
        mais para ti do que o status de quem vive em conforto. Ajuda-me
        a nomear e reconhecer, individualmente, quem sofre ao meu
        redor, em vez de ignorá-lo genericamente. Amém.`),
      },
      meditation: {
        prompt: t(`É a única parábola de Jesus onde um personagem
        recebe um nome próprio — um detalhe deliberado que confere
        dignidade individual a Lázaro, em contraste com o anonimato do
        homem rico.`),
        questions: [
          'Você conhece pelo nome as pessoas mais vulneráveis que cruzam seu caminho regularmente, ou elas permanecem genéricas para você?',
          'O que significa, concretamente, "nomear" e reconhecer individualmente quem sofre, em vez de tratá-lo como categoria abstrata?',
          'Quem, "à sua porta", você tem passado sem realmente ver?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Jazia à Sua Porta',
          text: t(
            `Senhor Jesus, o problema do homem rico não foi não conhecer Lázaro de longe; Lázaro jazia à sua própria porta todos os dias. Abre meus olhos para as necessidades que estão bem diante da minha casa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A indiferença cotidiana diante da dor próxima é tão grave quanto a hostilidade aberta.`,
          ),
          questions: [
            'Quem está "à sua porta" hoje precisando de atenção, alimento ou companhia?',
            'Que gesto simples pode quebrar a indiferença hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Um Grande Abismo',
        text: t(`Senhor, depois da morte, "entre nós e vós está posto um
        grande abismo" — a oportunidade de resposta que existia em
        vida se torna irreversível depois. Que essa urgência me
        desperte hoje: as escolhas que faço agora, sobre como trato os
        vulneráveis, têm peso eterno. Amém.`),
      },
      meditation: {
        prompt: t(`O "grande abismo" descrito não é arbitrário — ele
        representa a cristalização permanente de escolhas feitas
        durante a vida, um alerta sobre a seriedade do tempo presente.`),
        questions: [
          'Como a urgência dessa parábola muda a forma como você encara decisões cotidianas sobre generosidade e compaixão?',
          'Que "abismo" você já criou, mesmo sem perceber, entre você e alguém que precisa da sua atenção?',
          'O que essa parábola desafia sobre adiar decisões importantes de caráter até depois?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Lembra-te Que Recebeste os Teus Bens na Tua Vida',
          text: t(
            `Senhor Jesus, na parábola, o rico só percebeu o valor da misericórdia quando já era tarde. Desperta-me hoje para usar os bens que recebi em favor dos outros enquanto ainda há tempo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A vida presente é o tempo de semear misericórdia; não devemos esperar crises finais para começar a amar.`,
          ),
          questions: [
            'Que atitude de cuidado você não quer deixar para depois?',
            'Como usar hoje o que você tem em mãos para abençoar alguém?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Têm Moisés e os Profetas',
        text: t(`Senhor, encerramos a semana com a resposta final de
        Abraão: "têm Moisés e os profetas; ouçam-nos" — não é falta de
        revelação que impede o arrependimento, mas falta de disposição
        de ouvir o que já foi dado. Ajuda-me a prestar atenção genuína
        ao que já revelaste, sem esperar por sinais mais dramáticos.
        Amém.`),
      },
      meditation: {
        prompt: t(`A ironia final é aguda: mesmo a ressurreição de
        alguém dentre os mortos não convenceria quem já rejeita a
        revelação disponível — o problema nunca foi falta de evidência,
        mas disposição do coração.`),
        questions: [
          'Esta semana — do campo comprado por fé à parábola do rico e Lázaro — o que te ensinou sobre urgência e responsabilidade presente?',
          'Você já esperou por um "sinal maior" enquanto ignorava o que Deus já havia claramente revelado?',
          'O que você já sabe que precisa fazer, sem esperar por mais confirmação além da que já tem?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Esperança Que Investe, Amor Que Enxerga',
          text: t(
            `Senhor, ao encerrar a semana, peço a fé de Jeremias para investir no futuro que prometes e os olhos atentos para enxergar quem está à minha porta na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Esperança no futuro de Deus e compaixão no presente caminham juntas na vida cristã.`,
          ),
          questions: [
            'O que mais desafiou você nesta semana entre Jeremias 32, 1 Timóteo 6 e Lucas 16?',
            'Qual gesto concreto de esperança ou cuidado você quer levar para a próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 22 — Lamentações 1:1-6; 3:19-26 · Salmo 137 · 2 Timóteo 1:1-14 · Lucas 17:5-10
const proper22: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Como Está Sentada Solitária a Cidade',
        text: t(`Senhor, Lamentações abre com um retrato de devastação
        completa: "como está sentada solitária a cidade que era tão
        populosa!" Permites que expresse minha própria dor sem
        disfarce, sem tentar embelezar a devastação que às vezes
        sinto. O lamento honesto é oração legítima diante de ti. Amém.`),
      },
      meditation: {
        prompt: t(`O gênero literário do lamento, presente em todo o
        livro, valida a expressão de dor não resolvida como forma
        legítima de oração, sem exigir resolução imediata ou
        otimismo forçado.`),
        questions: [
          'Você se permite expressar dor e devastação genuínas diante de Deus, ou sente necessidade de "resolver" rapidamente na oração?',
          'O que significaria trazer a Deus uma lamentação honesta, sem pressa de chegar à esperança?',
          'Que "cidade devastada" — situação de perda profunda — você precisa lamentar honestamente hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Há Quem a Console',
          text: t(
            `Senhor, no meio da solidão de Lamentações 1, ninguém entre os antigos aliados consolava a cidade ferida. Quando os apoios humanos falharem, sê tu mesmo o meu Consolador presente. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A dor do abandono humano em Lamentações abre espaço para reconhecer que só Deus permanece fiel até o fim.`,
          ),
          questions: [
            'Onde você tem buscado consolo quando se sente sozinho?',
            'Quem perto de você precisa de uma presença amiga que não fuja da dor?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Suas Misericórdias Se Renovam Cada Manhã',
        text: t(`Senhor, no meio do lamento mais profundo, vem a
        virada: "as suas misericórdias se renovam cada manhã; grande é
        a tua fidelidade." Um dos versos mais esperançosos da
        Escritura nasce, paradoxalmente, no meio do livro mais
        sombrio. Que eu confie nessa renovação diária mesmo quando
        minha própria situação parece tão desoladora quanto a de
        Jerusalém. Amém.`),
      },
      meditation: {
        prompt: t(`A esperança de Lamentações 3 não nega a devastação
        do capítulo 1 — ela emerge de dentro dela, mostrando que
        esperança genuína não precisa negar a dor real para
        existir.`),
        questions: [
          'Você consegue segurar, ao mesmo tempo, dor real e esperança genuína, ou sente que precisa escolher uma em detrimento da outra?',
          'O que significa que as misericórdias de Deus "se renovam cada manhã" — não apenas uma vez, mas continuamente?',
          'Como essa promessa muda sua forma de encarar o próximo dia, mesmo em meio a circunstâncias difíceis?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Minha Porção É o Senhor',
          text: t(
            `Senhor, a minha alma diz com firmeza: "A minha porção é o Senhor; portanto esperarei nele." Mesmo quando faltam respostas externas, ter a ti já é suficiente para sustentar a espera. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Chamar Deus de "minha porção" é reconhecer que a presença dele vale mais do que tudo o que foi perdido.`,
          ),
          questions: [
            'O que significa para você dizer hoje: "O Senhor é a minha porção"?',
            'Em que situação você precisa esperar em Deus com paciência silenciosa?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Como Entoaremos o Cântico do Senhor em Terra Estrangeira?',
        text: t(`Senhor, o salmista, exilado, pergunta: "como
        entoaremos o cântico do Senhor em terra estrangeira?" Há
        momentos em que o louvor genuíno parece impossível, quando a
        dor do exílio — literal ou figurado — silencia qualquer
        canção. Recebe também meu silêncio quando não consigo cantar,
        como oração válida. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não resolve a tensão entre lembrança dolorosa
        de Sião e a exigência de cantar para os opressores — ele
        simplesmente presa a pergunta sem resposta fácil, deixando
        espaço para o silêncio legítimo.`),
        questions: [
          'Existe um momento atual em que "cantar" — louvar genuinamente — parece impossível para você?',
          'Como Deus recebe seu silêncio ou sua incapacidade momentânea de louvar, e por que isso ainda é oração válida?',
          'O que significaria permitir-se essa honestidade, em vez de forçar louvor artificial diante da dor real?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Junto aos Rios da Babilônia Nos Assentamos e Choramos',
          text: t(
            `Senhor, os exilados choraram ao lembrar de Sião, recusando transformar a própria fé em espetáculo para quem os oprimia. Guarda minha adoração verdadeira, mesmo nos dias de lágrima. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A recusa em cantar por obrigação mostra que a fé bíblica valoriza a verdade do coração acima da aparência.`,
          ),
          questions: [
            'Você já sentiu pressão para parecer alegre quando por dentro estava em luto?',
            'Que memória boa da presença de Deus sustenta sua esperança hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Deus Não Nos Deu o Espírito de Covardia',
        text: t(`Senhor, Paulo lembra Timóteo: "Deus não nos deu o
        espírito de covardia, mas de poder, de amor e de moderação."
        Diante de circunstâncias que provocam medo, tu ofereces
        recursos concretos, não abandono. Ajuda-me a reconhecer e usar
        esses três dons — poder, amor, moderação — quando o medo
        aperta. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não apenas nega o medo ("não é o que Deus
        deu") — ele nomeia especificamente o que Deus deu no lugar,
        três qualidades concretas para enfrentar situações difíceis.`),
        questions: [
          'Diante de qual medo atual você precisa lembrar que Deus lhe deu "poder, amor e moderação", não covardia?',
          'Qual dessas três qualidades — poder, amor, moderação — você sente mais desenvolvida em você, e qual mais frágil?',
          'O que significaria "despertar" esses dons, como Paulo pede a Timóteo, em vez de deixá-los inativos?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Desperta o Dom de Deus Que Existe em Ti',
          text: t(
            `Senhor, Paulo exorta Timóteo a reavivar a chama do dom que já recebeu. Não me deixes acomodar pelo cansaço; reacende hoje em mim o zelo pelo serviço e pela verdade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Como uma brasa que precisa ser soprada para voltar a arder, os dons de Deus pedem cultivo intencional.`,
          ),
          questions: [
            'Que dom ou vocação em você tem estado adormecido e precisa ser reavivado hoje?',
            'O que ajuda a manter acesa a chama da sua fé nesta estação?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Te Envergonhes do Testemunho',
        text: t(`Senhor, Paulo pede a Timóteo: "não te envergonhes do
        testemunho de nosso Senhor... antes participa comigo dos
        sofrimentos do evangelho segundo o poder de Deus." O
        chamado inclui, às vezes, custo social e até sofrimento real
        — mas nunca sozinho, sempre "segundo o poder de Deus". Tira
        de mim qualquer vergonha em relação a te testemunhar
        abertamente. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não minimiza o custo real de testemunhar
        publicamente — ele o reconhece como "sofrimento" genuíno, mas
        insiste que ele vem acompanhado do poder de Deus, não é
        enfrentado com força própria.`),
        questions: [
          'Você já sentiu vergonha ou hesitação em testemunhar abertamente sobre sua fé, por medo do custo social?',
          'O que significa enfrentar esse custo "segundo o poder de Deus", não pela própria força?',
          'Que oportunidade de testemunho você tem evitado por medo de constrangimento ou rejeição?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Sei em Quem Tenho Crido',
          text: t(
            `Senhor, mesmo preso, Paulo afirma: "Eu sei em quem tenho crido, e estou certo de que é poderoso para guardar o meu depósito até aquele dia." Firma minha confiança em ti, não nas circunstâncias. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A segurança de Paulo não vem de estar livre de problemas, mas de conhecer pessoalmente aquele em quem confia.`,
          ),
          questions: [
            'O que você já conhece sobre Deus que te dá paz mesmo quando as circunstâncias estão fora do controle?',
            'Como compartilhar essa confiança com alguém hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Aumenta-nos a Fé',
        text: t(`Senhor Jesus, os apóstolos pediram: "aumenta-nos a fé"
        — e respondeste que fé "como um grão de mostarda" já bastaria
        para o impossível. Não é quantidade de fé que preciso, mas fé
        genuína, mesmo pequena, colocada em ti. Alivia-me da pressão
        de precisar sentir fé "suficiente" antes de agir. Amém.`),
      },
      meditation: {
        prompt: t(`A resposta de Jesus desloca o foco de quantidade
        para qualidade — não é o tamanho da fé que importa, mas o
        objeto em quem ela é depositada.`),
        questions: [
          'Você já adiou uma ação de fé esperando "sentir mais fé" antes de agir?',
          'Como a promessa de que fé "como grão de mostarda" já é suficiente muda sua ansiedade sobre não ter fé "o bastante"?',
          'Que ação você poderia dar hoje, mesmo com fé pequena, confiando que ela já é suficiente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Tivésseis Fé Como Um Grão de Mostarda',
          text: t(
            `Senhor Jesus, até uma fé minúscula, quando colocada em ti, tem força para mover o que parece enraizado para sempre. Ensina-me a confiar no teu poder, e não no tamanho do meu sentimento. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O valor do grão de mostarda não está no seu tamanho, mas na vida que Deus coloca nele.`,
          ),
          questions: [
            'Onde você precisa dar um pequeno passo de fé hoje sem esperar sentir-se gigante?',
            'Que obstáculo antigo você quer entregar ao poder de Jesus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Fizemos Somente o Que Devíamos Fazer',
        text: t(`Senhor, encerramos a semana com tua instrução aos
        servos: depois de cumprir o dever, dizer "somos servos
        inúteis; fizemos somente o que devíamos fazer." Não busco
        obedecer para conquistar mérito especial, mas por amor
        genuíno, reconhecendo que cumprir meu dever não me torna credor
        de nada além do que já me deste. Amém.`),
      },
      meditation: {
        prompt: t(`A linguagem é deliberadamente humilde — não porque o
        serviço não importe, mas para evitar a armadilha de tratar
        obediência como transação que gera direito a recompensa
        especial.`),
        questions: [
          'Esta semana — do lamento honesto às misericórdias renovadas — o que te ensinou sobre a relação entre dever, graça e mérito?',
          'Você tende a servir a Deus esperando reconhecimento especial, ou por gratidão genuína pelo que já recebeu?',
          'O que significaria cumprir suas responsabilidades espirituais sem esperar crédito adicional além da própria graça já recebida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fidelidade Renovada Cada Manhã',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque tuas misericórdias se renovam cada manhã e o teu Espírito afasta a covardia. Guia meus passos na próxima semana com fé simples e serviço humilde. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A mesma graça que renova nossas forças pela manhã nos capacita a servir sem orgulho nem medo.`,
          ),
          questions: [
            'O que mais fortaleceu você nesta semana entre Lamentações 3, 2 Timóteo 1 e Lucas 17?',
            'Qual atitude de serviço humilde você quer levar para a semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 23 — Jeremias 29:1, 4-7 · Salmo 66:1-12 · 2 Timóteo 2:8-15 · Lucas 17:11-19
const proper23: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Edificai Casas e Habitai-as',
        text: t(`Senhor, aos exilados em Babilônia, mandaste: "edificai
        casas e habitai-as; plantai jardins, e comei o seu fruto...
        multiplicai-vos ali." Não instruíste resistência amarga nem
        espera passiva, mas vida plena mesmo em terra estrangeira e
        indesejada. Ensina-me a viver plenamente onde estou, mesmo em
        circunstâncias que não escolhi. Amém.`),
      },
      meditation: {
        prompt: t(`A instrução é surpreendente para exilados que
        provavelmente esperavam apenas sobreviver até o retorno —
        Deus pede engajamento genuíno com a vida presente, não apenas
        resistência à espera de mudança.`),
        questions: [
          'Existe uma circunstância atual — trabalho, lugar, situação — que você não escolheu, mas onde precisa "edificar casas" em vez de apenas esperar sair?',
          'Como distinguir aceitação genuína e produtiva de resignação amarga diante de circunstâncias indesejadas?',
          'O que significaria, concretamente, "plantar" e investir onde você está agora, mesmo que temporário?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Onde Eu Vos Fiz Transportar',
          text: t(
            `Senhor, lembraste aos exilados que até o lugar difícil onde estavam não fugia da tua soberania. Ajuda-me a parar de brigar com a realidade presente e perguntar o que tu queres fazer através de mim aqui. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Reconhecer a soberania de Deus mesmo em lugares indesejados transforma o exílio em campo de serviço.`,
          ),
          questions: [
            'Onde você tem resistido à realidade presente em vez de buscar propósito nela?',
            'Que fruto pequeno você pode plantar hoje no lugar onde está?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Procurai a Paz da Cidade',
        text: t(`Senhor, além de viver plenamente, mandaste os exilados:
        "procurai a paz da cidade... e orai por ela ao Senhor: porque
        na sua paz vós tereis paz." O bem-estar do lugar onde estou,
        mesmo que estranho, está entrelaçado com o meu próprio.
        Ensina-me a orar e trabalhar pelo bem da comunidade onde
        vivo, mesmo quando ela não compartilha minha fé. Amém.`),
      },
      meditation: {
        prompt: t(`A instrução de orar pelo bem de Babilônia — a mesma
        cidade responsável pelo exílio — era radical: bem-estar mútuo
        substitui hostilidade natural em relação ao opressor.`),
        questions: [
          'Você ora ativamente pelo bem da sua comunidade, mesmo quando ela não compartilha seus valores ou fé?',
          'Como o princípio de que "na sua paz vós tereis paz" muda a forma como você se relaciona com contextos que não escolheu?',
          'O que significaria trabalhar concretamente pelo bem-estar do lugar onde você está, mesmo temporariamente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Orai Por Ela ao Senhor',
          text: t(
            `Senhor, antes de qualquer projeto social, pediste aos exilados que orassem pela cidade. Coloco hoje diante de ti o meu bairro, minha cidade e meus vizinhos, pedindo a tua paz sobre eles. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A oração intercessória pelo lugar onde moramos desarma a hostilidade e abre o coração para abençoar.`,
          ),
          questions: [
            'Por qual necessidade específica da sua cidade ou vizinhança você pode orar hoje?',
            'Como você pode ser sinal de paz no seu prédio, rua ou trabalho esta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vinde, e Vede as Obras de Deus',
        text: t(`Senhor, o salmista convida: "vinde, e vede as obras de
        Deus; ele é tremendo nos seus feitos." Louvor nasce de
        observação atenta do que já fizeste, não apenas de sentimento
        genérico. Abre meus olhos para reconhecer, concretamente,
        tuas obras na minha própria vida esta semana. Amém.`),
      },
      meditation: {
        prompt: t(`O convite "vinde e vede" pressupõe evidência
        observável — o salmo não pede fé cega, mas atenção deliberada
        a ações concretas e verificáveis de Deus na história.`),
        questions: [
          'Que "obra de Deus" concreta você pode observar, olhando com atenção para sua própria vida recente?',
          'Como cultivar o hábito de "ver" ativamente, não apenas assumir genericamente, a presença de Deus?',
          'O que ajudaria você a testemunhar essas obras a outros, como o salmo convida a fazer?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Passamos Pelo Fogo e Pela Água',
          text: t(
            `Senhor, o salmista reconhece: "Passamos pelo fogo e pela água; mas nos trouxeste a um lugar espaçoso." Obrigado porque não apenas nos livras, mas nos conduzes para além da prova. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O caminho da fé não evita o fogo e a água, mas atravessa ambos sob a condução fiel de Deus até a largura do descanso.`,
          ),
          questions: [
            'De que "fogo ou água" passado Deus já te trouxe para um lugar mais espaçoso?',
            'Como essa memória fortalece sua esperança hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Palavra de Deus Não Está Presa',
        text: t(`Senhor, Paulo, na prisão, declara: "sofro a ponto de
        ser preso como malfeitor; mas a palavra de Deus não está
        presa." Circunstâncias externas não conseguem conter o que tu
        queres fazer. Fortalece minha confiança de que, mesmo em
        limitações reais, tua obra continua avançando. Amém.`),
      },
      meditation: {
        prompt: t(`O contraste é deliberado — Paulo está literalmente
        acorrentado, mas insiste que a mensagem que ele carrega
        transcende completamente sua própria limitação física.`),
        questions: [
          'Existe alguma limitação ou "prisão" pessoal que você teme que impeça a obra de Deus na sua vida?',
          'Como a confiança de Paulo — mesmo na prisão — desafia a ideia de que circunstâncias adversas param o propósito de Deus?',
          'O que significaria continuar servindo, mesmo dentro de limitações reais, confiando que "a palavra não está presa"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Morremos Com Ele, Também Com Ele Viveremos',
          text: t(
            `Senhor, Paulo lembra o hino fiel: "Se somos infiéis, ele permanece fiel; não pode negar-se a si mesmo." Minha esperança não repousa na minha perfeição, mas na tua fidelidade inabalável. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A fidelidade de Cristo é parte essencial do seu caráter; ele permanece fiel mesmo quando nossa força oscila.`,
          ),
          questions: [
            'Em que área você precisa descansar hoje na fidelidade de Cristo?',
            'Como essa certeza encoraja você a perseverar em meio a limites?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Tem Compaixão de Nós',
        text: t(`Senhor Jesus, dez leprosos clamaram de longe: "Jesus,
        Mestre, tem compaixão de nós!" — mantidos à distância pela
        doença, mas ainda assim ousando pedir. Que meu próprio
        isolamento, seja qual for a causa, nunca me impeça de clamar
        por tua compaixão. Amém.`),
      },
      meditation: {
        prompt: t(`Os leprosos gritam "de longe", respeitando as regras
        de isolamento social impostas pela doença — mesmo à distância,
        a fé encontrou forma de se expressar.`),
        questions: [
          'Existe alguma forma de "isolamento" — vergonha, distância, doença — que faz você hesitar em clamar diretamente a Deus?',
          'O que os dez leprosos ensinam sobre pedir ajuda mesmo de dentro de circunstâncias limitantes?',
          'Que clamor você precisa fazer hoje, mesmo "de longe", confiando que Deus ouve?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Indo Eles, Ficaram Limpos',
          text: t(
            `Senhor Jesus, mandaste os dez leprosos se mostrarem aos sacerdotes antes mesmo de verem a cura, e "indo eles, ficaram limpos". Dá-me fé que obedece no caminho, mesmo sem garantias prévias. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Muitas respostas de Deus acontecem no movimento da obediência, não enquanto ficamos parados esperando sinais.`,
          ),
          questions: [
            'Qual passo de obediência você tem adiado esperando ver o resultado antes de começar?',
            'O que significa caminhar hoje confiando na palavra de Jesus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'E os Nove, Onde Estão?',
        text: t(`Senhor, dos dez curados, apenas um voltou para
        agradecer — e este era samaritano, estrangeiro. Perguntaste:
        "e os nove, onde estão?" A gratidão genuína, expressa, é
        rara — mesmo entre quem recebeu bênção evidente. Examina minha
        própria disposição de voltar e agradecer, não apenas receber
        e seguir em frente. Amém.`),
      },
      meditation: {
        prompt: t(`A ironia é aguda: o único que voltou era o
        "estrangeiro" — alguém de fora do grupo religioso esperado —
        enquanto os nove que presumivelmente conheciam melhor a lei
        judaica simplesmente seguiram em frente.`),
        questions: [
          'Você tende a receber bênçãos e seguir em frente rapidamente, ou volta deliberadamente para agradecer?',
          'Por que às vezes quem tem "menos" conhecimento religioso demonstra gratidão mais genuína do que quem tem mais?',
          'Que bênção recente você recebeu, mas ainda não voltou conscientemente para agradecer?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Prostrou-se Com o Rosto em Terra aos Seus Pés',
          text: t(
            `Senhor Jesus, o samaritano não agradeceu de passagem; ele voltou glorificando a Deus em alta voz e prostrou-se aos teus pés. Ensina-me a parar com calma hoje para te render graças de coração. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A gratidão verdadeira desacelera o passo e transforma o coração em adoração diante de Jesus.`,
          ),
          questions: [
            'Por qual graça específica desta semana você quer parar agora e agradecer a Jesus?',
            'Como expressar gratidão também às pessoas que Deus usou para te abençoar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Tua Fé Te Salvou',
        text: t(`Senhor, encerramos a semana com tua palavra ao
        samaritano que voltou: "levanta-te, e vai; a tua fé te
        salvou." Ele já havia sido fisicamente curado como os outros
        nove — mas algo além da cura física aconteceu nele através da
        gratidão. Que minha própria gratidão me leve a essa
        salvação mais profunda que a simples resolução de um
        problema. Amém.`),
      },
      meditation: {
        prompt: t(`Todos os dez foram "limpos" fisicamente, mas apenas
        o que voltou foi declarado "salvo" — sugerindo uma dimensão
        de restauração mais profunda, ligada especificamente ao ato
        de retornar em gratidão.`),
        questions: [
          'Esta semana — do exílio produtivo à gratidão do samaritano — o que te ensinou sobre a diferença entre receber uma bênção e ser verdadeiramente transformado por ela?',
          'Você já experimentou uma "cura" superficial de um problema sem a transformação mais profunda que a gratidão genuína traz?',
          'O que significaria, esta semana, não apenas receber, mas voltar deliberadamente em gratidão?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Paz na Cidade, Gratidão no Caminho',
          text: t(
            `Senhor, ao encerrar a semana, peço que eu busque a paz do lugar onde vivo e volte sempre aos teus pés em gratidão na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Orar pela cidade e agradecer como o samaritano unem responsabilidade comunitária e adoração pessoal.`,
          ),
          questions: [
            'O que mais marcou sua semana entre Jeremias 29, 2 Timóteo 2 e Lucas 17?',
            'Como você quer praticar gratidão e intercessão na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 24 — Jeremias 31:27-34 · Salmo 119:97-104 · 2 Timóteo 3:14-4:5 · Lucas 18:1-8
const proper24: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Porei a Minha Lei no Seu Interior',
        text: t(`Senhor, prometes um pacto novo: "porei a minha lei no
        seu interior, e a escreverei no seu coração." Não é mais lei
        externa a ser lembrada e cumprida por obrigação, mas
        realidade interna, transformadora. Escreve tua lei também em
        mim, não apenas nas minhas ações visíveis, mas no meu
        coração. Amém.`),
      },
      meditation: {
        prompt: t(`A mudança de "tábuas de pedra" para "coração"
        representa uma transformação radical na natureza do
        relacionamento com Deus — de obrigação externa imposta para
        transformação interna genuína.`),
        questions: [
          'Você vive sua fé mais como obrigação externa a cumprir ou como realidade transformada no seu interior?',
          'O que significa, na prática, ter a lei "escrita no coração" em vez de apenas conhecida intelectualmente?',
          'Que área da sua obediência ainda parece imposta de fora, esperando ser genuinamente internalizada?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos Me Conhecerão, Desde o Menor Até o Maior',
          text: t(
            `Senhor, na nova aliança prometes que não dependeremos apenas de intermediários, porque "todos me conhecerão, desde o menor até ao maior". Cultiva em mim um conhecimento pessoal e vivo de ti hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A nova aliança democratiza o acesso íntimo a Deus: cada crente é convidado a conhecê-lo pessoalmente.`,
          ),
          questions: [
            'Sua fé hoje se apoia mais no que outros dizem sobre Deus ou no seu próprio caminhar com ele?',
            'Como aprofundar seu conhecimento pessoal de Deus nesta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Me Lembrarei Mais dos Seus Pecados',
        text: t(`Senhor, o pacto novo culmina nessa promessa
        extraordinária: "perdoarei a sua iniquidade, e não me
        lembrarei mais dos seus pecados." Não é perdão parcial ou
        relutante, mas esquecimento deliberado e completo. Ajuda-me a
        crer verdadeiramente nessa promessa quando meus próprios
        pecados passados ainda pesam sobre mim. Amém.`),
      },
      meditation: {
        prompt: t(`O esquecimento divino é ativo, não passivo — Deus
        escolhe deliberadamente "não se lembrar", uma decisão de
        graça, não simples esquecimento acidental.`),
        questions: [
          'Existe algum pecado passado que você continua carregando, mesmo já tendo sido genuinamente perdoado?',
          'O que significa que Deus "escolhe" não se lembrar, em vez de apenas esquecer por acaso?',
          'Como viver hoje com a certeza plena de que Deus realmente não guarda mais contra você o que já foi perdoado?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Serei o Seu Deus, e Eles Serão o Meu Povo',
          text: t(
            `Senhor, no centro da nova aliança está a promessa de pertencimento mútuo: "Eu serei o seu Deus, e eles serão o meu povo." Obrigado porque o teu perdão não apenas apaga o passado, mas nos adota em tua família. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O objetivo final do perdão não é apenas zerar a culpa, mas restaurar a comunhão íntima com Deus.`,
          ),
          questions: [
            'Como viver hoje com a segurança de pertencer ao povo de Deus?',
            'Quem precisa ouvir de você sobre essa graça acolhedora?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Mais Doces do Que o Mel',
        text: t(`Senhor, o salmista declara: "oh! quão doces são as tuas
        palavras ao meu paladar! mais doces do que o mel à minha
        boca." Não é obrigação amarga, mas deleite genuíno na tua
        Palavra. Cultiva em mim esse mesmo prazer autêntico na
        Escritura, não apenas leitura cumprida por dever. Amém.`),
      },
      meditation: {
        prompt: t(`A metáfora sensorial — gosto, doçura — descreve uma
        relação com a Palavra que vai além do intelectual, tocando
        prazer genuíno e desejo, não apenas obrigação cumprida.`),
        questions: [
          'Sua leitura da Palavra de Deus é mais deleite genuíno ou obrigação cumprida por dever?',
          'O que ajudaria você a redescobrir esse "sabor" que o salmista descreve?',
          'Que passagem específica da Escritura já foi, para você, verdadeiramente "mais doce que o mel"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Lâmpada Para os Meus Pés É a Tua Palavra',
          text: t(
            `Senhor, o salmista ama a tua lei porque ela ilumina os passos e dá entendimento diante dos enganos do caminho. Guia as minhas decisões de hoje com a clareza da tua Palavra. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A Palavra de Deus não apenas consola o coração, mas oferece direção prática para cada passo do caminho.`,
          ),
          questions: [
            'Qual decisão de hoje precisa da luz clara da Escritura?',
            'Como você pode meditar na Palavra ao longo do dia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Toda a Escritura É Inspirada por Deus',
        text: t(`Senhor, Paulo lembra Timóteo que "toda a Escritura é
        inspirada por Deus e proveitosa para ensinar, para redarguir,
        para corrigir, para instruir em justiça." Não é apenas
        informação histórica, mas ferramenta ativa de formação.
        Ajuda-me a receber a correção que a Escritura oferece, não
        apenas o conforto. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo lista quatro funções específicas da Escritura
        — ensinar, redarguir, corrigir, instruir — incluindo
        deliberadamente as funções mais desconfortáveis, não apenas as
        edificantes.`),
        questions: [
          'Você usa a Escritura mais para conforto e ensino, ou também está aberto a ser "redarguido e corrigido" por ela?',
          'Que passagem específica já te corrigiu de forma desconfortável, mas necessária?',
          'O que significaria estar mais aberto a receber correção genuína através da Palavra, não apenas confirmação do que já pensa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Prega a Palavra, Insta a Tempo e Fora de Tempo',
          text: t(
            `Senhor, Paulo exorta Timóteo a pregar a Palavra com paciência e ensino, mesmo quando as pessoas preferem ouvir o que agrada aos ouvidos. Dá-me fidelidade serena para amar e compartilhar a verdade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A fidelidade à Palavra não depende da recepção imediata ou dos aplausos do momento; exige constância e paciência.`,
          ),
          questions: [
            'Em que ambiente você precisa permanecer fiel à verdade mesmo quando ela não é popular?',
            'Como compartilhar a fé com paciência e mansidão hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Nunca Desfalecer',
        text: t(`Senhor Jesus, contaste a parábola da viúva persistente
        especificamente "sobre o dever de orar sempre, e nunca
        desfalecer." A oração persistente não é sinal de dúvida, mas
        de fé que se recusa a desistir. Fortalece minha própria
        persistência nas orações que ainda esperam resposta. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus explica o propósito da parábola antes mesmo de
        contá-la — deixando claro que ela trata especificamente de
        persistência, não de técnica de negociação com Deus.`),
        questions: [
          'Existe alguma oração que você parou de fazer porque a resposta demorou demais?',
          'Como a persistência da viúva — incomodando repetidamente um juiz injusto — desafia sua própria disposição de continuar pedindo?',
          'O que significaria "nunca desfalecer" numa área específica de oração hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Faze-me Justiça Contra o Meu Adversário',
          text: t(
            `Senhor Jesus, a viúva não tinha poder político nem recursos, mas tinha uma causa justa e uma voz que não se calou. Quando eu me sentir pequeno diante de situações injustas, sustenta minha voz em oração. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A oração persistente é a força de quem não tem poder humano, mas confia no Juiz de toda a terra.`,
          ),
          questions: [
            'Que causa justa em sua vida ou família precisa da sua perseverança em oração hoje?',
            'O que costuma fazer você desanimar mais rápido quando ora?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Quanto Mais Fará Deus Justiça',
        text: t(`Senhor, se até um juiz injusto acaba fazendo justiça
        por causa da insistência, "quanto mais fará Deus justiça aos
        seus escolhidos, que dia e noite clamam a ele." O argumento é
        do menor para o maior: se até injustiça cede à persistência,
        tua justiça genuína certamente responderá. Confio nisso hoje.
        Amém.`),
      },
      meditation: {
        prompt: t(`A parábola usa deliberadamente um exemplo negativo —
        um juiz sem caráter — para, por contraste, fortalecer a
        confiança na justiça e no caráter positivo de Deus.`),
        questions: [
          'Você já duvidou da disposição de Deus de agir, comparando-o inconscientemente a alguém relutante como o juiz da parábola?',
          'Como esse argumento do "menor para o maior" muda sua confiança na resposta de Deus às suas próprias súplicas?',
          'O que significa que Deus é "longânimo", mas ainda assim comprometido com justiça rápida quando o tempo certo chega?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Clamam a Ele Dia e Noite',
          text: t(
            `Senhor, tu não te cansas do clamor dos teus escolhidos que te buscam dia e noite. Ensina-me a transformar minhas preocupações recorrentes em orações constantes diante de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A diferença entre ansiedade e oração persistente é a quem entregamos o peso que volta à mente dia e noite.`,
          ),
          questions: [
            'Que preocupação tem voltado à sua mente repetidamente que você pode transformar em oração agora?',
            'Como descansar após entregar o pedido a Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Porventura Achará Fé na Terra?',
        text: t(`Senhor, encerramos a semana com tua pergunta
        inquietante: "quando vier o Filho do homem, porventura achará
        fé na terra?" Não é pergunta retórica vazia, mas convite a
        examinar se minha própria fé persistirá até o fim. Sustenta
        minha perseverança, especialmente quando a resposta demora e
        a tentação de desistir aumenta. Amém.`),
      },
      meditation: {
        prompt: t(`A pergunta final conecta diretamente com o tema da
        persistência da parábola — a verdadeira questão não é se Deus
        responderá, mas se a fé humana perseverará esperando por
        essa resposta.`),
        questions: [
          'Esta semana — do pacto escrito no coração à viúva persistente — o que te ensinou sobre perseverar na fé mesmo quando a resposta demora?',
          'Se Jesus perguntasse hoje se encontraria fé em você, o que ele encontraria?',
          'Que oração específica você quer continuar sustentando esta semana, sem desfalecer?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Palavra Doce, Oração Que Não Desfalece',
          text: t(
            `Senhor, ao encerrar a semana, agradeço pela tua lei escrita no coração e pela Palavra que instrui e corrige. Que eu entre na próxima semana com fé perseverante que nunca desfalece. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Alimentar-se da Palavra e perseverar na oração mantêm a fé viva até a vinda de Cristo.`,
          ),
          questions: [
            'O que mais fortaleceu sua perseverança nesta semana?',
            'Qual hábito de leitura bíblica e oração você quer manter na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 25 — Joel 2:23-32 · Salmo 65 · 2 Timóteo 4:6-8, 16-18 · Lucas 18:9-14
const proper25: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Vos Restituirei os Anos',
        text: t(`Senhor, através de Joel prometes: "vos restituirei os
        anos que foram consumidos pela locusta." Não apenas cessação
        do dano futuro, mas restauração real do que já se perdeu.
        Confio que podes restaurar não só meu presente, mas até
        redimir anos que sinto terem sido desperdiçados ou
        devorados. Amém.`),
      },
      meditation: {
        prompt: t(`A promessa vai além de simples alívio presente — ela
        propõe uma restauração retroativa, compensando anos inteiros
        de perda, algo que a lógica humana normal consideraria
        impossível.`),
        questions: [
          'Que "anos consumidos" você sente que foram desperdiçados na sua própria vida?',
          'Como a promessa de restauração retroativa — não apenas alívio futuro — muda sua esperança sobre o passado perdido?',
          'O que significaria confiar que Deus pode redimir, de alguma forma, até o que parece definitivamente perdido?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Comereis Abundantemente e Vos Fartareis',
          text: t(
            `Senhor, prometes em Joel que o teu povo comerá com fartura e nunca mais será envergonhado, reconhecendo que tu estás no meio dele. Descanso na tua presença que supre e honra. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A maior bênção da restauração em Joel não é apenas a colheita farta, mas a certeza de que Deus habita no meio do seu povo.`,
          ),
          questions: [
            'Onde você precisa lembrar hoje que Deus está no meio da sua situação?',
            'Por qual provisão recente você pode louvar o nome do Senhor?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Derramarei o Meu Espírito Sobre Toda a Carne',
        text: t(`Senhor, prometes derramar teu Espírito "sobre toda a
        carne" — filhos, filhas, anciãos, jovens, servos, servas —
        sem restrição de idade, gênero ou status social. Que eu
        reconheça e celebre a obra do teu Espírito em qualquer pessoa,
        independente de categorias que costumamos usar para
        limitar quem "conta". Amém.`),
      },
      meditation: {
        prompt: t(`A lista deliberadamente inclusiva — filhos e filhas,
        anciãos e jovens, servos e servas — antecipa uma democratização
        radical do Espírito que rompe hierarquias sociais tradicionais
        da época.`),
        questions: [
          'Você reconhece a obra do Espírito com a mesma disposição em pessoas de status ou idade diferentes de você?',
          'Que categoria de pessoa você talvez subestime como canal de revelação ou profecia genuína de Deus?',
          'Como essa promessa desafia hierarquias que ainda existem, mesmo sutilmente, dentro de comunidades de fé?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Invoca o Nome do Senhor com Fé',
          text: t(
            `Senhor, a promessa de Joel é aberta a todos: "Todo aquele que invocar o nome do Senhor será salvo." Obrigado porque a porta da tua graça não exige credenciais humanas, apenas clamor sincero. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A salvação em Cristo está ao alcance de qualquer pessoa que invoque o nome do Senhor com fé.`,
          ),
          questions: [
            'Por quem você pode orar hoje crendo que essa porta de graça está aberta para ela?',
            'Como invocar o nome do Senhor com simplicidade nas lutas deste dia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Prevalecem as Iniquidades Contra Mim',
        text: t(`Senhor, o salmista confessa honestamente: "prevalecem
        as iniquidades contra mim; mas as nossas transgressões, tu as
        perdoarás." A honestidade sobre a própria fraqueza precede o
        louvor genuíno. Que eu confesse, sem disfarce, onde tenho
        falhado, confiando na tua disposição de perdoar. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo passa de confissão honesta ("prevalecem as
        iniquidades") diretamente para confiança no perdão, sem
        justificativa ou minimização — um modelo de oração
        genuinamente vulnerável.`),
        questions: [
          'Você tende a confessar suas falhas de forma honesta e específica, ou prefere generalidades vagas?',
          'O que significa que o louvor genuíno, neste salmo, começa com confissão sincera, não a ignora?',
          'Que confissão específica você precisa trazer honestamente diante de Deus hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Coroas o Ano Com a Tua Bondade',
          text: t(
            `Senhor, o Salmo 65 celebra que tu visitas a terra, regas os sulcos e "coroas o ano com a tua bondade". Abre meus olhos para enxergar a tua generosidade silenciosa sustentando cada estação. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A bondade de Deus se revela tanto no perdão dos pecados quanto na chuva que faz a terra florescer.`,
          ),
          questions: [
            'Que sinal da bondade de Deus nesta estação merece sua gratidão hoje?',
            'Como cuidar melhor do que Deus tem feito florescer na sua vida?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Combati o Bom Combate',
        text: t(`Senhor, Paulo, próximo ao fim da vida, declara com
        confiança serena: "combati o bom combate, acabei a carreira,
        guardei a fé." Não perfeição, mas fidelidade perseverante até
        o fim. Que eu possa, ao final da minha própria jornada,
        declarar essa mesma fidelidade, mesmo em meio às lutas. Amém.`),
      },
      meditation: {
        prompt: t(`A declaração de Paulo não celebra sucesso mundano,
        mas perseverança fiel — "combati", "acabei", "guardei" — verbos
        de esforço sustentado, não de conquista triunfal.`),
        questions: [
          'Como você imagina poder declarar, ao final da sua própria vida, algo semelhante ao que Paulo declara aqui?',
          'O que significa "guardar a fé" ao longo do tempo, em vez de apenas tê-la em um momento específico?',
          'Que "combate" você está enfrentando atualmente que exige perseverança contínua, não vitória imediata?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mas o Senhor Assistiu-me e Fortaleceu-me',
          text: t(
            `Senhor, mesmo quando todos os amigos falharam na primeira defesa, Paulo testemunhou: "Mas o Senhor assistiu-me e fortaleceu-me." Obrigado porque tu permaneces ao meu lado mesmo quando me sinto só. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A fidelidade de Jesus não depende da presença humana; ele fortalece pessoalmente quem permanece na sua missão.`,
          ),
          questions: [
            'Em que momento solitário você já experimentou a força silenciosa de Jesus ao seu lado?',
            'Como encorajar alguém que hoje se sente sozinho na caminhada?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Sou Como os Demais Homens',
        text: t(`Senhor Jesus, o fariseu da tua parábola orava: "graças
        te dou que não sou como os demais homens... nem ainda como
        este publicano." Sua religiosidade se tornou instrumento de
        comparação e desprezo, não de humildade genuína. Examina se
        minha própria fé alimenta orgulho comparativo em vez de
        gratidão real. Amém.`),
      },
      meditation: {
        prompt: t(`A oração do fariseu é tecnicamente dirigida a Deus,
        mas seu conteúdo real é autoelogio comparativo — ele nomeia
        conquistas religiosas genuínas, mas as usa para se elevar
        acima de outra pessoa presente.`),
        questions: [
          'Você já usou, mesmo sutilmente, sua própria prática religiosa para se sentir superior a outra pessoa?',
          'Como distinguir gratidão genuína por bênçãos recebidas de comparação orgulhosa disfarçada de gratidão?',
          'Que "publicano" — pessoa que você julga como espiritualmente inferior — você poderia examinar seu próprio coração em relação a?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Confiavam em Si Mesmos, Crendo Que Eram Justos',
          text: t(
            `Senhor Jesus, contaste esta parábola aos que "confiavam em si mesmos, crendo que eram justos, e desprezavam os outros". Livra-me da autoconfiança espiritual que endurece o coração. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quando confiamos na própria justiça, inevitavelmente passamos a olhar os outros de cima para baixo.`,
          ),
          questions: [
            'Onde a autoconfiança espiritual tem tornado você mais crítico do que compassivo?',
            'Como lembrar hoje que toda justiça que temos vem da graça de Cristo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Sê Propício a Mim, o Pecador',
        text: t(`Senhor, o publicano, "nem ainda queria levantar os
        olhos ao céu", orou simplesmente: "sê propício a mim, o
        pecador!" Nenhuma lista de méritos, nenhuma comparação — só
        reconhecimento honesto de necessidade. Que essa seja
        também minha oração mais fundamental, sem disfarces. Amém.`),
      },
      meditation: {
        prompt: t(`A brevidade e simplicidade da oração do publicano —
        sete palavras no original grego — contrasta deliberadamente
        com a lista elaborada de méritos do fariseu, e é essa
        simplicidade que Jesus declara "justificada".`),
        questions: [
          'Sua oração tende a listar méritos e conquistas, ou consegue chegar a essa simplicidade honesta de "sê propício a mim, o pecador"?',
          'O que impede você de orar com essa vulnerabilidade direta, sem tentar se justificar antes?',
          'Como a brevidade dessa oração desafia a ideia de que oração "boa" precisa ser elaborada?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Este Desceu Justificado Para Sua Casa',
          text: t(
            `Senhor Jesus, o publicano voltou para casa justificado, não porque apresentou um currículo perfeito, mas porque confiou na tua misericórdia. Recebo hoje a paz de ser justificado por tua graça. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A justificação não é prêmio para quem se acha suficiente; é dom gratuito para quem pede misericórdia.`,
          ),
          questions: [
            'Que peso de autojustificação você pode soltar agora diante de Deus?',
            'Como viver hoje na paz de quem já foi acolhido pela graça?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Que a Si Mesmo Se Humilha Será Exaltado',
        text: t(`Senhor, encerramos a semana com tua conclusão: "todo o
        que a si mesmo se exaltar será humilhado; mas o que a si
        mesmo se humilha será exaltado." Um princípio que inverte a
        lógica humana comum de autopromoção. Ajuda-me a viver essa
        humildade genuína, confiando que tu és quem realmente
        exalta, no teu tempo. Amém.`),
      },
      meditation: {
        prompt: t(`O princípio final resume não apenas esta parábola,
        mas um padrão recorrente no ensino de Jesus — a economia do
        reino de Deus opera de forma invertida em relação à lógica de
        status humano.`),
        questions: [
          'Esta semana — da restauração de Joel à humildade do publicano — o que te ensinou sobre a diferença entre orgulho religioso e fé genuína?',
          'Onde você tem, mesmo sutilmente, se exaltado em vez de se humilhar diante de Deus?',
          'O que significaria, concretamente esta semana, praticar a humildade que Jesus elogia nessa parábola?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Justificados Pela Graça, Fortalecidos Até o Fim',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque perdoas quem se humilha e fortaleces quem combate o bom combate. Guia meus passos na próxima semana com humildade e confiança. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Humildade diante de Deus e perseverança na fé sustentam a caminhada cristã sem orgulho nem desânimo.`,
          ),
          questions: [
            'O que mais tocou você nesta semana entre Joel 2, 2 Timóteo 4 e Lucas 18?',
            'Qual atitude de humildade você quer levar para a semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 26 — Habacuque 1:1-4; 2:1-4 · Salmo 119:137-144 · 2 Tessalonicenses 1:1-4, 11-12 · Lucas 19:1-10
const proper26: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Até Quando, Senhor, Clamarei Eu?',
        text: t(`Senhor, Habacuque clama: "até quando, Senhor, clamarei
        eu, e tu não escutarás?" Diante da violência e injustiça ao
        redor, ele traz sua frustração diretamente a ti, sem
        disfarce. Recebe também minha própria impaciência diante do
        que parece injustiça não resolvida ao meu redor. Amém.`),
      },
      meditation: {
        prompt: t(`Habacuque é incomum entre os profetas — ele não
        anuncia a palavra de Deus ao povo, mas questiona diretamente a
        Deus, num diálogo aberto de queixa e resposta.`),
        questions: [
          'Você se permite trazer frustrações genuínas sobre injustiça a Deus diretamente, como Habacuque faz?',
          'Que "violência e opressão" você observa hoje que te leva a perguntar "até quando"?',
          'Como esse modelo de diálogo honesto com Deus muda sua própria forma de orar diante da injustiça?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sobre a Minha Guarda Estarei',
          text: t(
            `Senhor, depois de clamar, Habacuque decidiu: "Sobre a minha guarda estarei, e sobre a fortaleza me apresentarei e vigiarei, para ver o que falará comigo." Ensina-me a esperar tua resposta com atenção. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Orar com honestidade não termina na queixa; inclui subir à torre de vigia e esperar atentamente pela resposta de Deus.`,
          ),
          questions: [
            'Depois de orar sobre algo difícil, você costuma parar para escutar a resposta de Deus?',
            'O que significa ficar "sobre a sua guarda" em oração hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Justo Viverá pela Sua Fé',
        text: t(`Senhor, a resposta que recebeste foi: "eis que a alma
        do soberbo se não aprumará em si mesma; mas o justo viverá
        pela sua fé." Diante de perguntas sem resposta completa, o
        chamado é para confiança perseverante, não certeza total.
        Sustenta-me nessa fé quando as respostas ainda não chegam
        completas. Amém.`),
      },
      meditation: {
        prompt: t(`Esta é uma das declarações mais citadas de todo o
        Antigo Testamento no Novo Testamento — a resposta de Deus a
        Habacuque não resolve completamente a pergunta original, mas
        redireciona para confiança sustentada.`),
        questions: [
          'Existe uma pergunta sem resposta completa na sua vida onde você é chamado a "viver pela fé" em vez de esperar certeza total?',
          'Como distinguir fé perseverante de resignação passiva diante de perguntas difíceis?',
          'O que significaria confiar hoje, mesmo sem todas as respostas que gostaria de ter?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ainda Que Tardie, Espera-o',
          text: t(
            `Senhor, a visão tem tempo determinado: "se tardar, espera-o, porque certamente virá, não tardará". Dá-me paciência para confiar no teu calendário quando o meu coração tem pressa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O atraso percebido por nós nunca é descuido de Deus; suas promessas têm hora marcada para se cumprir.`,
          ),
          questions: [
            'Em que situação você precisa praticar hoje o "se tardar, espera-o"?',
            'Como a paciência protege você de tomar decisões precipitadas?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Tua Palavra É Fiel a Toda Prova',
        text: t(`Senhor, o salmista declara, mesmo em "tribulação e
        angústia": "a tua palavra é fiel a toda prova, por isso o teu
        servo a ama." A dificuldade presente não diminui a confiança
        na tua Palavra — antes a intensifica. Que minha própria
        tribulação, quando vier, aprofunde meu amor pela tua
        Palavra, não o enfraqueça. Amém.`),
      },
      meditation: {
        prompt: t(`O salmista declara amor pela Palavra especificamente
        no contexto de "tribulação e angústia" — a fidelidade dessa
        palavra é testada e confirmada, não apenas afirmada em tempos
        fáceis.`),
        questions: [
          'Sua confiança na Palavra de Deus tende a diminuir ou se aprofundar diante de dificuldades reais?',
          'Que passagem específica da Escritura já se provou "fiel a toda prova" num momento difícil da sua vida?',
          'O que ajudaria você a se agarrar mais firmemente à Palavra durante a próxima dificuldade?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Justo És, Ó Senhor, e Retos os Teus Juízos',
          text: t(
            `Senhor, o salmista confessa: "Justo és, ó Senhor, e retos são os teus juízos." Mesmo quando não compreendo tudo o que acontece ao redor, descanso na retidão do teu caráter. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A justiça de Deus é eterna; firmar-se nela traz estabilidade mesmo quando as notícias ao redor assustam.`,
          ),
          questions: [
            'Como a justiça eterna de Deus traz paz para as inquietações de hoje?',
            'Qual versículo do Salmo 119 você quer guardar no coração esta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Vossa Fé Cresce Muitíssimo',
        text: t(`Senhor, Paulo elogia os tessalonicenses: "a vossa fé
        cresce muitíssimo e o amor de cada um de vós transborda de
        uns para com os outros" — especialmente notável porque isso
        acontecia "em todas as perseguições e aflições que suportais."
        Que minha própria fé cresça, não apesar das dificuldades, mas
        através delas. Amém.`),
      },
      meditation: {
        prompt: t(`O crescimento da fé e do amor descrito não acontece
        num ambiente confortável, mas especificamente "em todas as
        perseguições" — a dificuldade se tornou contexto de
        crescimento, não obstáculo a ele.`),
        questions: [
          'Você já experimentou crescimento espiritual genuíno especificamente através, não apesar, de uma dificuldade?',
          'Como sua fé e amor por outros têm "crescido" ou "transbordado" recentemente?',
          'O que ajudaria você a permitir que uma dificuldade atual se torne contexto de crescimento, não apenas sofrimento a suportar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que o Nome de Nosso Senhor Seja Glorificado',
          text: t(
            `Senhor, Paulo ora para que Deus cumpra todo bom propósito e obra de fé com poder, a fim de que o nome de Jesus seja glorificado em nós. Que o meu trabalho e minhas escolhas de hoje honrem o teu nome. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O propósito final de toda oração e serviço cristão é que o nome de Jesus seja visto e glorificado em nossa vida.`,
          ),
          questions: [
            'Em que atitude de hoje você quer que o nome de Jesus seja glorificado?',
            'Por quem você pode orar hoje usando essa oração de 2 Tessalonicenses 1?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Zaqueu, Desce Depressa',
        text: t(`Senhor Jesus, ao ver Zaqueu subido numa árvore,
        chamaste por nome: "Zaqueu, desce depressa; porque importa
        que eu fique hoje em tua casa." Tu o viste antes de ele
        conseguir se aproximar por conta própria, e tomaste a
        iniciativa. Obrigado por também me chamares pelo nome, antes
        que eu tivesse condição de chegar até ti. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não apenas nota Zaqueu — ele convida-se para a
        casa dele, um gesto de honra extraordinário para um chefe de
        publicanos, figura socialmente desprezada por colaborar com a
        ocupação romana.`),
        questions: [
          'Você já sentiu Jesus tomando a iniciativa de te alcançar antes que você tivesse condições de chegar até ele?',
          'Como o gesto de Jesus de convidar-se para a casa de Zaqueu desafia expectativas sociais sobre quem "merece" atenção?',
          'Que "árvore" você tem subido — esforço próprio de se aproximar — quando Jesus já está pronto para te chamar diretamente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Procurava Ver Quem Era Jesus',
          text: t(
            `Senhor Jesus, Zaqueu era pequeno de estatura e cercado pela multidão, mas não deixou que os obstáculos o impedissem de procurar te ver. Dá-me essa mesma determinação para vencer as distrações de hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Mesmo uma curiosidade imperfeita, quando sincera, encontra o olhar atento de Jesus no meio da multidão.`,
          ),
          questions: [
            'Qual "multidão" de distrações tem impedido você de enxergar Jesus com clareza?',
            'Que passo simples você pode dar hoje para se aproximar dele?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Dou aos Pobres Metade dos Meus Bens',
        text: t(`Senhor, a resposta de Zaqueu ao encontro contigo foi
        imediata e concreta: "dou aos pobres metade dos meus bens; e
        se em alguma coisa tenho defraudado alguém, eu lho restituo
        quadruplicado." A transformação genuína se traduz em ação
        prática e generosa. Examina se meus próprios encontros
        contigo produzem esse tipo de mudança visível. Amém.`),
      },
      meditation: {
        prompt: t(`A resposta de Zaqueu vai além do exigido pela lei
        judaica de restituição — sua generosidade excede o mínimo,
        revelando transformação genuína, não obrigação legal
        cumprida.`),
        questions: [
          'Sua própria experiência de graça já produziu mudança concreta e visível na forma como você lida com recursos ou relacionamentos?',
          'O que significaria ir além do "mínimo exigido" numa restituição ou reparação que você reconhece dever a alguém?',
          'Que ação prática e generosa seria coerente com a transformação que você já experimentou em Cristo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Hoje Veio a Salvação a Esta Casa',
          text: t(
            `Senhor Jesus, declaraste sobre a casa transformada de Zaqueu: "Hoje veio a salvação a esta casa." Que a tua presença hoje traga reconciliação, generosidade e paz para dentro do meu lar. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A salvação em Cristo transforma não apenas o indivíduo, mas o ambiente inteiro da casa e das relações.`,
          ),
          questions: [
            'Como a presença de Jesus pode transformar o clima da sua casa hoje?',
            'Há alguma reparação ou pedido de perdão pendente com alguém da sua família?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Buscar e Salvar o Que Se Havia Perdido',
        text: t(`Senhor, encerramos a semana com tua declaração final:
        "o Filho do homem veio buscar e salvar o que se havia
        perdido." Zaqueu, apesar de rico e poderoso, também estava
        perdido — a busca de Jesus não se limita a categorias óbvias
        de necessidade. Obrigado por me buscares também, mesmo quando
        minha própria condição de "perdido" não era visível a
        outros. Amém.`),
      },
      meditation: {
        prompt: t(`A frase final resume o propósito central da missão
        de Jesus — não uma busca ocasional, mas o objetivo declarado
        de toda sua atividade, aplicável tanto a Zaqueu, o rico, quanto
        ao publicano humilde da semana passada.`),
        questions: [
          'Esta semana — do clamor de Habacuque à busca de Zaqueu — o que te ensinou sobre a persistência da busca de Deus por quem está perdido?',
          'Você já esteve "perdido" de formas que não eram visíveis externamente para os outros?',
          'Que resposta prática, como a de Zaqueu, você quer dar diante de como Jesus já te buscou?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Viver Pela Fé, Responder Com Generosidade',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque o justo vive pela fé e Cristo veio buscar quem estava perdido. Guia meus passos na próxima semana com esperança paciente e mãos generosas. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Confiar em Deus na espera e responder com generosidade ao encontro com Jesus resumem a vida transformada.`,
          ),
          questions: [
            'O que mais marcou sua semana entre Habacuque 2 e Lucas 19?',
            'Qual passo prático de generosidade você quer dar na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 27 — Ageu 1:15b-2:9 · Salmo 145:1-5, 17-21 · 2 Tessalonicenses 2:1-5, 13-17 · Lucas 20:27-38
const proper27: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Considerai os Vossos Caminhos',
        text: t(`Senhor, através de Ageu confrontas o povo: "considerai
        os vossos caminhos. Tendes semeado muito, e recolhido pouco...
        o que recebe salário, recebe-o para o meter num saco furado."
        Eles priorizavam suas próprias casas enquanto a tua ficava em
        ruínas. Examina minhas próprias prioridades — onde tenho
        investido energia enquanto negligencio o que realmente
        importa para ti. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem do "saco furado" descreve esforço
        constante sem resultado duradouro — uma consequência direta
        de prioridades desalinhadas, não azar aleatório.`),
        questions: [
          'Onde você percebe esforço constante que não parece render fruto duradouro em sua vida?',
          'Como suas prioridades atuais — tempo, energia, recursos — refletem o que você diz valorizar mais?',
          'O que significaria, concretamente, "considerar seus caminhos" com a mesma honestidade que Ageu pede?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Esforça-te, e Trabalha; Porque Eu Sou Convosco',
          text: t(
            `Senhor, depois de alinhar as prioridades do povo, prometeste: "Esforça-te, e trabalha; porque eu sou convosco." Quando me sinto pequeno diante da tarefa de reconstruir, sustenta minhas mãos com tua presença. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A coragem para reconstruir o que foi negligenciado não vem da nossa força isolada, mas da companhia fiel de Deus.`,
          ),
          questions: [
            'Onde você precisa ouvir hoje: "Esforça-te, e trabalha, porque eu sou contigo"?',
            'Qual primeiro passo prático de reconstrução você pode dar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Dela Me Deleitarei, e Serei Glorificado',
        text: t(`Senhor, depois da repreensão, vem o convite:
        "edificai a casa; e dela me deleitarei, e serei glorificado."
        Não é apenas dever árido, mas algo que genuinamente te agrada.
        Ajuda-me a reconstruir o que negligenciei com essa mesma
        motivação — não obrigação, mas desejo de te agradar
        genuinamente. Amém.`),
      },
      meditation: {
        prompt: t(`Deus expressa desejo pessoal e prazer — "deleitarei"
        — não apenas exigência funcional, sugerindo que a
        reconstrução importava a ele emocionalmente, não apenas
        administrativamente.`),
        questions: [
          'Você tende a ver a obediência a Deus mais como dever árido ou como algo que genuinamente lhe traz prazer?',
          'O que significaria reconstruir alguma prioridade negligenciada motivado por desejo de agradar a Deus, não apenas cumprir obrigação?',
          'Que "casa em ruínas" na sua vida espiritual você poderia começar a reconstruir esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Glória Desta Última Casa Será Maior',
          text: t(
            `Senhor, diante dos que choravam comparando o templo novo com o antigo, prometeste: "A glória desta última casa será maior do que a da primeira." Liberta-me da nostalgia que paralisa o presente. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus não está preso ao passado; o que parece pequeno hoje nas mãos dele pode carregar glória maior do que ontem.`,
          ),
          questions: [
            'Você tem comparado o presente com o passado de um jeito que desanima sua fé?',
            'Onde você precisa confiar que Deus ainda fará algo novo e glorioso?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Cada Dia Te Bendirei',
        text: t(`Senhor, o salmista se compromete: "cada dia te
        bendirei, e louvarei o teu nome pelos séculos dos séculos."
        Louvor como disciplina diária, não sentimento ocasional.
        Ajuda-me a cultivar esse compromisso de bênção diária,
        independente de como me sinto em cada momento específico.
        Amém.`),
      },
      meditation: {
        prompt: t(`O compromisso é explicitamente contínuo — "cada
        dia" — não uma promessa emocional única, mas disciplina
        deliberada de louvor renovado a cada amanhecer.`),
        questions: [
          'Seu louvor a Deus é mais disciplina diária deliberada ou reação apenas a momentos emocionalmente intensos?',
          'O que ajudaria você a cultivar um hábito genuíno de bênção "cada dia", independente do humor?',
          'Que forma prática de louvor diário você poderia começar a praticar esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Perto Está o Senhor de Todos os Que o Invocam',
          text: t(
            `Senhor, o Salmo 145 garante: "Perto está o Senhor de todos os que o invocam, de todos os que o invocam em verdade." Não preciso de discursos perfeitos, apenas de verdade diante de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A proximidade de Deus responde à sinceridade do coração que o busca em verdade.`,
          ),
          questions: [
            'O que significa invocar a Deus "em verdade" na situação que você vive hoje?',
            'Como lembrar da proximidade de Deus acalma seu dia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Que Não Vos Movais Facilmente',
        text: t(`Senhor, Paulo alerta contra ser facilmente perturbado
        por rumores sobre o fim dos tempos: "que não vos movais
        facilmente do vosso modo de pensar, nem vos perturbeis."
        Ajuda-me a manter estabilidade de fé diante de especulações e
        ansiedades que constantemente tentam me desestabilizar. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não nega a realidade de eventos futuros
        significativos — ele adverte contra a instabilidade emocional
        gerada por informação não confirmada, mesmo que pareça
        urgente.`),
        questions: [
          'Que tipo de "rumor" ou notícia alarmante tende a desestabilizar sua fé mais facilmente?',
          'O que significa manter estabilidade sem cair em complacência ou negação da realidade?',
          'Como cultivar o tipo de firmeza que Paulo descreve diante de informações incertas e ansiedade coletiva?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Estai Firmes e Retende as Tradições',
          text: t(
            `Senhor, Paulo exorta os crentes a permanecerem firmes e reterem o que aprenderam do evangelho. Em meio a tantas vozes passageiras, ancora minha mente na verdade que já recebi de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A firmeza cristã nasce de permanecer enraizado no evangelho apostólico, e não em novidades ansiosas.`,
          ),
          questions: [
            'Qual verdade central do evangelho mais estabiliza sua mente em dias agitados?',
            'Como você pode filtrar melhor o excesso de informações alarmantes hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Deus de Vivos, Não de Mortos',
        text: t(`Senhor Jesus, respondendo aos saduceus sobre a
        ressurreição, declaraste: "ele não é Deus de mortos, mas de
        vivos; porque para ele todos vivem." Uma afirmação profunda
        sobre a natureza eterna da vida em ti, além de qualquer
        categoria limitada que tentamos impor. Fortalece minha
        esperança na ressurreição diante de qualquer dúvida. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus argumenta pela ressurreição de forma
        surpreendente — não com prova direta, mas com uma implicação
        lógica sobre a natureza de Deus como Deus de "vivos", não de
        "mortos".`),
        questions: [
          'Como essa declaração de Jesus — "Deus de vivos" — muda sua compreensão sobre pessoas que já morreram na fé?',
          'Que dúvida você carrega sobre a ressurreição, e como essa passagem responde a ela?',
          'O que significaria viver com essa mesma certeza sobre a continuidade da vida além da morte?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Ele Todos Vivem',
          text: t(
            `Senhor Jesus, diante de quem tentava ridicularizar a esperança eterna, afirmaste que para Deus todos vivem. Consola meu coração sobre os que partiram em Cristo e firma minha esperança na vida eterna. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A morte não interrompe o vínculo de Deus com os seus; diante dele, a vida permanece viva.`,
          ),
          questions: [
            'Como a certeza de que "para ele todos vivem" consola suas saudades e temores?',
            'Que prioridade eterna você quer reafirmar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Já Não Podem Mais Morrer',
        text: t(`Senhor, disseste dos "que são julgados dignos de
        alcançar o mundo vindouro": "já não podem mais morrer; pois
        são iguais aos anjos, e são filhos de Deus." A promessa vai
        além da simples continuação — é transformação completa da
        própria natureza da existência. Ajuda-me a viver esta vida
        temporal com os olhos fixos nessa realidade eterna que
        transcende as categorias presentes. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus descreve a vida ressurreta como categoricamente
        diferente da presente, não apenas uma extensão dela — uma
        transformação que desafia todas as categorias e expectativas
        terrenas dos saduceus.`),
        questions: [
          'Como a promessa de uma existência categoricamente transformada muda sua perspectiva sobre limitações presentes?',
          'O que significaria viver hoje com os olhos mais fixos nessa realidade eterna, sem negligenciar responsabilidades presentes?',
          'Que ansiedade sobre morte ou finitude essa promessa poderia aliviar em você?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Filhos da Ressurreição',
          text: t(
            `Senhor Jesus, chamaste os redimidos de "filhos da ressurreição". Que essa identidade futura ilumine minhas escolhas presentes, dando-me coragem para amar sem medo de perder. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ser filho da ressurreição significa viver hoje com a liberdade de quem sabe que a morte não tem a última palavra.`,
          ),
          questions: [
            'Onde o medo da perda tem limitado sua generosidade ou coragem?',
            'Como viver hoje como alguém cuja esperança está além desta vida?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Confirme em Toda Boa Obra e Palavra',
        text: t(`Senhor, encerramos a semana com a oração de Paulo:
        que Deus "console os vossos corações e os confirme em toda
        boa obra e palavra." Consolo e ação prática andam juntos —
        não é apenas conforto interno, mas capacitação para viver
        bem. Que essa dupla bênção esteja também sobre mim esta
        semana. Amém.`),
      },
      meditation: {
        prompt: t(`A oração combina deliberadamente consolo emocional
        e confirmação prática — Paulo não separa a experiência
        interna de conforto da capacidade externa de agir bem.`),
        questions: [
          'Esta semana — das prioridades desalinhadas de Ageu à esperança da ressurreição — o que te ensinou sobre viver com estabilidade e propósito?',
          'Você precisa mais de consolo interior ou de confirmação prática para agir esta semana?',
          'Que "boa obra e palavra" você quer que Deus confirme e fortaleça em você agora?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Prioridades Alinhadas, Esperança Viva',
          text: t(
            `Senhor, ao encerrar a semana, peço que alinhes minhas prioridades e consoles meu coração na esperança da ressurreição. Guia meus passos na próxima semana com firmeza e alegria. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Reconstruir o que importa hoje e esperar a ressurreição futura dão rumo e paz à semana que começa.`,
          ),
          questions: [
            'O que você aprendeu sobre prioridades e esperança nesta semana?',
            'Qual boa obra você quer iniciar ou retomar na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 28 — Isaías 65:17-25 · Isaías 12 · 2 Tessalonicenses 3:6-13 · Lucas 21:5-19
const proper28: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Eis Que Eu Crio Novos Céus e Nova Terra',
        text: t(`Senhor, prometes: "eis que eu crio novos céus e nova
        terra; e não haverá lembrança das coisas passadas." Não é
        reparo parcial, mas recriação completa. Diante de tanto que
        parece irreparável no mundo e na minha própria vida, agarro-me
        a essa promessa de renovação total que só tu podes cumprir.
        Amém.`),
      },
      meditation: {
        prompt: t(`A promessa não fala de melhoria gradual do que já
        existe, mas de recriação — uma esperança que vai além de
        conserto para renovação completa da própria realidade.`),
        questions: [
          'O que na sua vida ou no mundo você considera "irreparável demais" para simples melhoria gradual?',
          'Como a promessa de "novos céus e nova terra" muda sua esperança sobre situações que parecem sem solução?',
          'O que significaria viver hoje já antecipando, mesmo que parcialmente, essa renovação completa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Regozijar-me-ei em Jerusalém',
          text: t(
            `Senhor, dizes que te regozijarás em Jerusalém e folgarás no teu povo. Obrigado porque a tua alegria não está apenas em criar estrelas, mas em restaurar e celebrar com os teus filhos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(`A nova criação culmina na alegria mútua entre Deus e o seu povo redimido.`),
          questions: [
            'Saber que Deus se alegra com você muda sua forma de se aproximar dele hoje?',
            'Que motivo de alegria em Deus você pode celebrar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Se Ouvirá Mais Nela Voz de Choro',
        text: t(`Senhor, na nova criação que prometes, "nunca mais se
        ouvirá nela voz de choro nem voz de clamor." Um mundo sem a
        dor crônica que tantas vezes experimentamos aqui. Que essa
        visão futura me console hoje, mesmo em meio ao choro presente
        que ainda não terminou. Amém.`),
      },
      meditation: {
        prompt: t(`A promessa da ausência de choro não nega a realidade
        da dor presente — ela a reconhece implicitamente, ao prometer
        especificamente sua ausência futura completa.`),
        questions: [
          'Que "voz de choro" você carrega hoje que precisa dessa esperança de consolo futuro completo?',
          'Como manter esperança genuína numa promessa futura sem negar ou minimizar a dor real presente?',
          'O que ajudaria você a viver com essa esperança ativa, não apenas resignação passiva à dor atual?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Antes Que Clamem, Eu Responderei',
          text: t(
            `Senhor, prometes em Isaías 65: "Antes que clamem, eu responderei; estando eles ainda falando, eu os ouvirei." Descanso hoje na certeza de que tu já conheces minhas necessidades antes mesmo da minha voz. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus não é lento nem distante; na sua graça, ele já se move antes mesmo de terminarmos a oração.`,
          ),
          questions: [
            'Onde você já percebeu Deus respondendo antes mesmo de você formular o pedido completo?',
            'Que confiança isso traz para as suas orações de hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Sereis Motivo de Exultação',
        text: t(`Senhor, canto contigo a promessa de Isaías: "com júbilo
        tirareis água das fontes da salvação." A salvação não é
        apenas alívio, mas fonte de alegria genuína e acessível. Que
        eu beba dessa água hoje, com a mesma expectativa jubilosa.
        Amém.`),
      },
      meditation: {
        prompt: t(`A imagem de "tirar água com júbilo" combina
        necessidade básica — água — com alegria genuína, sugerindo
        que a salvação atende tanto necessidade profunda quanto
        produz celebração real.`),
        questions: [
          'Sua experiência de salvação é mais alívio de necessidade básica ou celebração jubilosa genuína?',
          'O que ajudaria você a "tirar água com júbilo" — experimentar alegria genuína, não apenas alívio, na sua fé?',
          'Que fonte de salvação você precisa acessar hoje, com essa mesma expectativa de alegria?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Que Deus É a Minha Salvação; Confiarei e Não Temerei',
          text: t(
            `Senhor, com o cântico de Isaías 12, declaro: "Eis que Deus é a minha salvação; nele confiarei, e não temerei, porque o Senhor é a minha força e o meu cântico." Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quando Deus é a nossa força e o nosso cântico, o medo perde o domínio sobre o coração.`,
          ),
          questions: [
            'Que medo atual perde força quando você lembra que Deus é a sua salvação?',
            'Como transformar essa confiança em louvor hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Deis a Ninguém de Graça o Pão',
        text: t(`Senhor, Paulo instrui sobre disciplina comunitária
        diante de quem se recusava a trabalhar: princípios de
        responsabilidade mútua dentro da comunidade de fé. Ajuda-me a
        contribuir ativamente para minha comunidade, não apenas
        receber dela passivamente. Amém.`),
      },
      meditation: {
        prompt: t(`A instrução de Paulo equilibra cuidado comunitário
        genuíno com expectativa de responsabilidade mútua — apoio não
        significa ausência completa de expectativa de contribuição.`),
        questions: [
          'Como você equilibra receber apoio da sua comunidade de fé com contribuir ativamente para ela?',
          'Onde você percebe, em si mesmo ou em sua comunidade, desequilíbrio entre receber e contribuir?',
          'O que significaria, concretamente, uma contribuição mais ativa sua para sua comunidade esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Vos Canseis de Fazer o Bem',
          text: t(
            `Senhor, Paulo exorta em 2 Tessalonicenses 3: "E vós, irmãos, não vos canseis de fazer o bem." Sustenta meu ânimo para continuar servindo com fidelidade, mesmo quando o cansaço aperta. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Fazer o bem de forma constante exige resistência ao desânimo e apoio mútuo na comunidade.`,
          ),
          questions: [
            'Em que área você tem sentido vontade de diminuir o ritmo de fazer o bem?',
            'Quem você pode encorajar hoje a não desistir?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Ficará Pedra Sobre Pedra',
        text: t(`Senhor Jesus, diante da admiração dos discípulos pela
        beleza do templo, anunciaste: "dias virão em que não ficará
        pedra sobre pedra, que não seja derribada." Nem mesmo o que
        parece mais permanente e impressionante é imune à mudança.
        Ajuda-me a não depositar minha segurança última em nenhuma
        estrutura, por mais sólida que pareça. Amém.`),
      },
      meditation: {
        prompt: t(`O templo era o símbolo máximo de estabilidade
        religiosa e nacional para os discípulos — Jesus desafia
        diretamente essa segurança, apontando para uma realidade além
        de estruturas físicas, por mais grandiosas que sejam.`),
        questions: [
          'Que estrutura na sua vida — instituição, relacionamento, conquista — você trata como permanente demais para questionar?',
          'Como essa passagem desafia a segurança que depositamos em coisas visíveis e impressionantes?',
          'Onde você precisa depositar sua segurança última, se não em estruturas que podem ser abaladas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Vos Assusteis Quando Ouvirdes Guerras e Sedições',
          text: t(
            `Senhor Jesus, pediste que não nos assustemos diante de notícias turbulentas, pois o fim não vem logo. Guarda minha mente do pânico e dá-me paz firme em meio às crises do mundo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A fé cristã não ignora as crises da história, mas recusa o pânico porque sabe quem governa o futuro.`,
          ),
          questions: [
            'Que notícias recentes têm gerado mais ansiedade em você?',
            'Como praticar calma confiante diante de incertezas esta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Nem Um Cabelo da Vossa Cabeça Perecerá',
        text: t(`Senhor, mesmo diante de perseguições anunciadas —
        prisão, traição por parentes, ódio de todos — prometeste:
        "nem um cabelo da vossa cabeça perecerá." Segurança última
        que transcende sofrimento temporal real. Sustenta-me com essa
        mesma confiança diante de dificuldades que ainda vou
        enfrentar. Amém.`),
      },
      meditation: {
        prompt: t(`A promessa não nega o sofrimento real que Jesus
        acabou de descrever — ela oferece uma segurança que opera
        numa dimensão diferente, mais profunda que a preservação
        física imediata.`),
        questions: [
          'Como você entende essa promessa — "nem um cabelo perecerá" — à luz de sofrimentos reais que cristãos de fato enfrentam?',
          'O que significa segurança última que não depende de ausência completa de sofrimento temporal?',
          'Que dificuldade você está enfrentando que precisa dessa confiança mais profunda?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Isso Vos Acontecerá Para Testemunho',
          text: t(
            `Senhor Jesus, disseste que até as situações difíceis servirão de ocasião para dar testemunho, e prometeste dar boca e sabedoria na hora exata. Confio na tua ajuda quando eu precisar responder pela minha fé. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Nenhuma prova é desperdiçada nas mãos de Deus; até a oposição se torna palco para o testemunho de Cristo.`,
          ),
          questions: [
            'Onde uma dificuldade atual pode se tornar oportunidade de testemunhar a paz de Cristo?',
            'Como descansar na promessa de que Jesus dará sabedoria na hora necessária?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Pela Vossa Perseverança Ganhareis as Vossas Almas',
        text: t(`Senhor, encerramos a semana com tua promessa final:
        "pela vossa perseverança ganhareis as vossas almas." Não é
        conquista de uma vez, mas resultado de perseverança sustentada
        ao longo do tempo, mesmo em meio a dificuldades reais. Fortalece
        minha própria perseverança para o que ainda está por vir.
        Amém.`),
      },
      meditation: {
        prompt: t(`A promessa conecta diretamente perseverança com
        salvação da alma — não como mérito que compra salvação, mas
        como caráter que reflete e sustenta uma fé genuinamente
        arraigada.`),
        questions: [
          'Esta semana — da recriação completa prometida por Isaías à perseverança exigida por Jesus — o que te ensinou sobre viver entre promessa futura e dificuldade presente?',
          'Que área da sua vida exige perseverança sustentada, não apenas esforço pontual?',
          'O que ajudaria você a perseverar com mais consistência diante das dificuldades que ainda encontrará?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Alegria da Salvação, Perseverança no Caminho',
          text: t(
            `Senhor, ao encerrar a semana, agradeço pelas fontes da salvação e pela promessa de novos céus e nova terra. Que eu entre na última semana do ano litúrgico com perseverança e esperança viva. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A esperança da nova criação em Isaías 65 e o chamado à perseverança em Lucas 21 sustentam o passo até o fim.`,
          ),
          questions: [
            'O que mais fortaleceu sua esperança nesta semana?',
            'Como você quer perseverar na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 29 (Cristo Rei) — Jeremias 23:1-6 · Salmo 46 · Colossenses 1:11-20 · Lucas 23:33-43
const proper29: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Ai dos Pastores Que Destroem',
      text: t(`Senhor, condenas os "pastores que destroem e dispersam
        as ovelhas" — líderes que deveriam cuidar, mas exploraram ou
        negligenciaram quem estava sob seus cuidados. Ao encerrar o
        ano litúrgico celebrando Cristo Rei, examina minha própria
        forma de exercer qualquer autoridade — sobre filhos,
        funcionários, comunidade — para que eu nunca seja desses
        pastores. Amém.`),
    },
    meditation: {
      prompt: t(`A acusação específica é dupla — "dispersastes" e
        "não visitastes" — negligência ativa e passiva, tanto dano
        causado quanto cuidado omitido, ambos igualmente condenados.`),
      questions: [
        'Que forma de autoridade você exerce — sobre pessoas, recursos, decisões — e como você tem cuidado dela?',
        'Você já foi negligente por omissão, não apenas por ação direta, no cuidado de algo confiado a você?',
        'O que significaria examinar honestamente sua própria liderança à luz dessa condenação severa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Mesmo Recolherei o Resto',
          text: t(`Senhor, depois de denunciar os pastores infiéis,
            prometes em Jeremias 23:3: "Eu mesmo recolherei o resto das
            minhas ovelhas, de todas as terras para onde as tiver
            afugentado." Quando lideranças humanas falham e espalham,
            tu assumes pessoalmente o resgate. Que eu descanse no teu
            cuidado direto quando quem deveria guardar falhou comigo.
            Amém.`),
        },
        meditation: {
          prompt: t(`"Eu mesmo recolherei" — Deus não terceiriza a
            restauração do rebanho ferido; ele entra em cena como
            pastor direto antes mesmo de levantar novos pastores.`),
          questions: [
            'Onde você ainda carrega feridas de quem deveria ter cuidado de você e falhou?',
            'Como muda sua esperança saber que Deus mesmo recolhe o que foi dispersado?',
            'De que maneira você pode ser instrumento desse recolhimento para alguém hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Levantarei a Davi um Renovo Justo',
      text: t(`Senhor, diante de pastores falhos, prometes: "levantarei
        a Davi um Renovo justo... e este é o nome de que será
        chamado: O SENHOR JUSTIÇA NOSSA." A liderança humana falha,
        mas tua promessa de um rei justo, cumprida em Cristo,
        permanece. Que eu confie nesse Rei justo mais do que em
        qualquer liderança humana imperfeita. Amém.`),
    },
    meditation: {
      prompt: t(`O nome messiânico prometido — "O Senhor Justiça
        Nossa" — inverte deliberadamente o nome do próprio rei
        Zedequias ("o Senhor é justiça"), sugerindo que a justiça
        genuína viria de outro lugar, não do trono corrompido atual.`),
      questions: [
        'Onde você já colocou confiança excessiva em liderança humana que acabou decepcionando?',
        'Como a promessa de um "Renovo justo" cumprida em Cristo muda sua expectativa sobre liderança perfeita?',
        'O que significa, na prática, submeter-se a Cristo como Rei acima de qualquer outra autoridade humana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Reinará com Prudência e Justiça',
          text: t(`Senhor, o texto anuncia que o Renovo "reinará com
            prudência e executará juízo e justiça na terra" (Jeremias
            23:5). Tua justiça não é apenas sentimento, mas governo
            sábio que protege os vulneráveis e endireita o que está
            torto. Alinha minhas decisões diárias à prudência e à
            justiça do teu Reino. Amém.`),
        },
        meditation: {
          prompt: t(`Em Jeremias, "prudência" e "justiça na terra"
            caminham juntas: o reinado de Cristo une sabedoria prática
            com retidão concreta no mundo real.`),
          questions: [
            'Em que decisão atual você precisa unir mais prudência com compromisso com a justiça?',
            'Onde você tem separado espiritualidade de justiça concreta no cotidiano?',
            'Como seria refletir hoje o governo sábio de Cristo nas suas escolhas?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deus É o Nosso Refúgio e Fortaleza',
      text: t(`Senhor, o salmista declara: "Deus é o nosso refúgio e
        fortaleza, socorro bem presente na angústia. Pelo que não
        temeremos, ainda que a terra se mude." Diante de qualquer
        instabilidade — pessoal, social, cósmica — tu permaneces
        constante. Ancora minha própria segurança nessa constância,
        não nas circunstâncias que mudam. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo lista cenários de caos extremo — terra se
        movendo, montes caindo no mar — precisamente para enfatizar
        que a segurança em Deus não depende de nenhuma estabilidade
        externa.`),
      questions: [
        'Que instabilidade atual — pessoal ou ao seu redor — está testando sua confiança em Deus como "refúgio e fortaleza"?',
        'Como viver "sem temer, ainda que a terra se mude" na prática, sem negar a realidade real do caos ao redor?',
        'O que significaria buscar Deus como "socorro bem presente" hoje, não apenas como conceito distante?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aquietai-vos e Sabei Que Eu Sou Deus',
          text: t(`Senhor, no meio do tumulto das nações, tua voz
            ordena no Salmo 46:10: "Aquietai-vos e sabei que eu sou
            Deus." Minha tendência é correr, controlar e me agitar
            diante das crises. Hoje eu escolho baixar as armas da
            ansiedade e reconhecer que tu continuas no trono. Amém.`),
        },
        meditation: {
          prompt: t(`"Aquietai-vos" no contexto do Salmo 46 significa
            literalmente "soltem as mãos" — cessar a luta frenética para
            reconhecer a soberania de Deus.`),
          questions: [
            'O que você está tentando segurar com tanta força que precisa soltar nas mãos de Deus?',
            'Qual é a diferença entre passividade e a quietude confiante que o salmo pede?',
            'Como você pode praticar alguns minutos de silêncio diante de Deus ainda hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Rei Antes de Todos os Tronos',
      text: t(`Senhor Jesus, ao encerrar o ano litúrgico celebrando
        tua realeza, Paulo declara: "ele é antes de todas as coisas,
        e nele subsistem todas as coisas." Não é realeza limitada a
        um território ou período — é supremacia cósmica completa.
        Que eu reconheça essa autoridade total sobre cada área da
        minha vida, não apenas partes selecionadas. Amém.`),
    },
    meditation: {
      prompt: t(`O hino cristológico celebra Cristo como Rei numa
        escala que transcende qualquer categoria política humana —
        "tronos, dominações, principados, potestades" — tudo
        subordinado a ele.`),
      questions: [
        'Existe alguma área da sua vida onde você ainda não reconhece plenamente a autoridade real de Cristo?',
        'Como essa visão cósmica de Cristo como Rei muda sua perspectiva sobre poderes e autoridades terrenas que parecem ameaçadoras?',
        'O que significa, concretamente, viver sob essa realeza total, não apenas em partes selecionadas da sua vida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Resgatados do Império das Trevas',
          text: t(`Senhor, em Colossenses 1:13 agradecemos porque nos
            "tirou do império das trevas e nos transportou para o reino
            do Filho do seu amor". Não sou apenas um observador de
            longe; fui transferido de domínio pela tua graça. Que eu
            viva hoje com a cidadania e a alegria desse Reino de amor.
            Amém.`),
        },
        meditation: {
          prompt: t(`A imagem de Paulo é de transferência de reino:
            saímos da tirania das trevas para o governo do Filho amado,
            onde a lei fundamental é o amor.`),
          questions: [
            'Em que atitudes você ainda age como se pertencesse ao "império das trevas" em vez do Reino do Filho?',
            'O que significa na prática ser governado pelo "Filho do seu amor"?',
            'Como a certeza dessa transferência muda seu senso de identidade hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Pai, Perdoa-lhes',
      text: t(`Senhor Jesus, no momento mais violento e injusto de
        toda a história — tua própria crucificação —, tuas primeiras
        palavras foram: "Pai, perdoa-lhes; porque não sabem o que
        fazem." Esse é o tipo de rei que és: um que perdoa até seus
        próprios executores, no auge da própria dor. Ensina-me esse
        tipo de perdão diante das minhas próprias feridas. Amém.`),
    },
    meditation: {
      prompt: t(`O perdão de Jesus não vem depois da dor resolvida —
        vem no meio dela, pronunciado enquanto ele ainda sofria
        fisicamente na cruz, revelando o caráter do seu reinado desde
        o início.`),
      questions: [
        'Você já conseguiu perdoar alguém no meio da própria dor, sem esperar que ela terminasse primeiro?',
        'Como essa cena — um rei perdoando seus algozes do próprio trono de sofrimento — redefine sua ideia de poder real?',
        'Que perdão você ainda precisa oferecer, seguindo esse exemplo radical?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Salva-te a Ti Mesmo, Se És o Rei',
          text: t(`Senhor Jesus, os chefes zombavam ao pé da cruz:
            "A outros salvou; salve-se a si mesmo, se é este o Cristo
            de Deus" (Lucas 23:35). O mundo mede o poder pela
            autopreservação, mas tu mostraste que teu poder é servir e
            permanecer até o fim por amor. Livra-me da tentação de
            buscar um cristianismo sem cruz. Amém.`),
        },
        meditation: {
          prompt: t(`A provocação "salva-te a ti mesmo" revela o
            abismo entre a lógica humana de poder e a realeza de Jesus,
            que se recusa a descer da cruz para nos salvar.`),
          questions: [
            'Onde você tem medido o sucesso espiritual por conforto e autopreservação em vez de fidelidade?',
            'Por que a recusa de Jesus em "salvar a si mesmo" é a prova máxima de quem ele é?',
            'Que sacrifício pequeno ou grande você é chamado a abraçar por amor a alguém hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Este É o Rei dos Judeus',
      text: t(`Senhor, a inscrição sobre a cruz — "ESTE É O REI DOS
        JUDEUS" — pretendia ser zombaria, mas era, sem que soubessem,
        a verdade mais profunda já escrita. Tua realeza não se
        pareceu com nenhum trono humano esperado — ela se revelou
        precisamente na cruz. Ajuda-me a reconhecer teu reinado
        mesmo quando ele não se parece com poder convencional. Amém.`),
    },
    meditation: {
      prompt: t(`A ironia é central ao evangelho de Lucas — a
        zombaria da inscrição contém, involuntariamente, a declaração
        teológica mais precisa de todo o relato da crucificação.`),
      questions: [
        'Onde você espera que o poder de Deus se manifeste de forma convencional, quando ele talvez esteja se revelando de forma completamente diferente?',
        'Como a cruz, lugar de aparente derrota total, se torna precisamente o lugar da coroação real de Cristo?',
        'O que essa inversão radical ensina sobre onde procurar sinais genuínos do reinado de Deus na sua própria vida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Lembra-te de Mim Quando Entrares no Teu Reino',
          text: t(`Senhor Jesus, enquanto outro zombava, um crucificado
            ao teu lado enxergou um Rei na cruz e suplicou: "Jesus,
            lembra-te de mim quando entrares no teu reino" (Lucas
            23:42). Dá-me olhos de fé para reconhecer tua soberania
            mesmo quando tudo ao redor parece derrota. Lembra-te de
            mim hoje no teu Reino. Amém.`),
        },
        meditation: {
          prompt: t(`O pedido do ladrão arrependido é um milagre de
            discernimento: ele vê um Reino futuro num homem morrendo ao
            seu lado, sem coroa nem exército.`),
          questions: [
            'Em que situação difícil você precisa pedir a Jesus: "lembra-te de mim"?',
            'O que permitiu ao ladrão enxergar realeza onde todos os outros só viam fracasso?',
            'Como você pode cultivar essa fé lúcida que confia em Cristo mesmo na escuridão?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Hoje Estarás Comigo no Paraíso',
      text: t(`Senhor, encerramos o ano litúrgico com tua promessa ao
        malfeitor arrependido ao teu lado: "em verdade te digo que
        hoje estarás comigo no paraíso." Nenhum mérito acumulado,
        nenhuma vida de boas obras — apenas reconhecimento honesto e
        confiança de último minuto, recebidos plenamente. Que essa
        graça extravagante seja minha esperança final também, hoje e
        sempre. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa é imediata — "hoje" — e completa —
        "paraíso" — concedida a alguém que não teve tempo de
        "melhorar" ou provar mérito algum, apenas de reconhecer
        honestamente quem estava ao seu lado.`),
      questions: [
        'Todo o ano litúrgico — de Advento a Cristo Rei — o que você quer levar consigo sobre a natureza da graça de Deus, revelada de forma tão completa nessa última cena?',
        'Você confia que a graça de Deus é tão imediata e completa quanto essa promessa sugere, mesmo para você?',
        'Como você quer entrar no Advento que se aproxima, carregando essa certeza da generosidade radical de Cristo Rei?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Comigo no Paraíso',
          text: t(`Senhor Jesus, na tua resposta ao ladrão arrependido,
            o centro da promessa não é um lugar abstrato, mas a tua
            companhia: "estarás comigo no paraíso" (Lucas 23:43).
            Onde tu estás, ali começa o paraíso. Ao fechar este ano
            litúrgico, quero desejar acima de tudo a tua presença
            comigo em cada dia do novo ciclo. Amém.`),
        },
        meditation: {
          prompt: t(`O paraíso prometido por Jesus tem um centro
            relacional: "comigo". A salvação é comunhão restaurada com o
            próprio Rei.`),
          questions: [
            'Você tem buscado mais as bênçãos de Deus ou a companhia do próprio Cristo ("estar comigo")?',
            'Como a promessa de estar com Cristo transforma sua forma de encarar o fim de um ciclo e o início de outro?',
            'Que prática simples pode aprofundar sua consciência da presença de Jesus no próximo Advento?',
          ],
        },
      },
    },
  },
];

const ordinaryC: Record<number, DevotionalSlot[]> = {
  4: proper4,
  5: proper5,
  6: proper6,
  7: proper7,
  8: proper8,
  9: proper9,
  10: proper10,
  11: proper11,
  12: proper12,
  13: proper13,
  14: proper14,
  15: proper15,
  16: proper16,
  17: proper17,
  18: proper18,
  19: proper19,
  20: proper20,
  21: proper21,
  22: proper22,
  23: proper23,
  24: proper24,
  25: proper25,
  26: proper26,
  27: proper27,
  28: proper28,
  29: proper29,
};

export default ordinaryC;
