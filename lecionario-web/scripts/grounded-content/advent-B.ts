/**
 * Advento — Ciclo B — conteúdo ancorado no RCL (leituras reais).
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

// Advento 1 — Isaías 64:1-9 · Salmo 80:1-7, 17-19 · 1 Coríntios 1:3-9 · Marcos 13:24-37
const week1: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Se Fendesses os Céus',
      text: t(`Senhor, Isaías clama: "oh! se fendesses os céus, e
        descesses" — um pedido desesperado por intervenção visível e
        inegável. Neste início do Advento, reconheço meu próprio
        desejo de que reveles tua presença de forma tão inconfundível.
        Vem, mesmo que de formas mais silenciosas do que eu peço.
        Amém.`),
    },
    meditation: {
      prompt: t(`O clamor de Isaías nasce de desespero genuíno diante
        do silêncio percebido de Deus — uma oração de urgência, não de
        conforto tranquilo.`),
      questions: [
        'Você já sentiu esse mesmo desejo desesperado por uma intervenção visível de Deus?',
        'Como lidar com a diferença entre o "fendesses os céus" que pedimos e a forma silenciosa como Deus frequentemente age?',
        'Que situação você gostaria que Deus "descesse" de forma inconfundível hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Desde a Antiguidade Não Se Ouviu',
          text: t(`Senhor, em Isaías 64:4 lemos que "desde a antiguidade
            não se ouviu... que outro Deus além de ti trabalhe para
            aquele que nele espera". Tua ação supera nossa imaginação e
            acontece mesmo enquanto esperamos em silêncio. Ensina-me a
            esperar em ti com confiança ativa neste início de Advento.
            Amém.`),
        },
        meditation: {
          prompt: t(`Isaías lembra que Deus age "para aquele que nele
            espera" — a espera cristã nunca é tempo perdido, porque Deus
            está trabalhando nos bastidores.`),
          questions: [
            'Em que área você tem sentido que esperar em Deus é perda de tempo?',
            'Como muda sua postura saber que Deus trabalha em favor de quem nele espera?',
            'O que você pode entregar hoje nas mãos de Deus, confiando no agir dele?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tu És Nosso Pai; Nós Somos o Barro',
      text: t(`Senhor, apesar da confissão de pecado, Isaías retorna a
        uma imagem de confiança: "tu és nosso Pai; nós somos o barro,
        e tu o nosso oleiro." Mesmo reconhecendo minha falha, confio
        que continuas moldando, não descartando. Continua teu trabalho
        em mim. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem do oleiro aparece precisamente depois da
        confissão mais honesta de pecado no capítulo — confiança e
        confissão coexistem, não se excluem.`),
      questions: [
        'Você consegue confessar honestamente uma falha e, na mesma oração, confiar que Deus continua trabalhando em você?',
        'O que significa ser "barro nas mãos do oleiro" — moldável, não descartado, mesmo imperfeito?',
        'Que área da sua vida você precisa entregar novamente às mãos do oleiro hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Te Ires Sobremodo, Senhor',
          text: t(`Senhor, Isaías 64:9 suplica com humildade: "Não te
            ires sobremodo, Senhor, nem perpetuamente te lembres da
            iniquidade; olha, pois, somos todos o teu povo." Não
            apelo aos meus méritos, mas à tua misericórdia de Pai.
            Recebe-me hoje pelo teu amor fiel. Amém.`),
        },
        meditation: {
          prompt: t(`O profeta termina o lamento apelando ao vínculo de
            aliança: "somos todos o teu povo" — a graça é maior do que
            a nossa falha.`),
          questions: [
            'Você costuma se aproximar de Deus tentando provar mérito ou apelando à misericórdia dele?',
            'Que culpa antiga você ainda carrega, esquecendo que Deus não se lembra perpetuamente da iniquidade?',
            'Como o título "teu povo" te dá segurança para recomeçar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Reabilita-nos, Ó Deus dos Exércitos',
      text: t(`Senhor, o salmista repete: "reabilita-nos, ó Deus dos
        exércitos; faze resplandecer o teu rosto, para que sejamos
        salvos." Um povo alimentado com "pão de lágrimas" ainda assim
        clama por restauração, não desiste. Ensina-me essa
        persistência na oração diante de dificuldade prolongada. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem do "pão de lágrimas" reconhece sofrimento
        real e prolongado — o salmo não minimiza a dor antes de pedir
        restauração.`),
      questions: [
        'Você já se sentiu "alimentado com pão de lágrimas" — sofrimento que se tornou quase cotidiano?',
        'O que sustenta a persistência de continuar orando por restauração, mesmo quando ela demora?',
        'Que "resplandecer do rosto de Deus" você mais precisa hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ó Pastor de Israel, Dá Ouvidos',
          text: t(`Senhor, o Salmo 80:1 começa invocando: "Ó Pastor de
            Israel, dá ouvidos; tu que guias a José como a um
            rebanho." Mesmo quando me sinto perdido no deserto do
            Advento, tu conheces cada ovelha pelo nome. Ouve hoje o
            meu clamor e guia meus passos. Amém.`),
        },
        meditation: {
          prompt: t(`Chamar Deus de "Pastor de Israel" lembra que ele
            não é um juiz distante, mas quem guia, protege e procura o
            rebanho.`),
          questions: [
            'Em que decisão atual você precisa ouvir a voz do Pastor?',
            'Como muda sua oração quando você fala com Deus como ovelha que confia no Pastor?',
            'Onde você percebeu a condução cuidadosa de Deus recentemente?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nenhum Dom Vos Falta',
      text: t(`Senhor, Paulo assegura aos coríntios: "nenhum dom vos
        falta, enquanto aguardais a manifestação de nosso Senhor Jesus
        Cristo." Enquanto espero tua vinda, já tenho o que preciso
        para viver fielmente hoje. Ajuda-me a reconhecer e usar esses
        dons, em vez de focar no que sinto que falta. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo garante suficiência presente ("nenhum dom vos
        falta") mesmo em meio à espera por algo futuro — a plenitude
        não é adiada até a segunda vinda.`),
      questions: [
        'Você tende a focar mais no que sente que falta ou nos dons que já possui enquanto espera?',
        'Que dom específico você reconhece em si mesmo que talvez esteja subutilizando?',
        'Como viver com essa confiança de suficiência presente muda sua ansiedade sobre o futuro?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fiel É Deus, Pelo Qual Fostes Chamados',
          text: t(`Senhor, em 1 Coríntios 1:9 Paulo ancora nossa
            esperança: "Fiel é Deus, pelo qual fostes chamados para a
            comunhão de seu Filho Jesus Cristo." A minha constância
            oscila, mas a tua fidelidade não muda. Firma meu coração na
            comunhão contigo hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A segurança do cristão não repousa na força da
            própria fé, mas na fidelidade daquele que nos chamou para a
            comunhão com seu Filho.`),
          questions: [
            'Quando sua fé oscila, onde você busca firmeza: em si mesmo ou na fidelidade de Deus?',
            'O que significa viver em "comunhão com seu Filho" no meio da rotina de hoje?',
            'Por qual prova da fidelidade de Deus você pode agradecer agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Sol Escurecerá, a Lua Não Dará Sua Luz',
      text: t(`Senhor Jesus, descreves sinais cósmicos dramáticos
        antes da tua vinda — sol escurecido, estrelas caindo. Diante
        de linguagem tão intensa, ajuda-me a não temer, mas a
        reconhecer que até o colapso do que parece mais permanente
        está sob teu controle soberano. Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem apocalíptica, embora alarmante, serve
        para afirmar a soberania de Cristo sobre a própria criação,
        não para gerar pânico gratuito.`),
      questions: [
        'Que "sinais cósmicos" atuais — crises globais, incertezas — mais alimentam sua ansiedade?',
        'Como a soberania de Cristo sobre até os elementos mais permanentes muda sua reação a essas incertezas?',
        'O que significaria enfrentar notícias alarmantes com fé, não com pânico?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'As Minhas Palavras Não Hão de Passar',
          text: t(`Senhor Jesus, em Marcos 13:31 declaras: "O céu e a
            terra passarão, mas as minhas palavras não hão de passar."
            Tudo ao meu redor muda, envelhece ou falha, mas a tua
            palavra permanece firme. Constrói hoje minha casa interior
            sobre aquilo que não passa. Amém.`),
        },
        meditation: {
          prompt: t(`Em meio a um discurso sobre o fim do mundo visível,
            Jesus oferece a única âncora inabalável: suas próprias
            palavras.`),
          questions: [
            'Em que coisas passageiras você tem investido mais energia do que na palavra eterna de Cristo?',
            'Qual promessa de Jesus tem sustentado você nos momentos de instabilidade?',
            'Como você pode dar mais espaço à Palavra de Deus hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Da Figueira Aprendei a Parábola',
      text: t(`Senhor, ensinaste a discernir os tempos observando a
        figueira: "quando já o seu ramo se torna tenro... sabeis que
        está próximo o verão." Ajuda-me a discernir com a mesma
        atenção os sinais espirituais da minha própria vida e do meu
        tempo. Amém.`),
    },
    meditation: {
      prompt: t(`A parábola convida a um discernimento prático e
        observacional — não especulação abstrata, mas atenção a
        sinais concretos e reconhecíveis.`),
      questions: [
        'Que "sinais" espirituais você tem observado recentemente, na sua vida ou ao seu redor?',
        'Como cultivar esse tipo de discernimento atento, sem cair em ansiedade excessiva sobre o futuro?',
        'O que os "ramos tenros" da sua própria vida sugerem sobre o que está por vir?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Filho do Homem Vindo nas Nuvens',
          text: t(`Senhor Jesus, em Marcos 13:26 prometes que verão
            "o Filho do homem vindo nas nuvens com grande poder e
            glória". O mesmo Jesus que veio na humildade da manjedoura
            voltará em glória para completar sua obra. Que essa dupla
            certeza alegre meu Advento hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O Advento olha em duas direções ao mesmo tempo:
            para trás, celebrando o nascimento em Belém, e para frente,
            aguardando a volta em glória.`),
          questions: [
            'Você costuma lembrar que o Advento também celebra a segunda vinda de Cristo?',
            'Como a esperança da volta gloriosa de Jesus muda sua perspectiva sobre injustiças atuais?',
            'O que você gostaria que estivesse diferente na sua vida quando Cristo voltar?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Vigiai',
      text: t(`Senhor, encerramos a primeira semana com tua palavra
        final e simples: "vigiai." Uma única palavra, repetida,
        resumindo toda a instrução. Que essa vigilância simples —
        sem drama, sem ansiedade — marque como entro na segunda semana
        do Advento. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução final é deliberadamente simples e
        repetida — "vigiai" — não uma lista complexa de preparações,
        mas um estado constante de atenção.`),
      questions: [
        'Esta primeira semana — do clamor de Isaías à vigilância final de Jesus — o que te ensinou sobre esperar ativamente?',
        'O que significa "vigiar" de forma simples e sustentável, sem se esgotar em ansiedade constante?',
        'Como você quer entrar na segunda semana do Advento, à luz dessa instrução?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deu a Cada Um a Sua Tarefa',
          text: t(`Senhor Jesus, na parábola de Marcos 13:34, o dono da
            casa antes de partir "deu autoridade aos seus servos, e a
            cada um a sua tarefa". Vigiar não é ficar parado olhando
            para o céu, mas cumprir com amor a tarefa que me
            confiaste hoje. Faze-me fiel no pequeno ao entrar na nova
            semana. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 13, a vigilância se expressa no serviço
            fiel: cada servo tem uma tarefa concreta enquanto aguarda o
            retorno do Senhor.`),
          questions: [
            'Qual é a "tarefa" concreta que Deus colocou nas suas mãos nesta fase da vida?',
            'Você tem sido fiel no cotidiano enquanto espera grandes respostas de Deus?',
            'Como você quer servir com alegria na segunda semana do Advento?',
          ],
        },
      },
    },
  },
];

// Advento 2 — Isaías 40:1-11 · Salmo 85:1-2, 8-13 · 2 Pedro 3:8-15a · Marcos 1:1-8
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Consolai, Consolai o Meu Povo',
      text: t(`Senhor, Isaías abre com ternura: "consolai, consolai o
        meu povo, diz o vosso Deus." Antes de qualquer exigência, vem
        o consolo. Que eu receba esse consolo genuíno hoje, e que eu
        também o ofereça a quem precisa ao meu redor. Amém.`),
    },
    meditation: {
      prompt: t(`A repetição — "consolai, consolai" — enfatiza a
        urgência e a ternura da mensagem, um duplo comando que
        prioriza cuidado antes de correção.`),
      questions: [
        'Você recebe o consolo de Deus com a mesma disposição com que recebe suas exigências?',
        'Quem ao seu redor precisa de consolo genuíno de você hoje, antes de qualquer correção ou conselho?',
        'O que significaria começar sua oração hoje simplesmente recebendo consolo, sem pedir nada mais?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Como Pastor Apascentará o Seu Rebanho',
          text: t(`Senhor, em Isaías 40:11 revelas teu cuidado íntimo:
            "Como pastor apascentará o seu rebanho; entre os seus
            braços recolherá os cordeirinhos." Não me carregas à
            distância, mas junto ao peito. Quando minhas forças
            faltam, acolhe-me nos teus braços hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O mesmo capítulo que anuncia a majestade cósmica
            de Deus termina com a imagem terna do pastor que carrega os
            cordeiros no colo.`),
          questions: [
            'Em que momento recente você se sentiu fraco como um cordeiro que precisa ser carregado?',
            'Você permite que Deus te carregue ou insiste em provar força própria?',
            'Como você pode refletir essa ternura pastoral com alguém vulnerável hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Todo Vale Será Levantado',
      text: t(`Senhor, a promessa de Isaías inclui transformação
        radical da paisagem: "todo vale será levantado, e será
        abatido todo monte." Nivelamento completo para que tua glória
        seja visível a todos. Nivela também os obstáculos internos que
        me impedem de ver claramente. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem geográfica de nivelamento — vales elevados,
        montanhas abaixadas — sugere que tanto o desânimo (vale) quanto
        o orgulho (monte) precisam ser corrigidos para que o caminho
        fique claro.`),
      questions: [
        'Que "vale" — desânimo, desespero — precisa ser elevado em você?',
        'Que "monte" — orgulho, autossuficiência — precisa ser abaixado?',
        'Como esses dois movimentos opostos trabalham juntos para preparar o caminho de Deus em você?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Palavra do Nosso Deus Subsiste Eternamente',
          text: t(`Senhor, Isaías 40:8 contrasta nossa fragilidade com
            a tua constância: "Seca-se a erva, e cai a flor, porém a
            palavra de nosso Deus subsiste eternamente." Meus planos
            murcham rápido, mas a tua promessa não envelhece. Firma
            hoje minha esperança no que é eterno. Amém.`),
        },
        meditation: {
          prompt: t(`Reconhecer que somos como a erva do campo não é
            desespero; é liberdade para apoiar a vida na única realidade
            que não seca.`),
          questions: [
            'Que projeto ou segurança humana tem se mostrado tão frágil quanto a flor do campo?',
            'Qual palavra de Deus permanece firme na sua história apesar das mudanças?',
            'Como viver hoje com menos apego ao que passa e mais confiança no que permanece?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Justiça e a Paz Se Beijaram',
      text: t(`Senhor, o salmista celebra: "a benignidade e a
        fidelidade se encontraram; a justiça e a paz se beijaram."
        Qualidades que parecem tensas se harmonizam completamente em
        ti. Ensina-me a buscar essa mesma harmonia, sem sacrificar uma
        pela outra. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem poética de justiça e paz "se beijando"
        comunica reconciliação plena entre valores que, na prática
        humana, frequentemente competem entre si.`),
      questions: [
        'Onde você sente tensão entre buscar justiça (acerto de contas) e buscar paz (reconciliação)?',
        'Como Deus consegue unir essas qualidades sem contradição?',
        'Que situação específica pede essa mesma harmonia de você hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Escutarei o Que Deus, o Senhor, Disser',
          text: t(`Senhor, no Salmo 85:8 o salmista decide: "Escutarei o
            que Deus, o Senhor, disser; porque falará de paz ao seu
            povo." Em meio a tantas vozes ansiosas, escolho parar e
            ouvir a tua voz que traz paz verdadeira. Silencia meu
            ruído interior hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Ouvir a Deus exige uma decisão deliberada de
            silenciar outras vozes ("escutarei") para discernir a sua
            palavra de paz.`),
          questions: [
            'Quais vozes têm falado mais alto na sua mente do que a voz de Deus?',
            'O que você precisa desligar ou pausar hoje para conseguir escutar o Senhor?',
            'Que palavra de paz você espera ouvir de Deus nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Um Dia Para o Senhor É Como Mil Anos',
      text: t(`Senhor, Pedro escreve que "não querendo que ninguém se
        perca" é a razão da tua aparente demora — "um dia para o
        Senhor é como mil anos." Tua paciência não é indiferença, mas
        misericórdia deliberada. Ajuda-me a interpretar minha própria
        espera dessa forma. Amém.`),
    },
    meditation: {
      prompt: t(`Pedro reformula o que poderia parecer atraso divino
        como expressão ativa de misericórdia — a demora existe
        precisamente porque Deus deseja que mais pessoas se
        arrependam.`),
      questions: [
        'Você já interpretou a demora de Deus como indiferença, quando poderia ser misericórdia deliberada?',
        'Como essa reformulação muda sua paciência diante de orações ainda não respondidas?',
        'Que "tempo de Deus" você precisa confiar hoje, mesmo sem entender completamente o motivo da espera?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aguardamos Novos Céus e Nova Terra',
          text: t(`Senhor, em 2 Pedro 3:13 declaramos nossa esperança:
            "Nós, porém, segundo a sua promessa, aguardamos novos céus
            e uma nova terra, em que habita a justiça." Não espero
            apenas um ajuste cosmético deste mundo, mas a renovação
            completa onde a justiça mora em casa. Que essa esperança
            guie minhas escolhas hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A promessa de "novos céus e nova terra, em que
            habita a justiça" dá direção ética ao presente: vivemos
            agora segundo os valores do mundo que há de vir.`),
          questions: [
            'Como a certeza de uma nova criação transforma seu modo de lidar com as dores do mundo atual?',
            'De que maneira você pode praticar hoje a justiça que habitará os novos céus e nova terra?',
            'O que renova sua esperança quando o mundo parece cansado e injusto?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Princípio do Evangelho de Jesus Cristo',
      text: t(`Senhor, Marcos abre seu evangelho direto ao ponto:
        "princípio do evangelho de Jesus Cristo, Filho de Deus." Sem
        genealogias longas, sem preâmbulo — ação imediata. Que minha
        própria fé tenha essa mesma urgência direta, sem
        procrastinação desnecessária. Amém.`),
    },
    meditation: {
      prompt: t(`O estilo de Marcos é notavelmente direto e urgente
        comparado aos outros evangelhos — a ação começa imediatamente,
        refletindo o caráter de todo o livro.`),
      questions: [
        'Sua fé tende a ser mais contemplativa e lenta, ou ativa e urgente como o estilo de Marcos?',
        'Que "procrastinação espiritual" você reconhece em sua própria vida de fé?',
        'O que significaria abordar hoje sua fé com essa mesma urgência direta?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Envio o Meu Mensageiro Diante de Ti',
          text: t(`Senhor, Marcos 1:2 cita a promessa antiga: "Eis que
            eu envio o meu mensageiro diante de ti, o qual preparará o
            teu caminho." Antes de agir, tu sempre preparas o terreno
            com fidelidade. Agradeço pelas pessoas que enviaste à minha
            frente para abrir caminho até ti. Amém.`),
        },
        meditation: {
          prompt: t(`Ninguém chega à fé sozinho; Deus envia
            mensageiros humanos para preparar o caminho do coração.`),
          questions: [
            'Quem foram os "mensageiros" que Deus usou para preparar seu caminho até Cristo?',
            'Você tem agradecido a Deus por essas pessoas ou mesmo expressado gratidão a elas?',
            'Para quem você pode ser um mensageiro que prepara o caminho hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Comia Gafanhotos e Mel Silvestre',
      text: t(`Senhor, João Batista vivia de forma radicalmente
        simples — vestes de pelos de camelo, gafanhotos e mel
        silvestre — sem que isso diminuísse sua autoridade profética.
        Livra-me de associar credibilidade espiritual com conforto ou
        aparência convencional. Amém.`),
    },
    meditation: {
      prompt: t(`A descrição física de João contrasta deliberadamente
        com expectativas religiosas convencionais da época — sua
        autoridade vinha do chamado, não da aparência ou conforto.`),
      questions: [
        'Você já julgou a credibilidade espiritual de alguém pela aparência externa ou estilo de vida convencional?',
        'O que a simplicidade radical de João ensina sobre onde reside autoridade genuína?',
        'Que "conforto" você poderia dispensar para viver mais alinhado com seu propósito real?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Batismo de Arrependimento para Remissão',
          text: t(`Senhor, João pregava no deserto "o batismo de
            arrependimento para remissão de pecados" (Marcos 1:4). O
            arrependimento não é um peso sem saída, mas o caminho para
            o perdão e a limpeza. Lava hoje meu coração de tudo o que
            me afasta de ti. Amém.`),
        },
        meditation: {
          prompt: t(`Em Marcos 1:4, arrependimento e remissão de pecados
            caminham juntos: Deus não expõe nossa culpa para humilhar,
            mas para perdoar.`),
          questions: [
            'Há algum pecado que você tem evitado confessar por medo ou vergonha?',
            'Como a promessa de "remissão" te encoraja a ser totalmente honesto com Deus hoje?',
            'Que alívio você experimenta quando entrega suas falhas ao perdão de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ele Vos Batizará no Espírito Santo',
      text: t(`Senhor, encerramos esta semana com a promessa de João:
        "ele, porém, vos batizará no Espírito Santo." Toda a
        preparação de João aponta para além de si mesmo, para algo
        maior que só Cristo pode dar. Que minha própria preparação
        aponte sempre além de mim mesmo, para ti. Amém.`),
    },
    meditation: {
      prompt: t(`João se descreve deliberadamente como menor —
        "não sou digno... de desatar a correia" — apontando toda
        atenção para além de si mesmo, um modelo de humildade
        vocacional.`),
      questions: [
        'Esta segunda semana — do consolo de Isaías à humildade radical de João — o que te ensinou sobre preparação genuína?',
        'Você aponta, como João, além de si mesmo em qualquer influência que tenha sobre outros?',
        'Como você quer entrar na terceira semana do Advento, à luz dessa reflexão?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vem Após Mim Aquele Que É Mais Poderoso',
          text: t(`Senhor Jesus, João anuncia em Marcos 1:7: "Após mim
            vem aquele que é mais poderoso do que eu." Ao encerrar a
            segunda semana do Advento, reconheço que toda preparação
            humana é pequena diante do teu poder salvador. Vem reinar
            com teu Espírito na minha vida. Amém.`),
        },
        meditation: {
          prompt: t(`A força do Advento não está na nossa capacidade de
            nos preparar, mas no poder daquele que vem ao nosso
            encontro.`),
          questions: [
            'Onde você tem confiado mais no seu próprio esforço do que no poder de Cristo?',
            'O que muda quando você entra na terceira semana sabendo que Cristo é mais poderoso que suas fraquezas?',
            'Como você quer acolher a presença do Espírito Santo nos próximos dias?',
          ],
        },
      },
    },
  },
];

// Advento 3 — Isaías 61:1-4, 8-11 · Salmo 126 · 1 Tessalonicenses 5:16-24 · João 1:6-8, 19-28
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Ungiu-me para Pregar Boas-Novas aos Mansos',
      text: t(`Senhor, Isaías descreve uma unção específica: "ungiu-me
        para pregar boas-novas aos mansos... a restaurar os contritos
        de coração." Neste Domingo Gaudete, celebro que a boa notícia
        é dirigida especificamente a quem está humilde e quebrantado,
        não apenas aos fortes. Amém.`),
    },
    meditation: {
      prompt: t(`A lista de destinatários da unção — mansos,
        contritos, cativos, presos — descreve especificamente pessoas
        em posição de fraqueza, não de força ou realização.`),
      questions: [
        'Você se identifica mais com os "fortes" que já têm tudo resolvido, ou com os "mansos e contritos" que precisam de boas novas?',
        'Onde você reconhece, honestamente, precisar dessa restauração hoje?',
        'Como isso muda sua forma de anunciar boas notícias a outros que estão quebrantados?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Proclamar o Ano Aceitável do Senhor',
          text: t(`Senhor, em Isaías 61:2 o ungido vem "a apregoar o
            ano aceitável do Senhor". Não é apenas um alívio pontual,
            mas um tempo inteiro de favor e libertação inaugurado por
            ti. Recebo hoje esse tempo de graça com alegria. Amém.`),
        },
        meditation: {
          prompt: t(`O "ano aceitável" remete ao Jubileu — perdão de
            dívidas, libertação de cativos e recomeço para os que
            haviam perdido tudo.`),
          questions: [
            'Que dívida emocional ou espiritual você sente que Deus já perdoou, mas você ainda carrega?',
            'Como você pode estender um gesto de "Jubileu" — perdão ou alívio — a alguém hoje?',
            'O que torna este Domingo Gaudete um tempo de graça real para você?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Grinalda em Vez de Cinzas',
      text: t(`Senhor, prometeste "dar-lhes uma grinalda em vez de
        cinzas, óleo de gozo em vez de pranto." Uma troca completa,
        não parcial. Que áreas de luto e cinzas em minha vida tu
        queres transformar em celebração genuína nesta estação de
        alegria? Amém.`),
    },
    meditation: {
      prompt: t(`As trocas são específicas e completas — não apenas
        alívio da dor, mas substituição por algo positivo e
        celebratório (grinalda, óleo de gozo, louvor).`),
      questions: [
        'Que "cinzas" você carrega que você gostaria que Deus transformasse em "grinalda"?',
        'Você já experimentou essa troca completa em alguma área da sua vida?',
        'O que significaria celebrar essa esperança hoje, mesmo antes de ver a transformação completa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Regozijo-me Muito no Senhor',
          text: t(`Senhor, Isaías 61:10 canta: "Regozijar-me-ei muito no
            Senhor, a minha alma se alegrará no meu Deus; porque me
            vestiu de vestes de salvação." Minha alegria não depende
            do meu desempenho, mas das vestes que tu mesmo colocaste
            em mim. Visto hoje a alegria da tua salvação. Amém.`),
        },
        meditation: {
          prompt: t(`A alegria em Isaías 61:10 nasce de ser vestido por
            Deus com "vestes de salvação" e "manto de justiça" — um
            presente recebido, não conquistado.`),
          questions: [
            'Sua alegria espiritual tem dependido mais do seu humor ou da salvação que Deus já te deu?',
            'O que significa vestir hoje o "manto de justiça" de Cristo?',
            'Como você pode compartilhar essa alegria serena com alguém abatido?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Éramos Como os Que Estão Sonhando',
      text: t(`Senhor, o salmista descreve a restauração como algo
        quase inacreditável: "quando o Senhor trouxe do cativeiro os
        que voltaram a Sião, éramos como os que estão sonhando." Que
        eu confie que tua restauração, quando vier, pode superar até
        minha própria capacidade de imaginar. Amém.`),
    },
    meditation: {
      prompt: t(`A comparação com um sonho sugere restauração tão
        completa que parece surreal — a realidade excedendo a
        expectativa, não apenas cumprindo-a minimamente.`),
      questions: [
        'Você já experimentou uma restauração tão completa que parecia "sonho"?',
        'O que impede você de esperar esse tipo de restauração completa, em vez de conformar-se com o mínimo?',
        'Como cultivar expectativa genuína, sem cair em fantasia irrealista?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Os Que Semeiam em Lágrimas',
          text: t(`Senhor, o Salmo 126:5 garante: "Os que semeiam em
            lágrimas segarão com alegria." Nem toda semente lançada
            com dor se perde no chão; tu guardas cada esforço fiel.
            Dá-me perseverança para continuar semeando o bem mesmo nos
            dias difíceis. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo honra o custo da semeadura ("em lágrimas")
            e promete uma colheita desproporcional de alegria.`),
          questions: [
            'Onde você tem semeado com lágrimas — orando, servindo ou perdoando sem ver resultado imediato?',
            'Como a promessa da colheita renova sua disposição para não desistir?',
            'Que pequena semente de bem você pode plantar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Regozijai-vos Sempre, Orai Sem Cessar',
      text: t(`Senhor, Paulo condensa a vida cristã em instruções
        curtas: "regozijai-vos sempre. Orai sem cessar. Em tudo dai
        graças." Simplicidade radical que resume disciplinas
        profundas. Ajuda-me a viver hoje segundo esse trio simples de
        instruções. Amém.`),
    },
    meditation: {
      prompt: t(`As três instruções são notavelmente breves, mas
        radicais em seu alcance — "sempre", "sem cessar", "em tudo" —
        cobrindo cada momento, sem exceção.`),
      questions: [
        'Qual das três instruções — alegria constante, oração contínua, gratidão em tudo — é mais difícil para você atualmente?',
        'O que significaria praticar genuinamente "orar sem cessar", não como fórmula, mas como disposição constante?',
        'Como esses três hábitos, praticados juntos, se reforçam mutuamente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Extingais o Espírito',
          text: t(`Senhor, em 1 Tessalonicenses 5:19 Paulo exorta: "Não
            extingais o Espírito." Às vezes abafamos tua voz por
            pressa, cinismo ou medo de sair do controle. Mantém acesa
            a chama do teu Espírito em mim hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O Espírito atua como fogo que aquece e ilumina;
            podemos sufocar sua ação quando fechamos o coração à sua
            direção.`),
          questions: [
            'O que costuma "apagar" sua sensibilidade ao Espírito Santo na rotina?',
            'Há alguma convicção ou impulso bom que você tem adiado?',
            'Como você pode dar mais espaço ao Espírito hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eu Não Sou o Cristo',
      text: t(`Senhor, quando perguntaram a João se ele era o Cristo,
        respondeu com clareza: "eu não sou o Cristo." Nenhuma
        ambiguidade, nenhuma tentação de aceitar honra que não lhe
        pertencia. Dá-me essa mesma clareza sobre meus próprios
        limites e sobre quem realmente ocupa o centro. Amém.`),
    },
    meditation: {
      prompt: t(`João recusa três identidades honrosas em sequência
        — Cristo, Elias, o Profeta — insistindo em se definir apenas
        como "a voz", uma função de apontar para outro.`),
      questions: [
        'Você já foi tentado a aceitar crédito ou honra que não pertencia genuinamente a você?',
        'Como a clareza de João sobre sua própria identidade e limites desafia sua própria tentação de "parecer mais importante"?',
        'O que significa definir-se, como João, apenas em função de apontar para Cristo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Veio Para Testemunho da Luz',
          text: t(`Senhor, João 1:7 diz que João Batista "veio para
            testemunho, para que testificasse da luz, para que todos
            cressem por ele". Não sou a luz, mas posso refletir a
            tua luz com fidelidade onde estou. Usa minha vida hoje
            como testemunho simples de quem tu és. Amém.`),
        },
        meditation: {
          prompt: t(`A missão da testemunha é ser transparente: quanto
            menos chama atenção para si, mais claramente a Luz é vista.`),
          questions: [
            'Onde você tem tentado brilhar por conta própria em vez de apenas refletir a Luz?',
            'Quem precisa ver um testemunho simples e verdadeiro de Cristo através de você hoje?',
            'Como a clareza de propósito traz paz ao seu coração?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'No Meio de Vós Está Um a Quem Vós Não Conheceis',
      text: t(`Senhor, João disse à multidão: "no meio de vós está um
        a quem vós não conheceis." Tua presença pode estar próxima,
        mesmo quando não reconhecida. Abre meus olhos para reconhecer
        tua proximidade que talvez eu esteja perdendo hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A afirmação de João é surpreendente — o Messias já
        estava presente, no meio da multidão, mas não reconhecido —
        um lembrete de que presença física não garante reconhecimento
        genuíno.`),
      questions: [
        'Existe alguma forma pela qual Deus pode estar "no meio" da sua vida hoje, ainda não reconhecida?',
        'O que dificulta reconhecer a presença de Deus quando ela não vem de forma óbvia ou esperada?',
        'Que prática ajudaria você a estar mais atento a essa presença despercebida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Sou a Voz do Que Clama no Deserto',
          text: t(`Senhor, em João 1:23 João se define sem vaidade: "Eu
            sou a voz do que clama no deserto: Endireitai o caminho do
            Senhor." Mesmo quando ninguém ouve ou entende, vale a pena
            ser fiel à missão que me deste. Dá-me perseverança na minha
            vocação. Amém.`),
        },
        meditation: {
          prompt: t(`Ser "voz no deserto" significa falar a verdade de
            Deus mesmo sem aplauso imediato.`),
          questions: [
            'Você tem medido o valor do que faz pelo aplauso das pessoas ou pela fidelidade a Deus?',
            'Em que "deserto" Deus te colocou hoje para ser uma voz de esperança?',
            'Como você pode honrar sua vocação com humildade hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Preparar os Seus Caminhos',
      text: t(`Senhor, encerramos esta semana com o propósito de
        João, "preparar os seus caminhos" — toda sua vida orientada
        para um propósito além de si mesmo. Que minha própria vida
        esta semana, especialmente com o Natal se aproximando, esteja
        orientada para preparar espaço genuíno para ti. Amém.`),
    },
    meditation: {
      prompt: t(`A missão inteira de João se resume a essa única
        função — preparação — um modelo de vida vivida em função de
        um propósito maior, não de realização pessoal isolada.`),
      questions: [
        'Esta terceira semana — da alegria completa de Isaías à humildade de João — o que te ensinou sobre viver com propósito orientado além de si mesmo?',
        'O que significaria, concretamente, "preparar o caminho" para Cristo nesta última semana antes do Natal?',
        'Como você quer entrar na quarta e última semana do Advento, à luz dessa reflexão?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fiel É o Que Vos Chama',
          text: t(`Senhor, encerramos esta semana com a garantia de 1
            Tessalonicenses 5:24: "Fiel é o que vos chama, o qual
            também o fará." Não entro na última semana do Advento
            confiando na minha força, mas na tua fidelidade que
            completa o que começou. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo fecha a carta lembrando que a santificação é
            obra do Deus fiel, não apenas esforço humano isolado.`),
          questions: [
            'Que peso de perfeccionismo você pode entregar a Deus ao entrar na quarta semana do Advento?',
            'Como a fidelidade de Deus te dá descanso hoje?',
            'Com que atitude você quer viver os últimos dias de espera até o Natal?',
          ],
        },
      },
    },
  },
];

// Advento 4 — 2 Samuel 7:1-11, 16 · Salmo 89:1-4, 19-26 · Romanos 16:25-27 · Lucas 1:26-38
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Edificar-me-ás Tu uma Casa?',
      text: t(`Senhor, Davi quis construir-te uma casa de cedro, e
        respondeste com uma pergunta que inverte a expectativa:
        "edificar-me-ás tu uma casa para eu nela habitar?" Às vezes
        meus melhores planos para te servir não são exatamente o que
        pedes. Ajuda-me a ouvir tua vontade real, não apenas minha
        boa intenção. Amém.`),
    },
    meditation: {
      prompt: t(`A intenção de Davi era genuinamente boa e piedosa
        — e ainda assim Deus a redireciona, revelando um plano maior
        (uma casa dinástica, não um templo) que Davi não havia
        imaginado.`),
      questions: [
        'Você já teve uma boa intenção de servir a Deus que ele redirecionou para algo diferente do que você planejava?',
        'Como discernir entre boa intenção genuína e a vontade específica de Deus?',
        'O que significaria estar aberto a esse tipo de redirecionamento em seus próprios planos?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Andei Contigo Por Onde Quer Que Foste',
          text: t(`Senhor, em 2 Samuel 7:9 lembras a Davi: "Eu estive
            contigo por onde quer que andaste." Antes de qualquer casa
            de pedra que eu tente construir para ti, tu já caminhaste
            comigo em cada etapa da minha estrada. Agradeço pela tua
            companhia fiel. Amém.`),
        },
        meditation: {
          prompt: t(`Deus lembra a Davi que nunca precisou de um templo
            fixo para estar presente: ele acompanhou seu servo em
            tendas e desertos.`),
          questions: [
            'Em que momentos da sua história você percebe agora que Deus esteve com você o tempo todo?',
            'Como essa memória de fidelidade acalma sua pressa de realizar grandes feitos para Deus?',
            'Por qual etapa da sua caminhada você quer agradecer hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eu Te Farei um Grande Nome',
      text: t(`Senhor, ao redirecionar o plano de Davi, prometeste
        algo maior: "eu te farei um grande nome... o teu trono será
        estabelecido para sempre." O redirecionamento não foi
        diminuição, mas ampliação do propósito original. Confio que
        teus redirecionamentos na minha vida seguem esse mesmo padrão.
        Amém.`),
    },
    meditation: {
      prompt: t(`A promessa que substitui o plano original de Davi é
        maior, não menor — um padrão que sugere que os desvios de
        Deus em relação aos nossos planos geralmente levam a algo mais
        amplo, não a uma perda.`),
      questions: [
        'Você já experimentou um redirecionamento de Deus que, no fim, se revelou maior do que seu plano original?',
        'Como essa confiança muda sua reação atual a um plano que parece estar sendo redirecionado?',
        'O que significaria confiar nesse padrão diante de uma decepção presente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Teu Reino Será Firme Para Sempre',
          text: t(`Senhor, a promessa a Davi em 2 Samuel 7:16 — "o teu
            reino será firme para sempre diante de ti" — encontra seu
            cumprimento definitivo em Jesus, o Filho de Davi. Todos os
            reinos humanos passam, mas o teu permanece. Ancora meu
            coração nesse Reino eterno hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A dinastia de Davi aponta para Cristo, cujo Reino
            não conhece declínio nem fim.`),
          questions: [
            'Que segurança ou projeto humano tem parecido instável ultimamente?',
            'Como pertencer ao Reino eterno de Cristo relativiza suas preocupações de hoje?',
            'De que maneira você pode honrar a Cristo como Rei nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Cantarei para Sempre as Benignidades do Senhor',
      text: t(`Senhor, o salmista se compromete: "cantarei para
        sempre as benignidades do Senhor." Nesta última semana antes
        do Natal, que meu próprio louvor seja sustentado — não apenas
        emocionado no momento da celebração, mas comprometido para
        sempre. Amém.`),
    },
    meditation: {
      prompt: t(`O compromisso é explicitamente de longo prazo —
        "para sempre" — não uma explosão emocional momentânea de
        gratidão, mas disposição contínua e duradoura.`),
      questions: [
        'Seu louvor a Deus tende a ser mais emocional e momentâneo, ou sustentado ao longo do tempo?',
        'O que ajudaria você a manter esse compromisso de louvor mesmo depois que a celebração do Natal passar?',
        'Que benignidade específica de Deus você quer se comprometer a lembrar "para sempre"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ele Me Chamará: Tu És Meu Pai',
          text: t(`Senhor, no Salmo 89:26 o ungido clama: "Ele me
            chamará: Tu és meu Pai, meu Deus, e a rocha da minha
            salvação." No coração do Natal está essa intimidade de
            filho com o Pai. Ensina-me a descansar hoje nesse vínculo
            seguro contigo. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 89 une a grandeza da aliança real com a
            ternura filial: "Tu és meu Pai, meu Deus, e a rocha da
            minha salvação".`),
          questions: [
            'Você tem se relacionado com Deus mais como um patrão exigente ou como um Pai que é rocha de salvação?',
            'O que muda no seu dia quando você se aproxima de Deus como filho amado?',
            'Como você pode expressar confiança filial hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Mistério Guardado em Silêncio',
      text: t(`Senhor, Paulo fala de "revelação do mistério guardado
        em silêncio desde os tempos eternos, mas agora manifesto."
        Nesta véspera do Natal, celebro que o que estava escondido
        finalmente se tornou visível em Cristo. Que eu receba essa
        revelação com o assombro que ela merece. Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem de "mistério revelado" enfatiza que o
        Natal não é apenas um evento histórico, mas o clímax de um
        plano eterno, finalmente tornado visível no tempo.`),
      questions: [
        'Como a ideia de um "mistério eterno" finalmente revelado muda a forma como você vê o nascimento de Jesus?',
        'Você ainda consegue sentir assombro genuíno diante dessa revelação, ou ela se tornou familiar demais?',
        'O que ajudaria você a recuperar esse assombro nesta véspera do Natal?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ao Único Deus Sábio Seja Glória',
          text: t(`Senhor, em Romanos 16:27 Paulo encerra com doxologia:
            "Ao único Deus sábio seja dada glória por Jesus Cristo para
            todo o sempre." Quando não entendo todos os detalhes do teu
            plano, ainda posso confiar na tua sabedoria perfeita.
            Recebe hoje a minha adoração. Amém.`),
        },
        meditation: {
          prompt: t(`A doxologia final de Romanos celebra o "único Deus
            sábio" — aquele que conduz a história com sabedoria acima
            da nossa compreensão.`),
          questions: [
            'Em que situação atual você precisa confiar na sabedoria de Deus mesmo sem entender tudo?',
            'Como a adoração ("seja dada glória") muda o clima do seu coração?',
            'Por que você quer glorificar a Deus hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Como Se Fará Isso?',
      text: t(`Senhor, Maria perguntou honestamente ao anjo: "como se
        fará isso, uma vez que não conheço varão?" Uma pergunta real,
        não resistência de fé, apenas busca genuína de entendimento.
        Recebe minhas próprias perguntas honestas sobre como tuas
        promessas se cumprirão. Amém.`),
    },
    meditation: {
      prompt: t(`A pergunta de Maria não é repreendida pelo anjo —
        diferente da reação a Zacarias por dúvida similar — sugerindo
        que perguntas genuínas de entendimento são diferentes de
        descrença resistente.`),
      questions: [
        'Você distingue entre perguntas genuínas de busca por entendimento e dúvida resistente que rejeita a possibilidade?',
        'Que pergunta honesta você tem sobre como uma promessa de Deus se cumprirá na sua vida?',
        'Como a resposta gentil do anjo a Maria muda sua confiança em trazer perguntas honestas a Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Salve, Agraciada; o Senhor É Contigo',
          text: t(`Senhor, o anjo saúda Maria em Lucas 1:28: "Salve,
            agraciada; o Senhor é contigo." Antes de qualquer tarefa
            extraordinária, vem a declaração da tua graça e da tua
            companhia. Ajuda-me a ouvir hoje que sou amado e
            acompanhado por ti. Amém.`),
        },
        meditation: {
          prompt: t(`"Agraciada" significa literalmente "alguém que
            recebeu favor gratuito" — Maria é escolhida pela graça, não
            por mérito prévio.`),
          questions: [
            'Você costuma sentir que precisa merecer a presença de Deus antes de servi-lo?',
            'Como lembrar que "o Senhor é contigo" diminui o medo diante dos desafios?',
            'Que área da sua vida precisa receber hoje essa certeza de graça?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Para Deus Nada Será Impossível',
      text: t(`Senhor, o anjo respondeu à pergunta de Maria com a
        promessa: "para Deus nada será impossível." Não uma resposta
        completa ao "como", mas garantia suficiente sobre teu poder.
        Que essa mesma garantia sustente minha própria fé diante do
        que não compreendo completamente. Amém.`),
    },
    meditation: {
      prompt: t(`A resposta do anjo não explica o mecanismo — apenas
        afirma a capacidade de Deus, sugerindo que fé genuína às vezes
        significa confiar no poder de Deus sem exigir explicação
        completa do processo.`),
      questions: [
        'Você exige entender completamente o "como" antes de confiar em uma promessa de Deus?',
        'O que significa descansar na garantia de que "nada será impossível" para Deus, mesmo sem explicação completa?',
        'Que impossibilidade você enfrenta hoje que precisa dessa mesma confiança?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Descerá Sobre Ti o Espírito Santo',
          text: t(`Senhor, em Lucas 1:35 o anjo explica a Maria:
            "Descerá sobre ti o Espírito Santo, e a virtude do
            Altíssimo te cobrirá com a sua sombra." O que tu chamas a
            gerar na minha vida não depende da minha capacidade, mas da
            sombra do teu Espírito. Cobre-me com tua graça hoje.
            Amém.`),
        },
        meditation: {
          prompt: t(`A mesma nuvem de glória que cobria o tabernáculo
            cobre Maria: Deus mesmo realiza o milagre através de vasos
            humanos disponíveis.`),
          questions: [
            'Onde você tem tentado produzir frutos espirituais apenas com esforço próprio?',
            'O que significa depender da "virtude do Altíssimo" no seu cotidiano?',
            'Como você pode abrir espaço para o Espírito agir em você nesta véspera de Natal?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eis Aqui a Serva do Senhor',
      text: t(`Senhor, encerramos o Advento com a resposta final de
        Maria: "eis aqui a serva do Senhor; cumpra-se em mim segundo
        a tua palavra." Rendição completa, depois de perguntas
        honestas, não antes delas. Que eu entre no Natal com essa
        mesma disposição madura de confiança. Amém.`),
    },
    meditation: {
      prompt: t(`A rendição de Maria vem depois do processo completo
        de pergunta e resposta — não é submissão cega, mas confiança
        madura construída através de diálogo genuíno com Deus.`),
      questions: [
        'Todo este Advento — do redirecionamento de Davi à rendição madura de Maria — o que você quer levar para a celebração do Natal?',
        'Você consegue chegar a essa mesma rendição confiante, depois de processar honestamente suas próprias perguntas?',
        'Como você quer entrar no Natal, carregando o que refletiu neste Advento?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Cumpra-se em Mim Segundo a Tua Palavra',
          text: t(`Senhor, no último dia do Advento, faço minhas as
            palavras de Maria em Lucas 1:38: "cumpra-se em mim segundo
            a tua palavra". Mesmo sem controlar todo o futuro, confio
            que a tua palavra é boa e digna de confiança. Recebo com
            alegria o teu Filho que chega. Amém.`),
        },
        meditation: {
          prompt: t(`"Cumpra-se" em Maria não é resignação passiva, mas
            adesão alegre ao plano salvador de Deus que entra no mundo.`),
          questions: [
            'O que precisa ser entregue a Deus com um "cumpra-se" sincero antes do Natal?',
            'Como a confiança na bondade da palavra de Deus muda sua disposição para o novo ano que se aproxima?',
            'Com que oração de gratidão você recebe Cristo hoje?',
          ],
        },
      },
    },
  },
];

const adventB: Record<number, DevotionalSlot[]> = {
  1: week1,
  2: week2,
  3: week3,
  4: week4,
};

export default adventB;
