/**
 * Pentecostes e Trindade — conteúdo ancorado no RCL (leituras reais).
 *
 * Estrutura própria, parecida com christmas.ts/epiphany-shared.ts: a
 * estação 'pentecost' em generate-devotionals.ts cobre só 8 dias fixos
 * todo ano — Domingo de Pentecostes (sempre Páscoa+49) até o Domingo
 * da Santíssima Trindade (sempre Pentecostes+7) — antes de o Tempo
 * Comum realmente começar. Os 6 dias entre os dois domingos (segunda a
 * sábado) não têm leitura própria no RCL.
 *
 * - `pentecostSunday{A,B,C}` — Domingo de Pentecostes em si. 1ª
 *   leitura e salmo são idênticos nos 3 ciclos (Atos 2:1-21 · Salmo
 *   104:24-34, 35b); 2ª leitura e evangelho variam.
 * - `pentecostGapWeek` — os 6 dias entre Pentecostes e a Trindade,
 *   sem leitura própria no RCL, compartilhados pelos 3 ciclos (mesmo
 *   padrão de `epiphanyGapWeek`/`ashWednesdayGap`).
 * - `trinitySunday{A,B,C}` — Domingo da Santíssima Trindade em si.
 *   Mesmas 4 leituras usadas por `trinityWeek{A,B,C}` (ver
 *   ordinary-{A,B,C}.ts), mas ali o conteúdo é sobre os 6 dias DEPOIS
 *   da Trindade — aqui é sobre o próprio domingo, com ângulos e
 *   títulos deliberadamente diferentes dos já usados nesses arquivos,
 *   pra não repetir.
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

export interface DevotionalSlot {
  default: DevotionalEntry;
  occurrences?: Record<number, DevotionalEntry>;
}

function t(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

// Domingo de Pentecostes — Ciclo A — Atos 2:1-21 · Salmo 104:24-34, 35b · 1 Coríntios 12:3b-13 · João 20:19-23
export const pentecostSundayA: DevotionalSlot = {
  default: {
    prayer: {
      title: 'Repartindo Dons, o Mesmo Espírito',
      text: t(`Espírito Santo, o que celebramos hoje é tua chegada visível
        sobre a igreja: línguas de fogo, vento impetuoso, homens de toda
        nação compreendendo o que ouviam. Paulo escreve que "há
        diversidade de dons, mas o Espírito é o mesmo." Que eu reconheça
        hoje o dom que recebi desse mesmo Espírito. Amém.`),
    },
    meditation: {
      prompt: t(`Pentecostes inverte Babel: em vez de confusão que
        dispersa, o Espírito produz compreensão que une — cada pessoa
        ouve as grandezas de Deus na própria língua, sem perder
        identidade.`),
      questions: [
        'Que dom específico você reconhece ter recebido do Espírito, mesmo que diferente do de outros ao seu redor?',
        'Como a diversidade de dons descrita por Paulo — todos do mesmo Espírito — desafia comparação ou inveja entre dons diferentes?',
        'O que significaria hoje usar seu próprio dom, sem tentar imitar o de outra pessoa?',
      ],
    },
  },
  occurrences: {
    2: {
      prayer: {
        title: 'Soprou Sobre Eles: Recebei o Espírito',
        text: t(`Senhor Jesus, antes do vento e do fogo de Atos, tu
          entraste na sala de portas trancadas e sopraste sobre os
          discípulos: "recebei o Espírito Santo." Sopra hoje sobre os
          meus medos trancados e envia-me com a tua paz. Amém.`),
      },
      meditation: {
        prompt: t(`Em João 20, o mesmo verbo usado na criação do homem
          ("soprou") reaparece na nova criação: o Espírito é o hálito
          do Cristo ressuscitado que transforma discípulos assustados
          em enviados.`),
        questions: [
          'Que "portas trancadas" pelo medo precisam hoje do sopro de paz de Jesus?',
          'Como o envio de Cristo ("assim como o Pai me enviou, eu vos envio") muda a sua semana?',
          'Quem precisa receber hoje um gesto concreto de perdão e reconciliação da sua parte?',
        ],
      },
    },
  },
};

// Domingo de Pentecostes — Ciclo B — Atos 2:1-21 · Salmo 104:24-34, 35b · Romanos 8:22-27 · João 15:26-27; 16:4b-15
export const pentecostSundayB: DevotionalSlot = {
  default: {
    prayer: {
      title: 'O Espírito Ajuda na Nossa Fraqueza',
      text: t(`Espírito Santo, naquele dia o fogo caiu sobre a igreja,
        mas Paulo lembra que tua obra não terminou no espetáculo: "o
        Espírito nos ajuda na fraqueza; porque não sabemos o que havemos
        de pedir como convém, mas o Espírito mesmo intercede por nós com
        gemidos inexprimíveis." Intercede hoje por mim, onde minhas
        palavras não alcançam. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo descreve uma obra do Espírito muito mais
        silenciosa do que o vento e o fogo de Atos 2 — intercessão
        contínua, precisamente nos momentos em que nem sabemos formular
        o próprio pedido.`),
      questions: [
        'Existe algo que você carrega hoje sem conseguir sequer formular em palavras o que gostaria de pedir a Deus?',
        'Como a promessa de que "o Espírito intercede com gemidos inexprimíveis" muda sua ansiedade sobre orar "certo"?',
        'O que significaria confiar hoje nessa intercessão silenciosa, mesmo sem sentir o espetáculo do primeiro Pentecostes?',
      ],
    },
  },
  occurrences: {
    2: {
      prayer: {
        title: 'Ele Vos Guiará a Toda a Verdade',
        text: t(`Espírito da verdade, Jesus prometeu que não falarias de
          ti mesmo, mas nos guiarias a toda a verdade, glorificando a
          Cristo. Livra-me de buscar experiências vazias e conduz-me
          cada vez mais fundo no conhecimento vivo de Jesus. Amém.`),
      },
      meditation: {
        prompt: t(`Em João 16:13-14, a marca infalível da obra do
          Espírito é apontar os holofotes para Cristo. Onde o Espírito
          reina, Jesus se torna maior, mais claro e mais amado.`),
        questions: [
          'As suas buscas espirituais têm tornado Jesus mais central na sua vida?',
          'Em que decisão difícil você precisa pedir hoje a direção serena do Espírito da verdade?',
          'Como manter o coração dócil para ser corrigido e guiado pela Palavra?',
        ],
      },
    },
  },
};

// Domingo de Pentecostes — Ciclo C — Atos 2:1-21 · Salmo 104:24-34, 35b · Romanos 8:14-17 · João 14:8-17, 25-27
export const pentecostSundayC: DevotionalSlot = {
  default: {
    prayer: {
      title: 'Recebestes o Espírito de Adoção',
      text: t(`Espírito Santo, hoje celebramos tua chegada sobre a
        igreja. Paulo escreve que "não recebestes o espírito de
        escravidão, para outra vez estardes com temor, mas recebestes o
        espírito de adoção, pelo qual clamamos: Aba, Pai!" Que eu viva
        hoje como filho, não como servo com medo. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo contrasta diretamente dois espíritos possíveis —
        escravidão (medo) e adoção (intimidade filial) — e identifica o
        que os cristãos efetivamente receberam no Pentecostes como o
        segundo, não o primeiro.`),
      questions: [
        'Sua relação com Deus tende mais para o "espírito de escravidão" (medo, performance) ou para o "espírito de adoção" (intimidade, confiança)?',
        'O que significaria clamar hoje, como filho, "Aba, Pai", em vez de se aproximar com medo?',
        'Como a chegada do Espírito no Pentecostes muda concretamente essa relação, não apenas em teoria?',
      ],
    },
  },
  occurrences: {
    2: {
      prayer: {
        title: 'Deixo-vos a Minha Paz',
        text: t(`Senhor Jesus, tu prometeste o Consolador para nos
          fazer lembrar tudo o que disseste e nos dar uma paz que o
          mundo não pode dar. Acalma o meu coração turbado e traz à
          minha memória as tuas palavras de vida. Amém.`),
      },
      meditation: {
        prompt: t(`Em João 14:26-27, o Espírito atua como memória viva da
          igreja, trazendo à tona as palavras de Cristo exatamente na
          hora em que o medo tenta nos paralisar.`),
        questions: [
          'Qual palavra de Jesus você precisa que o Espírito traga à sua memória hoje?',
          'Qual é a diferença entre a paz que o mundo oferece (ausência de problemas) e a paz de Cristo?',
          'O que hoje está turbando o seu coração que precisa ser entregue ao Consolador?',
        ],
      },
    },
  },
};

// Segunda a sábado entre o Domingo de Pentecostes e o Domingo da
// Trindade — sem leitura própria no RCL, meditações sobre a vida
// cotidiana da igreja depois do grande dia.
export const pentecostGapWeek: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Depois do Vento e do Fogo',
        text: t(`Espírito Santo, ontem celebramos teu batismo de fogo e
          vento sobre a igreja. Hoje a vida comum retoma o ritmo.
          Que eu não confunda ausência de espetáculo com ausência de
          tua presença. Continua a agir hoje, mesmo sem línguas de fogo
          visíveis. Amém.`),
      },
      meditation: {
        prompt: t(`O dia depois de Pentecostes não vem acompanhado de
          nova manifestação espetacular — a igreja precisou aprender a
          reconhecer a presença contínua do Espírito na vida comum, não
          apenas no evento extraordinário.`),
        questions: [
          'Você tende a associar a presença de Deus mais com momentos espetaculares do que com a vida comum do dia a dia?',
          'Como reconhecer hoje, num dia sem nada de extraordinário, a mesma presença que se manifestou ontem com tanta força?',
          'O que significaria viver esta semana esperando o Espírito na rotina, não apenas em momentos marcantes?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos Reunidos no Mesmo Lugar',
          text: t(`Espírito Santo, antes do vento e do fogo, os discípulos
            estavam reunidos em oração concorde, esperando a promessa do
            Pai. Ensina-me a não desprezar a perseverança silenciosa dos
            dias comuns em comunidade. Amém.`),
        },
        meditation: {
          prompt: t(`Atos 2:1 mostra que o Pentecostes não caiu sobre
            indivíduos isolados e impacientes, mas sobre uma comunidade
            que permaneceu reunida e orando junta.`),
          questions: [
            'Você tem cultivado a perseverança na oração comunitária mesmo quando não vê resultados imediatos?',
            'O que hoje dificulta a unidade sincera entre você e os irmãos mais próximos?',
            'Como você pode investir hoje na comunhão prática da sua igreja local?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Uma Igreja de Muitas Línguas',
        text: t(`Espírito Santo, no Pentecostes, pessoas de "todas as
          nações que há debaixo do céu" ouviram, cada uma em sua
          própria língua, "as grandezas de Deus." Que a igreja que
          habito hoje reflita essa mesma amplitude, sem exigir
          uniformidade que tu mesmo não exigiste. Amém.`),
      },
      meditation: {
        prompt: t(`O milagre de Pentecostes preserva deliberadamente a
          diversidade de línguas, em vez de impor uma única língua
          comum — a unidade do Espírito não elimina diferença
          legítima.`),
        questions: [
          'Sua comunidade de fé valoriza diversidade genuína, ou espera uniformidade disfarçada de unidade?',
          'Que "língua" diferente da sua — forma de expressar fé, cultura, temperamento — você poderia aprender a valorizar mais?',
          'O que significaria buscar hoje unidade sem exigir que todos "falem" exatamente da mesma forma?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'As Maravilhas de Deus na Língua de Casa',
          text: t(`Espírito Santo, cada peregrino ouviu falar das
            maravilhas de Deus no seu próprio idioma materno. Dá-me
            sabedoria para traduzir o evangelho com ternura para a
            realidade concreta das pessoas ao meu redor, sem jargões
            vazios. Amém.`),
        },
        meditation: {
          prompt: t(`Deus escolheu falar no idioma de casa de cada
            ouvinte. Comunicar o evangelho com fidelidade também exige
            escutar a dor e a linguagem de quem está à nossa frente.`),
          questions: [
            'Você costuma usar palavras religiosas automáticas que não comunicam nada a quem está de fora?',
            'Quem perto de você precisa ouvir sobre a graça de Deus de um jeito simples e próximo?',
            'Como você pode praticar a escuta atenta antes de tentar responder a alguém hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Estão Cheios de Mosto',
        text: t(`Espírito Santo, quando a igreja recebeu teu poder, alguns
          zombaram: "estão cheios de mosto." A obra genuína de Deus nem
          sempre é reconhecida por quem observa de fora; às vezes é
          confundida com algo menor. Ajuda-me a não desistir diante de
          zombaria semelhante. Amém.`),
      },
      meditation: {
        prompt: t(`A zombaria de alguns espectadores no primeiro
          Pentecostes lembra que manifestações genuínas do Espírito nem
          sempre são recebidas com reverência — má interpretação e
          ridicularização são reação possível, não prova de fracasso.`),
        questions: [
          'Você já teve uma experiência genuína de fé mal interpretada ou ridicularizada por quem observava de fora?',
          'Como a reação de Pedro — explicar com calma, não revidar com raiva — poderia orientar sua própria resposta a isso?',
          'O que significaria continuar fiel esta semana, mesmo sabendo que nem todos reconhecerão o que você vive como genuíno?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pedro Se Levantou com os Onze',
          text: t(`Espírito Santo, o mesmo Pedro que havia negado a
            Jesus diante de uma criada levantou-se com coragem diante de
            Jerusalém inteira. Obrigado porque a tua graça restaura quem
            caiu e dá voz firme a quem tinha medo. Amém.`),
        },
        meditation: {
          prompt: t(`A transformação de Pedro entre a Sexta-feira Santa
            e o Pentecostes é um dos maiores sinais do poder do
            Espírito: a culpa perdoada vira ousadia humilde.`),
          questions: [
            'Que falha antiga ainda tenta convencer você de que não pode mais servir a Deus?',
            'Como a restauração de Pedro encoraja você a se levantar hoje?',
            'Onde você precisa de coragem mansa para dar testemunho esta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Filhos e Filhas Profetizarão',
        text: t(`Espírito Santo, através de Joel, prometeste: "os
          vossos filhos e as vossas filhas profetizarão, os vossos
          mancebos terão visões, os vossos anciãos terão sonhos." Um
          derramamento que não favorece apenas os líderes estabelecidos.
          Que eu reconheça hoje essa mesma amplitude ao meu redor. Amém.`),
      },
      meditation: {
        prompt: t(`A profecia citada por Pedro nomeia deliberadamente
          categorias inteiras normalmente excluídas de liderança
          religiosa — filhos, filhas, jovens, servos — como
          destinatários igualmente válidos do Espírito.`),
        questions: [
          'Você já subestimou a capacidade de alguém — por idade, gênero ou posição — de ouvir e falar autenticamente de Deus?',
          'Como essa profecia de Joel desafia hierarquias que sua própria comunidade talvez mantenha sem perceber?',
          'Que "filho, filha, jovem ou servo" ao seu redor você poderia começar a ouvir com mais atenção esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Derramarei Sobre Servos e Servas',
          text: t(`Espírito Santo, tu prometeste derramar o teu Espírito
            até sobre os servos e as servas — gente sem título nem
            prestígio. Livra-me de medir o valor espiritual de alguém
            pela posição que ocupa. Amém.`),
        },
        meditation: {
          prompt: t(`No mundo antigo, servos não tinham voz nem
            direitos; no Reino, são ungidos com o mesmo Espírito. A
            graça nivela o chão aos pés da cruz.`),
          questions: [
            'Você costuma dar mais atenção à opinião de pessoas influentes do que à sabedoria de irmãos simples?',
            'Como tratar hoje cada pessoa ao seu redor com a dignidade de quem pode ser templo do Espírito?',
            'Que atitude de superioridade sutil precisa ser confessada hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Todo Aquele que Invocar o Nome do Senhor',
        text: t(`Espírito Santo, a promessa de Joel, citada por Pedro,
          termina com amplitude radical: "todo aquele que invocar o
          nome do Senhor será salvo." Sem pré-requisito além do próprio
          clamor sincero. Que eu confie hoje nessa simplicidade, sem
          acrescentar barreiras que tu mesmo não colocaste. Amém.`),
      },
      meditation: {
        prompt: t(`A promessa final da citação de Joel é
          deliberadamente ampla e simples — "todo aquele" — sem
          qualificação adicional de mérito, conhecimento prévio ou
          status, apenas o clamor sincero pelo nome do Senhor.`),
        questions: [
          'Você já acrescentou, sem perceber, pré-requisitos à salvação que essa promessa simples não exige?',
          'Como essa simplicidade radical — "todo aquele que invocar" — muda sua forma de apresentar o evangelho a alguém?',
          'O que significaria hoje confiar nessa mesma simplicidade para uma dúvida sua sobre se você "já fez o suficiente"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Compungidos no Coração: Que Faremos?',
          text: t(`Espírito Santo, ao ouvirem a palavra de Pedro, muitos
            tiveram o coração compungido e perguntaram: "que faremos,
            irmãos?" Não permitas que eu ouça a Escritura sem deixar que
            ela me alcance por dentro e me mova ao arrependimento.
            Amém.`),
        },
        meditation: {
          prompt: t(`Em Atos 2:37, o Espírito não produz apenas emoção
            passageira, mas compunção — aquela dor saudável que abre o
            coração para mudar de direção.`),
          questions: [
            'Quando foi a última vez que a Palavra de Deus incomodou você a ponto de fazê-lo perguntar "que farei?"?',
            'Você costuma se defender quando a Escritura confronta um hábito seu, ou se rende com humildade?',
            'Que passo concreto de arrependimento você precisa dar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Véspera da Trindade',
        text: t(`Deus Uno e Trino, amanhã celebramos o mistério da tua
          própria natureza: Pai, Filho e Espírito Santo, um só Deus.
          Esta semana inteira, desde o Pentecostes, tem sido sobre a
          obra visível do teu Espírito. Prepara meu coração para
          contemplar amanhã o mistério de quem tu és. Amém.`),
      },
      meditation: {
        prompt: t(`O calendário litúrgico encerra deliberadamente esta
          semana centrada na obra do Espírito com a véspera de uma
          celebração centrada na própria identidade de Deus — do que o
          Espírito faz para quem o Espírito é.`),
        questions: [
          'Esta semana desde o Pentecostes — do vento e fogo à igreja de muitas línguas — o que você mais quer levar adiante?',
          'Como contemplar amanhã, não apenas a obra de Deus, mas o próprio mistério de quem ele é?',
          'O que significaria entrar no Domingo da Trindade depois de uma semana inteira vivendo a presença do Espírito?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Do Dom ao Doador',
          text: t(`Deus Uno e Trino, depois de uma semana agradecendo
            pelos dons do Espírito, quero parar hoje para adorar o
            próprio Doador. Prepara o meu coração para entrar no
            Domingo da Trindade em reverência e alegria. Amém.`),
        },
        meditation: {
          prompt: t(`É fácil amar os benefícios de Deus mais do que ao
            próprio Deus. A passagem de Pentecostes para a Trindade nos
            convida a passar da gratidão pelos dons à adoração de quem
            Deus é em si mesmo.`),
          questions: [
            'Você tem buscado mais os dons e respostas de Deus ou a comunhão com o próprio Deus?',
            'O que muda na sua oração quando você adora a Deus simplesmente por quem ele é?',
            'Como você pode se preparar hoje à noite para o culto de amanhã?',
          ],
        },
      },
    },
  },
];

// Domingo da Santíssima Trindade — Ciclo A — Gênesis 1:1-2:4a · Salmo 8 · 2 Coríntios 13:11-13 · Mateus 28:16-20
export const trinitySundayA: DevotionalSlot = {
  default: {
    prayer: {
      title: 'Façamos o Homem à Nossa Imagem',
      text: t(`Deus Uno e Trino, no relato da criação já ecoa o
        mistério que celebramos hoje: "façamos o homem à nossa imagem,
        conforme a nossa semelhança." Há uma pluralidade dentro da
        própria fala de Deus, presente desde antes de qualquer coisa
        existir. Que eu viva hoje consciente de ter sido formado à
        imagem de um Deus que, em si mesmo, já é comunhão. Amém.`),
    },
    meditation: {
      prompt: t(`O plural "façamos" no relato da criação — junto com o
        Espírito de Deus pairando sobre as águas — é um dos primeiros
        sinais bíblicos da pluralidade dentro da unidade de Deus, séculos
        antes de qualquer formulação doutrinária da Trindade.`),
      questions: [
        'Como a ideia de que Deus, em si mesmo, sempre existiu em comunhão — nunca solitário — muda sua compreensão da própria necessidade de relacionamento?',
        'O que significa ter sido criado à imagem de um Deus que é, ao mesmo tempo, um e três?',
        'Que área da sua vida reflete melhor essa comunhão — e qual ainda precisa refletir mais?',
      ],
    },
  },
  occurrences: {
    2: {
      prayer: {
        title: 'Em Nome do Pai, do Filho e do Espírito',
        text: t(`Deus Uno e Trino, antes de subir aos céus, Jesus nos
          enviou a batizar "em nome do Pai, e do Filho, e do Espírito
          Santo" — e Paulo encerrou sua carta com a graça do Filho, o
          amor do Pai e a comunhão do Espírito. Que a minha vida hoje
          seja vivida dentro dessa bênção. Amém.`),
      },
      meditation: {
        prompt: t(`Na Escritura, a Trindade nunca aparece como teoria
          fria, mas como bênção e envio: fomos batizados no único Nome
          que abraça Pai, Filho e Espírito Santo.`),
        questions: [
          'Você costuma pensar na Trindade como um mistério distante ou como a própria atmosfera da sua oração diária?',
          'Como a bênção de 2 Coríntios 13:13 (graça, amor, comunhão) pode moldar os seus relacionamentos hoje?',
          'O que significa viver esta semana "enviado" com a promessa de que Cristo está conosco todos os dias?',
        ],
      },
    },
  },
};

// Domingo da Santíssima Trindade — Ciclo B — Isaías 6:1-8 · Salmo 29 · Romanos 8:12-17 · João 3:1-17
export const trinitySundayB: DevotionalSlot = {
  default: {
    prayer: {
      title: 'Santo, Santo, Santo É o Senhor dos Exércitos',
      text: t(`Deus Uno e Trino, os serafins da visão de Isaías
        clamavam: "Santo, santo, santo é o Senhor dos exércitos; a terra
        toda está cheia da sua glória." Uma tripla repetição que a
        tradição cristã ouviria depois com novos ouvidos, reconhecendo
        nela um eco do próprio mistério trinitário. Que eu me una hoje a
        esse louvor. Amém.`),
    },
    meditation: {
      prompt: t(`A tripla aclamação "santo, santo, santo" — lida hoje,
        Domingo da Trindade — ecoa de forma sugestiva o mistério de um
        só Deus em três pessoas, embora Isaías, séculos antes, não
        pudesse ainda nomear o que via dessa forma.`),
      questions: [
        'Como a visão avassaladora de Isaías — "estou perdido, sou homem de lábios impuros" — se compara à sua própria experiência de aproximação a Deus?',
        'O que significa, para você, que a santidade tripla de Deus enche "toda a terra", não apenas espaços sagrados isolados?',
        'Que área da sua vida ainda precisa ser tocada, como os lábios de Isaías, por essa purificação direta de Deus?',
      ],
    },
  },
  occurrences: {
    2: {
      prayer: {
        title: 'Porque Deus Amou o Mundo de Tal Maneira',
        text: t(`Deus Uno e Trino, em João 3 contemplamos toda a Trindade
          em movimento: o Pai que ama e envia, o Filho que é levantado
          na cruz, e o Espírito que faz nascer de novo. Recebo hoje
          esse amor que não condena, mas salva. Amém.`),
      },
      meditation: {
        prompt: t(`A conversa com Nicodemos revela que a salvação é obra
          trinitária: nasce do amor do Pai, passa pela cruz do Filho e é
          aplicada pelo sopro livre do Espírito.`),
        questions: [
          'Como lembrar que o Pai, o Filho e o Espírito estão unidos no mesmo propósito de salvar traz descanso à sua fé?',
          'Onde você ainda tenta "nascer de novo" pelo próprio esforço em vez de confiar na obra do Espírito?',
          'Quem precisa ouvir hoje, através da sua vida, que Deus não enviou o Filho para condenar, mas para salvar?',
        ],
      },
    },
  },
};

// Domingo da Santíssima Trindade — Ciclo C — Provérbios 8:1-4, 22-31 · Salmo 8 · Romanos 5:1-5 · João 16:12-15
export const trinitySundayC: DevotionalSlot = {
  default: {
    prayer: {
      title: 'Eu Estava ao Seu Lado como Arquiteto',
      text: t(`Deus Uno e Trino, a Sabedoria de Provérbios declara:
        "quando ele traçava os fundamentos da terra, então eu estava
        ao seu lado como arquiteto; e era cada dia as suas delícias,
        alegrando-me perante ele em todo o tempo." Comunhão e alegria
        mútua, presentes desde antes da própria criação. Que eu
        participe hoje dessa mesma alegria diante de ti. Amém.`),
    },
    meditation: {
      prompt: t(`A tradição cristã lê a Sabedoria personificada de
        Provérbios 8 como antecipação do Filho eterno — presente,
        participante e alegre, "ao lado" de Deus antes mesmo da criação
        do mundo, num relacionamento de deleite mútuo.`),
      questions: [
        'Como a imagem de alegria e deleite mútuo dentro da própria Trindade — não solidão nem obrigação — muda sua imagem de quem Deus é?',
        'Você vive mais consciente de um Deus austero e distante, ou de um Deus cuja própria natureza inclui alegria compartilhada?',
        'O que significaria hoje participar dessa alegria, "alegrando-se perante ele", não apenas cumprir obrigação religiosa?',
      ],
    },
  },
  occurrences: {
    2: {
      prayer: {
        title: 'O Amor de Deus Derramado pelo Espírito',
        text: t(`Deus Uno e Trino, justificados pela fé temos paz com o
          Pai por meio de Jesus Cristo, e o teu amor foi derramado em
          nossos corações pelo Espírito Santo. Firma a minha esperança
          nesse amor que não decepciona, mesmo nas tribulações. Amém.`),
      },
      meditation: {
        prompt: t(`Em Romanos 5:1-5, Paulo entrelaça as três Pessoas da
          Trindade na experiência cristã: paz com Deus, acesso por
          Cristo e amor derramado pelo Espírito.`),
        questions: [
          'Em qual tribulação atual você precisa lembrar que a esperança em Deus não decepciona?',
          'Você já experimentou o amor de Deus não apenas como ideia, mas como realidade derramada no coração?',
          'Como essa paz com Deus pode tornar você um instrumento de paciência e esperança hoje?',
        ],
      },
    },
  },
};
