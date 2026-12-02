/**
 * Tempo Comum — Ciclo B — conteúdo ancorado no RCL (leituras reais).
 *
 * Mesmo padrão de scripts/grounded-content/ordinary-A.ts: cada semana
 * é um array de 7 DevotionalEntry, índice = date.getDay() (0 = domingo
 * … 6 = sábado). A chave numérica é o Próprio real do RCL (4 a 29) —
 * o Ciclo B nunca precisa do Próprio 3 no intervalo 2015-2045
 * calculado em 2026-08-16 (ver ROADMAP.md 1.2a).
 *
 * Cobertura: Ciclo B completo, Próprios 4-29 (26 semanas, 182 dias),
 * mais `trinityWeekB` pros 6 dias entre a Trindade e o 1º Próprio.
 * Escrito em 2026-08-17, já em cima do RCL corrigido — sem o processo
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
 * Trindade+6, todo ano). Ancorado nas leituras do Domingo da
 * Trindade do Ciclo B: Isaías 6:1-8 · Salmo 29 · Romanos 8:12-17 ·
 * João 3:1-17.
 */
export const trinityWeekB: DevotionalEntry[] = [
  {
    prayer: {
      title: 'Ai de Mim!',
      text: t(`Senhor, Isaías viu-te "assentado sobre um alto e sublime
        trono" e a primeira reação não foi admiração serena, mas
        pavor: "Ai de mim! pois estou perdido; porque sou homem de
        lábios impuros." A visão da tua santidade expõe, antes de
        qualquer coisa, a minha própria condição real. Não me deixes
        fugir dessa exposição — que eu também, diante de ti, reconheça
        com honestidade quem realmente sou, antes de pedir qualquer
        coisa. Amém.`),
    },
    meditation: {
      prompt: t(`Isaías era profeta, alguém já dedicado a Deus — e
        ainda assim sua primeira resposta à visão da santidade divina
        foi confissão de impureza, não orgulho espiritual.`),
      questions: [
        'Quando você se aproxima genuinamente da santidade de Deus, sua primeira reação é conforto ou é exposição honesta?',
        'Que "lábios impuros" — palavras, atitudes — você reconhece em si mesmo diante dessa visão?',
        'O que impede você de ter esse tipo de encontro honesto com a santidade de Deus com mais frequência?',
      ],
    },
  },
  {
    prayer: {
      title: 'Eis-Me Aqui, Envia-Me',
      text: t(`Senhor, depois que o serafim tocou os lábios de Isaías
        com a brasa purificadora e disse "a tua iniquidade foi
        tirada," ouviste perguntar: "A quem enviarei, e quem irá por
        nós?" E Isaías, já purificado, respondeu sem hesitar: "Eis-me
        aqui, envia-me a mim." A disponibilidade dele veio depois da
        purificação, não antes. Purifica-me também, Senhor, e então
        conta comigo. Amém.`),
    },
    meditation: {
      prompt: t(`A ordem importa: primeiro a purificação ("a tua
        iniquidade foi tirada"), depois o convite à missão. Isaías não
        foi enviado apesar da impureza, mas depois de lidar com ela.`),
      questions: [
        'Você tenta se oferecer para servir a Deus antes de lidar honestamente com o que precisa ser purificado em você?',
        'O que significaria, hoje, responder "eis-me aqui, envia-me" a um chamado que você tem evitado?',
        'Que "brasa purificadora" — processo doloroso mas necessário — você talvez esteja evitando?',
      ],
    },
  },
  {
    prayer: {
      title: 'A Voz do Senhor',
      text: t(`Senhor, o salmo descreve a tua voz como força que
        "quebra os cedros," "faz tremer o deserto," e ainda assim
        termina em ternura: "o Senhor abençoará o seu povo com paz."
        A mesma voz que tem poder para abalar montanhas é a que
        oferece paz aos teus filhos. Que eu não tema o teu poder de
        forma que me afaste de ti, mas que reconheça nesse mesmo poder
        a fonte da paz que preciso. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo une, sem contradição, o poder devastador da
        voz de Deus e a bênção de paz que ele oferece ao seu povo — a
        mesma força que abala a natureza é a que protege quem confia
        nele.`),
      questions: [
        'Você tende a enfatizar mais o poder de Deus ou a sua ternura? Como equilibrar as duas coisas?',
        'Que área da sua vida precisa hoje da força que "quebra cedros", e que área precisa da paz que ele oferece?',
        'Como você reconheceria a "voz do Senhor" falando na sua própria vida esta semana?',
      ],
    },
  },
  {
    prayer: {
      title: 'Aba, Pai',
      text: t(`Senhor, Paulo escreve que "não recebestes o espírito de
        escravidão, para outra vez estardes com temor, mas recebestes
        o espírito de adoção, pelo qual clamamos: Aba, Pai!" Tantas
        vezes me relaciono contigo como servo temeroso, tentando
        merecer aprovação, em vez de filho já adotado. Ensina-me a
        intimidade dessa palavra — tão próxima quanto "papai" — sem
        perder a reverência devida a quem és. Amém.`),
    },
    meditation: {
      prompt: t(`"Aba" era o termo usado por crianças pequenas para se
        dirigir ao pai — íntimo, confiante — Paulo o usa
        deliberadamente para descrever a nova relação possibilitada
        pelo Espírito.`),
      questions: [
        'Sua oração normalmente soa mais como súplica de servo temeroso ou como conversa de filho amado?',
        'O que mudaria se você realmente confiasse que já foi adotado, e não precisa provar nada para pertencer?',
        'Que área da sua vida você trata Deus mais como juiz distante do que como Pai íntimo?',
      ],
    },
  },
  {
    prayer: {
      title: 'Necessário Vos É Nascer de Novo',
      text: t(`Senhor Jesus, quando Nicodemos, mestre respeitado em
        Israel, veio a ti de noite, disseste algo que confundiu toda a
        sua erudição: "necessário vos é nascer de novo." Todo o
        conhecimento religioso dele não substituía essa transformação
        radical, que "o vento sopra onde quer" — fora do controle
        humano. Não me deixes confiar no meu próprio conhecimento
        sobre ti a ponto de esquecer que preciso, eu mesmo, dessa
        mesma renovação. Amém.`),
    },
    meditation: {
      prompt: t(`Nicodemos era "mestre em Israel", especialista
        religioso — e ainda assim Jesus insiste que ele precisa de
        algo que nenhum conhecimento acumulado pode produzir: nascer
        de novo, pelo Espírito.`),
      questions: [
        'Você já confundiu conhecimento religioso acumulado com transformação espiritual real?',
        'O que significa, para você, que o Espírito "sopra onde quer" — fora do seu controle ou compreensão total?',
        'Existe alguma área da sua vida que ainda não foi genuinamente "renascida", apesar do conhecimento que você já tem sobre ela?',
      ],
    },
  },
  {
    prayer: {
      title: 'Deus Amou o Mundo de Tal Maneira',
      text: t(`Senhor, encerramos esta semana entre a Trindade e o
        Tempo Comum com a frase mais conhecida das Escrituras: "Deus
        amou o mundo de tal maneira que deu o seu Filho unigênito,
        para que todo aquele que nele crê não pereça, mas tenha a vida
        eterna." Que a familiaridade dessas palavras nunca apague o
        seu peso real. Que eu entre no Tempo Comum que se aproxima
        lembrando que tudo começa e termina nesse amor. Amém.`),
    },
    meditation: {
      prompt: t(`Esta é, talvez, a frase mais repetida do cristianismo
        — e por isso mesmo corre o risco de perder o impacto original.
        Ela nasce, no texto, de uma conversa noturna difícil com um
        único homem confuso, não de um discurso público grandioso.`),
      questions: [
        'Você consegue ouvir "Deus amou o mundo de tal maneira" com o mesmo peso de quem ouve pela primeira vez?',
        'Como esta semana de transição — da Trindade ao Tempo Comum — te preparou para os próximos meses do ano litúrgico?',
        'O que você quer levar desta semana sobre a Trindade para os dias comuns que vêm pela frente?',
      ],
    },
  },
];

