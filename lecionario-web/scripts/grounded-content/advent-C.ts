/**
 * Advento — Ciclo C — conteúdo ancorado no RCL (leituras reais).
 *
 * Mesmo padrão de advent-A.ts. Escrito em 2026-08-18.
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

// Advento 1 — Jeremias 33:14-16 · Salmo 25:1-10 · 1 Tessalonicenses 3:9-13 · Lucas 21:25-36
const week1: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Cumprirei a Boa Palavra',
      text: t(`Senhor, através de Jeremias prometes: "eis que vêm os
        dias... em que cumprirei a boa palavra que falei." Uma
        promessa antiga, ainda pendente, mas certa. Neste início do
        Advento, renova em mim a confiança de que tuas promessas mais
        antigas ainda estão a caminho de se cumprir. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa vem num momento de crise nacional para
        Judá — Jeremias profetiza restauração precisamente quando as
        circunstâncias pareciam mais desesperadoras.`),
      questions: [
        'Que promessa antiga de Deus você ainda espera ver cumprida?',
        'Como manter confiança numa promessa quando as circunstâncias parecem apontar na direção oposta?',
        'O que significaria renovar essa esperança especificamente neste início do Advento?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Farei Brotar a Davi um Renovo de Justiça',
          text: t(`Senhor, em Jeremias 33:15 prometes: "Naqueles dias e
            naquele tempo farei brotar a Davi um renovo de justiça, e
            ele fará juízo e justiça na terra." Mesmo quando tudo
            parece estéril ao redor, tua fidelidade faz brotar vida e
            justiça. Planta essa esperança no meu coração hoje. Amém.`),
        },
        meditation: {
          prompt: t(`"Fazer brotar" indica vida nova que emerge de uma
            raiz aparentemente seca — a iniciativa é inteiramente de
            Deus.`),
          questions: [
            'Onde você precisa ver um "renovo" de Deus brotando na sua vida ou família?',
            'Como você pode cooperar com a justiça de Deus nas pequenas decisões de hoje?',
            'O que fortalece sua esperança quando os frutos ainda não estão visíveis?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Senhor É Nossa Justiça',
      text: t(`Senhor, o nome prometido para o Renovo de Davi é "O
        SENHOR É NOSSA JUSTIÇA" — não justiça conquistada por mérito
        próprio, mas concedida como identidade. Que eu viva esta
        semana a partir dessa justiça já dada, não de uma que preciso
        provar. Amém.`),
    },
    meditation: {
      prompt: t(`O nome messiânico atribui a justiça diretamente a
        Deus, não ao povo que a recebe — uma justiça concedida, não
        conquistada por desempenho.`),
      questions: [
        'Você vive mais a partir de uma justiça que sente precisar provar, ou de uma já concedida por Deus?',
        'O que mudaria se você confiasse plenamente nesse nome — "o Senhor é nossa justiça" — como sua própria identidade?',
        'Que área da sua vida você ainda tenta justificar por esforço próprio, em vez de receber como dom?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Judá Será Salvo e Jerusalém Habitará Segura',
          text: t(`Senhor, Jeremias 33:16 anuncia que "naqueles dias Judá
            será salvo e Jerusalém habitará segura". A segurança que
            prometes não vem de muros altos ou defesas humanas, mas da
            tua presença que guarda o teu povo. Dá-me descanso nessa
            segurança hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A paz de Jerusalém no texto profético é fruto direto
            da salvação operada por Deus, não de acordos políticos
            frágeis.`),
          questions: [
            'Em que "muros" humanos você tem buscado segurança ultimamente?',
            'Como seria habitar hoje em segurança interior diante das incertezas?',
            'Por quem você quer orar hoje pedindo a paz que vem de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Faze-me Saber os Teus Caminhos',
      text: t(`Senhor, o salmista pede: "faze-me saber os teus
        caminhos, Senhor; ensina-me as tuas veredas." Um pedido de
        aprendizado contínuo, não de conhecimento já completo. Que eu
        entre neste Advento com essa mesma disposição de aprendiz,
        não de quem já sabe tudo. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo usa uma linguagem de aprendizado contínuo —
        "faze-me saber", "ensina-me" — apropriada para alguém em
        processo, não para quem já domina completamente o caminho.`),
      questions: [
        'Você entra neste Advento com disposição de aprendiz, ou já sente que "sabe" tudo sobre essa estação?',
        'Que caminho específico de Deus você ainda precisa que ele te ensine?',
        'Como cultivar humildade genuína de aprendizado, mesmo depois de anos de fé?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Te Lembres dos Pecados da Minha Mocidade',
          text: t(`Senhor, no Salmo 25:7 o salmista ora com franqueza:
            "Não te lembres dos pecados da minha mocidade, nem das
            minhas transgressões; mas segundo a tua misericórdia
            lembra-te de mim." Não peço que ignores quem fui, mas que
            me olhes através da tua bondade. Renova minha consciência
            hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O contraste do salmo é tocante: "não te lembres dos
            pecados... lembra-te de mim segundo a tua misericórdia" — a
            graça reescreve a memória.`),
          questions: [
            'Que erro do passado ainda volta para acusar você na oração?',
            'Como muda seu dia saber que Deus se lembra de você segundo a misericórdia dele?',
            'Você precisa estender esse mesmo perdão a si mesmo ou a alguém hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Suprir o Que Falta à Vossa Fé',
      text: t(`Senhor, Paulo ora pelos tessalonicenses para "suprir o
        que falta à vossa fé" — reconhecendo que mesmo fé genuína
        ainda tem lacunas a preencher. Examina honestamente onde
        minha própria fé ainda tem lacunas, e supre o que falta. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não trata a fé dos tessalonicenses como
        deficiente ou falsa — apenas incompleta, ainda em processo de
        crescimento, como toda fé genuína permanece.`),
      questions: [
        'Que "lacuna" você reconhece honestamente na sua própria fé, sem se envergonhar disso?',
        'Como distinguir entre fé genuína ainda incompleta e fé insuficiente?',
        'O que ajudaria a suprir essa lacuna específica nesta estação do Advento?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Crescei e Abundai em Amor Uns Para com os Outros',
          text: t(`Senhor, em 1 Tessalonicenses 3:12 Paulo pede que "o
            Senhor vos faça crescer e abundar em amor uns para com os
            outros". O preparo para a tua vinda não é apenas interior;
            ele transborda em amor concreto pelas pessoas ao meu redor.
            Alarga hoje a minha capacidade de amar. Amém.`),
        },
        meditation: {
          prompt: t(`Para Paulo, o crescimento espiritual genuíno se
            mede pelo transbordamento do amor fraterno, inclusive para
            com "todos".`),
          questions: [
            'Quem tem sido mais difícil de amar na sua convivência desta semana?',
            'Que gesto prático de bondade pode expressar esse amor abundante hoje?',
            'Como o amor recebido de Deus te capacita a amar sem esperar retorno?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Sinais no Sol, na Lua e nas Estrelas',
      text: t(`Senhor Jesus, descreves sinais cósmicos perturbadores
        antes da tua vinda. Diante de notícias alarmantes do meu
        próprio tempo, ajuda-me a interpretar os sinais com fé, não
        com pânico — reconhecendo tua soberania mesmo sobre o que
        parece descontrolado. Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem apocalíptica de Lucas, como a de Marcos,
        visa fortalecer a fé diante de eventos aterrorizantes, não
        produzir especulação ansiosa sobre datas específicas.`),
      questions: [
        'Que eventos atuais mais alimentam sua própria ansiedade sobre o futuro?',
        'Como interpretar sinais perturbadores com fé, em vez de pânico ou especulação excessiva?',
        'O que significaria confiar na soberania de Deus precisamente onde o mundo parece mais instável?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Se Carreguem os Vossos Corações',
          text: t(`Senhor Jesus, em Lucas 21:34 nos alertas: "Olhai por
            vós, não aconteça que os vossos corações se carreguem de
            glutonaria, de embriaguez e dos cuidados da vida." O
            maior risco não é apenas o pecado escandaloso, mas a
            sobrecarga das preocupações diárias que anestesia a alma.
            Alivia hoje meu coração. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus coloca "os cuidados da vida" ao lado dos
            excessos — ambos podem entorpecer o coração e impedir de
            perceber a chegada do Reino.`),
          questions: [
            'Quais "cuidados da vida" têm pesado mais sobre o seu coração ultimamente?',
            'O que você pode simplificar hoje para não viver sobrecarregado?',
            'Como entregar essas preocupações a Deus antes que elas roubem sua paz?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Levantai as Vossas Cabeças',
      text: t(`Senhor, apesar dos sinais alarmantes, instruíste:
        "exultai e levantai as vossas cabeças, porque a vossa redenção
        se aproxima." A mesma crise que assusta outros é, para os que
        confiam em ti, motivo de esperança elevada. Que eu levante
        minha cabeça diante das dificuldades que enfrento hoje. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus inverte a reação esperada — diante de sinais
        de crise, o instinto natural seria abaixar a cabeça em medo;
        ele instrui o oposto, levantar a cabeça em esperança.`),
      questions: [
        'Diante de uma crise atual, sua reação instintiva é abaixar a cabeça em medo ou levantá-la em esperança?',
        'O que possibilita essa inversão — ver na crise um sinal de redenção próxima, não apenas de perigo?',
        'Que "cabeça abaixada" você precisa levantar hoje, confiando nessa promessa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Passará o Céu e a Terra, Mas Não as Minhas Palavras',
          text: t(`Senhor Jesus, em Lucas 21:33 afirmas com autoridade:
            "Passará o céu e a terra, mas as minhas palavras não
            passarão." Quando tudo parece provisório, tua palavra é a
            rocha que não se move. Firma meus passos na tua verdade
            hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Em meio às mudanças da história, a palavra de
            Jesus permanece como ponto fixo e confiável.`),
          questions: [
            'Que mudança recente tem deixado você com sensação de instabilidade?',
            'Qual palavra de Jesus você pode guardar hoje como âncora firme?',
            'Como sua rotina mudaria se você desse à Palavra o primeiro lugar do dia?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Vigiai, em Todo o Tempo, Orando',
      text: t(`Senhor, encerramos a primeira semana com tua instrução
        combinada: "vigiai, pois, em todo o tempo, orando." Vigilância
        e oração juntas, não separadas — um sustenta o outro. Que essa
        combinação marque como entro na segunda semana do Advento.
        Amém.`),
    },
    meditation: {
      prompt: t(`A instrução final une deliberadamente dois verbos —
        vigiar e orar — sugerindo que vigilância sem oração se torna
        ansiedade, e oração sem vigilância se torna passividade.`),
      questions: [
        'Esta primeira semana — da promessa de Jeremias à vigilância combinada de Jesus — o que te ensinou sobre esperar com fé ativa?',
        'Você tende mais para vigilância ansiosa ou oração passiva? Como unir as duas?',
        'Como você quer entrar na segunda semana do Advento, à luz dessa instrução?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Sejais Havidos por Dignos de Estar em Pé',
          text: t(`Senhor Jesus, em Lucas 21:36 pedimos força "para
            estar em pé diante do Filho do homem". Não é por mérito
            próprio que ficamos de pé, mas sustentados pela tua graça
            que nos mantém firmes. Sustenta-me ao entrar na segunda
            semana do Advento. Amém.`),
        },
        meditation: {
          prompt: t(`"Estar em pé diante do Filho do homem" é a postura
            de quem foi perdoado, fortalecido e mantido firme pela
            oração constante.`),
          questions: [
            'Onde você tem se sentido cansado ou prestes a ceder nesta semana?',
            'Como a graça de Cristo te coloca de pé novamente hoje?',
            'Com que disposição de oração você quer entrar na segunda semana do Advento?',
          ],
        },
      },
    },
  },
];

// Advento 2 — Malaquias 3:1-4 · Lucas 1:68-79 · Filipenses 1:3-11 · Lucas 3:1-6
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Quem Suportará o Dia da Sua Vinda?',
      text: t(`Senhor, Malaquias pergunta: "quem suportará o dia da
        sua vinda? e quem subsistirá, quando ele aparecer?" Tua vinda
        não é apenas conforto, mas também julgamento purificador,
        "como o fogo de fundidor". Prepara meu coração para essa
        purificação, não apenas para o consolo. Amém.`),
    },
    meditation: {
      prompt: t(`Malaquias combina expectativa messiânica com
        seriedade sobre o julgamento — a vinda de Deus não é
        automaticamente confortável para todos, exige preparação
        genuína.`),
      questions: [
        'Você tende a pensar na vinda de Cristo apenas como conforto, esquecendo o aspecto de purificação?',
        'O que em você precisa ser refinado "como ouro e como prata" antes de estar pronto para recebê-lo plenamente?',
        'Como equilibrar expectativa alegre com seriedade genuína sobre transformação necessária?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Assentar-se-á Como Fundidor e Purificador',
          text: t(`Senhor, em Malaquias 3:3 não lanças o ouro no fogo
            para destruí-lo, mas te assentas "como fundidor e
            purificador de prata". O fundidor permanece atento ao
            cadinho até ver o próprio rosto refletido no metal.
            Permanece comigo no meu processo de refinamento hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A imagem do fundidor que se assenta junto ao fogo
            mostra cuidado e controle: Deus nunca abandona quem está
            sendo purificado.`),
          questions: [
            'Em que provação atual você precisa lembrar que Deus está sentado ao lado, controlando o fogo?',
            'O que ele deseja purificar — e o que deseja preservar — na sua vida?',
            'Como a certeza da presença do Purificador muda sua atitude diante das dificuldades?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Purificará os Filhos de Levi',
      text: t(`Senhor, a purificação profetizada por Malaquias visava
        especificamente "os filhos de Levi" — os próprios sacerdotes,
        líderes religiosos. Ninguém, nem mesmo os mais próximos do
        ministério, está isento dessa purificação. Examina também os
        meus próprios papéis de liderança e serviço. Amém.`),
    },
    meditation: {
      prompt: t(`É significativo que a purificação comece pelos
        líderes religiosos, não pelo povo em geral — proximidade
        institucional com o sagrado não isenta ninguém de exame
        genuíno.`),
      questions: [
        'Você já assumiu que sua proximidade com coisas espirituais (liderança, ministério, conhecimento) te isentava de exame pessoal?',
        'Que área da sua própria "liderança" — em casa, no trabalho, na igreja — precisa dessa purificação?',
        'Como manter humildade genuína mesmo em posições de responsabilidade espiritual?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Oferta Será Agradável ao Senhor',
          text: t(`Senhor, Malaquias 3:4 promete o resultado da
            purificação: "então a oferta de Judá e de Jerusalém será
            agradável ao Senhor". Tu não purificas para rejeitar, mas
            para restaurar nossa adoração e nossa entrega. Torna hoje
            a minha vida uma oferta sincera e agradável a ti. Amém.`),
        },
        meditation: {
          prompt: t(`O objetivo final do fogo de Malaquias é
            comunhão restaurada: uma oferta sincera que agrada o
            coração de Deus.`),
          questions: [
            'O que torna uma oração ou serviço verdadeiramente sincero diante de Deus?',
            'Há algo na sua oferta de vida hoje que parece mais rotina do que entrega?',
            'Como você pode oferecer seu dia hoje com sinceridade renovada?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Para Nos Livrar dos Nossos Inimigos',
      text: t(`Senhor, Zacarias profetiza sobre seu filho João, mas
        centraliza tua ação: "para nos livrar dos nossos inimigos... e
        alumiar aos que jazem nas trevas." A obra é sempre tua, mesmo
        quando usas pessoas específicas para cumpri-la. Usa-me
        também, sem que eu esqueça de quem vem o poder real. Amém.`),
    },
    meditation: {
      prompt: t(`O cântico de Zacarias, embora celebre o nascimento
        de seu próprio filho, mantém o foco teológico em Deus como
        ator principal — João é instrumento, não protagonista.`),
      questions: [
        'Quando Deus usa você para algo significativo, você consegue manter o foco nele, não em si mesmo?',
        'Como Zacarias modela gratidão por um filho especial sem perder de vista quem realmente age através dele?',
        'Que "trevas" ao seu redor você poderia ajudar a iluminar, sabendo que a luz real vem de Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Sol Nascente das Alturas Nos Visitou',
          text: t(`Senhor, no cântico de Zacarias em Lucas 1:78
            celebramos que "pela entranhável misericórdia de nosso
            Deus, com que o oriente do alto nos visitou". Não fomos
            nós que encontramos a saída da noite; a tua misericórdia
            rompeu como aurora sobre nós. Ilumina hoje os meus passos
            na tua paz. Amém.`),
        },
        meditation: {
          prompt: t(`"O oriente do alto" (a aurora vinda do céu)
            descreve a encarnação como amanhecer gratuito nascido da
            "entranhável misericórdia" de Deus.`),
          questions: [
            'Onde você precisa que a aurora da misericórdia de Deus rompa hoje?',
            'Como a imagem do "sol nascente" renova sua esperança em meio a dias nublados?',
            'De que maneira você pode caminhar hoje "no caminho da paz"?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Aquele Que em Vós Começou a Boa Obra',
      text: t(`Senhor, Paulo confia: "aquele que em vós começou a boa
        obra a aperfeiçoará até o dia de Cristo Jesus." Uma obra
        iniciada por ti será completada por ti — não depende
        inteiramente do meu próprio esforço perseverante. Descanso
        nessa promessa hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A confiança de Paulo se apoia inteiramente na
        fidelidade de Deus para completar o que começou — não na
        capacidade dos próprios filipenses de se aperfeiçoarem
        sozinhos.`),
      questions: [
        'Você tende a sentir que precisa "completar sozinho" a obra que Deus começou em você?',
        'Como essa confiança — que Deus completará o que começou — muda sua ansiedade sobre seu próprio progresso espiritual?',
        'Que "boa obra" você reconhece que Deus começou em você, ainda incompleta?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Que o Vosso Amor Aumente Mais e Mais',
          text: t(`Senhor, em Filipenses 1:9 Paulo ora para que "o vosso
            amor aumente mais e mais em conhecimento e em todo o
            discernimento". O amor cristão não é impulso cego, mas
            carinho sábio que sabe discernir o que é excelente. Dá-me
            hoje esse amor lúcido e generoso. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo une amor, conhecimento e discernimento: amar
            bem exige sabedoria para escolher "as coisas excelentes".`),
          questions: [
            'Em que relação você precisa pedir a Deus mais discernimento para amar de forma sábia?',
            'O que significa aprovar "as coisas excelentes" nas escolhas desta semana?',
            'Como você pode crescer hoje tanto em ternura quanto em lucidez?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Veio a Palavra de Deus a João',
      text: t(`Senhor, Lucas situa cuidadosamente o ministério de
        João no tempo histórico exato — imperadores, governadores,
        sumos sacerdotes nomeados. Tua palavra chega dentro da
        história real, não fora dela. Ajuda-me a reconhecer tua
        palavra chegando dentro da minha própria realidade concreta
        hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A lista detalhada de autoridades políticas e
        religiosas ancora o evangelho firmemente na história
        verificável — não é mito atemporal, mas evento situado num
        momento específico.`),
      questions: [
        'Você tende a pensar na ação de Deus como algo distante da sua realidade histórica concreta, ou genuinamente presente nela?',
        'Que "contexto histórico" da sua própria vida — trabalho, família, circunstâncias específicas — Deus pode estar usando para falar?',
        'Como essa ancoragem histórica do evangelho fortalece sua confiança na sua realidade?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pregando o Batismo de Arrependimento',
          text: t(`Senhor, em Lucas 3:3 João percorreu toda a região
            "pregando o batismo de arrependimento para remissão dos
            pecados". Enquanto os poderosos ocupavam palácios, tua
            palavra transformadora ecoava no deserto. Abre meus ouvidos
            para o teu chamado ao arrependimento hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A palavra de Deus não começou nos palácios de
            Roma ou Jerusalém, mas no deserto, chamando corações à
            conversão.`),
          questions: [
            'Você tem buscado a voz de Deus nos lugares barulhentos ou no silêncio onde ele costuma falar?',
            'Que mudança de atitude Deus está te chamando a fazer nesta semana?',
            'Como o perdão prometido torna o arrependimento um caminho de liberdade?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Todo Vale Se Encherá',
      text: t(`Senhor, Lucas cita a mesma profecia de Isaías: "todo
        vale se encherá, e se abaixará todo monte." Nesta segunda
        semana do Advento, continua nivelando os obstáculos internos
        que ainda impedem meu caminho até ti. Amém.`),
    },
    meditation: {
      prompt: t(`A citação repetida da imagem de nivelamento — em
        Isaías e agora em Lucas — reforça que essa preparação de
        caminho é tema central e recorrente do Advento inteiro.`),
      questions: [
        'Que "vale" ou "monte" você já começou a examinar nesta primeira parte do Advento?',
        'Como continuar esse trabalho de nivelamento interior nesta segunda semana?',
        'O que mudaria se você tratasse esse nivelamento como processo contínuo, não tarefa única?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Os Caminhos Tortuosos Se Endireitarão',
          text: t(`Senhor, na profecia citada em Lucas 3:5, "os caminhos
            tortuosos se endireitarão, e os caminhos escabrosos se
            aplanarão". Onde minha vida está cheia de atalhos,
            desculpas e asperezas, traz a tua retidão e a tua paz.
            Prepara em mim uma estrada limpa para ti. Amém.`),
        },
        meditation: {
          prompt: t(`Endireitar caminhos tortuosos e aplanar lugares
            ásperos fala de integridade e mansidão no trato com Deus e
            com o próximo.`),
          questions: [
            'Que "aspereza" no seu jeito de falar ou reagir precisa ser aplanada pela graça?',
            'Há algum caminho tortuoso — falta de transparência ou meias-verdades — que precisa ser endireitado?',
            'Como você pode facilitar o encontro de alguém com a paz de Cristo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Toda a Carne Verá a Salvação de Deus',
      text: t(`Senhor, encerramos esta semana com a promessa
        universal: "toda a carne verá a salvação de Deus." Não
        exclusiva, mas alcançando todos. Que minha própria esperança
        nesta estação inclua essa amplitude — não apenas minha
        salvação pessoal, mas a de toda a humanidade. Amém.`),
    },
    meditation: {
      prompt: t(`A citação de Isaías por Lucas termina com escopo
        deliberadamente universal — "toda a carne" — ampliando o
        ministério de João além de fronteiras étnicas ou religiosas
        estreitas.`),
      questions: [
        'Esta segunda semana — da purificação de Malaquias à universalidade da salvação — o que te ensinou sobre o alcance completo do plano de Deus?',
        'Sua própria esperança inclui essa amplitude universal, ou permanece estreitamente pessoal?',
        'Como você quer entrar na terceira semana do Advento, à luz dessa reflexão?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Sejais Sinceros e Sem Escândalo',
          text: t(`Senhor, em Filipenses 1:10 pedimos graça "para que
            sejais sinceros e sem escândalo algum até ao dia de
            Cristo". Ao fechar a segunda semana do Advento, não peço
            aparência de perfeição, mas sinceridade diante de ti e
            integridade diante dos outros. Amém.`),
        },
        meditation: {
          prompt: t(`"Sinceros" em grego evoca algo puro, testado à luz
            do sol — sem rachaduras escondidas com cera.`),
          questions: [
            'Onde você sente tentação de manter aparências em vez de viver com sinceridade?',
            'Como a graça de Cristo te liberta para ser autêntico ao entrar na terceira semana?',
            'Que passo de integridade você quer dar nos próximos dias?',
          ],
        },
      },
    },
  },
];

// Advento 3 — Sofonias 3:14-20 · Isaías 12:2-6 · Filipenses 4:4-7 · Lucas 3:7-18
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Canta Alegremente, Ó Filha de Sião',
      text: t(`Senhor, Sofonias convoca: "canta alegremente, ó filha
        de Sião; rejubila, ó Israel." Neste Domingo Gaudete, que essa
        alegria não seja forçada, mas resposta genuína à tua presença
        — "o Rei de Israel, o Senhor, está no meio de ti." Amém.`),
    },
    meditation: {
      prompt: t(`A alegria convocada por Sofonias tem fundamento
        específico — não é otimismo genérico, mas resposta à presença
        real e ativa de Deus "no meio" do povo.`),
      questions: [
        'Sua alegria neste Domingo Gaudete é genuína e fundamentada, ou você sente pressão de "parecer alegre"?',
        'O que significa que Deus está "no meio de ti" — como isso muda sua experiência do cotidiano?',
        'Como cultivar alegria genuína, não performática, nesta estação?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Temas, Ó Sião; Não Se Enfraqueçam as Tuas Mãos',
          text: t(`Senhor, em Sofonias 3:16 a palavra para o povo
            cansado é direta: "Não temas, ó Sião, não se enfraqueçam
            as tuas mãos." Quando o desânimo tenta paralisar meus
            braços, tua presença no meio de mim devolve vigor. Fortalece
            hoje as minhas mãos para o bem. Amém.`),
        },
        meditation: {
          prompt: t(`A mesma presença de Deus que gera canto também
            expulsa o medo e sustenta o trabalho cotidiano ("não se
            enfraqueçam as tuas mãos").`),
          questions: [
            'O que tem feito suas mãos se enfraquecerem ou perderem o ânimo ultimamente?',
            'Como lembrar que o Senhor está "no meio de ti" muda sua disposição para agir hoje?',
            'Quem precisa ouvir uma palavra de encorajamento sua neste Domingo Gaudete?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ele Se Deleitará em Ti com Alegria',
      text: t(`Senhor, Sofonias promete algo surpreendente: "ele se
        deleitará em ti com alegria... regozijar-se-á em ti com
        júbilo." Não sou apenas objeto da tua obrigação — sou fonte
        genuína do teu prazer. Que eu viva a partir dessa certeza
        hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem de Deus se "deleitando" e "regozijando"
        sobre seu povo inverte a direção esperada — não apenas
        recebemos alegria dele, ele encontra alegria genuína em nós.`),
      questions: [
        'Você já considerou que Deus genuinamente se deleita em você, não apenas te tolera ou administra?',
        'Como essa certeza — de ser fonte de alegria para Deus, não apenas objeto de dever — muda sua autoimagem?',
        'O que significaria viver hoje a partir dessa certeza de ser amado com deleite, não apenas com obrigação?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Calar-se-á Pelo Seu Amor',
          text: t(`Senhor, Sofonias 3:17 diz que o Senhor "calar-se-á
            pelo seu amor" — descansando em silêncio satisfeito sobre
            quem ele ama. Diante de tantas vozes internas que me
            acusam, aquieta minha alma no teu amor sereno e
            incondicional. Amém.`),
        },
        meditation: {
          prompt: t(`"Calar-se pelo seu amor" evoca o silêncio tranquilo
            de quem contempla algo amado, sem cobranças nem
            repreensões.`),
          questions: [
            'Quais vozes internas de cobrança precisam ser silenciadas pelo amor de Deus hoje?',
            'Você consegue permanecer em silêncio diante de Deus apenas se sabendo amado?',
            'Como essa paz transforma seu modo de tratar a si mesmo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Com Alegria Tirareis Águas',
      text: t(`Senhor, Isaías celebra: "com alegria tirareis águas das
        fontes da salvação." Uma necessidade básica — água — atendida
        com celebração genuína, não apenas alívio funcional. Que eu
        experimente essa mesma alegria ao receber tua provisão
        cotidiana. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem combina necessidade prática (água) com
        celebração genuína — sugerindo que até as provisões mais
        básicas de Deus merecem gratidão jubilosa, não apenas
        aceitação funcional.`),
      questions: [
        'Você tende a receber a provisão básica de Deus com gratidão jubilosa ou apenas aceitação funcional?',
        'O que ajudaria você a "tirar água com alegria" das provisões cotidianas que às vezes toma por garantidas?',
        'Que necessidade básica você poderia celebrar hoje, em vez de apenas atender?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Que Deus É a Minha Salvação',
          text: t(`Senhor, em Isaías 12:2 declaramos sem medo: "Eis que
            Deus é a minha salvação; nele confiarei, e não temerei."
            A salvação não é apenas um evento distante, mas a tua
            presença que me sustenta e me dá coragem hoje. Confio em
            ti e descanso. Amém.`),
        },
        meditation: {
          prompt: t(`Isaías 12:2 liga diretamente confiança em Deus e
            ausência de medo: "nele confiarei, e não temerei".`),
          questions: [
            'Que medo atual perde espaço quando você declara que Deus é a sua salvação?',
            'O que significa confiar em Deus de forma prática nesta semana?',
            'Por qual livramento recente você quer dar graças hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Andeis Ansiosos por Coisa Alguma',
      text: t(`Senhor, Paulo instrui: "não andeis ansiosos por coisa
        alguma; antes em tudo sejam os vossos pedidos conhecidos
        diante de Deus." Não é supressão de preocupação, mas
        transformação dela em oração específica. Ajuda-me a trazer
        minhas ansiedades concretas a ti hoje, não apenas suprimi-las.
        Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não pede supressão emocional — ele oferece
        alternativa ativa: transformar ansiedade em petição específica
        e concreta trazida a Deus.`),
      questions: [
        'Você tende a suprimir ansiedade ou transformá-la genuinamente em oração específica?',
        'Que ansiedade concreta você precisa trazer a Deus hoje, com detalhes específicos, não generalidades?',
        'Como a promessa de "paz que excede todo entendimento" muda sua expectativa sobre o resultado dessa oração?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Seja a Vossa Equidade Notória a Todos',
          text: t(`Senhor, em Filipenses 4:5 Paulo pede: "Seja a vossa
            equidade notória a todos os homens. Perto está o Senhor."
            A proximidade da tua vinda deve produzir em mim gentileza,
            equilíbrio e trato justo com todos. Livra-me da pressa
            impaciente nesta semana. Amém.`),
        },
        meditation: {
          prompt: t(`"Equidade" (brandura, razoabilidade) é a marca de
            quem sabe que o Senhor está perto e não precisa brigar por
            tudo.`),
          questions: [
            'Em que situação recente você reagiu com dureza em vez de brandura?',
            'Como lembrar que "perto está o Senhor" acalma sua necessidade de ter a última palavra?',
            'Com quem você pode praticar gentileza notória hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Que Faremos, Pois?',
      text: t(`Senhor, diante da pregação de João, as multidões
        perguntaram: "que faremos, pois?" — e ele respondeu com
        instruções concretas e práticas: repartir túnicas, não
        extorquir, contentar-se com o soldo. Que meu próprio
        arrependimento produza essa mesma aplicação prática e
        específica. Amém.`),
    },
    meditation: {
      prompt: t(`As respostas de João são notavelmente práticas e
        específicas para cada grupo (povo geral, publicanos, soldados)
        — não princípios abstratos, mas aplicações concretas por
        contexto de vida.`),
      questions: [
        'Diante de um chamado ao arrependimento, você busca aplicações concretas e específicas, ou permanece em princípios gerais?',
        'Que instrução prática e específica — como as que João deu — você precisa aplicar na sua própria situação de vida?',
        'Como a especificidade das instruções de João desafia respostas espirituais vagas demais?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Contentai-vos com o Vosso Soldo',
          text: t(`Senhor, aos soldados João disse em Lucas 3:14: "A
            ninguém trateis mal, nem defraudeis alguém, e contentai-vos
            com o vosso soldo." A fé verdadeira transforma o jeito como
            lido com poder, trabalho e dinheiro. Dá-me contentamento e
            honestidade no meu ofício hoje. Amém.`),
        },
        meditation: {
          prompt: t(`João não manda os soldados abandonarem a profissão,
            mas viverem com justiça e contentamento dentro dela.`),
          questions: [
            'Onde a insatisfação ou comparação tem roubado seu contentamento no trabalho?',
            'Como você pode exercer sua função hoje sem usar força ou pressão injusta sobre ninguém?',
            'Que sinal de integridade profissional Deus pede de você esta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Aquele Que Tem Duas Túnicas, Reparta',
      text: t(`Senhor, a instrução mais simples de João foi: "aquele
        que tem duas túnicas, reparta com o que não tem nenhuma."
        Generosidade concreta, proporcional ao que já se possui.
        Examina o que tenho "em dobro" que poderia ser repartido hoje.
        Amém.`),
    },
    meditation: {
      prompt: t(`A instrução não exige doação sacrificial extrema —
        apenas repartir o excedente óbvio (a segunda túnica), tornando
        a generosidade acessível e concreta, não apenas idealista.`),
      questions: [
        'O que você possui "em dobro" — recursos, tempo, capacidade — que poderia repartir concretamente hoje?',
        'Por que às vezes é mais fácil imaginar generosidade extrema e sacrificial do que praticar generosidade simples e acessível?',
        'Que pessoa específica poderia se beneficiar da sua "segunda túnica" nesta semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Peçais Mais do Que Vos Está Ordenado',
          text: t(`Senhor, aos cobradores de impostos João ordenou em
            Lucas 3:13: "Não peçais mais do que vos está ordenado."
            Na vida financeira e nas relações, a justiça começa por
            não tirar vantagem de ninguém. Guarda meu coração de toda
            ganância disfarçada. Amém.`),
        },
        meditation: {
          prompt: t(`A honestidade cotidiana — não cobrar além do
            justo — é fruto concreto de arrependimento diante de Deus.`),
          questions: [
            'Em que pequenas escolhas financeiras ou comerciais a honestidade é testada no seu dia a dia?',
            'Você tem sido justo com o tempo e os recursos dos outros?',
            'Como a generosidade e a justiça caminham juntas na sua rotina?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Anunciava o Evangelho ao Povo',
      text: t(`Senhor, encerramos esta semana com a descrição do
        ministério de João: "com muitas outras exortações ainda,
        anunciava o evangelho ao povo." Até a pregação mais dura de
        arrependimento era, no fundo, boa notícia. Que eu reconheça a
        mesma coisa nas correções que recebo. Amém.`),
    },
    meditation: {
      prompt: t(`Lucas descreve deliberadamente a pregação exigente
        de João — chamado ao arrependimento, instruções práticas
        rigorosas — como "evangelho", boa notícia, não apenas
        cobrança.`),
      questions: [
        'Esta terceira semana — da alegria genuína de Sofonias às instruções práticas de João — o que te ensinou sobre a relação entre alegria e responsabilidade?',
        'Você já recebeu uma correção difícil que, olhando para trás, era genuinamente "boa notícia" para você?',
        'Como você quer entrar na última semana do Advento, à luz dessa reflexão?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Regozijai-vos Sempre no Senhor',
          text: t(`Senhor, ao fechar a terceira semana do Advento,
            lembro a palavra de Filipenses 4:4: "Regozijai-vos sempre
            no Senhor; outra vez digo, regozijai-vos." A alegria cristã
            é uma escolha enraizada em quem tu és. Levo essa alegria
            firme para a última semana de espera. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo repete "regozijai-vos" porque sabe que
            precisamos ser lembrados de que nossa alegria está "no
            Senhor", não nas circunstâncias.`),
          questions: [
            'O que tem ameaçado sua alegria nesta reta final de preparação para o Natal?',
            'Como você pode se alegrar "no Senhor" hoje, independentemente do cansaço?',
            'Com que disposição você quer entrar na quarta semana do Advento?',
          ],
        },
      },
    },
  },
];

// Advento 4 — Miquéias 5:2-5a · Salmo 80:1-7 · Hebreus 10:5-10 · Lucas 1:39-55
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Tu, Belém Efrata, Posto Que Pequena',
      text: t(`Senhor, Miquéias profetiza que de Belém, "pequena para
        estar entre os milhares de Judá", sairá o governante de
        Israel. Tua grandeza escolhe lugares pequenos, desprezados,
        para se manifestar. Que eu não desprezes o pequeno e escondido
        na minha própria vida — pode ser exatamente onde ages. Amém.`),
    },
    meditation: {
      prompt: t(`A escolha deliberada de um lugar pequeno e
        insignificante para o nascimento do Messias é padrão
        recorrente na forma como Deus age — através do pequeno, não do
        grandioso esperado.`),
      questions: [
        'Você já desprezou algo pequeno ou insignificante em sua própria vida que, na verdade, era exatamente onde Deus estava agindo?',
        'Como a escolha de Belém desafia expectativas humanas sobre onde procurar grandeza?',
        'Que "pequenez" em você mesmo Deus poderia estar usando, apesar de parecer insuficiente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'As Suas Origens São Desde os Tempos Antigos',
          text: t(`Senhor, Miquéias 5:2 lembra que o menino de Belém tem
            "origens desde os tempos antigos, desde os dias da
            eternidade". A fragilidade da manjedoura carrega a
            eternidade de Deus. Adoro-te hoje porque o Eterno escolheu
            entrar no nosso tempo pequeno. Amém.`),
        },
        meditation: {
          prompt: t(`Miquéias une dois extremos: uma aldeia minúscula
            (Belém) e a eternidade ("desde os dias da eternidade").`),
          questions: [
            'Como te maravilha pensar que o Deus eterno escolheu nascer como bebê em Belém?',
            'Onde você precisa lembrar que Deus já estava agindo "desde os tempos antigos" antes do seu problema atual?',
            'Que espaço de silêncio e adoração você pode reservar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ele Será a Nossa Paz',
      text: t(`Senhor, Miquéias conclui: "e este será a nossa paz."
        Não apenas um governante entre outros, mas a própria
        substância da paz. Nesta última semana antes do Natal, que eu
        busque essa paz especificamente em ti, não em circunstâncias
        externas favoráveis. Amém.`),
    },
    meditation: {
      prompt: t(`A identificação do Messias diretamente com "a
        paz" — não apenas alguém que traz paz — sugere uma paz
        essencial e pessoal, não apenas ausência de conflito externo.`),
      questions: [
        'Sua busca por paz depende mais de circunstâncias externas favoráveis ou da pessoa de Cristo diretamente?',
        'O que significaria buscar hoje "a paz" identificada diretamente com Cristo, não com resolução de problemas externos?',
        'Que área de conflito interno você precisa entregar a essa paz nesta última semana do Advento?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Apascentará na Força do Senhor',
          text: t(`Senhor, Miquéias 5:4 promete que o Messias "se
            levantará, e apascentará na força do Senhor". Não é um rei
            que explora o rebanho, mas um pastor que o alimenta e
            guarda com a própria força de Deus. Descanso hoje sob o
            teu pastoreio fiel. Amém.`),
        },
        meditation: {
          prompt: t(`O governo do Messias é descrito como pastoreio:
            cuidado, alimento e proteção até os confins da terra.`),
          questions: [
            'Em que área da sua vida você precisa ser apascentado e cuidado por Cristo hoje?',
            'Como você pode refletir esse cuidado pastoral com alguém da sua casa nesta semana?',
            'O que traz segurança ao saber que Cristo governa "na força do Senhor"?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Faze Resplandecer o Teu Rosto',
      text: t(`Senhor, o salmista repete o refrão familiar: "faze
        resplandecer o teu rosto, para que sejamos salvos." Nesta
        véspera de véspera do Natal, renova essa súplica com
        expectativa crescente pela celebração que se aproxima. Amém.`),
    },
    meditation: {
      prompt: t(`O mesmo refrão de súplica que apareceu na primeira
        semana do Advento (Ciclo B) retorna aqui — um lembrete de que
        a mesma oração pode ser repetida com crescente expectativa ao
        longo de toda a estação.`),
      questions: [
        'Como sua expectativa por essa "luz do rosto de Deus" cresceu ao longo deste Advento?',
        'O que mudaria se você trouxesse essa mesma súplica com renovada urgência nestes últimos dias antes do Natal?',
        'Que "salvação" específica você mais precisa nesta reta final do Advento?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Desperta o Teu Poder e Vem Salvar-nos',
          text: t(`Senhor, no Salmo 80:2 oramos com ousadia: "Desperta o
            teu poder, e vem salvar-nos." Não escondo de ti a minha
            impotência; peço que intervenhas com a tua força onde não
            consigo avançar sozinho. Vem hoje em meu socorro. Amém.`),
        },
        meditation: {
          prompt: t(`O salmista não pede apenas conselhos; ele pede a
            intervenção ativa do poder de Deus ("vem salvar-nos").`),
          questions: [
            'Onde você tem tentado resolver sozinho o que exige uma intervenção de Deus?',
            'Qual é a diferença entre orar com resignação e orar pedindo que Deus desperte o seu poder?',
            'Que situação específica você entrega ao socorro de Deus hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Um Corpo Me Preparaste',
      text: t(`Senhor Jesus, o autor de Hebreus cita tua disposição:
        "eis-me aqui... para fazer, ó Deus, a tua vontade" — um corpo
        preparado especificamente para cumprir o que sacrifícios
        antigos não podiam completar. Que meu próprio corpo e vida
        sejam oferecidos com essa mesma disposição. Amém.`),
    },
    meditation: {
      prompt: t(`A citação do salmo aplicada a Cristo enfatiza a
        encarnação como oferta corporal deliberada — não espírito
        distante, mas corpo real, preparado especificamente para
        cumprir a vontade de Deus.`),
      questions: [
        'Você trata seu próprio corpo como instrumento disponível para a vontade de Deus, ou como algo separado da sua espiritualidade?',
        'O que significaria oferecer concretamente seu corpo — tempo, energia física, presença — ao serviço de Deus esta semana?',
        'Como a encarnação, celebrada no Natal que se aproxima, dignifica a existência corporal humana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pela Qual Vontade Temos Sido Santificados',
          text: t(`Senhor Jesus, Hebreus 10:10 declara que "nessa
            vontade temos sido santificados pela oblação do corpo de
            Jesus Cristo, feita uma vez para sempre". Minha
            santificação não é um projeto interminável de autoajuda,
            mas fruto da tua entrega definitiva. Recebo hoje essa paz.
            Amém.`),
        },
        meditation: {
          prompt: t(`"Feita uma vez para sempre" mostra a suficiência
            completa da obra de Cristo: nada falta ser acrescentado por
            nós para sermos aceitos.`),
          questions: [
            'Você ainda tenta conquistar aceitação diante de Deus ou descansa na entrega "uma vez para sempre" de Cristo?',
            'Como essa certeza transforma sua gratidão nesta véspera de Natal?',
            'De que peso de autocobrança religiosa você pode descansar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Saltou a Criancinha no Seu Ventre',
      text: t(`Senhor, quando Maria visitou Isabel, "saltou a
        criancinha no seu ventre" — reconhecimento antes mesmo do
        nascimento, antes de qualquer palavra ser dita. Que eu
        reconheça tua presença com essa mesma imediatidade, antes de
        precisar de explicação completa. Amém.`),
    },
    meditation: {
      prompt: t(`O reconhecimento de João Batista, ainda no ventre,
        acontece antes de qualquer capacidade racional de compreender
        — sugerindo que reconhecimento espiritual pode preceder
        entendimento intelectual completo.`),
      questions: [
        'Você já teve um reconhecimento espiritual imediato, antes de conseguir explicar racionalmente por quê?',
        'Como essa cena desafia a ideia de que fé genuína precisa sempre vir depois de entendimento completo?',
        'Que reconhecimento espiritual você sente, mesmo sem conseguir articular completamente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Donde Me Provém Isto, Que Venha Visitar-me?',
          text: t(`Senhor, Isabel exclama em Lucas 1:43: "E donde me
            provém isto a mim, que venha visitar-me a mãe do meu
            Senhor?" Ela reconhece na visita de Maria uma graça
            imerecida. Abre meus olhos para enxergar tuas visitas
            discretas nos encontros comuns desta semana. Amém.`),
        },
        meditation: {
          prompt: t(`O encontro entre duas mulheres comuns numa vila da
            Judeia torna-se o cenário da revelação do Senhor — Deus
            visita através da comunhão.`),
          questions: [
            'Que encontro humano simples nesta semana pode ser uma visita de Deus para você?',
            'Você tem recebido as pessoas com a humildade grata de Isabel?',
            'A quem você pode levar encorajamento hoje, como Maria levou a Isabel?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Bem-Aventurada Aquela Que Creu',
      text: t(`Senhor, Isabel declara sobre Maria: "bem-aventurada
        aquela que creu que se hão de cumprir as coisas que da parte
        do Senhor lhe foram ditas." Fé antes da confirmação visível —
        esse é o tipo de bênção que busco cultivar nesta última semana
        de espera. Amém.`),
    },
    meditation: {
      prompt: t(`A bênção de Isabel celebra especificamente a
        disposição de Maria de crer ANTES de ver o cumprimento — fé
        como confiança antecipada, não reação a evidência já
        completa.`),
      questions: [
        'Existe uma promessa de Deus que você precisa crer "antes de ver o cumprimento", como Maria?',
        'Como essa bênção específica — por crer antes de ver — desafia sua própria necessidade de confirmação visível antes de confiar?',
        'O que significaria viver esta última semana do Advento com esse tipo de fé antecipada?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Minha Alma Engrandece ao Senhor',
          text: t(`Senhor, em Lucas 1:46 Maria irrompe em louvor: "A
            minha alma engrandece ao Senhor, e o meu espírito se alegra
            em Deus meu Salvador." Antes mesmo do parto, ela já canta
            a vitória da tua fidelidade. Coloca esse cântico de alegria
            nos meus lábios hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O Magnificat nasce de uma fé que celebra a
            fidelidade de Deus no presente, mesmo antes de todos os
            desafios estarem resolvidos.`),
          questions: [
            'Por que você pode engrandecer ao Senhor hoje, mesmo com questões ainda em aberto?',
            'O que significa chamar Deus de "meu Salvador" de forma pessoal?',
            'Como o louvor muda o ambiente do seu coração nesta véspera de Natal?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Poderoso Me Fez Grandes Coisas',
      text: t(`Senhor, encerramos o Advento com o Magnificat de
        Maria: "o Poderoso me fez grandes coisas... depôs dos tronos
        os poderosos, e elevou os humildes." Todo este tempo de espera
        converge nessa reversão radical que celebra o Natal que se
        aproxima. Que eu entre nele com esse mesmo canto de louvor.
        Amém.`),
    },
    meditation: {
      prompt: t(`O Magnificat inteiro celebra inversão radical de
        poder — humildes elevados, poderosos derrubados — um resumo
        teológico de tudo que o nascimento de Cristo representa para
        a ordem estabelecida do mundo.`),
      questions: [
        'Todo este Advento — de Belém pequena ao Magnificat revolucionário de Maria — o que você quer levar para a celebração do Natal?',
        'Que "reversão" — humildade elevada, orgulho derrubado — você espera que Deus continue operando na sua própria vida?',
        'Como você quer entrar no Natal, carregando o que refletiu nestas quatro semanas de Advento?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Encheu de Bens os Famintos',
          text: t(`Senhor, no último dia do Advento, lembro a promessa do
            cântico de Maria em Lucas 1:53: "Encheu de bens os
            famintos, e despediu vazios os ricos." Venho a ti de mãos
            vazias e coração faminto pela tua graça. Sacia-me com a
            tua presença neste Natal que chega. Amém.`),
        },
        meditation: {
          prompt: t(`No Reino que nasce em Belém, a fome sincera por
            Deus é sempre saciada, enquanto a autossuficiência sai de
            mãos vazias.`),
          questions: [
            'De que você tem mais fome espiritual ao encerrar este Advento?',
            'Onde a autossuficiência tem impedido você de receber os bens de Deus?',
            'Com que palavra de gratidão você recebe o Natal de Cristo?',
          ],
        },
      },
    },
  },
];

const adventC: Record<number, DevotionalSlot[]> = {
  1: week1,
  2: week2,
  3: week3,
  4: week4,
};

export default adventC;
