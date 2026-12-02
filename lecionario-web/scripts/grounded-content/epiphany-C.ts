/**
 * Epifania — Ciclo C — conteúdo ancorado no RCL (leituras reais),
 * do Batismo do Senhor até a Transfiguração. Mesmo padrão de
 * epiphany-A.ts. Escrito em 2026-08-18.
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

// Batismo do Senhor — Isaías 43:1-7 · Salmo 29 · Atos 8:14-17 · Lucas 3:15-17, 21-22
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Não Temas, Porque Eu Te Remi',
      text: t(`Senhor, dizes: "não temas, porque eu te remi; chamei-
        te pelo teu nome, tu és meu." Antes de qualquer instrução ou
        exigência, vem a certeza de pertencimento — chamado pelo
        nome, redimido, propriedade tua. Que eu viva hoje a partir
        dessa segurança primeira. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa começa com identidade pessoal e nomeada
        — "chamei-te pelo teu nome" — não um chamado genérico à
        multidão, mas reconhecimento específico e íntimo de cada
        pessoa.`),
      questions: [
        'Você vive mais a partir da certeza de ser "chamado pelo nome" ou de uma insegurança sobre pertencer genuinamente a Deus?',
        'O que significa, pessoalmente, que Deus te conhece e te chama especificamente, não apenas genericamente?',
        'Como essa segurança de identidade poderia mudar uma decisão específica que você enfrenta hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Sou o Senhor Teu Deus, o Teu Salvador',
          text: t(`Senhor, em Isaías 43:3 reafirmas quem és para o teu
            povo: "Porque eu sou o Senhor teu Deus, o Santo de Israel,
            o teu Salvador." A minha segurança não depende da minha
            força, mas do caráter fiel daquele que me salva. Descanso
            hoje em quem tu és. Amém.`),
        },
        meditation: {
          prompt: t(`Em Isaías 43, Deus fundamenta o "não temas" no
            próprio nome e caráter: "eu sou o teu Salvador".`),
          questions: [
            'Que medo atual perde força quando você lembra quem é o seu Salvador?',
            'Como você pode confiar mais no caráter de Deus do que nas circunstâncias de hoje?',
            'Por que você quer agradecer a Deus neste início de semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Quando Passares Pelas Águas',
      text: t(`Senhor, prometes: "quando passares pelas águas, eu
        serei contigo; quando pelos rios, eles não te submergirão."
        Não promessa de ausência de dificuldade, mas de presença
        constante através dela. Sustenta-me nas águas difíceis que
        atravesso agora. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa não é de evitar as águas e o fogo — ela
        pressupõe que você os atravessará — mas garante presença
        constante durante a travessia, não livramento da própria
        dificuldade.`),
      questions: [
        'Que "águas" ou "fogo" você está atravessando agora, precisando dessa promessa específica de presença?',
        'Como a promessa de presença durante a dificuldade, não de evitá-la, muda sua expectativa sobre como Deus responde ao sofrimento?',
        'O que sustentaria você a confiar nessa presença mesmo quando não sente alívio imediato?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Todos os Que São Chamados Pelo Meu Nome',
          text: t(`Senhor, em Isaías 43:7 lembras que reuniste "a todos
            os que são chamados pelo meu nome, e os que criei para a
            minha glória". Não sou um acidente sem rumo; fui criado e
            formado para refletir a tua glória. Alinha hoje o meu dia
            a esse propósito. Amém.`),
        },
        meditation: {
          prompt: t(`Ser criado para a glória de Deus dá sentido tanto
            aos grandes momentos quanto às tarefas simples da rotina.`),
          questions: [
            'Em que tarefa comum de hoje você pode buscar glorificar a Deus?',
            'Você tem se lembrado do seu propósito ou apenas reagido às urgências?',
            'Como a certeza de ter sido formado por Deus traz paz?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Foste Precioso aos Meus Olhos',
      text: t(`Senhor, declaras: "foste precioso aos meus olhos, e és
        digno de honra e eu te amo." Não amor condicional baseado em
        desempenho, mas valor intrínseco reconhecido e declarado. Que
        eu receba essa preciosidade como já concedida, não como algo
        a conquistar. Amém.`),
    },
    meditation: {
      prompt: t(`A tripla declaração — precioso, digno de honra,
        amado — vem sem condição prévia relacionada a mérito ou
        desempenho, apenas afirmação direta de valor já reconhecido
        por Deus.`),
      questions: [
        'Você recebe seu próprio valor como algo já reconhecido por Deus, ou como algo que ainda precisa provar?',
        'O que mudaria hoje se você vivesse plenamente a partir dessa certeza — "precioso... digno... amado"?',
        'Como comunicar esse mesmo reconhecimento de valor a alguém que você ama hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Preside Sobre o Dilúvio',
          text: t(`Senhor, o Salmo 29:10 proclama: "O Senhor presidiu ao
            dilúvio; o Senhor se assenta como Rei perpetuamente."
            Mesmo quando as águas ao redor parecem fora de controle,
            tu continuas assentado no trono. Firma hoje o meu coração
            na tua soberania. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 29 lembra que o caos das águas nunca
            ameaça o trono de Deus — ele reina perpetuamente acima da
            tempestade.`),
          questions: [
            'Qual situação atual tem parecido um "dilúvio" fora do seu controle?',
            'Como lembrar que o Senhor reina perpetuamente acalma sua ansiedade?',
            'O que você precisa entregar ao Rei hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Oraram por Eles, para Que Recebessem o Espírito Santo',
      text: t(`Senhor, quando os samaritanos creram, mas ainda não
        haviam recebido o Espírito plenamente, Pedro e João "oraram
        por eles, para que recebessem o Espírito Santo." Intercessão
        deliberada por plenitude espiritual em outros. Ensina-me a
        orar assim, ativamente, pelo crescimento espiritual de quem
        amo. Amém.`),
    },
    meditation: {
      prompt: t(`A igreja primitiva não considerou suficiente que os
        samaritanos apenas cressem — houve intercessão deliberada e
        ativa para que experimentassem a plenitude do Espírito,
        modelando cuidado pastoral genuíno.`),
      questions: [
        'Você ora ativamente pelo crescimento espiritual pleno de outros, não apenas pela conversão inicial deles?',
        'Que pessoa em sua vida você poderia interceder especificamente hoje, por plenitude espiritual, não apenas bem-estar geral?',
        'Como esse modelo de cuidado pastoral ativo desafia orações mais genéricas que você talvez faça?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Samaria Havia Recebido a Palavra de Deus',
          text: t(`Senhor, em Atos 8:14 os apóstolos ouviram que
            "Samaria havia recebido a palavra de Deus". A tua graça
            ultrapassa fronteiras antigas e alcança quem antes estava
            longe. Alarga hoje o meu coração para amar sem barreiras.
            Amém.`),
        },
        meditation: {
          prompt: t(`A chegada do evangelho a Samaria rompe séculos de
            rivalidade — o Espírito une o que o preconceito havia
            separado.`),
          questions: [
            'Existe alguma barreira ou distância com alguém que você precisa deixar cair?',
            'Por quem fora do seu círculo habitual você pode orar hoje?',
            'Como você pode ser instrumento de acolhimento nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ele Vos Batizará no Espírito Santo e em Fogo',
      text: t(`Senhor Jesus, João anunciou: "ele vos batizará no
        Espírito Santo e em fogo." Não apenas purificação suave, mas
        transformação intensa. Que eu não tema o fogo purificador que
        talvez ainda precise passar. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem do fogo, junto com o Espírito Santo,
        sugere que a transformação genuína prometida por João envolve
        purificação real, às vezes desconfortável, não apenas conforto
        suave.`),
      questions: [
        'Que "fogo" purificador você suspeita que ainda precisa passar antes de estar genuinamente transformado?',
        'Como distinguir sofrimento genuinamente purificador de sofrimento sem propósito?',
        'O que ajudaria você a confiar no processo, mesmo quando ele é desconfortável?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vem Após Mim Aquele Que É Mais Poderoso',
          text: t(`Senhor Jesus, em Lucas 3:16 João reconhece que "vem
            após mim aquele que é mais poderoso do que eu, do qual não
            sou digno de desatar a correia das alparcas". Diante da tua
            grandeza, toda autossuficiência humana se inclina. Reina
            sobre mim hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A humildade de João abre espaço para que Cristo
            cresça e ocupe o centro da nossa atenção.`),
          questions: [
            'Onde você tem tentado ocupar o centro em vez de apontar para Cristo?',
            'Como a humildade de João traz liberdade ao seu coração?',
            'O que você quer entregar ao Senhor hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Estando Ele a Orar, o Céu Se Abriu',
      text: t(`Senhor Jesus, o detalhe de Lucas é significativo:
        "estando ele a orar, o céu se abriu." A abertura dos céus
        aconteceu precisamente no contexto de oração. Que minha
        própria oração seja o lugar onde busco essa mesma abertura
        entre céu e terra. Amém.`),
    },
    meditation: {
      prompt: t(`Lucas, mais que os outros evangelhos, enfatiza a
        oração de Jesus como contexto imediato da revelação divina —
        um padrão que se repetiria em outros momentos-chave do
        ministério dele.`),
      questions: [
        'Você associa sua própria oração com expectativa genuína de "céus se abrindo", ou trata como rotina distante?',
        'Como o padrão de Lucas — revelação ligada à oração — poderia moldar sua própria prática devocional?',
        'Que abertura você está buscando através da oração nesta temporada específica?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Espírito Santo Desceu Sobre Ele em Forma Corpórea',
          text: t(`Senhor, em Lucas 3:22 o Espírito desceu sobre Jesus
            "em forma corpórea, como uma pomba". A tua presença não é
            uma ideia vaga; ela se manifesta de modo real na história
            e na minha vida diária. Guia-me hoje pelo teu Espírito.
            Amém.`),
        },
        meditation: {
          prompt: t(`O Espírito Santo unge Jesus visivelmente para a
            missão — o mesmo Espírito que nos capacita no cotidiano.`),
          questions: [
            'Em que decisão de hoje você precisa da direção do Espírito Santo?',
            'Como você pode permanecer sensível à voz de Deus ao longo do dia?',
            'Pelo que você é grato ao Espírito hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tu És o Meu Filho Amado',
      text: t(`Senhor, encerramos esta semana com a voz do céu: "tu
        és o meu Filho amado; em ti me comprazo." Uma declaração
        pessoal e íntima, dirigida diretamente a Jesus. Que eu ouça
        essa mesma declaração pessoal sobre mim, não apenas como
        verdade genérica sobre outros. Amém.`),
    },
    meditation: {
      prompt: t(`A voz se dirige diretamente a Jesus na segunda
        pessoa — comunicação íntima e pessoal, um padrão que convida
        cada um de nós, através da adoção em Cristo, a ouvir também
        essa mesma declaração de amor.`),
      questions: [
        'Esta semana — da promessa de redenção pessoal ao batismo de Jesus — o que te ensinou sobre a intimidade da comunicação de Deus?',
        'Você ouve declarações de amor de Deus como verdades genéricas ou como palavra pessoal e direta a você?',
        'O que significaria receber hoje, pessoalmente, essa mesma declaração: "tu és meu filho amado"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Em Ti Me Comprazo',
          text: t(`Senhor, ao encerrar a semana do Batismo, guardo a
            certeza do amor do Pai em Lucas 3:22: "em ti me comprazo".
            Unido a Cristo, caminho para a próxima semana na segurança
            de quem é amado antes mesmo de agir. Amém.`),
        },
        meditation: {
          prompt: t(`O amor do Pai precede o ministério de Jesus — e
            precede também o nosso serviço diário.`),
          questions: [
            'Que insegurança você pode deixar para trás ao entrar na próxima semana?',
            'Como o amor de Deus muda seu modo de tratar as pessoas?',
            'Com que oração de gratidão você encerra esta semana?',
          ],
        },
      },
    },
  },
];

// 2º Domingo após a Epifania — Isaías 62:1-5 · Salmo 36:5-10 · 1 Coríntios 12:1-11 · João 2:1-11
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Por Amor de Sião Não Me Calarei',
      text: t(`Senhor, Isaías declara em teu nome: "por amor de Sião
        não me calarei... até que saia a sua justiça como um
        resplendor." Persistência incansável em buscar restauração
        para quem amas. Que minha própria intercessão por quem amo
        tenha essa mesma persistência incansável. Amém.`),
    },
    meditation: {
      prompt: t(`A determinação declarada — "não me calarei... não
        descansarei" — comunica compromisso ativo e persistente, não
        espera passiva por mudança eventual.`),
      questions: [
        'Por quem ou por que você tem "não descansado" em oração persistente?',
        'O que sustentaria esse tipo de persistência incansável diante de demora aparente na resposta?',
        'Que causa ou pessoa merece essa mesma intercessão incansável da sua parte agora?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Como o Noivo Se Alegra da Noiva',
          text: t(`Senhor, em Isaías 62:5 declaras uma ternura
            surpreendente: "como o noivo se alegra da noiva, assim se
            alegrará de ti o teu Deus". Não me toleras por obrigação;
            tu te alegras em mim com amor fiel. Descanso hoje nessa
            alegria. Amém.`),
        },
        meditation: {
          prompt: t(`Isaías 62:5 usa a imagem do casamento para revelar
            o afeto profundo de Deus pelo seu povo.`),
          questions: [
            'Você costuma enxergar Deus mais como alguém que te cobra ou como alguém que se alegra em você?',
            'Como essa imagem de alegria transforma sua oração hoje?',
            'Por que você quer agradecer ao Senhor nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Chamar-te-ão por um Nome Novo',
      text: t(`Senhor, prometes: "chamar-te-ão por um nome novo, que
        a boca do Senhor designará." Restauração tão completa que
        muda até a identidade nomeada. Que minha própria
        transformação em ti seja tão real que produza identidade
        genuinamente renovada. Amém.`),
    },
    meditation: {
      prompt: t(`A mudança de nome no contexto bíblico sempre
        significa transformação de identidade e destino — não apenas
        rótulo diferente, mas realidade fundamentalmente nova sendo
        reconhecida.`),
      questions: [
        'Como sua identidade em Cristo já mudou fundamentalmente quem você é, além de apenas rótulos externos?',
        'Que "nome antigo" — identidade de vergonha ou desamparo — você ainda carrega, apesar da promessa de renovação?',
        'O que significaria viver hoje a partir desse "nome novo" que Deus já designou para você?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Serás Uma Coroa de Glória na Mão do Senhor',
          text: t(`Senhor, em Isaías 62:3 prometes ao teu povo
            restaurado: "E serás uma coroa de glória na mão do Senhor,
            e um diadema real na mão do teu Deus." Mesmo quando me
            sinto pequeno, tu me seguras com honra nas tuas mãos.
            Firma hoje o meu valor em ti. Amém.`),
        },
        meditation: {
          prompt: t(`Uma coroa na mão de Deus mostra proteção e honra
            — nosso valor vem de quem nos sustenta.`),
          questions: [
            'Em que situação você tem esquecido que está seguro nas mãos de Deus?',
            'Como lembrar do seu valor em Deus reduz a necessidade de buscar aprovação humana?',
            'Quem precisa ouvir uma palavra de encorajamento sua hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'No Manancial da Vida Está o Teu Manancial',
      text: t(`Senhor, o salmista declara: "pois em ti está o
        manancial da vida; na tua luz vemos a luz." Toda fonte
        genuína de vida e clareza remonta a ti. Que eu busque em ti,
        não em fontes secundárias, a vida e a luz que realmente
        preciso. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem do "manancial" sugere fonte original, não
        apenas um entre muitos recursos disponíveis — tudo que
        genuinamente dá vida remonta, em última análise, a essa
        origem única.`),
      questions: [
        'Onde você tem buscado "manancial de vida" em fontes secundárias, quando a fonte original está disponível?',
        'Como a frase "na tua luz vemos a luz" descreve a forma como só através de Deus conseguimos ver claramente qualquer outra coisa?',
        'Que decisão você precisa reavaliar à luz — literalmente — dessa fonte original?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Tua Benignidade Chega Até aos Céus',
          text: t(`Senhor, o Salmo 36:5 canta: "A tua benignidade,
            Senhor, chega até aos céus, e a tua fidelidade até às
            nuvens." O teu amor não é estreito nem calculado; ele
            enche todo o horizonte. Abre meu coração para confiar na
            tua generosidade hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A benignidade e a fidelidade de Deus no Salmo 36
            são medidas pela imensidão do céu e dos montes.`),
          questions: [
            'Onde você tem esperado pouco da bondade de Deus?',
            'Como a imensidão da fidelidade divina acalma suas preocupações de hoje?',
            'De que maneira você pode refletir essa benignidade com alguém hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Há Diversidade de Dons, Mas o Espírito É o Mesmo',
      text: t(`Senhor, Paulo ensina: "há diversidade de dons, mas o
        Espírito é o mesmo... a cada um, porém, é dada a manifestação
        do Espírito para o proveito comum." Diversidade unida por
        propósito comunitário compartilhado. Que eu valorize meus
        próprios dons e os dos outros como parte de um todo maior.
        Amém.`),
    },
    meditation: {
      prompt: t(`A ênfase final — "para o proveito comum" — situa
        toda diversidade de dons dentro de um propósito
        fundamentalmente comunitário, não competitivo ou
        individualista.`),
      questions: [
        'Você trata seus próprios dons como posse individual ou como recurso "para o proveito comum" da comunidade?',
        'Que dom específico seu você poderia oferecer mais deliberadamente ao bem comum esta semana?',
        'Como reconhecer e celebrar dons diferentes dos seus, sem competição ou comparação?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Repartindo Particularmente a Cada Um Como Quer',
          text: t(`Senhor, em 1 Coríntios 12:11 Paulo lembra que o
            Espírito opera tudo, "repartindo particularmente a cada um
            como quer". Não preciso invejar o dom do outro nem
            desprezar o meu; tu distribuis com sabedoria. Dá-me
            alegria em servir com o que me deste. Amém.`),
        },
        meditation: {
          prompt: t(`A soberania do Espírito na distribuição dos dons
            liberta a igreja tanto da inveja quanto da arrogância.`),
          questions: [
            'Você tem comparado seus dons com os de outras pessoas?',
            'Como aceitar com gratidão a medida que Deus te deu traz paz?',
            'Que serviço simples você pode oferecer hoje com alegria?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eles Não Têm Vinho',
      text: t(`Senhor Jesus, diante da falta em Caná, Maria
        simplesmente observou: "eles não têm vinho" — trazendo a
        necessidade a ti sem prescrever a solução. Ensina-me essa
        mesma confiança de apresentar necessidades reais, confiando
        em ti para a resposta certa. Amém.`),
    },
    meditation: {
      prompt: t(`Maria não instrui Jesus sobre o que fazer — ela
        apenas nomeia o problema e confia que ele saberá como
        responder, um modelo simples de oração confiante.`),
      questions: [
        'Você tende a apresentar problemas a Deus com instruções detalhadas sobre a solução, ou confia simplesmente em nomear a necessidade?',
        'Que necessidade real você precisa simplesmente "nomear" diante de Deus hoje, sem prescrever a resposta?',
        'Como a confiança simples de Maria poderia moldar sua própria forma de trazer pedidos a Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Enchei de Água Essas Talhas',
          text: t(`Senhor Jesus, em João 2:7 pediste aos serventes:
            "Enchei de água essas talhas." Eles não viram vinho
            imediato; apenas carregaram água comum em obediência.
            Ajuda-me a fazer a minha parte simples hoje, confiando que
            a transformação pertence a ti. Amém.`),
        },
        meditation: {
          prompt: t(`O milagre em Caná começa com obediência comum:
            encher talhas de água até a borda antes de qualquer sinal
            visível.`),
          questions: [
            'Qual é a "água comum" que você precisa carregar em obediência hoje?',
            'Você tem esperado ver o milagre antes de dar o passo simples que te cabe?',
            'Como a fidelidade nas pequenas coisas prepara o terreno para a graça?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Fazei Tudo Quanto Ele Vos Disser',
      text: t(`Senhor, Maria instruiu os serventes: "fazei tudo
        quanto ele vos disser" — obediência antecipada, mesmo antes
        de saber qual seria a instrução. Que eu tenha essa mesma
        disposição de obedecer, confiando que tuas instruções, mesmo
        estranhas, levarão a algo bom. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução de Maria é genérica e antecipada — ela
        não sabe ainda o que Jesus pedirá (encher talhas de água era
        instrução estranha) — mas já orienta obediência completa
        antes de qualquer detalhe.`),
      questions: [
        'Você teria obedecido a uma instrução aparentemente estranha, como encher talhas de água esperando vinho?',
        'O que significaria adotar essa mesma disposição — obediência antecipada, confiando no resultado antes de entender o processo?',
        'Que instrução aparentemente estranha de Deus você tem resistido seguir, apesar de reconhecê-la?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Guardaste Até Agora o Bom Vinho',
          text: t(`Senhor Jesus, em João 2:10 o mestre-sala se admira:
            "tu guardaste até agora o bom vinho". Enquanto o mundo
            oferece o melhor primeiro e depois decepciona, a tua
            graça nunca se esgota. Confio que o melhor da tua obra
            ainda está diante de mim. Amém.`),
        },
        meditation: {
          prompt: t(`O "bom vinho" guardado até agora mostra que a
            generosidade de Cristo supera nossas expectativas
            humanas.`),
          questions: [
            'Onde você tem pensado que o melhor já passou e nada novo pode surgir?',
            'Como a abundância de Cristo em Caná renova sua esperança hoje?',
            'Por que você quer agradecer a Jesus nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Manifestou a Sua Glória',
      text: t(`Senhor, encerramos esta semana com a conclusão: "assim
        deu Jesus início aos seus sinais em Caná da Galiléia, e
        manifestou a sua glória; e os seus discípulos creram nele."
        Um milagre discreto, numa festa comum, revelou glória e gerou
        fé genuína. Que eu reconheça tua glória também nos momentos
        comuns da minha semana. Amém.`),
    },
    meditation: {
      prompt: t(`O primeiro sinal de Jesus acontece não num templo
        ou evento religioso formal, mas numa festa de casamento comum
        — glória divina revelada em meio à celebração humana
        ordinária.`),
      questions: [
        'Esta semana — da persistência de Isaías à confiança simples de Maria — o que te ensinou sobre reconhecer Deus em momentos comuns?',
        'Você reconhece a glória de Deus mais em contextos formalmente religiosos ou também em celebrações e momentos comuns da vida?',
        'Que "primeiro sinal" — pequeno, discreto — Deus pode estar realizando na sua própria vida agora, ainda não plenamente reconhecido?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E os Seus Discípulos Creram Nele',
          text: t(`Senhor Jesus, em João 2:11 o sinal em Caná gerou fé:
            "e os seus discípulos creram nele". Ao encerrar esta
            semana, peço que os sinais discretos do teu cuidado
            fortaleçam a minha fé para a próxima semana. Amém.`),
        },
        meditation: {
          prompt: t(`Cada sinal da graça de Cristo tem um propósito:
            aprofundar nossa confiança nele no dia a dia.`),
          questions: [
            'Que sinal do cuidado de Deus fortaleceu sua fé nesta semana?',
            'Com que confiança você entra na próxima semana?',
            'Quem precisa ouvir um testemunho simples de fé sua nos próximos dias?',
          ],
        },
      },
    },
  },
];

// 3º Domingo após a Epifania — Neemias 8:1-3, 5-6, 8-10 · Salmo 19 · 1 Coríntios 12:12-31a · Lucas 4:14-21
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Os Ouvidos de Todo o Povo Estavam Atentos',
      text: t(`Senhor, quando Esdras leu a lei, "os ouvidos de todo o
        povo estavam atentos ao livro." Atenção coletiva e deliberada
        à tua Palavra, sustentada por horas. Que eu cultive essa
        mesma disposição de escuta atenta e prolongada, não apressada.
        Amém.`),
    },
    meditation: {
      prompt: t(`A leitura durou "desde a alva até o meio-dia" — um
        período extenso de atenção sustentada, num tempo sem
        distrações modernas, mas ainda assim exigindo disciplina
        genuína de concentração.`),
      questions: [
        'Você consegue sustentar atenção prolongada à Palavra de Deus, ou sua leitura tende a ser rápida e fragmentada?',
        'O que ajudaria você a cultivar esse tipo de escuta atenta e sustentada?',
        'Como a disciplina coletiva desse povo — todos atentos juntos — poderia inspirar prática comunitária de escuta hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Louvaram ao Senhor, e Se Inclinaram',
          text: t(`Senhor, em Neemias 8:6, ao ouvir a Palavra, todo o
            povo respondeu: "Amém, amém! levantando as suas mãos; e
            inclinaram-se e adoraram ao Senhor." A escuta verdadeira
            sempre desemboca em adoração humilde. Inclina hoje o meu
            coração diante da tua verdade. Amém.`),
        },
        meditation: {
          prompt: t(`Ouvir a Escritura em Neemias 8 não é apenas
            exercício intelectual; é encontro que gera reverência e
            louvor.`),
          questions: [
            'Sua leitura bíblica tem levado você à adoração ou apenas ao acúmulo de informação?',
            'Qual versículo recente despertou gratidão sincera em você?',
            'Como você pode responder com um "amém" prático hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Alegria do Senhor É a Vossa Força',
      text: t(`Senhor, diante do povo chorando ao ouvir a lei,
        Neemias instruiu: "não vos entristeçais... porque a alegria
        do Senhor é a vossa força." Alegria genuína, não como negação
        da seriedade, mas como fonte real de força. Que essa alegria
        sustente minha própria caminhada hoje. Amém.`),
    },
    meditation: {
      prompt: t(`O choro do povo, provavelmente por reconhecer sua
        própria falha diante da lei, é redirecionado não para mais
        culpa, mas para alegria — um movimento pastoral que evita
        tanto superficialidade quanto desespero paralisante.`),
      questions: [
        'Você já confundiu seriedade espiritual genuína com tristeza permanente, esquecendo que "a alegria do Senhor" é força real?',
        'Como buscar alegria genuína sem minimizar convicção séria sobre suas próprias falhas?',
        'O que significaria, hoje, buscar força específica nessa alegria, não em outra fonte?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Enviai Porções aos Que Não Têm Nada Preparado',
          text: t(`Senhor, em Neemias 8:10 a alegria da festa vem junto
            com a generosidade: "ide, comei as gorduras, e bebei as
            doçuras, e enviai porções aos que não têm nada preparado".
            Alegria que não se fecha em si mesma transborda para quem
            tem falta. Abre hoje minhas mãos para partilhar. Amém.`),
        },
        meditation: {
          prompt: t(`Na ética bíblica, celebrar diante de Deus inclui
            lembrar de quem não tem o suficiente na mesa.`),
          questions: [
            'Quem ao seu redor precisa receber uma "porção" da sua alegria ou dos seus recursos hoje?',
            'Como você pode tornar suas celebrações mais inclusivas?',
            'Pelo que você é grato hoje que pode partilhar com alguém?',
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
        Palavra, não obrigação amarga. Cultiva esse mesmo prazer em
        mim. Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem sensorial — mais doce que mel, mais
        desejável que ouro — descreve uma relação com a Palavra que
        vai além do dever, tocando prazer genuíno e desejo profundo.`),
      questions: [
        'Sua relação com a Escritura é mais dever cumprido ou deleite genuíno buscado ativamente?',
        'Que passagem específica da Palavra já foi, para você, verdadeiramente "mais doce que o mel"?',
        'O que ajudaria você a redescobrir esse tipo de prazer genuíno na leitura bíblica?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Os Céus Declaram a Glória de Deus',
          text: t(`Senhor, o Salmo 19:1 abre lembrando que "os céus
            declaram a glória de Deus e o firmamento anuncia a obra
            das suas mãos". Antes mesmo de abrir o livro, a criação
            inteira já prega a tua fidelidade. Abre meus olhos para ler
            a tua glória ao meu redor hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 19 une duas revelações: a criação que
            fala em silêncio e a Escritura que ilumina a alma.`),
          questions: [
            'Quando foi a última vez que você parou para contemplar a criação como testemunho de Deus?',
            'Como a beleza do mundo ao redor acalma sua pressa?',
            'O que na criação hoje desperta louvor em você?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Todos os Membros do Corpo São Um Só Corpo',
      text: t(`Senhor, Paulo ensina: "assim como o corpo é um, e tem
        muitos membros... assim também é Cristo." Unidade genuína que
        não elimina diversidade, mas a integra em propósito comum.
        Que eu valorize meu papel específico na comunidade, sem
        competir nem me isolar. Amém.`),
    },
    meditation: {
      prompt: t(`A metáfora do corpo enfatiza interdependência
        radical — "se um membro padece, todos os membros padecem com
        ele" — uma unidade que exige participação ativa de cada
        parte, não apenas coexistência passiva.`),
      questions: [
        'Você vive sua fé mais como membro interdependente de um corpo, ou como indivíduo isolado?',
        'Que "membro" da sua comunidade você tem negligenciado, esquecendo que seu sofrimento afeta a todos?',
        'Como reconhecer e valorizar seu próprio papel específico, mesmo que pareça "menos honroso" que outros?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Pode o Olho Dizer à Mão: Não Tenho Necessidade de Ti',
          text: t(`Senhor, em 1 Coríntios 12:21 Paulo corrige nossa
            autossuficiência: "o olho não pode dizer à mão: Não tenho
            necessidade de ti". Preciso dos irmãos que pensam e servem
            diferente de mim. Ensina-me a valorizar cada membro do teu
            corpo hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A diversidade na igreja não é defeito a corrigir,
            mas projeto intencional de Deus para que ninguém se baste
            sozinho.`),
          questions: [
            'De quem na sua comunidade você tem mais dificuldade de reconhecer que precisa?',
            'Onde a autossuficiência tem isolado você?',
            'Como você pode agradecer hoje por alguém com dons diferentes dos seus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Espírito do Senhor Está Sobre Mim',
      text: t(`Senhor Jesus, na sinagoga de Nazaré, leste: "o
        Espírito do Senhor está sobre mim, porquanto me ungiu para
        anunciar boas novas aos pobres." Tua missão declarada
        explicitamente desde o início — boas novas concretas para os
        marginalizados. Que eu compartilhe dessa mesma missão
        declarada. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus escolhe deliberadamente esta passagem de
        Isaías para inaugurar publicamente seu ministério — uma
        declaração de missão clara e específica, não vaga ou
        genérica.`),
      questions: [
        'Você tem uma "declaração de missão" tão clara quanto essa para sua própria vida de fé?',
        'Como essa missão específica — boas novas aos pobres, liberdade aos cativos — desafia uma fé que seja apenas privada e individual?',
        'Que grupo específico de "pobres" ou "cativos" você é chamado a servir concretamente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Pôr em Liberdade os Oprimidos',
          text: t(`Senhor Jesus, em Lucas 4:18 declaraste que foste
            enviado "para pôr em liberdade os oprimidos". O teu
            evangelho não apenas consola por dentro, mas rompe cadeias
            reais de opressão e dor. Usa-me hoje como instrumento de
            alívio e liberdade para alguém. Amém.`),
        },
        meditation: {
          prompt: t(`A unção de Jesus em Lucas 4 traz restauração
            integral: boas novas aos pobres, vista aos cegos e
            liberdade aos oprimidos.`),
          questions: [
            'De que peso ou opressão você precisa pedir liberdade a Cristo hoje?',
            'Quem ao seu redor está oprimido e precisa do seu apoio concreto?',
            'Como você pode refletir o cuidado libertador de Jesus esta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Hoje Se Cumpriu Esta Escritura',
      text: t(`Senhor, depois de ler a profecia, declaraste: "hoje se
        cumpriu esta escritura aos vossos ouvidos." Não promessa
        distante, mas realidade presente, imediata. Que eu reconheça
        tuas promessas se cumprindo hoje, não apenas em algum futuro
        distante. Amém.`),
    },
    meditation: {
      prompt: t(`A palavra "hoje" é central e deliberada — Jesus
        não fala de cumprimento futuro distante, mas de realidade já
        presente, ativa naquele exato momento, diante daquela
        audiência específica.`),
      questions: [
        'Você trata as promessas de Deus mais como realidade "hoje" presente ou como esperança distante para o futuro?',
        'Que promessa específica você precisa reconhecer como já se cumprindo, não apenas esperada para depois?',
        'O que significaria viver hoje com essa mesma urgência de presente, não de futuro distante?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Os Olhos de Todos Estavam Fitados Nele',
          text: t(`Senhor Jesus, em Lucas 4:20 "os olhos de todos na
            sinagoga estavam fitos nele". Quando fechaste o livro, toda
            a atenção se voltou para a tua pessoa. Que os meus olhos
            também permaneçam fixos em ti em meio às tarefas de hoje.
            Amém.`),
        },
        meditation: {
          prompt: t(`A Escritura inteira aponta para Cristo — quando
            ele fecha o rolo, ele mesmo é o cumprimento vivo do que
            foi lido.`),
          questions: [
            'O que tem desviado os seus olhos de Jesus nesta semana?',
            'Como você pode manter o foco nele durante o dia de hoje?',
            'Que verdade sobre Jesus você quer guardar no coração?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Todos Lhe Davam Testemunho',
      text: t(`Senhor, encerramos esta semana com a reação inicial:
        "todos lhe davam testemunho, e se admiravam das palavras de
        graça que saíam da sua boca." Antes da rejeição que viria
        logo depois, houve admiração genuína. Que minha própria
        palavra carregue essa mesma graça reconhecível. Amém.`),
    },
    meditation: {
      prompt: t(`A reação inicial positiva ("admiravam") precede,
        no mesmo capítulo, uma virada dramática para rejeição —
        lembrando que reconhecimento inicial não garante aceitação
        contínua, especialmente quando a mensagem se torna desafiadora.`),
      questions: [
        'Esta semana — da leitura atenta de Neemias à missão declarada de Jesus — o que te ensinou sobre a Palavra que produz tanto alegria quanto desafio?',
        'Suas próprias palavras carregam "graça" reconhecível pelos outros, ou tendem para outra qualidade?',
        'O que você quer levar desta semana sobre viver a missão de Cristo concretamente, mesmo sabendo que nem sempre será bem recebida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Apregoar o Ano Aceitável do Senhor',
          text: t(`Senhor Jesus, ao encerrar esta semana, guardo o
            anúncio de Lucas 4:19: vieste "apregoar o ano aceitável
            do Senhor". Entro na próxima semana sabendo que vivo num
            tempo de favor imerecido e graça aberta. Amém.`),
        },
        meditation: {
          prompt: t(`O "ano aceitável do Senhor" é o tempo presente da
            graça de Cristo oferecida livremente.`),
          questions: [
            'Como viver na certeza do favor de Deus muda sua disposição para a próxima semana?',
            'A quem você pode anunciar uma palavra de graça nos próximos dias?',
            'Pelo que você quer agradecer ao fechar esta semana?',
          ],
        },
      },
    },
  },
];

// 4º Domingo após a Epifania — Jeremias 1:4-10 · Salmo 71:1-6 · 1 Coríntios 13:1-13 · Lucas 4:21-30
const week5: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Antes Que Eu Te Formasse no Ventre Te Conheci',
      text: t(`Senhor, disseste a Jeremias: "antes que eu te
        formasse no ventre te conheci... às nações te dei por
        profeta." Um chamado e propósito que existiam antes mesmo do
        nascimento. Que eu viva a partir dessa identidade já dada,
        não de uma que preciso conquistar. Amém.`),
    },
    meditation: {
      prompt: t(`Deus fala do conhecimento e propósito para
        Jeremias como já estabelecidos antes do nascimento — uma
        identidade concedida, não construída ao longo do tempo por
        conquista pessoal.`),
      questions: [
        'Você vive mais a partir de uma identidade já dada por Deus, ou de uma que sente precisar constantemente provar?',
        'Como a ideia de ser "conhecido" por Deus antes mesmo de nascer muda sua percepção sobre seu propósito?',
        'O que significaria confiar que seu valor já estava estabelecido antes de qualquer conquista sua?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Digas: Eu Sou Um Menino',
          text: t(`Senhor, quando Jeremias alegou incapacidade em
            Jeremias 1:7, respondeste com firmeza: "Não digas: Eu sou
            um menino; porque a todos a quem eu te enviar, irás." As
            minhas desculpas de pequenez não limitam o que podes fazer
            através de mim. Dá-me coragem para ir aonde me envias.
            Amém.`),
        },
        meditation: {
          prompt: t(`Deus não nega a juventude ou limitação de Jeremias,
            mas mostra que a suficiência está em quem envia, não em
            quem vai.`),
          questions: [
            'Qual desculpa de incapacidade você tem usado para adiar algo que Deus te pediu?',
            'Como a promessa de envio muda sua confiança hoje?',
            'Que passo simples você pode dar apesar do medo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Temas Diante Deles',
      text: t(`Senhor, diante do medo de Jeremias, prometeste: "não
        temas diante deles; pois eu sou contigo para te livrar." O
        chamado não elimina o medo instantaneamente, mas oferece
        presença suficiente para enfrentá-lo. Sustenta-me nos meus
        próprios momentos de medo diante de desafios reais. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa não nega a realidade de oposição —
        "diante deles" reconhece adversários reais — mas garante
        presença de Deus como resposta suficiente, não eliminação da
        dificuldade.`),
      questions: [
        'Que medo específico você enfrenta hoje diante de um chamado ou responsabilidade real?',
        'Como a promessa de presença ("eu sou contigo"), não de ausência de perigo, muda sua forma de enfrentar esse medo?',
        'O que ajudaria você a confiar nessa presença suficiente, mesmo sem eliminação completa da dificuldade?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Que Ponho as Minhas Palavras na Tua Boca',
          text: t(`Senhor, em Jeremias 1:9 estendeste a mão, tocaste a
            boca do profeta e disseste: "Eis que ponho as minhas
            palavras na tua boca." Não preciso falar com sabedoria
            inventada; basta transmitir com fidelidade o que recebo de
            ti. Toca hoje os meus lábios. Amém.`),
        },
        meditation: {
          prompt: t(`O toque de Deus nos lábios de Jeremias capacita o
            mensageiro — Deus sempre supre o que ordena.`),
          questions: [
            'Em que conversa difícil de hoje você precisa pedir que Deus coloque palavras sábias na sua boca?',
            'Como a fidelidade à Palavra traz segurança ao falar?',
            'Que palavra de encorajamento você pode oferecer a alguém hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tu És a Minha Rocha e a Minha Fortaleza',
      text: t(`Senhor, o salmista declara: "em ti me tenho apoiado
        desde que nasci; tu és aquele que me tiraste das entranhas de
        minha mãe." Confiança contínua, desde sempre, não apenas em
        crises específicas. Que minha própria confiança em ti seja
        assim — o fio contínuo de toda a minha existência. Amém.`),
    },
    meditation: {
      prompt: t(`A confiança descrita não é resposta a uma crise
        específica, mas padrão de vida inteira — "desde a minha
        mocidade... desde que nasci" — dependência constante, não
        apenas emergencial.`),
      questions: [
        'Sua confiança em Deus é mais um padrão constante de vida ou uma resposta acionada apenas em crises?',
        'Que "rocha" você tem buscado além de Deus para estabilidade — e ela realmente sustenta?',
        'Como cultivar uma confiança contínua, não apenas episódica, em Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Nunca Me Deixes Confundido',
          text: t(`Senhor, o Salmo 71:1 abre com um pedido direto: "Em
            ti, Senhor, confio; nunca me deixes confundido." Quando o
            chão parece instável e as vozes ao redor pressionam,
            ancora minha mente na tua verdade para que eu não perca o
            rumo. Amém.`),
        },
        meditation: {
          prompt: t(`Confiar no Senhor é a âncora que impede a alma de
            ser levada pela confusão ou pela vergonha.`),
          questions: [
            'Que situação atual tem gerado mais confusão ou dúvida em você?',
            'Como você pode reafirmar sua confiança em Deus agora?',
            'Por qual livramento passado você quer agradecer hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se Não Tivesse Amor, Nada Seria',
      text: t(`Senhor, Paulo declara: "ainda que eu falasse as
        línguas dos homens e dos anjos... e não tivesse amor, nada
        seria." Todo dom espiritual, sem amor, se esvazia de sentido
        real. Examina se meus próprios dons e serviços nascem de amor
        genuíno, não apenas de capacidade ou obrigação. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo lista sucessivamente os dons mais impressionantes
        — línguas, profecia, fé que move montanhas, generosidade
        radical — e declara todos vazios sem amor, um padrão
        deliberadamente extremo para enfatizar o ponto.`),
      questions: [
        'Você já exerceu um dom ou serviço genuíno, mas sem o amor que lhe daria sentido real?',
        'Como distinguir entre capacidade impressionante e amor genuíno como motivação real de uma ação?',
        'Que área do seu serviço a Deus precisa ser reexaminada quanto à motivação real por trás dela?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Amor É Sofredor, É Benigno',
          text: t(`Senhor, em 1 Coríntios 13:4-5 descreves o amor que
            não é sentimento vago, mas prática paciente: "O amor é
            sofredor, é benigno; o amor não é invejoso... não se
            irrita." Ensina-me a amar assim hoje nas pequenas
            frustrações de casa e do trabalho. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo define o amor por verbos concretos de
            paciência, bondade e mansidão no trato diário.`),
          questions: [
            'Qual qualidade do amor em 1 Coríntios 13 você mais precisa praticar hoje (paciência, benignidade, não se irritar)?',
            'Com quem você tem perdido a paciência com facilidade ultimamente?',
            'Como o amor paciente de Cristo por você inspira paciência com os outros?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nenhum Profeta É Aceito na Sua Terra',
      text: t(`Senhor Jesus, depois da admiração inicial, declaraste:
        "nenhum profeta é aceito na sua terra" — e a multidão se
        encheu de ira. Familiaridade pode gerar resistência, não
        reverência. Ajuda-me a reconhecer tua voz mesmo quando vem de
        onde menos espero — inclusive de quem já conheço bem. Amém.`),
    },
    meditation: {
      prompt: t(`A reação da multidão muda drasticamente quando
        Jesus cita exemplos de Elias e Eliseu servindo estrangeiros —
        familiaridade combinada com favoritismo nacional se transforma
        rapidamente em hostilidade.`),
      questions: [
        'Você já resistiu a uma verdade ou pessoa precisamente porque a familiaridade tornava difícil vê-la com reverência genuína?',
        'Como a citação de Jesus sobre Elias e Eliseu servindo estrangeiros desafia favoritismo baseado em pertencimento a um grupo?',
        'Que voz familiar — de alguém que você já conhece bem — você pode estar desconsiderando precisamente por familiaridade?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Muitos Leprosos Havia em Israel',
          text: t(`Senhor Jesus, em Lucas 4:27 lembraste que Deus
            enviou Elias e Eliseu para além das fronteiras esperadas.
            A tua graça não cabe nos nossos cercados de preferência.
            Livra-me de achar que tenho exclusividade sobre o teu
            cuidado e abre meu coração para todos. Amém.`),
        },
        meditation: {
          prompt: t(`A misericórdia de Deus frequentemente surpreende
            alcançando quem menos esperávamos.`),
          questions: [
            'Você já ficou incomodado quando Deus abençoou alguém fora do seu grupo?',
            'Como a amplitude da graça de Deus desafia nossos preconceitos?',
            'Por quem fora do seu círculo você pode orar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Passando pelo Meio Deles, Seguiu Seu Caminho',
      text: t(`Senhor Jesus, diante da multidão furiosa tentando te
        precipitar do despenhadeiro, "passando pelo meio deles, seguiu
        o seu caminho." Uma serenidade impressionante diante de
        hostilidade violenta e imediata. Ensina-me essa mesma
        serenidade quando enfrento oposição inesperada. Amém.`),
    },
    meditation: {
      prompt: t(`A cena termina com autoridade tranquila, não
        confronto ou fuga desesperada — Jesus simplesmente atravessa a
        multidão hostil e continua seu caminho, mantendo o controle
        mesmo em perigo real.`),
      questions: [
        'Você consegue manter serenidade diante de hostilidade inesperada, ou tende a reagir com pânico ou confronto?',
        'O que sustentaria esse tipo de calma que Jesus demonstra, mesmo diante de perigo real e imediato?',
        'Que situação hostil você precisa atravessar esta semana com essa mesma serenidade confiante?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos na Sinagoga Se Encheram de Ira',
          text: t(`Senhor Jesus, em Lucas 4:28 a verdade que disseste
            despertou ira em quem preferia elogios fáceis. Dá-me um
            coração humilde para receber a tua palavra mesmo quando ela
            confronta o meu orgulho. Amém.`),
        },
        meditation: {
          prompt: t(`A verdade de Cristo às vezes fere nosso orgulho
            antes de nos curar — receber correção é sinal de
            maturidade.`),
          questions: [
            'Como você costuma reagir quando a Escritura confronta uma atitude sua?',
            'Que verdade difícil você precisa aceitar com humildade hoje?',
            'Como a mansidão de Jesus te ajuda a responder sem ira?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Maior Destes É o Amor',
      text: t(`Senhor, encerramos esta semana com a conclusão de
        Paulo: "agora, pois, permanecem a fé, a esperança, o amor,
        estes três; mas o maior destes é o amor." Diante da rejeição
        que Jesus enfrentou nesta mesma semana, o amor permanece o
        padrão mais alto e duradouro. Que eu priorize esse amor acima
        de tudo o mais. Amém.`),
    },
    meditation: {
      prompt: t(`A conclusão de Paulo sobre o primado do amor ganha
        peso adicional lida ao lado da rejeição que Jesus sofreu nesta
        mesma semana — mesmo diante de hostilidade, o amor permanece
        o padrão supremo, não vingança ou retirada.`),
      questions: [
        'Esta semana — do chamado antes do nascimento à serenidade de Jesus diante da hostilidade — o que te ensinou sobre viver com propósito e amor genuínos?',
        'Você prioriza genuinamente o amor acima de fé impressionante ou esperança abstrata na sua vida prática?',
        'O que você quer levar desta semana para continuar priorizando esse amor, mesmo diante de rejeição ou dificuldade?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Amor Nunca Falha',
          text: t(`Senhor, ao encerrar esta semana, guardo a certeza de
            1 Coríntios 13:8: "O amor nunca falha." Tudo o mais passa,
            mas o amor que vem de ti permanece para sempre. Levo esse
            amor firme para a próxima semana. Amém.`),
        },
        meditation: {
          prompt: t(`O amor de Deus é a única realidade que atravessa o
            tempo sem se desgastar.`),
          questions: [
            'Onde você precisa escolher o amor que não falha na próxima semana?',
            'O que você aprendeu sobre o coração de Deus nestes dias?',
            'Com que gratidão você encerra esta semana?',
          ],
        },
      },
    },
  },
];

// 5º Domingo após a Epifania — Isaías 6:1-8 · Salmo 138 · 1 Coríntios 15:1-11 · Lucas 5:1-11
const week6: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Ai de Mim! Pois Estou Perdido',
      text: t(`Senhor, Isaías viu-te "assentado sobre um alto e
        sublime trono" e a primeira reação não foi admiração serena,
        mas: "ai de mim! pois estou perdido; porque sou homem de
        lábios impuros." A visão da tua santidade expõe, antes de
        qualquer coisa, minha própria condição real. Amém.`),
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
    occurrences: {
      2: {
        prayer: {
          title: 'Santo, Santo, Santo É o Senhor dos Exércitos',
          text: t(`Senhor, os serafins clamavam em Isaías 6:3: "Santo,
            santo, santo é o Senhor dos Exércitos; toda a terra está
            cheia da sua glória." A tua santidade não é fria nem
            distante; ela enche a criação com a tua glória. Que eu
            caminhe hoje com reverência diante de quem tu és. Amém.`),
        },
        meditation: {
          prompt: t(`O cântico tríplice dos serafins lembra que a
            glória de Deus preenche toda a terra — não apenas o
            templo.`),
          questions: [
            'Onde você tem percebido a glória de Deus no mundo comum ao seu redor?',
            'Como a reverência diante da santidade de Deus muda suas escolhas de hoje?',
            'Que atitude de adoração você quer cultivar nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Tua Iniqüidade Foi Tirada',
      text: t(`Senhor, depois que o serafim tocou os lábios de
        Isaías com a brasa purificadora e disse "a tua iniqüidade foi
        tirada," ouviste perguntar: "a quem enviarei?" E Isaías, já
        purificado, respondeu: "eis-me aqui, envia-me a mim." A
        disponibilidade dele veio depois da purificação. Purifica-me
        também, Senhor. Amém.`),
    },
    meditation: {
      prompt: t(`A ordem importa: primeiro a purificação, depois o
        convite à missão. Isaías não foi enviado apesar da impureza,
        mas depois de lidar com ela genuinamente.`),
      questions: [
        'Você tenta se oferecer para servir a Deus antes de lidar honestamente com o que precisa ser purificado em você?',
        'O que significaria, hoje, responder "eis-me aqui, envia-me" a um chamado que você tem evitado?',
        'Que "brasa purificadora" — processo doloroso mas necessário — você talvez esteja evitando?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis-me Aqui, Envia-me a Mim',
          text: t(`Senhor, em Isaías 6:8, depois do perdão recebido, a
            resposta do profeta é imediata: "Eis-me aqui, envia-me a
            mim." A graça que perdoa não nos deixa parados; ela nos
            coloca em movimento para servir. Envia-me hoje para amar
            quem está perto. Amém.`),
        },
        meditation: {
          prompt: t(`O perdão em Isaías 6 liberta o coração da culpa
            para responder com disponibilidade alegre ao chamado de
            Deus.`),
          questions: [
            'Que serviço simples Deus está colocando diante de você hoje?',
            'O que tem impedido você de dizer "eis-me aqui" com prontidão?',
            'Como a certeza do perdão te dá coragem para servir?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Embora o Senhor Seja Excelso, Atenta para o Humilde',
      text: t(`Senhor, o salmista declara: "ainda que o Senhor é
        excelso, contudo atenta para o humilde; mas ao soberbo,
        conhece-o de longe." Tua grandeza não te distancia dos
        pequenos — pelo contrário, te aproxima especificamente deles.
        Que eu busque essa proximidade através da humildade, não da
        autossuficiência. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo estabelece uma correlação direta —
        excelência divina combinada com atenção específica ao humilde,
        e distância deliberada do soberbo — desafiando qualquer
        suposição de que grandeza divina implica distância dos
        pequenos.`),
      questions: [
        'Você busca proximidade com Deus através de humildade genuína, ou tenta impressioná-lo com realizações?',
        'Como essa correlação — excelência que se aproxima do humilde — desafia noções comuns sobre poder e distância?',
        'O que significaria cultivar mais humildade genuína, confiando que isso te aproxima, não te diminui?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'No Dia em Que Clamei, Me Escutaste',
          text: t(`Senhor, o Salmo 138:3 testemunha: "No dia em que eu
            clamei, me escutaste; e alentaste com força a minha alma."
            Não apenas ouves de longe; tu fortaleces por dentro quem
            te busca. Renova hoje a força da minha alma. Amém.`),
        },
        meditation: {
          prompt: t(`A resposta de Deus à oração muitas vezes vem como
            vigor interior ("alentaste com força a minha alma") antes
            mesmo de a situação externa mudar.`),
          questions: [
            'Em que momento recente você sentiu Deus fortalecer sua alma por dentro?',
            'Por que você quer louvar a Deus de todo o coração hoje?',
            'Como você pode encorajar alguém cansado hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Sou o Menor dos Apóstolos',
      text: t(`Senhor, Paulo confessa: "sou o menor dos apóstolos,
        que nem sou digno de ser chamado apóstolo, porque persegui a
        igreja de Deus. Mas pela graça de Deus sou o que sou." Sua
        identidade final se apoia inteiramente em graça, não em
        mérito próprio. Que a minha também. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não esconde seu passado como perseguidor da
        igreja — ele o usa explicitamente como pano de fundo para
        enfatizar que sua posição atual depende inteiramente da graça,
        não de qualquer mérito acumulado.`),
      questions: [
        'Existe algo do seu passado que você esconde em vez de usar como testemunho de como a graça de Deus te transformou?',
        'Você atribui sua posição atual mais à graça de Deus ou ao seu próprio mérito e esforço?',
        'Como a honestidade de Paulo sobre sua própria indignidade fortalece, em vez de enfraquecer, seu testemunho?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Sua Graça Para Comigo Não Foi Vã',
          text: t(`Senhor, em 1 Coríntios 15:10 Paulo reconhece: "a sua
            graça para comigo não foi vã; antes trabalhei muito mais
            do que todos eles; todavia não eu, mas a graça de Deus,
            que está comigo". A graça não gera preguiça, mas serviço
            alegre sustentado por ti. Amém.`),
        },
        meditation: {
          prompt: t(`Receber a graça de Deus com gratidão produz
            fidelidade ativa — sabemos que é Deus quem opera em nós.`),
          questions: [
            'Como a graça de Deus tem motivado seu trabalho e serviço nesta semana?',
            'Onde você precisa lembrar que não trabalha sozinho, mas com a graça de Deus?',
            'Pelo que você é grato na sua caminhada com Cristo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Sobre Tua Palavra Lançarei as Redes',
      text: t(`Senhor Jesus, depois de uma noite inteira sem pescar
        nada, Simão respondeu ao teu pedido: "trabalhamos a noite
        toda, e nada apanhamos; mas, sobre tua palavra, lançarei as
        redes." Obediência apesar da experiência contrária e do
        cansaço. Ensina-me essa mesma disposição de confiar na tua
        palavra acima da minha própria experiência. Amém.`),
    },
    meditation: {
      prompt: t(`Simão era pescador experiente — ele sabia,
        profissionalmente, que pescar de dia depois de uma noite sem
        sucesso era improvável — e ainda assim escolheu obedecer
        apesar do próprio conhecimento experiente.`),
      questions: [
        'Você já obedeceu a uma instrução de Deus apesar de sua própria experiência ou conhecimento sugerir o contrário?',
        'O que ajudaria você a confiar na palavra de Deus mesmo quando ela contradiz sua avaliação profissional ou experiente?',
        'Que "rede" você precisa lançar novamente hoje, apesar do cansaço de tentativas anteriores sem sucesso?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Faze-te ao Mar Alto',
          text: t(`Senhor Jesus, em Lucas 5:4 disseste a Simão: "Faze-te
            ao mar alto, e lançai as vossas redes para pescar." Às
            vezes me contento com a beira rasa e segura, com medo de
            arriscar na tua palavra. Dá-me coragem para avançar para o
            mar alto hoje. Amém.`),
        },
        meditation: {
          prompt: t(`"Faze-te ao mar alto" é um convite para sair da
            zona rasa de controle e confiar na direção de Jesus.`),
          questions: [
            'Em que área você tem permanecido na "beira rasa" por medo de arriscar?',
            'O que significa obedecer a Jesus "ao mar alto" na sua rotina hoje?',
            'Que passo de fé você pode dar nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Retira-te de Mim, Senhor, Porque Sou um Homem Pecador',
      text: t(`Senhor, diante da pesca milagrosa, Simão Pedro
        "prostrou-se aos pés de Jesus, dizendo: retira-te de mim,
        Senhor, porque sou um homem pecador." Um encontro genuíno com
        teu poder revela, primeiro, minha própria condição real. Que
        eu tenha essa mesma honestidade diante de manifestações claras
        da tua presença. Amém.`),
    },
    meditation: {
      prompt: t(`A reação de Pedro — pedir distância, não
        proximidade, diante do milagre — ecoa a mesma resposta de
        Isaías diante da visão do trono: encontro genuíno com o
        sagrado expõe primeiro nossa própria condição, antes de
        qualquer outra coisa.`),
      questions: [
        'Você já teve uma experiência tão clara do poder de Deus que sua primeira reação foi consciência da própria indignidade?',
        'Como essa honestidade de Pedro — em vez de orgulho pelo milagre presenciado — modela humildade genuína?',
        'O que impede você de ter esse tipo de encontro genuinamente revelador com a presença de Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Temas; de Agora em Diante Serás Pescador de Homens',
          text: t(`Senhor Jesus, diante da confissão de Pedro em Lucas
            5:10, não o rejeitaste; pelo contrário, disseste: "Não
            temas; de agora em diante serás pescador de homens." A tua
            graça transforma quem se reconhece pecador em instrumento
            do teu Reino. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus responde à indignidade confessada de Pedro
            com "não temas" e um novo propósito — a graça sempre
            restaura e envia.`),
          questions: [
            'Onde suas falhas têm feito você achar que não serve mais para Deus?',
            'Como o "não temas" de Jesus renova seu ânimo hoje?',
            'A quem você pode estender essa mesma graça hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deixaram Tudo e o Seguiram',
      text: t(`Senhor, encerramos esta semana com a resposta final:
        "levando eles os barcos para a terra, deixaram tudo e o
        seguiram." No auge do sucesso profissional — a maior pesca
        de suas vidas — eles escolheram deixar tudo por ti. Que meu
        próprio sucesso nunca me impeça de responder ao teu chamado.
        Amém.`),
    },
    meditation: {
      prompt: t(`O momento da resposta é irônico e significativo —
        precisamente quando tiveram sua maior pesca, seu maior
        sucesso profissional, eles escolhem abandonar tudo para
        seguir Jesus, não esperar por um momento de fracasso.`),
      questions: [
        'Esta semana — da purificação de Isaías à obediência apesar do cansaço de Pedro — o que te ensinou sobre resposta genuína ao chamado de Deus?',
        'Você conseguiria deixar sucesso real e presente para seguir um chamado maior, como os discípulos fizeram aqui?',
        'O que você quer levar desta semana para responder ao chamado de Deus com essa mesma prontidão radical?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Aperfeiçoará o Que Me Toca',
          text: t(`Senhor, ao encerrar esta semana, descanso na
            promessa do Salmo 138:8: "O Senhor aperfeiçoará o que me
            toca; a tua benignidade, ó Senhor, dura para sempre."
            Entro na próxima semana confiando que tu completas a obra
            que começaste em mim. Amém.`),
        },
        meditation: {
          prompt: t(`Não caminhamos sozinhos; a benignidade eterna de
            Deus garante o cuidado sobre cada detalhe da nossa vida.`),
          questions: [
            'O que você quer entregar nas mãos de Deus ao entrar na próxima semana?',
            'Como a certeza de que Deus aperfeiçoa a obra traz descanso?',
            'Com que atitude você quer viver os próximos dias?',
          ],
        },
      },
    },
  },
];

// 6º Domingo após a Epifania — Jeremias 17:5-10 · Salmo 1 · 1 Coríntios 15:12-20 · Lucas 6:17-26
const week7: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Maldito o Varão Que Confia no Homem',
      text: t(`Senhor, Jeremias adverte: "maldito o varão que confia
        no homem, e faz da carne o seu braço, e aparta o seu coração
        do Senhor!" Confiança mal direcionada leva a esterilidade
        espiritual, como junípero no deserto. Examina onde tenho
        confiado mais em recursos humanos do que em ti. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem do "junípero no deserto" — planta que
        sobrevive em solo salgado e inóspito, mas nunca floresce
        plenamente — descreve vividamente a esterilidade de uma vida
        baseada em confiança mal direcionada.`),
      questions: [
        'Em que área da sua vida você tem "confiado no homem" — recursos, conexões, capacidade própria — mais do que em Deus?',
        'Como reconhecer os sinais de "esterilidade espiritual" que vêm dessa confiança mal direcionada?',
        'O que significaria redirecionar essa confiança hoje, mesmo que pareça arriscado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Enganoso É o Coração, Mais do Que Todas as Coisas',
          text: t(`Senhor, em Jeremias 17:9 reconheces a nossa
            fragilidade: "Enganoso é o coração, mais do que todas as
            coisas, e perverso; quem o conhecerá?" Não posso confiar
            apenas nos meus impulsos ou autoavaliações; preciso da tua
            luz para me enxergar com verdade. Sonda o meu coração
            hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Reconhecer que o coração humano se autoengana é o
            primeiro passo para depender da verdade de Deus em vez das
            nossas justificativas.`),
          questions: [
            'Em que decisão recente você percebeu que estava tentando justificar algo por conveniência?',
            'Por que é tão importante pedir a Deus que sonde nossos motivos?',
            'Que área da sua vida precisa de mais honestidade diante de Deus hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Bendito o Varão Que Confia no Senhor',
      text: t(`Senhor, em contraste, "bendito o varão que confia no
        Senhor... é como a árvore plantada junto às águas... no ano
        de sequidão não se afadiga, nem deixa de dar fruto."
        Estabilidade e fruto mesmo em tempos difíceis, por causa da
        fonte certa de confiança. Que eu seja essa árvore. Amém.`),
    },
    meditation: {
      prompt: t(`O contraste com a árvore plantada junto às águas
        não promete ausência de dificuldade ("ano de sequidão") — mas
        garante que raízes profundas na fonte certa sustentam fruto
        mesmo durante a seca.`),
      questions: [
        'Você já experimentou continuar produzindo fruto espiritual mesmo durante um "ano de sequidão" pessoal?',
        'O que significa ter "raízes profundas" na confiança em Deus, não apenas superficialidade que seca facilmente?',
        'Que prática ajudaria você a aprofundar essas raízes antes que a próxima seca chegue?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Na Lei do Senhor Tem o Seu Prazer',
          text: t(`Senhor, o Salmo 1:2 descreve o bem-aventurado:
            "antes tem o seu prazer na lei do Senhor, e na sua lei
            medita de dia e de noite". Não é uma leitura apressada por
            obrigação, mas alegria contínua na tua palavra. Desperta
            em mim esse prazer hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Meditar "de dia e de noite" no Salmo 1 significa
            deixar a Palavra acompanhar os pensamentos ao longo de
            todo o dia.`),
          questions: [
            'Como você pode levar um versículo consigo ao longo das tarefas de hoje?',
            'O que tem ocupado mais espaço na sua mente: preocupações ou a Palavra de Deus?',
            'Que mudança simples tornaria sua leitura bíblica mais prazerosa?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eu, o Senhor, Esquadrinho a Mente',
      text: t(`Senhor, declaras: "eu, o Senhor, esquadrinho a mente,
        eu provo o coração." Conhecimento completo e íntimo do que
        realmente sou, além de qualquer aparência externa. Que eu
        viva com essa consciência — plenamente conhecido, e ainda
        assim amado. Amém.`),
    },
    meditation: {
      prompt: t(`A afirmação de conhecimento completo do coração
        humano — "enganoso... quem o poderá conhecer?" seguido por
        "eu, o Senhor, esquadrinho" — reconhece que só Deus tem acesso
        genuíno à verdade interior que nem nós mesmos compreendemos
        completamente.`),
      questions: [
        'A ideia de ser completamente conhecido por Deus, além da sua própria autopercepção, te causa mais conforto ou desconforto?',
        'Que área do seu próprio coração você reconhece que nem você mesmo compreende completamente?',
        'Como viver com essa consciência de ser plenamente conhecido, confiando ainda assim no amor de Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Conhece o Caminho dos Justos',
          text: t(`Senhor, o Salmo 1:6 encerra com uma promessa serena:
            "porque o Senhor conhece o caminho dos justos; porém o
            caminho dos ímpios perecerá". Mesmo quando ninguém mais vê
            os meus passos fiéis no oculto, tu os conheces e guardas.
            Firma meu caminho em ti hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Ser conhecido pelo Senhor significa que nenhuma
            fidelidade silenciosa passa despercebida diante dele.`),
          questions: [
            'Em que esforço silencioso você precisa lembrar que Deus vê e conhece o seu caminho?',
            'Como isso te dá ânimo para continuar fazendo o que é certo sem precisar de aplausos?',
            'Que passo reto você quer dar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se Cristo Não Foi Ressuscitado, Vã É a Nossa Fé',
      text: t(`Senhor, Paulo declara com ousadia: "se Cristo não foi
        ressuscitado, é vã a vossa fé, e ainda estais nos vossos
        pecados." Toda a fé cristã depende de um evento histórico
        real, não apenas de ideias inspiradoras. Fortalece minha
        confiança nessa base histórica sólida. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo se recusa a tratar a ressurreição como
        metáfora opcional — ele a apresenta como fundamento histórico
        absolutamente essencial, sem o qual toda a estrutura da fé
        cristã simplesmente desmorona.`),
      questions: [
        'Sua fé se apoia na realidade histórica concreta da ressurreição, ou principalmente em sentimento ou tradição?',
        'Como a ousadia de Paulo em declarar sua fé "vã" sem esse evento fortalece, paradoxalmente, a credibilidade da mensagem?',
        'O que significaria construir mais conscientemente sua confiança sobre essa base histórica sólida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mas Agora Cristo Ressuscitou dos Mortos',
          text: t(`Senhor, em 1 Coríntios 15:20 Paulo irrompe em
            certeza: "Mas agora Cristo ressuscitou dos mortos, e foi
            feito as primícias dos que dormem." A morte não teve a
            última palavra sobre ele, e não terá sobre nós. Renova
            hoje a minha esperança na ressurreição. Amém.`),
        },
        meditation: {
          prompt: t(`"As primícias" significa o primeiro fruto que
            garante toda a colheita que virá depois — a ressurreição
            de Jesus garante a nossa.`),
          questions: [
            'Como a certeza da ressurreição de Cristo muda seu modo de encarar perdas e despedidas?',
            'Onde você precisa aplicar hoje o poder de uma vida ressurreta?',
            'Por que você quer celebrar a vitória de Cristo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Bem-Aventurados Vós, os Pobres',
      text: t(`Senhor Jesus, declaraste diretamente: "bem-aventurados
        vós, os pobres, porque vosso é o reino de Deus." Não
        espiritualizado, mas dirigido concretamente a quem realmente
        sofre pobreza material. Que eu leve a sério essa palavra
        concreta, não apenas metafórica. Amém.`),
    },
    meditation: {
      prompt: t(`A versão de Lucas das bem-aventuranças é
        deliberadamente mais concreta e material que a de Mateus —
        "pobres" não "pobres de espírito" — enfatizando dimensão
        social real, não apenas espiritual abstrata.`),
      questions: [
        'Você tende a espiritualizar completamente essas bem-aventuranças, evitando sua dimensão social e material concreta?',
        'Como essa versão mais direta desafia conforto com desigualdade material que talvez você tenha normalizado?',
        'O que significaria levar a sério, concretamente, o cuidado com pobreza material real ao seu redor?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Saía Dele Virtude, e Curava a Todos',
          text: t(`Senhor Jesus, em Lucas 6:19 toda a multidão procurava
            tocar-te, "porque saía dele virtude, e curava a todos".
            Não és um mestre distante que apenas dá conselhos; a tua
            presença traz cura real para quem te busca. Toca hoje o
            que em mim precisa de restauração. Amém.`),
        },
        meditation: {
          prompt: t(`Antes de pregar o sermão da planície, Jesus desce
            ao nível da multidão e cura a todos os que o procuram.`),
          questions: [
            'Em que área da sua vida você precisa se aproximar de Jesus buscando cura hoje?',
            'Como a compaixão acessível de Cristo te inspira a tratar quem sofre?',
            'Que atitude de acolhimento você pode ter hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ai de Vós Que Sois Ricos',
      text: t(`Senhor, o contraponto vem igualmente direto: "mas ai
        de vós que sois ricos! porque já recebestes a vossa
        consolação." Um alerta sério contra confiar plenamente em
        segurança material como fonte última de bem-estar. Examina
        minha própria relação com riqueza e segurança. Amém.`),
    },
    meditation: {
      prompt: t(`Os "ais" que seguem as bem-aventuranças em Lucas
        são únicos ao seu evangelho — um padrão duplo que confronta
        diretamente conforto material como possível obstáculo à
        dependência genuína de Deus.`),
      questions: [
        'Como você reage a esse "ai" dirigido aos ricos — defensivamente ou com autoexame honesto?',
        'Que segurança material você trata como consolação suficiente, esquecendo a necessidade de dependência de Deus?',
        'O que significaria examinar honestamente sua própria relação com riqueza e conforto à luz dessa advertência?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Bem-Aventurados Vós, Que Agora Tendes Fome',
          text: t(`Senhor Jesus, em Lucas 6:21 prometes aos famintos:
            "porque sereis fartos". Quando reconheço que o mundo não
            sacia a minha alma, abro espaço para que tu mesmo me
            alimentes. Sacia hoje a minha fome de ti. Amém.`),
        },
        meditation: {
          prompt: t(`A fome no Reino de Deus não é desespero sem fim,
            mas a condição exata para ser saciado pela graça.`),
          questions: [
            'Com o que você tem tentado saciar sua alma ultimamente?',
            'Onde você precisa admitir sua fome diante de Deus hoje?',
            'Como Jesus tem alimentado seu coração nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Regozijai-vos Nesse Dia e Exultai',
      text: t(`Senhor, encerramos esta semana com tua instrução
        diante da perseguição: "regozijai-vos nesse dia e exultai,
        porque eis que é grande o vosso galardão no céu." Alegria
        diante da dificuldade sofrida por tua causa, sustentada por
        perspectiva eterna. Que essa mesma alegria me sustente esta
        semana. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução de alegria não nega a realidade
        dolorosa da perseguição — ela a contextualiza dentro de uma
        recompensa eterna maior, o mesmo padrão de esperança que
        atravessa todo o ensino de Jesus sobre sofrimento.`),
      questions: [
        'Esta semana — da confiança mal direcionada de Jeremias às bem-aventuranças diretas de Jesus — o que te ensinou sobre onde depositar segurança verdadeira?',
        'Você já enfrentou dificuldade por causa da sua fé, e como reagiu?',
        'O que você quer levar desta semana sobre confiar em Deus, não em riqueza ou segurança humana, como fonte real de bem-aventurança?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Desceu Com Eles e Parou Num Lugar Plano',
          text: t(`Senhor Jesus, em Lucas 6:17 "desceu com eles, e
            parou num lugar plano". Ao encerrar esta semana, agradeço
            porque não ficas apenas no alto; desces ao nosso nível
            para caminhar conosco. Leva-me para a próxima semana na
            tua companhia. Amém.`),
        },
        meditation: {
          prompt: t(`O Jesus que desce ao "lugar plano" encontra as
            pessoas exatamente onde elas estão.`),
          questions: [
            'Onde você sentiu Jesus caminhando ao seu lado no "lugar plano" desta semana?',
            'Com que disposição você entra na próxima semana?',
            'Pelo que você quer agradecer ao fechar este dia?',
          ],
        },
      },
    },
  },
];

// 7º Domingo após a Epifania — Gênesis 45:3-11, 15 · Salmo 37:1-11, 39-40 · 1 Coríntios 15:35-38, 42-50 · Lucas 6:27-38
const week8: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Eu Sou José, Vosso Irmão',
      text: t(`Senhor, José se revelou aos irmãos que o haviam
        vendido: "eu sou José, vosso irmão, a quem vendestes para o
        Egito. Agora, pois, não vos entristeçais." Perdão genuíno
        diante de traição real e profunda. Ensina-me essa mesma
        capacidade de perdoar quem me feriu profundamente. Amém.`),
    },
    meditation: {
      prompt: t(`José não minimiza o que aconteceu — reconhece
        explicitamente "a quem vendestes" — mas escolhe perdão
        genuíno em vez de vingança, apesar de ter todo o poder para
        retaliar.`),
      questions: [
        'Você já teve poder real de retaliar contra alguém que te feriu profundamente, mas escolheu perdão?',
        'O que sustentou José nessa capacidade de perdão, apesar da traição real que sofreu?',
        'Que "irmãos" — pessoas que te feriram — você precisa considerar perdoar, à luz desse exemplo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Beijou a Todos os Seus Irmãos, e Chorou Sobre Eles',
          text: t(`Senhor, em Gênesis 45:15 o perdão de José não foi
            frio nem distante: "beijou a todos os seus irmãos, e
            chorou sobre eles". A reconciliação verdadeira restaura o
            abraço e a ternura onde havia ruptura. Cura hoje as
            relações feridas ao meu redor. Amém.`),
        },
        meditation: {
          prompt: t(`O abraço e as lágrimas de José mostram que o
            perdão bíblico não é apenas trégua formal, mas restauração
            do afeto.`),
          questions: [
            'Há alguém que você diz ter perdoado, mas ainda mantém à distância emocional?',
            'Que gesto simples de reconciliação você pode oferecer esta semana?',
            'Como a graça de Deus cura feridas antigas de família?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deus Me Enviou Adiante de Vós',
      text: t(`Senhor, José reinterpreta sua própria história
        dolorosa: "não fostes vós que me enviastes para cá, senão
        Deus... para preservar vida." Ele consegue ver propósito
        divino dentro do sofrimento real que atravessou. Ajuda-me a
        buscar essa mesma perspectiva na minha própria história
        dolorosa. Amém.`),
    },
    meditation: {
      prompt: t(`José não nega a agência humana malévola dos irmãos
        — ele a reconhece — mas consegue ver, simultaneamente, a
        soberania de Deus operando através e além dela para um
        propósito maior de preservação de vida.`),
      questions: [
        'Você consegue ver propósito divino dentro de uma dor real do seu passado, sem negar a responsabilidade humana envolvida?',
        'Como essa dupla perspectiva de José — agência humana E soberania divina — poderia ajudar você a processar sua própria história?',
        'Que "preservação de vida" maior Deus talvez tenha realizado através de algo doloroso que você atravessou?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Conservar a Vossa Descendência na Terra',
          text: t(`Senhor, em Gênesis 45:7 José reconhece que tua
            providência alcança além dele mesmo: "Deus me enviou
            adiante de vós, para conservar a vossa descendência na
            terra". O que atravesso hoje pode servir de abrigo para
            outros amanhã. Dá-me fé nessa tua providência fiel. Amém.`),
        },
        meditation: {
          prompt: t(`A dor atravessada com Deus muitas vezes se
            transforma em capacidade de cuidar e sustentar outros no
            futuro.`),
          questions: [
            'Como uma dificuldade que você já superou te capacitou para ajudar alguém hoje?',
            'Onde você precisa confiar que Deus está escrevendo algo maior do que o capítulo atual?',
            'Por quem você pode orar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Confia no Senhor e Faze o Bem',
      text: t(`Senhor, o salmista instrui: "confia no Senhor e faze o
        bem; assim habitarás na terra, e te alimentarás em
        segurança." Confiança que se traduz em ação prática, não
        apenas sentimento passivo. Que minha própria confiança em ti
        produza esse mesmo fruto de boas obras concretas. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo une deliberadamente confiança e ação —
        "confia... e faze" — recusando separar fé genuína de prática
        concreta do bem, um padrão que se repete ao longo de toda a
        Escritura.`),
      questions: [
        'Sua confiança em Deus se traduz consistentemente em ação prática de fazer o bem, ou permanece apenas sentimento interno?',
        'Que "bem" concreto sua confiança em Deus deveria produzir esta semana, mas ainda não produziu?',
        'Como cultivar essa união entre fé confiante e ação prática de forma mais consistente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deleita-te Também no Senhor',
          text: t(`Senhor, o Salmo 37:4 promete: "Deleita-te também no
            Senhor, e te concederá os desejos do teu coração." Quando
            tu és a minha alegria principal, os meus próprios desejos
            vão sendo moldados à tua vontade. Sacia hoje o meu coração
            em ti. Amém.`),
        },
        meditation: {
          prompt: t(`"Deleitar-se no Senhor" transforma a oração:
            passamos a desejar o que Deus ama.`),
          questions: [
            'O que tem sido a sua maior fonte de alegria nesta semana?',
            'Como você pode cultivar prazer em Deus hoje além de apenas pedir coisas?',
            'Que desejo do seu coração você quer alinhar à vontade de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Semeia-se em Fraqueza, É Ressuscitado em Poder',
      text: t(`Senhor, Paulo descreve a ressurreição usando a
        metáfora da semente: "semeia-se em fraqueza, é ressuscitado
        em poder." Transformação radical que passa necessariamente
        pela aparente morte e fraqueza antes da glória. Que eu confie
        nesse padrão diante das minhas próprias fraquezas atuais.
        Amém.`),
    },
    meditation: {
      prompt: t(`A metáfora agrícola — a semente precisa
        "morrer" antes de produzir a planta — ilustra que a
        transformação gloriosa prometida não contorna a fraqueza e a
        aparente morte, mas passa necessariamente através delas.`),
      questions: [
        'Que "fraqueza" atual em você poderia ser precisamente o lugar onde Deus está preparando transformação futura?',
        'Como essa metáfora da semente muda sua paciência diante de processos que ainda parecem apenas fracos ou incompletos?',
        'O que significaria confiar nesse padrão — fraqueza que precede poder — diante de uma situação atual difícil?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Assim Também Traremos a Imagem do Celestial',
          text: t(`Senhor, em 1 Coríntios 15:49 Paulo nos dá uma
            esperança firme: "e, assim como trouxemos a imagem do
            terreno, assim traremos também a imagem do celestial". A
            nossa história não termina na fragilidade do pó, mas na
            semelhança de Cristo. Firma meus olhos nessa esperança
            hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Carregar a imagem do Cristo ressuscitado é o
            destino final da nossa caminhada de fé.`),
          questions: [
            'Como a certeza do futuro em Cristo traz paciência com suas limitações presentes?',
            'Que traço do caráter de Cristo você deseja refletir mais claramente hoje?',
            'Por que você é grato pela esperança da ressurreição?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Amai a Vossos Inimigos',
      text: t(`Senhor Jesus, o mandamento mais radical: "amai a
        vossos inimigos, fazei bem aos que vos odeiam, bendizei aos
        que vos maldizem." Não apenas ausência de ódio, mas amor
        ativo direcionado a quem causa dano real. Confesso que essa é
        uma das instruções mais difíceis de obedecer genuinamente.
        Amém.`),
    },
    meditation: {
      prompt: t(`Cada verbo é ativo e específico — amar, fazer bem,
        bendizer, orar — não apenas tolerância passiva, mas ação
        deliberada e positiva direcionada precisamente a quem causa
        dano.`),
      questions: [
        'Quem é, concretamente, o "inimigo" que você mais tem dificuldade de amar ativamente, não apenas tolerar?',
        'O que significaria, na prática, "fazer bem" a alguém que te odeia ou te prejudicou?',
        'Como esse mandamento revela o quanto o padrão de Jesus excede reciprocidade moral convencional?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Como Quereis Que os Homens Vos Façam',
          text: t(`Senhor Jesus, em Lucas 6:31 resumiste o trato com o
            próximo de forma simples: "E como vós quereis que os
            homens vos façam, da mesma maneira lhes fazei vós
            também." Em vez de reagir na mesma moeda quando sou
            ferido, ajuda-me a tomar a iniciativa do bem. Amém.`),
        },
        meditation: {
          prompt: t(`A Regra de Ouro não é passiva; ela nos chama a
            iniciar o bem que gostaríamos de receber.`),
          questions: [
            'Em que situação de hoje você pode tomar a iniciativa de tratar alguém com respeito e bondade?',
            'Como evitar reagir na mesma moeda diante de uma provocação?',
            'Que atitude simples de gentileza você pode praticar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Sede Misericordiosos, Como Vosso Pai É Misericordioso',
      text: t(`Senhor, o fundamento do mandamento radical: "sede
        misericordiosos, como também vosso Pai é misericordioso." Não
        exigência arbitrária, mas convite a refletir teu próprio
        caráter. Que minha misericórdia nasça de imitação genuína de
        quem és, não apenas obrigação externa. Amém.`),
    },
    meditation: {
      prompt: t(`A motivação para misericórdia radical não é regra
        abstrata — é imitação direta do caráter do Pai, situando o
        mandamento dentro de uma relação familiar, não apenas um
        código moral externo.`),
      questions: [
        'Você pratica misericórdia mais como obrigação externa ou como reflexo genuíno de quem Deus é?',
        'Como a experiência da misericórdia de Deus para com você deveria naturalmente transbordar em misericórdia para outros?',
        'Que ato concreto de misericórdia você poderia oferecer esta semana, refletindo deliberadamente o caráter do Pai?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Julgueis, e Não Sereis Julgados',
          text: t(`Senhor Jesus, em Lucas 6:37 ordenas: "Não julgueis,
            e não sereis julgados; não condeneis, e não sereis
            condenados; soltai, e soltar-vos-ão." Livra-me do hábito
            rápido de sentenciar os outros e dá-me um coração pronto a
            perdoar e soltar. Amém.`),
        },
        meditation: {
          prompt: t(`Soltar o julgamento e a condenação libera tanto o
            outro quanto o nosso próprio coração do peso da amargura.`),
          questions: [
            'Quem você tem julgado com dureza em pensamento ultimamente?',
            'O que você precisa "soltar" hoje para experimentar mais paz?',
            'Como a misericórdia de Deus por você te ajuda a ser menos severo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Com a Mesma Medida com Que Medis, Vos Medirão',
      text: t(`Senhor, encerramos esta semana com tua conclusão:
        "dai, e ser-vos-á dado... porque com a mesma medida com que
        medis, vos medirão a vós." Um princípio de reciprocidade que
        conecta generosidade oferecida com generosidade recebida. Que
        eu semeie generosamente, confiando nessa colheita. Amém.`),
    },
    meditation: {
      prompt: t(`O princípio de "medida" descreve uma dinâmica
        espiritual real — a generosidade ou o julgamento que
        oferecemos aos outros tende a moldar, de alguma forma, o que
        recebemos de volta.`),
      questions: [
        'Esta semana — do perdão radical de José ao amor por inimigos ensinado por Jesus — o que te ensinou sobre generosidade que reflete o caráter de Deus?',
        'Que "medida" você tem usado para julgar ou tratar outros, e como isso poderia estar moldando o que você recebe de volta?',
        'O que você quer levar desta semana para semear generosidade mais consistente, confiando na colheita que Deus promete?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Boa Medida, Recalcada, Sacudida e Transbordando',
          text: t(`Senhor Jesus, ao encerrar esta semana, guardo a
            imagem da tua generosidade em Lucas 6:38: "boa medida,
            recalcada, sacudida e transbordando". Entro na semana da
            Transfiguração confiando que nunca perdemos quando amamos
            e perdoamos como tu. Amém.`),
        },
        meditation: {
          prompt: t(`A generosidade de Deus nunca é mesquinha; ela
            transborda muito além do que ofertamos.`),
          questions: [
            'Onde você tem medo de ser generoso por achar que vai faltar?',
            'Como você quer entrar na semana da Transfiguração?',
            'Pelo que você quer agradecer ao Senhor hoje?',
          ],
        },
      },
    },
  },
];

// Domingo da Transfiguração — Êxodo 34:29-35 · Salmo 99 · 2 Coríntios 3:12-4:2 · Lucas 9:28-36, (37-43)
export const transfigurationWeek: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Não Sabia Que a Pele do Seu Rosto Resplandecia',
      text: t(`Senhor, depois de falar contigo, "Moisés não sabia que
        a pele do seu rosto resplandecia." A proximidade genuína
        contigo deixa marcas visíveis que muitas vezes nós mesmos não
        percebemos. Que minha própria proximidade contigo transborde
        de forma visível aos outros, mesmo sem eu perceber. Amém.`),
    },
    meditation: {
      prompt: t(`O detalhe de que Moisés não sabia — não estava
        performando ou buscando esse efeito — sugere que transformação
        genuína pela presença de Deus é frequentemente mais visível
        aos outros do que a nós mesmos.`),
      questions: [
        'Alguém já notou uma "luz" ou mudança em você que você mesmo não tinha percebido conscientemente?',
        'Como essa transformação não intencional desafia a ideia de que precisamos "performar" espiritualidade visível?',
        'O que significaria buscar mais tempo genuíno na presença de Deus, confiando que o efeito visível cuidará de si mesmo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porquanto Falara Com Ele',
          text: t(`Senhor, em Êxodo 34:29 o brilho no rosto de Moisés
            tinha uma única explicação: "porquanto falara com ele".
            Não era esforço de aparência, mas consequência natural de
            estar contigo. Atrai-me para a tua presença hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A transformação espiritual é subproduto da
            comunhão com Deus, não de maquiagem religiosa.`),
          questions: [
            'Você tem buscado mais parecer espiritual ou estar de fato com Deus?',
            'Como você pode reservar um tempo simples de conversa com Deus hoje?',
            'Que diferença a oração faz no seu semblante e nas suas reações?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tiveram Medo de Aproximar-se Dele',
      text: t(`Senhor, quando o povo viu o rosto resplandecente de
        Moisés, "tiveram medo de aproximar-se dele." Transformação
        genuína pode, paradoxalmente, criar distância antes de
        convidar aproximação. Ajuda-me a não temer o resplendor de
        outros, nem esconder demais o meu. Amém.`),
    },
    meditation: {
      prompt: t(`A reação de medo do povo, diante de algo
        genuinamente bom (a proximidade de Moisés com Deus), revela
        como transformação visível pode inicialmente intimidar antes
        de atrair.`),
      questions: [
        'Você já se afastou de alguém, não por hostilidade, mas por intimidação diante de uma transformação espiritual visível neles?',
        'Como Moisés lidou com essa distância — usando o véu — e o que isso ensina sobre acessibilidade prática?',
        'O que significaria buscar equilíbrio entre autenticidade sobre sua própria transformação e sensibilidade aos outros?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Exaltai ao Senhor Nosso Deus',
          text: t(`Senhor, o Salmo 99:5 convoca: "Exaltai ao Senhor nosso
            Deus, e prostrai-vos diante do escabelo de seus pés, pois
            ele é santo." Diante da tua santidade, toda pressa humana
            se ajoelha. Recebe hoje a minha reverência sincera. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 99 repete três vezes "ele é santo" — a
            adoração começa quando reconhecemos a grandeza de Deus.`),
          questions: [
            'Como a reverência diante da santidade de Deus muda o tom do seu dia?',
            'Pelo que você quer exaltar ao Senhor hoje?',
            'Que atitude de humildade você pode praticar nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tirava o Véu Até Sair',
      text: t(`Senhor, Moisés tinha um ritmo — véu removido na tua
        presença, colocado de volta diante do povo. Um padrão
        deliberado de intimidade privada e acessibilidade pública.
        Ajuda-me a cultivar esse mesmo ritmo saudável entre presença
        íntima contigo e serviço acessível aos outros. Amém.`),
    },
    meditation: {
      prompt: t(`O ritmo alternado de Moisés — véu removido, véu
        recolocado — sugere um padrão saudável e sustentável entre
        intimidade genuína com Deus e disponibilidade prática para a
        comunidade, sem colapsar um no outro.`),
      questions: [
        'Você tem um ritmo saudável entre tempo íntimo com Deus e tempo de serviço acessível aos outros?',
        'O que ajudaria você a manter essa alternância deliberada, sem negligenciar nenhum dos dois lados?',
        'Que "véu" prático você precisa usar ou remover, dependendo do contexto, para servir melhor?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Com Rosto Descoberto, Contemplando a Glória',
          text: t(`Senhor, em 2 Coríntios 3:18 Paulo celebra: "todos
            nós, com rosto descoberto, refletindo como um espelho a
            glória do Senhor, somos transformados de glória em glória".
            Não preciso mais me esconder atrás de véus; em Cristo sou
            transformado aos poucos pela tua presença. Amém.`),
        },
        meditation: {
          prompt: t(`"De glória em glória" lembra que a santificação é
            um processo contínuo enquanto contemplamos Cristo.`),
          questions: [
            'Onde você tem exigido perfeição instantânea de si mesmo em vez de confiar na transformação gradual?',
            'Como contemplar a Jesus hoje pode moldar suas reações?',
            'Que sinal de crescimento você percebe na sua caminhada?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Onde Está o Espírito do Senhor Aí Há Liberdade',
      text: t(`Senhor, Paulo declara: "onde está o Espírito do Senhor
        aí há liberdade." Não escravidão a regras externas, mas
        transformação interior genuína que liberta. Que eu viva a
        partir dessa liberdade real, não de obrigação legalista.
        Amém.`),
    },
    meditation: {
      prompt: t(`Paulo contrasta explicitamente a experiência de
        Moisés, que precisava de véu diante de uma glória que se
        desvanecia, com a experiência do Espírito, que traz liberdade
        genuína e transformação permanente e crescente.`),
      questions: [
        'Você vive sua fé mais como liberdade genuína do Espírito ou como obrigação legalista de regras externas?',
        'Que área da sua vida ainda opera sob "véu" — regra externa — em vez de transformação interior genuína pelo Espírito?',
        'O que significaria buscar mais dessa liberdade real, não apenas conformidade externa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Renunciamos às Coisas Que Por Vergonha Se Ocultam',
          text: t(`Senhor, em 2 Coríntios 4:2 Paulo afirma: "antes
            rejeitamos as coisas que por vergonha se ocultam, não
            andando com astúcia". Dá-me integridade para viver na tua
            luz sem jogos ocultos nem máscaras. Amém.`),
        },
        meditation: {
          prompt: t(`A liberdade do Espírito produz transparência: quem
            anda na graça não precisa de manipulação nem segredos.`),
          questions: [
            'Há alguma área onde você precisa escolher mais transparência hoje?',
            'Como a graça de Deus te dá coragem para viver sem máscaras?',
            'O que você quer entregar à luz de Cristo agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Subiu ao Monte para Orar',
      text: t(`Senhor Jesus, "subiu ao monte para orar" — e foi
        durante essa oração que "mudou-se a aparência do seu rosto."
        A Transfiguração aconteceu no contexto de oração deliberada,
        não como evento isolado. Que minha própria oração seja o
        lugar onde busco essa mesma transformação. Amém.`),
    },
    meditation: {
      prompt: t(`Lucas enfatiza especificamente que a
        transfiguração aconteceu "enquanto ele orava" — situando a
        revelação de glória dentro do contexto específico de oração
        deliberada, não como evento independente dela.`),
      questions: [
        'Você associa sua própria oração com expectativa genuína de transformação, ou trata como rotina distante?',
        'Como o padrão de Lucas — revelação ligada à oração — poderia moldar sua própria prática devocional?',
        'Que transformação você está buscando através da oração nesta temporada específica?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'As Suas Vestes Ficaram Brancas e Muito Resplandecentes',
          text: t(`Senhor Jesus, em Lucas 9:29 "as suas vestes
            ficaram brancas e muito resplandecentes". Antes das trevas
            do Calvário, mostraste aos discípulos quem realmente és.
            Guarda no meu coração essa visão da tua glória para os
            dias difíceis. Amém.`),
        },
        meditation: {
          prompt: t(`A memória da glória de Cristo no monte sustenta a
            fé quando atravessamos os vales da vida.`),
          questions: [
            'Que verdade sobre Jesus você precisa guardar como âncora para os dias nublados?',
            'Como a oração pode se tornar um lugar de renovação hoje?',
            'Pelo que você quer adorar a Cristo agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Falavam da Sua Partida que Estava para Cumprir-se',
      text: t(`Senhor, Moisés e Elias "falavam da sua partida que
        estava para cumprir-se em Jerusalém" — a glória da
        Transfiguração já apontava para a cruz que viria. Glória e
        sofrimento, unidos numa única conversa. Ajuda-me a não separar
        essas duas realidades na minha própria compreensão de fé.
        Amém.`),
    },
    meditation: {
      prompt: t(`A conversa na montanha da glória trata
        especificamente da "partida" — um eufemismo para a morte
        iminente de Jesus em Jerusalém — unindo glória máxima e
        sofrimento vindouro numa só cena.`),
      questions: [
        'Você tende a separar glória e sofrimento na sua compreensão de fé, ou consegue vê-los unidos, como nesta cena?',
        'Como a Transfiguração, apontando já para a cruz, muda sua compreensão da relação entre glória e sacrifício?',
        'Que "partida" ou sacrifício necessário você precisa aceitar como parte do mesmo caminho que leva à glória?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Achou-se Jesus Sozinho',
          text: t(`Senhor Jesus, em Lucas 9:36, quando a voz cessou,
            "achou-se Jesus sozinho". Passam as visões e as vozes
            secundárias, mas tu permaneces ao meu lado. Que a minha fé
            esteja firmada unicamente em ti hoje. Amém.`),
        },
        meditation: {
          prompt: t(`No fim, tudo se resume a caminhar com Jesus
            sozinho — ele é suficiente para o caminho que vem.`),
          questions: [
            'Onde você tem se apoiado em coisas secundárias em vez de Cristo?',
            'Como saber que Jesus permanece com você traz paz?',
            'O que você quer deixar para trás antes da Quaresma?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Ele Ouvi',
      text: t(`Senhor, encerramos esta semana entre a Epifania e a
        Quaresma com a instrução final da nuvem: "este é o meu
        Filho, o meu eleito; a ele ouvi." Não Moisés, não Elias — só
        Jesus permanece merecendo atenção definitiva. Que toda a
        minha jornada de fé se resolva, no fim, em ouvir só a ti.
        Amém.`),
    },
    meditation: {
      prompt: t(`A instrução final é simples e definitiva — "a ele
        ouvi" — resolvendo qualquer tentação de tratar Moisés, Elias e
        Jesus como iguais; só Jesus permanece como voz final de
        autoridade completa.`),
      questions: [
        'Esta temporada da Epifania inteira — do Batismo à Transfiguração — o que revelou sobre quem Jesus realmente é?',
        'Existem outras "vozes" importantes que você às vezes trata com autoridade igual à de Cristo?',
        'Como você quer entrar na Quaresma que se aproxima, carregando essa instrução simples: "a ele ouvi"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E Todos Pasmavam da Majestade de Deus',
          text: t(`Senhor Jesus, ao descer do monte em Lucas 9:43,
            curaste o menino no vale, "e todos pasmavam da majestade
            de Deus". Ao encerrar a Epifania, levo a tua majestade do
            monte para a compaixão no vale da Quaresma. Amém.`),
        },
        meditation: {
          prompt: t(`Em Lucas 9, a Transfiguração no monte termina
            com serviço compassivo no vale — fé contemplativa e amor
            prático caminham juntos.`),
          questions: [
            'Como você pode levar a luz da Epifania para servir alguém na Quaresma que começa?',
            'O que você agradece ao encerrar esta estação litúrgica?',
            'Com que oração você se prepara para a Quarta-feira de Cinzas?',
          ],
        },
      },
    },
  },
];

const epiphanyC: Record<number, DevotionalSlot[]> = {
  2: week2,
  3: week3,
  4: week4,
  5: week5,
  6: week6,
  7: week7,
  8: week8,
};

export default epiphanyC;