// Próprio 4 — 1 Samuel 3:1-10, (11-20) · Salmo 139:1-6, 13-18 · 2 Coríntios 4:5-12 · Marcos 2:23-3:6
const proper4: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Levanta-te, Toma o Teu Leito',
        text: t(`Senhor Jesus, diante de um paralítico trazido por
          quatro amigos que abriram um buraco no telhado para chegar até
          ti, primeiro perdoaste os pecados dele, e só depois disseste:
          "Levanta-te, toma o teu leito, e vai para tua casa." A cura do
          corpo veio junto com algo mais profundo. Examina o que em mim
          precisa ser perdoado antes mesmo de ser curado, e dá-me amigos
          dispostos a "abrir o telhado" por mim quando eu não conseguir
          chegar até ti sozinho. Amém.`),
      },
      meditation: {
        prompt: t(`O texto destaca a fé dos quatro amigos, não apenas a
          do paralítico — "vendo-lhes a fé" — sugerindo que às vezes
          somos carregados até Jesus pela fé de outros, não apenas pela
          nossa própria.`),
        questions: [
          'Quem já "abriu um telhado" por você, insistindo em te levar até Jesus quando você não conseguia sozinho?',
          'Por quem você poderia fazer o mesmo hoje?',
          'Você busca primeiro o perdão ou primeiro a cura visível? O que essa história ensina sobre a ordem das prioridades de Jesus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Filho do Homem É Senhor do Sábado',
          text: t(`Senhor Jesus, tu te declaraste "Senhor até mesmo do
            sábado". O meu descanso verdadeiro não está em cumprir um
            ritual perfeito, mas em repousar sob o teu senhorio manso.
            Recebe o meu cansaço neste domingo. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 2:28, Jesus coloca a si mesmo no centro do
            descanso: o sábado aponta para quem ele é e para a liberdade
            que ele traz.`),
          questions: [
            'Onde você tem buscado descanso que não tem conseguido aliviar a sua alma?',
            'Como entregar o controle deste domingo ao Senhor do sábado?',
            'Que peso você pode soltar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Samuel, Samuel',
        text: t(`Senhor, chamaste o menino Samuel três vezes antes que
          ele, orientado por Eli, reconhecesse tua voz. "Ora, Samuel
          ainda não conhecia ao Senhor" — o chamado veio antes do
          reconhecimento pleno de quem chamava. Reconheço que também
          tenho ouvido tua voz sem saber, às vezes, que era a tua. Dá-me
          discernimento — e pessoas sábias ao meu redor, como Eli — para
          reconhecer quando é a ti que estou ouvindo. Amém.`),
      },
      meditation: {
        prompt: t(`Samuel precisou da orientação de Eli, um sacerdote
          imperfeito e já velho, para reconhecer a voz de Deus — o
          chamado divino às vezes chega através de mentores que, mesmo
          falhos, ainda têm sabedoria a oferecer.`),
        questions: [
          'Você já ouviu algo que pode ter sido o chamado de Deus, mas não reconheceu na hora?',
          'Que "Eli" em sua vida — mentor imperfeito, mas sábio — poderia ajudar você a discernir a voz de Deus?',
          'O que ajudaria você a estar mais atento a chamados sutis, não apenas espetaculares?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fala, Senhor, Porque o Teu Servo Ouve',
          text: t(`Senhor, ensina-me a responder como Samuel naquela
            noite: "fala, Senhor, porque o teu servo ouve." Antes de te
            apresentar a minha lista de planos, quero silenciar o
            coração para escutar a tua voz. Amém.`),
        },
        meditation: {
          prompt: t(`Em 1 Samuel 3:9-10, a oração madura começa pela
            escuta. Deus fala com quem se coloca disponível para ouvir e
            obedecer.`),
          questions: [
            'Você tem falado mais do que escutado nos seus momentos de oração?',
            'O que precisa ser silenciado hoje para que você ouça Deus com mais clareza?',
            'Como praticar essa escuta nesta segunda-feira?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ainda Não Conhecia o Senhor',
        text: t(`Senhor, o texto observa sobre o jovem Samuel: "ainda
          não conhecia o Senhor, nem lhe fora ainda revelada a palavra
          do Senhor." Uma admissão honesta de inexperiência, logo antes
          do primeiro chamado real. Ensina-me essa mesma humildade
          diante do que ainda não conheço de ti. Amém.`),
      },
      meditation: {
        prompt: t(`O texto não esconde a inexperiência de Samuel — ele
          precisou de três chamados e da orientação de Eli antes de
          reconhecer a voz de Deus. A falta de familiaridade inicial não
          o desqualificou para o chamado que viria a seguir.`),
        questions: [
          'Você já hesitou em confiar num chamado ou numa impressão espiritual por se sentir "inexperiente demais" para reconhecê-la com certeza?',
          'Quem, como Eli fez por Samuel, já ajudou você a reconhecer a voz de Deus quando ainda não sabia identificá-la sozinho?',
          'O que significaria admitir hoje, com a mesma honestidade do texto, uma área onde você "ainda não conhece" plenamente o Senhor?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nenhuma Palavra Sua Caiu em Terra',
          text: t(`Senhor, o texto diz que tu eras com Samuel e "nenhuma
            de todas as suas palavras deixaste cair em terra." Que a
            minha vida seja sustentada pela tua presença, e não por
            esforço vazio. Amém.`),
        },
        meditation: {
          prompt: t(`Em 1 Samuel 3:19, o peso das palavras de Samuel
            vinha da companhia de Deus ("o Senhor era com ele"). A
            fecundidade nasce da comunhão.`),
          questions: [
            'Onde você tem buscado resultados sem cultivar a companhia de Deus?',
            'Como a certeza de que o Senhor está com você muda a sua terça-feira?',
            'Pelo que você pode agradecer hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Tu Me Sondas e Me Conheces',
        text: t(`Senhor, o salmista declara: "tu me sondas, e me
          conheces... tal conhecimento é maravilhoso demais para mim."
          Não há canto da minha vida que escape ao teu conhecimento —
          nem meu sentar, nem meu levantar, nem os pensamentos que
          formulo de longe. Isso poderia me assustar, mas o salmo o
          celebra como maravilha. Ajuda-me a viver a partir dessa mesma
          certeza: totalmente conhecido, e ainda assim amado. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não trata o conhecimento total de Deus sobre
          nós como ameaça, mas como maravilha — "tal conhecimento é
          maravilhoso demais para mim" é celebração, não lamento.`),
        questions: [
          'Você vive o conhecimento de Deus sobre você mais como ameaça ou como consolo?',
          'Existe algo que você tenta esconder de Deus, sabendo racionalmente que é impossível?',
          'O que significaria orar hoje, sem reservas, sobre uma área específica da sua vida que você normalmente evita trazer diante de Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tecido no Oculto com Primor',
          text: t(`Senhor, no Salmo 139 louvo porque tu me teceste no
            ventre da minha mãe; fui feito de modo assombroso e
            maravilhoso. Cura a minha ingratidão com a minha própria
            história e corpo. Amém.`),
        },
        meditation: {
          prompt: t(`No Salmo 139:13-16, a nossa existência não é
            acidente: fomos desenhados com cuidado antes mesmo de
            nascermos.`),
          questions: [
            'Você costuma tratar a sua própria história com gratidão ou com comparação amarga?',
            'Como lembrar que Deus teceu os seus dias traz paz para esta quarta-feira?',
            'Quem hoje precisa ouvir que a vida dela tem valor diante de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Tesouro em Vasos de Barro',
        text: t(`Senhor, Paulo escreve que "temos este tesouro em vasos
          de barro, para que a excelência do poder seja de Deus, e não
          da nossa parte." A fragilidade não é vergonha a esconder, mas
          contexto que revela de onde vem o verdadeiro poder. "Em tudo
          somos atribulados, mas não angustiados." Ajuda-me a parar de
          esconder minha fragilidade como se ela contradissesse minha
          fé, e a deixar que ela, ao contrário, revele a ti. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem do "vaso de barro" era comum na Antiguidade
          para descrever algo comum e frágil — Paulo escolhe
          deliberadamente essa imagem humilde para descrever onde Deus
          escolhe guardar seu maior tesouro.`),
        questions: [
          'Você tenta esconder sua fragilidade, achando que ela enfraquece seu testemunho de fé?',
          'Que "vaso de barro" — limitação real sua — poderia, se você parasse de escondê-la, revelar mais claramente o poder de Deus?',
          'Como Paulo descreve estar "atribulado, mas não angustiado" — você distingue essas duas coisas na sua própria vida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Pregamos a Nós Mesmos',
          text: t(`Senhor, Paulo escreve: "não nos pregamos a nós mesmos,
            mas a Cristo Jesus, o Senhor; e nós mesmos somos vossos
            servos por amor de Jesus." Livra-me de buscar palco para
            mim quando o centro pertence só a Cristo. Amém.`),
        },
        meditation: {
          prompt: t(`Em 2 Coríntios 4:5, o servo fiel não tenta
            impressionar ninguém com a própria imagem; ele aponta para
            Jesus como Senhor e serve por amor dele.`),
          questions: [
            'Em que momentos você percebe que está tentando promover a própria imagem em vez de apontar para Cristo?',
            'Como servir hoje alguém com discrição e alegria?',
            'O que muda na sua quinta-feira quando Cristo é o centro?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Sábado Foi Feito Para o Homem',
        text: t(`Senhor Jesus, quando os fariseus criticaram teus
          discípulos por colherem espigas no sábado, e depois te
          vigiaram para ver se curarias no sábado, respondeste com uma
          prioridade clara: a lei existe para servir as pessoas, não o
          contrário. Livra-me de qualquer religiosidade que valorize a
          regra mais do que a pessoa diante de mim, especialmente quando
          ela está precisando de cuidado urgente. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não abole o sábado — ele o reordena, colocando
          o cuidado humano acima da observância rígida da regra quando
          as duas entram em conflito real.`),
        questions: [
          'Você já aplicou uma "regra" — religiosa ou não — de forma tão rígida que ela feriu, em vez de servir, alguém que precisava de ajuda?',
          'Como você distingue entre observância genuína e legalismo que esquece o propósito original da regra?',
          'Que necessidade urgente diante de você hoje merece mais atenção do que a "regra" que talvez você esteja usando como desculpa para não agir?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'É Lícito Fazer o Bem',
          text: t(`Senhor Jesus, diante do homem da mão ressequida,
            perguntaste: "é lícito no sábado fazer bem, ou fazer mal?"
            Não deixes que a minha prudência vire desculpa para adiar o
            bem que posso fazer hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 3:4, omitir o bem quando podemos fazê-lo é
            escolher o mal. A compaixão de Jesus não espera um dia mais
            conveniente.`),
          questions: [
            'Que gesto de bondade você tem adiado esperando um momento mais confortável?',
            'Como responder hoje com prontidão a quem precisa de ajuda?',
            'Pelo que você pode agradecer nesta sexta-feira?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Perdoado e Enviado',
        text: t(`Senhor, esta semana trouxe o paralítico perdoado e
          curado, o chamado que Samuel só reconheceu depois de orientado
          por outro, o conhecimento total que tu tens de mim, e o
          tesouro guardado em vasos frágeis. Termino pedindo a mesma
          disposição de Samuel — "fala, Senhor, porque o teu servo ouve"
          — confiando que, como o paralítico, sou primeiro perdoado, e
          só depois levantado. Amém.`),
      },
      meditation: {
        prompt: t(`Do paralítico perdoado ao chamado de Samuel, a semana
          revelou o mesmo padrão: Deus age primeiro através de graça
          recebida, não de mérito demonstrado.`),
        questions: [
          'Qual dos temas desta semana — o perdão antes da cura, o chamado de Samuel, ou o tesouro em vasos de barro — mais tocou você?',
          'O que você quer levar desta semana sobre ouvir a voz de Deus com mais atenção?',
          'Como você quer entrar na próxima semana, sabendo-se plenamente conhecido e ainda assim amado?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Abatidos, Mas Não Destruídos',
          text: t(`Senhor, fecho esta semana com a esperança de 2
            Coríntios 4: "em tudo somos atribulados, mas não
            angustiados; perplexos, mas não desanimados; abatidos, mas
            não destruídos." Descanso na vida de Jesus em mim. Amém.`),
        },
        meditation: {
          prompt: t(`Em 2 Coríntios 4:8-9, a força cristã não é ser
            invencível, mas ser sustentado por Deus no meio da
            fragilidade.`),
          questions: [
            'O que você quer agradecer ao Senhor ao encerrar esta semana?',
            'Que cansaço você entrega agora antes do domingo?',
            'Como descansar hoje na graça que sustenta você?',
          ],
        },
      },
    },
  },
];

// Próprio 5 — 1 Samuel 8:4-11, (12-15), 16-20 · Salmo 138 · 2 Coríntios 4:13-5:1 · Marcos 3:20-35
const proper5: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Quem É Minha Mãe e Meus Irmãos?',
        text: t(`Senhor Jesus, quando tua família veio te buscar,
          preocupada, olhaste para os que estavam sentados ao teu redor e
          disseste: "Eis aqui minha mãe e meus irmãos! Pois aquele que
          fizer a vontade de Deus, esse é meu irmão." Redefiniste
          família não pela biologia, mas pela obediência compartilhada.
          Ajuda-me a valorizar essa família espiritual — a comunidade de
          fé que também busca fazer tua vontade — com a mesma seriedade
          que valorizo laços de sangue. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não rejeita sua família biológica — ele amplia
          a definição de família para incluir todos os que compartilham
          obediência a Deus, um convite radical à comunidade de fé.`),
        questions: [
          'Você valoriza sua "família espiritual" — comunidade de fé — com a mesma seriedade que valoriza laços de sangue?',
          'O que significa, para você, ser considerado "irmão" ou "irmã" de Jesus por fazer a vontade de Deus?',
          'Quem, na sua comunidade de fé, você poderia tratar mais como família?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sentados ao Redor de Jesus',
          text: t(`Senhor Jesus, chamaste de família aqueles que
            estavam "assentados ao redor" de ti, ouvindo e fazendo a
            vontade do Pai. Dá-me um lugar perto de ti neste domingo,
            com o coração atento para obedecer. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 3:34-35, a proximidade de Cristo cria uma
            nova comunhão: quem se senta para ouvir e praticar a Palavra
            entra na casa de Deus.`),
          questions: [
            'Você tem se sentado com calma aos pés de Jesus ou só passa correndo?',
            'Como cuidar melhor dos irmãos que caminham com você na fé?',
            'Que passo simples de obediência você pode dar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Dá-nos um Rei',
        text: t(`Senhor, os anciãos de Israel pediram a Samuel: "Constitui-nos,
          pois, agora um rei para nos julgar, como o têm todas as
          nações." E tu disseste a Samuel: "não é a ti que têm
          rejeitado, porém a mim." O desejo de ser "como todo mundo" às
          vezes esconde uma rejeição mais profunda da tua liderança
          direta sobre mim. Examina onde busco autoridades humanas para
          substituir a confiança que deveria depositar em ti. Amém.`),
      },
      meditation: {
        prompt: t(`O pedido de Israel não era, em si, absurdo — outras
          nações realmente tinham reis — mas Deus o interpreta como
          sintoma de algo mais profundo: preferir estruturas visíveis a
          confiar na sua liderança direta.`),
        questions: [
          'Que "rei" — estrutura, autoridade humana, sistema — você tem buscado para substituir a confiança direta em Deus?',
          'Você já desejou "ser como todo mundo" de um jeito que, olhando bem, era uma forma de rejeitar o caminho específico que Deus tinha para você?',
          'Como você distingue entre buscar sabedoria/estrutura legítima e rejeitar a liderança direta de Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ouve a Voz do Povo',
          text: t(`Senhor, mesmo sabendo que o pedido do povo era
            equivocado, tu ouviste a voz deles e continuaste conduzindo
            a história. Obrigado porque não nos abandonas quando
            insistimos em caminhos difíceis. Amém.`),
        },
        meditation: {
          prompt: t(`Em 1 Samuel 8:7-9, Deus respeita a liberdade humana
            sem abrir mão da sua soberania: mesmo nossos erros não
            impedem que ele continue escrevendo a redenção.`),
          questions: [
            'Em que escolha passada você percebeu que Deus continuou cuidando de você mesmo quando você teimou?',
            'Como entregar hoje a sua teimosia nas mãos do Senhor?',
            'Que direção de Deus você precisa ouvir nesta segunda-feira?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Modo de Agir do Rei',
        text: t(`Senhor, através de Samuel avisaste com detalhes o custo
          real de ter um rei humano — filhos recrutados, terras
          tomadas, o povo reduzido a servos. "Mas o povo não quis ouvir
          a voz de Samuel." Reconheço que às vezes também escolho o que
          quero, mesmo depois de ser avisado honestamente do custo.
          Ensina-me a ouvir os alertas que envias, mesmo quando já
          decidi o que quero fazer. Amém.`),
      },
      meditation: {
        prompt: t(`Deus não impede a escolha do povo — permite que
          experimentem as consequências que ele mesmo havia detalhado
          de antemão, um padrão que se repete em muitas decisões
          humanas.`),
        questions: [
          'Existe uma decisão em que você foi honestamente avisado do custo e escolheu seguir em frente mesmo assim?',
          'Como você reage quando Deus, através de outros ou da sua própria consciência, avisa sobre o custo de uma escolha que você já decidiu fazer?',
          'O que ajudaria você a ouvir esses alertas antes, não apenas depois de já ter decidido?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos os Reis da Terra Te Louvarão',
          text: t(`Senhor, o Salmo 138 canta que "todos os reis da terra
            te louvarão, ó Senhor, quando ouvirem as palavras da tua
            boca." Nenhum poder humano é maior do que a tua Palavra.
            Firma a minha confiança em ti hoje. Amém.`),
        },
        meditation: {
          prompt: t(`No Salmo 138:4, a Palavra de Deus tem autoridade
            acima de qualquer trono terreno. Quem confia nela não
            precisa temer os poderes passageiros.`),
          questions: [
            'Que notícia ou poder humano tem tirado a sua paz esta semana?',
            'Como lembrar da soberania da Palavra de Deus muda a sua terça-feira?',
            'Pelo que você pode louvar ao Senhor hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Alentaste-me, Fortalecendo a Minha Alma',
        text: t(`Senhor, o salmista testemunha: "No dia em que eu clamei,
          atendeste-me; alentaste-me, fortalecendo a minha alma." E
          acrescenta algo notável: "Ainda que o Senhor é excelso,
          contudo atenta para o humilde." A tua grandeza não te afasta
          de mim — te aproxima de quem se humilha diante de ti. Que eu
          clame com essa mesma confiança, sabendo que serei atendido, não
          ignorado por parecer pequeno demais. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo une, sem tensão, a excelsitude de Deus e sua
          atenção ao humilde — a grandeza divina não é medida por
          distância dos pequenos, mas pela disposição de se aproximar
          deles.`),
        questions: [
          'Você já se sentiu "pequeno demais" para que Deus prestasse atenção genuína à sua situação?',
          'O que significa para você que "o Senhor é excelso" e ainda assim "atenta para o humilde" — sem contradição?',
          'Que clamor você precisa trazer hoje, confiante de que será atendido e não ignorado?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Atentando para o Que Se Vê',
          text: t(`Senhor, Paulo ensina em 2 Coríntios 4 a não atentarmos
            para as coisas que se veem, mas para as que não se veem,
            pois as que se veem são temporais e as que não se veem são
            eternas. Educa o meu olhar hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Em 2 Coríntios 4:18, a fé não nega o que é visível,
            mas recusa dar a ele o peso final. O que sustenta a alma é
            eterno.`),
          questions: [
            'O que está visível hoje que tem ocupado espaço demais na sua mente?',
            'Como treinar o olhar para o que é eterno nesta quarta-feira?',
            'Que verdade invisível de Deus sustenta você agora?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Desfalecemos',
        text: t(`Senhor, Paulo escreve, mesmo em meio a dificuldades
          reais: "não desfalecemos... ainda que o nosso homem exterior
          se corrompa, o interior, contudo, se renova de dia em dia." A
          deterioração física ou circunstancial não precisa corresponder
          a deterioração espiritual. Renova, hoje, o meu homem interior,
          mesmo que as circunstâncias externas pareçam se desgastar.
          Amém.`),
      },
      meditation: {
        prompt: t(`Paulo distingue claramente entre o desgaste externo,
          real e inevitável, e a renovação interna, que ele descreve como
          processo ativo e contínuo — "de dia em dia" — não dependente
          das circunstâncias externas.`),
        questions: [
          'Você sente que seu "homem interior" está se renovando, mesmo que as circunstâncias externas estejam desgastantes?',
          'O que ajudaria você a cultivar essa renovação interna diária, independentemente do que acontece fora?',
          'Que peso momentâneo você está carregando que, à luz da eternidade, Paulo chamaria de "leve"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Temos de Deus Um Edifício Eterno',
          text: t(`Senhor, se a nossa casa terrestre deste tabernáculo
            se desfizer, "temos de Deus um edifício, uma casa não feita
            por mãos, eterna, nos céus." Descanso nessa morada segura
            que não desaba. Amém.`),
        },
        meditation: {
          prompt: t(`Em 2 Coríntios 5:1, a fragilidade do nosso corpo e
            da vida presente não tem a última palavra: Deus já preparou
            uma casa eterna.`),
          questions: [
            'Como a certeza de uma morada eterna acalma o medo do envelhecimento ou das perdas?',
            'O que você precisa entregar a Deus nesta quinta-feira?',
            'Pelo que você pode agradecer hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Reino Dividido Contra Si Mesmo',
        text: t(`Senhor Jesus, diante da acusação de que expulsavas
          demônios pelo poder do próprio Satanás, respondeste com
          lógica simples: "se um reino se dividir contra si mesmo, tal
          reino não pode subsistir." A verdade tem coerência interna; a
          mentira, cedo ou tarde, se contradiz. Ajuda-me a viver com
          essa mesma coerência — que minhas ações e palavras não se
          dividam contra si mesmas. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus responde a uma acusação absurda não com raiva,
          mas com lógica clara — a verdade não precisa de defesa
          emocional exagerada quando pode simplesmente expor a
          incoerência da acusação.`),
        questions: [
          'Existe alguma área da sua vida — pública ou privada — onde você percebe uma divisão interna, incoerência entre o que diz e o que faz?',
          'Como Jesus responde a acusações injustas nesta passagem — o que isso ensina sobre como você pode responder às suas próprias?',
          'O que significaria, hoje, buscar mais coerência entre suas palavras e suas ações?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Amarrar Primeiro o Valente',
          text: t(`Senhor Jesus, tu entraste na casa do valente, o
            amarraste e nos libertaste do domínio das trevas. Obrigado
            porque a tua vitória é mais forte do que qualquer corrente
            que me prendia. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 3:27, Jesus anuncia que o reino das trevas
            já foi invadido por alguém mais forte. A nossa liberdade é
            conquista dele.`),
          questions: [
            'Em que área você ainda vive como se estivesse preso, esquecendo que Cristo já venceu?',
            'Como caminhar nesta sexta-feira na liberdade que Jesus conquistou?',
            'Pelo que você pode louvar ao Senhor hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Família de Deus, Alma Fortalecida',
        text: t(`Senhor, esta semana trouxe a família redefinida por
          obediência, o pedido de um rei que escondia rejeição mais
          profunda, e a alma fortalecida pelo clamor sincero. Termino
          pedindo: que eu pertença, com seriedade, à tua família
          espiritual, e que minha alma seja renovada de dia em dia,
          mesmo quando o exterior se desgasta. Amém.`),
      },
      meditation: {
        prompt: t(`Da família redefinida por Jesus ao rei pedido por
          Israel, a semana revelou o mesmo tema: onde realmente
          colocamos nossa confiança e pertencimento — em Deus ou em
          substitutos visíveis.`),
        questions: [
          'Qual dos temas desta semana — a família espiritual, o pedido de um rei, ou a renovação interior — mais tocou você?',
          'Que "rei" substituto você quer soltar, confiando mais diretamente em Deus?',
          'Como você quer viver a próxima semana como parte da família de Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Aperfeiçoará o Que Me Diz Respeito',
          text: t(`Senhor, fecho esta semana com a confiança do Salmo
            138:8: "o Senhor aperfeiçoará o que me toca; a tua
            benignidade, ó Senhor, dura para sempre; não desampares as
            obras das tuas mãos." Amém.`),
        },
        meditation: {
          prompt: t(`No Salmo 138:8, não precisamos terminar tudo
            sozinhos: Deus mesmo completa a obra que começou em nós.`),
          questions: [
            'O que você quer agradecer ao Senhor ao encerrar esta semana?',
            'Que obra inacabada na sua vida você entrega hoje nas mãos de Deus?',
            'Como entrar no domingo em paz?',
          ],
        },
      },
    },
  },
];

// Próprio 6 — 1 Samuel 15:34-16:13 · Salmo 20 · 2 Coríntios 5:6-17 · Marcos 4:26-34
const proper6: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'O Grão de Mostarda',
        text: t(`Senhor Jesus, comparaste o Reino de Deus a um grão de
          mostarda — "a menor de todas as sementes" que, uma vez
          semeada, "cresce e faz-se a maior de todas as hortaliças."
          Não me deixes desprezar os pequenos começos, os passos
          aparentemente insignificantes de fé e obediência, só porque
          não parecem grandes o suficiente ainda. Ensina-me a confiar no
          crescimento que só tu podes dar. Amém.`),
      },
      meditation: {
        prompt: t(`A parábola não celebra a semente por seu tamanho
          inicial, mas pelo que ela se torna — o valor está no potencial
          de crescimento, não na aparência do começo.`),
        questions: [
          'Que "grão de mostarda" — início pequeno e despretensioso — você tem desprezado por não parecer significativo?',
          'Você tende a medir o valor de algo pelo tamanho inicial, ou consegue confiar no crescimento que ainda não vê?',
          'Que pequena semente de fé ou obediência você poderia plantar hoje, confiando no crescimento futuro?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aves do Céu Fazem Ninhos à Sua Sombra',
          text: t(`Senhor Jesus, o grão de mostarda cresce tanto que as
            aves do céu vêm fazer ninhos à sua sombra. Faz da minha
            vida um lugar de abrigo e descanso para quem precisa neste
            domingo. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 4:32, o crescimento do Reino não é para
            exibição pessoal, mas para gerar sombra e acolhimento para
            os outros.`),
          questions: [
            'A sua fé tem gerado abrigo e descanso para as pessoas ao seu redor?',
            'Quem hoje precisa encontrar um espaço seguro na sua companhia?',
            'Como servir com mansidão neste domingo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Arrependo-me de Haver Posto a Saul',
        text: t(`Senhor, depois da desobediência de Saul, disseste:
          "Arrependo-me de haver posto a Saul como rei." Não é
          mudança caprichosa da tua parte, mas resposta séria à
          infidelidade repetida de quem foi escolhido para liderar.
          Examina minha própria fidelidade nas responsabilidades que me
          confiaste — que eu não tome a tua paciência como garantia de
          que a desobediência não tem consequência. Amém.`),
      },
      meditation: {
        prompt: t(`O "arrependimento" de Deus aqui não é sobre um erro
          seu, mas sobre a resposta divina a uma escolha humana que
          deu errado — a linguagem antropomórfica comunica seriedade
          real diante da infidelidade.`),
        questions: [
          'Existe alguma responsabilidade que Deus confiou a você onde a fidelidade tem sido inconsistente?',
          'Como você reage quando percebe que suas próprias escolhas trouxeram consequências sérias?',
          'O que ajudaria você a levar mais a sério a confiança que Deus deposita em você?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Até Quando Terás Pena de Saul?',
          text: t(`Senhor, perguntaste a Samuel: "até quando terás pena
            de Saul, havendo-o eu rejeitado?" Dá-me lucidez para fechar
            os ciclos que tu mesmo já encerraste e caminhar para o que
            estás preparando hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Em 1 Samuel 16:1, até o luto legítimo por um
            fracasso pode virar paralisia se nos impedir de ouvir o novo
            chamado de Deus.`),
          questions: [
            'Que ciclo antigo você ainda está lamentando em vez de seguir em frente?',
            'O que Deus está convidando você a enxergar nesta segunda-feira?',
            'Como entregar o passado ao Senhor hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Senhor Olha o Coração',
        text: t(`Senhor, quando Samuel via os filhos de Jessé, um por
          um, esperando encontrar o rei entre os mais impressionantes,
          tu o corrigiste: "o Senhor não vê como vê o homem, pois o
          homem vê o que está diante dos olhos, porém o Senhor olha
          para o coração." Davi, o mais novo, esquecido nos campos com
          as ovelhas, foi o escolhido. Ensina-me a julgar como tu julgas
          — pelo coração, não pela aparência externa. Amém.`),
      },
      meditation: {
        prompt: t(`Até Samuel, homem de Deus experiente, precisou ser
          corrigido nessa avaliação — o instinto humano de julgar pela
          aparência é tão forte que até profetas o carregam sem
          perceber.`),
        questions: [
          'Você já subestimou alguém — ou foi subestimado — por não ter a aparência "certa" de liderança ou capacidade?',
          'O que significaria, na prática, avaliar pessoas pelo coração, não pela aparência externa?',
          'Davi estava "esquecido nos campos" quando foi escolhido — que "campo esquecido" da sua própria vida pode estar mais próximo do chamado de Deus do que você imagina?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Espírito Se Apoderou de Davi',
          text: t(`Senhor, diante dos irmãos, Samuel ungiu Davi e "o
            Espírito do Senhor se apoderou de Davi desde aquele dia em
            diante." Obrigado porque a tua capacitação acompanha quem tu
            chamas, mesmo antes de qualquer reconhecimento público.
            Amém.`),
        },
        meditation: {
          prompt: t(`Em 1 Samuel 16:13, Davi voltou para as ovelhas após
            a unção, mas já não estava sozinho. O Espírito prepara em
            silêncio quem vai servir em público.`),
          questions: [
            'Você tem valorizado o tempo de preparo discreto antes de qualquer visibilidade?',
            'Como depender do Espírito nas tarefas simples desta terça-feira?',
            'Pelo que você pode agradecer hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Uns Confiam em Carros',
        text: t(`Senhor, o salmo declara: "Uns confiam em carros e
          outros em cavalos, mas nós faremos menção do nome do Senhor
          nosso Deus." Reconheço meus próprios "carros e cavalos" —
          recursos, planos, garantias humanas em que deposito confiança
          antes de recorrer a ti. Que eu não os rejeite como inúteis,
          mas que reordene onde realmente coloco minha confiança final.
          Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não condena ter recursos (carros, cavalos
          eram reais e úteis) — condena onde se coloca a confiança
          final, especialmente em tempos de angústia.`),
        questions: [
          'Quais são os "carros e cavalos" da sua vida — recursos legítimos que, no entanto, você trata como fonte final de segurança?',
          'Como você distingue entre usar recursos sabiamente e confiar neles em vez de em Deus?',
          'O que significaria, hoje, fazer "menção do nome do Senhor" antes de recorrer aos seus próprios recursos?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Te Ouça no Dia da Angústia',
          text: t(`Senhor, o Salmo 20 começa como uma bênção comunitária:
            "o Senhor te ouça no dia da angústia; o nome do Deus de
            Jacó te proteja." Ensina-me a abençoar e sustentar em oração
            quem hoje enfrenta batalhas difíceis. Amém.`),
        },
        meditation: {
          prompt: t(`No Salmo 20:1-2, a igreja ora antes da batalha. A
            intercessão mútua é um dos maiores presentes que podemos
            oferecer uns aos outros.`),
          questions: [
            'Por quem você pode orar hoje pedindo proteção no dia da angústia?',
            'Como você pode ser apoio prático para alguém nesta quarta-feira?',
            'Que conforto traz saber que outros também oram por você?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Nova Criatura',
        text: t(`Senhor, Paulo declara: "se alguém está em Cristo, nova
          criatura é; as coisas velhas já passaram; eis que tudo se fez
          novo." Não é melhoria gradual apenas, mas identidade
          radicalmente nova. "O amor de Cristo nos constrange" — não
          obrigação externa, mas amor que move de dentro. Ajuda-me a
          viver, de fato, como essa nova criatura, não presa às
          "coisas velhas" que já deveriam ter passado. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não descreve um processo lento de reforma
          gradual, mas uma transformação de identidade — "nova
          criatura" — que já aconteceu em Cristo, mesmo que a
          experiência plena ainda esteja em desenvolvimento.`),
        questions: [
          'Que "coisa velha" você ainda carrega, mesmo sabendo que, em Cristo, já deveria ter passado?',
          'O que significa, na prática, ser motivado pelo "amor de Cristo que constrange", em vez de obrigação religiosa externa?',
          'Como você viveria diferente hoje se realmente se visse como "nova criatura", não como versão levemente melhorada da antiga?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Andamos por Fé, e Não por Vista',
          text: t(`Senhor, Paulo afirma em 2 Coríntios 5: "andamos por
            fé, e não por vista." Quando o caminho à frente ainda está
            nebuloso, firma os meus passos na confiança do teu caráter.
            Amém.`),
        },
        meditation: {
          prompt: t(`Em 2 Coríntios 5:7, a fé não é fechar os olhos para
            a realidade; é caminhar guiado por quem Deus é, mesmo sem
            enxergar todas as curvas da estrada.`),
          questions: [
            'Em que situação atual você precisa dar um passo por fé sem ver tudo ainda?',
            'O que costuma paralisar você quando falta clareza imediata?',
            'Como confiar hoje na direção de Deus nesta quinta-feira?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Terra Por Si Mesma Produz Fruto',
        text: t(`Senhor Jesus, disseste que o Reino de Deus é "como se um
          homem lançasse semente à terra, e dormisse... a terra por si
          mesma produz fruto." O crescimento acontece mesmo quando o
          agricultor não entende exatamente como. Ajuda-me a confiar
          nesse mesmo mistério — que muito do que semeio em fé continua
          crescendo mesmo quando não vejo, não entendo, ou não estou
          vigiando de perto. Amém.`),
      },
      meditation: {
        prompt: t(`A parábola destaca a passividade relativa do
          agricultor — "dormisse e se levantasse... sem ele saber como"
          — o crescimento não depende do controle constante, mas de um
          processo que a própria terra sustenta.`),
        questions: [
          'Você tende a querer controlar de perto tudo que "semeia" — relacionamentos, projetos, orações — ou consegue confiar no crescimento que acontece sem sua supervisão constante?',
          'Que semente você plantou há tempos e ainda não viu o fruto completo, mas pode confiar que está crescendo?',
          'O que significaria, hoje, "dormir e levantar" com mais confiança sobre algo que você já entregou a Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Morreu por Todos',
          text: t(`Senhor Jesus, tu morreste por todos, "para que os que
            vivem não vivam mais para si, mas para aquele que por eles
            morreu e ressuscitou." Tira-me do centro da minha própria
            história nesta sexta-feira. Amém.`),
        },
        meditation: {
          prompt: t(`Em 2 Coríntios 5:15, a cruz não apenas nos perdoa;
            ela reorienta o propósito da vida inteira para Cristo.`),
          questions: [
            'Em que área você ainda tem vivido apenas para si mesmo?',
            'Como viver hoje para aquele que morreu e ressuscitou por você?',
            'Pelo que você pode agradecer nesta sexta-feira?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Coração Novo, Semente Crescendo',
        text: t(`Senhor, esta semana trouxe o pequeno grão de mostarda, o
          coração que só tu vês de verdade, os "carros e cavalos" em que
          confio erradamente, e a certeza de ser nova criatura em
          Cristo. Termino pedindo que eu confie no crescimento que só tu
          podes dar — nas pequenas sementes, no coração escolhido por
          ti, na transformação já operada em mim. Amém.`),
      },
      meditation: {
        prompt: t(`Do grão de mostarda à nova criatura, a semana revelou
          o mesmo padrão: Deus trabalha através de começos pequenos e
          escolhas inesperadas, com resultados que excedem toda
          expectativa inicial.`),
        questions: [
          'Qual dos temas desta semana — o grão de mostarda, o coração escolhido por Deus, ou a nova criatura — mais representa onde você está agora?',
          'Que "carro e cavalo" você quer soltar, confiando mais no nome do Senhor?',
          'Como você quer entrar na próxima semana, confiando no crescimento que Deus sustenta mesmo sem seu controle total?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Colheita Chegou',
          text: t(`Senhor Jesus, fecho esta semana lembrando da parábola:
            quando o fruto amadurece, "logo se lhe mete a foice, porque
            é chegada a ceifa." Confio que o teu tempo é perfeito e
            descanso em ti hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 4:29, Deus não esquece nenhuma semente
            lançada em fé; cada uma tem a sua hora certa de colheita.`),
          questions: [
            'O que você quer agradecer ao Senhor ao encerrar esta semana?',
            'Que espera você entrega hoje nas mãos de Deus?',
            'Como entrar no domingo em paz?',
          ],
        },
      },
    },
  },
];

// Próprio 7 — 1 Samuel 17:(1a, 4-11, 19-23), 32-49 · Salmo 9:9-20 · 2 Coríntios 6:1-13 · Marcos 4:35-41
const proper7: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Quem É Este?',
        text: t(`Senhor Jesus, durante a tempestade que ameaçava afundar
          o barco, dormias na popa — e quando te despertaram, repreendeste
          o vento e o mar, que imediatamente se aquietaram. Os discípulos,
          mais espantados com o milagre do que com a tempestade,
          perguntaram: "Quem, porventura, é este, que até o vento e o mar
          lhe obedecem?" Que essa mesma pergunta me leve, hoje, a um
          assombro renovado diante de quem realmente és. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus dormia durante a tempestade não por indiferença,
          mas por confiança total — sua repreensão ao vento e ao mar veio
          de autoridade calma, não de pânico compartilhado.`),
        questions: [
          'Você já viveu uma "tempestade" em que Jesus parecia estar "dormindo", ausente, enquanto você entrava em pânico?',
          'O que significaria enfrentar uma dificuldade atual com a mesma calma confiante de Jesus, em vez de pânico?',
          'A pergunta dos discípulos — "quem é este?" — ainda produz assombro genuíno em você, ou já se tornou resposta automática?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Cala-te, Aquieta-te',
          text: t(`Senhor Jesus, no meio da fúria do vento, tu ordenaste
            ao mar: "cala-te, aquieta-te!" — e fez-se grande bonança.
            Fala essa mesma palavra serena às tempestades que agitam o
            meu coração neste domingo. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 4:39, Jesus não negocia com o caos; ele
            ordena paz. A mesma voz que acalma o mar pode aquietar a
            nossa ansiedade.`),
          questions: [
            'Que vento interior precisa ouvir hoje o "aquieta-te" de Jesus?',
            'Como você pode descansar na autoridade de Cristo neste domingo?',
            'Pelo que você pode agradecer ao Senhor hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Um Campeão Chamado Golias',
        text: t(`Senhor, Golias desafiava as fileiras de Israel dia após
          dia, e "todo o Israel" se desalentou e temeu diante dele.
          Reconheço meus próprios "Golias" — problemas que parecem
          gigantescos demais, que fazem meu coração desanimar antes
          mesmo de tentar enfrentá-los. Ajuda-me a não medir o desafio
          apenas pelo seu tamanho, mas também pelo tamanho de quem está
          comigo. Amém.`),
      },
      meditation: {
        prompt: t(`O texto enfatiza o tamanho e o equipamento
          impressionante de Golias antes de qualquer coisa — a narrativa
          quer que você sinta o mesmo desânimo que Israel sentiu, antes
          de introduzir Davi.`),
        questions: [
          'Que "Golias" você enfrenta hoje que tem paralisado sua coragem, como paralisou todo o exército de Israel?',
          'Você tende a medir desafios apenas pelo tamanho deles, esquecendo de medir também o tamanho de Deus?',
          'O que ajudaria você a enfrentar esse desafio com coragem renovada?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Batalha É do Senhor',
          text: t(`Senhor, Davi declarou diante do gigante que "a
            batalha é do Senhor" e tu não salvas com espada nem com
            lança. Liberta-me de tentar vencer com armas humanas o que
            só a tua graça pode resolver. Amém.`),
        },
        meditation: {
          prompt: t(`Em 1 Samuel 17:47, a vitória não pertence ao mais
            equipado, mas ao Deus que entra na peleja pelo seu povo.`),
          questions: [
            'Que batalha desta segunda-feira você precisa entregar explicitamente ao Senhor?',
            'Onde você tem confiado mais na própria força do que no nome do Senhor?',
            'Como dar o próximo passo com humildade hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Davi Se Ofereceu',
        text: t(`Senhor, enquanto exércitos experientes tremiam, um
          jovem pastor, ainda cuidando de ovelhas, se ofereceu para
          enfrentar o gigante — não por arrogância, mas por já ter
          experimentado tua fidelidade protegendo o rebanho de leões e
          ursos. A coragem de Davi nasceu de história real com você, não
          de confiança vazia em si mesmo. Ajuda-me a lembrar das minhas
          próprias histórias de fidelidade tua antes de enfrentar o
          próximo desafio grande. Amém.`),
      },
      meditation: {
        prompt: t(`Davi não inventou coragem do nada — ele a construiu
          através de experiências menores e privadas (o leão, o urso)
          que ninguém mais testemunhou, mas que fortaleceram sua
          confiança para o desafio público.`),
        questions: [
          'Que "leão e urso" — vitórias privadas, não testemunhadas por ninguém — você já enfrentou com a ajuda de Deus, e que poderiam fortalecer sua fé agora?',
          'Você valoriza suas próprias histórias pequenas de fidelidade de Deus, ou só reconhece os grandes milagres visíveis?',
          'Como lembrar dessas histórias privadas poderia mudar sua coragem diante do desafio atual?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Posso Andar com Armadura Emprestada',
          text: t(`Senhor, ao vestir a armadura pesada de Saul, Davi
            reconheceu: "não posso andar com isto, pois nunca o usei."
            Livra-me de imitar o estilo dos outros e dá-me paz para
            servir com o que tu mesmo puseste nas minhas mãos. Amém.`),
        },
        meditation: {
          prompt: t(`Em 1 Samuel 17:39, Deus não precisa que vistamos a
            armadura de ninguém; ele usa a funda e as pedras que já
            sabemos manejar na nossa própria história.`),
          questions: [
            'Que "armadura emprestada" — comparação ou padrão alheio — está pesando sobre você hoje?',
            'Que dom simples e seu Deus quer usar nesta terça-feira?',
            'Como aceitar com gratidão o jeito como Deus formou você?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Abandonas Aqueles Que Te Buscam',
        text: t(`Senhor, o salmista declara: "tu, Senhor, não abandonas
        aqueles que te buscam." E acrescenta: "o necessitado não será
        esquecido para sempre, nem a esperança dos pobres será
        frustrada perpetuamente." Em meio a lutas que parecem
        arrastadas, quero me agarrar a essa promessa — não de alívio
        imediato garantido, mas de que não serei esquecido enquanto
        busco a ti. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não promete ausência de opressão — reconhece
        "aflitos" e "necessitados" reais — mas insiste que Deus não os
        abandona nem esquece, mesmo quando a espera é longa.`),
        questions: [
          'Você já sentiu que sua esperança estava sendo "frustrada perpetuamente"? Como este salmo responde a esse sentimento?',
          'O que significa, para você, "buscar" a Deus de forma ativa, não apenas esperar passivamente?',
          'Que necessidade você pode trazer hoje, confiando que não será esquecida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Refúgio Para o Oprimido',
          text: t(
            `Senhor, o mesmo salmo te chama de "alto refúgio para o oprimido, refúgio nas horas de tribulação". Quando a pressão aperta de todos os lados, quero correr para esse lugar alto onde o medo não tem a última palavra. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Um refúgio alto oferece perspectiva e proteção acima da enxurrada imediata; buscar a Deus muda a altura de onde olhamos a crise.`,
          ),
          questions: [
            'De que tribulação específica você precisa de um "refúgio alto" hoje?',
            'Como a oração muda sua perspectiva sobre o problema, mesmo antes de ele ser resolvido?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Eis Aqui Agora o Dia da Salvação',
        text: t(`Senhor, Paulo exorta: "não recebais a graça de Deus em
        vão... eis aqui agora o tempo aceitável, eis aqui agora o dia
        da salvação." Há urgência genuína nesse convite — não amanhã,
        não quando for mais conveniente, mas hoje. Examina se tenho
        adiado alguma resposta à tua graça, tratando-a como algo
        disponível para sempre, sem urgência real. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo cita profecia antiga para enfatizar que o
        "tempo aceitável" já chegou — não é promessa futura, mas
        realidade presente que exige resposta imediata, não adiamento
        indefinido.`),
        questions: [
          'Que resposta à graça de Deus você tem adiado, tratando-a como se estivesse sempre disponível "para depois"?',
          'O que significaria, hoje, tratar este dia especificamente como "o dia da salvação" — não genérico, mas específico e urgente?',
          'Como você "recebe a graça de Deus em vão" — sem deixar que ela produza mudança real?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Coração Alargado na Comunhão',
          text: t(
            `Senhor, logo depois de falar do tempo aceitável, Paulo abre o coração aos coríntios: "a nossa boca se abriu para vós, ó coríntios, o nosso coração se alargou". Dá-me um coração alargado para amar sem reservas, mesmo quando há tensão ou distância. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A graça recebida no presente não fica só entre Deus e o indivíduo; ela alarga o coração para acolher os outros sem estreiteza.`,
          ),
          questions: [
            'Onde seu coração tem estado estreito ou fechado para alguém próximo?',
            'Que gesto concreto pode alargar sua comunhão com a igreja ou família hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Por Que Sois Assim Tímidos?',
        text: t(`Senhor Jesus, depois de acalmar a tempestade, perguntaste
        aos discípulos: "Por que sois assim tímidos? Ainda não tendes
        fé?" A pergunta não foi retórica de condenação, mas convite a
        crescer. Reconheço meus próprios momentos de medo diante de
        circunstâncias que, olhando para trás, mostravam que estavas
        presente o tempo todo. Fortalece minha fé para as próximas
        tempestades. Amém.`),
      },
      meditation: {
        prompt: t(`A pergunta de Jesus vem depois de já ter acalmado a
        tempestade — não é repreensão distante, mas conversa próxima
        com quem acabou de testemunhar seu poder, convidando à fé
        maior daqui em diante.`),
        questions: [
          'Olhando para trás, em que "tempestade" passada você percebe agora que Jesus estava presente, mesmo parecendo ausente?',
          'O que ajudaria sua fé a crescer diante da próxima dificuldade, em vez de recair no mesmo medo de sempre?',
          'Como você distingue entre precaução sensata e "timidez" de fé que Jesus questiona aqui?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quem É Este Que Até o Vento Ouve?',
          text: t(
            `Senhor Jesus, os discípulos terminaram a travessia perguntando uns aos outros: "Quem é este, que até o vento e o mar lhe obedecem?" Mantém vivo em mim esse espanto saudável diante da tua autoridade sobre o caos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A tempestade acalmada não só resolveu o perigo imediato, mas revelou quem estava no barco com eles.`,
          ),
          questions: [
            'O que mais te admira em Jesus quando você lê essa cena da travessia?',
            'Em que área caótica da sua vida você precisa lembrar hoje de quem está no barco?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Coragem Diante do Gigante',
        text: t(`Senhor, esta semana trouxe uma tempestade acalmada, um
        gigante enfrentado por um pastor jovem, e a certeza de que não
        abandonas quem te busca. Termino pedindo a mesma coragem de
        Davi diante do próximo "Golias" que eu enfrentar, e a mesma
        confiança dos discípulos depois da tempestade — sabendo,
        finalmente, quem realmente estás comigo. Amém.`),
      },
      meditation: {
        prompt: t(`Da tempestade acalmada ao gigante derrotado, a semana
        revelou o mesmo padrão: o que parece impossível ou aterrorizante
        se dissolve diante da presença e do poder de Deus.`),
        questions: [
          'Qual dos temas desta semana — a tempestade acalmada, a coragem de Davi, ou a urgência da graça — mais te desafiou?',
          'Que "Golias" você quer enfrentar com mais coragem na semana que vem?',
          'Como você quer viver, nos próximos dias, com a fé fortalecida por esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Armas Simples, Confiança Firme',
          text: t(
            `Senhor, Davi recusou a armadura pesada que não conhecia e foi ao encontro do gigante com o que já sabia usar, em teu nome. Ensina-me a não esperar condições ideais para obedecer, mas a confiar no teu poder com o que tenho hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A coragem cristã não nasce de equipamentos impressionantes, mas de fidelidade com os recursos simples que Deus já colocou em nossas mãos.`,
          ),
          questions: [
            'Que "armadura pesada" ou exigência irreal tem te impedido de agir?',
            'Qual recurso simples você já tem hoje para servir e obedecer na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 8 — 2 Samuel 1:1, 17-27 · Salmo 130 · 2 Coríntios 8:7-15 · Marcos 5:21-43
const proper8: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Tua Fé Te Salvou',
        text: t(`Senhor Jesus, uma mulher que sofria hemorragia havia
        doze anos tocou a orla do teu manto por trás, na multidão, e
        foi imediatamente curada. Quando a chamaste à frente, disseste:
        "Filha, a tua fé te salvou." Ela não precisou de fé perfeita
        ou articulada — apenas fé que se moveu em tua direção, mesmo
        escondida. Ensina-me essa mesma fé que age, mesmo tímida,
        mesmo escondida na multidão. Amém.`),
      },
      meditation: {
        prompt: t(`A mulher agiu por trás, sem ser vista, convencida de
        que o mínimo contato bastaria — Jesus não exigiu fé
        espetacular ou pública, apenas reconheceu a que já havia
        acontecido em silêncio.`),
        questions: [
          'Que "hemorragia" de longa data — física, emocional ou espiritual — você tem carregado em silêncio?',
          'A fé da mulher foi discreta, quase escondida. Isso te ajuda a entender que a fé não precisa ser pública para ser real?',
          'O que significaria, hoje, "tocar a orla do manto" de Jesus na sua situação atual?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vai em Paz e Fica Curada',
          text: t(
            `Senhor Jesus, não deixaste a mulher ir embora anônima na multidão; chamaste-a pelo nome de "filha" e a despediste em paz. Obrigado porque não apenas curas em segredo, mas restauras a dignidade diante de todos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Para alguém impura havia doze anos, ser chamada de "filha" em público devolveu não só a saúde física, mas o lugar na comunidade.`,
          ),
          questions: [
            'Em que área você precisa ouvir Jesus te chamar de "filha" ou "filho", devolvendo dignidade além da cura?',
            'Quem ao seu redor precisa ser acolhido de volta à comunhão, sem vergonha?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Como Caíram os Valorosos',
        text: t(`Senhor, ao saber da morte de Saul e Jônatas — inclusive
        Saul, que o perseguira por anos — Davi não celebrou, mas
        lamentou com sinceridade: "Como caíram os valorosos!" A
        capacidade de lamentar até quem nos feriu revela um coração
        maior do que a própria dor sofrida. Ensina-me essa mesma
        generosidade de luto, capaz de honrar o que havia de bom
        mesmo em relações difíceis. Amém.`),
      },
      meditation: {
        prompt: t(`Davi lamenta Saul, seu perseguidor, com a mesma
        sinceridade com que lamenta Jônatas, seu amigo mais próximo —
        um luto que não se limita a quem nos tratou bem.`),
        questions: [
          'Você conseguiria lamentar sinceramente a perda de alguém que te feriu, como Davi fez por Saul?',
          'O que ajudaria você a reconhecer o que havia de bom numa relação difícil, sem negar a dor que ela também causou?',
          'Existe algum luto — por uma pessoa ou por uma relação — que você ainda não permitiu a si mesmo sentir plenamente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não o Anuncieis em Gate',
          text: t(
            `Senhor, Davi pediu que a derrota de Israel não fosse celebrada nas ruas dos inimigos. Guarda meus lábios de expor ou celebrar a queda de outros, mesmo quando foram adversários meus. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O lamento de Davi protege a honra do povo de Deus, recusando transformar a tragédia alheia em espetáculo.`,
          ),
          questions: [
            'Você já sentiu tentação de comentar ou celebrar a falha de alguém que te incomodava?',
            'Como você pode proteger a dignidade de alguém hoje, mesmo em desacordo com essa pessoa?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Angustiado Estou por Ti',
        text: t(`Senhor, Davi chorou por Jônatas com palavras que ainda
        hoje comovem: "Angustiado estou por ti, meu irmão Jônatas;
        muito querido me eras!" A amizade profunda que compartilharam
        merecia esse luto público e sincero. Obrigado pelas amizades
        que já me deste, que valem lamento verdadeiro quando se vão.
        Ensina-me a valorizá-las enquanto ainda as tenho. Amém.`),
      },
      meditation: {
        prompt: t(`O lamento de Davi por Jônatas é um dos poucos
        registros bíblicos de amizade masculina profunda expressa
        abertamente — a Escritura não tem vergonha de descrever esse
        tipo de amor e perda.`),
        questions: [
          'Você tem amizades profundas o suficiente para merecer um lamento como o de Davi, se um dia se perderem?',
          'O que impede você de expressar, hoje, a gratidão que sente por uma amizade importante, antes de precisar lamentá-la?',
          'Como você pode investir, esta semana, numa amizade que você valoriza mas talvez tenha negligenciado?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mais Maravilhoso Era o Teu Amor',
          text: t(
            `Senhor, Davi reconheceu a lealdade rara de Jônatas, que abriu mão do próprio trono por amor e fidelidade. Ensina-me a ser um amigo leal, que não mede afeto por interesse próprio. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A amizade de Jônatas e Davi foi marcada por aliança fiel e renúncia, não por conveniência passageira.`,
          ),
          questions: [
            'O que torna uma amizade verdadeiramente leal aos olhos de Deus?',
            'Para qual amigo você pode demonstrar lealdade prática hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Das Profundezas Clamo a Ti',
        text: t(`Senhor, o salmista clama "das profundezas" — não do
        conforto, mas do fundo real da angústia. E ainda assim declara:
        "contigo está o perdão... espero na sua palavra." A honestidade
        sobre a profundidade da dor não impede a esperança — na
        verdade, é o que a torna genuína. Que eu também clame das
        minhas próprias profundezas, sem fingir estar bem. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não pede que a dor seja escondida antes de
        orar — "das profundezas" é o próprio ponto de partida da
        oração, não um obstáculo a superar antes de orar.`),
        questions: [
          'Você costuma esperar "sair das profundezas" antes de orar, ou consegue clamar de dentro delas, como o salmista?',
          'O que significa para você que "com o Senhor há benignidade, e com ele há copiosa redenção" mesmo no meio da angústia?',
          'Que profundidade real você precisa trazer hoje diante de Deus, sem fingir que está tudo bem?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mais do Que os Guardas Pela Manhã',
          text: t(
            `Senhor, minha alma espera por ti "mais do que os guardas pela manhã". O vigia na noite escura sabe que o amanhecer virá, mesmo sem vê-lo ainda. Sustenta minha espera até que a tua luz rompa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Esperar como os guardas pela manhã é vigiar na escuridão com a certeza de que a aurora não falha.`,
          ),
          questions: [
            'Em que situação você está "vigiando na noite" esperando o amanhecer de Deus?',
            'O que ajuda você a manter a esperança ativa enquanto a resposta não chega?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Que, Sendo Rico, Se Fez Pobre',
        text: t(`Senhor, Paulo descreve a generosidade que deve
        caracterizar quem segue a Cristo, "que, sendo rico, por amor de
        vós se fez pobre, para que pela sua pobreza fôsseis
        enriquecidos." A tua generosidade não foi calculada para o
        mínimo necessário — foi total, radical. Examina minha própria
        generosidade: reflete, ainda que modestamente, essa mesma
        disposição de abrir mão por amor de outros? Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não pede generosidade forçada — "não digo isto
        como quem manda" — mas aponta para o exemplo de Cristo como
        motivação que supera qualquer obrigação imposta de fora.`),
        questions: [
          'Sua generosidade é motivada mais por obrigação externa ou pelo exemplo genuíno de Cristo que "se fez pobre" por você?',
          'O que significaria, na prática, uma generosidade que reflete — mesmo modestamente — a disposição radical de Cristo?',
          'Existe alguém em sua vida que precisaria hoje de generosidade real, não apenas simbólica, da sua parte?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Haja Igualdade',
          text: t(
            `Senhor, Paulo escreve que a abundância de uns supre a necessidade de outros, "para que haja igualdade", como no maná do deserto. Liberta-me do acúmulo ansioso e ensina-me a partilhar com alegria. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Na comunidade cristã, a generosidade não é exibição de riqueza, mas cuidado mútuo para que ninguém passe falta.`,
          ),
          questions: [
            'O que você tem em abundância — tempo, recurso, atenção — que poderia suprir a necessidade de alguém hoje?',
            'Como o medo da falta tem limitado sua disposição de partilhar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Tua Filha Já Morreu',
        text: t(`Senhor Jesus, enquanto ainda falavas com a mulher curada,
        chegaram notícias de que a filha de Jairo já havia morrido —
        "por que ainda incomodas o Mestre?" Mas disseste a Jairo: "Não
        temas, crê somente." A morte não foi a última palavra. Ensina-me
        essa mesma fé que persiste mesmo depois que as circunstâncias
        parecem ter fechado toda possibilidade. Amém.`),
      },
      meditation: {
        prompt: t(`A interrupção — a cura da mulher atrasando a chegada
        até a filha de Jairo — parece, à primeira vista, ter custado a
        vida da menina; mas Jesus mostra que nenhum atraso está fora
        do seu controle.`),
        questions: [
          'Você já sentiu que uma "interrupção" custou algo precioso, quando na verdade Deus ainda estava no controle da situação?',
          'O que significaria hoje ouvir Jesus dizer, sobre uma situação que parece definitivamente perdida: "não temas, crê somente"?',
          'Como você distingue entre esperança genuína e negação da realidade diante de uma situação difícil?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Talita Cumi — Levanta-te',
          text: t(
            `Senhor Jesus, tomaste a mão da menina e disseste com ternura: "Menina, eu te digo: levanta-te." Tua voz alcança até onde todos já desistiram. Toca o que parece morto em mim e chama de volta à vida. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus não fez alarde; tomou a menina pela mão e falou com simplicidade, mostrando que a vida responde ao seu toque.`,
          ),
          questions: [
            'Que sonho, ministério ou esperança parece "morto" e precisa ouvir o "levanta-te" de Jesus?',
            'Como você pode ser instrumento da ternura de Jesus para alguém desanimado hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Fé que Toca, Luto que Honra',
        text: t(`Senhor, esta semana trouxe a fé discreta de uma mulher
        curada, o lamento generoso de Davi por um inimigo, e a
        generosidade radical que Cristo modelou. Termino pedindo: que
        eu tenha a mesma fé que se move em direção a ti, mesmo
        escondida, e a mesma generosidade de coração que honra até
        quem me feriu. Amém.`),
      },
      meditation: {
        prompt: t(`Da fé silenciosa da mulher ao lamento generoso de
        Davi, a semana revelou corações que agem com integridade
        mesmo em circunstâncias difíceis — sem esperar reconhecimento
        ou reciprocidade.`),
        questions: [
          'Qual dos temas desta semana — a fé discreta, o luto generoso, ou a generosidade radical — mais tocou você?',
          'Que "hemorragia" ou dor de longa data você quer trazer, com fé, diante de Deus esta semana?',
          'Como você quer praticar generosidade concreta nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Das Profundezas à Nova Vida',
          text: t(
            `Senhor, encerrando a semana, agradeço porque ouves quem clama das profundezas, consolas quem chora e levantas quem parecia vencido pela morte. Que eu entre na próxima semana com esperança renovada em ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A semana uniu o clamor das profundezas ao toque que restaura a vida, lembrando que nenhuma dor está fora do alcance de Deus.`,
          ),
          questions: [
            'Onde você percebeu consolo ou renovação nesta semana?',
            'Com que atitude prática você quer iniciar a próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 9 — 2 Samuel 5:1-5, 9-10 · Salmo 48 · 2 Coríntios 12:2-10 · Marcos 6:1-13
const proper9: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Um Profeta Não Fica Sem Honra',
        text: t(`Senhor Jesus, voltaste à tua própria terra, e os que te
        conheciam desde criança se escandalizaram: "Não é este o
        carpinteiro?" A familiaridade os impediu de reconhecer quem
        realmente eras. Disseste: "Um profeta não fica sem honra senão
        na sua terra." Examina se a familiaridade com pessoas que
        conheço bem me impede de reconhecer o que Deus pode estar
        fazendo através delas. Amém.`),
      },
      meditation: {
        prompt: t(`O texto observa que Jesus "não podia fazer ali nenhum
        milagre" por causa da incredulidade — a familiaridade
        excessiva, paradoxalmente, pode fechar os olhos para o
        extraordinário mais do que a distância.`),
        questions: [
          'Você já descartou a possibilidade de Deus agir através de alguém que conhece bem demais, por familiaridade?',
          'Existe algum "profeta" próximo de você — familiar, amigo — cuja voz você tem subestimado por conhecê-lo bem?',
          'O que ajudaria você a ver com novos olhos alguém que já considera "conhecido demais"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Admirava-se da Incredulidade Deles',
          text: t(
            `Senhor Jesus, o evangelho diz que te admiraste da incredulidade da tua própria cidade. Não quero que a rotina da fé me torne cego ao que estás fazendo hoje no meu próprio lar e igreja. Desperta minha expectativa em ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A admiração de Jesus diante da incredulidade mostra que a indiferença de quem está perto dói e limita o que recebemos dele.`,
          ),
          questions: [
            'Onde a rotina religiosa tem esfriado sua expectativa de ver Jesus agir?',
            'O que você pode fazer hoje para acolher com fé a palavra de Deus no cotidiano?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Todas as Tribos Vieram a Davi',
        text: t(`Senhor, depois de anos de espera, perseguição e conflito,
        "todas as tribos de Israel vieram a Davi em Hebrom" e o
        ungiram rei sobre todo o povo. O que parecia impossível
        durante os anos de fuga finalmente se cumpriu. Ensina-me a
        paciência de Davi — que esperou o teu tempo sem tomar o trono
        pela força, mesmo tendo oportunidades de fazê-lo. Amém.`),
      },
      meditation: {
        prompt: t(`Davi já havia sido ungido rei por Samuel muito antes
        deste momento — o cumprimento levou anos, incluindo tempo como
        fugitivo perseguido pelo próprio Saul, antes de se concretizar
        publicamente.`),
        questions: [
          'Existe uma promessa de Deus na sua vida que já foi "ungida" espiritualmente, mas ainda não se cumpriu publicamente?',
          'Você tem esperado o tempo de Deus, ou tentado forçar o cumprimento de uma promessa antes da hora?',
          'O que a longa espera de Davi ensina sobre paciência diante de promessas ainda não realizadas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Estava Com Ele',
          text: t(
            `Senhor, o texto resume o crescimento de Davi em uma frase: "Davi ia crescendo em poder cada vez mais, porque o Senhor, Deus dos Exércitos, era com ele." Que minha segurança não esteja em títulos ou força própria, mas na tua presença constante. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O verdadeiro avanço de Davi após conquistar Jerusalém não foi mérito estratégico isolado, mas fruto da presença fiel de Deus.`,
          ),
          questions: [
            'Em que área você tem confiado mais na própria habilidade do que na presença de Deus?',
            'Como você reconhece sinais da companhia de Deus no seu trabalho ou família hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Este Deus É o Nosso Deus',
        text: t(`Senhor, o salmo celebra: "Como é o teu nome, ó Deus,
        assim é o teu louvor até os confins da terra... Porque este
        Deus é o nosso Deus para todo o sempre; ele será nosso guia
        até a morte." Não é confiança temporária, mas compromisso
        eterno. Que eu declare essa mesma certeza sobre a minha
        própria vida — não apenas para hoje, mas para todo o
        caminho que ainda tenho pela frente. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo termina com uma declaração de permanência —
        "para todo o sempre... até a morte" — a confiança em Deus não é
        apresentada como sentimento passageiro, mas compromisso para
        toda a jornada.`),
        questions: [
          'Sua confiança em Deus é mais situacional (depende do momento) ou permanente (independente das circunstâncias)?',
          'O que significaria declarar hoje, com a mesma convicção do salmista, "este Deus é o meu Deus para todo o sempre"?',
          'Como você quer que essa confiança guie decisões específicas da sua vida daqui para frente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Meditamos na Tua Misericórdia',
          text: t(
            `Senhor, o salmista diz: "Meditamos, ó Deus, na tua misericórdia no meio do teu templo." Antes de enfrentar os desafios de fora, quero parar no teu santuário e lembrar do teu amor leal que sustenta a cidade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Meditar na misericórdia de Deus no centro da adoração fortalece o coração antes de olhar para os muros e ameaças externas.`,
          ),
          questions: [
            'Quanto tempo você tem dedicado para meditar na misericórdia de Deus antes de reagir às pressões do dia?',
            'De que misericórdia passada você pode se lembrar hoje com gratidão?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Arrebatado ao Paraíso',
        text: t(`Senhor, Paulo descreve, com relutância e humildade, uma
        experiência espiritual extraordinária — "arrebatado ao
        paraíso" — mas recusa-se a se gloriar nela, preferindo
        "gloriar-me nas minhas fraquezas." Ensina-me essa mesma
        humildade diante de experiências espirituais marcantes: que
        elas não se tornem motivo de orgulho, mas ocasião de gratidão
        discreta. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo fala de si mesmo na terceira pessoa ("conheço um
        homem em Cristo") ao descrever essa experiência — um
        distanciamento deliberado que evita transformar a experiência
        em capital espiritual pessoal.`),
        questions: [
          'Você já teve uma experiência espiritual marcante que se tornou, sem perceber, motivo de orgulho espiritual?',
          'Como Paulo modela humildade diante de experiências extraordinárias — o que isso ensina sobre como compartilhar as suas próprias?',
          'O que significaria, para você, "gloriar-se nas fraquezas" em vez de nas experiências impressionantes?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Não Me Exalte',
          text: t(
            `Senhor, Paulo reconhece que até as limitações podem nos guardar da soberba: "para que não me exaltasse". Quando eu não entender por que certas portas se fecham ou certas forças faltam, guarda-me na humildade que depende só de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A humildade não é um acidente; muitas vezes Deus permite limites justamente para proteger nosso coração da autossuficiência.`,
          ),
          questions: [
            'Que limite atual pode estar te protegendo do orgulho ou da autossuficiência?',
            'Como você reage quando Deus diz "não" para preservar sua humildade?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Minha Graça Te Basta',
        text: t(`Senhor, três vezes Paulo rogou que o "espinho na carne"
        fosse removido, e a resposta que recebeu não foi remoção, mas
        suficiência: "A minha graça te basta, porque o meu poder se
        aperfeiçoa na fraqueza." Nem toda oração por alívio é
        respondida com remoção — às vezes é respondida com graça
        suficiente para continuar carregando. Ensina-me a aceitar essa
        resposta quando ela vier. Amém.`),
      },
      meditation: {
        prompt: t(`Deus não explica a Paulo por que o espinho permanece
        — apenas promete graça suficiente para suportá-lo, uma
        resposta que exige confiança sem explicação completa.`),
        questions: [
          'Existe um "espinho na carne" que você tem pedido a Deus para remover, sem sinal de que a remoção virá?',
          'Como você reagiria se a resposta a essa oração fosse "minha graça te basta", em vez de remoção completa?',
          'O que significa, na prática, encontrar o poder de Deus "aperfeiçoado" especificamente na sua fraqueza, não apesar dela?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quando Sou Fraco, Então Sou Forte',
          text: t(
            `Senhor, Paulo conclui com um paradoxo que o mundo não entende: "quando sou fraco, então é que sou forte". Não preciso esconder minhas fraquezas para ser útil a ti; é justamente nelas que tua força aparece. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A força cristã não é ausência de fragilidade, mas transparência que deixa o poder de Cristo habitar em nós.`,
          ),
          questions: [
            'Que fraqueza você costuma esconder por achar que ela te desqualifica diante de Deus ou dos outros?',
            'Como você pode depender da força de Cristo nessa área hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Nada Levassem Para o Caminho',
        text: t(`Senhor Jesus, ao enviar os doze, ordenaste que não
        levassem "nem pão, nem alforje, nem dinheiro no cinto" —
        dependência radical da tua provisão, não de preparação
        excessiva. Reconheço minha tendência a acumular segurança
        antes de agir em obediência. Ensina-me a confiar o suficiente
        para sair sem todas as garantias que normalmente exijo. Amém.`),
      },
      meditation: {
        prompt: t(`A instrução de viajar sem provisões não era
        imprudência — era treino específico de dependência da
        provisão de Deus através das pessoas que os receberiam pelo
        caminho.`),
        questions: [
          'Você tende a exigir garantias completas antes de agir em obediência, ou consegue confiar com provisão mínima, como os doze?',
          'Que "excesso de bagagem" — segurança acumulada — talvez impeça você de agir com mais liberdade em fé?',
          'O que significaria, hoje, dar um passo de obediência confiando na provisão de Deus através de outras pessoas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Enviados de Dois em Dois',
          text: t(
            `Senhor Jesus, não enviaste os discípulos sozinhos, mas "de dois em dois". Obrigado porque a missão não é carreira solitária; dá-me companheiros de caminhada para orar, servir e perseverar juntos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Enviar de dois em dois protege do isolamento e lembra que o testemunho cristão nasce em comunhão.`,
          ),
          questions: [
            'Você tem tentado carregar responsabilidades espirituais sozinho em vez de caminhar em dupla ou comunidade?',
            'Com quem você pode compartilhar uma tarefa ou oração esta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Poder Aperfeiçoado na Fraqueza',
        text: t(`Senhor, esta semana trouxe o profeta sem honra na
        própria terra, a longa espera de Davi cumprida, e a graça que
        basta mesmo quando o espinho permanece. Termino pedindo: que
        eu reconheça o extraordinário mesmo no familiar, que eu
        espere teu tempo com paciência, e que eu descanse na
        suficiência da tua graça diante do que ainda não foi removido
        da minha vida. Amém.`),
      },
      meditation: {
        prompt: t(`Do profeta desprezado por familiaridade ao poder que
        se aperfeiçoa na fraqueza, a semana revelou que Deus
        frequentemente trabalha de formas que contradizem nossa lógica
        de força e reconhecimento.`),
        questions: [
          'Qual dos temas desta semana — o profeta sem honra, a espera de Davi, ou a graça suficiente — mais tocou você?',
          'Que "espinho" você quer entregar a Deus esta semana, confiando na graça em vez de exigir remoção?',
          'Como você quer viver, nos próximos dias, dependendo mais da provisão de Deus do que da sua própria preparação?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Suficiência Que Envia',
          text: t(
            `Senhor, ao fechar esta semana, levo comigo a certeza de que tua graça basta na fraqueza e tua provisão acompanha quem é enviado. Que eu caminhe na próxima semana com humildade, companhia e confiança. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A mesma graça que sustenta Paulo no espinho é a que sustenta os discípulos enviados sem bagagem.`,
          ),
          questions: [
            'Onde você sentiu a suficiência de Deus nesta semana?',
            'Qual passo simples de obediência você quer dar na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 10 — 2 Samuel 6:1-5, 12b-19 · Salmo 24 · Efésios 1:3-14 · Marcos 6:14-29
const proper10: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'A Cabeça de João Batista',
        text: t(`Senhor, a morte de João Batista aconteceu por causa de
        um juramento impulsivo, orgulho diante de convidados, e a
        covardia de um rei que "não quis desprezar o juramento" mesmo
        sabendo que era errado cumpri-lo. Quantas vezes cedo ao que é
        errado por medo de parecer inconsistente diante dos outros?
        Dá-me coragem para admitir um erro em vez de persistir nele
        por orgulho. Amém.`),
      },
      meditation: {
        prompt: t(`Herodes "temia a João" e sabia que ele era "varão
        justo e santo" — a tragédia não foi ignorância, mas covardia:
        ele sabia o certo e escolheu o conveniente por pressão social.`),
        questions: [
          'Você já persistiu num erro por medo de "perder a cara" diante de outros, mesmo sabendo que estava errado?',
          'O que Herodes sabia sobre João, e mesmo assim, o que o impediu de agir de acordo com esse conhecimento?',
          'Que decisão você precisa corrigir hoje, mesmo que isso signifique admitir um erro publicamente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ouvir de Boa Mente Sem Obedecer',
          text: t(
            `Senhor, Herodes gostava de ouvir João Batista e até ficava perplexo, mas nunca mudou de vida. Livra-me de admirar a tua palavra só como ideia bonita, sem deixar que ela confronte minhas escolhas reais. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `É possível apreciar sermões e reconhecer a verdade espiritual enquanto se mantém intacto o pecado que a palavra confronta.`,
          ),
          questions: [
            'Há alguma verdade bíblica que você admira intelectualmente, mas ainda evita aplicar na prática?',
            'Qual é a diferença entre ouvir a Deus com interesse e responder com arrependimento?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Davi Dançava com Todas as Suas Forças',
        text: t(`Senhor, quando a arca finalmente chegou a Jerusalém,
        "Davi dançava com todas as suas forças diante do Senhor" — sem
        se importar com dignidade real, sem calcular a aparência
        diante dos outros. Livra-me da autoconsciência que me impede
        de adorar plenamente, com o corpo todo, sem medo do que os
        outros pensarão. Amém.`),
      },
      meditation: {
        prompt: t(`Davi era rei, com dignidade a proteger — e ainda
        assim escolheu adoração física e desinibida diante de toda a
        cidade, sabendo que isso poderia (e depois causou) crítica.`),
        questions: [
          'O que impede você de adorar com mais liberdade e menos autoconsciência?',
          'Você já teve que escolher entre "manter a dignidade" e adorar genuinamente? O que escolheu?',
          'Como você poderia, hoje, expressar adoração de forma mais plena, mesmo que isso pareça "exagerado" para outros?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Alegria Que Transborda em Partilha',
          text: t(
            `Senhor, depois de trazer a arca e oferecer sacrifícios, Davi repartiu pão, carne e passas a todo o povo, homem e mulher. Que a minha adoração a ti não termine em emoção privada, mas transborde em generosidade concreta. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Na celebração de Davi, a alegria diante de Deus se traduziu imediatamente em mesa farta para toda a comunidade.`,
          ),
          questions: [
            'Como sua adoração a Deus tem abençoado concretamente as pessoas ao seu redor?',
            'Com quem você pode partilhar algo bom hoje em sinal de gratidão a Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Mical o Desprezou',
        text: t(`Senhor, enquanto Davi dançava com alegria genuína,
        Mical, sua esposa, "o desprezou no seu coração" ao vê-lo desde
        a janela. Nem toda adoração genuína será compreendida por
        quem está ao redor — às vezes será até desprezada. Dá-me a
        coragem de Davi para continuar adorando plenamente, mesmo
        quando alguém próximo não entender ou aprovar. Amém.`),
      },
      meditation: {
        prompt: t(`O desprezo de Mical vinha de dentro de casa — nem
        sempre a resistência à nossa adoração genuína vem de fora; às
        vezes vem de quem deveria estar mais próximo.`),
        questions: [
          'Você já foi desencorajado a expressar sua fé livremente por alguém próximo que não entendia ou desaprovava?',
          'Como você lida com o desprezo ou julgamento de pessoas próximas diante da sua expressão genuína de fé?',
          'O que ajudaria você a continuar "dançando diante do Senhor" mesmo diante de olhares desaprovadores?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vil Ainda Mais Serei aos Meus Olhos',
          text: t(
            `Senhor, diante da crítica de Mical, Davi respondeu que se faria ainda mais humilde diante de ti. Guarda-me de trocar a aprovação do céu pela aprovação dos que olham da janela. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Davi não se defendeu tentando parecer sofisticado; ele assumiu que diante de Deus a humildade é mais importante que a imagem.`,
          ),
          questions: [
            'Em que momentos você se preocupa mais com a "janela" dos observadores do que com o olhar de Deus?',
            'O que significa ser humilde diante de Deus sem se envergonhar disso?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Quem Subirá ao Monte do Senhor?',
        text: t(`Senhor, o salmo pergunta: "Quem subirá ao monte do
        Senhor? Aquele que é limpo de mãos e puro de coração." Não é
        pureza absoluta e sem falhas, mas orientação sincera —
        alguém que "não entrega a sua alma à vaidade." Examina meu
        próprio coração diante dessa pergunta: o que precisaria mudar
        para eu me aproximar de ti com mãos e coração mais limpos?
        Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não exige perfeição absoluta, mas orientação
        de vida — "não entrega a sua alma à vaidade" descreve direção
        constante, não ausência total de falha.`),
        questions: [
          'O que significa, para você, ter "mãos limpas e coração puro" — perfeição impossível ou orientação sincera de vida?',
          'Que "vaidade" você tem entregado sua alma sem perceber?',
          'Como você pode se aproximar hoje do "monte do Senhor" com mais sinceridade de coração?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Levantai, ó Portas, as Vossas Cabeças',
          text: t(
            `Senhor, o salmista convoca as portas antigas a se abrirem para que entre o Rei da Glória. Abro as portas do meu dia, da minha agenda e do meu coração para que entres e reines sem reservas. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O Rei da Glória entra onde as portas são levantadas em acolhimento voluntário e reverente.`,
          ),
          questions: [
            'Que "porta" da sua vida você ainda mantém fechada ou apenas entreaberta para o senhorio de Cristo?',
            'Como acolher o Rei da Glória nas decisões práticas de hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Bendito Seja o Deus e Pai',
        text: t(`Senhor, Paulo abre esta carta com uma explosão de
        gratidão: "Bendito seja o Deus e Pai de nosso Senhor Jesus
        Cristo, o qual nos abençoou com todas as bênçãos espirituais."
        Ele nos elegeu antes da fundação do mundo, nos predestinou
        para adoção, nos concedeu redenção pelo sangue de Cristo. Que
        eu viva mais consciente dessas bênçãos já dadas, não apenas
        das que ainda espero. Amém.`),
      },
      meditation: {
        prompt: t(`A lista de bênçãos que Paulo descreve já aconteceu —
        eleitos, predestinados, redimidos — tempo verbal passado, não
        futuro; a identidade já está estabelecida, não pendente.`),
        questions: [
          'Você vive mais consciente das bênçãos espirituais que já possui, ou focado apenas no que ainda falta?',
          'O que significa para você que Deus "nos elegeu antes da fundação do mundo" — como isso muda sua segurança de identidade?',
          'Que bênção específica desta lista de Paulo você precisa relembrar hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Selados Com o Espírito da Promessa',
          text: t(
            `Senhor, Paulo lembra que fomos selados com o Espírito Santo da promessa, penhor da nossa herança. Quando a dúvida bater, firma-me na certeza de que pertenço a ti e não serei abandonado. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O Espírito Santo é a garantia presente de uma herança futura segura, não uma promessa vaga.`,
          ),
          questions: [
            'Como a certeza de estar "selado" pelo Espírito muda sua forma de enfrentar inseguranças?',
            'Em que área você precisa lembrar que sua herança em Cristo já está garantida?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ressuscitou dos Mortos',
        text: t(`Senhor, quando Herodes ouviu falar de Jesus, sua
        consciência culpada o levou a uma conclusão distorcida: "João,
        o Batista, ressuscitou dos mortos." A culpa não resolvida
        distorce a percepção da realidade. Examina se há alguma culpa
        não resolvida em mim que está distorcendo a forma como vejo o
        mundo ao meu redor hoje. Amém.`),
      },
      meditation: {
        prompt: t(`A reação de Herodes revela mais sobre sua própria
        consciência culpada do que sobre a identidade real de Jesus —
        culpa não processada frequentemente gera interpretações
        distorcidas da realidade.`),
        questions: [
          'Existe alguma culpa não resolvida na sua vida que pode estar distorcendo a forma como você interpreta situações atuais?',
          'Como você lida, normalmente, com a culpa — processando-a honestamente ou deixando que ela distorça sua percepção?',
          'O que ajudaria você a trazer essa culpa diante de Deus para resolução genuína, em vez de distorção contínua?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Do Medo da Culpa à Paz do Perdão',
          text: t(
            `Senhor, Herodes vivia assombrado pelo que fez, mas em Cristo temos redenção pelo seu sangue e remissão dos pecados. Obrigado porque não preciso fugir da culpa como Herodes; posso confessá-la e receber teu perdão. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Enquanto a culpa escondida gera paranoia, a culpa confessada encontra a graça abundante de Efésios 1.`,
          ),
          questions: [
            'Há algo que você precisa confessar hoje para sair do peso da culpa?',
            'Como o perdão em Cristo devolve clareza e paz ao coração?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Adoração Sem Vergonha',
        text: t(`Senhor, esta semana trouxe a covardia de Herodes diante
        da pressão social, a dança destemida de Davi, o desprezo de
        Mical, e a explosão de gratidão de Paulo pelas bênçãos já
        dadas. Termino pedindo: que eu tenha a coragem de Davi para
        adorar plenamente, a integridade para não ceder à pressão como
        Herodes cedeu, e a gratidão constante de Paulo pelas bênçãos
        já recebidas. Amém.`),
      },
      meditation: {
        prompt: t(`Da covardia de Herodes à dança destemida de Davi, a
        semana contrastou duas respostas diferentes à pressão social —
        uma que cede ao medo, outra que adora livremente apesar da
        crítica.`),
        questions: [
          'Qual dos temas desta semana — a covardia de Herodes, a dança de Davi, ou as bênçãos de Efésios — mais tocou você?',
          'Onde você precisa de mais coragem para agir corretamente apesar da pressão social?',
          'Como você quer viver, nos próximos dias, mais consciente das bênçãos espirituais que já são suas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Portas Abertas Para o Rei da Glória',
          text: t(
            `Senhor, ao concluir esta semana, peço um coração limpo como o do Salmo 24, livre de vaidade e seguro nas bênçãos espirituais de Efésios 1. Entra e reina em cada dia da semana que começa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A verdadeira liberdade diante da pressão humana nasce de saber quem somos em Cristo e a quem pertencemos.`,
          ),
          questions: [
            'O que mais fortaleceu sua identidade em Cristo nesta semana?',
            'Qual atitude de adoração e generosidade você quer levar para os próximos dias?',
          ],
        },
      },
    },
  },
];

// Próprio 11 — 2 Samuel 7:1-14a · Salmo 89:20-37 · Efésios 2:11-22 · Marcos 6:30-34, 53-56
const proper11: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Ovelhas Sem Pastor',
        text: t(`Senhor Jesus, ao desembarcar e ver uma grande multidão,
        "compadeceste-te deles, porque eram como ovelhas que não têm
        pastor." Não os viste como interrupção do teu descanso
        merecido, mas como pessoas necessitando de cuidado. Ensina-me
        a mesma compaixão diante de quem cruza meu caminho quando eu
        preferia estar descansando — que eu veja necessidade, não
        incômodo. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus e os discípulos estavam justamente buscando
        descanso ("vinde vós, à parte... e descansai") quando a
        multidão os alcançou — a compaixão de Jesus não esperou um
        momento mais conveniente.`),
        questions: [
          'Como você costuma reagir quando é interrompido no seu próprio momento de descanso por uma necessidade alheia?',
          'Quem, ao seu redor, parece hoje uma "ovelha sem pastor" — precisando de direção e cuidado?',
          'O que ajudaria você a ver interrupções como oportunidades de compaixão, não apenas incômodos?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vinde à Parte e Descansai um Pouco',
          text: t(
            `Senhor Jesus, antes de a multidão chegar, chamaste os discípulos exaustos: "Vinde vós, à parte, a um lugar deserto, e descansai um pouco." Obrigado porque não nos tratas como máquinas, mas cuidas do nosso cansaço antes de nos enviar outra vez. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O mesmo Jesus que se compadece das multidões também zela pelo descanso dos seus discípulos quando o ritmo aperta.`,
          ),
          questions: [
            'Você tem aceitado o convite de Jesus para descansar "à parte", ou tenta servir no piloto automático até esgotar?',
            'Como equilibrar descanso saudável e disponibilidade compassiva nesta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Eu Moro numa Casa de Cedro',
        text: t(`Senhor, Davi, já estabelecido e em paz, notou o
        contraste: "eu moro numa casa de cedro, enquanto que a arca de
        Deus dentro de uma tenda." O incômodo dele diante dessa
        desigualdade revela um coração atento à tua honra, não apenas
        ao próprio conforto. Examina se, na minha própria prosperidade,
        ainda mantenho essa mesma sensibilidade à tua glória. Amém.`),
      },
      meditation: {
        prompt: t(`Davi só percebeu o contraste depois de já estar
        instalado e confortável — a prosperidade pode tanto adormecer
        quanto despertar a consciência sobre o que realmente importa.`),
        questions: [
          'Sua própria prosperidade ou conforto tem despertado ou adormecido sua sensibilidade às coisas de Deus?',
          'Que "desigualdade" — entre seu próprio conforto e a honra que Deus merece — você talvez tenha deixado de notar?',
          'O que Davi ensina sobre usar a própria estabilidade para pensar além de si mesmo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porventura Me Edificarás Tu Casa?',
          text: t(
            `Senhor, lembraste a Davi que tu sempre habitaste em tenda, caminhando com o teu povo no deserto. Obrigado porque não ficas preso a prédios de cedro, mas caminhas conosco onde quer que estejamos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus lembra Davi de sua liberdade: ele prefere caminhar em movimento com o povo a ficar confinado em um monumento humano.`,
          ),
          questions: [
            'Você tem buscado a presença de Deus no movimento da vida diária ou apenas em espaços formais?',
            'Onde você precisa perceber que Deus já está caminhando ao seu lado hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Farei Um Grande Nome',
        text: t(`Senhor, embora Davi quisesse construir uma casa para
        ti, respondeste com uma promessa maior: farias uma casa —
        dinastia — para ele. "Eu te tomei da malhada, de detrás das
        ovelhas... e te farei um grande nome." O que Davi ofereceu
        (construir) tu transformaste em algo que só tu poderias dar
        (uma promessa eterna). Ensina-me a confiar que tuas respostas
        às minhas ofertas costumam superar o que eu mesmo imaginei
        oferecer. Amém.`),
      },
      meditation: {
        prompt: t(`Deus recusa a oferta de Davi (construir um templo)
        mas responde com algo maior (uma dinastia eterna) — a recusa
        não é rejeição, é redirecionamento generoso.`),
        questions: [
          'Você já teve uma oferta ou plano recusado por Deus, apenas para descobrir depois que ele tinha algo maior reservado?',
          'Como você reage quando Deus não aceita exatamente o que você ofereceu, mas redireciona para algo diferente?',
          'Que oferta você fez a Deus recentemente que talvez ele queira transformar em algo maior do que você imaginou?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Lhe Serei Por Pai',
          text: t(
            `Senhor, prometeste sobre o descendente de Davi: "Eu lhe serei por pai, e ele me será por filho." Mais do que um trono político, a tua aliança é relação de paternidade fiel. Obrigado por me acolheres como filho em Cristo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `No coração da promessa davídica está a paternidade de Deus, cumprida plenamente em Jesus Cristo.`,
          ),
          questions: [
            'O que muda no seu dia ao lembrar que Deus se relaciona com você como Pai, não como patrão distante?',
            'Em que decisão de hoje você pode descansar nesse cuidado paternal?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Minha Fidelidade Estará com Ele',
        text: t(`Senhor, prometeste a Davi: "a minha fidelidade, porém, e
        a minha benignidade estarão com ele... não lhe retirarei
        totalmente a minha benignidade, nem faltarei com a minha
        fidelidade." Mesmo antecipando futuras falhas da descendência
        de Davi, prometeste disciplina, não abandono. Obrigado por
        essa mesma fidelidade constante mesmo diante das minhas
        próprias falhas previsíveis. Amém.`),
      },
      meditation: {
        prompt: t(`Deus promete disciplina para as falhas futuras da
        linhagem de Davi ("visitarei com vara a sua transgressão"),
        mas explicitamente distingue disciplina de abandono — a
        aliança permanece mesmo quando a fidelidade humana falha.`),
        questions: [
          'Você distingue, na sua própria experiência, entre a disciplina de Deus e o abandono? Como?',
          'O que significa para você que a fidelidade de Deus não depende da sua fidelidade constante?',
          'Como essa promessa antiga a Davi te dá confiança sobre promessas que Deus fez a você?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Uma Vez Jurei Pela Minha Santidade',
          text: t(
            `Senhor, o salmo declara que juraste pela tua própria santidade não mentir a Davi. Tua palavra não se apoia na minha instabilidade, mas no teu caráter santo e imutável. Firmo minha confiança em ti hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A firmeza da aliança está ancorada na santidade de Deus, que não pode negar a si mesmo.`,
          ),
          questions: [
            'Quando você se sente instável, onde costuma apoiar sua segurança espiritual?',
            'Como a fidelidade imutável de Deus encoraja você a recomeçar após uma falha?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ele É a Nossa Paz',
        text: t(`Senhor, Paulo escreve que Cristo "é a nossa paz, o qual
        de ambos os povos fez um... derrubando a parede de separação
        que estava no meio." A obra de Cristo não é apenas salvação
        individual, mas reconciliação entre povos divididos. Examina
        as "paredes de separação" que ainda mantenho — preconceitos,
        rancores, divisões — e ajuda-me a deixar que Cristo as derrube
        também em mim. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo descreve a reconciliação entre judeus e
        gentios não como acordo diplomático, mas como obra concreta de
        Cristo na cruz — a paz entre grupos divididos é parte central
        do evangelho, não assunto secundário.`),
        questions: [
          'Que "parede de separação" — entre grupos, gerações, tradições — você ainda mantém, mesmo sabendo que Cristo veio para derrubá-la?',
          'Como a reconciliação entre judeus e gentios, tão central para Paulo, se aplica às divisões que você vive hoje?',
          'O que significaria, na prática, trabalhar pela paz que Cristo já conquistou, em vez de apenas aceitá-la teoricamente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Concidadãos dos Santos e da Família de Deus',
          text: t(
            `Senhor, em Cristo "já não sois estrangeiros nem peregrinos, antes sois concidadãos dos santos e membros da família de Deus". Obrigado por nos tornar casa e morada do teu Espírito juntos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quem antes estava longe foi trazido para dentro da família de Deus, formando um só edifício espiritual.`,
          ),
          questions: [
            'Você tem tratado os irmãos na fé como membros da mesma família ou como estranhos distantes?',
            'Quem você pode acolher hoje como parte da família de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Tocar ao Menos a Orla do Seu Manto',
        text: t(`Senhor Jesus, onde quer que ias, as pessoas traziam os
        enfermos e "rogavam-lhe que os deixasse tocar ao menos a orla
        do seu manto; e todos os que a tocavam ficavam curados." Não
        era preciso muito contato — apenas contato genuíno. Ensina-me
        a confiar que mesmo o menor gesto de fé em tua direção já é
        suficiente para que ajas. Amém.`),
      },
      meditation: {
        prompt: t(`O texto generaliza a experiência da mulher com
        hemorragia (Próprio 8) para muitas pessoas — o padrão se repete:
        contato mínimo, mas genuíno, é suficiente para experimentar o
        poder de Jesus.`),
        questions: [
          'Você acredita que gestos pequenos de fé — "tocar a orla do manto" — são suficientes, ou sente que precisa de mais para se aproximar de Jesus?',
          'Que pequeno gesto de fé você pode oferecer hoje, confiando que já é suficiente?',
          'Como essa cena, multiplicada por muitas pessoas, mostra a disposição constante de Jesus para curar e restaurar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Correram Por Toda Aquela Região',
          text: t(
            `Senhor Jesus, assim que te reconheceram, as pessoas correram por toda a região trazendo os doentes em leitos até onde estavas. Dá-me esse mesmo zelo de aproximar de ti quem está ferido e sem forças. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A fé da comunidade se expressou em carregar os que não podiam andar sozinhos até a presença de Jesus.`,
          ),
          questions: [
            'Quem ao seu redor está "sem forças" e precisa que você o leve em oração ou cuidado até Jesus?',
            'Qual atitude prática de serviço você pode ter hoje por alguém adoecido?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Compaixão e Promessa Eterna',
        text: t(`Senhor, esta semana trouxe a compaixão de Jesus pelas
        multidões, o desejo de Davi de te honrar transformado em
        promessa eterna, e a parede de separação derrubada por Cristo.
        Termino pedindo: que eu tenha a mesma compaixão diante da
        necessidade alheia, e que eu confie que tuas respostas às
        minhas ofertas sempre superam o que eu mesmo poderia imaginar.
        Amém.`),
      },
      meditation: {
        prompt: t(`Da compaixão de Jesus pelas multidões à promessa
        eterna feita a Davi, a semana revelou generosidade que excede
        expectativas — Deus sempre dá mais do que se pede ou espera.`),
        questions: [
          'Qual dos temas desta semana — a compaixão de Jesus, a promessa a Davi, ou a parede derrubada — mais tocou você?',
          'Que "parede de separação" você quer trabalhar para derrubar na semana que vem?',
          'Como você quer viver, nos próximos dias, com a mesma compaixão que Jesus teve pelas multidões?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Casa Edificada na Paz de Cristo',
          text: t(
            `Senhor, encerrando a semana, agradeço porque tu constróis uma casa eterna e fazes de nós família reconciliada em Cristo. Guia meus passos na próxima semana com descanso, compaixão e paz. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A semana mostrou que Deus não só cuida do cansaço individual, mas edifica uma família onde há paz e cura.`,
          ),
          questions: [
            'O que você aprendeu sobre descanso e compaixão nesta semana?',
            'Como você quer ser instrumento de paz na semana que se inicia?',
          ],
        },
      },
    },
  },
];

// Próprio 12 — 2 Samuel 11:1-15 · Salmo 14 · Efésios 3:14-21 · João 6:1-21
const proper12: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Cinco Pães e Dois Peixes',
        text: t(`Senhor Jesus, diante de uma multidão faminta, um
        menino ofereceu o pouco que tinha — "cinco pães de cevada e
        dois peixinhos" — e tu multiplicaste até que todos ficassem
        saciados, com sobras. Ensina-me a oferecer o pouco que tenho,
        mesmo quando parece insuficiente diante da necessidade real,
        confiando que és tu quem multiplica. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus já sabia o que faria antes de perguntar a
        Felipe onde comprariam pão — o teste não era para descobrir
        uma solução, mas para revelar a fé (ou a falta dela) dos
        discípulos.`),
        questions: [
          'Que "cinco pães e dois peixes" — recurso pequeno diante de uma necessidade grande — você tem hesitado em oferecer por parecer insuficiente?',
          'Você calcula primeiro os recursos disponíveis (como Felipe) ou confia primeiro na multiplicação de Deus?',
          'Onde você pode, hoje, participar de uma provisão maior do que consegue sozinho?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Recolhei os Pedaços Que Sobejaram',
          text: t(
            `Senhor Jesus, depois de saciar a multidão, mandaste recolher os pedaços que sobejaram para que nada se perdesse. Ensina-me a unir fé generosa com mordomia cuidadosa do que colocas em minhas mãos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A abundância de Deus não incentiva desperdício; Jesus valoriza cada migalha da provisão multiplicada.`,
          ),
          questions: [
            'Onde você tem desperdiçado recursos, tempo ou oportunidades que Deus já multiplicou na sua vida?',
            'Como praticar gratidão e cuidado com o que sobra hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Davi Ficou em Jerusalém',
        text: t(`Senhor, "no tempo em que os reis saem à guerra, Davi
        enviou Joabe... porém Davi ficou em Jerusalém." O texto marca
        deliberadamente essa ausência do lugar onde Davi deveria
        estar. O pecado que se seguiu começou com uma escolha de
        ociosidade fora do lugar certo. Examina onde estou "ficando"
        quando deveria estar em movimento, e o risco que essa
        ociosidade pode trazer. Amém.`),
      },
      meditation: {
        prompt: t(`A narrativa marca cuidadosamente que era "o tempo em
        que os reis saem à guerra" — Davi estava fora do lugar
        esperado, e essa ociosidade fora de função criou espaço para a
        tentação que se seguiu.`),
        questions: [
          'Existe alguma área da sua vida onde você está "ficando" quando deveria estar ativo, e essa inércia tem te exposto a tentação?',
          'Como o contexto — onde você está, o que está fazendo — influencia sua vulnerabilidade a decisões erradas?',
          'O que ajudaria você a reconhecer, antes que seja tarde, quando está "fora do lugar" espiritualmente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Levantou-se Davi do Seu Leito',
          text: t(
            `Senhor, Davi levantou-se à tarde e passeava sem propósito pelo terraço quando seus olhos se perderam. Guarda meus horários livres e meus momentos de descanso para que não se tornem porta de queda. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Muitas quedas morais não começam em grandes crises, mas em horas vazias sem vigilância.`,
          ),
          questions: [
            'Em que horários do dia você costuma baixar a guarda e ficar mais vulnerável?',
            'Que hábito simples pode proteger seus momentos de descanso hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Trama Contra Urias',
        text: t(`Senhor, depois de pecar com Bate-Seba, Davi tentou
        esconder o que fizera, e quando isso falhou, orquestrou a
        morte de Urias em batalha. Um pecado não confessado gera
        outros, cada vez mais graves, na tentativa de escondê-lo.
        Examina se há algo que tenho tentado esconder através de mais
        pecado, em vez de trazer à luz e confessar. Amém.`),
      },
      meditation: {
        prompt: t(`A narrativa mostra uma escalada — do olhar, ao
        adultério, ao encobrimento, ao assassinato — cada passo
        tentando resolver o problema criado pelo passo anterior, sem
        nunca voltar atrás através da confissão honesta.`),
        questions: [
          'Você já viu, na sua própria vida, um pequeno erro escalar porque tentou escondê-lo em vez de confessá-lo?',
          'O que ajudaria você a interromper essa escalada mais cedo, antes que ela se torne irreversível?',
          'Existe algo que você está encobrindo hoje que precisa ser trazido à luz?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Integridade de Urias',
          text: t(
            `Senhor, enquanto Davi tramava nas sombras, Urias recusou o conforto da própria casa por lealdade aos companheiros no campo de batalha. Dá-me a mesma integridade silenciosa, mesmo quando ninguém está fiscalizando. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O contraste entre o rei no palácio e o soldado leal expõe como o caráter aparece nas pequenas escolhas de solidariedade.`,
          ),
          questions: [
            'Em que situação você pode escolher a lealdade e a verdade, mesmo quando seria mais fácil buscar conforto próprio?',
            'Quem tem sido exemplo de integridade discreta ao seu redor?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Diz o Néscio no Seu Coração',
        text: t(`Senhor, o salmo descreve alguém que diz "no seu
        coração: Não há Deus" — não necessariamente ateísmo declarado,
        mas vida vivida como se Deus não estivesse observando.
        Examina as áreas da minha própria vida onde ajo, na prática,
        como se ninguém estivesse vendo — mesmo professando crer em
        ti com a boca. Amém.`),
      },
      meditation: {
        prompt: t(`O "néscio" do salmo pode muito bem professar fé com
        os lábios — a insensatez descrita é viver como se Deus não
        estivesse presente, não necessariamente negar sua existência
        formalmente.`),
        questions: [
          'Existe alguma área da sua vida onde você age, na prática, como se Deus não estivesse observando, mesmo professando fé?',
          'O que ajudaria você a viver com mais consciência constante da presença de Deus, não apenas em momentos religiosos?',
          'Como a história de Davi (Próprio 12) ilustra exatamente esse tipo de esquecimento prático da presença de Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Olhou Desde os Céus',
          text: t(
            `Senhor, o salmista lembra que tu olhas desde os céus para ver se há alguém que tenha entendimento e busque a Deus. Que o teu olhar não me assuste, mas me atraia a viver com transparência diante de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus vê tudo, não como um vigia frio, mas procurando corações que o buscam com sinceridade.`,
          ),
          questions: [
            'Saber que Deus conhece seus pensamentos ocultos traz mais temor ou alívio hoje?',
            'O que significa buscar a Deus com sinceridade no meio da rotina?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Robustecidos no Homem Interior',
        text: t(`Senhor, Paulo ora para que sejamos "robustecidos com
        poder pelo seu Espírito no homem interior" e que possamos
        "compreender... qual seja a largura, e o comprimento, e a
        altura, e a profundidade" do amor de Cristo. É uma oração por
        fortalecimento interno, não circunstâncias externas mais
        fáceis. Fortalece o meu homem interior, para que eu resista
        onde antes cedia. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não ora para que as circunstâncias melhorem,
        mas para que a capacidade interna de compreender e viver o
        amor de Cristo cresça — uma oração por transformação, não por
        conforto.`),
        questions: [
          'Você ora mais por circunstâncias mais fáceis ou por fortalecimento interno para enfrentar as circunstâncias como são?',
          'O que significaria, na prática, ser "robustecido no homem interior" numa área específica onde você se sente fraco?',
          'Como você pode buscar compreender melhor "a largura, o comprimento, a altura e a profundidade" do amor de Cristo esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Muito Mais Abundantemente Além',
          text: t(
            `Senhor, tu és poderoso para fazer "muito mais abundantemente além daquilo que pedimos ou pensamos", segundo o teu poder que opera em nós. Desperta minha fé para esperar tua obra transformadora além dos meus limites. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A doxologia de Efésios 3 lembra que a medida de Deus não é a nossa imaginação estreita, mas o poder do Espírito em nós.`,
          ),
          questions: [
            'Onde suas orações têm sido pequenas demais diante do poder de Deus?',
            'Que situação você quer entregar hoje a quem pode fazer muito além do que você imagina?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Sou Eu, Não Temais',
        text: t(`Senhor Jesus, quando os discípulos te viram andando
        sobre o mar em meio à tempestade, ficaram apavorados, e
        disseste: "Sou eu; não temais." A tua identidade, uma vez
        reconhecida, dissolve o medo mais do que qualquer explicação.
        Ensina-me a reconhecer tua presença antes de tudo, mesmo em
        circunstâncias que parecem assustadoras à primeira vista.
        Amém.`),
      },
      meditation: {
        prompt: t(`O medo dos discípulos vinha de não reconhecerem quem
        estava se aproximando — assim que Jesus se identifica, o medo
        recebe resposta direta: não é sobre a circunstância, é sobre
        quem está nela com eles.`),
        questions: [
          'Existe uma circunstância atual que parece assustadora porque você ainda não reconheceu plenamente a presença de Jesus nela?',
          'O que mudaria se você ouvisse, hoje, "sou eu, não temais" sobre uma situação específica?',
          'Como você pode buscar reconhecer a presença de Jesus antes de reagir com medo à próxima "tempestade"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Logo o Barco Chegou à Terra',
          text: t(
            `Senhor Jesus, assim que os discípulos te receberam no barco, "logo o barco chegou à terra para onde iam". Quando te acolho no meio da travessia agitada, o medo cede lugar à direção segura. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Receber Jesus no barco não apenas acalma o pânico, mas conduz a travessia ao destino certo.`,
          ),
          questions: [
            'Em que "travessia" difícil você precisa convidar Jesus para entrar no barco hoje?',
            'Como a presença de Cristo muda o ritmo da sua ansiedade?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Multiplicação e Confissão',
        text: t(`Senhor, esta semana trouxe a multiplicação dos pães, a
        ociosidade que abriu espaço para o pecado de Davi, e a
        presença de Jesus que dissolve o medo na tempestade. Termino
        pedindo: que eu ofereça o pouco que tenho confiando na tua
        multiplicação, que eu reconheça quando estou "fora do lugar"
        espiritualmente, e que eu reconheça tua presença antes de
        temer. Amém.`),
      },
      meditation: {
        prompt: t(`Da multiplicação generosa dos pães à queda de Davi
        por ociosidade, a semana contrastou dois tipos de resposta à
        oportunidade: oferecer o pouco com fé, ou ceder à tentação por
        falta de propósito.`),
        questions: [
          'Qual dos temas desta semana — a multiplicação dos pães, a queda de Davi, ou "sou eu, não temais" — mais te desafiou?',
          'Que pouco você quer oferecer a Deus esta semana, confiando na multiplicação?',
          'Como você quer permanecer "no lugar certo" espiritualmente nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Robustecidos Pelo Espírito na Travessia',
          text: t(
            `Senhor, ao encerrar a semana, peço que o teu Espírito fortaleça meu homem interior, guarde meus passos da ociosidade e me faça reconhecer tua voz sobre as águas da próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A oração de Efésios 3 e a travessia de João 6 se encontram: força interior para permanecer fiel e coragem para seguir em frente.`,
          ),
          questions: [
            'Onde você precisa de mais força interior na semana que começa?',
            'Que hábito você quer manter para permanecer vigilante e confiante?',
          ],
        },
      },
    },
  },
];

// Próprio 13 — 2 Samuel 11:26-12:13a · Salmo 51:1-12 · Efésios 4:1-16 · João 6:24-35
const proper13: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Eu Sou o Pão da Vida',
        text: t(`Senhor Jesus, à multidão que te buscava pelo pão que
        comeram, disseste: "Trabalhai, não pela comida que perece, mas
        pela comida que permanece para a vida eterna." E declaraste:
        "Eu sou o pão da vida." Examina o que busco de ti — apenas o
        que satisfaz momentaneamente, ou aquilo que realmente
        permanece? Ensina-me a buscar-te por quem és, não apenas pelo
        que podes dar. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus expõe honestamente a motivação da multidão —
        eles o buscavam pela comida, não pelos sinais que apontavam
        para algo maior — um convite a examinar as próprias
        motivações ao buscar Deus.`),
        questions: [
          'Você busca a Deus principalmente pelo que ele pode fazer por você, ou por quem ele realmente é?',
          'Que "comida que perece" você tem trabalhado intensamente para conseguir, enquanto negligencia a que "permanece"?',
          'O que significaria, hoje, buscar a Jesus como "pão da vida", não apenas como solução para necessidades imediatas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nunca Terá Fome Quem Vem a Mim',
          text: t(
            `Senhor Jesus, prometeste: "Quem vem a mim jamais terá fome, e quem crê em mim jamais terá sede." Sacia em mim aquela inquietação que nenhuma conquista passageira consegue acalmar. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A promessa de Jesus não é ausência de necessidades materiais, mas saciedade profunda da alma que encontra nele o seu centro.`,
          ),
          questions: [
            'Onde você tem tentado saciar a sede da alma com coisas que logo deixam vazio outra vez?',
            'Como você pode "vir a Jesus" hoje de forma simples e confiante?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Parábola da Ovelha',
        text: t(`Senhor, quando Natã confrontou Davi, não começou com
        acusação direta, mas com uma parábola sobre um homem rico que
        tomou a única ovelha de um pobre. Davi, indignado com a
        injustiça da história, se condenou sem perceber. Ensina-me a
        mesma capacidade de reconhecer injustiça — inclusive quando,
        de alguma forma disfarçada, ela é minha própria. Amém.`),
      },
      meditation: {
        prompt: t(`Natã usa uma história para contornar as defesas que
        Davi certamente teria construído diante de uma acusação
        direta — a parábola permite que a verdade chegue por um
        caminho que desarma a resistência inicial.`),
        questions: [
          'Você reconhece injustiça mais facilmente quando ela está disfarçada numa história do que quando é apontada diretamente em você?',
          'Existe alguma situação em sua vida onde você julgaria duramente outra pessoa, sem perceber que faz algo semelhante?',
          'O que ajudaria você a ouvir uma correção necessária sem construir defesas imediatas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Por Que Desprezaste a Palavra do Senhor?',
          text: t(
            `Senhor, Natã perguntou a Davi por que ele desprezara a tua palavra fazendo o que era mau aos teus olhos. Guarda-me de tratar a tua palavra como opcional quando ela contraria meus desejos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Todo pecado sério começa quando passamos a tratar a palavra de Deus como algo negociável.`,
          ),
          questions: [
            'Em que área você tem negociado com a palavra de Deus em vez de obedecer?',
            'Como manter o coração sensível à correção antes que o erro se agrave?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Tu És Este Homem',
        text: t(`Senhor, depois da parábola, Natã disse a Davi, sem
        rodeios: "Tu és este homem." O momento da verdade chegou, e
        Davi não fugiu dela — reconheceu, confessou, e foi perdoado.
        Ensina-me essa mesma disposição de aceitar a confrontação
        direta quando ela finalmente chega, sem me esconder atrás de
        justificativas. Amém.`),
      },
      meditation: {
        prompt: t(`A resposta de Davi a essa confrontação direta —
        registrada no Salmo 51 — é um dos exemplos mais completos de
        arrependimento genuíno na Escritura, sem minimização nem
        desculpa.`),
        questions: [
          'Como você normalmente reage quando alguém diz, sobre uma falha sua, "tu és este homem" — defesa ou reconhecimento?',
          'O que Davi fez de diferente, depois de confrontado, que tornou possível a restauração?',
          'Existe uma verdade difícil que você precisa ouvir hoje, sem se esconder atrás de justificativas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pequei Contra o Senhor',
          text: t(
            `Senhor, a confissão de Davi foi direta e sem desculpas: "Pequei contra o Senhor." E imediatamente ouviu: "Também o Senhor perdoou o teu pecado." Obrigado porque a confissão sincera encontra perdão imediato. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Davi não culpou as circunstâncias nem outras pessoas; assumiu o pecado diante de Deus e recebeu graça restauradora.`,
          ),
          questions: [
            'Você costuma explicar e justificar seus erros ou confessá-los de forma direta diante de Deus?',
            'Que alívio vem quando você para de se defender e simplesmente confessa?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Cria em Mim um Coração Puro',
        text: t(`Senhor, a oração de Davi depois de confrontado é modelo
        de arrependimento genuíno: "Cria em mim, ó Deus, um coração
        puro, e renova em mim um espírito estável." Ele não pede
        apenas perdão pelo ato, mas transformação da raiz. Que a minha
        própria confissão vá além de lamentar consequências, e busque
        essa mesma renovação profunda que só tu podes dar. Amém.`),
      },
      meditation: {
        prompt: t(`Davi pede criação, não reforma — "cria em mim" é
        linguagem de origem nova, não de conserto do que já existia,
        reconhecendo que a raiz do problema precisa de intervenção
        radical.`),
        questions: [
          'Sua confissão costuma pedir apenas alívio das consequências, ou também transformação da raiz do problema?',
          'O que significaria, para você, pedir a Deus que "crie" algo novo em vez de apenas "conserte" o que já existe?',
          'Que área específica do seu coração precisa dessa mesma renovação profunda hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Me Lances Fora da Tua Presença',
          text: t(
            `Senhor, Davi suplicou: "Não me lances fora da tua presença, e não retires de mim o teu Espírito Santo." Acima de qualquer perda externa, meu maior bem é permanecer perto de ti. Sustenta-me em tua presença hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O verdadeiro arrependimento teme perder a comunhão com Deus mais do que teme perder reputação ou conforto.`,
          ),
          questions: [
            'O que mais pesa para você quando peca: a vergonha diante dos outros ou a distância de Deus?',
            'Como cultivar hoje a alegria da salvação que Davi pediu no Salmo 51?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Um Só Corpo, Muitos Dons',
        text: t(`Senhor, Paulo descreve dons diferentes — apóstolos,
        profetas, evangelistas, pastores, mestres — todos com o mesmo
        propósito: "o aperfeiçoamento dos santos... para edificação do
        corpo de Cristo." Nenhum dom existe isolado; todos servem à
        mesma construção coletiva. Ajuda-me a exercer meu próprio dom
        com humildade, reconhecendo que ele só faz sentido dentro do
        corpo inteiro. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não hierarquiza os dons listados — cada um tem
        função específica dentro do mesmo propósito maior, sem que
        nenhum seja suficiente sozinho para o crescimento completo do
        corpo.`),
        questions: [
          'Você reconhece seu próprio dom como parte de um todo maior, ou tende a vê-lo isoladamente?',
          'Como sua comunidade de fé poderia crescer mais se cada dom fosse exercido com humildade e integração, não competição?',
          'Que dom seu você tem subutilizado, talvez por não reconhecer seu valor dentro do corpo maior?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Seguindo a Verdade em Amor',
          text: t(
            `Senhor, Paulo exorta que, "seguindo a verdade em amor, cresçamos em tudo naquele que é a cabeça, Cristo". Dá-me equilíbrio para não separar verdade de amor nem amor de verdade nas minhas relações. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A maturidade cristã une firmeza na verdade e ternura no amor, evitando tanto a dureza quanto a omissão.`,
          ),
          questions: [
            'Você tende mais para falar a verdade sem amor ou para evitar a verdade por medo de ferir?',
            'Com quem você precisa praticar "a verdade em amor" nesta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Obra de Deus É Esta',
        text: t(`Senhor Jesus, quando perguntaram o que deveriam fazer
        para "praticar as obras de Deus", respondeste com simplicidade
        que talvez tenha surpreendido: "A obra de Deus é esta: Que
        creiais naquele que ele enviou." Não uma lista de tarefas, mas
        confiança em ti. Livra-me de complicar o que tu tornaste
        simples — a fé genuína em ti, da qual todo o resto flui. Amém.`),
      },
      meditation: {
        prompt: t(`A pergunta era sobre "obras" (plural, tarefas a
        cumprir) e a resposta de Jesus é sobre "obra" (singular,
        confiança) — uma reorientação de fazer para crer, sem negar
        que a fé genuína produz ação.`),
        questions: [
          'Você tende a complicar a fé com listas de tarefas, quando Jesus a resume em confiança nele?',
          'O que significaria, hoje, simplificar sua relação com Deus de volta a essa confiança fundamental?',
          'Como a fé genuína "produz obras" mesmo quando a ordem certa começa pela confiança, não pelo esforço?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Verdadeiro Pão Que Dá Vida ao Mundo',
          text: t(
            `Senhor Jesus, disseste que o pão de Deus é aquele que desce do céu e dá vida ao mundo. Alimenta-me hoje com a tua palavra e presença, para que eu viva não só para mim, mas transmitindo vida ao redor. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus não é pão apenas para consumo privado; ele desceu do céu para dar vida ao mundo inteiro.`,
          ),
          questions: [
            'Como a vida que você recebe de Cristo tem alcançado as pessoas ao seu redor?',
            'Qual atitude de fé simples você quer praticar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Coração Puro, Corpo Unido',
        text: t(`Senhor, esta semana trouxe o pão da vida que satisfaz
        de verdade, a parábola que expôs o pecado de Davi, e o corpo
        de Cristo com muitos dons unidos por um propósito. Termino
        pedindo o mesmo coração puro que Davi buscou, e a mesma
        simplicidade de fé que Jesus ensinou: crer naquele que Deus
        enviou. Amém.`),
      },
      meditation: {
        prompt: t(`Da confrontação de Natã ao pão da vida, a semana
        revelou o mesmo movimento: reconhecer honestamente a própria
        necessidade, e buscar em Deus — não em substitutos — o que
        realmente satisfaz.`),
        questions: [
          'Qual dos temas desta semana — o pão da vida, a confissão de Davi, ou o corpo unido de Efésios — mais te desafiou?',
          'Que "coração puro" você quer pedir a Deus nesta semana que começa?',
          'Como você quer exercer seu dom dentro da comunidade de fé nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Renovados na Graça e na Verdade',
          text: t(
            `Senhor, ao fechar a semana, agradeço porque teu perdão restaura quem confessa e teu pão sustenta quem crê. Guia-me na próxima semana para crescer em amor e verdade no teu corpo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Confissão sincera, coração renovado e fé em Cristo formam o caminho para uma semana mais firme e transparente.`,
          ),
          questions: [
            'O que você aprendeu sobre arrependimento e perdão nesta semana?',
            'Como você quer servir ao corpo de Cristo nos próximos dias?',
          ],
        },
      },
    },
  },
];

// Próprio 14 — 2 Samuel 18:5-9, 15, 31-33 · Salmo 130 · Efésios 4:25-5:2 · João 6:35, 41-51
const proper14: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Este É o Pão que Desceu do Céu',
        text: t(`Senhor Jesus, quando declaraste "eu sou o pão que
        desceu do céu", os que te conheciam desde criança murmuraram:
        "Não é Jesus, o filho de José, cujo pai e mãe nós conhecemos?"
        A familiaridade humana obscureceu o mistério divino. Ajuda-me
        a não deixar que o que já conheço sobre ti me impeça de
        continuar descobrindo quem realmente és. Amém.`),
      },
      meditation: {
        prompt: t(`A murmuração da multidão nasce exatamente da mesma
        familiaridade que impediu Nazaré de reconhecer Jesus (Próprio
        9) — conhecer a origem humana de alguém pode obscurecer o que
        Deus está fazendo através dele.`),
        questions: [
          'Você já deixou o que "já sabe" sobre Jesus limitar sua disposição de continuar descobrindo quem ele é?',
          'Que familiaridade — com pessoas, com a fé, com hábitos — tem impedido você de ver o extraordinário no comum?',
          'O que ajudaria você a se aproximar de Jesus com o mesmo assombro de quem o encontra pela primeira vez?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Murmureis Entre Vós',
          text: t(
            `Senhor Jesus, respondeste à crítica da multidão dizendo: "Não murmureis entre vós." Quando a tua palavra confronta minhas ideias prévias, cala em mim a murmuração e abre espaço para a escuta humilde. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A murmuração fecha os ouvidos ao ensino; a escuta humilde permite que a verdade de Deus nos alcance.`,
          ),
          questions: [
            'Em que situações você tende a murmurar ou criticar em vez de perguntar a Deus o que ele quer ensinar?',
            'Como substituir a murmuração por curiosidade reverente hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Meu Filho Absalão',
        text: t(`Senhor, mesmo depois que Absalão se rebelou contra ele e
        buscou seu trono, Davi ordenou que fosse tratado "brandamente"
        — e quando morreu, chorou com um lamento que atravessa os
        séculos: "Meu filho Absalão, meu filho, meu filho Absalão!
        quem me dera que eu morrera por ti!" O amor de pai não se
        apagou nem diante da traição mais profunda. Ensina-me esse
        mesmo amor que persiste, mesmo quando ferido. Amém.`),
      },
      meditation: {
        prompt: t(`Davi, como rei, tinha justificativa legítima para
        tratar Absalão como inimigo derrotado — e ainda assim seu
        primeiro instinto, mesmo antes da rebelião chegar ao fim, foi
        proteção paternal.`),
        questions: [
          'Existe alguém que te traiu profundamente, mas por quem você ainda sente amor genuíno, como Davi sentia por Absalão?',
          'Como você equilibra justiça necessária com o amor que persiste mesmo diante da traição?',
          'O que esse lamento de Davi revela sobre o próprio coração de Deus por filhos que se rebelam?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tratai Brandamente o Jovem',
          text: t(
            `Senhor, antes mesmo da batalha, Davi pediu aos comandantes: "Tratai brandamente por amor de mim o jovem Absalão." Dá-me um coração capaz de interceder por quem está em erro, desejando restauração antes de castigo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O pedido de brandura mostra que Davi não desejava vingança, mas a preservação da vida do filho rebelde.`,
          ),
          questions: [
            'Por quem você precisa orar hoje pedindo misericórdia e restauração, mesmo tendo motivos para estar magoado?',
            'Como a brandura pode coexistir com limites firmes em suas relações?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Batalha e a Árvore',
        text: t(`Senhor, Absalão morreu preso pelos cabelos numa árvore,
        "pendurado entre o céu e a terra" — imagem de alguém que não
        pertencia mais a lugar nenhum, nem à vida que abandonou nem à
        que buscava tomar à força. Que eu não persiga posições ou
        vitórias através de caminhos que me deixam, no fim, sem lugar
        nenhum para pertencer. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem de Absalão "entre o céu e a terra" é
        poderosa e trágica — ele buscou um trono que não lhe pertencia
        e terminou sem lugar nenhum, nem no céu nem na terra.`),
        questions: [
          'Existe alguma busca sua por posição ou reconhecimento que, olhando bem, poderia te deixar "sem lugar", como Absalão?',
          'O que ajudaria você a buscar seu lugar de pertencimento de forma legítima, sem tentar tomá-lo à força?',
          'Como a ambição desmedida de Absalão contrasta com a paciência que Davi teve esperando o trono no seu tempo certo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Vitória Que Virou Luto',
          text: t(
            `Senhor, naquele dia a vitória militar do exército se transformou em luto para o rei. Livra-me de vencer discussões ou disputas às custas de destruir relacionamentos preciosos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Há vitórias externas que custam caro demais por dentro; o sucesso sem amor deixa um rastro de tristeza.`,
          ),
          questions: [
            'Você já "venceu" uma discussão e depois percebeu que perdeu algo muito mais valioso na relação?',
            'Onde você pode escolher a reconciliação em vez de provar que está certo hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Aguardo ao Senhor',
        text: t(`Senhor, o salmista descreve uma espera intensa: "a
        minha alma anseia pelo Senhor, mais do que os guardas pelo
        romper da manhã." Não é espera passiva, mas anseio ativo,
        vigilante. Ensina-me essa mesma qualidade de espera — não
        resignação cansada, mas expectativa desperta pelo que sei que
        virá. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem dos guardas noturnos esperando o amanhecer
        comunica urgência e alívio combinados — eles sabem que a
        manhã virá, mas ainda assim a esperam com atenção total.`),
        questions: [
          'Sua espera por Deus é mais parecida com resignação cansada ou com o anseio vigilante dos guardas pela manhã?',
          'Que "amanhecer" você está esperando hoje, com certeza de que virá, mas ainda sem vê-lo?',
          'O que ajudaria você a esperar com mais vigilância ativa, não apenas passividade?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Observares as Iniquidades',
          text: t(
            `Senhor, o salmo pergunta com realismo: "Se tu, Senhor, observares as iniquidades, Senhor, quem subsistirá?" Mas logo responde: "Contigo está o perdão, para que sejas temido." Obrigado porque tua misericórdia abre o caminho de volta. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ninguém subsiste diante de Deus por mérito próprio; é o perdão divino que gera reverência verdadeira e esperança.`,
          ),
          questions: [
            'Como a certeza do perdão de Deus te encoraja a se aproximar dele com honestidade hoje?',
            'Em que área você precisa descansar na misericórdia de Deus em vez de tentar se justificar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Andai em Amor',
        text: t(`Senhor, Paulo pede: "Sede benignos uns para com os
        outros, misericordiosos, perdoando-vos uns aos outros, como
        também Deus vos perdoou em Cristo... andai em amor, como
        também Cristo vos amou." O padrão do meu perdão é o teu
        perdão a mim — não menor, não condicional. Ajuda-me a perdoar
        com essa mesma generosidade que já recebi. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo não pede perdão genérico — pede perdão "como
        também Deus vos perdoou em Cristo", estabelecendo um padrão
        específico e generoso, não um mínimo aceitável.`),
        questions: [
          'Seu perdão aos outros normalmente reflete o padrão generoso do perdão que você recebeu de Deus, ou é mais condicional?',
          'Existe alguém que você precisa perdoar hoje com o mesmo padrão que Cristo usou para perdoar você?',
          'O que significa, na prática, "andar em amor" — não apenas sentir, mas viver ativamente essa disposição?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Entristeçais o Espírito Santo',
          text: t(
            `Senhor, Paulo adverte: "Não entristeçais o Espírito Santo de Deus, no qual fostes selados." Guarda minha língua da maledicência, meu coração da amargura, e minhas palavras para que edifiquem quem ouve. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O Espírito Santo habita em nós e se entristece com palavras que ferem e rancores guardados; a santidade cotidiana passa pelo que falamos.`,
          ),
          questions: [
            'Suas palavras recentes têm edificado ou entristecido as pessoas ao seu redor?',
            'Que palavra de encorajamento ou verdade você pode oferecer hoje a alguém?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ninguém Pode Vir a Mim',
        text: t(`Senhor Jesus, disseste: "Ninguém pode vir a mim, se o
        Pai que me enviou não o trouxer." A vinda a ti não é conquista
        própria, mas resposta a uma atração que o próprio Pai
        provoca. Isso me liberta de qualquer orgulho sobre minha
        própria busca espiritual, e me convida à gratidão por ter sido
        atraído até ti. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus atribui a iniciativa da vinda a ele
        completamente ao Pai — mesmo a busca humana por Deus tem
        origem divina, não apenas esforço humano independente.`),
        questions: [
          'Você já pensou na sua própria busca por Deus como resposta a algo que ele já estava fazendo, e não conquista própria sua?',
          'Como isso muda a forma como você vê pessoas que ainda não creem — seriam elas simplesmente "não atraídas ainda"?',
          'O que significa, para você, gratidão por ter sido "trazido" ao invés de orgulho por ter "chegado" sozinho?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todo Aquele Que Ouve e Aprende do Pai',
          text: t(
            `Senhor Jesus, disseste que "todo aquele que do Pai ouviu e aprendeu vem a mim". Dá-me um coração ensinável, disposto a ouvir a voz do Pai e a seguir até ti todos os dias. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A fé viva continua aprendendo do Pai; quem se fecha para aprender se afasta da fonte da vida.`,
          ),
          questions: [
            'O que você sente que Deus está te ensinando nesta fase da vida?',
            'Como manter um espírito ensinável diante das Escrituras hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Amor que Persiste, Espera que Vigia',
        text: t(`Senhor, esta semana trouxe o pão que desceu do céu
        obscurecido pela familiaridade, o amor de pai de Davi que
        persistiu além da traição, e a espera vigilante do salmista.
        Termino pedindo: que eu continue descobrindo quem tu és sem me
        acomodar ao que já conheço, que eu ame com generosidade mesmo
        quando ferido, e que eu espere com vigilância ativa. Amém.`),
      },
      meditation: {
        prompt: t(`Do amor incondicional de Davi por Absalão ao perdão
        generoso pedido por Paulo, a semana revelou o mesmo padrão de
        amor que reflete, mesmo imperfeitamente, o próprio caráter de
        Deus.`),
        questions: [
          'Qual dos temas desta semana — o pão que desceu do céu, o lamento de Davi, ou o perdão generoso — mais tocou você?',
          'Que espera vigilante você quer cultivar na semana que começa?',
          'Como você quer amar com mais generosidade, mesmo diante de mágoas recentes?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Imitadores de Deus Como Filhos Amados',
          text: t(
            `Senhor, encerrando a semana, acolho o chamado de Efésios: "Sede, pois, imitadores de Deus, como filhos amados." Que o perdão recebido e o pão que dá vida moldem meus passos na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Imitar a Deus não é peso legalista, mas resposta natural de filhos amados que aprenderam a perdoar e andar em amor.`,
          ),
          questions: [
            'Em que relação você quer praticar a imitação do amor de Deus na semana que vem?',
            'O que desta semana você quer guardar em oração?',
          ],
        },
      },
    },
  },
];

// Próprio 15 — 1 Reis 2:10-12; 3:3-14 · Salmo 111 · Efésios 5:15-20 · João 6:51-58
const proper15: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Comer a Minha Carne, Beber o Meu Sangue',
        text: t(`Senhor Jesus, disseste palavras que escandalizaram até
        os teus seguidores mais próximos: "Se não comerdes a carne do
        Filho do homem, e não beberdes o seu sangue, não tereis vida
        em vós mesmos." Linguagem chocante para apontar para uma
        verdade real — que a vida vem de uma união profunda contigo,
        não de proximidade superficial. Ensina-me essa intimidade real,
        não apenas contato distante. Amém.`),
      },
      meditation: {
        prompt: t(`A linguagem física e chocante de "comer carne e beber
        sangue" era deliberadamente perturbadora para forçar os
        ouvintes a considerar o quão profunda e íntima a união com
        Cristo realmente precisa ser.`),
        questions: [
          'Sua relação com Jesus é de proximidade superficial ou de união profunda, como a imagem radical que ele usa aqui?',
          'O que significa, para você, "permanecer" em Cristo de forma tão íntima quanto essa linguagem sugere?',
          'Como a comunhão (ceia) ajuda a tornar concreta essa intimidade que Jesus descreve aqui?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Permanece em Mim e Eu Nele',
          text: t(
            `Senhor Jesus, prometeste: "Quem come a minha carne e bebe o meu sangue permanece em mim e eu nele." Não quero apenas visitar tua presença aos domingos, mas habitar em ti todos os dias. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Permanecer em Cristo é habitação mútua e contínua, não um encontro esporádico.`,
          ),
          questions: [
            'Em que momentos do dia você mais facilmente se desconecta da consciência de permanecer em Cristo?',
            'Que prática simples pode ajudar você a voltar a essa morada hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Um Coração Entendido',
        text: t(`Senhor, quando ofereceste a Salomão qualquer coisa que
        pedisse, ele não escolheu riquezas nem vida longa, mas "um
        coração entendido para julgar o teu povo... para discernir
        entre o bem e o mal." Ensina-me a reordenar minhas próprias
        prioridades de oração — pedindo, antes de conforto, a
        sabedoria para discernir bem nas decisões que tenho diante de
        mim. Amém.`),
      },
      meditation: {
        prompt: t(`Salomão pede sabedoria especificamente a serviço de
        outros — "para julgar o teu povo" — não para benefício próprio
        isolado; o pedido está enraizado em responsabilidade pelos
        outros.`),
        questions: [
          'Se Deus te oferecesse hoje qualquer coisa que pedisses, o que você pediria — e como isso se compara ao pedido de Salomão?',
          'Existe alguma decisão atual em que você precisa mais de discernimento do que de força de vontade?',
          'Como você pode orar, esta semana, por sabedoria a serviço de outros, não apenas para benefício próprio?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Sou Apenas Uma Criança',
          text: t(
            `Senhor, antes de pedir sabedoria, Salomão confessou: "Eu sou apenas uma criança; não sei como sair nem como entrar." O verdadeiro discernimento começa quando reconheço que não dou conta sozinho. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A humildade de admitir limitação é a porta pela qual a sabedoria de Deus entra.`,
          ),
          questions: [
            'Onde você tem tentado agir com autossuficiência em vez de admitir que precisa da direção de Deus?',
            'Qual responsabilidade atual exige que você peça ajuda com humildade hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Que Não Pediste',
        text: t(`Senhor, além da sabedoria pedida, deste a Salomão "o
        que não pediste, assim riquezas como glória" — generosidade
        que excedeu o próprio pedido. Reconheço que muitas vezes peço
        pouco, limitado pela minha própria imaginação sobre o que é
        razoável esperar de ti. Ensina-me a pedir com ousadia o que
        realmente importa, confiando que a tua generosidade pode
        ultrapassar até mesmo os meus pedidos mais corajosos. Amém.`),
      },
      meditation: {
        prompt: t(`A generosidade de Deus a Salomão não substitui o
        pedido original por sabedoria — vem como adição a ele,
        sugerindo que buscar primeiro o que é certo não exclui
        receber também bênçãos adicionais não solicitadas.`),
        questions: [
          'Você tende a pedir pouco a Deus, limitado pela própria imaginação sobre o que é razoável?',
          'Que pedido "certo" você tem feito consistentemente que talvez venha acompanhado de bênçãos que você nem imaginava pedir?',
          'Como equilibrar pedir ousadamente com manter as prioridades certas, como Salomão fez ao pedir sabedoria antes de riqueza?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Andares Nos Meus Caminhos',
          text: t(
            `Senhor, ao abençoar Salomão, lembraste que o caminho da vida plena passa por guardar os teus estatutos e mandamentos. Que as tuas bênçãos nunca me afastem da obediência simples a ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `As dádivas de Deus não substituem a caminhada fiel com ele; a bênção tem propósito dentro da aliança.`,
          ),
          questions: [
            'Você tem cuidado da sua fidelidade a Deus tanto nos momentos de abundância quanto nos de necessidade?',
            'Em que área a obediência precisa vir antes da busca por conforto?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Dá Mantimento aos Que o Temem',
        text: t(`Senhor, o salmo celebra: "Dá mantimento aos que o
        temem; lembra-se sempre do seu pacto." E acrescenta: "O temor
        do Senhor é o princípio da sabedoria." Não é medo paralisante,
        mas reverência que orienta a vida inteira. Que essa reverência
        marque minhas decisões hoje, não como restrição, mas como
        fundamento de sabedoria genuína. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo une provisão prática ("dá mantimento") com
        reverência espiritual ("o temor do Senhor") — a sabedoria
        bíblica não separa o cuidado material do respeito reverente a
        Deus.`),
        questions: [
          'Sua compreensão do "temor do Senhor" é mais próxima de medo paralisante ou de reverência que orienta boas escolhas?',
          'Como você vê a provisão de Deus e a reverência a ele conectadas na sua própria vida?',
          'O que mudaria se você buscasse reverência genuína a Deus, em vez de apenas cumprimento externo de regras?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Grandes São as Tuas Obras, Senhor',
          text: t(
            `Senhor, o salmista proclama: "Grandes são as obras do Senhor, procuradas por todos os que nelas têm prazer." Abre meus olhos hoje para admirar com alegria o que tens feito na criação e na minha história. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A sabedoria também nasce da admiração atenta pelas obras de Deus, não apenas da resolução de problemas.`,
          ),
          questions: [
            'Que obra de Deus você pode contemplar hoje com gratidão e prazer?',
            'Como a admiração por Deus reduz a ansiedade do dia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Enchei-vos do Espírito',
        text: t(`Senhor, Paulo pede: "não vos embriagueis com vinho, no
        qual há devassidão, mas enchei-vos do Espírito, falando entre
        vós em salmos, hinos, e cânticos espirituais... sempre dando
        graças por tudo." O contraste é entre duas formas de
        "enchimento" — uma que destrói, outra que edifica. Ajuda-me a
        buscar aquilo que realmente me preenche, não substitutos
        vazios. Amém.`),
      },
      meditation: {
        prompt: t(`Paulo contrasta diretamente embriaguez e enchimento
        do Espírito — ambos alteram o estado de alguém, mas com
        resultados completamente opostos: devassidão de um lado,
        gratidão e louvor do outro.`),
        questions: [
          'Que "vinho" — substituto vazio, busca por alívio momentâneo — você tem usado para se "encher" de algo que não edifica?',
          'O que significaria, na prática, buscar ser "cheio do Espírito" da mesma forma intensa que outros buscam outros preenchimentos?',
          'Como cantar, agradecer e louvar poderiam se tornar hábitos mais constantes na sua vida diária?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Remindo o Tempo, Porque os Dias São Maus',
          text: t(
            `Senhor, Paulo exorta: "Vede prudentemente como andais, não como néscios, mas como sábios, remindo o tempo." Ensina-me a usar minhas horas com propósito e discernimento, sem desperdiçar o dia. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Sabedoria prática em Efésios 5 significa aproveitar cada oportunidade do tempo presente para o bem e para a vontade de Deus.`,
          ),
          questions: [
            'Onde você tem desperdiçado tempo em distrações que não edificam?',
            'Qual oportunidade de fazer o bem você pode aproveitar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vive Por Mim',
        text: t(`Senhor Jesus, disseste: "Assim como o Pai, que vive, me
        enviou, e eu vivo pelo Pai, assim, quem de mim se alimenta,
        também viverá por mim." Há uma cadeia de dependência vital —
        o Pai, o Filho, e quem se alimenta dele. Ajuda-me a viver essa
        mesma dependência consciente, não autossuficiência disfarçada
        de espiritualidade. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus descreve sua própria relação com o Pai
        ("eu vivo pelo Pai") como modelo para nossa relação com ele —
        dependência vital, não independência espiritual autossuficiente.`),
        questions: [
          'Você vive consciente dessa dependência vital de Cristo, ou tenta manter uma espiritualidade autossuficiente?',
          'O que significa, na prática, "viver por" Jesus — não apenas seguir regras, mas depender dele como fonte de vida?',
          'Como essa cadeia de dependência (Pai-Filho-você) muda a forma como você entende sua própria fé?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Viverá Para Sempre',
          text: t(
            `Senhor Jesus, quem come deste pão "viverá para sempre". Em um mundo marcado pela pressa e pela finitude, firma meu coração na esperança da vida eterna que já começa em comunhão contigo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A promessa da vida eterna não é apenas consolo futuro, mas horizonte que dá sentido e calma ao presente.`,
          ),
          questions: [
            'Como a perspectiva da eternidade muda o peso das preocupações de hoje?',
            'O que significa alimentar-se de Cristo como pão vivo neste dia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Sabedoria e Vida Preenchida',
        text: t(`Senhor, esta semana trouxe a intimidade radical com
        Cristo, o pedido sábio de Salomão, e o convite a ser cheio do
        Espírito em vez de substitutos vazios. Termino pedindo: que eu
        busque, como Salomão, sabedoria acima de riquezas, e que eu
        viva, de fato, dependente de ti como fonte de vida real, não
        apenas religiosidade superficial. Amém.`),
      },
      meditation: {
        prompt: t(`Do pedido sábio de Salomão à intimidade radical
        pedida por Jesus, a semana revelou o mesmo convite: buscar o
        que realmente importa, não o que parece suficiente à primeira
        vista.`),
        questions: [
          'Qual dos temas desta semana — a intimidade com Cristo, a sabedoria de Salomão, ou ser cheio do Espírito — mais te desafiou?',
          'Que pedido ousado de sabedoria você quer fazer a Deus nesta semana que começa?',
          'Como você quer viver mais dependente de Cristo, e menos de substitutos que não edificam?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Discernimento e Gratidão Para a Semana',
          text: t(
            `Senhor, ao encerrar a semana, peço um coração entendido como o de Salomão e um espírito cheio de gratidão como o de Efésios 5. Guia meus passos na próxima semana com sabedoria e reverência. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Sabedoria para discernir e gratidão no Espírito caminham juntas na vida cristã madura.`,
          ),
          questions: [
            'Pelo que você quer dar graças a Deus ao fechar esta semana?',
            'Qual decisão da próxima semana você quer entregar hoje à sabedoria de Deus?',
          ],
        },
      },
    },
  },
];

// Próprio 16 — 1 Reis 8:(1,6,10-11), 22-30, 41-43 · Salmo 84 · Efésios 6:10-20 · João 6:56-69
const proper16: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Para Quem Iremos?',
        text: t(`Senhor Jesus, quando muitos discípulos, escandalizados
        com teu ensino difícil, "voltaram para trás e não andaram mais
        contigo", perguntaste aos doze: "Quereis vós também
        retirar-vos?" E Pedro respondeu: "Senhor, para quem iremos
        nós? Tu tens as palavras da vida eterna." Que essa mesma
        pergunta me ancore quando teu ensino for difícil demais para
        aceitar facilmente. Amém.`),
      },
      meditation: {
        prompt: t(`Pedro não afirma ter compreendido totalmente o
        ensino difícil de Jesus — sua permanência se baseia não em
        entendimento completo, mas em não ter alternativa melhor: "para
        quem iremos?"`),
        questions: [
          'Existe algum ensino de Jesus que você acha difícil de aceitar totalmente, mas ainda assim escolhe permanecer com ele?',
          'O que significa, para você, permanecer na fé não porque entendeu tudo, mas porque não há lugar melhor para ir?',
          'Como a resposta de Pedro modela uma fé honesta, sem fingir compreensão que ainda não tem?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nós Temos Crido e Conhecido',
          text: t(
            `Senhor Jesus, Pedro completou sua resposta dizendo: "E nós temos crido e conhecido que tu és o Santo de Deus." Mesmo quando não entendo todos os teus caminhos, sei quem tu és. Firma minha confiança no teu caráter. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A fé madura não se apoia em ter todas as respostas, mas em conhecer a quem confiamos nossa vida.`,
          ),
          questions: [
            'O que você já conhece sobre o caráter de Jesus que te sustenta quando surgem dúvidas?',
            'Como responder hoje com fidelidade quando uma palavra de Deus parece exigente?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Glória do Senhor Encheu a Casa',
        text: t(`Senhor, quando o templo foi dedicado, "uma nuvem
        encheu a casa do Senhor; de modo que os sacerdotes não podiam
        ter-se em pé para ministrarem." A tua presença literalmente
        interrompeu o serviço religioso planejado — a glória excedeu
        os rituais preparados para recebê-la. Que eu esteja aberto a
        interrupções semelhantes na minha própria vida de adoração,
        quando tua presença exceder meus planos cuidadosos. Amém.`),
      },
      meditation: {
        prompt: t(`A glória de Deus não se ajustou às cerimônias
        planejadas pelos sacerdotes — ela as interrompeu, mostrando
        que a presença real de Deus sempre excede qualquer estrutura
        que tentamos criar para contê-la.`),
        questions: [
          'Você deixa espaço, na sua adoração, para que a presença de Deus interrompa seus planos cuidadosamente preparados?',
          'Já viveu um momento em que a presença de Deus excedeu completamente o que você esperava daquele culto ou oração?',
          'O que ajudaria você a estar mais aberto a essas interrupções sagradas?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ouve Desde os Céus e Perdoa',
          text: t(
            `Senhor, na oração de dedicação, Salomão pediu repetidas vezes: "Ouve tu nos céus, e perdoa." Obrigado porque tua casa é lugar de misericórdia para quem volta o coração para ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O templo na oração de Salomão não é monumento de orgulho nacional, mas endereço de misericórdia e perdão.`,
          ),
          questions: [
            'Você se aproxima de Deus confiando mais na sua própria constância ou na disposição dele de ouvir e perdoar?',
            'Por quem você pode interceder hoje pedindo o perdão e a restauração de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Habitaria Deus na Terra?',
        text: t(`Senhor, diante do templo recém-construído, Salomão fez
        a pergunta certa: "na verdade, habitaria Deus na terra? Eis
        que o céu, e até o céu dos céus, não te podem conter; quanto
        menos esta casa que edifiquei!" Mesmo tendo construído o
        templo mais glorioso de sua época, ele reconheceu que nenhuma
        estrutura humana poderia realmente te conter. Ensina-me essa
        mesma humildade diante de qualquer coisa que eu construa em
        teu nome. Amém.`),
      },
      meditation: {
        prompt: t(`Salomão, mesmo tendo investido anos e recursos
        imensos no templo, reconhece publicamente sua insuficiência
        diante da grandeza de Deus — humildade rara diante da própria
        obra concluída.`),
        questions: [
          'Você já construiu algo — ministério, projeto, estrutura — que, mesmo bem-feito, precisa da mesma humildade que Salomão demonstrou?',
          'O que significa reconhecer que nenhuma estrutura humana pode "conter" verdadeiramente a presença de Deus?',
          'Como essa humildade muda a forma como você trata os espaços e estruturas religiosas que você valoriza?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Todos os Povos Te Conheçam',
          text: t(
            `Senhor, Salomão orou também pelo estrangeiro que viesse de longe por causa do teu grande nome, para que todos os povos da terra te conheçam. Alarga meu coração para acolher quem ainda está longe de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Desde o Antigo Testamento, o propósito da casa de Deus inclui o estrangeiro e todas as nações.`,
          ),
          questions: [
            'Sua comunidade de fé tem sido acolhedora para quem vem "de longe" ou ainda é fechada em si mesma?',
            'Como você pode ser ponte para alguém conhecer a Deus esta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Quão Amável São os Teus Tabernáculos',
        text: t(`Senhor, o salmista suspira: "Quão amável são os teus
        tabernáculos, ó Senhor dos exércitos! A minha alma suspira!
        sim, desfalece pelos átrios do Senhor." E acrescenta:
        "vale mais um dia nos teus átrios do que em outra parte mil."
        Que eu cultive esse mesmo desejo genuíno pela tua presença, não
        obrigação religiosa, mas anseio real. Amém.`),
      },
      meditation: {
        prompt: t(`A linguagem do salmo é fisicamente intensa — "a alma
        desfalece" — descrevendo um anseio pela presença de Deus tão
        real quanto fome ou sede física.`),
        questions: [
          'Sua relação com a presença de Deus se parece mais com obrigação cumprida ou com o anseio físico descrito neste salmo?',
          'O que significa para você que "vale mais um dia nos átrios do Senhor do que mil em outra parte"?',
          'Como você pode cultivar esse desejo genuíno pela presença de Deus, não apenas cumprimento de rotina religiosa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'De Força em Força',
          text: t(
            `Senhor, bem-aventurados aqueles cuja força está em ti; ao passarem pelo vale árido, fazem dele um manancial e vão "de força em força". Sustenta minha caminhada mesmo nos trechos secos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O peregrino do Salmo 84 não evita o vale árido, mas o atravessa transformado pela força que vem de Deus.`,
          ),
          questions: [
            'Que "vale árido" você está atravessando hoje que precisa da força renovadora de Deus?',
            'Onde você tem buscado forças para continuar caminhando?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Toda a Armadura de Deus',
        text: t(`Senhor, Paulo pede que nos revistamos "de toda a
        armadura de Deus" para resistir "no dia mau" — a verdade
        como cinto, a justiça como couraça, o evangelho da paz como
        calçado, a fé como escudo, a salvação como capacete, e a
        Palavra como espada. Que eu não enfrente as batalhas
        espirituais desarmado, confiando apenas na minha própria
        força. Amém.`),
      },
      meditation: {
        prompt: t(`Cada peça da armadura descrita por Paulo corresponde
        a uma virtude específica — a imagem não é decorativa, mas
        estratégica: cada elemento espiritual protege uma vulnerabilidade
        específica na luta real.`),
        questions: [
          'Qual peça dessa armadura — verdade, justiça, paz, fé, salvação, Palavra — você tem negligenciado mais na sua vida espiritual?',
          'Que "dia mau" você está enfrentando, ou pode enfrentar em breve, que exige essa proteção completa?',
          'O que significaria, na prática, "vestir" essa armadura de forma intencional hoje, não apenas conhecer a metáfora?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Orando em Todo Tempo no Espírito',
          text: t(
            `Senhor, depois de descrever toda a armadura, Paulo conclui: "orando em todo tempo com toda oração e súplica no Espírito". Que a oração não seja meu último recurso, mas a respiração de toda a minha luta. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A armadura de Efésios 6 só funciona em movimento quando revestida de oração vigilante por nós e pelos irmãos.`,
          ),
          questions: [
            'A oração tem sido sua primeira reação ou seu último recurso diante das pressões do dia?',
            'Por qual irmão ou irmã você pode vigiar em oração hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Espírito e Vida',
        text: t(`Senhor Jesus, diante do escândalo dos discípulos com teu
        ensino difícil, esclareceste: "O espírito é o que vivifica, a
        carne para nada aproveita; as palavras que eu vos tenho dito
        são espírito e são vida." Ajuda-me a buscar sempre a
        substância espiritual por trás das tuas palavras, não apenas
        interpretações literais que perdem o real significado. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus esclarece que sua linguagem chocante sobre
        "comer carne e beber sangue" apontava para realidade
        espiritual, não instrução literal — um lembrete de que suas
        palavras sempre carregam profundidade além do sentido
        superficial.`),
        questions: [
          'Você já interpretou algo de Jesus de forma tão literal que perdeu o real significado espiritual pretendido?',
          'O que significa, para você, buscar "espírito e vida" nas palavras de Jesus, não apenas cumprimento superficial?',
          'Que ensino de Jesus você precisa reconsiderar com essa lente — buscando profundidade espiritual, não apenas literalidade?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Duro É Este Discurso',
          text: t(
            `Senhor Jesus, muitos disseram "duro é este discurso; quem o pode ouvir?" e se afastaram. Quando a tua palavra me confrontar ou parecer difícil, dá-me humildade para permanecer e aprender contigo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A dificuldade de um ensino de Jesus não é motivo para recuar, mas convite para depender do Espírito que vivifica.`,
          ),
          questions: [
            'Como você costuma reagir quando a Bíblia confronta uma preferência sua?',
            'Que verdade difícil de Jesus você precisa acolher com humildade hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Palavras da Vida Eterna',
        text: t(`Senhor, esta semana trouxe a fidelidade de Pedro
        mesmo sem compreensão total, a glória que excedeu o templo de
        Salomão, e a armadura completa que nos protege na batalha
        espiritual. Termino pedindo: que eu diga, como Pedro, "para
        quem iremos? Tu tens as palavras da vida eterna" — e que eu
        vista a armadura completa para os desafios que virão. Amém.`),
      },
      meditation: {
        prompt: t(`Da fidelidade humilde de Pedro à armadura completa de
        Efésios, a semana revelou que permanecer fiel exige tanto
        confiança simples quanto preparação intencional para a
        batalha espiritual real.`),
        questions: [
          'Qual dos temas desta semana — a fidelidade de Pedro, a glória que excedeu o templo, ou a armadura de Deus — mais tocou você?',
          'Que peça da armadura de Deus você quer vestir com mais intenção esta semana?',
          'Como você quer responder, nos próximos dias, à pergunta "para quem iremos?"',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Firmes na Tua Casa e na Tua Força',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque tuas palavras são espírito e vida e tua força sustenta quem atravessa o vale árido. Guia-me na próxima semana em oração vigilante e fé perseverante. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Permanecer em Cristo, desejar sua presença e revestir-se da sua armadura formam um só caminho de perseverança.`,
          ),
          questions: [
            'Onde você percebeu a força de Deus nesta semana?',
            'Com que propósito de oração você quer iniciar a próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 17 — Cânticos 2:8-13 · Salmo 45:1-2, 6-9 · Tiago 1:17-27 · Marcos 7:1-8, 14-15, 21-23
const proper17: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'O Que Contamina Vem de Dentro',
        text: t(`Senhor Jesus, diante da crítica dos fariseus sobre mãos
        não lavadas, ensinaste que "nada há fora do homem que,
        entrando nele, possa contaminá-lo; mas o que sai do homem,
        isso é que o contamina." A pureza real é do coração, não de
        rituais externos. Examina meu próprio coração, de onde
        procedem "os maus pensamentos" — não apenas minhas ações
        visíveis. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não descarta toda prática ritual, mas reordena
        prioridades — o coração, não os rituais externos, é a fonte
        real da pureza ou impureza que importa a Deus.`),
        questions: [
          'Você tende a focar mais em aparência externa de piedade do que na condição real do seu coração?',
          'Qual dos "maus pensamentos" listados por Jesus (inveja, soberba, cobiça, entre outros) você reconhece mais em si mesmo?',
          'O que significaria, na prática, cuidar mais da raiz interior do que da aparência religiosa externa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Este Povo Honra-Me Com os Lábios',
          text: t(
            `Senhor Jesus, citaste o profeta Isaías: "Este povo honra-me com os lábios, mas o seu coração está longe de mim." Não quero uma fé de fachada; aproxima o meu coração de ti hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `É possível manter uma rotina religiosa impecável com os lábios enquanto o coração permanece distante de Deus.`,
          ),
          questions: [
            'Onde suas palavras de fé têm ido mais rápido do que a entrega real do seu coração?',
            'O que aproxima seu coração de Deus hoje de forma sincera?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Voz do Meu Amado',
        text: t(`Senhor, a poesia de Cânticos descreve um amado que
        chama: "Levanta-te, amada minha, formosa minha, e vem." É
        imagem de amor que convida, não que exige — que celebra a
        chegada da primavera, o florescer, o canto das aves. Que eu
        reconheça, na minha própria vida espiritual, esse mesmo
        convite amoroso a te seguir, não obrigação fria. Amém.`),
      },
      meditation: {
        prompt: t(`A tradição cristã sempre leu Cânticos também como
        alegoria do amor de Deus pelo seu povo — um convite alegre e
        florescente, não uma exigência pesada.`),
        questions: [
          'Sua relação com Deus se parece mais com convite amoroso ou obrigação pesada?',
          'Que "inverno" — período difícil ou distante espiritualmente — você sente que já passou, dando lugar a um novo florescer?',
          'Como você pode responder hoje ao convite "levanta-te e vem" que Deus faz à sua vida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Passou o Inverno, Cessou a Chuva',
          text: t(
            `Senhor, o cântico anuncia que o inverno já passou e as flores aparecem na terra. Obrigado porque as estações secas não duram para sempre; desperta em mim a alegria da tua estação nova. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O amor de Deus traz renovação depois dos invernos da alma, convidando a sair do abrigo fechado para a vida.`,
          ),
          questions: [
            'Que sinal de renovação espiritual você já consegue perceber na sua vida hoje?',
            'O que impede você de responder com alegria ao convite de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Graça Se Derramou nos Teus Lábios',
        text: t(`Senhor, o salmo celebra um rei cujos lábios têm graça
        derramada, cujo trono é de equidade, que "amou a justiça e
        odiou a iniquidade." A tradição cristã lê nesse retrato uma
        antecipação de Cristo, o Rei perfeito. Que eu busque, na
        minha própria fala e liderança, ainda que imperfeita, refletir
        algo dessa graça e justiça combinadas. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo une graça na fala e justiça na ação — um
        retrato de liderança que não separa gentileza de retidão,
        modelo tanto para reis quanto para qualquer posição de
        influência.`),
        questions: [
          'Sua fala tende mais para a graça ou você às vezes sacrifica gentileza em nome de estar "certo"?',
          'Como você pode unir, hoje, graça e justiça numa situação específica onde você tem influência?',
          'O que esse retrato do rei ideal revela sobre o próprio caráter de Cristo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Óleo de Alegria Acima dos Teus Companheiros',
          text: t(
            `Senhor, o salmista diz que Deus ungiu o Rei com "óleo de alegria" por ele amar a justiça. Que a busca pela retidão nunca me torne amargo, mas cheio da alegria que vem de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A justiça verdadeira em Cristo vem acompanhada do óleo de alegria, não de rigidez sombria.`,
          ),
          questions: [
            'Sua busca por fazer o que é certo tem gerado alegria ou peso excessivo?',
            'Como expressar a alegria do Reino no seu ambiente hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Toda Boa Dádiva Vem do Alto',
        text: t(`Senhor, Tiago escreve: "Toda boa dádiva e todo dom
        perfeito vêm do alto, descendo do Pai das luzes, em quem não
        há mudança nem sombra de variação." Diferente de tantas coisas
        instáveis ao meu redor, tu és constante. Que eu reconheça,
        hoje, as boas dádivas que já recebi de ti, atribuindo-as
        corretamente à sua verdadeira fonte. Amém.`),
      },
      meditation: {
        prompt: t(`Tiago contrasta a constância de Deus ("não há mudança
        nem sombra de variação") com a instabilidade de tudo mais na
        vida — uma âncora segura em meio à mudança constante.`),
        questions: [
          'Você reconhece as boas coisas da sua vida como dádivas vindas de Deus, ou tende a atribuí-las apenas ao próprio esforço ou sorte?',
          'Em que área da sua vida você mais precisa da constância de Deus, diante de tanta instabilidade ao redor?',
          'Que "boa dádiva" recente você ainda não parou para agradecer a Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tardio Para Falar, Tardio Para Se Irar',
          text: t(
            `Senhor, Tiago exorta que cada um seja "pronto para ouvir, tardio para falar, tardio para se irar". Freia meus impulsos de resposta rápida e dá-me ouvidos atentos e mansidão hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A ira humana não produz a justiça de Deus; ouvir antes de reagir é disciplina prática da fé.`,
          ),
          questions: [
            'Em que tipo de conversa você costuma falar rápido demais e ouvir de menos?',
            'Como praticar a mansidão em uma situação tensa hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Cumpridores da Palavra',
        text: t(`Senhor, Tiago adverte: "sede cumpridores da palavra e
        não somente ouvintes, enganando-vos a vós mesmos." Comparou
        quem ouve sem praticar a alguém que se olha no espelho e
        esquece imediatamente o que viu. Examina se a minha própria
        relação com a tua Palavra tem sido de prática consistente ou
        apenas de audição passageira. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem do espelho é precisa — ver algo claramente
        (ouvir a Palavra) sem que isso produza mudança real (praticá-
        la) é, segundo Tiago, um tipo específico de autoengano.`),
        questions: [
          'Você reconhece em si mesmo esse padrão — ouvir claramente algo importante e esquecer rapidamente sem agir?',
          'Que verdade específica da Palavra você ouviu recentemente mas ainda não colocou em prática?',
          'O que ajudaria você a se tornar mais "cumpridor" e menos apenas "ouvinte" da Palavra?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Religião Pura e Imaculada',
          text: t(
            `Senhor, Tiago resume a religião pura diante de ti: "visitar os órfãos e as viúvas nas suas tribulações, e guardar-se da corrupção do mundo". Que minha fé se traduza em cuidado concreto por quem está desamparado. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Para Tiago, a prova da fé não está em discursos sofisticados, mas em compaixão prática e integridade pessoal.`,
          ),
          questions: [
            'Quem está em tribulação ou solidão perto de você que você pode visitar ou apoiar esta semana?',
            'Como guardar o coração da lógica egoísta do mundo hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Vós Deixais o Mandamento de Deus',
        text: t(`Senhor Jesus, criticaste os fariseus por trocarem "o
        mandamento de Deus" pela "tradição dos homens" — regras
        acumuladas ao longo do tempo que, sem perceber, substituíram o
        que realmente importava. Examina se há tradições ou hábitos
        religiosos meus que, com o tempo, se tornaram substitutos
        confortáveis para obediência real ao que tu realmente pedes.
        Amém.`),
      },
      meditation: {
        prompt: t(`As tradições que Jesus critica não eram
        necessariamente más em sua origem — o problema era terem se
        tornado, com o tempo, mais importantes que o próprio
        mandamento que deveriam servir.`),
        questions: [
          'Existe algum hábito ou tradição religiosa sua que, sem perceber, se tornou mais importante do que o mandamento original que ela deveria servir?',
          'Como você distingue entre tradição saudável e tradição que substitui obediência genuína?',
          'O que ajudaria você a reavaliar periodicamente se suas práticas religiosas ainda servem ao seu propósito original?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ouvi-me Todos e Entendei',
          text: t(
            `Senhor Jesus, chamaste a multidão para perto dizendo: "Ouvi-me todos e entendei." Não quero apenas repetir costumes antigos sem pensar; dá-me entendimento claro da tua vontade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus convida à compreensão real do que contamina e do que purifica, chamando todos para perto de si.`,
          ),
          questions: [
            'Qual costume seu precisa ser reavaliado à luz do ensino claro de Jesus?',
            'O que significa ouvir Jesus com entendimento hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Coração Puro, Palavra Praticada',
        text: t(`Senhor, esta semana trouxe a pureza que vem de dentro,
        o convite amoroso de Cânticos, e o chamado a ser praticante,
        não só ouvinte, da Palavra. Termino pedindo: que eu cuide do
        meu coração mais do que da minha aparência religiosa, e que eu
        pratique o que ouço, não apenas o admire de longe. Amém.`),
      },
      meditation: {
        prompt: t(`Da pureza interior ao convite amoroso, a semana
        revelou que fé genuína começa no coração e se expressa em
        prática consistente, não em aparência religiosa cuidadosamente
        mantida.`),
        questions: [
          'Qual dos temas desta semana — a pureza do coração, o convite amoroso, ou ser praticante da Palavra — mais te desafiou?',
          'Que verdade específica você quer colocar em prática nesta semana que começa?',
          'Como você quer cuidar do seu coração, não apenas da sua aparência religiosa, nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fé Que Ouve, Acolhe e Serve',
          text: t(
            `Senhor, ao fechar a semana, agradeço pelo Pai das luzes que não muda e pela Palavra que transforma por dentro. Que eu entre na próxima semana pronto para ouvir, tardio para falar e fiel no serviço. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Coração guardado, ouvidos atentos e mãos dispostas a servir resumem o caminho de Tiago e Marcos nesta semana.`,
          ),
          questions: [
            'Onde você percebeu necessidade de maior coerência entre fé e prática nesta semana?',
            'Qual gesto concreto de cuidado você quer praticar na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 18 — Provérbios 22:1-2, 8-9, 22-23 · Salmo 125 · Tiago 2:1-10, (11-13), 14-17 · Marcos 7:24-37
const proper18: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Efatá — Abre-te',
        text: t(`Senhor Jesus, diante de um homem surdo e com
        dificuldade para falar, disseste apenas: "Efatá" — Abre-te. E
        seus ouvidos se abriram, sua língua se soltou. Há em mim
        áreas que também precisam dessa mesma palavra — ouvidos
        fechados para o que preciso escutar, línguas presas para o que
        preciso dizer. Fala essa mesma palavra sobre mim hoje. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus toca o homem de forma pessoal e física — dedos
        nos ouvidos, saliva na língua — antes de pronunciar a palavra
        de cura, um cuidado individual que precede o milagre.`),
        questions: [
          'Que "surdez" espiritual — dificuldade de ouvir a verdade, seja de Deus ou de outros — você reconhece em si mesmo?',
          'Que "língua presa" — algo que você precisa dizer mas ainda não conseguiu — precisa ser solta?',
          'O que significaria, hoje, pedir a Jesus a mesma palavra "Efatá" sobre uma área específica da sua vida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tudo Faz Bem',
          text: t(
            `Senhor Jesus, os que presenciaram a cura se admiravam dizendo: "Tudo faz bem; faz ouvir os surdos e falar os mudos." Confio hoje que, mesmo quando não entendo o ritmo do teu agir, tu fazes tudo bem. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A admiração da multidão reconhece a bondade e a perfeição do cuidado de Jesus, que restaura por inteiro.`,
          ),
          questions: [
            'Em que área você precisa confiar hoje que Jesus "tudo faz bem"?',
            'Como você pode testemunhar do bem que Deus já fez por você?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Migalhas dos Filhos',
        text: t(`Senhor Jesus, quando a mulher siro-fenícia pediu que
        curasses sua filha, tua resposta inicial pareceu dura — e
        ainda assim ela persistiu com humildade e engenho: "até os
        cachorrinhos debaixo da mesa comem das migalhas dos filhos."
        Sua fé humilde e persistente conquistou a resposta que
        buscava. Ensina-me essa mesma persistência humilde diante do
        que parece, à primeira vista, silêncio ou recusa. Amém.`),
      },
      meditation: {
        prompt: t(`A mulher não se ofendeu com a resposta inicial de
        Jesus — ela a usou como ponto de partida para um argumento
        ainda mais humilde e persistente, transformando o
        desafio em oportunidade.`),
        questions: [
          'Você já desistiu de pedir algo a Deus diante de uma resposta inicial que pareceu negativa ou silenciosa?',
          'O que você poderia aprender da persistência humilde desta mulher, que não desistiu nem se ofendeu?',
          'Por quem você precisa interceder hoje com essa mesma persistência corajosa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Por Essa Palavra, Vai',
          text: t(
            `Senhor Jesus, reconheceste a fé da mulher siro-fenícia e disseste: "Por essa palavra, vai; o demônio já saiu da tua filha." Obrigado porque tua graça alcança quem se aproxima com fé humilde, mesmo vindo de fora. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A resposta de Jesus mostra que nenhuma fronteira cultural ou étnica impede a graça diante da fé sincera.`,
          ),
          questions: [
            'Você já subestimou a fé de alguém por vir de um contexto diferente do seu?',
            'Por qual pessoa querida você quer perseverar em oração hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Roubes ao Pobre Porque É Pobre',
        text: t(`Senhor, Provérbios adverte: "Não roubes ao pobre, porque
        é pobre; nem oprimas ao aflito na porta; porque o Senhor
        defenderá a sua causa em juízo." Tu te posicionas ativamente
        do lado de quem não tem poder para se defender sozinho.
        Examina se, de alguma forma, tenho me beneficiado da
        vulnerabilidade alheia, e ajuda-me a ser, em vez disso, defensor
        do que não pode se defender. Amém.`),
      },
      meditation: {
        prompt: t(`O texto não apenas proíbe a opressão explícita — ele
        afirma que Deus mesmo assume a defesa da causa do pobre,
        tornando a opressão do vulnerável um assunto pessoal para
        Deus.`),
        questions: [
          'Você já se beneficiou, mesmo indiretamente, de estruturas que oprimem quem tem menos poder?',
          'Como você pode ser, hoje, defensor ativo de alguém vulnerável em vez de espectador passivo?',
          'O que significa para você que Deus "defenderá a causa" do oprimido pessoalmente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Fez a Ambos',
          text: t(
            `Senhor, Provérbios lembra que "o rico e o pobre se encontram; a todos o Senhor os fez". Que eu nunca meça o valor de alguém pela conta bancária, mas pela tua imagem em cada pessoa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A dignidade humana vem do Criador comum, não da condição econômica de cada um.`,
          ),
          questions: [
            'Como você trata pessoas de realidades econômicas diferentes da sua no dia a dia?',
            'Que gesto de generosidade e respeito você pode praticar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Como o Monte Sião',
        text: t(`Senhor, o salmo compara quem confia em ti a "o monte
        Sião, que não pode ser abalado, mas permanece para sempre."
        Assim como os montes cercam Jerusalém protegendo-a, tu cercas
        o teu povo. Em meio às instabilidades que enfrento, que eu
        encontre essa mesma firmeza inabalável ao confiar em ti. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem geográfica — montes literais ao redor de
        Jerusalém — se torna metáfora espiritual de proteção
        constante, algo visível transformado em lembrete de realidade
        invisível.`),
        questions: [
          'O que ameaça hoje sua sensação de estabilidade e firmeza?',
          'Como a imagem dos montes ao redor de Jerusalém ilustra a proteção constante de Deus ao seu redor?',
          'O que significaria confiar, hoje, com a mesma firmeza descrita neste salmo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Paz Sobre Israel',
          text: t(
            `Senhor, o salmo termina com uma bênção: "Faze bem, ó Senhor, aos bons e aos que são retos de coração... Paz sobre Israel!" Peço tua paz sobre minha casa e sobre a tua igreja hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A confiança no Deus que cerca seu povo culmina em oração pela paz da comunidade inteira.`,
          ),
          questions: [
            'Por qual situação na sua família ou igreja você quer pedir a paz de Deus hoje?',
            'Como você pode ser instrumento dessa paz no seu convívio?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Façais Acepção de Pessoas',
        text: t(`Senhor, Tiago repreende quem trata com honra o rico de
        traje esplêndido e com desprezo o pobre de traje sórdido —
        "não fazeis, porventura, distinção entre vós mesmos?" Examina
        as vezes em que julgo ou trato pessoas de forma diferente
        baseado em aparência, status ou recursos. Que eu veja cada
        pessoa como tu a vês. Amém.`),
      },
      meditation: {
        prompt: t(`Tiago descreve uma cena bem específica e reconhecível
        — favorecimento visível baseado em aparência — sugerindo que
        esse tipo de discriminação era (e continua sendo) comum mesmo
        em comunidades de fé.`),
        questions: [
          'Você já tratou alguém de forma diferente — melhor ou pior — baseado em aparência, status ou recursos?',
          'Como sua comunidade de fé lida com pessoas de diferentes classes sociais ou aparências?',
          'O que ajudaria você a ver e tratar cada pessoa com igual dignidade, independente de aparência externa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Misericórdia Triunfa Sobre o Juízo',
          text: t(
            `Senhor, Tiago lembra que "a misericórdia triunfa sobre o juízo". Ensina-me a julgar menos e a acolher mais, lembrando da misericórdia imensa com que me trataste. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quem experimentou a misericórdia de Deus não tem base para tratar os outros com dureza ou preconceito.`,
          ),
          questions: [
            'Onde você tem sido mais rápido para julgar do que para mostrar misericórdia?',
            'Quem precisa da sua misericórdia prática hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Fé Sem Obras É Morta',
        text: t(`Senhor, Tiago pergunta: "Que proveito há, meus irmãos,
        se alguém disser que tem fé e não tiver obras?" E conclui
        que a fé desacompanhada de ação concreta "está morta." Examina
        minha própria fé: ela se traduz em cuidado real por quem
        precisa, ou permanece apenas em convicção intelectual? Amém.`),
      },
      meditation: {
        prompt: t(`Tiago não opõe fé e obras como caminhos alternativos
        de salvação — ele descreve obras como evidência necessária de
        que a fé professada é genuína, não substituto para ela.`),
        questions: [
          'Sua fé tem se traduzido em ação concreta recentemente, ou permanece mais no campo da convicção intelectual?',
          'Existe alguém com necessidade material ao seu redor que sua fé, se genuína, deveria te mover a ajudar?',
          'O que significaria, hoje, traduzir uma convicção de fé em ação prática específica?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ide em Paz, Aquentai-vos e Fartai-vos',
          text: t(
            `Senhor, Tiago expõe a hipocrisia de desejar paz com palavras sem suprir a necessidade do irmão. Livra-me de boas intenções vazias e dá-me mãos prontas para repartir o pão. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Palavras piedosas não aquecem nem alimentam quem passa necessidade; a fé viva age com generosidade concreta.`,
          ),
          questions: [
            'Você já respondeu a uma necessidade real apenas com "vou orar por você" quando podia ajudar também na prática?',
            'Que necessidade concreta ao seu redor você pode ajudar a suprir hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ouvidos Abertos, Fé em Ação',
        text: t(`Senhor, esta semana trouxe a palavra "Efatá" que abre
        ouvidos fechados, a persistência humilde da mulher
        siro-fenícia, e o chamado a uma fé que se traduz em obras
        concretas. Termino pedindo: que meus próprios ouvidos se abram
        mais para o que precisas me dizer, e que minha fé produza ação
        real por quem precisa. Amém.`),
      },
      meditation: {
        prompt: t(`Da cura física de um surdo à advertência sobre fé sem
        obras, a semana revelou o mesmo princípio: fé genuína sempre se
        manifesta em algo concreto e perceptível, não permanece
        abstrata.`),
        questions: [
          'Qual dos temas desta semana — "Efatá", a persistência da mulher, ou a fé com obras — mais te desafiou?',
          'Que ação concreta sua fé precisa produzir nesta semana que começa?',
          'Como você quer viver, nos próximos dias, sem "acepção de pessoas" no seu tratamento aos outros?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Misericórdia Que Acolhe e Serve',
          text: t(
            `Senhor, ao encerrar a semana, peço que a tua misericórdia triunfe sobre qualquer juízo em mim e que minha fé se mostre viva no amor ao próximo durante a próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ouvidos abertos à voz de Cristo e mãos abertas ao próximo formam a marca de uma fé viva.`,
          ),
          questions: [
            'O que mais desafiou sua forma de enxergar as pessoas nesta semana?',
            'Qual passo prático de misericórdia você quer dar na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 19 — Provérbios 1:20-33 · Salmo 19 · Tiago 3:1-12 · Marcos 8:27-38
const proper19: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Quem Dizeis Que Eu Sou?',
        text: t(`Senhor Jesus, perguntaste aos discípulos: "Vós, quem
        dizeis que eu sou?" e Pedro respondeu: "Tu és o Cristo." Mas
        quando anunciaste que precisarias sofrer e morrer, o mesmo
        Pedro te repreendeu, e ouviu de volta: "Para trás de mim,
        Satanás." Confessar corretamente quem és não garante
        compreender corretamente o que vieste fazer. Ajuda-me a
        aceitar não só a tua identidade, mas o teu caminho. Amém.`),
      },
      meditation: {
        prompt: t(`A confissão certa de Pedro (v.29) é seguida, poucos
        versículos depois, pela repreensão mais dura que Jesus dá a um
        discípulo — mostrando que fé correta em teoria não garante
        aceitação do caminho difícil na prática.`),
        questions: [
          'Se Jesus te perguntasse hoje "quem tu dizes que eu sou", sua resposta viria de convicção própria ou repetição aprendida?',
          'Você já aceitou a identidade de Jesus, mas resistiu ao caminho difícil que ele pede de você, como Pedro fez?',
          'O que significaria, hoje, "negar-se a si mesmo e tomar a cruz" numa área concreta da sua vida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Cogitas as Coisas dos Homens',
          text: t(
            `Senhor Jesus, disseste a Pedro que ele não cogitava as coisas de Deus, mas as dos homens. Examina meus critérios de sucesso e segurança, para que eu não me oponha ao teu plano por querer um caminho sem cruz. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O choque entre a lógica humana e a lógica de Deus aparece quando esperamos vitória sem entrega.`,
          ),
          questions: [
            'Onde seus critérios ainda seguem mais a lógica humana de conforto do que o caminho de Cristo?',
            'Como alinhar suas expectativas de hoje com os valores do Reino?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Sabedoria Clama nas Ruas',
        text: t(`Senhor, a sabedoria em Provérbios não espera
        passivamente ser procurada — ela "altissonantemente clama nas
        ruas... até quando, ó estúpidos, amareis a estupidez?" Ela é
        acessível, pública, insistente. Ajuda-me a não fingir que não
        ouço quando a sabedoria clama através da tua Palavra, de
        conselhos sábios, ou das consequências das minhas próprias
        escolhas passadas. Amém.`),
      },
      meditation: {
        prompt: t(`A sabedoria é personificada clamando publicamente,
        não escondida em lugar secreto — a advertência não é sobre
        falta de acesso, mas sobre recusa em ouvir o que já está
        disponível.`),
        questions: [
          'Existe algum conselho sábio que você tem ouvido repetidamente, mas continuado a ignorar?',
          'Como a sabedoria de Deus tem "clamado" na sua vida — através da Palavra, de pessoas, ou de consequências?',
          'O que ajudaria você a responder à sabedoria antes que ela precise "rir" de você no dia da calamidade, como o texto adverte?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mas O Que Me Der Ouvidos Habitará Seguro',
          text: t(
            `Senhor, a sabedoria promete: "Mas o que me der ouvidos habitará seguro e estará livre do temor do mal." Que eu encontre descanso real não na teimosia, mas na obediência atenta à tua voz. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ouvir a sabedoria de Deus não tira a liberdade; pelo contrário, guarda a alma do medo e da ruína.`,
          ),
          questions: [
            'Que decisão atual traria mais paz se você simplesmente desse ouvidos ao que Deus já mostrou?',
            'De quem você pode buscar conselho sábio nesta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Os Céus Proclamam a Glória de Deus',
        text: t(`Senhor, o salmo declara que "os céus proclamam a glória
        de Deus" sem palavras audíveis, e logo depois celebra tua lei:
        "perfeita... fiel... reta... pura... mais doces do que o mel."
        A revelação da criação e a revelação da Palavra caminham
        juntas. Ajuda-me a ouvir tua voz tanto na grandeza do céu
        quanto na disciplina de estudar tua Palavra. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo termina pedindo purificação de "pecados de
        presunção" — depois de contemplar a grandeza cósmica e a lei
        perfeita, o salmista se volta à humildade pessoal diante
        delas.`),
        questions: [
          'Quando foi a última vez que você parou, de verdade, para contemplar a criação como testemunho da glória de Deus?',
          'Sua relação com a Palavra de Deus se parece mais com "doce como mel" ou com obrigação cansativa?',
          'Que "pecado de presunção" você precisa trazer à luz hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sejam Agradáveis as Palavras da Minha Boca',
          text: t(
            `Senhor, minha Rocha e meu Redentor, peço com o salmista: "Sejam agradáveis as palavras da minha boca e a meditação do meu coração perante a tua face." Alinha meus pensamentos ocultos com a tua verdade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A oração final do Salmo 19 une fala externa e meditação interna diante da face de Deus.`,
          ),
          questions: [
            'O que tem ocupado a meditação silenciosa do seu coração nos últimos dias?',
            'Como tornar sua fala mais agradável a Deus hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Língua É um Fogo',
        text: t(`Senhor, Tiago adverte com força incomum: "a língua
        também é um fogo... nenhum homem a pode domar. É um mal
        irrefreável." Reconheço o poder das minhas próprias palavras
        para construir ou destruir, abençoar ou ferir. Ajuda-me a
        buscar em ti o controle que não consigo alcançar sozinho sobre
        minha própria fala. Amém.`),
      },
      meditation: {
        prompt: t(`Tiago é notavelmente pessimista sobre a capacidade
        humana de controlar a língua sozinha — reconhecer essa
        limitação é o primeiro passo para buscar ajuda genuína, não
        apenas força de vontade.`),
        questions: [
          'Que dano recente você causou, ou quase causou, com suas próprias palavras?',
          'Você concorda com a avaliação pessimista de Tiago sobre a dificuldade de controlar a língua sozinho?',
          'O que significaria buscar em Deus, e não apenas em esforço próprio, o controle sobre sua própria fala?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Um Pequeno Leme Dirige Todo o Navio',
          text: t(
            `Senhor, assim como um pequeno freio guia o cavalo e um pequeno leme dirige o grande navio, minhas palavras pequenas dão rumo a grandes coisas. Dá-me prudência antes de soltar qualquer frase hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Palavras aparentemente pequenas têm força desproporcional para definir a direção de relacionamentos e ambientes.`,
          ),
          questions: [
            'Que "pequeno leme" na sua fala precisa ser ajustado hoje?',
            'Como uma palavra sua de encorajamento pode mudar o rumo do dia de alguém?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Bênção e Maldição da Mesma Boca',
        text: t(`Senhor, Tiago observa a incoerência: "Com ela bendizemos
        ao Senhor e Pai, e com ela amaldiçoamos os homens, feitos à
        semelhança de Deus... não convém, meus irmãos, que se faça
        assim." Examina onde a mesma boca que te louva também fere
        pessoas feitas à tua imagem. Que a coerência entre adoração e
        fala cotidiana se torne real em mim. Amém.`),
      },
      meditation: {
        prompt: t(`Tiago conecta diretamente o tratamento das pessoas ao
        louvor de Deus — amaldiçoar alguém "feito à semelhança de
        Deus" é, de certa forma, incoerente com o próprio louvor
        dirigido a Deus.`),
        questions: [
          'Você já percebeu essa incoerência em si mesmo — louvar a Deus e, na mesma respiração, falar mal de alguém?',
          'Como o fato de que toda pessoa é "feita à semelhança de Deus" muda a forma como você fala sobre os outros?',
          'Que mudança concreta na sua fala você quer buscar depois de refletir nesse texto?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porventura Jorra a Fonte Água Doce e Amargosa?',
          text: t(
            `Senhor, uma fonte não pode dar água doce e salgada ao mesmo tempo. Purifica a fonte do meu coração, porque é do que está cheio lá dentro que a minha boca fala. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O problema da fala nunca é só técnico; ele revela a qualidade da fonte interior que alimenta nossas palavras.`,
          ),
          questions: [
            'O que tem saído da sua "fonte" quando você é pressionado ou contrariado?',
            'Como alimentar seu coração com água doce da Palavra hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Negue-se a Si Mesmo',
        text: t(`Senhor Jesus, ensinaste: "Se alguém quer vir após mim,
        negue-se a si mesmo, tome a sua cruz, e siga-me. Pois quem
        quiser salvar a sua vida, perdê-la-á." O caminho que ofereces
        contradiz a lógica de autopreservação que normalmente sigo.
        Ajuda-me a confiar que perder a vida por amor de ti e do
        evangelho é, na verdade, encontrá-la de verdade. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus apresenta um paradoxo central do discipulado —
        tentar preservar a própria vida a todo custo é o caminho que
        realmente a perde; entregá-la é o caminho que a salva.`),
        questions: [
          'Onde você tem tentado "salvar sua vida" — proteger conforto, reputação, segurança — de um jeito que, segundo Jesus, na verdade a perde?',
          'O que significaria, hoje, "negar-se a si mesmo" numa decisão concreta?',
          'Como você entende a diferença entre autopreservação saudável e a resistência ao chamado de Jesus que ele descreve aqui?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Que Aproveitaria ao Homem Ganhar o Mundo?',
          text: t(
            `Senhor Jesus, perguntaste: "Que aproveitaria ao homem ganhar todo o mundo e perder a sua alma?" Guarda-me de trocar o que é eterno por aplausos, bens ou vantagens passageiras. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A pergunta de Jesus recalibra o valor de tudo: nada no mundo compensa perder a própria integridade e comunhão com Deus.`,
          ),
          questions: [
            'O que tem competido com o cuidado da sua alma ultimamente?',
            'Qual prioridade precisa ser reordenada hoje diante dessa pergunta de Jesus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Cristo e Cruz, Palavra e Fala',
        text: t(`Senhor, esta semana trouxe a confissão de Pedro seguida
        de sua resistência à cruz, a sabedoria que clama nas ruas, e a
        advertência severa sobre o poder da língua. Termino pedindo:
        que eu aceite não só quem tu és, mas o caminho que pedes, e
        que minha fala reflita coerência com o louvor que te ofereço.
        Amém.`),
      },
      meditation: {
        prompt: t(`Da confissão de Pedro à advertência sobre a língua, a
        semana revelou que fé genuína exige coerência total — entre
        crença e ação, entre louvor e fala cotidiana.`),
        questions: [
          'Qual dos temas desta semana — a cruz que Pedro resistiu, a sabedoria que clama, ou o poder da língua — mais tocou você?',
          'Que "cruz" você precisa aceitar, em vez de resistir, nesta semana que começa?',
          'Como você quer buscar mais coerência entre sua fé e sua fala nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Seguir-Te Com Fala Limpa e Coração Entregue',
          text: t(
            `Senhor, ao fechar a semana, peço que a minha confissão de fé se confirme na entrega diária e em palavras que abençoam. Guia meus passos na semana que se inicia. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Seguir a Cristo com a cruz e guardar a língua são duas faces da mesma fidelidade cotidiana.`,
          ),
          questions: [
            'Onde você percebeu necessidade de maior domínio na fala nesta semana?',
            'Qual passo de entrega você quer dar na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 20 — Provérbios 31:10-31 · Salmo 1 · Tiago 3:13-4:3, 7-8a · Marcos 9:30-37
const proper20: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'O Servo de Todos',
        text: t(`Senhor Jesus, quando os discípulos discutiam, no
        caminho, quem era o maior, sentaste-te e disseste: "se alguém
        quiser ser o primeiro, será o derradeiro de todos e o servo de
        todos." E tomando uma criança nos braços, mostraste que
        receber os pequenos é receber a ti mesmo. Reordena minha
        própria noção de grandeza — não posição alcançada, mas
        serviço oferecido. Amém.`),
      },
      meditation: {
        prompt: t(`Os discípulos discutiam em segredo, envergonhados —
        "eles se calaram" quando perguntados — sugerindo que já
        sabiam, no fundo, que sua ambição contradizia o que Jesus
        ensinava.`),
        questions: [
          'Você já discutiu, mesmo silenciosamente consigo mesmo, sobre quem "merece mais" reconhecimento em alguma situação?',
          'O que significa, na prática hoje, "receber uma criança" — valorizar quem tem menos poder ou status?',
          'Como você pode reordenar, esta semana, sua própria busca por reconhecimento?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eles Não Entendiam Esta Palavra',
          text: t(
            `Senhor Jesus, quando anunciaste tua morte e ressurreição, os discípulos não entenderam e tinham medo de perguntar. Dá-me coragem para trazer minhas dúvidas diante de ti, sem fingir compreensão. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O medo de perguntar mantém a incompreensão; Jesus prefere perguntas honestas a silêncios constrangidos.`,
          ),
          questions: [
            'Que dúvida sobre a fé você tem evitado fazer por vergonha ou medo de parecer imaturo?',
            'Como você pode se abrir hoje para aprender com sinceridade?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Mulher Virtuosa, Quem a Pode Achar?',
        text: t(`Senhor, o retrato da mulher virtuosa em Provérbios
        celebra trabalho diligente, sabedoria prática, generosidade
        com o pobre, e força de caráter — "a força e a dignidade são
        os seus vestidos." Não é beleza passageira que se celebra,
        mas caráter constante. Que eu valorize e cultive esse mesmo
        tipo de virtude duradoura, não aparência temporária. Amém.`),
      },
      meditation: {
        prompt: t(`O poema hebraico original é um acróstico — cada
        verso começa com uma letra sucessiva do alfabeto — sugerindo
        um retrato completo e cuidadosamente construído de caráter
        integral, não elogio superficial.`),
        questions: [
          'Que qualidades deste retrato — diligência, sabedoria, generosidade, força de caráter — você mais admira e busca cultivar?',
          'Como nossa cultura valoriza (ou desvaloriza) esse tipo de virtude duradoura em comparação com aparência passageira?',
          'Que ato concreto de diligência ou generosidade você pode praticar hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Abre a Sua Boca Com Sabedoria',
          text: t(
            `Senhor, Provérbios diz que a mulher sábia "abre a sua boca com sabedoria, e a lei da beneficência está na sua língua". Que minhas palavras hoje unam clareza e bondade em casa e no trabalho. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A sabedoria prática se revela na fala bondosa e firme que constrói o lar e a comunidade.`,
          ),
          questions: [
            'Onde você precisa praticar "a lei da beneficência" na sua língua hoje?',
            'Quem na sua família ou trabalho precisa de uma palavra sábia e encorajadora?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Como Árvore Plantada Junto às Águas',
        text: t(`Senhor, o salmo descreve o bem-aventurado como quem
        "tem seu prazer na lei do Senhor, e na sua lei medita de dia e
        noite" — comparado a uma árvore plantada junto às correntes de
        águas, que dá fruto no tempo certo. Ajuda-me a cultivar esse
        mesmo hábito de meditação contínua na tua Palavra, raiz
        profunda que sustenta fruto duradouro. Amém.`),
      },
      meditation: {
        prompt: t(`A árvore do salmo não produz fruto imediatamente após
        ser plantada — a imagem sugere tempo de enraizamento antes da
        fruta aparecer "na estação própria".`),
        questions: [
          'Sua meditação na Palavra tem sido raiz constante ou esforço esporádico apenas em momentos de crise?',
          'O que significaria plantar-se, esta semana, "junto às correntes de águas" de forma mais intencional?',
          'Que fruto você espera que essa raiz produza, com paciência, ao longo do tempo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Sua Folha Não Murcha',
          text: t(
            `Senhor, a árvore plantada junto às águas não só dá fruto, mas "a sua folha não murcha" mesmo no tempo seco. Sustenta minha constância em ti nos dias em que tudo ao redor parece árido. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A vitalidade constante não vem da ausência de seca, mas da proximidade contínua com a fonte de água.`,
          ),
          questions: [
            'O que tem secado seu ânimo espiritual recentemente?',
            'Como voltar hoje à fonte da Palavra para não murchar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Sabedoria do Alto',
        text: t(`Senhor, Tiago contrasta a sabedoria "terrena, animal,
        diabólica" — marcada por inveja e contenda — com a "sabedoria
        do alto", que é "pura, pacífica, moderada, tratável, cheia de
        misericórdia e de bons frutos." Examina de qual sabedoria eu
        tenho vivido mais próximo, e reorienta-me para a que vem de
        ti. Amém.`),
      },
      meditation: {
        prompt: t(`Tiago não trata sabedoria apenas como acúmulo de
        conhecimento, mas como caráter demonstrado — a verdadeira
        sabedoria se prova por seus frutos práticos, não por
        argumentação impressionante.`),
        questions: [
          'Você reconhece em si mesmo mais frutos da "sabedoria terrena" (inveja, contenda) ou da "sabedoria do alto" (paz, misericórdia)?',
          'Existe alguma disputa ou rivalidade atual em sua vida onde você poderia escolher a sabedoria pacífica em vez da contenciosa?',
          'O que significaria buscar, hoje, sabedoria "cheia de misericórdia e de bons frutos" numa decisão específica?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Fruto da Justiça Semeia-se em Paz',
          text: t(
            `Senhor, Tiago escreve que "o fruto da justiça semeia-se em paz para os que exercitam a paz". Que eu não tente produzir justiça por meio de brigas, mas seja semeador de paz onde há tensão. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Métodos violentos ou contenciosos não produzem justiça duradoura; a paz é tanto o solo quanto o fruto.`,
          ),
          questions: [
            'Em que ambiente você pode semear paz hoje em vez de alimentar tensão?',
            'Como responder com mansidão a alguém que está agitado?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'De Onde Vêm as Guerras?',
        text: t(`Senhor, Tiago pergunta com franqueza: "de onde vêm as
        guerras e contendas entre vós? porventura não vêm disto, a
        saber, dos vossos deleites, que nos vossos membros
        guerreiam?" Muitos conflitos externos nascem de desejos
        internos não examinados. Examina meus próprios desejos que
        alimentam conflitos, e ajuda-me a submetê-los a ti. Amém.`),
      },
      meditation: {
        prompt: t(`Tiago localiza a origem dos conflitos externos
        (guerras, contendas) em desejos internos não resolvidos — uma
        análise que pede autoexame antes de culpar circunstâncias
        externas.`),
        questions: [
          'Existe um conflito atual em sua vida cuja raiz real está mais em um desejo interno seu do que na situação externa?',
          'Como você pode praticar "submeter-se a Deus" e "resistir ao diabo" (v.7) de forma concreta diante desse conflito?',
          'O que ajudaria você a examinar seus próprios desejos antes de atribuir conflitos apenas a fatores externos?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Chegai-vos a Deus, e Ele Se Chegará a Vós',
          text: t(
            `Senhor, Tiago promete: "Chegai-vos a Deus, e ele se chegará a vós." Não preciso esperar estar perfeito para me aproximar; dou um passo em tua direção hoje, confiando na tua acolhida. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A aproximação de Deus responde com prontidão ao menor movimento sincero do coração em sua direção.`,
          ),
          questions: [
            'O que tem impedido você de se chegar a Deus com mais frequência nesta semana?',
            'Que passo simples de oração você pode dar agora mesmo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Qualquer Que Me Recebe',
        text: t(`Senhor Jesus, ao tomar uma criança nos braços, disseste:
        "Qualquer que em meu nome receber uma destas crianças, a mim
        me recebe." Tu te identificas com quem tem menos poder,
        menos voz, menos reconhecimento social. Ensina-me a ver e
        acolher essas pessoas com o mesmo cuidado que ofereceria a ti
        mesmo. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus escolhe deliberadamente a criança — sem poder
        social, sem voz pública na cultura da época — como
        representante de si mesmo, invertendo as categorias de
        importância que os discípulos discutiam.`),
        questions: [
          'Quem, ao seu redor, ocupa hoje o lugar da "criança" — sem voz, sem poder, facilmente ignorado?',
          'Como você poderia, concretamente esta semana, "receber" essa pessoa com o cuidado que ofereceria a Jesus?',
          'O que essa identificação de Jesus com os pequenos ensina sobre onde ele realmente está presente hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aquele Que Me Enviou',
          text: t(
            `Senhor Jesus, disseste que quem recebe um pequeno em teu nome recebe a ti e àquele que te enviou. Abre meus olhos para enxergar a presença do Pai no cuidado simples aos mais vulneráveis. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Acolher quem não pode retribuir é um dos caminhos mais diretos de acolher o próprio Deus no cotidiano.`,
          ),
          questions: [
            'Quem você pode acolher hoje sem esperar nenhum retorno ou reconhecimento?',
            'Como essa visão muda sua postura diante de pessoas invisíveis no dia a dia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Servo de Todos, Sabedoria do Alto',
        text: t(`Senhor, esta semana trouxe o chamado a ser servo de
        todos, o retrato da mulher de caráter constante, e a sabedoria
        pacífica que contrasta com a contenda. Termino pedindo: que eu
        busque grandeza através do serviço, não da posição, e que eu
        viva pela sabedoria que vem do alto. Amém.`),
      },
      meditation: {
        prompt: t(`Do chamado a servir à sabedoria pacífica, a semana
        revelou o mesmo padrão: verdadeira grandeza e sabedoria se
        provam em humildade prática, não em busca de reconhecimento.`),
        questions: [
          'Qual dos temas desta semana — o servo de todos, a mulher virtuosa, ou a sabedoria pacífica — mais te desafiou?',
          'Que conflito você quer resolver com sabedoria do alto, não com contenda, nesta semana?',
          'Como você quer praticar serviço concreto a alguém "pequeno" nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Enraizados na Palavra, Semeadores de Paz',
          text: t(
            `Senhor, ao encerrar a semana, peço que eu permaneça plantado junto às águas da tua Palavra e entre na próxima semana como semeador de paz e servo disposto. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Raiz profunda no Salmo 1 e mansidão na sabedoria do alto sustentam uma semana de serviço tranquilo.`,
          ),
          questions: [
            'O que fortaleceu suas raízes espirituais nesta semana?',
            'Onde você quer servir com mais humildade na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 21 — Ester 7:1-6, 9-10; 9:20-22 · Salmo 124 · Tiago 5:13-20 · Marcos 9:38-50
const proper21: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Quem Não É Contra Nós É Por Nós',
        text: t(`Senhor Jesus, quando João te contou que proibiram um
        homem de expulsar demônios em teu nome "porque não nos
        seguia", corrigiste: "Não lho proibais... quem não é contra
        nós, é por nós." Livra-me do espírito de exclusividade que
        rejeita o bem feito em teu nome só porque não veio do meu
        próprio grupo. Amém.`),
      },
      meditation: {
        prompt: t(`João parecia motivado por proteger a exclusividade do
        grupo de discípulos — Jesus corrige essa instinto tribal com
        uma visão mais ampla de quem realmente serve ao Reino.`),
        questions: [
          'Você já rejeitou o bem feito por alguém só porque não pertencia ao seu próprio grupo, denominação ou comunidade?',
          'O que ajudaria você a reconhecer e celebrar o Reino de Deus operando fora dos limites do seu próprio círculo?',
          'Como você pode praticar, hoje, mais generosidade com quem serve a Deus de forma diferente da sua?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Um Copo de Água em Meu Nome',
          text: t(
            `Senhor Jesus, prometeste que "qualquer que vos der a beber um copo de água em meu nome... de modo nenhum perderá o seu galardão". Ensina-me a valorizar os gestos pequenos de serviço que passam despercebidos aos olhos humanos. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `No Reino de Deus, até um copo de água oferecido em nome de Cristo tem valor eterno.`,
          ),
          questions: [
            'Que gesto simples e discreto de cuidado você pode oferecer hoje a alguém?',
            'Você costuma esperar grandes ocasiões para servir ou aproveita os "copos de água" do cotidiano?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Se Eu Tenho Alcançado o Teu Favor',
        text: t(`Senhor, Ester, arriscando a própria vida, interveio
        diante do rei com humildade e coragem: "se eu tenho alcançado
        o teu favor... seja-me concedida a minha vida... e o meu
        povo." Ela usou a posição que tinha para defender quem não
        podia se defender sozinho. Ensina-me essa mesma disposição de
        arriscar posição e conforto por amor de quem precisa. Amém.`),
      },
      meditation: {
        prompt: t(`Ester não usou sua posição de rainha para benefício
        próprio, mas para intervir por seu povo ameaçado — poder
        exercido em serviço, não em autopreservação.`),
        questions: [
          'Que posição, influência ou privilégio você tem que poderia usar em defesa de alguém vulnerável, como Ester fez?',
          'O que impede você de arriscar conforto ou segurança por uma causa justa?',
          'Como você distingue entre prudência sábia e covardia disfarçada de prudência?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Dias de Alegria e de Presentes',
          text: t(
            `Senhor, depois do livramento, Ester e Mardoqueu instituíram dias de festa para enviar porções uns aos outros e dádivas aos pobres. Que eu nunca esqueça de celebrar teus livramentos repartindo alegria com quem precisa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A gratidão genuína pelos livramentos de Deus se transforma em festa partilhada e cuidado com os pobres.`,
          ),
          questions: [
            'De que livramento passado você pode celebrar hoje com gratidão prática?',
            'Com quem você pode repartir uma bênção ou alegria nesta semana?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Queda de Hamã',
        text: t(`Senhor, a forca que Hamã preparou para Mardoqueu acabou
        sendo usada nele mesmo — "enforcaram-no na forca que ele tinha
        preparado." A justiça tem um jeito de se voltar contra quem a
        distorce para seu próprio benefício malicioso. Que eu confie
        que a justiça final está em tuas mãos, não nas minhas
        tentativas de vingança. Amém.`),
      },
      meditation: {
        prompt: t(`A ironia da narrativa — Hamã morrendo na própria
        armadilha que preparou — é comum em histórias bíblicas de
        justiça: o mal frequentemente se volta contra quem o pratica.`),
        questions: [
          'Você já viu, na sua própria experiência, alguma forma de injustiça se voltar contra quem a cometeu?',
          'Como essa história muda a forma como você lida com o desejo de vingança contra alguém que te prejudicou?',
          'O que significa confiar a justiça final a Deus, em vez de tentar executá-la você mesmo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Verdade Que Desmascara a Inveja',
          text: t(
            `Senhor, Hamã não suportava ver Mardoqueu sem se curvar, e sua inveja o destruiu. Guarda meu coração da vaidade que se ofende por falta de aplausos e da inveja que deseja a queda do outro. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A raiz da trama de Hamã foi o orgulho ferido; quem vive para aplausos se torna prisioneiro do ressentimento.`,
          ),
          questions: [
            'Em que situações a falta de reconhecimento costuma ferir seu orgulho?',
            'Como descansar na aprovação de Deus em vez de exigir deferência dos outros?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Nosso Socorro Está no Nome do Senhor',
        text: t(`Senhor, o salmo declara: "Se não fora o Senhor, que
        esteve ao nosso lado... eles nos teriam tragado vivos." E
        conclui: "O nosso socorro está no nome do Senhor, que fez os
        céus e a terra." Reconheço momentos em que, sem a tua
        intervenção, teria sido consumido por circunstâncias maiores
        do que eu. Obrigado por estares ao meu lado. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo é retrospectivo — só se percebe plenamente o
        livramento depois de atravessá-lo, e o hábito de contá-lo
        publicamente ("ora diga Israel") fortalece a fé de toda a
        comunidade.`),
        questions: [
          'Existe um "se não fora o Senhor" na sua própria história que você raramente conta a outras pessoas?',
          'Como contar esse testemunho poderia fortalecer a fé de alguém passando por algo parecido agora?',
          'O que ajuda você a lembrar, no meio de uma dificuldade atual, dos livramentos passados?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Como Pássaro Que Escapou do Laço',
          text: t(
            `Senhor, "a nossa alma escapou, como um pássaro do laço dos passarinheiros; o laço quebrou-se, e nós escapamos". Obrigado porque tu quebras armadilhas que eu nem sabia que estavam no meu caminho. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O livramento de Deus muitas vezes nos solta de laços invisíveis antes mesmo que percebamos o perigo completo.`,
          ),
          questions: [
            'Por qual livramento silencioso você pode agradecer a Deus hoje?',
            'Como essa memória fortalece sua confiança diante de desafios presentes?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Súplica de um Justo Pode Muito',
        text: t(`Senhor, Tiago escreve: "A súplica de um justo pode muito
        na sua atuação. Elias era homem sujeito às mesmas paixões que
        nós" — e ainda assim suas orações mudaram o clima por anos.
        Ensina-me a orar com essa mesma expectativa real, não como
        formalidade vazia, mas confiando que a oração genuinamente
        importa e muda coisas. Amém.`),
      },
      meditation: {
        prompt: t(`Tiago enfatiza deliberadamente a humanidade comum de
        Elias — "sujeito às mesmas paixões que nós" — para que ninguém
        pense que orações poderosas exigem status espiritual especial,
        apenas fé genuína.`),
        questions: [
          'Você ora com a expectativa real de que a oração muda coisas, ou mais como ritual formal sem convicção prática?',
          'Como a humanidade comum de Elias — "sujeito às mesmas paixões que nós" — muda sua confiança na sua própria oração?',
          'Que oração específica você quer fazer hoje com renovada expectativa de que ela "pode muito"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Confessai as Vossas Culpa Uns aos Outros',
          text: t(
            `Senhor, Tiago exorta: "Confessai as vossas culpas uns aos outros, e orai uns pelos outros, para que sareis." Dá-me humildade para não carregar segredos pesados sozinho, mas buscar cura na comunhão. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A cura emocional e espiritual frequentemente passa pela honestidade humilde diante de irmãos confiáveis e pela oração mútua.`,
          ),
          questions: [
            'Você tem alguém de confiança na fé com quem pode compartilhar lutas reais e orar junto?',
            'Por quem você pode orar hoje pedindo cura e restauração?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Tende Sal em Vós Mesmos',
        text: t(`Senhor Jesus, terminaste um ensino difícil sobre
        tropeços com uma imagem inesperada: "Tende sal em vós mesmos, e
        guardai a paz uns com os outros." O sal preserva e dá sabor —
        que a minha própria vida, mesmo em meio a advertências
        sérias sobre o pecado, mantenha esse tempero de preservação e
        paz na comunidade. Amém.`),
      },
      meditation: {
        prompt: t(`A conclusão sobre paz surge logo depois de imagens
        drásticas sobre tropeço e julgamento — o sal, que preserva e
        conecta, é o antídoto necessário depois de tanta advertência
        severa.`),
        questions: [
          'Como você mantém "sal em si mesmo" — caráter que preserva e dá sabor — mesmo diante de advertências difíceis sobre pecado?',
          'Onde você precisa "guardar a paz" hoje, especialmente depois de um confronto necessário sobre algo sério?',
          'O que significa, para você, ser alguém que preserva relacionamentos em vez de apenas apontar erros?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se a Tua Mão Te Escandalizar',
          text: t(
            `Senhor Jesus, usaste linguagem radical sobre cortar o que nos faz tropeçar. Dá-me seriedade para não brincar com tentações que destroem minha comunhão contigo e com os outros. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus não pede mutilação física, mas decisão firme de remover hábitos e ocasiões que alimentam o pecado.`,
          ),
          questions: [
            'Que hábito ou ambiente tem sido ocasião frequente de tropeço para você?',
            'Qual limite prático você precisa estabelecer hoje para proteger sua caminhada com Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Coragem de Ester, Oração de Elias',
        text: t(`Senhor, esta semana trouxe a inclusão generosa que
        Jesus ensinou, a coragem de Ester ao interceder por seu povo,
        e a súplica poderosa de Elias, homem comum. Termino pedindo:
        que eu reconheça o bem feito fora do meu círculo, que eu
        arrisque por quem precisa de defesa, e que eu ore com
        expectativa real de que Deus responde. Amém.`),
      },
      meditation: {
        prompt: t(`Da generosidade inclusiva de Jesus à coragem de
        Ester, a semana revelou o mesmo padrão: fé genuína ultrapassa
        limites tribais e arrisca conforto por amor de quem precisa
        de defesa.`),
        questions: [
          'Qual dos temas desta semana — a inclusão generosa, a coragem de Ester, ou a oração poderosa de Elias — mais tocou você?',
          'Por quem você quer interceder com coragem nesta semana que começa?',
          'Como você quer viver, nos próximos dias, com mais generosidade em relação a quem serve a Deus de forma diferente da sua?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Socorro Certo e Paz Preservada',
          text: t(
            `Senhor, ao fechar a semana, agradeço porque o nosso socorro está no teu nome. Que eu entre na próxima semana com coragem para defender quem precisa, humildade para orar e sal para guardar a paz. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Lembrar dos livramentos passados dá coragem para interceder no presente e preservar a paz na comunidade.`,
          ),
          questions: [
            'O que fortaleceu sua vida de oração nesta semana?',
            'Como você quer cultivar a paz e o serviço na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 22 — Jó 1:1, 2:1-10 · Salmo 26 · Hebreus 1:1-4, 2:5-12 · Marcos 10:2-16
const proper22: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Deixai Vir a Mim as Crianças',
        text: t(`Senhor Jesus, quando os discípulos repreenderam os que
        traziam crianças para que as tocasses, "indignaste-te" e
        disseste: "Deixai vir a mim as crianças, e não as impeçais,
        porque de tais é o reino de Deus." A tua indignação diante da
        exclusão dos pequenos revela algo importante sobre teu
        coração. Ajuda-me a nunca ser barreira entre alguém pequeno,
        vulnerável ou desconsiderado e ti mesmo. Amém.`),
      },
      meditation: {
        prompt: t(`Este é um dos poucos momentos em que os Evangelhos
        registram Jesus explicitamente "indignado" — reservado para a
        exclusão de crianças, revelando o quanto isso importava a
        ele.`),
        questions: [
          'Você já foi, sem perceber, uma "barreira" entre alguém pequeno ou vulnerável e o acesso a Deus ou a uma comunidade de fé?',
          'O que significa "receber o reino de Deus como criança" — com que qualidade específica de dependência ou confiança?',
          'Quem você pode ajudar a "vir a Jesus" hoje, em vez de impedir?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tomando-as nos Braços, as Abençoava',
          text: t(
            `Senhor Jesus, não apenas defendeste as crianças em discurso, mas as tomaste nos braços e impuseste as mãos sobre elas, abençoando-as. Dá-me essa mesma ternura prática com quem depende de cuidado hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus não se limita a corrigir os discípulos; ele acolhe fisicamente e abençoa cada criança com tempo e atenção.`,
          ),
          questions: [
            'Quem precisa do seu tempo, acolhida e bênção prática hoje, sem pressa?',
            'Como você pode demonstrar ternura concreta no seu lar ou comunidade?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Homem Íntegro e Reto',
        text: t(`Senhor, Jó é descrito como "íntegro e reto, que temia a
        Deus e se desviava do mal" — e ainda assim enfrentou
        sofrimento devastador que não era consequência de pecado.
        Livra-me da suposição simplista de que sofrimento sempre
        significa culpa, e ensina-me a acompanhar quem sofre sem
        julgamento precipitado. Amém.`),
      },
      meditation: {
        prompt: t(`O livro de Jó desafia diretamente a teologia simplista
        de que bons são sempre recompensados e maus sempre punidos —
        Jó é justo e ainda assim sofre profundamente, sem explicação
        fácil.`),
        questions: [
          'Você já julgou o sofrimento de alguém como consequência merecida, sem realmente saber a causa?',
          'Como você reagiria se, como Jó, sofresse profundamente sem ter feito nada errado?',
          'O que ajudaria você a acompanhar alguém que sofre sem oferecer explicações simplistas ou julgamento?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porventura Teme Jó a Deus Debalde?',
          text: t(
            `Senhor, o acusador sugeriu que Jó só te servia pelas bênçãos recebidas. Examina meu coração para que eu te ame por quem tu és, e não apenas pelo que colocas na minha mesa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A pergunta "teme Jó a Deus debalde?" expõe se nossa fé é interesseira ou baseada em amor leal a Deus.`,
          ),
          questions: [
            'Se alguma bênção confortável fosse retirada hoje, sua fé permaneceria firme em Deus?',
            'O que sustenta seu amor por Deus nos dias comuns ou difíceis?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ainda Retém Ele a Sua Integridade',
        text: t(`Senhor, depois de perder tudo e ainda sofrer fisicamente,
        Jó recusou-se a "amaldiçoar a Deus", mesmo diante do conselho
        da própria esposa. "Receberemos o bem da mão de Deus, e não
        receberíamos também o mal?" Sua integridade não dependia de
        circunstâncias favoráveis. Ensina-me essa mesma fidelidade que
        persiste mesmo quando tudo parece perdido. Amém.`),
      },
      meditation: {
        prompt: t(`Jó não nega a realidade terrível de sua situação nem
        finge estar bem — sua integridade se expressa em honestidade
        sobre a dor combinada com recusa em abandonar sua confiança
        fundamental em Deus.`),
        questions: [
          'Sua fidelidade a Deus depende de circunstâncias favoráveis, ou você consegue, como Jó, mantê-la mesmo em perda profunda?',
          'O que significa "receber tanto o bem quanto o mal" da mão de Deus sem que isso signifique resignação passiva?',
          'Que integridade você precisa manter hoje, mesmo diante de circunstâncias difíceis?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Com os Seus Lábios Não Pecou Jó',
          text: t(
            `Senhor, em meio à dor extrema no corpo e na alma, "em tudo isto não pecou Jó com os seus lábios". Guarda minha boca nos dias de frustração para que a dor não me leve a palavras amargas contra ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jó chorou e lamentou, mas não rompeu a aliança com Deus; há diferença entre lamento honesto e blasfêmia amarga.`,
          ),
          questions: [
            'Como você costuma falar com Deus quando está frustrado ou sofrendo?',
            'Que dor você pode entregar a Deus hoje com sinceridade, sem perder a confiança nele?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Julga-me, Ó Senhor',
        text: t(`Senhor, o salmista ora com uma confiança que talvez
        pareça ousada: "Julga-me, ó Senhor, pois tenho andado na
        minha integridade... Examina-me, Senhor, e prova-me." Não é
        orgulho de perfeição, mas disposição de ser examinado.
        Ajuda-me a viver de um jeito que eu também possa fazer essa
        mesma oração com sinceridade, sem medo do exame. Amém.`),
      },
      meditation: {
        prompt: t(`O salmista não afirma perfeição absoluta, mas
        integridade de direção — uma vida orientada para Deus que ele
        está disposto a submeter a exame minucioso.`),
        questions: [
          'Você teria coragem de orar, como o salmista, "examina-me, Senhor" sobre uma área específica da sua vida?',
          'O que diferencia orgulho de perfeição de disposição sincera para ser examinado?',
          'Que área da sua integridade precisaria de mais exame honesto hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Amo a Habitação da Tua Casa',
          text: t(
            `Senhor, o salmista declara: "Senhor, eu amo a habitação da tua casa e o lugar onde permanece a tua glória." Que o meu coração encontre alegria em estar na tua presença, longe da companhia da falsidade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quem ama a presença de Deus aprende a escolher com cuidado as influências e caminhos do dia a dia.`,
          ),
          questions: [
            'Que ambientes ou influências têm afastado seu coração da presença de Deus?',
            'Como cultivar mais amor pela comunhão e adoração hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Deus Falou pelo Filho',
        text: t(`Senhor, Hebreus declara que, depois de falar "muitas
        vezes, e de muitas maneiras" pelos profetas, "nestes últimos
        dias" falaste "pelo Filho" — a revelação plena e final. Que eu
        priorize ouvir a tua voz através de Jesus acima de qualquer
        outra fonte de autoridade espiritual que possa competir por
        minha atenção. Amém.`),
      },
      meditation: {
        prompt: t(`O texto descreve uma progressão — revelação parcial e
        variada através dos profetas, culminando em revelação completa
        através do Filho, "que é o resplendor da sua glória e a
        expressa imagem do seu Ser".`),
        questions: [
          'Você trata a revelação de Deus em Jesus Cristo como final e suprema, ou busca autoridades espirituais concorrentes com o mesmo peso?',
          'O que significa, para você, que Jesus é "a expressa imagem" do Ser de Deus — não apenas mensageiro, mas revelação completa?',
          'Como você pode priorizar ouvir a voz de Deus através de Cristo esta semana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Se Envergonha de Lhes Chamar Irmãos',
          text: t(
            `Senhor Jesus, tu que és o resplendor da glória de Deus não te envergonhas de nos chamar irmãos. Obrigado por partilhares da nossa carne e do nosso sofrimento para nos conduzir à glória. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A grandeza de Cristo em Hebreus 1–2 se une à sua proximidade solidária: ele se fez irmão nosso na fragilidade humana.`,
          ),
          questions: [
            'Como saber que Jesus não se envergonha de chamar você de irmão ou irmã fortalece sua confiança hoje?',
            'Em que luta humana você precisa lembrar que Cristo já caminhou por ela?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Que Deus Ajuntou',
        text: t(`Senhor Jesus, diante da pergunta sobre divórcio,
        voltaste ao princípio: "O que Deus ajuntou, não o separe o
        homem." Ensina-me a valorizar os compromissos duradouros que
        já fiz, resistindo à "dureza de coração" que torna fácil
        desistir quando o compromisso pesa. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus distingue entre a intenção original de Deus e
        as concessões feitas por causa da dureza de coração humana —
        um lembrete de que nem toda permissão bíblica é o ideal
        celebrado, algumas são resposta realista à fragilidade.`),
        questions: [
          'Existe algum relacionamento em que a "dureza do seu coração" tem dificultado reconciliação ou permanência?',
          'Como você distingue entre situações que pedem perseverança e situações genuinamente insustentáveis?',
          'O que significaria pedir a Deus que amoleça alguma dureza específica no seu coração hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Desde o Princípio da Criação',
          text: t(
            `Senhor Jesus, quando te testaram com regras sobre separação, apontaste para o propósito original do Criador. Ensina-me a buscar o teu padrão de fidelidade e cuidado mútuo em minhas alianças. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus tira o foco de brechas legais e devolve a conversa para a beleza e o cuidado do projeto original de Deus.`,
          ),
          questions: [
            'Em suas relações mais próximas, você tem buscado o mínimo aceitável ou o cuidado fiel do projeto de Deus?',
            'Que atitude prática fortalece seus compromissos hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Integridade Íntegra, Fé Examinada',
        text: t(`Senhor, esta semana trouxe a indignação de Jesus contra
        a exclusão das crianças, a integridade de Jó mantida em meio
        ao sofrimento, e a revelação plena de Deus através do Filho.
        Termino pedindo: que eu nunca seja barreira aos pequenos, que
        minha integridade persista mesmo diante da dificuldade, e que
        eu ouça primeiro a voz de Jesus acima de qualquer outra.
        Amém.`),
      },
      meditation: {
        prompt: t(`Da indignação de Jesus pelos pequenos à integridade
        de Jó no sofrimento, a semana revelou fidelidade que não
        depende de circunstâncias favoráveis nem de reconhecimento
        externo.`),
        questions: [
          'Qual dos temas desta semana — a indignação de Jesus, a integridade de Jó, ou a revelação plena em Cristo — mais te desafiou?',
          'Que integridade você quer manter, mesmo diante de dificuldade, na semana que começa?',
          'Como você quer acolher os "pequenos" ao seu redor nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Firmes no Filho Que Nos Chama Irmãos',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque Cristo é a palavra final do Pai e nosso irmão fiel. Guia-me na próxima semana com coração ensinável, mãos que abençoam e fidelidade em qualquer estação. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A certeza de ser chamado irmão por Cristo sustenta a integridade de Jó e a ternura de Jesus pelos pequenos.`,
          ),
          questions: [
            'Onde você sentiu necessidade de maior firmeza ou ternura nesta semana?',
            'Como você quer ouvir a voz do Filho com mais atenção na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 23 — Jó 23:1-9, 16-17 · Salmo 22:1-15 · Hebreus 4:12-16 · Marcos 10:17-31
const proper23: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Vende Tudo Quanto Tens',
        text: t(`Senhor Jesus, ao jovem rico que guardava os mandamentos
        desde a juventude, olhaste com amor e disseste: "Uma coisa te
        falta; vai vende tudo quanto tens e dá-o aos pobres... e vem,
        segue-me." Ele se retirou triste, incapaz de soltar o que
        possuía. Examina o que eu mesmo teria dificuldade de soltar
        se tu pedisses o mesmo de mim hoje. Amém.`),
      },
      meditation: {
        prompt: t(`O texto observa que Jesus "olhando para ele, o amou"
        antes de fazer o pedido difícil — o convite radical nasceu de
        amor genuíno, não de teste arbitrário ou dureza.`),
        questions: [
          'O que você teria mais dificuldade de "vender" ou soltar se Jesus pedisse isso especificamente de você hoje?',
          'Como você reconciliaria um pedido tão radical vindo de alguém que "te amou" primeiro?',
          'O que impede você de seguir Jesus com a mesma disposição total que ele pediu do jovem rico?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Por Que Me Chamas Bom?',
          text: t(
            `Senhor Jesus, quando o jovem te chamou de "Bom Mestre", tu o convidaste a pensar mais fundo sobre o que significa bondade e sobre quem Deus é. Não quero elogios vazios, mas entrega verdadeira a ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Jesus recusa ser tratado apenas como um mestre admirável; segui-lo exige reconhecer a autoridade absoluta de Deus sobre nossas posses e escolhas.`,
          ),
          questions: [
            'Onde você tem elogiado a Deus com palavras enquanto mantém o controle sobre suas decisões?',
            'Qual passo de obediência prática mostra hoje que Deus é realmente o Senhor da sua vida?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Ah, Se Eu Soubesse Onde Encontrá-lo',
        text: t(`Senhor, Jó clama em meio ao sofrimento: "Ah, se eu
        soubesse onde encontrá-lo... vou adiante, mas não está ali; e
        volto para trás, e não o percebo." Reconheço esses mesmos
        momentos de busca frustrada, quando pareces ausente
        justamente quando mais preciso de ti. Não me deixes desistir
        de buscar, mesmo quando não te encontro imediatamente. Amém.`),
      },
      meditation: {
        prompt: t(`Jó não questiona a existência de Deus — ele busca
        ativamente, insistentemente, mesmo sem encontrar respostas
        imediatas, um modelo de fé que persiste através da ausência
        percebida.`),
        questions: [
          'Você já sentiu essa mesma frustração de Jó — buscando a Deus ativamente, mas sem encontrar respostas ou sua presença sentida?',
          'O que ajudaria você a continuar buscando, mesmo em meio ao silêncio percebido de Deus?',
          'Como você distingue entre a ausência real de Deus e a percepção momentânea de ausência em meio à dor?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ele Sabe o Meu Caminho',
          text: t(
            `Senhor, mesmo sem conseguir te enxergar naquele momento, Jó declarou: "Mas ele sabe o meu caminho; provando-me ele, sairei como o ouro." Sustenta minha fé quando não vejo a saída, sabendo que tu conheces a estrada. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Não saber onde Deus está não significa que Deus não saiba onde estamos; a provação não é abandono, mas purificação.`,
          ),
          questions: [
            'Como a certeza de que Deus conhece o seu caminho acalma a ansiedade de não entender tudo agora?',
            'Em que área você precisa confiar que Deus está te refinando como ouro?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Deus Meu, Por Que Me Desamparaste?',
        text: t(`Senhor, o salmista clama a mesma pergunta que Jesus
        pronunciaria séculos depois na cruz: "Deus meu, Deus meu, por
        que me desamparaste?" A honestidade dessa dor não é falta de
        fé — é a fé levada ao seu limite mais real. Que eu tenha
        coragem de trazer minhas próprias perguntas mais difíceis
        diante de ti, sem fingir que não existem. Amém.`),
      },
      meditation: {
        prompt: t(`Este salmo de lamento profundo é o mesmo que Jesus
        cita na cruz — a tradição cristã sempre reconheceu que até o
        próprio Filho de Deus experimentou essa mesma sensação de
        abandono no momento mais difícil.`),
        questions: [
          'Você se permite trazer perguntas tão difíceis quanto "por que me desamparaste?" diante de Deus, ou evita esse tipo de honestidade?',
          'O que significa para você que Jesus mesmo citou essas palavras na cruz?',
          'Que lamento honesto você precisa trazer a Deus hoje, sem fingir que está tudo bem?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Em Ti Confiaram Nossos Pais',
          text: t(
            `Senhor, no meio do clamor do Salmo 22, o orante lembra: "Em ti confiaram nossos pais; confiaram, e tu os livraste." Quando minha própria fé vacila, apoio-me na história da tua fidelidade com os que vieram antes. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O lamento bíblico alterna dor presente e memória da fidelidade passada de Deus para não afundar no desespero.`,
          ),
          questions: [
            'Que testemunho de fidelidade de Deus na sua família ou igreja fortalece sua fé hoje?',
            'Como lembrar dos livramentos passados ajuda você a atravessar o dia de hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Palavra de Deus É Viva e Eficaz',
        text: t(`Senhor, Hebreus descreve tua Palavra como "viva e
        eficaz, e mais cortante do que qualquer espada de dois gumes...
        apta para discernir os pensamentos e intenções do coração."
        Não me deixes tratar a Escritura como texto morto — que ela
        continue penetrando, expondo e transformando o que precisa ser
        visto em mim. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem da espada de dois gumes sugere que a Palavra
        corta em ambas as direções — expõe tanto o que precisa ser
        removido quanto revela o que é genuíno, sem distinção
        superficial.`),
        questions: [
          'Você trata a Palavra de Deus como texto histórico distante ou como algo "vivo e eficaz" que ainda te confronta hoje?',
          'Que "pensamento ou intenção do coração" a Palavra tem exposto em você recentemente?',
          'Como você pode se abrir mais para deixar a Palavra "penetrar" em vez de apenas conhecer seu conteúdo intelectualmente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tudo Está Nu e Patente aos Seus Olhos',
          text: t(
            `Senhor, nenhuma criatura está oculta diante de ti; tudo está descoberto aos olhos daquele a quem havemos de prestar contas. Livra-me de esconder máscaras e ensina-me a viver em transparência diante de ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ser totalmente conhecido por Deus não precisa gerar pavor, porque aquele que tudo vê é o mesmo que oferece graça.`,
          ),
          questions: [
            'O que você tem tentado esconder de Deus ou dos outros que precisa ser trazido à luz hoje?',
            'Que paz existe em não precisar fingir diante de quem já conhece tudo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Cheguemo-nos Confiadamente ao Trono da Graça',
        text: t(`Senhor, Hebreus convida: "Cheguemo-nos, pois,
        confiadamente ao trono da graça, para que recebamos
        misericórdia e achemos graça, a fim de sermos socorridos no
        momento oportuno." Porque tens um sumo sacerdote que "em tudo
        foi tentado, mas sem pecado", posso me aproximar sem medo. Que
        eu venha com essa mesma confiança, não hesitação. Amém.`),
      },
      meditation: {
        prompt: t(`A confiança de se aproximar do "trono da graça" se
        baseia especificamente no fato de Jesus compreender a
        experiência humana por dentro — "compadecer-se das nossas
        fraquezas" nasce de experiência real, não de distância
        teórica.`),
        questions: [
          'Você se aproxima de Deus com confiança, ou com hesitação e medo de julgamento?',
          'Como o fato de Jesus ter sido "tentado em tudo, mas sem pecado" muda a forma como você se aproxima dele com suas próprias lutas?',
          'Que necessidade você precisa trazer hoje "confiadamente ao trono da graça"?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Socorridos no Momento Oportuno',
          text: t(
            `Senhor Jesus, nosso Sumo Sacerdote compassivo, prometes socorro no momento oportuno. Não chego a ti com méritos, mas com necessidade real, confiando na tua misericórdia para o dia de hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O trono de Deus é chamado de trono da graça exatamente porque ali recebemos ajuda na hora exata da fraqueza.`,
          ),
          questions: [
            'Em que fraqueza específica você precisa de socorro oportuno hoje?',
            'Como a compaixão de Jesus encoraja você a orar sem medo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Mais Fácil um Camelo',
        text: t(`Senhor Jesus, depois que o jovem rico se retirou triste,
        disseste aos discípulos: "É mais fácil um camelo passar pelo
        fundo de uma agulha, do que entrar um rico no reino de Deus."
        E quando perguntaram quem então poderia se salvar, respondeste:
        "Para os homens é impossível, mas não para Deus." Que eu
        confie nessa possibilidade que só tu podes tornar realidade em
        mim. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não deixa os discípulos sem esperança depois de
        uma declaração tão dura — "para Deus tudo é possível" garante
        que nenhuma barreira humana, por maior que pareça, é
        intransponível para Deus.`),
        questions: [
          'Que "riqueza" — não apenas material, mas segurança, controle, autossuficiência — dificulta sua entrada plena no Reino de Deus?',
          'Você já se sentiu diante de uma barreira "impossível" na sua vida espiritual? Como essa promessa muda sua perspectiva?',
          'O que significa confiar que "para Deus tudo é possível" numa área específica onde você já desistiu de esperar mudança?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Receberá Cem Vezes Tanto',
          text: t(
            `Senhor Jesus, prometeste que ninguém que deixou casa, família ou bens por amor de ti e do evangelho ficará sem recompensa nesta vida e no século vindouro. Dá-me coragem para confiar na tua provisão generosa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Seguir Jesus envolve renúncia real, mas ele nunca deixa quem o segue sem família, cuidado e vida eterna.`,
          ),
          questions: [
            'Que medo de perda tem segurado você de obedecer a Deus mais plenamente?',
            'Onde você já experimentou a provisão generosa de Deus após uma renúncia?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Confiança para Buscar',
        text: t(`Senhor, esta semana trouxe o convite radical ao jovem
        rico, a busca frustrada de Jó, e o convite a nos aproximarmos
        confiadamente do trono da graça. Termino pedindo: que eu
        solte o que preciso soltar para te seguir plenamente, e que
        eu continue buscando mesmo quando pareces distante, confiando
        que para Deus tudo é possível. Amém.`),
      },
      meditation: {
        prompt: t(`Do convite radical ao jovem rico à busca persistente
        de Jó, a semana revelou que seguir a Deus genuinamente exige
        tanto disposição de soltar quanto persistência em buscar,
        mesmo sem respostas fáceis.`),
        questions: [
          'Qual dos temas desta semana — o convite ao jovem rico, a busca de Jó, ou o trono da graça — mais te desafiou?',
          'O que você quer soltar para seguir Jesus mais plenamente nesta semana?',
          'Como você quer se aproximar de Deus com mais confiança nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Do Lamento ao Trono da Graça',
          text: t(
            `Senhor, ao fechar a semana, agradeço porque tu conheces o meu caminho e me recebes no trono da graça. Guia-me na próxima semana com mãos abertas para soltar o que prende e coração firme em ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A semana uniu honestidade no lamento e confiança no Sumo Sacerdote que se compadece das nossas fraquezas.`,
          ),
          questions: [
            'O que você aprendeu sobre confiança em meio ao silêncio nesta semana?',
            'Qual passo de desapego ou entrega você quer dar na semana que começa?',
          ],
        },
      },
    },
  },
];

// Próprio 24 — Jó 38:1-7, (34-41) · Salmo 104:1-9, 24, 35c · Hebreus 5:1-10 · Marcos 10:35-45
const proper24: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Não Veio para Ser Servido',
        text: t(`Senhor Jesus, quando Tiago e João pediram lugares de
        honra ao teu lado, ensinaste que "qualquer que entre vós
        quiser tornar-se grande, será esse o que vos sirva... Pois
        também o Filho do homem não veio para ser servido, mas para
        servir, e para dar a sua vida em resgate de muitos." Que essa
        seja também minha definição de grandeza. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não apenas ensina sobre servir — ele mesmo é o
        exemplo supremo, dando a própria vida como resgate; a
        instrução não é teórica, é modelada por ele mesmo.`),
        questions: [
          'Você já pediu, mesmo indiretamente, por reconhecimento ou posição de honra, como Tiago e João?',
          'O que significa, na prática hoje, medir grandeza pelo serviço oferecido, não pela posição alcançada?',
          'Como o exemplo de Jesus — "dar a vida em resgate" — desafia sua própria definição de sucesso?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Entre Vós Não Será Assim',
          text: t(
            `Senhor Jesus, lembraste que os governantes do mundo dominam e exercem autoridade, "mas entre vós não será assim". Livra-me de reproduzir jogos de poder na família, no trabalho ou na igreja. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A comunidade de Cristo é chamada a ser uma contracultura onde a influência se mede por cuidado, não por domínio.`,
          ),
          questions: [
            'Onde você tem tentado impor autoridade pelo peso em vez de liderar pelo serviço?',
            'Que atitude sua pode tornar seu ambiente mais parecido com o Reino hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Onde Estavas Tu?',
        text: t(`Senhor, depois de tantos capítulos de sofrimento e
        perguntas sem resposta, finalmente falaste a Jó — não com
        explicações, mas com perguntas: "Onde estavas tu, quando eu
        lançava os fundamentos da terra?" Não recebeu justificativa
        detalhada, mas encontro real contigo. Ensina-me a aceitar que
        às vezes o encontro contigo, não a explicação completa, é a
        resposta que realmente preciso. Amém.`),
      },
      meditation: {
        prompt: t(`Deus não explica a Jó por que ele sofreu — em vez
        disso, expande sua perspectiva através de uma série de
        perguntas sobre a grandeza da criação, reorientando a busca
        por explicação para encontro com o próprio Deus.`),
        questions: [
          'Você tem exigido explicações completas de Deus para o sofrimento, quando talvez ele ofereça, em vez disso, sua própria presença?',
          'O que a grandeza da criação, apontada por Deus a Jó, ensina sobre os limites da compreensão humana?',
          'Como você reagiria se, diante de uma pergunta difícil sua, Deus respondesse com um encontro real em vez de uma explicação completa?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quando as Estrelas da Alva Juntas Cantavam',
          text: t(
            `Senhor, tu me lembras de um universo inteiro que já cantava a tua glória antes mesmo de eu nascer. Que a tua sabedoria criadora acalme minha necessidade de controlar o que não entendo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Contemplar a escala da criação devolve a nossa dor ao cuidado daquele que sustenta todas as coisas.`,
          ),
          questions: [
            'Que preocupação atual ficaria mais leve se você a entregasse ao Criador do universo?',
            'Como a beleza da criação pode te lembrar da fidelidade de Deus hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Bendize, Ó Minha Alma, ao Senhor',
        text: t(`Senhor, o salmo celebra a grandeza da tua criação —
        "estendes os céus como uma cortina... lançaste os fundamentos
        da terra" — e conclui com adoração pessoal: "Bendize, ó minha
        alma, ao Senhor." A contemplação da criação deveria sempre nos
        levar de volta ao louvor, não apenas ao conhecimento. Que essa
        seja minha resposta hoje diante da tua grandeza. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo passa de descrição cósmica grandiosa para
        adoração intensamente pessoal — "bendize, ó minha alma" —
        mostrando que contemplar a criação deveria sempre resultar em
        resposta de louvor, não apenas admiração distante.`),
        questions: [
          'Quando foi a última vez que a contemplação da natureza te levou a louvor genuíno, e não apenas admiração passageira?',
          'O que significa, para você, que a mesma mão que "lançou os fundamentos da terra" também cuida da sua vida pessoal?',
          'Como você pode transformar, hoje, um momento de contemplação em louvor real?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Com Sabedoria Fizeste Todas as Coisas',
          text: t(
            `Senhor, o salmista exclama: "Ó Senhor, quão variadas são as tuas obras! Todas as coisas fizeste com sabedoria." Confio que a mesma sabedoria que ordena o mar e as montanhas governa também os detalhes da minha vida. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A variedade e a ordem da criação testemunham que Deus não improvisa; sua sabedoria alcança cada criatura.`,
          ),
          questions: [
            'Onde você precisa confiar mais na sabedoria de Deus do que na sua própria pressa?',
            'Que detalhe do dia de hoje merece sua gratidão ao Criador?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Aprendeu a Obediência pelo Que Sofreu',
        text: t(`Senhor Jesus, Hebreus descreve que, "ainda que era
        Filho, aprendeu a obediência por meio daquilo que sofreu."
        Mesmo tu, na tua humanidade, cresceste em obediência através
        do sofrimento real. Que eu não veja meu próprio sofrimento
        como sinal de falha espiritual, mas como possível caminho de
        formação, assim como foi para ti. Amém.`),
      },
      meditation: {
        prompt: t(`Esta é uma das afirmações mais profundas sobre a
        humanidade real de Cristo — mesmo sendo Filho, ele
        genuinamente "aprendeu" através da experiência do sofrimento,
        não apenas fingiu experimentá-lo.`),
        questions: [
          'Você tende a ver seu próprio sofrimento como sinal de falha espiritual, quando talvez seja parte de um processo de formação?',
          'Como o fato de Jesus mesmo ter "aprendido pela obediência através do sofrimento" muda sua compreensão do valor da dificuldade?',
          'Que sofrimento atual você poderia começar a ver como formação, não apenas como fardo sem sentido?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Autor de Eterna Salvação',
          text: t(
            `Senhor Jesus, tendo sido aperfeiçoado, tornaste-te "autor de eterna salvação para todos os que lhe obedecem". Obrigado porque a tua obediência até a cruz abriu o caminho que eu não podia abrir. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A salvação eterna repousa na obediência perfeita de Cristo, que nos chama a segui-lo com confiança.`,
          ),
          questions: [
            'Em que área a obediência a Jesus tem sido mais desafiadora para você esta semana?',
            'Como a certeza da salvação em Cristo fortalece seu passo hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Sumo Sacerdote Compadecido',
        text: t(`Senhor, Hebreus descreve o sumo sacerdote como alguém
        "constituído a favor dos homens... podendo ele compadecer-se
        devidamente dos ignorantes e errados, porquanto também ele
        mesmo está rodeado de fraqueza." Jesus, nosso sumo sacerdote,
        compreende minha fraqueza por dentro, não apenas de longe.
        Obrigado por teres um mediador que realmente entende. Amém.`),
      },
      meditation: {
        prompt: t(`O texto insiste na compaixão do sumo sacerdote como
        qualificação necessária, não obstáculo — a proximidade com a
        fraqueza humana é o que capacita a verdadeira compaixão, não a
        distância perfeita.`),
        questions: [
          'Você se aproxima de Jesus como alguém que realmente compreende sua fraqueza, ou como juiz distante e perfeito?',
          'Como isso muda a forma como você traz suas próprias falhas e lutas diante dele?',
          'O que significa ter um mediador que "compadece-se devidamente" — não apenas tolera, mas entende genuinamente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Com Forte Clamor e Lágrimas',
          text: t(
            `Senhor Jesus, nos dias da tua carne ofereceste orações e súplicas "com forte clamor e lágrimas" e foste ouvido. Obrigado porque minhas lágrimas em oração não são sinal de derrota, mas linguagem que tu conheces bem. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O próprio Filho de Deus orou com lágrimas; a oração sincera não exige compostura fria, mas verdade diante do Pai.`,
          ),
          questions: [
            'Você tem permitido que suas orações sejam honestas até nas lágrimas?',
            'Que súplica profunda você quer entregar hoje a quem também clamou ao Pai?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Cálice Que Eu Bebo',
        text: t(`Senhor Jesus, quando Tiago e João disseram que podiam
        beber o teu cálice, respondeste que sim, eles beberiam — mas
        que o lugar de honra "não me pertence concedê-lo." Nem todo
        pedido feito com boa intenção corresponde à minha própria
        função ou timing. Ensina-me a aceitar quando algo que peço não
        está sob meu controle ou não é para mim decidir. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não repreende o desejo de Tiago e João por
        proximidade com ele — apenas esclarece que certas decisões
        pertencem exclusivamente ao Pai, um limite que ele mesmo
        respeita como Filho.`),
        questions: [
          'Você já pediu algo com boa intenção, mas precisou aceitar que a decisão não estava sob seu controle?',
          'Como Jesus modela aceitar limites, mesmo sendo o Filho de Deus, sobre o que não lhe pertence decidir?',
          'O que ajudaria você a aceitar, com mais paz, os limites do que você pode ou não controlar?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Sabeis o Que Pedis',
          text: t(
            `Senhor Jesus, disseste aos dois irmãos: "Não sabeis o que pedis." Muitas vezes peço atalhos sem entender o custo do que desejo. Purifica minhas ambições e ensina-me a pedir o que realmente edifica. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Deus, em sua bondade, nem sempre atende pedidos impulsivos que ainda não compreendemos por completo.`,
          ),
          questions: [
            'Que pedido antigo hoje você agradece a Deus por não ter atendido do jeito que você queria?',
            'Como alinhar seus desejos atuais com o exemplo de serviço de Jesus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Servir e Ser Compadecido',
        text: t(`Senhor, esta semana trouxe o chamado a servir em vez de
        buscar honra, o encontro de Jó com a grandeza de Deus em lugar
        de explicações, e o sumo sacerdote que compreende a fraqueza
        humana por dentro. Termino pedindo: que eu meça grandeza pelo
        serviço, que eu aceite encontro com Deus mesmo sem todas as
        respostas, e que eu me aproxime confiadamente de quem realmente
        me compreende. Amém.`),
      },
      meditation: {
        prompt: t(`Do chamado a servir ao sumo sacerdote compadecido, a
        semana revelou que a grandeza de Deus se expressa
        paradoxalmente através de humildade e proximidade, não de
        distância e poder ostentado.`),
        questions: [
          'Qual dos temas desta semana — o chamado a servir, o encontro de Jó, ou o sumo sacerdote compadecido — mais tocou você?',
          'Que forma de "servir" você quer praticar concretamente esta semana?',
          'Como você quer se aproximar de Deus com mais confiança, sabendo que ele compreende sua fraqueza?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Grandeza Medida Pelo Serviço',
          text: t(
            `Senhor, ao encerrar a semana, peço que a sabedoria do Criador acalme minhas perguntas e o exemplo do Filho que serviu guie minhas mãos na próxima semana. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Confiar no Criador e servir como Cristo formam o equilíbrio entre descanso em Deus e entrega ao próximo.`,
          ),
          questions: [
            'Onde você percebeu a grandeza de Deus nesta semana?',
            'A quem você quer servir de forma concreta nos próximos dias?',
          ],
        },
      },
    },
  },
];

// Próprio 25 — Jó 42:1-6, 10-17 · Salmo 34:1-8, (19-22) · Hebreus 7:23-28 · Marcos 10:46-52
const proper25: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Vai, a Tua Fé Te Salvou',
        text: t(`Senhor Jesus, Bartimeu, mendigo cego, clamou "Jesus,
        Filho de Davi, tem compaixão de mim!" mesmo quando muitos o
        repreendiam para que se calasse. Sua persistência foi
        recompensada: "Vai, a tua fé te salvou." Ensina-me essa mesma
        persistência diante de vozes que tentam me silenciar quando
        clamo por ti. Amém.`),
      },
      meditation: {
        prompt: t(`Bartimeu clamou "ainda mais" quando repreendido, não
        menos — a oposição, em vez de silenciá-lo, intensificou sua
        determinação de ser ouvido por Jesus.`),
        questions: [
          'Que vozes ao seu redor — ou dentro de você — tentam te silenciar quando você clama a Deus por ajuda?',
          'Você tende a desistir diante da repreensão, ou consegue clamar "ainda mais", como Bartimeu?',
          'Bartimeu lançou fora sua capa — provavelmente sua única proteção e fonte de renda como mendigo — ao se levantar para Jesus. Que "capa" você precisaria soltar para responder ao chamado de Jesus com a mesma prontidão?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Seguiu a Jesus Pelo Caminho',
          text: t(
            `Senhor Jesus, assim que Bartimeu recuperou a vista, "seguiu a Jesus pelo caminho". A cura não o mandou para longe de ti, mas o colocou no teu seguimento. Que cada resposta tua me aproxime ainda mais do teu caminho. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O milagre em Bartimeu culmina em discipulado: ver com clareza leva a caminhar atrás de Jesus.`,
          ),
          questions: [
            'Quando Deus responde a uma oração sua, você costuma seguir mais de perto ou voltar à rotina antiga?',
            'Como você pode seguir Jesus "pelo caminho" nas escolhas de hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Agora Te Veem os Meus Olhos',
        text: t(`Senhor, depois de todo o sofrimento, Jó respondeu:
        "Com os ouvidos eu ouvira falar de ti; mas agora te vêem os
        meus olhos." Não é que ele finalmente entendeu por que sofreu
        — é que encontrou a ti de um jeito mais profundo do que
        conhecimento sobre ti. Que o meu próprio sofrimento, quando
        vier, também me leve a um encontro mais real contigo, não
        apenas a mais informação. Amém.`),
      },
      meditation: {
        prompt: t(`Jó não recebe explicação sobre por que sofreu — ele
        recebe algo diferente e talvez mais valioso: encontro pessoal
        direto com Deus, que transforma conhecimento distante em
        experiência real.`),
        questions: [
          'Existe alguma verdade sobre Deus que você conhece "de ouvido", mas ainda não experimentou de verdade, "com os próprios olhos"?',
          'Como uma dificuldade passada te levou a um encontro mais real com Deus, mesmo sem resolver todas as suas perguntas?',
          'O que ajudaria você a buscar encontro genuíno com Deus, não apenas mais conhecimento sobre ele?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Por Isso Me Abomino e Me Arrependo',
          text: t(
            `Senhor, diante da tua santidade e grandeza, Jó reconheceu seus limites e se arrependeu no pó e na cinza. Guarda-me de falar sobre ti com arrogância e dá-me reverência diante do que ainda não compreendo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O encontro real com Deus produz humildade reverente, silenciando nossas certezas apressadas.`,
          ),
          questions: [
            'Em que assunto você tem falado com certeza demais sem ouvir a Deus primeiro?',
            'Como a reverência diante de Deus muda sua postura hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Senhor Virou o Cativeiro de Jó',
        text: t(`Senhor, depois de tudo, "o Senhor virou o cativeiro de
        Jó, quando este orava pelos seus amigos" — a restauração veio
        associada à intercessão por quem o havia julgado mal durante
        o sofrimento. Ensina-me essa mesma generosidade: orar pelo
        bem de quem me feriu, mesmo em meio à minha própria
        restauração. Amém.`),
      },
      meditation: {
        prompt: t(`A restauração de Jó está textualmente conectada à sua
        intercessão pelos amigos que o julgaram mal — generosidade
        para com quem feriu parece estar entrelaçada com a própria
        cura.`),
        questions: [
          'Existe alguém que te julgou ou feriu durante um momento difícil por quem você precisa orar, como Jó orou por seus amigos?',
          'Como a disposição de interceder por quem nos feriu pode fazer parte do nosso próprio processo de restauração?',
          'O que significaria, hoje, orar genuinamente pelo bem de alguém que falhou com você?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Dobro de Tudo Quanto Antes Possuía',
          text: t(
            `Senhor, no fim da história, abençoaste os últimos dias de Jó mais do que os primeiros. Mesmo quando não vejo como uma perda será reparada, confio que o último capítulo pertence à tua bondade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A restauração final de Jó lembra que a dor presente não tem a palavra definitiva sobre a nossa história.`,
          ),
          questions: [
            'Onde você precisa confiar hoje que Deus ainda está escrevendo o final da sua história?',
            'Que sinal de cuidado de Deus você já vê em meio a uma fase de reconstrução?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Bendirei ao Senhor em Todo o Tempo',
        text: t(`Senhor, o salmista declara: "Bendirei ao Senhor em todo
        o tempo; o seu louvor estará continuamente na minha boca."
        Não é louvor condicionado a circunstâncias favoráveis, mas
        prática constante. Ajuda-me a cultivar esse hábito de louvor
        contínuo, não apenas nos momentos em que tudo vai bem. Amém.`),
      },
      meditation: {
        prompt: t(`"Em todo o tempo" é o compromisso central do salmo —
        louvor não como reação a circunstâncias específicas, mas como
        prática constante e deliberada, independente do que a vida
        traz.`),
        questions: [
          'Seu louvor a Deus é condicionado às circunstâncias, ou você o pratica "em todo o tempo", como o salmista propõe?',
          'O que ajudaria você a cultivar esse hábito de louvor constante, mesmo em dias difíceis?',
          'Que motivo de louvor, mesmo pequeno, você pode expressar agora, independente de como está se sentindo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Provai e Vede Que o Senhor É Bom',
          text: t(
            `Senhor, o salmo convida: "Provai e vede que o Senhor é bom; bem-aventurado o homem que nele confia." Que a minha fé não seja só teoria, mas experiência viva da tua bondade hoje. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A bondade de Deus não se prova apenas em argumentos, mas na confiança diária de quem se abriga nele.`,
          ),
          questions: [
            'Em que situação de hoje você pode "provar e ver" a bondade de Deus na prática?',
            'Quem ao seu redor precisa ouvir esse convite à confiança?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Sacerdócio Perpétuo',
        text: t(`Senhor, Hebreus contrasta os sacerdotes antigos, que
        morriam e precisavam ser substituídos, com Cristo, que
        "permanece para sempre, tem o seu sacerdócio perpétuo...
        vive sempre para interceder" por nós. Obrigado por teres um
        mediador cuja intercessão nunca cessa, nunca precisa ser
        substituída, nunca falha por limitação humana. Amém.`),
      },
      meditation: {
        prompt: t(`O argumento de Hebreus é sobre continuidade — os
        sacerdotes antigos eram interrompidos pela morte; Cristo,
        ressuscitado, oferece intercessão ininterrupta e permanente.`),
        questions: [
          'Você vive consciente de que Cristo "vive sempre para interceder" por você, mesmo agora, neste momento?',
          'Como essa intercessão constante e permanente muda a forma como você encara suas próprias fraquezas e falhas recorrentes?',
          'O que significaria descansar mais na intercessão contínua de Cristo, em vez de depender apenas da sua própria força?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pode Salvar Perfeitamente',
          text: t(
            `Senhor Jesus, porque vives para sempre, podes "salvar perfeitamente os que por ti se chegam a Deus". Descanso hoje na certeza de que minha salvação não depende da minha força frágil, mas da tua obra completa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A suficiência de Cristo não deixa brechas; ele salva por completo quem se aproxima de Deus por meio dele.`,
          ),
          questions: [
            'Onde você ainda tenta completar com esforço próprio o que Cristo já realizou perfeitamente?',
            'Que paz traz saber que Jesus intercede por você hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Que Queres Que Te Faça?',
        text: t(`Senhor Jesus, perguntaste a Bartimeu, mesmo já sabendo
        de sua necessidade óbvia: "Que queres que te faça?" Deste
        espaço para que ele articulasse seu próprio pedido, com
        dignidade. Ensina-me a trazer meus próprios pedidos com essa
        mesma clareza e ousadia diante de ti, confiando que perguntas
        genuinamente o que eu preciso. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus pergunta mesmo quando a necessidade parece
        óbvia (um cego pedindo compaixão) — dar espaço para que a
        pessoa articule seu próprio pedido é sinal de respeito à sua
        dignidade e agência.`),
        questions: [
          'Você articula seus próprios pedidos a Deus com clareza, ou espera que ele "adivinhe" o que você precisa?',
          'O que significaria, hoje, responder com a mesma clareza de Bartimeu se Jesus te perguntasse "que queres que te faça?"',
          'Como essa pergunta de Jesus revela respeito pela sua própria voz e dignidade?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mestre, Que Eu Torne a Ver',
          text: t(
            `Senhor Jesus, Bartimeu respondeu sem rodeios: "Mestre, que eu torne a ver." Abre também os meus olhos espirituais para enxergar o que o cansaço ou a distração têm escondido de mim. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Pedir visão clara é reconhecer que precisamos da luz de Cristo para enxergar a realidade como ela é.`,
          ),
          questions: [
            'O que tem embaçado sua visão espiritual ultimamente?',
            'Qual é o pedido mais honesto que você quer fazer a Jesus hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Fé Persistente, Louvor Constante',
        text: t(`Senhor, esta semana trouxe a persistência de Bartimeu
        diante da oposição, o encontro real de Jó além do
        conhecimento distante, e a intercessão perpétua de Cristo por
        nós. Termino pedindo: que eu clame com a mesma persistência,
        busque encontro real contigo, e louve em todo tempo, confiando
        na tua intercessão constante. Amém.`),
      },
      meditation: {
        prompt: t(`Da persistência de Bartimeu ao encontro transformador
        de Jó, a semana revelou que fé genuína frequentemente exige
        atravessar oposição e sofrimento para chegar a um encontro
        mais profundo com Deus.`),
        questions: [
          'Qual dos temas desta semana — a persistência de Bartimeu, o encontro de Jó, ou a intercessão perpétua de Cristo — mais te desafiou?',
          'Que pedido claro você quer trazer a Deus nesta semana, como Bartimeu fez?',
          'Como você quer cultivar louvor mais constante nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Olhos Abertos Para Seguir o Caminho',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque ouves o clamor persistente e salvas perfeitamente quem se chega a ti. Guia-me na próxima semana com olhos abertos e coração grato em todo tempo. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Ver com clareza, louvar em todo tempo e seguir Jesus pelo caminho formam o ritmo da semana que começa.`,
          ),
          questions: [
            'Pelo que você quer agradecer ao fechar esta semana?',
            'Como você quer seguir Jesus mais de perto nos próximos dias?',
          ],
        },
      },
    },
  },
];

// Próprio 26 — Rute 1:1-18 · Salmo 146 · Hebreus 9:11-14 · Marcos 12:28-34
const proper26: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Não Estás Longe do Reino de Deus',
        text: t(`Senhor Jesus, quando um escriba respondeu sabedoria
        sobre o grande mandamento — amar a Deus e ao próximo —
        disseste: "Não estás longe do reino de Deus." Compreender
        corretamente a essência da lei já é um passo real de
        proximidade contigo. Que a minha própria compreensão da tua
        vontade se traduza também em vida vivida, não apenas em
        resposta correta. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus reconhece genuinamente a sabedoria do escriba —
        um raro momento de elogio direto a um líder religioso nos
        Evangelhos — mostrando que compreensão correta é valorizada,
        mesmo quando ainda incompleta.`),
        questions: [
          'Você já teve uma compreensão correta de algo espiritual que ainda precisava se traduzir em vida vivida?',
          'O que significaria, para você, dar o próximo passo de "não estar longe" para realmente "estar dentro" do Reino de Deus?',
          'Como amar a Deus de todo o coração e o próximo como a si mesmo se conectam na sua vida prática?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Amarás o Senhor Com Todo o Entendimento',
          text: t(
            `Senhor Jesus, o primeiro mandamento chama a amar a Deus de todo o coração, de toda a alma, de todo o entendimento e de todas as forças. Que minha fé envolva tanto a mente atenta quanto o afeto sincero e as mãos dispostas. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Amar a Deus não é apenas emoção nem apenas estudo; envolve o ser inteiro — coração, alma, entendimento e força.`,
          ),
          questions: [
            'Qual dessas quatro dimensões (coração, alma, entendimento, força) você tem exercitado menos no seu amor a Deus?',
            'Como amar a Deus com o entendimento no que você lê, pensa ou decide hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Fome e a Perda',
        text: t(`Senhor, a história de Rute começa com fome, migração, e
        a morte sucessiva de Elimeleque e seus filhos — deixando
        Noemi e suas noras em vulnerabilidade extrema. A Escritura não
        esconde a dor real antes de chegar à restauração. Quando eu
        enfrentar perdas que não fazem sentido, ajuda-me a confiar que
        podes tecer redenção mesmo através da dor. Amém.`),
      },
      meditation: {
        prompt: t(`O livro de Rute não minimiza a tragédia inicial —
        Noemi perde marido e filhos numa terra estrangeira antes de
        qualquer sinal de restauração aparecer no texto.`),
        questions: [
          'Existe uma perda na sua vida que ainda não encontrou sentido, semelhante à situação inicial de Noemi?',
          'Como você equilibra reconhecer a dor real de uma perda com esperança de que Deus ainda pode trazer restauração?',
          'O que ajudaria você a confiar em Deus numa fase de "fome" — escassez, incerteza — sem forçar uma resposta rápida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Visitara o Seu Povo Dando-lhe Pão',
          text: t(
            `Senhor, Noemi ouviu na terra estrangeira que havias visitado o teu povo, dando-lhe pão. Quando a escassez parecer longa demais, dá-me ouvidos atentos aos sinais da tua provisão que me chamam de volta para casa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Mesmo no luto profundo, a notícia de pão em Belém acende o primeiro movimento de retorno e esperança.`,
          ),
          questions: [
            'Que pequeno sinal da provisão de Deus você já consegue perceber hoje em meio a um tempo difícil?',
            'De que lugar distante você precisa empreender o caminho de volta para Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Aonde Quer que Fores Irei',
        text: t(`Senhor, diante da insistência de Noemi para que
        voltasse à sua própria terra, Rute respondeu com uma das
        declarações de lealdade mais belas da Escritura: "Aonde quer
        que fores irei... o teu povo será o meu povo, o teu Deus será
        o meu Deus." Ensina-me essa mesma lealdade — não por
        obrigação, mas por escolha do coração. Amém.`),
      },
      meditation: {
        prompt: t(`Rute era moabita, de um povo geralmente hostil a
        Israel na narrativa bíblica — sua lealdade a Noemi e ao Deus
        de Israel atravessa fronteiras étnicas e religiosas que a
        sociedade da época via como fixas.`),
        questions: [
          'Existe alguma lealdade — a uma pessoa, a uma comunidade de fé — que você escolheu livremente, mesmo sem "obrigação" clara?',
          'O que a disposição de Rute em atravessar fronteiras culturais e religiosas ensina sobre acolhimento e pertencimento?',
          'Que compromisso de lealdade você precisa reafirmar hoje, mesmo sem garantias do que virá pela frente?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Rute Se Apegou a Ela',
          text: t(
            `Senhor, enquanto Orfa voltou para trás, "Rute se apegou a ela". Nem todos os que começam juntos permanecem na hora da travessia. Dá-me firmeza para permanecer ao lado de quem precisa, mesmo quando custa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A lealdade de Rute não foi impulso romântico; foi decisão firme de caminhar com uma viúva empobrecida sem garantias.`,
          ),
          questions: [
            'Quem precisa hoje da sua presença fiel e sem pressa?',
            'Em que compromisso você precisa escolher permanecer em vez de recuar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Confieis em Príncipes',
        text: t(`Senhor, o salmo adverte: "Não confieis em príncipes,
        nem em filho de homem, em quem não há auxílio." E contrasta:
        "Bem-aventurado aquele que tem o Deus de Jacó por seu
        auxílio." Reconheço quanto tenho depositado confiança em
        pessoas e planos finitos e falíveis. Redireciona minha
        confiança para ti, que "faz justiça aos oprimidos" e "dá pão
        aos famintos". Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não condena autoridades humanas em si —
        adverte contra depositar nelas a confiança última que só Deus
        merece, especialmente porque "sai-lhe o espírito, e ele volta
        para a terra".`),
        questions: [
          'Em que pessoa, instituição ou plano você tem depositado uma confiança que talvez só devesse pertencer a Deus?',
          'O que a lista de ações de Deus no salmo (liberta, dá vista, levanta os abatidos) revela sobre o tipo de confiança que ele merece?',
          'Como você pode redirecionar, hoje, uma confiança excessiva em algo finito para o Deus eterno?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Ampara o Órfão e a Viúva',
          text: t(
            `Senhor, o salmo celebra que tu guardas os estrangeiros e amparas o órfão e a viúva. Obrigado porque o teu Reino tem olhar atento para quem o mundo costuma esquecer. Alinha meu olhar ao teu. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O Deus eterno do Salmo 146 se revela no cuidado concreto pelos mais vulneráveis: estrangeiros, órfãos e viúvas.`,
          ),
          questions: [
            'Como você pode refletir esse cuidado de Deus por alguém vulnerável esta semana?',
            'Onde você tem buscado segurança além de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Purificará das Obras Mortas',
        text: t(`Senhor, o sangue de Cristo, "que pelo Espírito eterno
        se ofereceu a si mesmo imaculado a Deus", purifica "das obras
        mortas a vossa consciência, para servirdes ao Deus vivo." Não
        é apenas perdão legal — é limpeza que liberta a consciência
        para servir sem o peso constante da culpa. Que eu viva com
        essa consciência genuinamente livre. Amém.`),
      },
      meditation: {
        prompt: t(`O texto distingue entre purificação ritual externa e
        purificação da consciência — Cristo trata não apenas o
        registro externo do pecado, mas a culpa interna que o
        acompanha.`),
        questions: [
          'Você vive com a consciência genuinamente livre, ou ainda carrega culpa por coisas já perdoadas em Cristo?',
          'O que significa, na prática, servir "ao Deus vivo" a partir de uma consciência purificada, em vez de culpa residual?',
          'Que "obra morta" — culpa antiga, vergonha não resolvida — você precisa entregar hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Uma Eterna Redenção',
          text: t(
            `Senhor Jesus, não entraste em santuário feito por mãos humanas com sangue alheio, mas com o teu próprio sangue, obtendo "uma eterna redenção". Descanso na suficiência definitiva da tua cruz. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A redenção conquistada por Cristo não é provisória nem precisa ser repetida; ela é eterna e suficiente.`,
          ),
          questions: [
            'Você tem vivido na liberdade de uma redenção eterna ou tentando pagar dívidas que Cristo já quitou?',
            'Como essa liberdade impulsiona seu serviço a Deus hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Mais do Que Todos os Holocaustos',
        text: t(`Senhor Jesus, o escriba reconheceu que amar a Deus e ao
        próximo "é mais do que todos os holocaustos e sacrifícios" —
        os rituais religiosos existem para servir ao amor, não o
        contrário. Examina se, na minha própria vida, tenho invertido
        essa prioridade, valorizando ritual mais do que o amor que ele
        deveria expressar. Amém.`),
      },
      meditation: {
        prompt: t(`O reconhecimento do escriba ecoa uma linha profética
        antiga (Oséias 6:6, entre outros) — a prioridade do amor sobre
        o ritual não é invenção de Jesus, mas continuidade de uma
        verdade já ensinada pelos profetas.`),
        questions: [
          'Você já valorizou cumprimento ritual religioso mais do que o amor genuíno que ele deveria expressar?',
          'O que significaria reordenar, hoje, uma prática religiosa sua para que ela sirva mais claramente ao amor, não o contrário?',
          'Como essa prioridade — amor acima de sacrifício — desafia alguma expectativa religiosa que você carrega?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ninguém Ousava Mais Perguntar-Lhe',
          text: t(
            `Senhor Jesus, depois da conversa com o escriba, ninguém mais ousou fazer perguntas capciosas. Livra-me de me aproximar da tua Palavra para debater ou vencer argumentos, e dá-me coração simples para amar. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quando o amor a Deus e ao próximo é colocado no centro, as armadilhas intelectuais perdem força.`,
          ),
          questions: [
            'Você tem se aproximado da Escritura mais para aprender a amar ou para ter razão em debates?',
            'Qual atitude de amor ao próximo resume sua resposta a Jesus hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Lealdade que Atravessa Fronteiras',
        text: t(`Senhor, esta semana trouxe a proximidade do escriba com
        o Reino de Deus, a lealdade corajosa de Rute, e a purificação
        completa da consciência pelo sangue de Cristo. Termino
        pedindo: que eu traduza compreensão correta em vida vivida,
        que eu escolha lealdade que atravessa fronteiras, e que eu
        viva com consciência livre, servindo ao Deus vivo. Amém.`),
      },
      meditation: {
        prompt: t(`Da sabedoria do escriba à lealdade de Rute, a semana
        revelou que fé genuína sempre se traduz em ação concreta —
        compreensão que se torna vida, lealdade que se prova em
        escolha real.`),
        questions: [
          'Qual dos temas desta semana — a proximidade com o Reino, a lealdade de Rute, ou a consciência purificada — mais tocou você?',
          'Que lealdade você quer reafirmar nesta semana que começa?',
          'Como você quer traduzir compreensão espiritual em ação concreta nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Amar a Deus, Servir Com Consciência Livre',
          text: t(
            `Senhor, ao encerrar a semana, agradeço pela eterna redenção em Cristo e pelo exemplo de fidelidade de Rute. Guia-me na próxima semana para amar com todo o ser e servir com alegria. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Consciência limpa pelo sangue de Cristo e amor prático ao próximo formam a base de uma semana fiel.`,
          ),
          questions: [
            'Onde você experimentou liberdade de consciência nesta semana?',
            'Como você quer praticar lealdade e amor na semana que se inicia?',
          ],
        },
      },
    },
  },
];

// Próprio 27 — Rute 3:1-5; 4:13-17 · Salmo 127 · Hebreus 9:24-28 · Marcos 12:38-44
const proper27: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'A Oferta da Viúva Pobre',
        text: t(`Senhor Jesus, sentado defronte do cofre das ofertas,
        observaste os ricos depositarem muito e uma pobre viúva
        depositar apenas dois leptos — e declaraste que ela dera mais
        do que todos, "porque todos deram daquilo que lhes sobrava;
        mas esta, da sua pobreza, deu tudo o que tinha." Ensina-me a
        medir generosidade pelo sacrifício real, não pelo tamanho
        absoluto do que é dado. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus mede generosidade não pela quantidade
        absoluta, mas pela proporção do sacrifício — a viúva deu
        pouco em números, mas tudo em proporção, um padrão que
        inverte a lógica humana comum.`),
        questions: [
          'Você mede sua própria generosidade pelo tamanho absoluto do que dá, ou pelo sacrifício real que representa para você?',
          'A viúva deu "tudo o que tinha para o seu sustento" — que nível de confiança isso exigiu dela?',
          'O que significaria, hoje, dar de forma que realmente custe algo, não apenas o que sobra?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Jesus Observava Como o Povo Lançava Dinheiro',
          text: t(
            `Senhor Jesus, tu não olhavas apenas para o valor das moedas, mas para o coração de quem ofertava. Que a minha motivação ao dar e servir seja sempre transparente diante do teu olhar atento. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O olhar de Jesus vê além das aparências e reconhece a entrega silenciosa que o mundo nem nota.`,
          ),
          questions: [
            'Se Jesus observasse suas ofertas de tempo e recursos hoje, o que ele veria no seu coração?',
            'Como praticar generosidade discreta sem esperar aplauso?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Noemi Orienta Rute',
        text: t(`Senhor, Noemi, já restaurada de espírito, cuidou do
        futuro de Rute com sabedoria prática: "Não te hei de buscar
        descanso, para que fiques bem?" Ela usou sua experiência para
        orientar quem tinha menos experiência. Ajuda-me a valorizar —
        e a oferecer, quando for minha vez — esse tipo de cuidado
        geracional. Amém.`),
      },
      meditation: {
        prompt: t(`Noemi, que começou a história amargurada e vazia,
        termina orientando o futuro de outra pessoa com esperança e
        cuidado prático — sua própria restauração se expressa em
        generosidade ativa.`),
        questions: [
          'Você tem alguém mais experiente que investe cuidado prático e sabedoria na sua vida, como Noemi fez por Rute?',
          'Existe alguém mais jovem a quem você poderia oferecer esse mesmo tipo de orientação?',
          'Como a restauração pessoal de Noemi, expressa em generosidade para com Rute, te desafia sobre o que fazer com a sua própria cura?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tudo Quanto Me Disseste Farei',
          text: t(
            `Senhor, Rute ouviu o conselho sábio de Noemi e respondeu com humildade: "Tudo quanto me disseste farei." Dá-me um coração ensinável para acolher a sabedoria dos que já caminharam antes de mim. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A humildade de Rute em ouvir conselho abriu caminho para a redenção de toda a família.`,
          ),
          questions: [
            'Você tem ouvido com humildade os conselhos de pessoas mais maduras na fé?',
            'Que orientação sábia você precisa colocar em prática hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Noemi Tomou o Menino',
        text: t(`Senhor, a história de Rute termina com Noemi, que
        começou vazia e amargurada, segurando o neto Obede no colo,
        declarada pelas mulheres da cidade: "Nasceu um filho a Noemi."
        O que parecia perdido para sempre foi restaurado de forma que
        ninguém poderia ter planejado. Ensina-me a esperar restaurações
        que superam qualquer plano que eu mesmo conseguiria desenhar.
        Amém.`),
      },
      meditation: {
        prompt: t(`A restauração de Noemi vem por um caminho que ela
        jamais poderia ter planejado no início da história — através
        de uma nora estrangeira e de um parente distante.`),
        questions: [
          'Existe uma perda em sua vida para a qual você não consegue imaginar nenhum caminho de restauração?',
          'A história de Noemi sugere que a restauração pode vir por caminhos completamente inesperados. Isso muda sua esperança sobre algo específico que você vive hoje?',
          'Quem, na sua comunidade, você poderia ajudar a "restaurar", sem saber o alcance completo do que isso significaria?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Bendito Seja o Senhor Que Não Deixou de Te Dar Redentor',
          text: t(
            `Senhor, as mulheres louvaram a Deus porque ele não deixou Noemi sem redentor, e daquela linhagem nasceria Davi e o próprio Cristo. Obrigado porque tu teces até as nossas dores em uma história maior de redenção. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O Deus que providenciou um redentor para Noemi e Rute é o mesmo que enviou Cristo para nos redimir.`,
          ),
          questions: [
            'Como lembrar que sua vida faz parte de uma história maior de Deus traz esperança hoje?',
            'Pelo que você pode bendizer a Deus mesmo antes de ver toda a restauração?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Se o Senhor Não Edificar a Casa',
        text: t(`Senhor, o salmo adverte: "Se o Senhor não edificar a
        casa, em vão trabalham os que a edificam." Reconheço quanto
        esforço eu dedico a construir minha vida sem convidar você
        para o centro desse projeto. Ensina-me a trabalhar com
        diligência, mas descansando na certeza de que a construção
        final depende de ti. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo não desencoraja o trabalho — reconhece o
        esforço como real e necessário, mas insiste que, sem Deus
        como fundamento, até o esforço genuíno é vão.`),
        questions: [
          'Em que área da sua vida você tem trabalhado intensamente sem convidar Deus para o centro do projeto?',
          'O que mudaria se você tratasse Deus como o verdadeiro "edificador" da sua casa, carreira ou família?',
          'Como equilibrar esforço genuíno e diligência com descanso na soberania de Deus sobre o resultado final?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aos Seus Amados Ele Dá Enquanto Dormem',
          text: t(
            `Senhor, o salmista lembra que é inútil levantar de madrugada e comer o pão das dores, pois "aos seus amados ele dá enquanto dormem". Liberta-me da ansiedade que acha que tudo depende só do meu controle. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Descansar não é preguiça; é reconhecer que Deus continua sustentando tudo mesmo quando fechamos os olhos.`,
          ),
          questions: [
            'Que preocupação tem tirado seu sono por você achar que tudo depende apenas de você?',
            'Como entregar esse peso a Deus antes de descansar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Uma Vez Por Todas',
        text: t(`Senhor, Cristo "não entrou num santuário feito por
        mãos... mas agora, na consumação dos séculos, uma vez por
        todas se manifestou, para aniquilar o pecado pelo sacrifício de
        si mesmo." Não preciso viver como se ainda precisasse repetir
        sacrifícios para manter minha aceitação diante de ti. Ajuda-me
        a descansar na suficiência completa do que Cristo já fez.
        Amém.`),
      },
      meditation: {
        prompt: t(`A ênfase repetida em "uma vez por todas" contrasta
        deliberadamente com o sistema sacrificial antigo, que exigia
        repetição constante — o texto enfatiza suficiência definitiva.`),
        questions: [
          'Você vive como se a obra de Cristo fosse suficiente, ou ainda tenta "completá-la" com esforço próprio?',
          'O que significaria descansar hoje na suficiência do sacrifício "uma vez por todas" de Cristo?',
          'Que prática religiosa sua poderia mudar de motivação — de tentar merecer para simplesmente responder com gratidão?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aparecerá Segunda Vez Para Salvação',
          text: t(
            `Senhor Jesus, tu que já levaste os pecados de muitos na cruz aparecerás segunda vez, sem pecado, aos que te esperam para a salvação. Mantém viva em mim essa esperança alegre na tua volta. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A obra passada de Cristo na cruz garante a esperança futura da sua volta para completar nossa salvação.`,
          ),
          questions: [
            'Como a esperança da volta de Cristo orienta suas prioridades de hoje?',
            'Você tem esperado por ele com alegria ou vivido distraído?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Devoram as Casas das Viúvas',
        text: t(`Senhor Jesus, criticaste escribas que, "por pretexto,
        fazem longas orações" enquanto "devoram as casas das viúvas" —
        religiosidade impressionante usada para explorar os
        vulneráveis. Examina se alguma vez minha própria religiosidade
        aparente esconde, de alguma forma, exploração ou indiferença
        aos vulneráveis ao meu redor. Amém.`),
      },
      meditation: {
        prompt: t(`A crítica de Jesus liga diretamente performance
        religiosa impressionante à exploração real dos vulneráveis —
        a aparência de piedade não apenas não impede, mas às vezes
        disfarça a injustiça.`),
        questions: [
          'Você já viu, ou praticou sem perceber, religiosidade aparente que coexiste com indiferença real a quem é vulnerável?',
          'Como você pode garantir que sua prática espiritual sirva genuinamente aos vulneráveis, não apenas pareça piedosa?',
          'Que ação concreta você pode tomar esta semana para proteger, não explorar, alguém em posição vulnerável?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Guardai-vos dos Escribas Que Amam os Primeiros Lugares',
          text: t(
            `Senhor Jesus, advertiste contra quem ama saudações nas praças e os primeiros assentos nas sinagogas. Guarda meu coração da vaidade religiosa e ensina-me a servir sem buscar palco. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A vaidade religiosa busca aplauso humano; a fé verdadeira busca agradar a Deus em humildade.`,
          ),
          questions: [
            'Em que momentos você percebe o desejo de ser visto ou elogiado por sua espiritualidade?',
            'Como cultivar uma piedade discreta e sincera hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Generosidade que Sacrifica',
        text: t(`Senhor, esta semana trouxe a generosidade sacrificial
        da viúva pobre, a restauração inesperada de Noemi, e a
        suficiência completa do sacrifício de Cristo. Termino
        pedindo: que eu dê de forma que realmente custe algo, que eu
        confie em restaurações que ainda não consigo imaginar, e que
        eu descanse na obra já completa de Cristo. Amém.`),
      },
      meditation: {
        prompt: t(`Da generosidade sacrificial da viúva à restauração
        inesperada de Noemi, a semana revelou que Deus valoriza
        profundamente o que é dado com sacrifício genuíno, mesmo
        quando parece pequeno aos olhos humanos.`),
        questions: [
          'Qual dos temas desta semana — a oferta da viúva, a restauração de Noemi, ou o sacrifício suficiente de Cristo — mais tocou você?',
          'O que você quer dar, esta semana, de forma que realmente custe algo?',
          'Como você quer confiar em restaurações ainda não visíveis nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Casa Edificada Pelo Senhor, Vida Entregue Sem Medo',
          text: t(
            `Senhor, ao encerrar a semana, peço que tu edifiques minha casa e que eu viva a próxima semana com generosidade humilde, descanso na tua provisão e esperança na tua volta. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quando Deus edifica a casa e Cristo é nossa suficiência, podemos ofertar e servir sem medo de faltar.`,
          ),
          questions: [
            'Onde você precisa descansar mais na provisão de Deus na semana que começa?',
            'Qual gesto de generosidade discreta você quer praticar nos próximos dias?',
          ],
        },
      },
    },
  },
];

// Próprio 28 — 1 Samuel 1:4-20 · 1 Samuel 2:1-10 · Hebreus 10:11-14, (15-18), 19-25 · Marcos 13:1-8
const proper28: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Não Se Deixará Aqui Pedra Sobre Pedra',
        text: t(`Senhor Jesus, diante da admiração dos discípulos pela
        grandiosidade do templo, disseste: "Não se deixará aqui pedra
        sobre pedra que não seja derribada." Nenhuma estrutura
        humana, por mais impressionante, é permanente. Ensina-me a
        não depositar minha segurança final em estruturas que, por
        mais sólidas que pareçam, um dia passarão. Amém.`),
      },
      meditation: {
        prompt: t(`O templo era o centro simbólico de toda a vida
        religiosa e nacional de Israel — a previsão de Jesus não é
        pessimismo vazio, mas realismo sobre a natureza temporária de
        até as estruturas mais sagradas em termos humanos.`),
        questions: [
          'Que estrutura — instituição, tradição, conquista — você trata como permanente, quando na verdade é temporária?',
          'Como você distingue entre valorizar algo genuinamente bom e depositar nele segurança final que só Deus merece?',
          'O que permanece, segundo Jesus, quando tudo o mais é abalado?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vês Estas Grandes Edificações?',
          text: t(
            `Senhor Jesus, os discípulos se encantavam com o tamanho das pedras e das construções, mas tu enxergavas além da fachada. Ensina-me a não me deslumbrar com grandezas passageiras e a buscar o que é eterno. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O que impressiona os olhos humanos nem sempre tem solidez diante do juízo e do tempo de Deus.`,
          ),
          questions: [
            'O que tem chamado mais sua atenção hoje: o que impressiona por fora ou o que permanece diante de Deus?',
            'Onde você precisa investir mais tempo no que é eterno?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Angústia de Ana',
        text: t(`Senhor, Ana, estéril e provocada por sua rival, "com
        amargura de alma, orou ao Senhor, e chorou muito." Sua dor era
        real, sua oração era honesta — nem sequer se conteve diante da
        suspeita de Eli de que estava embriagada. Ensina-me essa mesma
        honestidade na oração, sem esconder ou minimizar minha própria
        dor diante de ti. Amém.`),
      },
      meditation: {
        prompt: t(`A oração de Ana era tão intensa e não convencional
        (mexendo os lábios sem som audível) que Eli a confundiu com
        embriaguez — sua angústia não coube nas formas religiosas
        esperadas da época.`),
        questions: [
          'Você já sentiu que sua própria dor era "grande demais" para caber nas formas convencionais de oração?',
          'O que ajudaria você a orar com a mesma honestidade intensa de Ana, sem se preocupar com aparência ou convenção?',
          'Que angústia você precisa "derramar diante do Senhor" hoje, como Ana fez?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Se Lembrou Dela',
          text: t(
            `Senhor, depois de derramar a alma diante de ti, Ana voltou em paz, e o texto diz: "E o Senhor se lembrou dela." Quando o silêncio parecer longo, firma meu coração na certeza de que tu não te esqueces dos teus. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A paz de Ana começou antes mesmo da gravidez, no momento em que entregou sua dor nas mãos de Deus.`,
          ),
          questions: [
            'Você consegue entregar uma preocupação em oração e seguir o dia com o rosto mais leve, como Ana?',
            'Que pedido antigo você precisa confiar hoje à memória fiel de Deus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Meu Coração Exulta no Senhor',
        text: t(`Senhor, depois de anos de angústia e espera, Ana orou:
        "O meu coração exulta no Senhor... porquanto me regozijo na
        tua salvação." A resposta veio, mas o cântico de Ana vai além
        da gratidão pessoal — celebra que "o Senhor empobrece e
        enriquece; abate e também exalta." Que meu próprio louvor,
        quando a resposta vier, aponte além de mim mesmo, para quem
        realmente tu és. Amém.`),
      },
      meditation: {
        prompt: t(`O cântico de Ana antecipa temas que o próprio
        cântico de Maria (Magnificat) ecoaria séculos depois — Deus
        que inverte expectativas, exaltando os humildes e abatendo os
        poderosos.`),
        questions: [
          'Quando sua oração é respondida, seu louvor se limita à sua própria situação, ou aponta para quem Deus é de forma mais ampla?',
          'O que o cântico de Ana ensina sobre o caráter de Deus — como ele trata os humildes e os poderosos?',
          'Que resposta recente de Deus você ainda não celebrou com o mesmo louvor genuíno de Ana?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Há Santo Como o Senhor',
          text: t(
            `Senhor, Ana proclamou: "Não há santo como o Senhor; porque não há outro fora de ti, e rocha nenhuma há como o nosso Deus." Em meio a tantas promessas frágeis, só tu és rocha segura. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A santidade e a firmeza de Deus são o fundamento do louvor de Ana, acima de qualquer vitória circunstancial.`,
          ),
          questions: [
            'Onde você tem buscado segurança fora da Rocha que é Deus?',
            'Como declarar a santidade de Deus muda sua perspectiva sobre o dia de hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Não Abandonando a Congregação',
        text: t(`Senhor, o autor de Hebreus exorta: "Não abandonando a
        nossa congregação, como é costume de alguns, antes
        admoestando-nos uns aos outros." Com "ousadia para entrarmos
        no santíssimo lugar, pelo sangue de Jesus", somos chamados à
        comunhão que se estimula mutuamente "ao amor e às boas obras".
        Examina se tenho me afastado da comunidade de fé. Amém.`),
      },
      meditation: {
        prompt: t(`O texto liga diretamente o acesso ousado a Deus ao
        compromisso com a congregação — a intimidade vertical com
        Deus e a comunhão horizontal com os irmãos não são
        apresentadas como separadas.`),
        questions: [
          'Você tem se afastado, de alguma forma, da congregação de fé — por mágoa, comodidade ou simples deriva?',
          'O que você perde, especificamente, quando se isola da comunhão que "estimula ao amor e às boas obras"?',
          'Como você pode, esta semana, reaproximar-se ou fortalecer um vínculo de comunhão que enfraqueceu?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Retenhamos Firme a Confissão da Nossa Esperança',
          text: t(
            `Senhor, Hebreus exorta: "Retenhamos firmes a confissão da nossa esperança; porque fiel é o que prometeu." Minha firmeza não vem da minha força de vontade, mas da fidelidade de quem fez a promessa. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A perseverança cristã se apoia na fidelidade de Deus, não na ausência de oscilações humanas.`,
          ),
          questions: [
            'Que promessa de Deus sustenta sua esperança quando você se sente cansado?',
            'Quem você pode encorajar hoje a permanecer firme na esperança?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Aperfeiçoados para Sempre',
        text: t(`Senhor, Hebreus declara que Cristo, "havendo oferecido
        um único sacrifício pelos pecados, assentou-se para sempre à
        direita de Deus... com uma só oferta tem aperfeiçoado para
        sempre os que estão sendo santificados." A obra está
        completa, mesmo enquanto a santificação continua em processo.
        Que eu viva nessa mesma tensão de certeza e crescimento. Amém.`),
      },
      meditation: {
        prompt: t(`O texto une, sem contradição, algo já completo ("tem
        aperfeiçoado para sempre") e um processo contínuo ("os que
        estão sendo santificados") — identidade segura e crescimento
        real coexistem.`),
        questions: [
          'Você consegue viver simultaneamente com a certeza de já ser aceito por Deus e a realidade de ainda estar crescendo espiritualmente?',
          'O que significaria descansar na obra completa de Cristo enquanto ainda trabalha ativamente no seu próprio crescimento?',
          'Como essa tensão — completo e ainda em processo — descreve honestamente sua experiência espiritual atual?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'As Minhas Leis Nos Seus Corações',
          text: t(
            `Senhor, prometeste na nova aliança: "Porei as minhas leis nos seus corações e as escreverei nos seus entendimentos." Transforma minha obediência de obrigação externa em desejo sincero nascido de dentro. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Na nova aliança, Deus não apenas perdoa pecados, mas escreve sua vontade no coração para que amemos o que ele ama.`,
          ),
          questions: [
            'Em que área você ainda sente a obediência como peso externo em vez de fruto do Espírito?',
            'Como pedir hoje que Deus alinhe seus desejos aos dele?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Princípio das Dores',
        text: t(`Senhor Jesus, diante de perguntas sobre o fim dos
        tempos, alertaste sobre guerras, terremotos e fomes, mas
        acrescentaste: "não vos perturbeis... isso será o princípio
        das dores." Não é o fim, mas o começo de um processo. Ensina-me
        a enfrentar más notícias e tempos difíceis sem pânico,
        confiando que tu já sabias que viriam. Amém.`),
      },
      meditation: {
        prompt: t(`Jesus não nega que tempos difíceis viriam — ele os
        antecipa claramente, mas instrui contra o pânico, sugerindo
        que a perturbação excessiva não é resposta apropriada mesmo
        diante de crises reais.`),
        questions: [
          'Como você reage, normalmente, a notícias de crise — com pânico ou com a calma que Jesus pede aqui?',
          'O que significa, para você, que Jesus já esperava que "guerras e rumores de guerras" aconteceriam?',
          'Como você pode enfrentar incertezas atuais com mais confiança, sem negar a realidade da dificuldade?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vede Que Ninguém Vos Engane',
          text: t(
            `Senhor Jesus, antes de falar de sinais externos, advertiste: "Vede que ninguém vos engane." Dá-me discernimento para não seguir promessas fáceis ou alarmismos, mas permanecer ancorado na tua Palavra. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Em tempos turbulentos, o maior perigo não é a falta de informação, mas o engano espiritual que desvia de Cristo.`,
          ),
          questions: [
            'Que discursos ou promessas fáceis costumam seduzir em tempos de crise?',
            'Como manter o discernimento firme na Palavra de Deus hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Oração Honesta, Fé Perseverante',
        text: t(`Senhor, esta semana trouxe a impermanência das
        estruturas humanas, a angústia honesta de Ana transformada em
        louvor, e o chamado a não abandonar a congregação. Termino
        pedindo: que eu não deposite segurança final em estruturas
        temporárias, que eu ore com a mesma honestidade de Ana, e que
        eu permaneça fielmente conectado à minha comunidade de fé.
        Amém.`),
      },
      meditation: {
        prompt: t(`Da impermanência do templo à angústia transformada
        de Ana, a semana revelou que verdadeira segurança não está em
        estruturas ou circunstâncias, mas na relação viva com Deus e
        sua comunidade.`),
        questions: [
          'Qual dos temas desta semana — a impermanência do templo, a oração de Ana, ou não abandonar a congregação — mais te desafiou?',
          'Que oração honesta você precisa fazer nesta semana, sem esconder sua real angústia?',
          'Como você quer fortalecer sua conexão com a comunidade de fé nos próximos dias?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Firmes na Rocha, Unidos na Esperança',
          text: t(
            `Senhor, ao encerrar a semana, agradeço porque só tu és Rocha inabalável. Que eu entre na última semana do ano litúrgico com coração sincero, discernimento e comunhão fiel. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Quando tudo o que é passageiro treme, a Rocha de Ana e a comunhão de Hebreus 10 sustentam nossa esperança.`,
          ),
          questions: [
            'O que permaneceu mais firme na sua fé nesta semana?',
            'Como você quer encorajar alguém na sua comunidade na próxima semana?',
          ],
        },
      },
    },
  },
];

// Próprio 29 (Cristo Rei) — Ezequiel 34:11-16, 20-24 · Salmo 100 · Apocalipse 1:4b-8 · João 18:33-37
const proper29: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'O Meu Reino Não É Deste Mundo',
        text: t(`Senhor Jesus, diante de Pilatos, declaraste: "O meu
        reino não é deste mundo... Eu para isso nasci, e para isso vim
        ao mundo, a fim de dar testemunho da verdade." Um Rei sem
        exército, sem palácio, sem violência para defender seu trono —
        apenas verdade. Que eu reconheça e sirva essa realeza que não
        se parece com nenhuma outra que o mundo conhece. Amém.`),
      },
      meditation: {
        prompt: t(`Diante de Pilatos, representante do poder político
        mais dominante da época, Jesus redefine completamente o que
        significa ser rei — não conquista territorial, mas testemunho
        da verdade.`),
        questions: [
          'Como sua compreensão de "reino" e "poder" precisa ser reformulada à luz da declaração de Jesus diante de Pilatos?',
          'O que significa, na prática, "dar testemunho da verdade" no seu contexto hoje?',
          'Como você reconhece a realeza de Cristo em sua própria vida — como algo que governa por verdade, não por força?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tu Dizes Que Eu Sou Rei',
          text: t(
            `Senhor Jesus, sem armas nem corte real, sustentaste diante do governador romano que és Rei. Submeto ao teu senhorio manso e verdadeiro as áreas da minha vida que ainda resistem a ti. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A realeza de Jesus não se impõe pela coerção; ela convence pela verdade e pela entrega na cruz.`,
          ),
          questions: [
            'Em que área da sua rotina Cristo ainda não reina de fato?',
            'Como responder hoje à mansidão firme do Rei Jesus?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Eu Mesmo Procurarei as Minhas Ovelhas',
        text: t(`Senhor Deus, através de Ezequiel prometeste: "Eis que
        eu, eu mesmo, procurarei as minhas ovelhas, e as buscarei... a
        perdida buscarei, e a desgarrada tornarei a trazer." Diante de
        pastores que exploravam em vez de cuidar, prometeste vir tu
        mesmo pastorear. Obrigado por seres o Pastor que não
        terceiriza o cuidado por mim. Amém.`),
      },
      meditation: {
        prompt: t(`A ênfase repetida — "eu mesmo" — vem depois de uma
        denúncia severa contra pastores humanos que exploravam o
        rebanho — Deus promete cuidado pessoal e direto diante da
        liderança que falhou.`),
        questions: [
          'Você já foi decepcionado por uma liderança humana que deveria cuidar de você e não cuidou?',
          'Como a promessa de que Deus "mesmo" busca a ovelha perdida muda a forma como você encara essa decepção?',
          'Em que área você se sente hoje "perdido" ou "desgarrado", precisando ser buscado por Deus?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Quebrada Ligarei, a Enferma Fortalecerei',
          text: t(
            `Senhor, prometeste ligar a ovelha quebrada e fortalecer a enferma. Recebo hoje o teu cuidado delicado sobre minhas feridas e cansaços acumulados ao longo deste ano. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `O Deus Pastor não apenas resgata quem se perdeu; ele enfaixa com paciência quem voltou machucado.`,
          ),
          questions: [
            'Que ferida ou cansaço você precisa apresentar hoje ao cuidado do Bom Pastor?',
            'Como você pode ser instrumento desse cuidado gentil para alguém próximo?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Somos Ovelhas do Seu Pasto',
        text: t(`Senhor, o salmo convida: "Servi ao Senhor com
        alegria... sabei que o Senhor é Deus! Foi ele quem nos fez, e
        somos dele; somos o seu povo e ovelhas do seu pasto." No fim
        do ano litúrgico, ao celebrar Cristo Rei, quero renovar essa
        alegria simples: pertenço a ti, sou cuidado por ti. Amém.`),
      },
      meditation: {
        prompt: t(`O salmo une identidade ("somos dele") a alegria
        ("servi ao Senhor com alegria") — pertencer a Deus não é
        fardo, mas fundamento de celebração genuína.`),
        questions: [
          'Sua relação com Deus se parece mais com obrigação cumprida ou com alegria genuína de pertencimento?',
          'O que significa para você, hoje, "somos ovelhas do seu pasto" — cuidado, guiado, pertencente?',
          'Como você pode entrar em adoração hoje com a alegria simples que este salmo descreve?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Entrai Pelas Suas Portas Com Ações de Graças',
          text: t(
            `Senhor, entro na tua presença hoje com ações de graças e louvor, porque tu és bom e a tua misericórdia dura para sempre, de geração em geração. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A gratidão abre as portas da adoração porque reconhece que a fidelidade de Deus atravessa gerações.`,
          ),
          questions: [
            'Por quais três bênçãos deste ano você quer agradecer a Deus hoje?',
            'Como cultivar um coração mais grato na transição para o novo ano litúrgico?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'O Alfa e o Ômega',
        text: t(`Senhor, João escreve às sete igrejas em nome "daquele
        que é, e que era, e que há de vir" — e declara que Cristo é
        "o primogênito dos mortos e o Príncipe dos reis da terra." No
        fim de todas as coisas, "Eu sou o Alfa e o Ômega." Que essa
        certeza sustente minha esperança, sabendo que a história
        inteira está segura em tuas mãos, do início ao fim. Amém.`),
      },
      meditation: {
        prompt: t(`A afirmação "Alfa e Ômega" — primeira e última letras
        do alfabeto grego — comunica totalidade completa: Cristo
        governa do início ao fim de toda a história, não apenas em
        partes dela.`),
        questions: [
          'Você vive consciente de que Cristo governa "do início ao fim" da sua própria história, ou apenas em partes dela?',
          'O que significa para você que Cristo é "aquele que é, e que era, e que há de vir" — presente em todo tempo?',
          'Como essa totalidade da realeza de Cristo muda a forma como você encara o que ainda está por vir?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Àquele Que Nos Ama e Pelo Seu Sangue Nos Libertou',
          text: t(
            `Senhor Jesus, antes de proclamar tua volta nas nuvens, João louva: "Àquele que nos ama, e pelo seu sangue nos libertou dos nossos pecados, e nos fez reino." Tua realeza começa no amor que liberta. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Em Apocalipse 1, Cristo reina não como tirano distante, mas como aquele que nos amou e nos libertou pelo próprio sangue.`,
          ),
          questions: [
            'Você se enxerga hoje como alguém amado e liberto por Cristo para servir no seu Reino?',
            'Como viver essa liberdade sem voltar às antigas prisões?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Julgarei Entre Ovelha e Ovelha',
        text: t(`Senhor, além de buscar as perdidas, prometeste julgar
        "entre a ovelha gorda e a ovelha magra" — confrontando quem
        empurra e escorneia os fracos. O teu cuidado pastoral inclui
        justiça, não apenas ternura. Examina se tenho, de alguma
        forma, "empurrado" os mais fracos ao meu redor. Amém.`),
      },
      meditation: {
        prompt: t(`A imagem de ovelhas "gordas" empurrando as "magras"
        para fora do pasto retrata opressão dentro da própria
        comunidade — Deus não ignora a injustiça interna ao seu povo.`),
        questions: [
          'Existe alguma forma, mesmo sutil, pela qual você tem "empurrado" ou marginalizado os mais vulneráveis ao seu redor?',
          'Como a promessa de que Deus julga "entre ovelha e ovelha" muda sua forma de pensar sobre justiça dentro da comunidade de fé?',
          'Que voz vulnerável você precisa proteger ou defender hoje?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Suscitar-Lhes-Ei Um Só Pastor',
          text: t(
            `Senhor, prometeste suscitar um só Pastor que apascentará o rebanho em justiça e paz. Unifica o teu povo sob a voz de Cristo, o Bom Pastor, acima de nossas divisões. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `A promessa de um só Pastor aponta para a unidade da igreja sob o cuidado justo e pacífico de Cristo.`,
          ),
          questions: [
            'Como você pode promover unidade e paz no seu círculo de fé hoje?',
            'Onde você precisa ouvir mais a voz do único Pastor?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Todo Aquele Que É da Verdade',
        text: t(`Senhor Jesus, concluíste diante de Pilatos: "Todo
        aquele que é da verdade ouve a minha voz." Não é convite a
        assentimento intelectual apenas, mas orientação inteira de
        vida em direção à verdade que tu representas. Que eu seja
        contado entre os que reconhecem e seguem tua voz, mesmo diante
        de autoridades que exigem outra lealdade. Amém.`),
      },
      meditation: {
        prompt: t(`Diante do poder político absoluto representado por
        Pilatos, Jesus não recua da sua identidade — ele oferece um
        critério simples e universal: quem é da verdade reconhece sua
        voz.`),
        questions: [
          'Você reconhece e segue a voz de Jesus mesmo diante de pressões que exigem outra lealdade?',
          'O que significa, para você, "ser da verdade" — não apenas conhecer fatos, mas viver orientado por ela?',
          'Como você quer terminar este ano litúrgico e começar o próximo, mais atento à voz de Cristo em meio a outras vozes concorrentes?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Dar Testemunho da Verdade',
          text: t(
            `Senhor Jesus, vieste ao mundo para dar testemunho da verdade. Dá-me coragem para viver na verdade em pequenas e grandes escolhas, sem me dobrar às pressões de conveniência. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Seguir Cristo Rei significa alinhar palavras, decisões e lealdades à verdade que ele encarna.`,
          ),
          questions: [
            'Em que situação prática você precisa escolher a verdade hoje, mesmo que seja inconveniente?',
            'Como a voz de Jesus se distingue das demais vozes que competem pela sua atenção?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Cristo Rei',
        text: t(`Senhor, encerramos hoje o Tempo Comum celebrando a tua
        realeza — não a de um governante distante, mas a do Pastor que
        busca pessoalmente as perdidas, julga com justiça, e testemunha
        a verdade diante de qualquer poder humano. Ao longo destas
        semanas caminhamos por Samuel e Davi, Jó e Rute, cartas e
        parábolas. Hoje, diante do teu trono, reconheço: tu és Rei —
        não pela força, mas pelo amor que se faz serviço e verdade.
        Que o novo ano litúrgico me encontre mais disposto a seguir tua
        voz do que estava há um ano. Amém.`),
      },
      meditation: {
        prompt: t(`O ano litúrgico termina não com uma imagem de poder
        triunfante distante, mas com o Rei que busca as ovelhas
        perdidas e testemunha a verdade diante de Pilatos — a realeza
        de Cristo se define pelo serviço e pela verdade, não pela
        dominação.`),
        questions: [
          'Olhando para todo o Tempo Comum que passou, que tema você sente que Deus mais trabalhou em você?',
          'O que significa, pessoalmente, chamar Jesus de "Rei" — como isso muda a forma como você organiza sua vida?',
          'Como você quer entrar no Advento que se aproxima, carregando o que aprendeu neste ano litúrgico?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Do Bom Pastor ao Novo Ano Litúrgico',
          text: t(
            `Senhor Jesus, Alfa e Ômega, ao concluir este ciclo do Tempo Comum, agradeço por cada palavra, consolo e confronto recebidos. Recebe o meu louvor e conduz-me ao Advento sob o teu reinado de amor e verdade. Amém.`,
          ),
        },
        meditation: {
          prompt: t(
            `Cristo Rei fecha o ano litúrgico lembrando que o mesmo Pastor que nos guiou até aqui é o Senhor do tempo que virá.`,
          ),
          questions: [
            'Que aprendizado deste ano litúrgico você não quer esquecer ao entrar no Advento?',
            'Qual é a sua oração de entrega ao Rei Jesus para o próximo ciclo?',
          ],
        },
      },
    },
  },
];

const ordinaryB: Record<number, DevotionalSlot[]> = {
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

export default ordinaryB;
