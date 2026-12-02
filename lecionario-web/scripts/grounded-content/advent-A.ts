/**
 * Advento — Ciclo A — conteúdo ancorado no RCL (leituras reais).
 *
 * Mesmo padrão de scripts/grounded-content/ordinary-A.ts: cada semana
 * é um array de 7 DevotionalEntry, índice = date.getDay() (0 = domingo
 * … 6 = sábado). O Advento tem sempre exatamente 4 semanas fixas
 * (1-4), diferente do Tempo Comum — a primeira semana sempre começa
 * no domingo entre 27/nov e 3/dez, e a quarta sempre termina na
 * véspera do Natal ou perto dela. Escrito em 2026-08-18.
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

// Advento 1 — Isaías 2:1-5 · Salmo 122 · Romanos 13:11-14 · Mateus 24:36-44
const week1: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Subamos ao Monte do Senhor',
      text: t(`Senhor, Isaías vê um futuro em que "concorrerão a ele
        todas as nações" para aprender teus caminhos, e as espadas se
        transformam em relhas de arado. Neste início do Advento,
        desperta em mim o mesmo desejo dos povos daquela visão: subir
        ao teu monte, não por obrigação, mas por fome genuína de
        aprender contigo. Amém.`),
    },
    meditation: {
      prompt: t(`A visão de Isaías não é de fuga do mundo, mas de
        transformação dele — nações inteiras, não apenas indivíduos,
        convertendo instrumentos de guerra em instrumentos de
        sustento.`),
      questions: [
        'O que significaria, para você, "subir ao monte do Senhor" concretamente nesta primeira semana de Advento?',
        'Que "espada" — conflito, rivalidade, mágoa guardada — você poderia começar a transformar em algo construtivo?',
        'Como a esperança de paz entre nações se conecta com a paz que você busca nas suas próprias relações?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Nos Ensine os Seus Caminhos',
          text: t(`Senhor, em Isaías 2:3 os povos sobem ao teu monte
            com um propósito claro: "para que nos ensine os seus
            caminhos, e andemos nas suas veredas". Neste novo Advento,
            não quero apenas buscar alívio ou respostas rápidas; quero
            ser discípulo disposto a aprender teu modo de viver.
            Amém.`),
        },
        meditation: {
          prompt: t(`A peregrinação das nações em Isaías nasce da
            humildade de quem reconhece que precisa ser ensinado —
            "nos ensine os seus caminhos".`),
          questions: [
            'Em que área da sua vida você precisa mais de ensino paciente do que de soluções imediatas?',
            'Qual é a diferença entre admirar os caminhos de Deus e "andar nas suas veredas"?',
            'O que você quer aprender de Deus neste novo ciclo de Advento?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Andemos na Luz do Senhor',
      text: t(`Senhor, Isaías conclui seu convite com um chamado
        simples: "andemos na luz do Senhor." Não é visão distante
        reservada para o fim dos tempos — é caminho para hoje. Neste
        Advento, ajuda-me a andar concretamente nessa luz, não apenas
        esperar por ela. Amém.`),
    },
    meditation: {
      prompt: t(`O convite final de Isaías transforma uma visão
        cósmica e futura em instrução prática e presente: "andemos" —
        verbo de ação, não de espera passiva.`),
      questions: [
        'Como a expectativa da vinda de Cristo deveria mudar suas ações concretas hoje, não apenas seus sentimentos?',
        'O que significa "andar na luz" em contraste com apenas admirá-la de longe?',
        'Que passo prático você pode dar hoje que reflita essa luz?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Aprenderão Mais a Guerrear',
          text: t(`Senhor, Isaías 2:4 promete que "não levantará espada
            nação contra nação, nem aprenderão mais a guerrear". A paz
            do teu Reino exige desaprender hábitos antigos de ataque e
            defesa. Desarma hoje meu coração das reações defensivas e
            ensina-me a tua paz. Amém.`),
        },
        meditation: {
          prompt: t(`"Não aprenderão mais a guerrear" mostra que a
            violência e a hostilidade são aprendidas — e, pela graça de
            Deus, podem ser desaprendidas.`),
          questions: [
            'Que postura defensiva ou agressiva você aprendeu ao longo do tempo e precisa desaprender?',
            'Com quem você tem mantido uma "guerra fria" que precisa de um gesto de desarmamento?',
            'Como a promessa de paz de Isaías pode guiar suas palavras hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Orai pela Paz de Jerusalém',
      text: t(`Senhor, o salmista pede: "orai pela paz de Jerusalém;
        prosperem aqueles que te amam." Uma cidade concreta, não uma
        ideia abstrata, é objeto de oração intercessória. Ensina-me a
        orar assim — por lugares e pessoas específicas, não apenas por
        "o mundo" em termos genéricos. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo nomeia um lugar específico — Jerusalém — como
        objeto de oração concreta, um modelo de intercessão que vai
        além de generalidades piedosas.`),
      questions: [
        'Você tende a orar por "o mundo" de forma genérica, ou consegue nomear lugares e pessoas específicas?',
        'Que "Jerusalém" pessoal — um lugar, uma comunidade, uma família — precisa da sua oração concreta hoje?',
        'Como buscar o bem de um lugar (mesmo sem benefício pessoal direto) reflete o coração de Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Alegrei-me Quando Me Disseram',
          text: t(`Senhor, o Salmo 122:1 começa com entusiasmo:
            "Alegrei-me quando me disseram: Vamos à casa do Senhor."
            Às vezes a rotina transforma a adoração em peso ou
            obrigação. Restaura em mim a alegria simples de estar na
            tua presença e caminhar com o teu povo. Amém.`),
        },
        meditation: {
          prompt: t(`O peregrino do Salmo 122 não vai ao templo por
            dever frio, mas com alegria contagiante pelo encontro
            comunitário com Deus.`),
          questions: [
            'O que tem roubado a sua alegria na oração ou na vida comunitária ultimamente?',
            'Quando foi a última vez que você sentiu entusiasmo genuíno ao se aproximar de Deus?',
            'Como você pode cultivar um coração mais alegre nesta semana de Advento?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Já É Hora de Despertardes do Sono',
      text: t(`Senhor, Paulo escreve: "já é hora de despertardes do
        sono; porque a nossa salvação está agora mais perto de nós do
        que quando nos tornamos crentes." O tempo passa, e a
        proximidade da tua vinda deveria produzir urgência renovada,
        não familiaridade entorpecida. Desperta-me hoje. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo usa a passagem do tempo como argumento para
        urgência — quanto mais tempo passa desde a conversão, mais
        perto (não mais distante) está a salvação completa.`),
      questions: [
        'Você sente mais urgência espiritual agora do que quando começou sua caminhada de fé, ou menos?',
        'O que "despertar do sono" significaria concretamente na sua vida esta semana?',
        'Como a proximidade crescente da vinda de Cristo deveria mudar suas prioridades diárias?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Noite Vai Alta, o Dia Vem Chegando',
          text: t(`Senhor, Paulo lembra em Romanos 13:12: "A noite vai
            alta, e o dia vem chegando; deixemos, pois, as obras das
            trevas e vistamo-nos das armas da luz." Não estamos presos
            a uma noite sem fim; a aurora já desponta no horizonte.
            Dá-me coragem para viver como quem pertence ao dia que vem.
            Amém.`),
        },
        meditation: {
          prompt: t(`A metáfora de Paulo é de transição de turno: a
            noite está terminando e o dia está próximo, por isso já não
            faz sentido agir como quem vive no escuro.`),
          questions: [
            'Que "obras das trevas" — ressentimento, dissimulação, apatia — ainda sobrevivem na sua rotina?',
            'O que significa para você usar "as armas da luz" no dia a dia?',
            'Como a certeza de que "o dia vem chegando" renova sua esperança hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Revesti-vos do Senhor Jesus Cristo',
      text: t(`Senhor, Paulo instrui: "revesti-vos do Senhor Jesus
        Cristo; e não tenhais cuidado da carne em suas
        concupiscências." Não é apenas parar de fazer o mal, mas
        ativamente "vestir" algo novo — tua própria presença como
        proteção e identidade. Veste-me hoje dessa forma. Amém.`),
    },
    meditation: {
      prompt: t(`A metáfora de "vestir-se" de Cristo sugere identidade
        adotada deliberadamente, não apenas comportamento controlado —
        um revestimento ativo, não uma simples abstenção.`),
      questions: [
        'O que significa "vestir-se de Cristo" na prática, além de apenas evitar más ações?',
        'Que "roupa" você tem vestido em vez disso — hábitos, identidades — que precisa trocar?',
        'Como isso mudaria concretamente uma decisão que você enfrenta hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Andemos Dignamente, Como em Pleno Dia',
          text: t(`Senhor, em Romanos 13:13 somos chamados a andar
            "dignamente, como em pleno dia". Nada em mim precisa ficar
            escondido nas sombras quando vivo sob o teu olhar amoroso.
            Concede-me integridade entre o que sou em público e o que
            sou no secreto. Amém.`),
        },
        meditation: {
          prompt: t(`Viver "como em pleno dia" é viver sem vida dupla,
            com transparência e coerência diante de Deus e do próximo.`),
          questions: [
            'Existe alguma área da sua vida que você preferiria manter "na sombra" longe do olhar de Deus?',
            'O que mudaria hoje se você agisse em tudo "como em pleno dia"?',
            'Como a graça de Cristo te dá segurança para viver com transparência?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ninguém Sabe, Nem os Anjos',
      text: t(`Senhor Jesus, disseste que nem os anjos, nem tu mesmo em
        tua humanidade, sabiam "daquele dia e hora" — só o Pai. Há um
        limite legítimo ao conhecimento que posso ter sobre o futuro, e
        isso não é falta de fé, é honestidade. Ajuda-me a viver em paz
        com essa incerteza. Amém.`),
    },
    meditation: {
      prompt: t(`A admissão de Jesus sobre os limites do próprio
        conhecimento durante sua vida terrena é surpreendentemente
        honesta — não há vergonha nessa incerteza, apenas convite à
        confiança.`),
      questions: [
        'Você já se sentiu pressionado a ter certeza sobre coisas que, honestamente, não pode saber?',
        'Como viver bem com incerteza genuína, sem ansiedade nem falsa certeza?',
        'O que significa confiar no Pai precisamente onde o conhecimento humano — mesmo o de Jesus na carne — tinha limites?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vigiai, Pois Não Sabeis em Que Dia Vem',
          text: t(`Senhor Jesus, em Mateus 24:42 nos chamas à atenção
            constante: "Vigiai, pois, porque não sabeis em que dia vem
            o vosso Senhor." Vigiar não é viver em pânico, mas manter o
            coração desperto para reconhecer tua chegada no cotidiano.
            Guarda-me da sonolência espiritual hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A vigilância que Jesus pede não é paranoia com
            datas, mas prontidão amorosa de quem espera alguém querido.`),
          questions: [
            'Qual é a diferença entre vigiar com amor e viver em ansiedade pelo futuro?',
            'O que costuma adormecer sua atenção espiritual durante a semana?',
            'Como você pode praticar essa vigilância serena no trabalho ou em casa hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Numa Hora em Que Não Penseis',
      text: t(`Senhor, encerramos a primeira semana do Advento com tua
        instrução: "numa hora em que não penseis, virá o Filho do
        homem." Não é ameaça, mas convite à vigilância alegre — viver
        preparado, não ansioso. Que eu entre nesta segunda semana com
        esse tipo de prontidão serena. Amém.`),
    },
    meditation: {
      prompt: t(`A comparação com os dias de Noé — pessoas ocupadas
        com o cotidiano normal, não perversidade extrema — sugere que
        o perigo não é a maldade óbvia, mas a distração comum do dia a
        dia.`),
      questions: [
        'Esta primeira semana de Advento — do convite de Isaías à vigilância de Jesus — o que te ensinou sobre viver preparado sem viver ansioso?',
        'Que atividades "normais" do seu cotidiano poderiam, sem perceber, estar te distraindo do que realmente importa?',
        'Como você quer entrar na segunda semana do Advento, à luz do que refletiu esta semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Estai Vós Também Apercebidos',
          text: t(`Senhor Jesus, em Mateus 24:44 nos lembras: "Por isso,
            estai vós também apercebidos". Estar apercebido é ter a
            casa do coração em ordem, sem pendências de perdão ou amor
            adiado. Ajuda-me a entrar na próxima semana com o coração
            leve e pronto para ti. Amém.`),
        },
        meditation: {
          prompt: t(`Estar "apercebido" significa viver de tal modo que
            a chegada de Cristo não nos pegue no meio de algo que
            rejeitamos, mas em fidelidade cotidiana.`),
          questions: [
            'Há algum perdão ou gesto de amor que você tem adiado e que gostaria de resolver antes da próxima semana?',
            'O que significa para você estar com o coração "em ordem" neste Advento?',
            'Que atitude simples de prontidão você quer carregar para a segunda semana?',
          ],
        },
      },
    },
  },
];

// Advento 2 — Isaías 11:1-10 · Salmo 72:1-7, 18-19 · Romanos 15:4-13 · Mateus 3:1-12
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Um Rebento do Toco de Jessé',
      text: t(`Senhor, Isaías profetiza que "brotará um rebento do
        toco de Jessé" — vida nova brotando exatamente do que parecia
        morto e cortado. Onde em mim ou ao meu redor parece haver
        apenas "toco", sem esperança de renovação, planta ali a
        possibilidade de vida nova que só tu podes trazer. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem de um "toco" — não uma árvore saudável, mas
        o que resta depois de cortada — torna a promessa de brotamento
        ainda mais notável: vida emergindo precisamente de onde parecia
        impossível.`),
      questions: [
        'Que área da sua vida parece um "toco cortado", sem sinal de vida restante?',
        'Você já viu, na sua própria história, algo bom brotar de uma situação que parecia definitivamente encerrada?',
        'O que significaria confiar que Deus ainda pode fazer brotar algo novo, mesmo do que parece morto?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Repousará Sobre Ele o Espírito',
          text: t(`Senhor, em Isaías 11:2 lemos que sobre o Renovo
            "repousará o Espírito do Senhor, o Espírito de sabedoria e
            de entendimento". A força do Messias não vem de ambição
            humana, mas da plenitude do teu Espírito. Derrama sobre
            mim hoje essa mesma sabedoria e temor do Senhor. Amém.`),
        },
        meditation: {
          prompt: t(`O texto enumera sete dons do Espírito que repousam
            sobre o Rei prometido — sabedoria, entendimento, conselho,
            fortaleza, conhecimento e temor do Senhor.`),
          questions: [
            'De qual desses aspectos do Espírito (sabedoria, conselho, fortaleza, temor) você mais precisa hoje?',
            'Você tem buscado resolver seus desafios apenas com força própria ou pedindo o Espírito que repousou sobre Cristo?',
            'Como seria tomar uma decisão hoje guiado pelo "temor do Senhor" em vez de medo das pessoas?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Lobo Morará com o Cordeiro',
      text: t(`Senhor, a visão de Isaías inclui paz entre criaturas
        naturalmente inimigas: "morará o lobo com o cordeiro." É
        imagem de reconciliação tão completa que parece impossível —
        e exatamente por isso revela o alcance real da tua paz.
        Aplica essa reconciliação às minhas próprias inimizades. Amém.`),
    },
    meditation: {
      prompt: t(`A visão não elimina a diferença entre lobo e
        cordeiro — ela transforma a relação entre eles, de predação
        para convivência pacífica, sem que nenhum dos dois deixe de
        ser o que é.`),
      questions: [
        'Que relação em sua vida parece tão hostil quanto "lobo e cordeiro" — impossível de reconciliar?',
        'Como a visão de Isaías desafia a ideia de que certas inimizades são simplesmente permanentes?',
        'O que um pequeno passo em direção a essa reconciliação impossível poderia parecer, esta semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Terra Se Encherá do Conhecimento do Senhor',
          text: t(`Senhor, Isaías 11:9 promete que "a terra se encherá
            do conhecimento do Senhor, como as águas cobrem o mar".
            Essa promessa amplia meu horizonte para além dos meus
            pequenos círculos: tua glória alcançará cada canto da
            criação. Que eu viva hoje como sinal desse conhecimento.
            Amém.`),
        },
        meditation: {
          prompt: t(`"Como as águas cobrem o mar" é uma imagem de
            plenitude absoluta — não sobra espaço seco onde Deus não
            seja conhecido.`),
          questions: [
            'Onde ao seu redor o conhecimento de Deus ainda parece distante ou ausente?',
            'Como essa visão grandiosa de Isaías combate o desânimo diante das notícias do mundo?',
            'De que maneira simples você pode tornar o caráter de Deus mais visível hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Julgue Ele os Aflitos com Justiça',
      text: t(`Senhor, o salmista ora por um rei que "julgue os
        aflitos do povo, salve os filhos do necessitado, e esmague o
        opressor." Um retrato de liderança que existe especificamente
        para proteger os vulneráveis. Que eu reconheça e sirva essa
        mesma prioridade, em qualquer forma de influência que eu
        tenha. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo define a justiça de um bom governante
        especificamente pela forma como trata "os aflitos" e "os
        necessitados" — não por sucesso genérico, mas por proteção
        concreta dos vulneráveis.`),
      questions: [
        'Como você mede boa liderança — por resultados gerais ou por como os mais vulneráveis são tratados?',
        'Que forma de influência (mesmo pequena) você tem, e como ela poderia proteger melhor quem é mais frágil ao seu redor?',
        'O que significaria pedir a Deus, concretamente, por líderes que priorizem os aflitos?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nos Seus Dias Florescerá o Justo',
          text: t(`Senhor, o Salmo 72:7 canta: "Nos seus dias florescerá
            o justo, e abundância de paz haverá até que não haja mais
            lua." Sob o governo de Cristo, a retidão não é sufocada,
            mas floresce com paz duradoura. Planta tua paz no meu
            coração inquieto hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A paz do Salmo 72 não é frágil nem passageira; ela
            dura "até que não haja mais lua", enraizada na justiça do
            Rei.`),
          questions: [
            'O que tem impedido a paz de florescer na sua rotina ultimamente?',
            'Como você pode cultivar justiça e paz juntas em casa ou no trabalho hoje?',
            'O que significa para você confiar na duração eterna do Reino de Cristo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Deus de Esperança Vos Encha de Todo Gozo',
      text: t(`Senhor, Paulo ora: "o Deus de esperança vos encha de
        todo o gozo e paz na vossa fé, para que abundeis na esperança
        pelo poder do Espírito Santo." A esperança genuína produz gozo
        e paz reais, não apenas resistência estoica. Enche-me dessa
        esperança concreta hoje. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo conecta esperança diretamente com "gozo e
        paz" experimentados agora, não apenas com uma promessa
        abstrata para o futuro distante.`),
      questions: [
        'Sua esperança em Deus produz gozo e paz reais no presente, ou permanece apenas ideia teórica sobre o futuro?',
        'O que significa que essa esperança "abunda" pelo poder do Espírito, não pelo próprio esforço de otimismo?',
        'Que área da sua vida precisa mais dessa esperança concreta hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Acolhei-vos Uns aos Outros Como Cristo Vos Acolheu',
          text: t(`Senhor, em Romanos 15:7 Paulo ordena: "Portanto,
            acolhei-vos uns aos outros, como também Cristo nos acolheu
            para glória de Deus." Fui recebido por ti sem merecer; agora
            sou chamado a abrir espaço para quem é diferente de mim.
            Alarga meu coração para acolher hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O critério da hospitalidade cristã em Romanos 15 é
            a medida da graça que recebemos: "como também Cristo nos
            acolheu".`),
          questions: [
            'Quem você tem tido dificuldade de acolher por diferenças de opinião, jeito ou história?',
            'Como lembrar do modo como Cristo te acolheu muda sua postura diante dessa pessoa?',
            'Que gesto concreto de acolhimento você pode praticar esta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Voz do Que Clama no Deserto',
      text: t(`Senhor, João Batista apareceu "pregando no deserto",
        cumprindo a palavra: "voz do que clama no deserto: preparai o
        caminho do Senhor." Às vezes tua mensagem mais importante vem
        de lugares e pessoas inesperadas, fora dos centros de poder.
        Ajuda-me a reconhecer tua voz onde quer que ela apareça. Amém.`),
    },
    meditation: {
      prompt: t(`João não prega no templo ou na capital, mas no
        deserto — geograficamente e socialmente à margem — e ainda
        assim sua mensagem alcança "toda a Judéia".`),
      questions: [
        'Você tende a esperar que a verdade venha de lugares "importantes" e reconhecidos?',
        'Já reconheceu a voz de Deus vindo de um lugar ou pessoa inesperada?',
        'Que "deserto" — lugar marginal, esquecido — poderia estar guardando uma mensagem importante que você ainda não ouviu?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Endireitai as Suas Veredas',
          text: t(`Senhor, o chamado de João Batista em Mateus 3:3 é
            direto: "Preparai o caminho do Senhor, endireitai as suas
            veredas." Há curvas, atalhos e desvios no meu coração que
            precisam ser acertados para que tu passes livremente.
            Endireita minhas veredas neste Advento. Amém.`),
        },
        meditation: {
          prompt: t(`Preparar o caminho do Rei exigia nivelar estradas
            tortuosas; no coração humano, significa remover obstáculos
            ao senhorio de Cristo.`),
          questions: [
            'Que "atalho" ou desvio moral você tem tolerado na sua vida?',
            'O que precisa ser endireitado nas suas prioridades antes do Natal?',
            'Como você pode dar um passo honesto de arrependimento hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Produzi Frutos Dignos de Arrependimento',
      text: t(`Senhor, João confrontou fariseus e saduceus: "produzi,
        pois, frutos dignos de arrependimento" — não bastava a
        identidade religiosa herdada ("temos por pai a Abraão"), era
        preciso transformação visível. Examina se minha própria fé
        produz fruto real, não apenas identidade confortável. Amém.`),
    },
    meditation: {
      prompt: t(`João rejeita explicitamente a segurança baseada em
        herança religiosa — "Deus pode suscitar filhos a Abraão" até
        de pedras — insistindo que fruto real, não linhagem, é o que
        importa.`),
      questions: [
        'Você já se apoiou em identidade religiosa herdada (família, tradição) em vez de transformação pessoal genuína?',
        'Que "fruto digno de arrependimento" você poderia apontar na sua própria vida recente?',
        'O que significaria examinar sua fé pelos frutos que ela produz, não apenas pela identidade que ela confere?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Arrependei-vos, Porque É Chegado o Reino',
          text: t(`Senhor, a pregação de João em Mateus 3:2 une
            urgência e graça: "Arrependei-vos, porque é chegado o
            Reino dos céus." O arrependimento não é castigo, mas a
            porta de entrada para um Reino que já está batendo à porta.
            Dá-me alegria em mudar de direção quando me chamas. Amém.`),
        },
        meditation: {
          prompt: t(`Em Mateus, o arrependimento vem depois da boa
            notícia: "é chegado o Reino" — mudamos de mente porque Deus
            já se aproximou.`),
          questions: [
            'Você encara o arrependimento como peso ou como alívio de voltar para casa?',
            'Em que área específica você sente que Deus está te convidando a mudar de direção?',
            'Como a proximidade do Reino te encoraja a não adiar essa mudança?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ele Vos Batizará no Espírito Santo e em Fogo',
      text: t(`Senhor, encerramos esta semana com a promessa de João:
        "aquele que vem após mim... ele vos batizará no Espírito
        Santo, e em fogo." Não é apenas purificação suave, mas
        transformação intensa. Que eu não tema o fogo purificador que
        talvez ainda precise passar antes do Natal chegar. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem do fogo, junto com o Espírito Santo, sugere
        que a preparação genuína para receber Cristo não é apenas
        conforto, mas também purificação real, às vezes desconfortável.`),
      questions: [
        'Esta segunda semana de Advento — do rebento de Jessé ao fogo purificador de João — o que te ensinou sobre o tipo de preparação que Deus pede?',
        'Que "fogo" purificador você suspeita que ainda precisa passar antes de estar genuinamente pronto para o Natal?',
        'Como você quer entrar na terceira semana, à luz dessa reflexão?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Sou Digno de Levar as Suas Alparcas',
          text: t(`Senhor, João reconhece sua pequenez diante de ti em
            Mateus 3:11: "aquele que vem após mim é mais poderoso do
            que eu; não sou digno de levar as suas alparcas". Diante
            da tua grandeza, toda vaidade humana se cala. Ensina-me
            a humildade alegre de apontar sempre para ti. Amém.`),
        },
        meditation: {
          prompt: t(`A grandeza de João Batista está justamente em
            saber quem ele não é — ele é a voz, não o Verbo; o
            precursor, não o Rei.`),
          questions: [
            'Onde você tem buscado reconhecimento que pertence somente a Cristo?',
            'Como a humildade de João traz liberdade para servir sem competir?',
            'Com que postura de serviço você quer entrar na terceira semana do Advento?',
          ],
        },
      },
    },
  },
];

// Advento 3 — Isaías 35:1-10 · Salmo 146:5-10 · Tiago 5:7-10 · Mateus 11:2-11
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'O Deserto Exultará e Florescerá',
      text: t(`Senhor, Isaías promete que "o deserto e a terra sedenta
        se regozijarão... florescerá abundantemente." Neste Domingo
        Gaudete, celebro que tua promessa de alegria alcança
        precisamente os lugares mais áridos e desesperançados. Faze
        florescer o que em mim está seco. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa é dirigida especificamente ao "deserto" —
        não a um jardim já florido — a alegria de Isaías é sobre
        transformação radical do que era estéril, não manutenção do
        que já era bom.`),
      questions: [
        'Que área da sua vida você descreveria hoje como "deserto" — seca, sem sinal de vida?',
        'Você consegue acreditar genuinamente que essa área específica pode florescer, não apenas sobreviver?',
        'O que significaria celebrar essa promessa hoje, no meio do Domingo Gaudete, mesmo antes de ver a mudança completa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Que o Vosso Deus Vem',
          text: t(`Senhor, em Isaías 35:4 a mensagem para os temerosos é
            clara: "Eis que o vosso Deus vem... ele virá, e vos
            salvará." Nossa alegria no Domingo Gaudete não nasce de
            otimismo forçado, mas da certeza de que tu mesmo vens ao
            nosso encontro. Renova hoje a minha esperança. Amém.`),
        },
        meditation: {
          prompt: t(`A alegria do Advento tem um fundamento objetivo:
            não somos nós que subimos até Deus, é "o vosso Deus" quem
            vem até nós para salvar.`),
          questions: [
            'Onde você tem tentado fabricar alegria por conta própria em vez de recebê-la da vinda de Deus?',
            'Qual medo atual perde força quando você lembra que "o vosso Deus vem"?',
            'Como você pode celebrar a proximidade de Cristo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Fortalecei as Mãos Fracas',
      text: t(`Senhor, Isaías instrui: "fortalecei as mãos fracas, e
        firmai os joelhos trementes... sede fortes, não temais." Há
        trabalho ativo de encorajamento mútuo esperado da comunidade,
        não apenas espera passiva pela tua intervenção. Usa-me para
        fortalecer alguém que está fraco hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução é dirigida à comunidade, não a Deus —
        somos chamados a participar ativamente do fortalecimento
        mútuo, não apenas esperar que Deus faça tudo sozinho.`),
      questions: [
        'Quem ao seu redor tem "mãos fracas" ou "joelhos trementes" e precisa do seu encorajamento concreto hoje?',
        'Você já recebeu esse tipo de fortalecimento de outra pessoa num momento de fraqueza?',
        'O que significaria, praticamente, "fortalecer" alguém — palavras, presença, ação?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fugirão a Tristeza e o Gemido',
          text: t(`Senhor, Isaías 35:10 anuncia que os resgatados
            entrarão em Sião com júbilo, "e fugirão deles a tristeza e
            o gemido". Nem toda lágrima é enxugada hoje, mas o destino
            final já está garantido pela tua promessa. Sustenta-me com
            essa certeza quando o dia parecer pesado. Amém.`),
        },
        meditation: {
          prompt: t(`A esperança cristã não nega a tristeza presente,
            mas afirma que ela tem prazo de validade diante da alegria
            eterna que Deus prepara.`),
          questions: [
            'Que tristeza ou gemido você tem carregado em silêncio ultimamente?',
            'Como saber que a tristeza "fugirá" no futuro te ajuda a atravessar o presente?',
            'Quem precisa ouvir hoje uma palavra dessa esperança firme?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Senhor Solta os Encarcerados',
      text: t(`Senhor, o salmista celebra que "o Senhor solta os
        encarcerados; o Senhor abre os olhos aos cegos; o Senhor
        levanta os abatidos." Uma lista de libertações concretas, não
        promessas vagas. Que categoria dessas descreve minha própria
        necessidade hoje? Vem libertar-me também. Amém.`),
    },
    meditation: {
      prompt: t(`Cada verbo do salmo descreve uma ação específica e
        concreta — soltar, abrir, levantar — não generalidades sobre
        "ajudar" ou "abençoar".`),
      questions: [
        'De que "prisão" — literal ou figurada — você precisa ser solto hoje?',
        'Que "cegueira" você reconhece em si mesmo que precisa que Deus abra?',
        'Você está mais abatido ou mais capaz de levantar outros nesta estação da sua vida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Bem-Aventurado Quem Tem por Socorro o Deus de Jacó',
          text: t(`Senhor, o Salmo 146:5 declara: "Bem-aventurado
            aquele que tem o Deus de Jacó por seu auxílio, e cuja
            esperança está posta no Senhor seu Deus." Não coloco minha
            segurança em príncipes nem em recursos passageiros, mas em
            ti, que permaneces fiel para sempre. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 146 contrasta a fragilidade dos poderes
            humanos com a fidelidade eterna do Deus que fez os céus e
            a terra.`),
          questions: [
            'Em que "auxílio" humano ou material você tem confiado mais do que deveria?',
            'O que significa na prática colocar sua esperança no Deus de Jacó hoje?',
            'Que paz surge quando você transfere sua confiança do passageiro para o eterno?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Sede Vós Também Pacientes',
      text: t(`Senhor, Tiago compara a paciência cristã à do lavrador
        que "espera o precioso fruto da terra, aguardando-o com
        paciência." Não é passividade vazia, mas expectativa ativa e
        confiante enquanto o fruto amadurece no tempo certo. Ensina-me
        essa paciência agrícola diante do que ainda espero de ti. Amém.`),
    },
    meditation: {
      prompt: t(`A metáfora agrícola sugere paciência informada — o
        lavrador sabe que o fruto virá, e trabalha enquanto espera, em
        vez de exigir colheita antes do tempo.`),
      questions: [
        'Que "fruto" você está esperando que ainda não amadureceu completamente?',
        'Como distinguir entre paciência ativa (trabalhando enquanto espera) e resignação passiva?',
        'O que você pode fazer, enquanto espera, que prepare o terreno para o que ainda está por vir?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Vos Queixeis Uns Contra os Outros',
          text: t(`Senhor, Tiago 5:9 adverte: "Irmãos, não vos queixeis
            uns contra os outros, para que não sejais condenados; eis
            que o juiz está à porta." Quando a espera aperta, minha
            impaciência costuma virar murmuração contra quem está perto.
            Guarda minha língua e meu coração na paciência fraterna.
            Amém.`),
        },
        meditation: {
          prompt: t(`Tiago liga diretamente a impaciência com a vinda de
            Cristo à tendência de descontar a frustração nos irmãos
            através de queixas.`),
          questions: [
            'Quando você está cansado de esperar, costuma descontar sua impaciência nas pessoas próximas?',
            'Que queixa contra alguém você precisa entregar a Deus hoje?',
            'Como a proximidade do Juiz que está à porta transforma seu modo de tratar os irmãos?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'És Tu Aquele Que Havia de Vir?',
      text: t(`Senhor Jesus, João Batista, no cárcere, mandou
        perguntar: "és tu aquele que havia de vir, ou havemos de
        esperar outro?" Mesmo o maior profeta teve momentos de dúvida
        genuína. Que eu não me envergonhe das minhas próprias
        perguntas honestas sobre quem és, especialmente nos momentos
        difíceis. Amém.`),
    },
    meditation: {
      prompt: t(`A dúvida vem do próprio João Batista — a mesma
        pessoa que já havia identificado Jesus como o Cordeiro de
        Deus — mostrando que dúvida genuína pode coexistir com fé
        real, especialmente sob pressão.`),
      questions: [
        'Você já teve, como João, uma dúvida genuína sobre Jesus mesmo depois de já ter experimentado sua presença?',
        'O que essa pergunta honesta, vinda de dentro do cárcere, ensina sobre trazer dúvidas reais a Deus?',
        'Como Jesus responde à dúvida de João — com evidência concreta, não com repreensão — muda sua forma de trazer suas próprias dúvidas?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quando João Ouviu no Cárcere',
          text: t(`Senhor Jesus, João enviou seus discípulos a partir
            do cárcere porque o que ele ouvia sobre ti não combinava
            com o que esperava (Mateus 11:2). Mesmo preso e confuso,
            ele não rompeu contigo — foi perguntar diretamente a ti.
            Ensina-me a levar minhas perplexidades até ti, em vez de me
            afastar. Amém.`),
        },
        meditation: {
          prompt: t(`O gesto de João no cárcere é um modelo de fé
            madura: na crise, ele não finge certeza nem abandona Jesus,
            mas manda perguntar.`),
          questions: [
            'Quando Deus não age como você esperava, você se aproxima para perguntar ou se afasta em silêncio?',
            'Qual expectativa frustrada sobre Deus você precisa conversar honestamente com ele hoje?',
            'Como a paciência de Jesus com João te encoraja a ser sincero na oração?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Os Cegos Vêem, os Coxos Andam',
      text: t(`Senhor Jesus, respondeste à dúvida de João não com
        argumento teórico, mas com evidência concreta: "os cegos
        vêem... os pobres é anunciado o evangelho." Tua identidade se
        prova por ação real, visível. Que eu busque essa mesma
        evidência concreta na minha própria experiência de fé. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus responde citando ação observável, não
        afirmação de identidade — deixando que a evidência concreta
        fale por si mesma, convidando João a tirar suas próprias
        conclusões.`),
      questions: [
        'Que evidência concreta da presença de Jesus você pode observar na sua própria vida, não apenas crença abstrata?',
        'Como comunicar sua fé através de ação visível, não apenas afirmação verbal?',
        'O que significaria buscar mais essa evidência prática quando a dúvida aparecer?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aos Pobres É Anunciado o Evangelho',
          text: t(`Senhor Jesus, no clímax da tua resposta a João em
            Mateus 11:5, colocas como sinal messiânico: "aos pobres é
            anunciado o evangelho". Teu Reino não é privilégio de quem
            tem status, mas boa nova para os pequenos. Mantém meu
            coração humilde e atento aos que o mundo ignora. Amém.`),
        },
        meditation: {
          prompt: t(`Entre milagres físicos, Jesus destaca a pregação do
            evangelho aos pobres como prova decisiva de que o Reino
            chegou.`),
          questions: [
            'Por que a boa notícia aos pobres é um sinal tão central do Reino de Deus?',
            'Como você tem tratado as pessoas sem status ou influência ao seu redor?',
            'Em que sentido você mesmo precisa se reconhecer pobre diante de Deus para ouvir o evangelho hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Bem-Aventurado o Que Não Se Escandalizar de Mim',
      text: t(`Senhor, encerramos esta semana com tua bênção
        condicional: "bem-aventurado é aquele que não se escandalizar
        de mim." Há algo em ti — talvez tua humildade, teu caminho
        pela cruz — que ainda hoje escandaliza expectativas. Que eu
        não me escandalize do Messias real, em vez do que eu
        preferiria que fosses. Amém.`),
    },
    meditation: {
      prompt: t(`A bênção reconhece implicitamente que Jesus poderia
        "escandalizar" — ele não corresponde perfeitamente às
        expectativas messiânicas de João nem às nossas próprias,
        ainda hoje.`),
      questions: [
        'Esta semana — da alegria do deserto florescendo à pergunta honesta de João — o que te ensinou sobre esperar por um Messias real, não idealizado?',
        'Existe algo sobre Jesus — seus ensinos, seu caminho — que ainda genuinamente te desafia ou "escandaliza"?',
        'O que significaria receber a Cristo real, não uma versão editada segundo suas próprias expectativas, nesta última semana antes do Natal?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Houve Maior do Que João Batista',
          text: t(`Senhor Jesus, depois que os mensageiros partiram,
            honraste João diante da multidão dizendo que "entre os que
            de mulher têm nascido não apareceu alguém maior do que
            João Batista" (Mateus 11:11). Tu não nos defines pelos
            nossos momentos de dúvida. Dá-me descanso nessa tua
            fidelidade ao entrarmos na última semana do Advento. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus elogia João justamente após João ter
            expressado sua dúvida — mostrando que a dúvida honesta não
            anula uma vida inteira de fidelidade.`),
          questions: [
            'Como te consola saber que Jesus não descarta seus servos quando passam por dúvidas no cárcere?',
            'Que momento de fraqueza recente tem feito você duvidar do seu valor diante de Deus?',
            'Com que confiança renovada você quer entrar na quarta semana do Advento?',
          ],
        },
      },
    },
  },
];

// Advento 4 — Isaías 7:10-16 · Salmo 80:1-7, 17-19 · Romanos 1:1-7 · Mateus 1:18-25
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Pede para Ti um Sinal',
      text: t(`Senhor, ofereceste a Acaz um sinal — "pede-o ou em
        baixo nas profundezas ou em cima nas alturas" — e ele recusou,
        disfarçando covardia de piedade: "não porei à prova o
        Senhor." Ajuda-me a não confundir minha própria hesitação de
        fé com humildade espiritual. Amém.`),
    },
    meditation: {
      prompt: t(`A recusa de Acaz soa piedosa ("não porei à prova o
        Senhor"), mas Isaías a interpreta como desobediência
        disfarçada — Deus havia genuinamente oferecido o sinal, e
        recusá-lo não era virtude.`),
      questions: [
        'Você já disfarçou hesitação ou medo de piedade, recusando um convite genuíno de Deus?',
        'Como distinguir humildade genuína de covardia espiritual disfarçada?',
        'Que "sinal" Deus pode estar oferecendo que você tem relutado em pedir ou receber?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porventura É Pouco Enfadardes os Homens?',
          text: t(`Senhor, diante da falsa piedade de Acaz, Isaías 7:13
            responde com firmeza: "Porventura é pouco enfadardes os
            homens, senão que também enfadareis ao meu Deus?" Quando
            recuso confiar na tua palavra, não é neutralidade — é
            resistência ao teu cuidado. Dá-me coragem para responder ao
            teu convite com fé simples. Amém.`),
        },
        meditation: {
          prompt: t(`Isaías expõe que a recusa de Acaz em pedir um sinal
            não era respeito por Deus, mas teimosia política de quem já
            tinha escolhido confiar em outros aliados.`),
          questions: [
            'Em que situação você já tinha decidido seu próprio plano antes mesmo de orar?',
            'Por que às vezes preferimos não pedir direção clara a Deus?',
            'Que passo de confiança simples Deus está te pedindo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Emanuel, Deus Conosco',
      text: t(`Senhor, apesar da recusa de Acaz, deste o sinal de
        qualquer forma: "uma virgem conceberá, e dará à luz um filho,
        e será o seu nome Emanuel" — Deus conosco. Tua promessa não
        depende da minha disposição de recebê-la corretamente. Que eu
        me maraville novamente com essa proximidade nesta última
        semana de Advento. Amém.`),
    },
    meditation: {
      prompt: t(`O sinal é dado apesar da falta de fé de Acaz — a
        graça de Deus opera mesmo quando a resposta humana é
        inadequada ou hesitante.`),
      questions: [
        'Como o nome "Emanuel" — Deus conosco — muda sua percepção da proximidade de Deus na sua vida cotidiana?',
        'Você vive mais consciente de um Deus distante ou de um Deus genuinamente "conosco"?',
        'O que significaria viver esta semana com essa consciência renovada de proximidade divina?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Próprio Senhor Vos Dará um Sinal',
          text: t(`Senhor, em Isaías 7:14, mesmo quando o rei se recusa
            a pedir, tu declaras: "Portanto o mesmo Senhor vos dará um
            sinal." Tua fidelidade não fica refém da nossa pequenez.
            Agradeço porque tu mesmo tomas a iniciativa de vir ao nosso
            encontro neste Natal. Amém.`),
        },
        meditation: {
          prompt: t(`A iniciativa divina em Isaías 7:14 antecipa a
            encarnação: Deus não espera que sejamos perfeitos para
            enviar o Salvador.`),
          questions: [
            'Onde você tem sentido que sua falta de fé poderia afastar Deus de você?',
            'Como a iniciativa gratuita de Deus em Isaías 7:14 renova sua confiança?',
            'De que maneira você pode agradecer hoje pela fidelidade de Deus que precede a sua?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Faze Resplandecer o Teu Rosto',
      text: t(`Senhor, o salmista repete três vezes: "faze resplandecer
        o teu rosto, para que sejamos salvos." Um refrão de súplica
        insistente por presença renovada. Nesta última semana antes
        do Natal, faz resplandecer teu rosto sobre mim de forma
        renovada. Amém.`),
    },
    meditation: {
      prompt: t(`A repetição do refrão sugere súplica persistente,
        não resignação — o salmista continua pedindo a mesma coisa,
        confiando que a repetição não diminui, mas intensifica, a
        oração.`),
      questions: [
        'Existe uma súplica que você tem repetido, sem se envergonhar da repetição?',
        'O que significa "o rosto de Deus resplandecer" sobre você — como isso mudaria seu dia hoje?',
        'Como a persistência dessa oração, repetida três vezes no salmo, encoraja sua própria persistência?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Restaura-nos, ó Deus dos Exércitos',
          text: t(`Senhor, no Salmo 80:7 o povo clama: "Restaura-nos, ó
            Deus dos Exércitos." Não pedimos apenas alívio passageiro,
            mas restauração profunda do que se quebrou em nós. Restaura
            hoje minha comunhão contigo e com os que amo. Amém.`),
        },
        meditation: {
          prompt: t(`"Restaura-nos" aponta para um retorno ao estado
            original de comunhão e vida — algo que só Deus pode operar
            de dentro para fora.`),
          questions: [
            'O que em você precisa de restauração profunda antes deste Natal?',
            'Você tem pedido apenas soluções externas ou também restauração interior?',
            'Como você pode abrir espaço hoje para que Deus restaure seu coração?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Separado para o Evangelho de Deus',
      text: t(`Senhor, Paulo se descreve como "separado para o
        evangelho de Deus" — um chamado específico, não genérico.
        Nesta véspera do Natal, ajuda-me a reconhecer meu próprio
        chamado específico, do jeito que Paulo reconheceu o dele.
        Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não se descreve apenas como "cristão" em
        termos gerais, mas "separado" para uma missão específica —
        um chamado particular dentro do chamado geral à fé.`),
      questions: [
        'Você já refletiu sobre seu próprio chamado específico, além da identidade geral de "cristão"?',
        'O que significaria ser "separado" para algo específico que só você pode fazer da forma que você faz?',
        'Como essa reflexão se conecta com a proximidade do Natal, celebração do chamado específico de Jesus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Graça e Paz da Parte de Deus Nosso Pai',
          text: t(`Senhor, em Romanos 1:7 Paulo saúda os cristãos de
            Roma como "amados de Deus, chamados para ser santos: graça
            a vós e paz". Antes de qualquer tarefa, sou lembrado de
            que sou amado e chamado por ti. Que essa graça e paz
            acalmem meu coração nesta reta final do Advento. Amém.`),
        },
        meditation: {
          prompt: t(`Em Paulo, "amados de Deus" vem antes de "chamados
            para ser santos": nossa identidade nasce do amor divino, não
            do nosso desempenho.`),
          questions: [
            'Você tem vivido mais a partir da certeza de ser "amado de Deus" ou da pressão para provar valor?',
            'Como receber "graça e paz" hoje mudaria o ritmo da sua semana?',
            'Para quem você pode transmitir essa mesma paz hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'José Era Justo',
      text: t(`Senhor, José, diante de uma situação que o feriria
        publicamente, escolheu misericórdia: sendo "justo, e não a
        queria infamar, intentou deixá-la secretamente." Sua justiça
        se expressava em compaixão, não em vingança legal. Ensina-me
        esse tipo de justiça generosa diante das minhas próprias
        decepções. Amém.`),
    },
    meditation: {
      prompt: t(`A "justiça" de José, segundo os padrões da época,
        lhe daria direito a expor Maria publicamente — ele escolhe,
        em vez disso, o caminho mais gentil disponível, mesmo antes de
        receber a revelação angelical.`),
      questions: [
        'Diante de uma decepção ou traição percebida, você tende para vingança legal (mesmo que "justificada") ou misericórdia?',
        'Como José combina integridade pessoal ("justo") com compaixão prática, sem contradição?',
        'Que situação atual pede de você esse tipo de justiça generosa, antes mesmo de ter clareza completa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Temas Receber a Maria',
          text: t(`Senhor, o anjo tranquiliza José em Mateus 1:20:
            "José, filho de Davi, não temas receber a Maria, tua
            mulher, pois o que nela se gerou é do Espírito Santo."
            Quando teus planos desorganizam os meus, o medo tenta me
            paralisar. Dá-me coragem para acolher o que tu estás
            gerando, mesmo sem entender tudo. Amém.`),
        },
        meditation: {
          prompt: t(`"Não temas" é a primeira palavra do anjo a José —
            Deus reconhece o peso real da decisão, mas oferece sua
            presença para vencer o medo.`),
          questions: [
            'Que plano seu foi interrompido por algo que Deus pode estar usando para um bem maior?',
            'Onde o medo tem impedido você de acolher uma nova etapa?',
            'Como a palavra "não temas" te alcança hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Fez Como o Anjo do Senhor Lhe Ordenara',
      text: t(`Senhor, depois do sonho revelador, José simplesmente
        "fez como o anjo do Senhor lhe ordenara" — obediência
        imediata e completa, sem registro de mais protesto ou dúvida.
        Concede-me essa mesma disposição de agir rapidamente quando
        reconheço claramente tua vontade. Amém.`),
    },
    meditation: {
      prompt: t(`O texto não registra nenhuma hesitação adicional de
        José depois do sonho — a obediência é imediata, apesar do
        custo social e pessoal envolvido em recebê-la publicamente.`),
      questions: [
        'Existe alguma instrução clara de Deus que você já recebeu, mas ainda hesita em cumprir completamente?',
        'O que ajudaria você a agir com a mesma prontidão de José, uma vez reconhecida a vontade de Deus?',
        'Como a disposição silenciosa de José — sem drama nem resistência registrada — desafia sua própria forma de responder a Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Despertando José do Sono',
          text: t(`Senhor, em Mateus 1:24 lemos que "despertando José do
            sono, fez como o anjo do Senhor lhe ordenara". A fé de José
            não ficou presa ao sonho da noite; ela se traduziu em
            ação concreta ao amanhecer. Que eu leve minhas orações da
            manhã para as decisões práticas do dia. Amém.`),
        },
        meditation: {
          prompt: t(`O despertar de José marca a passagem da revelação
            para a obediência cotidiana — sem esperar condições ideais.`),
          questions: [
            'O que você ouviu de Deus em oração recentemente que ainda não colocou em prática?',
            'Qual é o próximo passo concreto que você pode dar ao "despertar" hoje?',
            'Como a obediência silenciosa de José te inspira nesta véspera de Natal?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Chamarás o Seu Nome Jesus',
      text: t(`Senhor, encerramos o Advento com o anjo instruindo José:
        "chamarás o seu nome Jesus; porque ele salvará o seu povo dos
        seus pecados." Todo este tempo de espera converge nesse nome
        e nesse propósito específico. Que eu entre no Natal lembrando
        exatamente o que — e quem — estou celebrando. Amém.`),
    },
    meditation: {
      prompt: t(`O nome "Jesus" (Yeshua, "o Senhor salva") já contém,
        em si mesmo, o propósito completo da encarnação — não é nome
        arbitrário, mas declaração teológica desde o primeiro momento.`),
      questions: [
        'Todo este Advento — de "Emanuel" a "Jesus" — o que você quer levar para a celebração do Natal que se aproxima?',
        'O que significa, pessoalmente, que Jesus veio especificamente para "salvar do pecado", não apenas para inspirar ou ensinar?',
        'Como você quer entrar no Natal, à luz de tudo que refletiu neste Advento?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ele Salvará o Seu Povo dos Seus Pecados',
          text: t(`Senhor Jesus, no último dia do Advento, descanso na
            promessa de Mateus 1:21: "ele salvará o seu povo dos seus
            pecados". Não vens apenas para enfeitar o fim do ano, mas
            para me libertar do que me afasta de ti. Entra hoje na
            minha casa e no meu coração como Salvador. Amém.`),
        },
        meditation: {
          prompt: t(`A promessa central do Natal é libertação: Jesus não
            vem exigir perfeição prévia, mas salvar o seu povo dos seus
            pecados.`),
          questions: [
            'De que peso ou culpa você precisa ser salvo neste Natal?',
            'Como a certeza de que Jesus veio para salvar — e não para condenar — muda sua entrada nas festas?',
            'Com que palavra de gratidão você quer receber o Salvador hoje?',
          ],
        },
      },
    },
  },
];

const adventA: Record<number, DevotionalSlot[]> = {
  1: week1,
  2: week2,
  3: week3,
  4: week4,
};

export default adventA;
