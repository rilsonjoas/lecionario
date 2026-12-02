/**
 * Quaresma — Ciclo B — conteúdo ancorado no RCL (leituras reais),
 * do 1º ao 5º Domingo da Quaresma. Mesmo padrão de lent-A.ts.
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

// Quaresma 1 — Gênesis 9:8-17 · Salmo 25:1-10 · 1 Pedro 3:18-22 · Marcos 1:9-15
const week1: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Este É o Sinal do Pacto',
      text: t(`Senhor, depois do dilúvio, estabeleceste um pacto com
        Noé e "todo ser vivente": "o meu arco tenho posto nas
        nuvens... para me lembrar do pacto." Um sinal visível de
        promessa duradoura, não dependente de comportamento humano
        futuro. Que eu confie nessa mesma fidelidade incondicional.
        Amém.`),
    },
    meditation: {
      prompt: t(`O pacto do arco-íris é notavelmente unilateral —
        Deus se compromete sem exigir contrapartida específica da
        humanidade, um padrão de graça que precede qualquer
        performance.`),
      questions: [
        'Você vive mais a partir de pactos condicionais (baseados em desempenho) ou confiando em compromissos incondicionais de Deus?',
        'Que "sinal" visível de fidelidade de Deus você já recebeu e talvez tenha esquecido de reconhecer?',
        'Como essa promessa incondicional muda sua ansiedade sobre merecer continuamente o favor de Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Olharei para Ele, para Me Lembrar da Aliança Eterna',
          text: t(`Senhor, em Gênesis 9:16 dizes sobre o arco nas
            nuvens: "e o verei, para me lembrar da aliança eterna".
            Antes mesmo que eu me lembre de ti, tu já te lembras da
            tua promessa de misericórdia. Descanso hoje nessa tua
            fidelidade que não falha. Amém.`),
        },
        meditation: {
          prompt: t(`Em Gênesis 9:16, o arco-íris não serve apenas para
            nós olharmos; Deus mesmo olha para ele como sinal da sua
            aliança eterna.`),
          questions: [
            'Em que momento recente você se sentiu esquecido, precisando lembrar da aliança fiel de Deus?',
            'Como muda sua oração saber que Deus guarda suas promessas melhor do que nós?',
            'Pelo que você quer agradecer ao Senhor neste início de Quaresma?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Te Lembres dos Pecados da Minha Mocidade',
      text: t(`Senhor, o salmista pede: "lembra-te, ó Senhor, das
        tuas misericórdias... não te lembres dos pecados da minha
        mocidade, nem das minhas transgressões." Um pedido de memória
        seletiva — que tua lembrança recaia sobre tua fidelidade, não
        sobre meus erros antigos. Que eu entre nesta Quaresma sem o
        peso de culpas já perdoadas há muito. Amém.`),
    },
    meditation: {
      prompt: t(`O salmista não nega ter pecados de juventude — ele
        pede especificamente que Deus escolha lembrar de outra coisa:
        sua própria misericórdia e benignidade, "desde a eternidade",
        em vez das transgressões antigas.`),
      questions: [
        'Que "pecado da mocidade" você ainda carrega como se Deus continuasse se lembrando dele com o mesmo peso que você?',
        'Como pedir, concretamente, que Deus "não se lembre" — ou seja, aceitar que ele já esqueceu — de algo que você mesmo não consegue esquecer?',
        'O que significaria entrar nesta Quaresma confiando mais na memória da misericórdia de Deus do que na sua própria memória da falha?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todas as Veredas do Senhor São Misericórdia e Verdade',
          text: t(`Senhor, o Salmo 25:10 afirma: "Todas as veredas do
            Senhor são misericórdia e verdade para aqueles que guardam
            a sua aliança." Mesmo quando o caminho da Quaresma parece
            exigente, ele é feito de misericórdia e verdade. Guia meus
            passos hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Deus nunca separa a sua verdade da sua
            misericórdia — ele nos corrige com amor e nos acolhe com
            fidelidade.`),
          questions: [
            'Onde você tem sentido mais a correção ou a misericórdia de Deus ultimamente?',
            'Como você pode andar hoje em verdade e misericórdia com quem convive?',
            'Que passo simples de fidelidade Deus pede de você hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Batismo Vos Salva',
      text: t(`Senhor, Pedro compara a arca de Noé ao batismo, "que
        também agora, por uma verdadeira figura... vos salva." Uma
        conexão entre a fidelidade antiga e a realidade presente da
        salvação. Que eu reconheça essa continuidade entre tuas obras
        passadas e tua ação atual em mim. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro estabelece deliberadamente continuidade
        teológica entre o dilúvio (julgamento e salvação através da
        água) e o batismo cristão — a mesma estrutura de fidelidade
        de Deus se repete através da história.`),
      questions: [
        'Você reconhece continuidade entre a fidelidade de Deus na história antiga e sua própria experiência presente de salvação?',
        'O que significa que o batismo não é "despojamento da imundícia da carne", mas "indagação de uma boa consciência"?',
        'Como essa conexão histórica fortalece sua confiança na realidade presente da sua própria salvação?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Cristo Padeceu Uma Só Vez Pelos Pecados',
          text: t(`Senhor Jesus, em 1 Pedro 3:18 celebramos que
            "também Cristo padeceu uma vez pelos pecados, o justo pelos
            injustos, para levar-nos a Deus". Não preciso repetir
            sacrifícios para me aproximar do Pai; tu já abriste o
            caminho de uma vez por todas. Amém.`),
        },
        meditation: {
          prompt: t(`"Para levar-nos a Deus" é o objetivo da cruz:
            remover a barreira do pecado para restaurar a comunhão com
            o Pai.`),
          questions: [
            'Você tem se aproximado de Deus hoje com a liberdade de quem foi levado a ele por Cristo?',
            'Que culpa antiga ainda tenta convencer você de que precisa pagar algo a Deus?',
            'Por que você quer agradecer a Jesus agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Imediatamente o Espírito o Impeliu para o Deserto',
      text: t(`Senhor Jesus, logo depois do teu batismo, "imediatamente
        o Espírito o impeliu para o deserto." A confirmação de
        identidade ("tu és meu Filho amado") foi seguida imediatamente
        por provação real. Que eu não espere que momentos de clareza
        espiritual me isentem de dificuldades subsequentes. Amém.`),
    },
    meditation: {
      prompt: t(`A proximidade entre a afirmação celestial no
        batismo e o envio imediato ao deserto para tentação sugere que
        clareza de identidade não elimina provação — muitas vezes a
        precede diretamente.`),
      questions: [
        'Você já experimentou provação logo depois de um momento de clareza ou confirmação espiritual?',
        'Como essa proximidade — bênção seguida de deserto — desafia expectativas de que crescimento espiritual elimina dificuldade?',
        'O que sustentaria você numa provação que vem logo depois de um momento de proximidade genuína com Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quarenta Dias Tentado Por Satanás',
          text: t(`Senhor Jesus, em Marcos 1:13 permaneceste no deserto
            "quarenta dias, tentado por Satanás". Tu conheces por
            experiência própria o peso da tentação e da solidão.
            Fortalece-me quando eu enfrentar minhas próprias tentações
            nesta Quaresma. Amém.`),
        },
        meditation: {
          prompt: t(`Os quarenta dias da Quaresma ecoam os quarenta dias
            de Jesus no deserto — caminhamos com alguém que já venceu
            a provação.`),
          questions: [
            'Qual é a tentação mais recorrente que você enfrenta nesta estação?',
            'Como saber que Jesus também foi tentado muda sua confiança ao pedir ajuda?',
            'Que prática simples te ajuda a permanecer firme hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Estava Entre as Feras, e os Anjos o Serviam',
      text: t(`Senhor, no deserto, Jesus "estava entre as feras, e
        os anjos o serviam" — perigo real e cuidado real,
        simultaneamente presentes. Que eu confie nesse mesmo cuidado
        mesmo quando estou cercado por circunstâncias genuinamente
        perigosas ou difíceis. Amém.`),
    },
    meditation: {
      prompt: t(`Marcos junta deliberadamente duas realidades
        opostas — feras selvagens e anjos servindo — sem resolver a
        tensão entre elas, um retrato realista de provação sustentada
        por cuidado simultâneo, não sequencial.`),
      questions: [
        'Você já experimentou cuidado real de Deus precisamente no meio de uma situação genuinamente perigosa, não depois dela?',
        'Como essa imagem — feras e anjos coexistindo — muda sua expectativa sobre como Deus sustenta durante dificuldade, não apenas depois?',
        'Que "fera" você enfrenta hoje, precisando reconhecer também os "anjos" que já estão presentes?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Tempo Está Cumprido, e o Reino de Deus Está Próximo',
          text: t(`Senhor Jesus, ao sair do deserto em Marcos 1:15,
            anunciaste: "O tempo está cumprido, e o reino de Deus está
            próximo. Arrependei-vos, e crede no evangelho." A Quaresma
            é tempo oportuno para voltar o coração para ti. Renova
            minha fé hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O chamado ao arrependimento em Marcos 1:15 vem
            junto com a boa notícia: o Reino já se aproximou de nós.`),
          questions: [
            'O que precisa mudar de direção na sua rotina nesta Quaresma?',
            'Como você pode receber hoje a boa notícia do Reino com alegria?',
            'Que passo concreto você quer dar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Viu os Céus Se Abrirem',
      text: t(`Senhor Jesus, ao saíres da água do batismo, "viu os
        céus se abrirem, e o Espírito, que como pomba, descia sobre
        ti." Um momento de ruptura visível entre o céu e a terra,
        logo antes de seres enviado ao deserto. Que eu reconheça hoje
        que também minhas confirmações mais claras podem preceder
        provações reais. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem dos céus se "abrindo" — não apenas se
        revelando, mas se rompendo — sugere um momento extraordinário
        e raro de contato direto entre céu e terra, imediatamente
        antes do envio ao deserto que se seguiria.`),
      questions: [
        'Você já teve um momento de clareza espiritual tão marcante quanto "céus se abrindo" — e o que veio logo depois dele?',
        'Como esse padrão — revelação clara seguida de provação — se repete também na sua própria caminhada?',
        'O que significaria hoje confiar que uma confirmação recebida de Deus é preparação, não isenção, para o que vem a seguir?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tu És o Meu Filho Amado, em Quem Me Comprazo',
          text: t(`Senhor, antes do deserto, a voz do céu declarou em
            Marcos 1:11: "Tu és o meu Filho amado, em quem me
            comprazo." Quando a provação tenta me fazer duvidar do meu
            valor, firma meu coração no teu amor declarado. Amém.`),
        },
        meditation: {
          prompt: t(`A identidade de filho amado é a armadura espiritual
            que sustenta Jesus durante toda a provação no deserto.`),
          questions: [
            'Em que momento você costuma duvidar de que é amado por Deus?',
            'Como lembrar da sua identidade em Cristo fortalece você hoje?',
            'Por que você quer agradecer ao Pai agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Seja Eu Envergonhado',
      text: t(`Senhor, encerramos esta primeira semana com o pedido
        do salmista: "não seja eu envergonhado; não triunfem sobre
        mim os meus inimigos." Uma súplica honesta por proteção e
        integridade diante de oposição real. Que eu entre na segunda
        semana da Quaresma confiando nessa mesma proteção. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo termina o trecho reconhecendo vulnerabilidade
        real diante de "inimigos" — não triunfalismo ingênuo, mas
        súplica honesta que confia na fidelidade de Deus para
        sustentar através da provação.`),
      questions: [
        'Esta primeira semana de Quaresma — do pacto incondicional de Noé às tentações de Jesus no deserto — o que te ensinou sobre fidelidade em meio a provação real?',
        'Que "inimigo" — interno ou externo — você enfrenta que precisa dessa mesma proteção?',
        'Como você quer entrar na segunda semana da Quaresma, à luz dessa reflexão?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Guia-me na Tua Verdade, e Ensina-me',
          text: t(`Senhor, ao encerrar a primeira semana da Quaresma,
            oro com o Salmo 25:5: "Guia-me na tua verdade, e
            ensina-me, pois tu és o Deus da minha salvação." Entro na
            segunda semana com coração ensinável diante de ti. Amém.`),
        },
        meditation: {
          prompt: t(`A Quaresma é escola de discipulado: pedimos que
            Deus nos guie na sua verdade passo a passo.`),
          questions: [
            'O que você quer aprender de Deus na segunda semana da Quaresma?',
            'Como você pode manter um coração ensinável nos próximos dias?',
            'Com que oração você encerra este dia?',
          ],
        },
      },
    },
  },
];

// Quaresma 2 — Gênesis 17:1-7, 15-16 · Salmo 22:23-31 · Romanos 4:13-25 · Marcos 8:31-38
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Anda em Minha Presença, e Sê Perfeito',
      text: t(`Senhor, ao renovar o pacto com Abrão, já com noventa
        e nove anos, instruíste: "anda em minha presença, e sê
        perfeito." Um chamado à integridade contínua, não a um
        momento único de fé. Que eu cultive essa mesma caminhada
        constante contigo, não apenas encontros esporádicos. Amém.`),
    },
    meditation: {
      prompt: t(`O chamado a "andar" sugere movimento contínuo, não
        posição estática — uma relação de proximidade sustentada ao
        longo do tempo, não apenas um momento isolado de encontro.`),
      questions: [
        'Sua relação com Deus se parece mais com "caminhada contínua" ou com encontros esporádicos e isolados?',
        'O que significaria cultivar essa proximidade sustentada, dia após dia, não apenas em momentos especiais?',
        'Como a idade avançada de Abrão neste chamado te encoraja a não desistir de crescimento espiritual, independente da sua própria fase de vida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Sou o Deus Todo-Poderoso',
          text: t(`Senhor, em Gênesis 17:1 te apresentaste a Abrão como
            "o Deus Todo-Poderoso" antes de pedir que ele andasse na
            tua presença. A força para ser fiel não nasce de mim, mas
            da grandeza de quem caminha comigo. Firma meus passos em
            ti hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Deus revela seu nome ("El Shaddai", Todo-Poderoso)
            antes de dar a ordem — a suficiência divina precede a
            obediência humana.`),
          questions: [
            'Onde você tem tentado obedecer apenas com força própria?',
            'Como lembrar que Deus é Todo-Poderoso muda seu ânimo hoje?',
            'Que passo de integridade você quer dar nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Mais Serás Chamado Abrão, Mas Abraão',
      text: t(`Senhor, mudaste o nome de Abrão para Abraão — "pai de
        muitas nações" — antes mesmo de ele ter o filho prometido. A
        identidade nova precedeu a evidência visível. Que eu confie
        nas identidades que já me deste, mesmo antes de ver a prova
        completa. Amém.`),
    },
    meditation: {
      prompt: t(`A mudança de nome acontece por fé antecipada, não
        como reconhecimento de algo já realizado — Deus nomeia
        Abraão "pai de muitas nações" antes mesmo do nascimento de
        Isaque.`),
      questions: [
        'Que "nome novo" — identidade dada por Deus — você ainda não vive plenamente porque está esperando ver evidência completa primeiro?',
        'Como a disposição de Deus de nomear antes de comprovar desafia sua necessidade de certeza visível antes de aceitar identidade?',
        'O que significaria viver hoje a partir de uma identidade dada por fé, não ainda por evidência completa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Estabelecerei a Minha Aliança Entre Mim e Ti',
          text: t(`Senhor, em Gênesis 17:7 prometes: "estabelecerei a
            minha aliança entre mim e ti e a tua semente... por
            aliança perpétua". O teu compromisso atravessa gerações e
            não se desfaz com as nossas oscilações. Agradeço pela tua
            aliança fiel. Amém.`),
        },
        meditation: {
          prompt: t(`A aliança eterna de Deus em Gênesis 17 dá
            estabilidade tanto ao presente quanto ao futuro das
            gerações.`),
          questions: [
            'Por quem da sua família você quer orar hoje lembrando da aliança de Deus?',
            'Como a fidelidade eterna de Deus acalma seus medos sobre o futuro?',
            'Pelo que você quer agradecer ao Senhor hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Todos os Limites da Terra Se Lembrarão',
      text: t(`Senhor, o salmista profetiza alcance universal: "todos
        os limites da terra se lembrarão e se converterão ao
        Senhor... diante dele adorarão todas as famílias das
        nações." Uma visão que transcende fronteiras e gerações. Que
        minha própria fé participe dessa visão ampla, não apenas
        preocupação limitada e local. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo expande deliberadamente o escopo — de
        súplica pessoal para visão de adoração universal — um padrão
        que aparece repetidamente nas Escrituras, situando experiência
        individual dentro de propósito cósmico maior.`),
      questions: [
        'Sua fé permanece principalmente pessoal e local, ou você consegue conectá-la a essa visão maior de alcance universal?',
        'Como participar, mesmo que modestamente, dessa visão de "todas as famílias das nações" adorando?',
        'O que significaria orar hoje com esse escopo mais amplo em mente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Desprezou Nem Abominou a Aflição do Aflito',
          text: t(`Senhor, no Salmo 22:24 celebramos que "não desprezou
            nem abominou a aflição do aflito, nem escondeu dele o seu
            rosto". Quando me sinto pequeno ou ferido, tu não desvias
            o olhar; tu ouves o meu clamor. Recebe hoje a minha
            oração. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 22 garante que Deus nunca vira o rosto
            para quem sofre e clama por socorro.`),
          questions: [
            'Em que aflição atual você precisa lembrar que Deus não esconde o rosto de você?',
            'Como você pode refletir essa mesma atenção a alguém aflito hoje?',
            'Por que você quer louvar a Deus na congregação hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Sem Se Enfraquecer na Fé',
      text: t(`Senhor, Paulo descreve Abraão: "sem se enfraquecer na
        fé, considerou o seu próprio corpo já amortecido... contudo,
        à vista da promessa de Deus, não vacilou por incredulidade."
        Fé que enfrenta diretamente a impossibilidade aparente sem
        negá-la, mas também sem se render a ela. Ensina-me essa mesma
        fé realista. Amém.`),
    },
    meditation: {
      prompt: t(`A fé de Abraão não ignora a realidade biológica
        difícil — ele "considerou" honestamente a impossibilidade — mas
        escolhe confiar na promessa apesar dessa avaliação realista,
        não através de negação da dificuldade.`),
      questions: [
        'Você consegue reconhecer honestamente uma dificuldade real, sem que isso enfraqueça sua fé na promessa de Deus?',
        'Como essa fé "realista" de Abraão — que vê a dificuldade claramente mas confia mesmo assim — desafia fé baseada em negação?',
        'Que "impossibilidade" você precisa considerar honestamente hoje, confiando ainda assim na promessa de Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Dando Glória a Deus, Estando Certíssimo',
          text: t(`Senhor, em Romanos 4:20-21 Abraão se fortaleceu na fé,
            "dando glória a Deus, e estando certíssimo de que o que
            ele tinha prometido também era poderoso para o fazer".
            Quero louvar a ti antes mesmo de ver a resposta completa.
            Fortalece hoje a minha certeza em ti. Amém.`),
        },
        meditation: {
          prompt: t(`Dar glória a Deus antes do cumprimento visível é a
            marca da fé madura que confia no caráter do Prometedor.`),
          questions: [
            'Por qual promessa de Deus você pode dar glória hoje mesmo antes de ver tudo resolvido?',
            'Onde a dúvida tem enfraquecido sua oração ultimamente?',
            'Como lembrar do poder de Deus renova seu ânimo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Para Trás de Mim, Satanás',
      text: t(`Senhor Jesus, quando Pedro te repreendeu por falar
        abertamente sobre teu sofrimento vindouro, respondeste com
        firmeza: "para trás de mim, Satanás; porque não cuidas das
        coisas que são de Deus, mas sim das que são dos homens." Até
        intenção bem-intencionada pode se opor ao teu propósito.
        Examina minhas próprias resistências ao caminho difícil que
        talvez seja necessário. Amém.`),
    },
    meditation: {
      prompt: t(`A repreensão severa de Jesus a Pedro — chamando-o
        de "Satanás" — revela a seriedade com que ele tratava
        qualquer tentativa, mesmo bem-intencionada, de desviá-lo do
        caminho do sofrimento necessário.`),
      questions: [
        'Você já resistiu, com boa intenção, a um caminho difícil que era genuinamente necessário para outra pessoa ou para você mesmo?',
        'Como distinguir entre cuidado genuíno e resistência que, mesmo bem-intencionada, se opõe ao propósito de Deus?',
        'Que "caminho de sofrimento necessário" você tem evitado, preferindo uma alternativa mais confortável?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Começou a Ensinar Que Importava Que o Filho Padecesse',
          text: t(`Senhor Jesus, em Marcos 8:31 "começou a ensinar-lhes
            que importava que o Filho do homem padecesse muito". Tu
            não escondeste o custo da cruz nem caminhaste para ela por
            acidente; foste por amor. Ensina-me a aceitar a tua
            sabedoria acima dos meus planos fáceis. Amém.`),
        },
        meditation: {
          prompt: t(`A cruz em Marcos 8:31 não é acidente trágico, mas
            o centro necessário do plano salvador de Deus ("importava").`),
          questions: [
            'Onde você tem buscado um cristianismo sem renúncia nem cruz?',
            'Como o amor voluntário de Jesus na cruz te constrange hoje?',
            'Que decisão difícil você precisa enfrentar com coragem hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Negue-se a Si Mesmo, Tome a Sua Cruz',
      text: t(`Senhor, instruíste: "se alguém quer vir após mim,
        negue-se a si mesmo, tome a sua cruz, e siga-me." Um chamado
        radical que exige renúncia genuína, não apenas melhoria
        superficial. Que eu tenha essa mesma disposição de negação
        própria pelo teu chamado. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução usa linguagem deliberadamente extrema
        — "negue-se a si mesmo... tome sua cruz" — a cruz sendo
        instrumento de execução, não metáfora suave para dificuldade
        menor, exigindo entendimento sério do custo real.`),
      questions: [
        'Você trata "tomar sua cruz" como metáfora suave, ou reconhece o peso real que Jesus pretendia comunicar?',
        'Que "negação de si mesmo" concreta você tem evitado, mesmo reconhecendo que Jesus a pede?',
        'O que significaria seguir esse chamado radical hoje, não apenas em teoria?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Que Aproveita ao Homem Ganhar Todo o Mundo?',
          text: t(`Senhor Jesus, em Marcos 8:36 fazes uma pergunta que
            atravessa os séculos: "Que aproveitará ao homem se ganhar
            todo o mundo e perder a sua alma?" Livra-me de trocar o
            que é eterno por aplausos e ganhos passageiros. Amém.`),
        },
        meditation: {
          prompt: t(`A pergunta de Jesus expõe a falsa contabilidade de
            quem conquista tudo por fora e se esvazia por dentro.`),
          questions: [
            'O que você tem perseguido com tanta força que pode estar custando sua paz interior?',
            'Como reordenar suas prioridades hoje à luz da eternidade?',
            'O que realmente vale a pena guardar na sua vida?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Quem Perder a Sua Vida Por Amor de Mim, Salvá-la-á',
      text: t(`Senhor, encerramos esta segunda semana com o paradoxo
        central: "quem quiser salvar a sua vida, perdê-la-á; mas quem
        perder a sua vida por amor de mim e do evangelho, salvá-la-á."
        Uma lógica que inverte completamente a sabedoria convencional
        de autopreservação. Que eu viva segundo essa lógica invertida
        do reino. Amém.`),
    },
    meditation: {
      prompt: t(`O paradoxo de Jesus desafia diretamente o instinto
        mais básico de autopreservação — perder a própria vida não é
        derrota, mas caminho para encontrá-la genuinamente.`),
      questions: [
        'Esta segunda semana — do chamado de Abraão a andar em fé à lógica invertida da cruz — o que te ensinou sobre entrega genuína?',
        'Onde você tem se apegado à autopreservação de forma que talvez esteja, paradoxalmente, "perdendo" o que mais importa?',
        'O que você quer levar desta semana para viver mais plenamente segundo essa lógica invertida do reino de Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Entregue Pelos Nossos Pecados, Ressuscitado Para Nossa Justificação',
          text: t(`Senhor Jesus, ao encerrar esta semana, guardo o
            resumo de Romanos 4:25: "o qual por nossos pecados foi
            entregue, e ressuscitou para nossa justificação". Entro na
            terceira semana da Quaresma seguro na tua entrega e na tua
            vitória. Amém.`),
        },
        meditation: {
          prompt: t(`Cruz e ressurreição caminham juntas: Jesus pagou
            nossa dívida e garantiu nossa nova vida diante do Pai.`),
          questions: [
            'Como a certeza da sua justificação em Cristo traz leveza para a próxima semana?',
            'O que você quer agradecer ao fechar esta semana?',
            'Com que disposição você entra na terceira semana da Quaresma?',
          ],
        },
      },
    },
  },
];

// Quaresma 3 — Êxodo 20:1-17 · Salmo 19 · 1 Coríntios 1:22-25 · João 2:13-22
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Eu Sou o Senhor Teu Deus, Que Te Tirei da Terra do Egito',
      text: t(`Senhor, os Dez Mandamentos começam não com exigência,
        mas com identidade e libertação já realizada: "eu sou o
        Senhor teu Deus, que te tirei da terra do Egito." Toda
        obediência que segue nasce de graça já recebida, não de
        tentativa de conquistá-la. Que eu obedeça a partir dessa mesma
        gratidão, não de medo. Amém.`),
    },
    meditation: {
      prompt: t(`A ordem é teologicamente significativa — libertação
        primeiro, depois mandamento — a lei não é condição para
        salvação, mas resposta grata a uma salvação já concedida.`),
      questions: [
        'Você obedece aos mandamentos de Deus mais por medo de punição ou por gratidão por libertação já recebida?',
        'Como essa ordem — graça primeiro, depois lei — muda sua relação com regras e disciplinas espirituais?',
        'De que "Egito" — escravidão específica — Deus já te libertou, e como isso deveria moldar sua obediência grata hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Lembra-te do Dia do Sábado, Para o Santificar',
          text: t(`Senhor, em Êxodo 20:8 ordenaste o descanso como
            mandamento: "Lembra-te do dia do sábado, para o santificar."
            Não fui criado para produzir sem parar como escravo no
            Egito; fui chamado a descansar na tua provisão. Ensina-me
            a descansar em ti hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O mandamento do descanso lembra ao povo liberto que
            seu valor não está na produção incessante, mas em pertencer
            a Deus.`),
          questions: [
            'O que tem impedido você de descansar de verdade sem culpa?',
            'Como você pode honrar um ritmo saudável de pausa e adoração esta semana?',
            'Que confiança em Deus o descanso revela?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Terás Outros Deuses Diante de Mim',
      text: t(`Senhor, o primeiro mandamento estabelece exclusividade:
        "não terás outros deuses diante de mim." Nesta terceira
        semana de Quaresma, examina que "deuses" secundários tenho
        colocado ao teu lado, mesmo sem perceber. Purifica minha
        lealdade exclusiva a ti. Amém.`),
    },
    meditation: {
      prompt: t(`O mandamento não pressupõe que outros "deuses" são
        literalmente reais rivais — mas identifica qualquer coisa que
        recebe lealdade última do coração humano como potencial
        rival da devoção exclusiva devida a Deus.`),
      questions: [
        'Que "deus" secundário — sucesso, aprovação, segurança financeira — você tem colocado, mesmo sutilmente, ao lado de Deus?',
        'Como identificar esses rivais modernos e sutis à devoção exclusiva que Deus pede?',
        'O que significaria examinar hoje, honestamente, onde sua lealdade última realmente está direcionada?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Cobiçarás',
          text: t(`Senhor, o último mandamento em Êxodo 20:17 vai direto
            ao coração: "Não cobiçarás." Antes mesmo de qualquer ação
            visível, tu vês os desejos que alimentamos por dentro.
            Liberta-me da comparação e ensina-me o contentamento hoje.
            Amém.`),
        },
        meditation: {
          prompt: t(`"Não cobiçarás" mostra que a lei de Deus sempre
            alcançou as intenções do coração, não apenas atos externos.`),
          questions: [
            'Em que área você tem se comparado com o que o outro tem?',
            'Pelo que você pode agradecer na sua própria vida hoje?',
            'Como o contentamento traz paz ao coração?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Lei do Senhor É Perfeita, e Refrigera a Alma',
      text: t(`Senhor, o salmista celebra: "a lei do Senhor é
        perfeita, e refrigera a alma... mais desejáveis são do que o
        ouro... mais doces do que o mel." Deleite genuíno na tua
        Palavra e nos teus mandamentos, não obrigação amarga. Cultiva
        esse mesmo prazer em mim. Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem sensorial — mais doce que mel, mais
        desejável que ouro — descreve uma relação com a lei de Deus
        que vai além do dever, tocando prazer genuíno e desejo
        profundo.`),
      questions: [
        'Sua relação com os mandamentos de Deus é mais dever cumprido ou deleite genuíno buscado ativamente?',
        'Que mandamento específico já foi, para você, verdadeiramente "mais doce que o mel"?',
        'O que ajudaria você a redescobrir esse tipo de prazer genuíno na obediência?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sejam Agradáveis as Palavras da Minha Boca',
          text: t(`Senhor, o Salmo 19:14 encerra com uma oração simples:
            "Sejam agradáveis as palavras da minha boca e a meditação
            do meu coração perante a tua face, Senhor, rocha minha e
            redentor meu!" Alinha o que falo por fora com o que penso
            por dentro hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A oração final do Salmo 19 pede coerência entre
            lábios e coração diante de Deus, nossa rocha e redentor.`),
          questions: [
            'Que palavra sua hoje pode trazer encorajamento a alguém?',
            'Há algum pensamento recorrente que precisa ser entregue a Deus?',
            'Como começar o dia com essa oração muda suas conversas?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Escândalo para os Judeus, e Loucura para os Gregos',
      text: t(`Senhor, Paulo reconhece que "pregamos a Cristo
        crucificado, que é escândalo para os judeus, e loucura para
        os gregos." A mensagem central da cruz não se ajusta
        confortavelmente às expectativas culturais de nenhum grupo.
        Que eu não suavize essa mensagem para torná-la mais aceitável.
        Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não pede desculpas pela natureza
        contraintuitiva da cruz — ele a reconhece diretamente como
        "escândalo" e "loucura" para as expectativas culturais
        predominantes, sem tentar suavizá-la.`),
      questions: [
        'Você já suavizou ou editou a mensagem da cruz para torná-la mais palatável a alguém, perdendo seu poder real?',
        'Que aspecto da mensagem cristã ainda soa como "loucura" ou "escândalo" para a cultura ao seu redor hoje?',
        'Como manter fidelidade a essa mensagem desafiadora sem se envergonhar dela?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Loucura de Deus É Mais Sábia do Que os Homens',
          text: t(`Senhor, em 1 Coríntios 1:25 Paulo declara: "a
            loucura de Deus é mais sábia do que os homens; e a
            fraqueza de Deus é mais forte do que os homens". Onde o
            mundo só vê derrota na cruz, tu revelas a tua sabedoria e
            o teu poder. Confio na tua sabedoria hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A cruz inverte os critérios humanos de poder e
            sabedoria: é na entrega que Deus vence.`),
          questions: [
            'Onde você tem buscado soluções apenas pela lógica do mundo em vez da sabedoria de Cristo?',
            'Como a força de Deus se manifesta na sua fraqueza hoje?',
            'Por que você quer agradecer a Jesus agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Façais da Casa de Meu Pai Casa de Negócio',
      text: t(`Senhor Jesus, ao ver o templo transformado em mercado,
        agiste com indignação direta: "tirai daqui estas coisas; não
        façais da casa de meu Pai casa de negócio." Zelo genuíno
        pela pureza do que é sagrado, expresso em ação decisiva.
        Examina o que em mim precisa dessa mesma purificação. Amém.`),
    },
    meditation: {
      prompt: t(`A ação de Jesus é fisicamente dramática — chicote
        de cordas, mesas viradas — revelando que zelo genuíno por
        pureza espiritual pode exigir confronto ativo, não apenas
        desaprovação passiva.`),
      questions: [
        'Existe algo "sagrado" na sua própria vida que se tornou, sutilmente, "casa de negócio" — comercializado ou desvirtuado?',
        'Como distinguir zelo genuíno e apropriado de raiva destrutiva ou desproporcional?',
        'Que purificação ativa, não apenas desaprovação passiva, você precisa realizar em alguma área da sua vida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Zelo da Tua Casa Me Devorará',
          text: t(`Senhor Jesus, os discípulos se lembraram em João
            2:17: "O zelo da tua casa me devorará." Tu não tratas a
            adoração com indiferença; tu desejas um coração inteiro e
            verdadeiro. Desperta em mim um zelo amoroso pelo que
            importa. Amém.`),
        },
        meditation: {
          prompt: t(`O zelo de Jesus nasce do amor pelo Pai e pelo
            povo que deveria encontrar ali um lugar de oração.`),
          questions: [
            'O que tem despertado apatia ou indiferença na sua vida espiritual?',
            'Como você pode cuidar com mais reverência do seu tempo com Deus?',
            'Que distração precisa sair da mesa do seu coração hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ele Falava do Santuário do Seu Corpo',
      text: t(`Senhor Jesus, quando disseste "derribai este
        santuário, e em três dias o levantarei", "falava do santuário
        do seu corpo." Uma profecia velada sobre tua própria morte e
        ressurreição, incompreendida no momento. Ajuda-me a confiar em
        tuas palavras mesmo quando não entendo completamente seu
        alcance no momento presente. Amém.`),
    },
    meditation: {
      prompt: t(`João observa explicitamente que os discípulos só
        entenderam essa declaração "depois que ressurgiu dentre os
        mortos" — revelação que exigiu tempo e eventos futuros para
        ser plenamente compreendida.`),
      questions: [
        'Existe uma palavra ou promessa de Deus que você ainda não compreende completamente, mas que precisa confiar mesmo assim?',
        'Como a experiência dos discípulos — entendimento tardio, não imediato — muda sua paciência com revelação progressiva?',
        'O que significaria confiar hoje numa palavra de Deus cujo significado completo ainda não compreende?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Em Três Dias o Levantarei',
          text: t(`Senhor Jesus, em João 2:19 anunciaste a vitória sobre
            a morte antes mesmo da cruz: "em três dias o levantarei".
            Mesmo quando tudo parece ruir, tu já tens a última palavra
            de vida. Firma hoje a minha esperança na tua ressurreição.
            Amém.`),
        },
        meditation: {
          prompt: t(`Na Quaresma, olhamos para a cruz sabendo que o
            terceiro dia já está garantido pela palavra de Jesus.`),
          questions: [
            'Que situação difícil hoje precisa ser vista à luz do terceiro dia?',
            'Como a certeza da ressurreição sustenta sua perseverança?',
            'O que você quer entregar a Jesus agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Creram na Escritura, e na Palavra Que Jesus Havia Dito',
      text: t(`Senhor, encerramos esta terceira semana com a
        conclusão: os discípulos, depois da ressurreição, "creram na
        Escritura, e na palavra que Jesus havia dito." Fé que
        amadureceu com o tempo, conectando promessa antiga e
        cumprimento presente. Que minha própria fé amadureça dessa
        mesma forma integrada. Amém.`),
    },
    meditation: {
      prompt: t(`A fé madura dos discípulos une duas fontes —
        Escritura antiga e palavra recente de Jesus — um padrão de
        integração que evita tanto tradicionalismo desconectado quanto
        experiência isolada sem base histórica.`),
      questions: [
        'Esta terceira semana — dos Dez Mandamentos como resposta grata à purificação zelosa do templo — o que te ensinou sobre lealdade exclusiva a Deus?',
        'Sua própria fé integra Escritura antiga e experiência presente, ou você tende a enfatizar apenas uma das duas?',
        'O que você quer levar desta semana para aprofundar essa fé madura e integrada?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ele Mesmo Sabia o Que Havia no Homem',
          text: t(`Senhor Jesus, ao encerrar esta semana, lembro João
            2:25: "não necessitava de que alguém testificasse do
            homem, porque ele bem sabia o que havia no homem". Conheces
            as minhas fraquezas e ainda assim me amas. Entro na quarta
            semana da Quaresma na tua graça. Amém.`),
        },
        meditation: {
          prompt: t(`Não precisamos fingir diante de Jesus: ele nos
            conhece por inteiro e nos chama para caminhar com ele.`),
          questions: [
            'Que sinceridade você quer levar para a quarta semana da Quaresma?',
            'Como saber que Jesus conhece seu coração traz alívio?',
            'Com que oração você encerra este dia?',
          ],
        },
      },
    },
  },
];

// Quaresma 4 — Números 21:4-9 · Salmo 107:1-3, 17-22 · Efésios 2:1-10 · João 3:14-21
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'A Alma do Povo Impacientou-se',
      text: t(`Senhor, no deserto, "a alma do povo impacientou-se
        por causa do caminho" — impaciência que se transformou em
        murmuração contra ti e contra Moisés. Que minha própria
        impaciência diante de processos longos não se transforme em
        rebeldia contra tua condução. Amém.`),
    },
    meditation: {
      prompt: t(`A impaciência do povo, embora compreensível diante
        de uma jornada longa e difícil, se transforma rapidamente em
        acusação direta contra Deus — um padrão que revela como
        cansaço genuíno pode escalar para rebeldia espiritual.`),
      questions: [
        'Você já experimentou impaciência genuína que escalou para algo próximo de rebeldia contra a condução de Deus?',
        'Como distinguir entre expressar cansaço honesto e cair em murmuração destrutiva?',
        'Que "caminho longo" você está atravessando agora que exige essa vigilância contra a impaciência se transformar em rebeldia?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Temos Pecado, Porque Falamos Contra o Senhor',
          text: t(`Senhor, em Números 21:7 o povo reconheceu seu erro:
            "Temos pecado, porque temos falado contra o Senhor e
            contra ti." A confissão sincera interrompe o ciclo da
            murmuração e abre espaço para a tua cura. Ensina-me a
            admitir minhas falhas sem desculpas hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Em Números 21, a restauração começa quando o povo
            nomeia a murmuração como pecado em vez de justificá-la.`),
          questions: [
            'Que queixa recente você precisa reconhecer honestamente diante de Deus?',
            'Como a confissão limpa o coração para receber o cuidado de Deus?',
            'O que você pode agradecer hoje mesmo no meio do caminho?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Olhar para a Serpente de Bronze',
      text: t(`Senhor, diante do julgamento das serpentes, deste uma
        solução aparentemente estranha: olhar para uma serpente de
        bronze erguida numa haste. Cura que exigia fé num sinal
        simples, não esforço complexo. Ensina-me a aceitar tua
        provisão simples, mesmo quando parece estranha à primeira
        vista. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução parece contraintuitiva — olhar para a
        imagem da própria fonte de dano (serpente) para encontrar
        cura — exigindo fé que aceita a provisão de Deus mesmo quando
        não faz sentido lógico imediato.`),
      questions: [
        'Você já resistiu a uma solução de Deus que parecia estranha ou contraintuitiva demais para funcionar?',
        'O que significa confiar numa provisão simples, mesmo quando ela não corresponde às suas expectativas de como a cura "deveria" funcionar?',
        'Que "serpente de bronze" — solução simples mas estranha — você precisa aceitar hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Alguém Olhar Para Ela, Viverá',
          text: t(`Senhor, em Números 21:8-9 a promessa era direta:
            "todo o que for mordido, olhando para ela, viverá". Não
            era preciso força física nem merecimento; bastava levantar
            os olhos com fé. Levanto hoje os meus olhos para Cristo
            crucificado. Amém.`),
        },
        meditation: {
          prompt: t(`Olhar para o sinal erguido no deserto antecipa a
            simplicidade da fé em Cristo: vida recebida pelo olhar
            confiante.`),
          questions: [
            'O que tem mantido seus olhos baixos no problema em vez de levantados para Cristo?',
            'Como a simplicidade desse olhar de fé traz alívio hoje?',
            'Por quem você quer orar pedindo cura e vida hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Enviou a Sua Palavra, e os Sarou',
      text: t(`Senhor, o salmista celebra: "enviou a sua palavra, e
        os sarou, e os livrou da destruição." Tua palavra tem poder
        curativo real, não apenas informativo. Que eu busque essa
        mesma cura através da tua Palavra viva hoje. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo atribui a cura diretamente ao envio da
        "palavra" de Deus — não a um processo médico complexo, mas
        ao poder direto e ativo da comunicação divina.`),
      questions: [
        'Você já experimentou cura genuína — física, emocional ou espiritual — através especificamente da Palavra de Deus aplicada à sua vida?',
        'Que ferida você precisa trazer hoje diante dessa promessa de cura pela palavra?',
        'Como cultivar mais expectativa de que a Escritura tem poder real de cura, não apenas informação?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Dai Graças ao Senhor, Porque Ele É Bom',
          text: t(`Senhor, o Salmo 107:1 abre com um convite firme:
            "Louvai ao Senhor, porque ele é bom, porque a sua
            benignidade é para sempre." Mesmo antes de todas as
            respostas chegarem, a tua bondade já é certa. Recebe hoje
            a minha gratidão. Amém.`),
        },
        meditation: {
          prompt: t(`A gratidão no Salmo 107 nasce do caráter eterno de
            Deus ("ele é bom"), não apenas da ausência de problemas.`),
          questions: [
            'Por qual prova da bondade de Deus você quer dar graças hoje?',
            'Como o louvor muda o clima do seu coração nesta semana?',
            'Quem precisa ouvir uma palavra de gratidão sua hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Pela Graça Sois Salvos, Por Meio da Fé',
      text: t(`Senhor, Paulo declara claramente: "pela graça sois
        salvos, por meio da fé; e isto não vem de vós, é dom de
        Deus." Nenhum espaço para orgulho ou mérito próprio — salvação
        inteiramente dada, recebida apenas pela fé. Que eu descanse
        completamente nessa graça hoje. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo é deliberadamente enfático — "não vem de
        vós... não vem das obras" — eliminando qualquer possibilidade
        de que a salvação dependa, mesmo parcialmente, de esforço ou
        mérito humano.`),
      questions: [
        'Você já tentou, mesmo sutilmente, acrescentar mérito próprio a uma salvação que já é inteiramente dom?',
        'Como essa clareza — "não vem de vós" — muda sua ansiedade sobre precisar "fazer sua parte" para merecer a graça?',
        'O que significaria descansar hoje completamente nessa graça já concedida, sem tentativa de contribuição própria?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Criados em Cristo Jesus Para Boas Obras',
          text: t(`Senhor, em Efésios 2:10 Paulo completa o quadro:
            "somos feitura sua, criados em Cristo Jesus para as boas
            obras, as quais Deus preparou para que andássemos nelas".
            Salvo pela graça, agora caminho com alegria nas boas obras
            que preparaste para mim. Amém.`),
        },
        meditation: {
          prompt: t(`As boas obras não compram a salvação; elas são o
            caminho preparado por Deus para quem já foi salvo pela
            graça.`),
          questions: [
            'Qual boa obra simples Deus colocou no seu caminho hoje?',
            'Como você pode servir alguém sem esperar nada em troca?',
            'Que alegria há em saber que você é "feitura" de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Para Que Julgasse o Mundo',
      text: t(`Senhor Jesus, esclareceste: "Deus enviou o seu Filho
        ao mundo, não para que julgasse o mundo, mas para que o
        mundo fosse salvo por ele." Tua primeira intenção sempre foi
        salvação, não condenação. Que eu trate outros com essa mesma
        prioridade de graça. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus é explícito sobre o propósito primário da sua
        missão — salvação, não julgamento — mesmo sabendo que
        julgamento seria consequência inevitável para quem rejeitasse
        essa salvação oferecida.`),
      questions: [
        'Você trata outros primeiro com a lente de julgamento ou com essa mesma prioridade de graça salvadora?',
        'Como essa clareza sobre o propósito de Jesus muda sua própria abordagem ao testemunhar sua fé a outros?',
        'O que significaria hoje priorizar oferecer graça, deixando o julgamento para Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deus É Riquíssimo em Misericórdia',
          text: t(`Senhor, em Efésios 2:4 Paulo celebra que "Deus, que
            é riquíssimo em misericórdia, pelo seu muito amor com que
            nos amou... nos vivificou juntamente com Cristo". Não
            economizas graça comigo; teu amor é abundante. Recebo hoje
            a tua misericórdia. Amém.`),
        },
        meditation: {
          prompt: t(`"Riquíssimo em misericórdia" mostra que o coração
            de Deus transborda compaixão mesmo quando estávamos mortos
            em nossos delitos.`),
          questions: [
            'Onde você tem tratado Deus como se ele fosse econômico em misericórdia?',
            'Como esse "muito amor" transforma sua visão sobre si mesmo hoje?',
            'A quem você pode estender misericórdia generosa hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Amaram Antes as Trevas Que a Luz',
      text: t(`Senhor, explicaste o julgamento como resultado de
        escolha, não decreto arbitrário: "os homens amaram antes as
        trevas que a luz, porque as suas obras eram más." A rejeição
        vem de preferência genuína, não de ignorância inevitável.
        Examina onde ainda prefiro trevas conhecidas à luz
        desconfortável. Amém.`),
    },
    meditation: {
      prompt: t(`A explicação de Jesus situa a responsabilidade na
        preferência humana, não na disponibilidade da luz — o
        problema nunca foi falta de revelação, mas amor deliberado
        pela escuridão.`),
      questions: [
        'Existe uma área da sua vida onde você prefere, mesmo sutilmente, permanecer nas "trevas conhecidas" em vez de enfrentar a luz desconfortável?',
        'Como essa explicação — preferência, não ignorância — muda sua compreensão sobre resistência espiritual, sua e de outros?',
        'O que significaria escolher deliberadamente a luz hoje, mesmo quando ela expõe algo desconfortável?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quem Crê Nele Não É Condenado',
          text: t(`Senhor Jesus, em João 3:18 declaras com clareza:
            "Quem crê nele não é condenado." Quando a voz da acusação
            tenta me prender ao passado, firmo meu coração na tua
            palavra que absolve e dá vida. Amém.`),
        },
        meditation: {
          prompt: t(`Em Cristo, a condenação dá lugar à liberdade —
            caminhamos na luz porque não temos mais medo do juízo.`),
          questions: [
            'Que culpa antiga você precisa deixar para trás hoje?',
            'Como a ausência de condenação em Cristo traz paz à sua consciência?',
            'O que você quer agradecer a Jesus nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Suas Obras São Feitas em Deus',
      text: t(`Senhor, encerramos esta quarta semana com a promessa
        final: "quem pratica a verdade vem para a luz, a fim de que
        seja manifesto que as suas obras são feitas em Deus." Viver
        na luz revela, não esconde, o que já é verdadeiramente de
        Deus. Que minhas próprias obras sejam feitas com essa
        disposição de exposição total. Amém.`),
    },
    meditation: {
      prompt: t(`O contraste final é claro — quem faz o mal foge da
        luz para esconder suas obras; quem pratica a verdade busca a
        luz precisamente porque não tem nada a esconder, apenas algo
        genuíno a revelar.`),
      questions: [
        'Esta quarta semana — da impaciência no deserto à luz que expõe preferências reais — o que te ensinou sobre confiar na provisão simples de Deus?',
        'Você vive de forma que busca a luz, confiante de que suas obras "são feitas em Deus", ou tende a evitar exposição?',
        'O que você quer levar desta semana para viver com mais disposição de transparência diante de Deus e dos outros?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Clamaram ao Senhor na Sua Angústia',
          text: t(`Senhor, ao encerrar a quarta semana da Quaresma,
            lembro o refrão do Salmo 107:19: "Então clamaram ao Senhor
            na sua angústia, e os livrou das suas dificuldades." Entro
            na quinta semana confiando que sempre ouves o nosso clamor.
            Amém.`),
        },
        meditation: {
          prompt: t(`O clamor sincero na angústia nunca volta vazio —
            Deus ouve e liberta no tempo certo.`),
          questions: [
            'O que você quer levar desta semana para a quinta semana da Quaresma?',
            'Que situação você entrega em clamor confiante a Deus hoje?',
            'Com que oração você encerra este dia?',
          ],
        },
      },
    },
  },
];

// Quaresma 5 — Jeremias 31:31-34 · Salmo 51:1-12 · Hebreus 5:5-10 · João 12:20-33
const week5: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Porei a Minha Lei no Seu Interior',
      text: t(`Senhor, prometes um pacto novo: "porei a minha lei no
        seu interior, e a escreverei no seu coração." Não mais lei
        externa a ser lembrada por obrigação, mas realidade interna,
        transformadora. Escreve tua lei também em mim, não apenas nas
        minhas ações visíveis. Amém.`),
    },
    meditation: {
      prompt: t(`A mudança de "tábuas de pedra" para "coração"
        representa transformação radical na natureza do
        relacionamento com Deus — de obrigação externa imposta para
        transformação interna genuína.`),
      questions: [
        'Você vive sua fé mais como obrigação externa a cumprir ou como realidade transformada no seu interior?',
        'O que significa, na prática, ter a lei "escrita no coração" em vez de apenas conhecida intelectualmente?',
        'Que área da sua obediência ainda parece imposta de fora, esperando ser genuinamente internalizada?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos Me Conhecerão, Desde o Menor até o Maior',
          text: t(`Senhor, na nova aliança de Jeremias, ninguém mais
            precisará dizer ao próximo "conhece ao Senhor", pois todos
            te conhecerão diretamente. Tira de mim a fé de segunda mão,
            apoiada apenas no relato alheio, e dá-me conhecimento vivo e
            pessoal de ti. Amém.`),
        },
        meditation: {
          prompt: t(`O pacto prometido em Jeremias 31 democratiza o
            conhecimento de Deus: não fica restrito a especialistas ou
            mediadores, mas alcança "desde o menor até o maior".`),
          questions: [
            'Em que momentos sua fé se apoia mais no que outros dizem sobre Deus do que no seu próprio convívio com Ele?',
            'O que muda quando o conhecimento de Deus deixa de ser privilégio de poucos e se torna acessível ao menor?',
            'Que passo prático aprofunda hoje seu conhecimento pessoal de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Me Lembrarei Mais dos Seus Pecados',
      text: t(`Senhor, o pacto novo culmina nesta promessa
        extraordinária: "perdoarei a sua iniqüidade, e não me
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
    occurrences: {
      2: {
        prayer: {
          title: 'Não Como a Aliança Que Fiz com Seus Pais',
          text: t(`Senhor, reconheces que a antiga aliança foi
            quebrada, mesmo tendo sido tu marido fiel para com o teu
            povo. Agradeço porque não respondes à nossa infidelidade
            desistindo de nós, mas inaugurando uma aliança mais profunda
            e resistente. Amém.`),
        },
        meditation: {
          prompt: t(`Deus não nega o fracasso histórico da antiga
            aliança; Ele parte dessa realidade para prometer algo novo,
            mostrando que a graça trabalha com a história real, não
            com ilusões.`),
          questions: [
            'Como você reage quando percebe que quebrou promessas que fez a Deus no passado?',
            'O que revela sobre o caráter de Deus o fato de Ele responder à quebra com uma nova aliança?',
            'Onde você precisa aceitar um recomeço real em vez de tentar remendar o que já ruiu?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Cria em Mim, Ó Deus, um Coração Puro',
      text: t(`Senhor, o salmista pede: "cria em mim, ó Deus, um
        coração puro, e renova em mim um espírito estável." Não
        reforma superficial, mas criação nova, obra tua, não esforço
        próprio. Que eu peça essa mesma criação renovada nesta
        Quaresma. Amém.`),
    },
    meditation: {
      prompt: t(`O verbo "criar" no hebraico original é o mesmo
        usado em Gênesis 1 — o salmista pede não reforma gradual, mas
        ato criador divino, tão radical quanto a própria criação do
        mundo.`),
      questions: [
        'Você busca transformação através de esforço próprio gradual, ou pede genuinamente esse tipo de "criação" radical de Deus?',
        'Que área específica do seu coração precisa dessa criação renovada, não apenas ajuste superficial?',
        'Como pedir essa obra criativa de Deus, confiando que ela é possível, mesmo diante de padrões antigos e arraigados?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Retires de Mim o Teu Santo Espírito',
          text: t(`Senhor, no Salmo 51, o salmista teme perder tua
            presença e suplica: "não me lances fora da tua presença, e
            não retires de mim o teu Santo Espírito." Que meu maior
            desejo não seja apenas alívio da culpa, mas permanecer na tua
            comunhão. Amém.`),
        },
        meditation: {
          prompt: t(`O pecado fere sobretudo o relacionamento: o maior
            temor do salmista não é a punição externa, mas a distância
            espiritual da presença de Deus.`),
          questions: [
            'Quando você erra, teme mais as consequências externas ou o esfriamento da comunhão com Deus?',
            'O que significa pedir que Deus devolva "a alegria da tua salvação"?',
            'Como cultivar hoje uma sensibilidade que valoriza a presença de Deus acima de tudo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Aprendeu a Obediência por Meio Daquilo Que Sofreu',
      text: t(`Senhor Jesus, o autor de Hebreus declara: "ainda que
        era Filho, aprendeu a obediência por meio daquilo que
        sofreu." Mesmo tua obediência perfeita passou por
        aprendizado real através do sofrimento genuíno. Que eu não
        espere crescer em obediência sem passar por processo real,
        às vezes doloroso. Amém.`),
    },
    meditation: {
      prompt: t(`A afirmação é teologicamente densa — mesmo sendo
        Filho perfeito, Jesus "aprendeu" através de experiência real
        de sofrimento, não apenas soube abstratamente sobre obediência
        desde sempre.`),
      questions: [
        'Você espera crescer em obediência sem passar por processo real, incluindo sofrimento genuíno?',
        'Como o exemplo de Jesus — aprendendo através do sofrimento, não apesar dele — muda sua expectativa sobre seu próprio crescimento?',
        'Que "sofrimento" atual poderia estar sendo, mesmo que dolorosamente, uma escola real de obediência mais profunda?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Com Forte Clamor e Lágrimas',
          text: t(`Senhor Jesus, nos dias da tua carne, ofereceste
            orações e súplicas "com forte clamor e lágrimas" àquele que
            podia livrar-te da morte, e foste ouvido por causa da tua
            piedade. Obrigado por não desprezares o pranto humano, mas
            tê-lo santificado na tua própria oração. Amém.`),
        },
        meditation: {
          prompt: t(`Hebreus 5 mostra um Jesus profundamente humano em
            oração: clamor forte e lágrimas fazem parte da piedade
            autêntica, não são sinal de falta de fé.`),
          questions: [
            'Você associa lágrimas e clamor intenso a fraqueza espiritual ou os reconhece como oração legítima?',
            'O que significa dizer que Jesus "foi ouvido" mesmo passando pela cruz?',
            'Que dor você precisa trazer hoje diante de Deus sem filtro nem formalidade?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se o Grão de Trigo Não Morrer, Fica Ele Só',
      text: t(`Senhor Jesus, ensinaste: "se o grão de trigo caindo na
        terra não morrer, fica ele só; mas se morrer, dá muito
        fruto." Um princípio que rege tanto tua própria morte quanto
        qualquer transformação genuína. Que eu aceite os "moreres"
        necessários para o fruto que realmente desejo. Amém.`),
    },
    meditation: {
      prompt: t(`A metáfora agrícola descreve um princípio universal
        — frutificação genuína exige perda real de forma anterior,
        não apenas adição incremental sem custo algum.`),
      questions: [
        'Que "morte" — de plano, identidade antiga, conforto — você tem resistido, mesmo sabendo que ela poderia produzir fruto real?',
        'Como esse princípio se aplica não apenas à morte física de Jesus, mas a transformações menores na sua própria vida?',
        'O que significaria aceitar hoje um "morrer" necessário para o fruto que você genuinamente deseja?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Queríamos Ver a Jesus',
          text: t(`Senhor Jesus, uns gregos se aproximaram de Filipe
            com um pedido simples: "queríamos ver a Jesus." Esse pedido
            marcou o início da tua hora. Desperta em mim esse mesmo
            desejo direto e sem rodeios de contemplar quem tu és.
            Amém.`),
        },
        meditation: {
          prompt: t(`A chegada dos gregos sinaliza que o alcance do
            evangelho ultrapassa fronteiras; ver a Jesus de verdade
            exige olhar para a cruz que se aproxima.`),
          questions: [
            'O que você espera encontrar quando diz que quer "ver a Jesus"?',
            'Como sua vida pode servir de ponte para que outras pessoas também se aproximem de Cristo?',
            'Em meio a tantas vozes religiosas, o que mantém seu foco simples no próprio Jesus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Agora a Minha Alma Está Perturbada',
      text: t(`Senhor Jesus, diante da hora que se aproximava,
        confessaste honestamente: "agora a minha alma está
        perturbada; e que direi eu? Pai, salva-me desta hora? Mas
        para isto vim a esta hora." Honestidade sobre angústia real,
        seguida de submissão renovada ao propósito. Ensina-me essa
        mesma combinação diante das minhas próprias horas difíceis.
        Amém.`),
    },
    meditation: {
      prompt: t(`Jesus não esconde sua própria perturbação genuína —
        ele a expressa abertamente antes de reafirmar submissão ao
        propósito maior, um modelo de honestidade que não nega a
        dificuldade real do momento.`),
      questions: [
        'Você permite a si mesmo expressar perturbação genuína diante de Deus, ou sente que precisa esconder essa honestidade?',
        'Como o exemplo de Jesus — angústia real seguida de submissão renovada — poderia moldar sua própria oração em momentos difíceis?',
        'Que "hora difícil" você está enfrentando que precisa dessa mesma honestidade seguida de reafirmação de propósito?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pai, Glorifica o Teu Nome',
          text: t(`Senhor Jesus, em vez de pedir fuga da tua hora,
            oraste: "Pai, glorifica o teu nome", e uma voz do céu
            respondeu que já o havia glorificado e o glorificaria
            outra vez. Dá-me coragem para buscar a glória do Pai mesmo
            quando o caminho passa pela entrega. Amém.`),
        },
        meditation: {
          prompt: t(`A oração de Jesus desloca o centro do pedido: da
            autopreservação para a glória de Deus, encontrando resposta
            direta do céu.`),
          questions: [
            'Nas suas decisões difíceis, o critério principal tem sido sua segurança ou a glória de Deus?',
            'Como você discerne que Deus está sendo glorificado em uma situação que não parece vitoriosa aos olhos humanos?',
            'Que pedido seu hoje precisa ser reorientado para "Pai, glorifica o teu nome"?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eu, Quando For Levantado da Terra, Todos Atrairei a Mim',
      text: t(`Senhor, encerramos esta última semana antes da Semana
        Santa com tua promessa: "eu, quando for levantado da terra,
        todos atrairei a mim." A cruz que se aproxima não é apenas
        sofrimento, mas atração poderosa e universal. Que eu entre no
        Domingo de Ramos confiando nesse poder atrativo da cruz. Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem de ser "levantado" carrega duplo
        sentido no evangelho de João — tanto a elevação física na
        cruz quanto a exaltação de glória — unindo sofrimento e
        atração poderosa numa só imagem.`),
      questions: [
        'Esta quinta e última semana da Quaresma — do pacto escrito no coração à promessa de atração universal da cruz — o que te ensinou sobre transformação genuína?',
        'Como a cruz, instrumento de sofrimento, se torna também instrumento de atração poderosa e universal?',
        'Como você quer entrar no Domingo de Ramos e na Semana Santa, carregando essa confiança no poder atrativo da cruz?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Agora É o Juízo Deste Mundo',
          text: t(`Senhor Jesus, declaraste que na tua hora "o
            príncipe deste mundo será expulso". A cruz não é derrota
            diante das trevas, mas o julgamento definitivo que desarma
            o mal. Entra comigo na Semana Santa como vencedor que
            liberta os cativos. Amém.`),
        },
        meditation: {
          prompt: t(`Para João, a cruz é paradoxalmente o tribunal
            onde o poder do mal é destronado, abrindo caminho para a
            libertação de todos os que são atraídos por Cristo.`),
          questions: [
            'Onde você ainda enxerga o mal como invencível, esquecendo que a cruz já decretou seu juízo?',
            'De que maneira a vitória paradoxal da cruz redefine o que você entende por poder?',
            'Com que disposição espiritual você se prepara para acompanhar os passos da Semana Santa?',
          ],
        },
      },
    },
  },
];

const lentB: Record<number, DevotionalSlot[]> = {
  1: week1,
  2: week2,
  3: week3,
  4: week4,
  5: week5,
};

export default lentB;
