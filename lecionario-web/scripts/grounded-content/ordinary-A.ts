/**
 * Tempo Comum — Ciclo A — conteúdo ancorado no RCL (leituras reais).
 *
 * Cada semana é um array de 7 DevotionalEntry, índice = date.getDay()
 * (0 = domingo … 6 = sábado). A chave numérica é o Próprio real do
 * RCL (3 a 29) — estável e com o mesmo significado todo ano,
 * calculado por `getProperNumberForDate()` em generate-rcl-data.ts.
 * Ver `findGoverningOrdinarySunday` em generate-devotionals.ts para
 * como a semana certa é escolhida.
 *
 * Cobertura: Ciclo A completo, Próprios 3-29 (27 semanas, 189 dias).
 * Reescrito em 2026-08-17 depois da correção do bug de atribuição de
 * leituras (ver ROADMAP.md 1.2a) — a numeração sequencial antiga
 * (2-28) foi substituída pelo número real do Próprio, e o conteúdo
 * de 8 semanas (Próprios 3, 4, 6, 20, 26, 27, 28, 29) foi escrito do
 * zero porque a base sobre a qual tinham sido escritas originalmente
 * estava incorreta (leituras que não correspondiam a nenhum domingo
 * real do RCL, ou misturavam leituras de domingos diferentes).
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
 * Trindade e o primeiro Domingo real do Tempo Comum (sempre
 * Trindade+1 a Trindade+6, todo ano, sem exceção — é o intervalo fixo
 * entre a Trindade e o Próprio seguinte, ver `firstOrdinarySunday` em
 * generate-rcl-data.ts). Não corresponde a nenhum Próprio do RCL —
 * por isso fica fora da tabela numerada por Próprio — mas sem este
 * conteúdo esses 6 dias ficavam sem devocional nenhum (achado em
 * 2026-08-17). Ancorado nas 4 leituras do próprio Domingo da
 * Trindade (Gênesis 1:1-2:4a · Salmo 8 · 2 Coríntios 13:11-13 ·
 * Mateus 28:16-20), aprofundando o tema ao longo da semana.
 *
 * Índice 0 (domingo) nunca é usado na prática — a Trindade em si é
 * gerada pela estação 'pentecost', não por este arquivo — mas fica
 * preenchido por consistência de tipo.
 */
export const trinityWeekA: DevotionalEntry[] = [
  {
    prayer: {
      title: 'Estou Convosco Todos os Dias',
      text: t(`Deus Uno e Trino, esta semana entre o Domingo da
        Trindade e o início do Tempo Comum não pertence a nenhum
        Próprio específico do calendário — mas não é vazia. Antes de
        enviar os discípulos a fazer discípulos de todas as nações,
        prometeste: "eis que eu estou convosco todos os dias, até a
        consumação dos séculos." Que esta semana comum, sem data
        marcada, seja vivida na certeza dessa presença constante.
        Amém.`),
    },
    meditation: {
      prompt: t(`Esta é a semana de transição do ano litúrgico — sem
        Próprio definido, mas não sem sentido. É um bom convite a
        viver a fé nos dias comuns, não só nos marcados.`),
      questions: [
        'Como você vive a presença de Deus nos dias "sem data marcada" da sua rotina?',
        'O que significaria, para você, confiar na promessa "estou convosco todos os dias" numa semana sem grandes acontecimentos?',
        'Que hábito simples poderia te lembrar, diariamente, dessa presença constante?',
      ],
    },
  },
  {
    prayer: {
      title: 'No Princípio',
      text: t(`Deus Criador, "no princípio criaste os céus e a terra,"
        quando ainda "a terra era sem forma e vazia" e "o teu Espírito
        pairava sobre a face das águas." Antes de qualquer coisa
        existir, já havia comunhão — Pai, Filho e Espírito, um só
        Deus. Que essa mesma ordem apareça na minha própria semana:
        que eu comece pelo que ainda parece "sem forma e vazio" e
        confie que o teu Espírito paira sobre isso, pronto para trazer
        ordem e vida. Amém.`),
    },
    meditation: {
      prompt: t(`O relato da criação já sugere pluralidade dentro da
        unidade de Deus — "Deus", "o Espírito de Deus" — um mistério
        que a doutrina da Trindade tentaria articular séculos depois,
        mas que já está presente desde a primeira linha da
        Escritura.`),
      questions: [
        'Que área da sua vida está hoje "sem forma e vazia", ainda esperando a ordem que só Deus pode trazer?',
        'Como a ideia de que Deus sempre existiu em comunhão — nunca solitário — muda a forma como você entende sua própria necessidade de relacionamento?',
        'O que significaria começar esta semana confiando que o Espírito de Deus já paira sobre o que ainda parece caótico na sua vida?',
      ],
    },
  },
  {
    prayer: {
      title: 'Que É o Homem?',
      text: t(`Senhor, o salmista pergunta, maravilhado: "que é o
        homem, para que te lembres dele? e o filho do homem, para que
        o visites?" Diante da imensidão dos céus, das estrelas que
        estabeleceste, a pergunta é legítima — e ainda assim me
        coroaste "de glória e de honra" e me deste responsabilidade
        sobre a tua criação. Que eu viva esta semana com esse
        equilíbrio: humildade diante da tua grandeza, e dignidade por
        seres tu quem me valoriza. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo não resolve a tensão entre a pequenez humana
        diante do cosmos e a dignidade concedida por Deus — ele
        celebra as duas coisas ao mesmo tempo, sem escolher uma.`),
      questions: [
        'Você vive mais consciente da sua pequenez diante do universo, ou da dignidade que Deus te concedeu? Como equilibrar as duas?',
        'O que significa, para você, que Deus "se lembra" e "visita" pessoalmente alguém tão pequeno diante da vastidão da criação?',
        'Como essa dignidade concedida por Deus deveria moldar a forma como você trata a criação e as pessoas ao seu redor?',
      ],
    },
  },
  {
    prayer: {
      title: 'Graça, Amor e Comunhão',
      text: t(`Deus Trino, Paulo encerra uma carta cheia de correção e
        confronto com uma bênção que resume quem tu és: "a graça do
        Senhor Jesus Cristo, e o amor de Deus, e a comunhão do
        Espírito Santo sejam com todos vós." Graça, amor e comunhão —
        as três pessoas, um só Deus, agindo juntas para o meu bem.
        Que esta bênção não seja só fórmula repetida, mas realidade
        vivida nesta semana comum. Amém.`),
    },
    meditation: {
      prompt: t(`Esta bênção trinitária — usada até hoje no encerramento
        de muitos cultos — nasce, no contexto original, de uma carta
        difícil, cheia de correção. A graça de Deus não espera que
        tudo esteja resolvido para se manifestar.`),
      questions: [
        'Em que área da sua vida você precisa hoje especificamente de graça, de amor, ou de comunhão — as três coisas que Paulo abençoa?',
        'Como você tem experimentado a "comunhão do Espírito Santo" de forma concreta, não apenas como frase repetida?',
        'Que relação sua precisaria receber essa mesma bênção — correção seguida de graça — nesta semana?',
      ],
    },
  },
  {
    prayer: {
      title: 'Mas Alguns Duvidaram',
      text: t(`Senhor Jesus, quando os onze discípulos te viram no
        monte, na Galileia, "o adoraram; mas alguns duvidaram." Nem
        todo mundo ali tinha certeza plena — e ainda assim os
        enviaste a todos, dúvida incluída. Não exigiste fé perfeita
        antes de confiar a missão. Ensina-me a mesma disposição de
        agir em obediência mesmo carregando dúvidas não totalmente
        resolvidas, confiando que a tua autoridade — "toda a
        autoridade no céu e na terra" — cobre o que me falta. Amém.`),
    },
    meditation: {
      prompt: t(`O texto registra a dúvida sem constrangimento —
        "alguns duvidaram" está lado a lado com "o adoraram" — sem que
        Jesus exclua os que duvidavam do envio que se segue.`),
      questions: [
        'Que dúvida você carrega hoje, mesmo em meio à sua fé genuína?',
        'Como o fato de Jesus enviar discípulos que ainda duvidavam muda a forma como você encara sua própria disposição de agir?',
        'Em que área você tem esperado "certeza total" antes de agir, quando talvez baste a obediência disposta, dúvida incluída?',
      ],
    },
  },
  {
    prayer: {
      title: 'Em Nome do Pai, do Filho e do Espírito Santo',
      text: t(`Deus Trino, ao encerrar esta semana comum, entre a
        Trindade e o início do Tempo Comum, volto à fórmula batismal
        que resume toda a fé cristã: "batizando-os em nome do Pai, e
        do Filho, e do Espírito Santo." Fui batizado nesse nome —
        marcado pela comunhão eterna entre as três pessoas de um só
        Deus. Que essa identidade, mais do que qualquer outra, defina
        quem sou ao entrar no Tempo Comum que se aproxima. Amém.`),
    },
    meditation: {
      prompt: t(`A fórmula trinitária do batismo não é apenas ritual —
        marca a identidade mais fundamental de quem é batizado:
        pertencente à comunhão eterna entre Pai, Filho e Espírito
        Santo, não apenas a uma instituição religiosa.`),
      questions: [
        'O que significa para você, concretamente, ter sido batizado "em nome do Pai, do Filho e do Espírito Santo" — não apenas como ritual passado, mas como identidade presente?',
        'Como esta semana de transição — entre a Trindade e o Tempo Comum — te preparou para os próximos meses do ano litúrgico?',
        'Que verdade desta semana sobre a Trindade você quer levar, de forma prática, para os dias comuns que vêm pela frente?',
      ],
    },
  },
];

const ordinaryA: Record<number, DevotionalSlot[]> = {
  // Próprio 5 — Gênesis 12:1-9 · Salmo 33:1-12 · Romanos 4:13-25 · Mateus 9:9-13, 18-26
  5: [
    {
      default: {
        prayer: {
          title: 'Levanta-te e Segue',
          text: t(`Senhor Jesus, tu viste Mateus sentado na coletoria — um
              homem que o povo desprezava — e disseste apenas: "Segue-me."
              Ele se levantou e te seguiu, sem exigir explicações. Naquele
              mesmo dia, uma mulher que sangrava havia doze anos tocou a
              orla do teu manto, e um pai desesperado te pediu que
              ressuscitasses sua filha. A todos tu respondeste com a mesma
              disposição: vem, tem ânimo, tua fé te salvou. Hoje te peço a
              mesma coragem de Mateus para me levantar da mesa onde estou
              acomodado, e a mesma fé da mulher para tocar-te mesmo no meio
              da multidão. Onde eu me escondo por vergonha, chama-me. Onde
              eu desisti de esperar cura, renova em mim a ousadia de
              estender a mão. Amém.`),
        },
        meditation: {
          prompt: t(`No mesmo capítulo, Jesus chama um cobrador de impostos
              desprezado e responde à fé desesperada de uma mulher anônima.
              O Reino de Deus se abre tanto para quem é chamado pelo nome
              quanto para quem apenas ousa tocar a orla do manto.`),
          questions: [
            'Você se identifica mais com Mateus (chamado por nome, precisa se levantar) ou com a mulher (anônima, precisa se aproximar por trás)?',
            'O que te impede de "tocar a orla do manto" — vergonha, descrença, ou o medo de ser notado?',
            'Jesus disse "Misericórdia quero, e não sacrifícios". Onde você tem oferecido religiosidade em vez de misericórdia a alguém?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Os Sãos Não Precisam de Médico',
            text: t(`Senhor Jesus, tu disseste que "os sãos não precisam
              de médico, mas sim os que estão doentes." Obrigado porque
              não preciso fingir saúde espiritual para ser acolhido à
              tua mesa. Recebe a minha fraqueza hoje e cura o que eu
              mesmo não consigo consertar. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 9:12, admitir a própria doença é a única
              condição para ser tratado pelo Médico. Quem se acha são
              demais acaba ficando do lado de fora da mesa.`),
            questions: [
              'Em que área você ainda tenta parecer "são" diante de Deus ou dos outros por orgulho?',
              'Que alívio traz saber que Jesus se senta à mesa exatamente com quem reconhece que precisa de cura?',
              'O que você precisa entregar hoje ao cuidado do Médico?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Sai-te da Tua Terra',
          text: t(`Senhor Deus, a Abrão disseste: "Sai-te da tua terra, da
              tua parentela, e da casa de teu pai, para a terra que eu te
              mostrarei." Não lhe deste mapa, apenas promessa. Ele partiu
              sem saber para onde ia, mas sabendo a quem obedecia. Hoje
              reconheço que também me pedes travessias sem garantias
              visíveis — mudanças de trabalho, de relacionamento, de modo
              de viver — e eu me apego ao que é conhecido, mesmo quando já
              não me serve. Dá-me a coragem de Abrão para deixar Harã
              quando tu chamas, confiando que a bênção prometida — "serás
              uma bênção" — se cumpre não apesar da saída, mas por causa
              dela. Vai à minha frente, Senhor, como foste à frente dele.
              Amém.`),
        },
        meditation: {
          prompt: t(`Abrão tinha 75 anos quando partiu — não era mais
              jovem, não tinha certezas, apenas uma promessa. A fé bíblica
              raramente começa com clareza total; começa com obediência
              parcial e crescente.`),
          questions: [
            'Que "terra, parentela ou casa paterna" — hábito, lugar, relação — Deus pode estar pedindo que você deixe?',
            'Abrão construiu altares em cada parada da jornada (v.7-8). Como você marca, com gratidão, os pontos do seu próprio caminho de fé?',
            'O que mudaria se você tratasse a incerteza atual não como ameaça, mas como o começo de uma promessa ainda não cumprida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Em Ti Serão Benditas Todas as Famílias',
            text: t(`Senhor, ao abençoar Abrão, disseste que nele seriam
              benditas todas as famílias da terra. A tua bênção nunca
              foi pensada para parar em mim. Faz da minha casa e da
              minha vida um canal simples de bênção para quem está ao
              redor. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 12:3, a vocação de Abrão é ser abençoado
              para abençoar. Quando a graça fica represada só em nós,
              perde o seu propósito original.`),
            questions: [
              'Como a bênção que você recebeu de Deus tem alcançado outras pessoas na sua rotina?',
              'Quem hoje precisa ser alcançado por um gesto concreto de bondade da sua parte?',
              'O que significa ser "uma bênção" no seu trabalho ou família nesta segunda-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Pela Palavra do Senhor',
          text: t(`Senhor, o salmista canta que pela tua palavra foram
              feitos os céus, e que tudo o que ordenas simplesmente
              acontece. Tu desfazes o conselho das nações e anulas os
              planos que se erguem contra a tua vontade — mas o teu próprio
              conselho permanece para sempre, geração após geração. Num
              mundo em que tantos projetos humanos parecem inabaláveis,
              ensina-me a confiar que só o que vem de ti tem permanência.
              Que eu não regozije no que é temporário — poder, opinião,
              conquista — mas no Senhor, como manda o salmo em seu primeiro
              verso. Faze de mim um povo bem-aventurado, cujo Deus é o
              Senhor. Amém.`),
        },
        meditation: {
          prompt: t(`"O conselho do Senhor permanece para sempre" — em
              contraste com os planos das nações, que Deus desfaz. O salmo
              convida a medir segurança não pelo que parece forte hoje, mas
              pelo que dura.`),
          questions: [
            'Em que você tem depositado a sensação de segurança nesta fase da vida — em algo que dura, ou em algo passageiro?',
            'O salmo chama a louvar com "cântico novo". Que motivo de gratidão de hoje ainda não virou louvor na sua boca?',
            'Se os planos das nações e das pessoas podem ser desfeitos por Deus, o que isso muda na forma como você reage às notícias que te angustiam?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Os Olhos do Senhor Sobre os Que o Temem',
            text: t(`Senhor, o Salmo 33 lembra que os teus olhos estão
              sobre os que esperam na tua misericórdia, para livrar a
              sua alma da morte e conservá-los vivos na fome. Descanso
              hoje sob o teu olhar atento que não dorme. Amém.`),
          },
          meditation: {
            prompt: t(`Antes de qualquer resposta visível, o Salmo 33:18
              oferece a certeza de que não somos invisíveis a Deus: os
              olhos dele acompanham quem espera na sua misericórdia.`),
            questions: [
              'Em que situação você tem se sentido esquecido ou sem proteção?',
              'Como saber que os olhos do Senhor estão sobre você muda o seu passo hoje?',
              'Onde você precisa esperar na misericórdia de Deus em vez de agir por impulso?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Contra Toda Esperança',
          text: t(`Deus que vivificas os mortos e chamas as coisas que não
              são como se já fossem: Paulo nos conta que Abraão, já com o
              corpo amortecido pela idade, "creu contra a esperança, para
              que se tornasse pai de muitas nações." Ele não fechou os
              olhos para a realidade — sabia da sua idade, sabia do ventre
              estéril de Sara — mas não vacilou por incredulidade, e antes
              se fortaleceu na fé, dando-te glória. Hoje confesso as áreas
              da minha vida que parecem tão mortas quanto o ventre de Sara:
              um sonho adiado, uma relação partida, uma esperança que
              cansei de nutrir. Não me peças que finja não ver a realidade;
              pede-me, como a Abraão, que eu creia que és poderoso para
              cumprir o que prometeste, mesmo contra toda evidência. Amém.`),
        },
        meditation: {
          prompt: t(`A fé de Abraão não foi ingenuidade — ele via
              claramente a impossibilidade humana. A fé bíblica olha de
              frente para o problema e ainda assim confia no poder de
              Deus, não na probabilidade das circunstâncias.`),
          questions: [
            'Existe alguma promessa de Deus que você parou de esperar por parecer "biologicamente" ou circunstancialmente impossível?',
            'O que significa, na prática, "crer contra a esperança" sem cair em negação da realidade?',
            'Como você pode, hoje, "dar glória a Deus" antes mesmo de ver a promessa se cumprir, como fez Abraão?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Fortaleceu-se na Fé, Dando Glória a Deus',
            text: t(`Senhor, Abraão não se fortaleceu olhando para o
              próprio esforço, mas dando glória a ti enquanto esperava.
              Quando a minha fé parecer fraca, ensina-me a adorar-te
              pelo que tu és, e não apenas pelo que já recebi. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 4:20, o louvor não é só o resultado da fé;
              ele é o próprio caminho pelo qual a fé se fortalece na
              espera.`),
            questions: [
              'Você costuma esperar a resposta chegar para começar a glorificar a Deus?',
              'Pelo que você pode glorificar a Deus hoje mesmo no meio de uma espera?',
              'Como o louvor muda a perspectiva de quem está cansado?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Misericórdia, Não Sacrifício',
          text: t(`Jesus, Mestre que se assentaste à mesa com publicanos e
              pecadores, enquanto os fariseus observavam de longe,
              escandalizados: ensina-me hoje o que significa "misericórdia
              quero, e não sacrifícios." É mais fácil para mim cumprir
              rituais religiosos do que sentar-me à mesa com quem a minha
              própria comunidade julga indigno. Mateus, um cobrador
              desprezado, tornou-se apóstolo porque tu enxergaste além do
              que ele fazia. Dá-me os teus olhos para ver possibilidade
              onde outros só veem categoria e condenação. Que a minha fé
              não me afaste de quem precisa de médico, mas me leve a
              sentar-me à mesa, como tu sentaste. Amém.`),
        },
        meditation: {
          prompt: t(`Os fariseus não estavam tecnicamente errados sobre
              quem eram os publicanos — mas erraram na resposta. Jesus não
              nega o pecado da mesa; ele oferece cura a quem o reconhece.`),
          questions: [
            'Quem, na sua vida ou na sua igreja, você trata mais como "caso perdido" do que como alguém que precisa de médico?',
            'Em que momentos sua religiosidade tem soado mais como sacrifício (regra cumprida) do que como misericórdia (relação oferecida)?',
            'O que custaria a você, hoje, "sentar-se à mesa" com alguém que preferia manter à distância?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Vim Chamar Justos, Mas Pecadores',
            text: t(`Senhor Jesus, declaraste com clareza: "não vim chamar
              justos, mas pecadores ao arrependimento." Obrigado porque
              não exiges um currículo perfeito para que eu te siga.
              Recebe o meu arrependimento sincero hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 9:13, a porta de entrada do discipulado
              não é a autossuficiência moral, mas o reconhecimento
              humilde de que precisamos de perdão.`),
            questions: [
              'Você ainda tenta esconder as suas falhas antes de se aproximar de Deus?',
              'Que alívio traz saber que Jesus veio exatamente para quem não dá conta sozinho?',
              'Como essa graça recebida pode tornar você mais paciente com os erros dos outros hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Tua Fé Te Salvou',
          text: t(`Senhor Jesus, doze anos de hemorragia consumiram a
              saúde, o dinheiro e a dignidade daquela mulher, mas não
              consumiram a sua fé. Ela não pediu permissão; tocou a orla
              do teu manto por trás, convencida de que isso bastaria. E
              bastou. Tu te voltaste, não para condená-la por tocar-te sem
              autorização segundo a lei, mas para chamá-la de filha e
              confirmar: "Tua fé te salvou." Há em mim desgastes de anos —
              mágoas antigas, hábitos que sangram minha energia, esperas
              que já perderam a conta do tempo. Ensina-me a fé que não
              espera condições ideais para se aproximar de ti. Que eu
              estenda a mão, mesmo por trás, mesmo com medo, e descubra
              que és suficiente. Amém.`),
        },
        meditation: {
          prompt: t(`A mulher tocou "a orla do manto" — o mínimo contato
              possível — e foi o suficiente. Jesus não exige fé perfeita ou
              teologicamente articulada; exige apenas fé que se move em
              direção a ele.`),
          questions: [
            'Que "hemorragia" de longa data — física, emocional ou espiritual — você tem carregado em silêncio?',
            'A mulher agiu por trás, sem ser vista. Isso te ajuda a entender que a fé não precisa ser pública ou espetacular para ser real?',
            'O que significaria, concretamente, "tocar a orla do manto" de Jesus na sua situação atual?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Tem Bom Ânimo, Filha',
            text: t(`Senhor Jesus, ao te voltares para aquela mulher que
              tremia, tu a chamaste de "filha" e lhe deste bom ânimo.
              Não devolveste apenas a saúde, mas a dignidade e o
              pertencimento. Fala hoje ao meu coração temeroso. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 9:22, Jesus é o único que chama a mulher
              curada de "filha". Ele não quer que sejamos apenas
              beneficiários anônimos, mas filhos amados.`),
            questions: [
              'Em que área você tem recebido coisas de Deus à distância, com medo de ser chamado de "filho" ou "filha"?',
              'Que palavra de ânimo de Jesus você precisa ouvir hoje?',
              'A quem você pode devolver dignidade com uma palavra amável nesta sexta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Bem-Aventurada a Nação',
          text: t(`Senhor, ao fim desta semana, olho para trás e vejo
              Abrão partindo sem mapa, uma mulher tocando teu manto em
              desespero, um cobrador de impostos se levantando da mesa. Em
              cada história, a mesma verdade: tu chamas, e a resposta certa
              é confiança, não certeza plena. "Bem-aventurada é a nação
              cujo Deus é o Senhor" — bem-aventurado sou eu, quando faço de
              ti, e não das minhas circunstâncias, o meu ponto de
              referência. Termino esta semana como comecei: sem todas as
              respostas, mas com a certeza de que a tua palavra é reta e as
              tuas obras são feitas com fidelidade. Que eu descanse nisso
              até o próximo chamado. Amém.`),
        },
        meditation: {
          prompt: t(`A semana começou com um chamado (Abrão) e terminou
              com um louvor (Salmo 33). Entre os dois, o mesmo Deus que
              chama é o que sustenta ao longo do caminho — inclusive nos
              dias comuns, sem grandes acontecimentos.`),
          questions: [
            'Olhando para os últimos sete dias, onde você viu Deus agir de um jeito que só percebeu em retrospecto?',
            'O que você levaria desta semana — o chamado de Abrão, a fé da mulher, a misericórdia à mesa de Mateus — para a semana que começa?',
            'Como seria terminar cada semana com um momento intencional de contar, como o salmista, "as obras feitas com fidelidade"?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Nossa Alma Espera no Senhor',
            text: t(`Senhor, encerramos esta semana com o Salmo 33: "a
              nossa alma espera no Senhor; ele é o nosso auxílio e o
              nosso escudo." Descanso hoje na tua fidelidade que sustenta
              quem confia no teu santo nome. Amém.`),
          },
          meditation: {
            prompt: t(`O Salmo 33:20-22 une espera paciente e alegria no
              coração: quem espera no Senhor não espera no vazio, mas sob
              o escudo da sua misericórdia.`),
            questions: [
              'O que você precisa entregar ao Senhor para descansar neste fim de semana?',
              'Que sinal da fidelidade de Deus nesta semana você quer agradecer agora?',
              'Como entrar no domingo com a alma quieta e confiante?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 7 — Gênesis 21:8-21 · Salmo 86:1-10, 16-17 · Romanos 6:1b-11 · Mateus 10:24-39
  7: [
    {
      default: {
        prayer: {
          title: 'Não Temais',
          text: t(`Senhor Jesus, disseste aos teus discípulos: "Não temais
              os que matam o corpo, e não podem matar a alma." Vivemos
              rodeados de medos menores — o que pensarão, o que perderei,
              o que mudará — mas tu convidas a medir tudo pela balança
              certa: nem um passarinho cai sem a vontade do Pai, e até os
              cabelos da minha cabeça estão contados. Se sou tão cuidado em
              detalhe, por que deixo o medo governar minhas decisões? Tira
              de mim o temor que paralisa e a covardia que silencia o que
              devo dizer em teu nome. Que eu valha mais, na minha própria
              confiança, do que muitos passarinhos. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não promete ausência de perigo real — ele
              reconhece que existem os que "matam o corpo". A promessa é
              outra: nada disso está fora do cuidado do Pai, e nada disso
              alcança o que realmente importa.`),
          questions: [
            'Qual medo tem determinado suas escolhas mais do que a tua fé deveria permitir?',
            '"Nem um passarinho cai sem a vontade do Pai" — como essa frase muda a forma como você encara o que foge do seu controle?',
            'O que você tem deixado de dizer ou fazer por medo da reação alheia?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Quem Perder a Sua Vida a Achará',
            text: t(`Senhor Jesus, ensinaste o paradoxo do Reino: quem
              acha a sua vida a perderá, e quem perde a sua vida por tua
              causa a achará. Liberta-me do instinto de autopreservação
              que me encolhe e dá-me coragem para me entregar por amor
              a ti. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 10:39, segurar a vida com punhos fechados
              é o jeito mais rápido de sufocá-la; entregá-la a Cristo é
              o caminho para encontrá-la de verdade.`),
            questions: [
              'O que você tem tentado proteger tanto que acabou perdendo a alegria de viver?',
              'Onde Jesus está convidando você a abrir as mãos hoje?',
              'Como seria viver este domingo com mais entrega e menos autodefesa?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Deus Ouve o Excluído',
          text: t(`Deus que vês e ouves, Agar foi expulsa para o deserto
              com seu filho, sem provisão além de pão e um odre de água,
              até que a água acabou e ela se sentou a chorar, incapaz de
              ver o menino morrer. Mas tu ouviste. O teu anjo bradou do
              céu: "Que tens, Agar? Não temas, porque Deus ouviu a voz do
              menino." Tu não abandonas quem foi descartado por outros,
              ainda que por razões humanamente compreensíveis. Hoje trago
              diante de ti quem se sente como Agar — excluído, sem
              recursos, à beira do desespero — inclusive, às vezes, eu
              mesmo. Abre os meus olhos, como abriste os dela, para que eu
              veja o poço de água que já está diante de mim, mas que a
              angústia me impede de enxergar. Amém.`),
        },
        meditation: {
          prompt: t(`O texto não esconde a injustiça da situação de Agar,
              nem resolve todas as tensões da história. Mas insiste em um
              detalhe: Deus ouviu o choro do menino no deserto, mesmo sendo
              ele o filho "errado", da mãe "errada", na visão da família.`),
          questions: [
            'Quem, na sua vida ou na sua comunidade, ocupa hoje o lugar de Agar — descartado por decisão de outros?',
            '"Deus abriu os olhos dela, e ela viu um poço" (v.19) — que provisão pode já estar diante de você, ainda invisível pela angústia?',
            'Como você pode ser, para alguém, a voz que diz "não temas, Deus ouviu"?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Que Tens, Agar? Não Temas',
            text: t(`Senhor, no momento em que Agar se afastou para não
              ver o filho morrer, tu a chamaste pelo nome: "Que tens,
              Agar? Não temas." Tu não te assustas com o nosso choro nem
              com o nosso desespero. Obrigado por me chamares pelo nome
              no meio do meu deserto. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 21:17, Deus conhece o nome da serva
              expulsa e pergunta pela sua dor antes de apontar a saída.
              O cuidado divino começa pela escuta pessoal.`),
            questions: [
              'Se Deus lhe perguntasse agora "que tens?", qual dor você nomearia sem rodeios?',
              'Por que é tão difícil acreditar que Deus se importa pessoalmente com os nossos momentos de desespero?',
              'Como você pode ouvir alguém hoje sem pressa de dar sermão?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Pobre e Necessitado',
          text: t(`Inclina, Senhor, os teus ouvidos, e ouve-me, porque sou
              pobre e necessitado. Não venho a ti com méritos, mas com a
              mesma confiança do salmista: "a ti, Senhor, elevo a minha
              alma." Tu és bom, e pronto a perdoar, abundante em
              benignidade para com todos os que te invocam. No dia da
              minha angústia clamo a ti, porque sei que respondes.
              Ensina-me o teu caminho, para que eu ande na tua verdade;
              dispõe o meu coração, hoje dividido entre tantas coisas,
              para temer unicamente o teu nome. Volta-te para mim, dá a
              tua força ao teu servo. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo não pede primeiro alívio das circunstâncias
              — pede primeiro que Deus "disponha o coração" para temer o
              seu nome. A prioridade da oração honesta é a unidade
              interior antes da solução externa.`),
          questions: [
            'Quando você ora, pede primeiro alívio ou pede primeiro um coração alinhado com Deus?',
            '"Sou pobre e necessitado" — que área da sua vida você tem escondido de Deus por orgulho, fingindo autossuficiência?',
            'O salmista descreve Deus como "pronto a perdoar". Você vive como se isso fosse verdade sobre você mesmo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Há Deus Semelhante a Ti',
            text: t(`Senhor, o Salmo 86 proclama: "entre os deuses não há
              semelhante a ti, Senhor, nem há obras como as tuas." Diante
              da tua grandeza incomparável, todas as minhas ansiedades
              diminuem de tamanho. Recebe o meu louvor hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Quando olhamos só para os problemas, eles parecem
              gigantes; quando olhamos para a grandeza única de Deus, a
              alma volta a respirar.`),
            questions: [
              'O que tem parecido maior do que Deus na sua mente esta semana?',
              'Como lembrar da grandeza única de Deus muda o tom da sua oração hoje?',
              'Pelo que você pode adorar a Deus agora mesmo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Vivos para Deus',
          text: t(`Senhor, Paulo pergunta: "Permaneceremos no pecado,
              para que abunde a graça? De modo nenhum." Fomos batizados na
              morte de Cristo, para que, como ele foi ressuscitado,
              andássemos também em novidade de vida. O homem velho foi
              crucificado com ele; já não sou obrigado a servir ao pecado
              como antes. Ainda assim, tantas vezes vivo como se aquele
              batismo não tivesse acontecido, voltando aos velhos padrões
              por hábito ou conveniência. Ajuda-me a considerar-me, de
              fato, morto para o pecado e vivo para ti em Cristo Jesus —
              não como esforço moral, mas como identidade já dada. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo usa o verbo "considerai" — um ato deliberado
              da mente, não apenas um sentimento. A vida nova não é sempre
              sentida automaticamente; é escolhida repetidamente, com base
              no que já é verdade.`),
          questions: [
            'Que "homem velho" — padrão antigo de reação, vício ou pensamento — você ainda trata como se estivesse vivo, quando a Escritura diz que já morreu?',
            'O que significa, na prática hoje, "considerar-se morto para o pecado e vivo para Deus"?',
            'Como a lembrança do seu próprio batismo (ou da sua entrega inicial a Cristo) pode fortalecer decisões concretas desta semana?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Se Morremos com Cristo, Com Ele Viveremos',
            text: t(`Senhor, Paulo afirma em Romanos 6: "se já morremos
              com Cristo, cremos que também com ele viveremos." A morte
              e o pecado não têm a última palavra sobre quem está unido
              a Jesus. Renova em mim a alegria da ressurreição. Amém.`),
          },
          meditation: {
            prompt: t(`A união com Cristo não é apenas uma ideia jurídica;
              é participação real na vida do Ressuscitado que vence o
              desânimo e a culpa.`),
            questions: [
              'Onde você precisa lembrar hoje que a ressurreição de Cristo já está operando em você?',
              'Que culpa antiga tenta fazer você duvidar de que anda em novidade de vida?',
              'Como viver esta quarta-feira com a esperança de quem pertence a Cristo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Confessar Diante dos Homens',
          text: t(`Senhor Jesus, tu disseste que não vieste trazer paz à
              terra, mas espada — que o teu nome dividiria até famílias.
              Essas são palavras difíceis para quem busca uma fé
              confortável. Mas tu prometeste também: "todo aquele que me
              confessar diante dos homens, também eu o confessarei diante
              de meu Pai." Ajuda-me a não confundir covardia com paz, nem
              silêncio com sabedoria. Onde tenho escondido minha fé para
              evitar desconforto social ou familiar, dá-me coragem para
              confessar-te sem hostilidade, mas sem vergonha. Que eu ame a
              família, os amigos e a reputação menos do que te amo a ti —
              não porque eles importam pouco, mas porque tu vales mais.
              Amém.`),
        },
        meditation: {
          prompt: t(`A "espada" de Jesus não é violência que ele inflige,
              mas a divisão inevitável que surge quando a lealdade a ele
              entra em conflito com lealdades anteriores — inclusive
              familiares.`),
          questions: [
            'Existe algum contexto — família, trabalho, amizades — em que você mantém sua fé escondida para evitar atrito?',
            '"Quem ama o pai ou a mãe mais do que a mim não é digno de mim" — isso soa duro. Como você entende essa prioridade sem desprezar os relacionamentos familiares?',
            'O que significaria, concretamente esta semana, "confessar a Cristo diante dos homens" num espaço onde isso custa algo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Tomar a Sua Cruz e Seguir-Me',
            text: t(`Senhor Jesus, disseste que quem não toma a sua cruz
              e vem após ti não é digno de ti. Não me deixes inventar
              cruzes artificiais, mas dá-me firmeza para abraçar o custo
              real da obediência diária por amor a ti. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 10:38, tomar a cruz é dizer "não" ao
              egoísmo todos os dias para dizer "sim" a Cristo. O peso se
              torna leve quando lembramos quem caminha à nossa frente.`),
            questions: [
              'Qual é o "não" ao próprio ego que você precisa dizer hoje para seguir a Jesus com verdade?',
              'Você tem evitado alguma obediência simples só porque ela traz desconforto?',
              'Como a companhia de Jesus sustenta você no caminho?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Poço no Deserto',
          text: t(`Deus que proveste água a Agar no lugar mais
              improvável — um deserto onde ela já havia se sentado para ver
              o filho morrer — ensina-me a esperar provisão mesmo quando a
              lógica diz que não há mais saída. Tu não a tiraste do
              deserto; abriste os olhos dela para o que já estava ali.
              Talvez a minha oração de hoje não seja para que retires a
              dificuldade, mas para que eu enxergue o que já colocaste ao
              meu alcance e que a angústia me impede de ver. Do menino
              Ismael fizeste, ainda assim, uma grande nação — mesmo fora da
              linha da promessa principal, ele não ficou fora do teu
              cuidado. Ninguém está fora do teu cuidado. Amém.`),
        },
        meditation: {
          prompt: t(`Ismael não era o filho da promessa, mas Deus cuidou
              dele de qualquer forma — "porque ele é da tua linhagem" e
              porque Deus ouviu seu choro, independentemente de seu lugar
              na história da salvação.`),
          questions: [
            'Você já sentiu que, por não estar no centro do "plano principal" de alguém — família, igreja, trabalho — Deus se importaria menos com você? Como o texto de hoje corrige isso?',
            'Que "poço" você pode já ter diante de si, mas ainda não enxergou por causa da angústia do momento?',
            'Como equilibrar confiança na provisão de Deus com ação prática — como Agar, que "foi, encheu de água o odre" depois de ver o poço?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Deus Estava com o Rapaz',
            text: t(`Senhor, Gênesis 21 registra que "Deus estava com o
              rapaz, e cresceu, e habitou no deserto." Mesmo longe da
              casa de Abraão, a tua presença acompanhou Ismael. Obrigado
              porque não abandonas quem cresce em lugares difíceis.
              Amém.`),
          },
          meditation: {
            prompt: t(`A frase "Deus estava com o rapaz" (Gn 21:20) mostra
              que o cuidado de Deus alcança além das fronteiras que nós
              traçamos.`),
            questions: [
              'Você já percebeu a presença de Deus cuidando de você mesmo em fases difíceis ou fora do esperado?',
              'Por quem você pode orar hoje pedindo que cresça sob o cuidado de Deus?',
              'Que sinal de gratidão você pode oferecer nesta sexta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Ensina-me o Teu Caminho',
          text: t(`Senhor, esta semana trouxe temas difíceis: o medo, a
              exclusão, a morte ao pecado, a divisão pela fé. No meio de
              tudo isso, volto à oração mais simples do salmista:
              "Ensina-me, Senhor, o teu caminho, e andarei na tua verdade;
              dispõe o meu coração para temer o teu nome." Não peço apenas
              alívio das dificuldades que vivi nestes dias, mas um coração
              indiviso, capaz de te seguir mesmo quando o caminho custa
              relacionamentos, conforto ou certezas. Tu és bom e pronto a
              perdoar. Descanso nisso ao encerrar esta semana. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 86 termina pedindo um sinal do favor de Deus
              "para que o vejam" os que se opõem — não por vaidade, mas
              para que a fidelidade de Deus seja visível também aos que
              duvidam.`),
          questions: [
            'Dos temas desta semana — medo, exclusão, morte ao pecado, confissão pública — qual tocou mais fundo em você, e por quê?',
            'Como seria pedir a Deus um "coração indiviso" de forma concreta, e não apenas como figura de linguagem?',
            'Que sinal da fidelidade de Deus nesta semana você poderia compartilhar com alguém que está duvidando?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Mostra-me Um Sinal para o Bem',
            text: t(`Senhor, encerro esta semana com o último verso do
              Salmo 86: "mostra-me um sinal para o bem... porque tu,
              Senhor, me ajudaste e me consolaste." Recebo o teu consolo
              e entro no descanso do fim de semana em paz. Amém.`),
          },
          meditation: {
            prompt: t(`O Salmo 86:17 une ajuda e consolo: Deus não apenas
              sustenta o servo na luta, mas também consola o seu coração
              cansado.`),
            questions: [
              'Onde você experimentou o consolo de Deus ao longo desta semana?',
              'O que você quer agradecer antes de entrar no domingo?',
              'Como descansar hoje sabendo que o Senhor já ajudou você até aqui?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 8 — Gênesis 22:1-14 · Salmo 13 · Romanos 6:12-23 · Mateus 10:40-42
  8: [
    {
      default: {
        prayer: {
          title: 'Um Copo de Água Fresca',
          text: t(`Senhor Jesus, tu disseste que quem recebe um dos teus
              pequeninos, ainda que apenas com um copo de água fresca, não
              perderá a sua recompensa. Que alívio: não preciso de grandes
              feitos para servir ao teu Reino. O gesto pequeno, oferecido
              por amor a ti, tem valor eterno diante de teus olhos.
              Ensina-me a não desprezar as oportunidades discretas de
              hospitalidade e cuidado que cruzam meu caminho todos os dias
              — porque quem recebe, a ti recebe; e quem te recebe, recebe
              aquele que te enviou. Que eu não subestime o copo de água
              que posso oferecer hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus termina um discurso sobre perseguição, divisão
              e o custo do discipulado com a promessa mais simples
              possível: até o gesto mais modesto de hospitalidade tem
              recompensa eterna.`),
          questions: [
            'Depois de uma semana pensando em "espada" e divisão, como esse convite ao pequeno gesto de cuidado muda o tom?',
            'Que "copo de água fresca" — pequeno, sem alarde — você pode oferecer a alguém hoje?',
            'Você tende a menosprezar gestos pequenos de fé por não parecerem "suficientes"? O que este texto diz sobre isso?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Quem Vos Recebe, a Mim Me Recebe',
            text: t(`Senhor Jesus, disseste aos discípulos: "quem vos
              recebe, a mim me recebe; e quem me recebe a mim, recebe
              aquele que me enviou." Dá-me consciência de que carrego a
              tua presença nos encontros simples deste domingo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 10:40, a hospitalidade cristã tem peso
              sagrado: acolher o enviado de Cristo é acolher o próprio
              Cristo e o Pai que o enviou.`),
            questions: [
              'Como você trata as pessoas que cruzam o seu caminho hoje — como interrupções ou como encontros onde Cristo está presente?',
              'Quem você pode acolher com atenção sincera neste domingo?',
              'O que significa representar a mansidão de Jesus no seu ambiente?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Eis-Me Aqui',
          text: t(`Deus que provaste Abraão pedindo o que lhe era mais
              precioso, e ele respondeu apenas: "Eis-me aqui" — três vezes
              ao longo da narrativa, sem saber ainda como a história
              terminaria. Confesso que a minha obediência costuma vir com
              condições: obedeço se entender, se concordar, se parecer
              seguro. Abraão levantou-se de manhã cedo, sem debater, sem
              procrastinar, ainda que o pedido parecesse contradizer tudo o
              que lhe havias prometido sobre Isaque. Não te peço para nunca
              sentir o peso de um chamado difícil; peço a coragem de dizer
              "eis-me aqui" antes de entender o desfecho. Amém.`),
        },
        meditation: {
          prompt: t(`Abraão não recebeu explicação alguma antes de
              partir — apenas a ordem. Sua obediência precedeu sua
              compreensão, o que é o oposto de como normalmente preferimos
              viver a fé.`),
          questions: [
            'Existe algum chamado de Deus na sua vida que você está adiando até "entender melhor" o motivo?',
            '"Eis-me aqui" aparece três vezes no capítulo — a Deus, a Isaque, ao anjo. Você diria essa frase de disponibilidade a Deus hoje, sem saber o desfecho?',
            'O que te ajuda a distinguir entre obediência corajosa e obediência imprudente?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Eis o Fogo e a Lenha',
            text: t(`Senhor, na subida do monte, Isaque perguntou: "eis o
              fogo e a lenha, mas onde está o cordeiro?" Quando não
              enxergo a saída no meio da subida, ensina-me a caminhar sem
              esconder as minhas perguntas sinceras. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 22:7, a fé de Abraão não silenciou a
              pergunta difícil do filho. Podemos caminhar em obediência
              mesmo carregando perguntas que só serão respondidas no alto
              do monte.`),
            questions: [
              'Que pergunta difícil você está carregando nesta subida?',
              'Como a confiança de que Deus vê além da nossa vista acalma o coração hoje?',
              'O que você precisa continuar fazendo com fidelidade mesmo sem ter todas as respostas?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Até Quando, Senhor?',
          text: t(`Até quando, Senhor, te esquecerás de mim? Até quando
              esconderás de mim o teu rosto? O salmista não finge estar
              bem; ele traz a Deus a tristeza diária, o medo do inimigo, o
              cansaço de esperar. E é exatamente essa honestidade que abre
              caminho para a virada do salmo: "Mas eu confio na tua
              benignidade; o meu coração se regozija na tua salvação."
              Hoje trago as minhas próprias perguntas "até quando" — sobre
              a espera, a dor, o silêncio que às vezes pareces guardar. Não
              te peço para fingir que está tudo bem; peço a mesma
              trajetória do salmista, do lamento sincero à confiança
              renovada. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 13 tem apenas seis versículos, mas percorre a
              distância inteira entre o desespero ("até quando?") e a
              confiança ("cantarei ao Senhor"). A Bíblia não pede que se
              pule essa distância — ela ensina a percorrê-la em oração.`),
          questions: [
            'Qual é o seu próprio "até quando, Senhor?" neste momento da vida?',
            'Você costuma levar o lamento honesto à sua oração, ou prefere esperar "se sentir melhor" antes de orar?',
            'O que ajudaria você a fazer a mesma virada do salmista — do lamento à confiança — sem negar a dor real?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ilumina os Meus Olhos',
            text: t(`Senhor, o salmista suplica: "atenta e ouve-me, ó
              Senhor meu Deus; ilumina os meus olhos, para que eu não
              adormeça na morte." Dá-me clareza de espírito hoje para não
              ceder ao desânimo. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 13:3, pedir que Deus ilumine os olhos é
              pedir força vital e esperança quando o cansaço ameaça
              apagar a visão.`),
            questions: [
              'Em que área você sente que a sua visão espiritual precisa ser reanimada hoje?',
              'O que costuma alimentar o desânimo em você, e o que costuma reacender a esperança?',
              'Como você pode buscar a luz da Palavra nesta terça-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Instrumentos de Justiça',
          text: t(`Senhor, Paulo adverte: não apresenteis os vossos
              membros ao pecado como instrumentos de iniquidade, mas
              apresentai-vos a Deus como instrumentos de justiça. O
              salário do pecado é a morte, mas o dom gratuito de Deus é a
              vida eterna em Cristo Jesus. Reconheço que sirvo a quem
              obedeço — e muitas vezes minhas escolhas diárias, pequenas e
              repetidas, revelam a quem realmente sirvo, mais do que
              minhas convicções declaradas. Ajuda-me a apresentar meu
              corpo, meu tempo e minhas palavras como instrumentos de
              justiça, não por medo, mas porque já fui libertado do pecado
              e feito servo da justificação por ti. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo usa a imagem de "servos" (escravos) para
              descrever a condição humana — somos sempre servos de algo; a
              única pergunta real é de quem.`),
          questions: [
            'Olhando para os seus hábitos da última semana — não suas convicções, mas seus hábitos — a quem eles revelam que você tem servido?',
            '"O salário do pecado é a morte" — que "salário" (esgotamento, vazio, culpa) você já reconhece de escolhas que sabe não serem justiça?',
            'O que significaria, de forma prática, apresentar hoje um membro específico do seu corpo (língua, mãos, olhos) "como instrumento de justiça"?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Dom Gratuito É a Vida Eterna',
            text: t(`Senhor, o salário do pecado é a morte, mas o teu dom
              gratuito é a vida eterna em Cristo Jesus. Obrigado porque
              não me pagas conforme as minhas falhas, mas me dás vida
              nova por pura graça. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 6:23, o contraste não é apenas entre
              morte e vida, mas entre "salário" (o que ganhamos por
              nós mesmos) e "dom gratuito" (o que recebemos de Deus).`),
            questions: [
              'Você ainda tenta conquistar a vida com Deus como se fosse um salário?',
              'Que gratidão nasce em você ao lembrar que a vida eterna é um presente já dado em Cristo?',
              'Como viver hoje com a liberdade de quem já foi perdoado?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Deus Proverá',
          text: t(`Senhor, no momento mais tenso da narrativa, quando
              Isaque pergunta pelo cordeiro e Abraão responde "Deus
              proverá para si o cordeiro", nem ele sabia como exatamente
              isso aconteceria. Mas no instante em que o cutelo se ergueu,
              tua voz deteve a mão, e um carneiro apareceu preso pelos
              chifres num arbusto. Abraão chamou aquele lugar "o Senhor
              proverá" — Jeová-Jiré. Há situações na minha vida em que não
              vejo ainda a provisão, apenas a exigência. Ensina-me a
              confessar, como Abraão, que provês, mesmo antes de ver o
              carneiro no arbusto. E quando a provisão vier, que eu, como
              ele, dê nome ao lugar e não esqueça. Amém.`),
        },
        meditation: {
          prompt: t(`A provisão apareceu no último instante possível, não
              antes — Abraão teve que caminhar até o ponto do sacrifício
              sem certeza visível do desfecho. A fé bíblica muitas vezes
              anda mais longe do que gostaríamos antes de ver a provisão.`),
          questions: [
            'Existe uma área em que você está pedindo a Deus "prova antecipada" de provisão, quando talvez ele peça que você caminhe mais um pouco em confiança?',
            'Que "Jeová-Jiré" — momento passado em que Deus proveu no último instante — você pode relembrar hoje para fortalecer a fé presente?',
            'Abraão deu nome ao lugar da provisão, criando um memorial. Como você poderia marcar, de forma concreta, as provisões que Deus já te deu?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Estendas a Mão Sobre o Rapaz',
            text: t(`Senhor, ao deter a mão de Abraão, mostraste que não
              queres a destruição do que amamos, mas o coração inteiro
              rendido a ti. Obrigado porque no lugar do filho tu mesmo
              providenciaste o cordeiro. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 22:12, Deus confirma que o coração de
              Abraão é todo dele, e poupa Isaque. A história aponta para
              o Pai que, séculos depois, não poupou o próprio Filho por
              nós.`),
            questions: [
              'O que você sente ao perceber que Deus poupou o filho de Abraão, mas entregou o próprio Filho por amor a nós?',
              'Que medo de perder algo impede você de confiar plenamente em Deus?',
              'Como descansar hoje na bondade de quem já deu o maior presente?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Os Pequeninos',
          text: t(`Senhor Jesus, tu falaste de "profeta", "justo" e
              "pequeninos" na mesma respiração — colocando lado a lado
              quem tem posição reconhecida e quem não tem nome nenhum na
              hierarquia religiosa. Todos recebem a mesma promessa: quem os
              acolhe, recebe recompensa. Ajuda-me a tratar com o mesmo
              cuidado quem tem voz e quem não tem, quem é conhecido e quem
              é invisível na minha comunidade. Que eu não meça a dignidade
              de alguém pela posição que ocupa, pois tu mesmo te
              identificaste com "um destes pequeninos". Amém.`),
        },
        meditation: {
          prompt: t(`Jesus nivela profetas, justos e pequeninos na mesma
              promessa de recompensa a quem os recebe — sugerindo que o
              valor de um gesto de acolhida não depende do status de quem é
              acolhido.`),
          questions: [
            'Você trata pessoas de forma diferente dependendo da posição ou influência que elas têm? O que este texto confronta nisso?',
            'Quem, na sua rotina, ocupa o lugar do "pequenino" — alguém facilmente ignorado?',
            'Terminando esta semana sobre sacrifício, confiança e provisão, como o cuidado com os pequeninos conclui esse arco de forma prática?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Libertos do Pecado, Servos de Deus',
            text: t(`Senhor, Paulo escreve que, libertos do pecado e
              feitos servos de Deus, temos o nosso fruto para
              santificação e por fim a vida eterna. Que a minha liberdade
              em Cristo produza fruto real de amor hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 6:22, a liberdade cristã não é licença
              para o vazio, mas o terreno onde cresce o fruto da
              santificação.`),
            questions: [
              'Que fruto prático de paciência ou bondade você quer cultivar nesta sexta-feira?',
              'Como a liberdade em Cristo tem mudado as suas escolhas pequenas?',
              'O que você precisa deixar para trás para crescer com mais leveza?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Cantarei ao Senhor',
          text: t(`Senhor, esta semana caminhou de Abraão levantando o
              cutelo sobre o monte Moriá ao lamento cru do Salmo 13, da
              advertência de Paulo sobre a quem servimos até o copo de
              água oferecido a um pequenino. Em todos os episódios, a mesma
              verdade se repete de formas diferentes: tu provês, mesmo
              quando o caminho até a provisão exige fé sem certezas
              plenas. Como o salmista, termino não fingindo que a semana
              foi fácil, mas escolhendo a confiança: "eu confio na tua
              benignidade; o meu coração se regozija na tua salvação.
              Cantarei ao Senhor, porquanto me tem feito muito bem." Amém.`),
        },
        meditation: {
          prompt: t(`Da tensão do monte Moriá ao lamento do Salmo 13, esta
              semana não ofereceu respostas fáceis — mas terminou, como
              quase sempre a Escritura termina os lamentos sinceros, em
              canção.`),
          questions: [
            'Qual foi o momento mais difícil de acompanhar nesta semana de leituras — o sacrifício de Isaque, o lamento do salmo, ou a advertência sobre servidão ao pecado?',
            'Onde você já pode dizer, como o salmista, que Deus "te tem feito muito bem", mesmo em meio a perguntas não respondidas?',
            'Como você quer levar o padrão desta semana — de tensão a confiança — para os próximos dias comuns, sem grandes acontecimentos?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Meu Coração Se Regozija na Tua Salvação',
            text: t(`Senhor, fecho esta semana com a confiança do Salmo
              13: "eu confio na tua benignidade; o meu coração se
              regozija na tua salvação." Mesmo sem entender tudo, escolho
              descansar no teu amor fiel. Amém.`),
          },
          meditation: {
            prompt: t(`A alegria do Salmo 13:5 não depende de tudo estar
              resolvido lá fora, mas de saber em quem o coração está
              apoiado.`),
            questions: [
              'Pelo que você pode agradecer a Deus ao encerrar esta semana?',
              'Que preocupação você quer entregar antes do domingo?',
              'Como descansar hoje na benignidade do Senhor?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 9 — Gênesis 24:34-38, 42-49, 58-67 · Salmo 45:10-17 · Romanos 7:15-25a · Mateus 11:16-19, 25-30
  9: [
    {
      default: {
        prayer: {
          title: 'Vinde a Mim',
          text: t(`Senhor Jesus, tu chamas os cansados e oprimidos, prometendo
            não um fardo mais leve para carregar sozinhos, mas um jugo
            repartido contigo: "Tomai sobre vós o meu jugo, e aprendei de
            mim, que sou manso e humilde de coração." Tenho carregado
            cargas como se tivesse que provar algo — a mim mesmo, aos
            outros, a ti. Hoje aceito o convite ao descanso que não é
            preguiça, mas comunhão. Ensina-me a mansidão que não é
            fraqueza, e a humildade que não é autodesprezo. Meu jugo,
            contigo, é suave. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não promete tirar o peso, mas trocar o jugo
            solitário por um jugo repartido — a imagem agrícola de dois
            bois arando juntos, um mais forte carregando o essencial.`),
          questions: [
            'Que "jugo" você carrega hoje como se estivesse sozinho, que na verdade Jesus oferece carregar com você?',
            'O convite é para os "cansados e oprimidos" — você se permite admitir esse cansaço, ou finge estar bem?',
            'O que mudaria se você entendesse mansidão e humildade não como fraqueza, mas como a atitude do próprio Jesus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Revelado aos Pequeninos',
            text: t(`Senhor Jesus, tu deste graças ao Pai porque escondeste
              estas coisas dos sábios e entendidos e as revelaste aos
              pequeninos. Desarma o meu orgulho intelectual e dá-me a
              simplicidade de quem aprende contigo como criança. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 11:25, a porta para conhecer o Pai não é
              a sofisticação dos entendidos, mas a humildade receptiva
              dos pequeninos.`),
            questions: [
              'Em que momento você tentou entender Deus apenas com a cabeça, sem abrir o coração?',
              'O que significa aproximar-se de Cristo hoje com a simplicidade de um "pequenino"?',
              'Como essa humildade torna o seu domingo mais leve e atento?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Um Sinal na Fonte',
          text: t(`Deus que guias os passos de quem confia, o servo de
            Abraão pediu um sinal claro antes de agir — não por falta de
            fé, mas para confirmar o teu caminho numa decisão que
            determinaria o futuro de toda uma família. "Antes que eu
            acabasse de falar no meu coração", Rebeca já se aproximava.
            Tenho decisões importantes diante de mim, e às vezes confundo
            impaciência com fé, agindo antes de perguntar, ou paralisando
            por medo de perguntar errado. Ensina-me a orar com a mesma
            clareza e disposição a esperar a resposta. Amém.`),
        },
        meditation: {
          prompt: t(`O servo não pediu uma visão espetacular, mas um sinal
            prático e reconhecível dentro da vida comum — uma mulher que
            respondesse com generosidade natural. Deus fala também através
            do caráter revelado em gestos pequenos.`),
          questions: [
            'Em que decisão importante você precisa parar e perguntar a Deus antes de agir, em vez de decidir sozinho e pedir bênção depois?',
            'O sinal pedido pelo servo era, na prática, um teste de caráter — generosidade. Que qualidade de caráter você busca nas pessoas com quem decide se envolver?',
            'Você reconheceria a resposta de Deus se ela viesse de forma simples e prática, em vez de espetacular?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Senhor Me Guiou pelo Caminho',
            text: t(`Senhor, ao ver a resposta diante dos olhos, o servo
              inclinou a cabeça e adorou: "bendito seja o Senhor, que
              não retirou a sua benignidade." Não me deixes receber as
              tuas respostas e seguir adiante sem parar para agradecer.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 24:27 e 48, o servo não apenas pede
              direção; ele para imediatamente para adorar quando percebe
              a fidelidade de Deus no caminho.`),
            questions: [
              'Você costuma parar para agradecer com a mesma intensidade com que pede?',
              'Que caminho recente Deus destravou ou guiou na sua vida que merece gratidão hoje?',
              'Como cultivar o hábito de reconhecer a mão de Deus nas coisas comuns desta segunda-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Esquece-te da Casa de Teu Pai',
          text: t(`Senhor, o salmo pede à noiva: "esquece-te do teu povo e
            da casa de teu pai" — um chamado a uma lealdade nova, que não
            nega a origem, mas não se prende mais a ela. Rebeca deixou sua
            casa para uma vida que não podia prever. Reconheço em mim a
            resistência a esse tipo de travessia: prefiro manter um pé no
            que já conheço, mesmo quando tu chamas para algo novo.
            Concede-me a coragem de pertencer plenamente ao lugar para
            onde me chamas, sem viver com saudade do que já deixei para
            trás. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo comemora uma união que exige entrega completa
            — a imagem é de festa e riqueza, mas o convite por trás dela é
            de deixar para trás uma lealdade antiga por uma nova.`),
          questions: [
            'Existe uma lealdade antiga — a um hábito, uma identidade, um grupo — que você mantém mesmo depois de Deus te chamar para algo novo?',
            'O que significaria, para você hoje, pertencer plenamente a quem Deus te chamou a ser, sem "um pé atrás"?',
            'Que "casa do seu pai" você ainda precisa deixar para abraçar de vez o que Deus tem à frente?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Beleza Que Vem de Dentro',
            text: t(`Senhor, o Salmo 45 celebra a beleza interior da noiva
              do Rei, adornada para a sua presença. Mais do que aparência
              externa, forma em mim um caráter manso, íntegro e
              agradável aos teus olhos. Amém.`),
          },
          meditation: {
            prompt: t(`O Salmo 45:13 lembra que a verdadeira glória diante
              do Rei é interior: o coração alinhado com a graça vale
              mais do que qualquer ornamento visível.`),
            questions: [
              'Você tem cuidado mais da aparência espiritual para os outros ou da saúde real do coração diante de Deus?',
              'Que virtude interior precisa ser cultivada com mais atenção esta semana?',
              'Como lembrar que somos amados pelo Rei muda a forma como você se vê hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Bem Que Não Faço',
          text: t(`Senhor, Paulo confessa o que eu mesmo vivo: "o bem que
            quero, não o faço; mas o mal que não quero, esse pratico."
            Há em mim uma guerra entre o que sei ser certo e o que
            termino fazendo, e fingir que essa luta não existe só me
            afasta mais de ti. "Miserável homem que eu sou! Quem me
            livrará?" — a pergunta de Paulo é minha também. E a resposta
            também: "Graças a Deus, por Jesus Cristo nosso Senhor!" Não me
            salvo pelo esforço de vencer sozinho essa guerra interior, mas
            por aquele que já venceu por mim. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo escreve isso não como um pecador iniciante, mas
            como um apóstolo maduro — a luta entre o querer e o fazer não
            termina com a maturidade espiritual; a diferença é onde se
            coloca a esperança.`),
          questions: [
            'Qual "bem que você quer, mas não faz" tem te frustrado ultimamente?',
            'Você tende a lidar com essa luta interior tentando se esforçar mais, ou entregando-a a Cristo? Qual a diferença prática entre as duas?',
            'Como a exclamação "Graças a Deus, por Jesus Cristo" muda o tom de uma confissão que, sozinha, soaria como desespero?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'No Homem Interior Tenho Prazer na Tua Lei',
            text: t(`Senhor, mesmo em meio ao conflito interior, Paulo
              reconhece que no seu homem interior tem prazer na tua lei.
              Obrigado porque o próprio incômodo com o meu pecado já é
              sinal da tua obra em mim. Não desistas de mim. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 7:22, o fato de a alma ainda amar o bem
              de Deus mostra que a luta interior não é sinal de derrota,
              mas de vida espiritual acesa.`),
            questions: [
              'Você tem confundido a existência da luta interior com falta de fé?',
              'Como saber que o desejo pelo bem já é fruto de Deus em você traz esperança hoje?',
              'Que passo simples de fidelidade você pode dar nesta quarta-feira sem desanimar?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Esta Geração',
          text: t(`Senhor Jesus, tu descreveste uma geração que não dança
            quando se toca flauta, nem chora quando se canta lamentação —
            uma geração que critica João por jejuar e a ti por comer com
            pecadores, sempre encontrando motivo para não crer.
            Reconheço essa inconstância em mim: quando a mensagem me
            convém, aceito; quando me confronta, encontro uma razão para
            descartá-la. Livra-me da postura de espectador que nunca se
            deixa alcançar. Que eu não exija que a verdade se ajuste ao
            meu humor do dia. Amém.`),
        },
        meditation: {
          prompt: t(`A crítica de Jesus não é contra os que discordam
            honestamente, mas contra os que mudam os critérios conforme a
            conveniência — nada satisfaz porque a intenção nunca foi ser
            convencido.`),
          questions: [
            'Existe alguma verdade de Deus que você tem rejeitado não por argumento, mas por conveniência do momento?',
            '"A sabedoria é justificada pelas suas obras" — sua fé tem dado frutos visíveis, ou permanece só em opinião?',
            'Como você distingue, em si mesmo, dúvida honesta de resistência conveniente?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ninguém Conhece o Pai Senão o Filho',
            text: t(`Senhor Jesus, tu disseste que "ninguém conhece o Pai,
              senão o Filho, e aquele a quem o Filho o quiser revelar."
              Obrigado porque não ficamos tentando adivinhar quem Deus é
              no escuro; tu mesmo nos abriste a porta do coração do Pai.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 11:27, Jesus se apresenta como o único
              mediador que nos dá acesso real ao Pai. Conhecer a Cristo
              é conhecer a Deus de perto.`),
            questions: [
              'Quando você quer entender como Deus é, você olha para os seus medos ou para Jesus?',
              'Que traço do Pai revelado por Jesus mais consola você hoje?',
              'Como cultivar hoje essa intimidade simples com o Pai através do Filho?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Com Presteza',
          text: t(`Deus que vês a generosidade escondida nos gestos
            comuns, Rebeca não apenas atendeu ao pedido do servo — "com
            presteza" ofereceu mais do que foi pedido, saciando também os
            camelos. Não foi cálculo; foi caráter revelado no que ninguém
            mandou fazer. Examina o meu próprio caráter nos momentos em
            que ninguém está avaliando — na pressa do dia, nos pedidos
            inconvenientes, nas oportunidades pequenas de generosidade que
            poderia ignorar sem culpa. Forma em mim a mesma presteza.
            Amém.`),
        },
        meditation: {
          prompt: t(`Encher água para dez camelos sedentos era um trabalho
            pesado e demorado — Rebeca não sabia que estava sendo
            observada como sinal de Deus; ela simplesmente agiu como quem
            é.`),
          questions: [
            'O seu caráter generoso aparece mais quando alguém está observando, ou também quando ninguém saberia?',
            'Que oportunidade pequena de generosidade você deixou passar recentemente por parecer "trabalho demais" para o pedido?',
            'Rebeca não sabia que sua resposta seria um sinal decisivo. Que gesto seu, hoje, pode ter um peso que você não imagina?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Irei Contigo',
            text: t(`Senhor, quando a família perguntou a Rebeca se iria
              com aquele homem, ela respondeu simplesmente: "Irei." Dá-me
              essa mesma decisão serena quando o teu chamado pedir um
              passo novo sem demora. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 24:58, a resposta de Rebeca é curta e
              corajosa ("Irei"). A fé madura não fica negociando para
              sempre; ela responde quando reconhece a voz de Deus.`),
            questions: [
              'Qual resposta simples você sabe que precisa dar a Deus nesta sexta-feira?',
              'O que costuma atrasar o seu "sim" quando o caminho já está claro?',
              'Como dar hoje um passo concreto na direção do que Deus tem mostrado?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Jugo Suave',
          text: t(`Senhor, esta semana caminhou entre uma fonte no deserto
            e uma guerra interior no coração de Paulo, entre a inconstância
            de uma geração inteira e a presteza de uma jovem generosa. No
            meio de tudo, a tua palavra final permanece a mais simples:
            "Vinde a mim, todos os que estais cansados, e eu vos
            aliviarei." Não peço force para carregar tudo sozinho; peço o
            jugo suave que se carrega contigo. Termino esta semana
            descansando nisso. Amém.`),
        },
        meditation: {
          prompt: t(`Do sinal pedido junto ao poço ao jugo suave oferecido
            no fim do capítulo, a semana inteira girou em torno de uma
            mesma pergunta: em quem, ou em que critério, eu deposito
            confiança para agir?`),
          questions: [
            'Dos temas desta semana, qual mais revelou algo sobre como você toma decisões — orar antes de agir, deixar velhas lealdades, lidar com a luta interior, ou aceitar o jugo suave?',
            'O que significaria "descansar" nesta semana que passou, no sentido que Jesus oferece — não ausência de trabalho, mas companhia no trabalho?',
            'Que decisão da semana que vem você já pode entregar, em oração, antes mesmo de precisar agir?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Com Alegria Entrarão no Palácio do Rei',
            text: t(`Senhor, o Salmo 45 encerra a cena dizendo que "com
              alegria e regozijo serão levadas; entrarão no palácio do
              Rei." Recebe o meu cansaço desta semana e renova em mim a
              alegria de pertencer a ti. Amém.`),
          },
          meditation: {
            prompt: t(`O fim da jornada no Salmo 45:15 é festa e descanso
              na presença do Rei. Toda caminhada fiel deságua em alegria
              em Deus.`),
            questions: [
              'Pelo que você pode se alegrar em Deus ao encerrar esta semana?',
              'Que peso você precisa deixar no chão antes do domingo?',
              'Como descansar hoje na companhia mansa de Jesus?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 10 — Gênesis 25:19-34 · Salmo 119:105-112 · Romanos 8:1-11 · Mateus 13:1-9, 18-23
  10: [
    {
      default: {
        prayer: {
          title: 'O Semeador Saiu a Semear',
          text: t(`Senhor Jesus, contaste a parábola do semeador que
            lançava a mesma semente sobre solos diferentes — beira do
            caminho, pedregal, espinhos, boa terra — e cada um recebia de
            forma distinta a mesma palavra. Examina hoje o solo do meu
            coração, não para me condenar, mas para me mostrar onde
            preciso lavrar. Onde há dureza, amolece; onde há pedras,
            remove; onde há espinhos de ansiedade e ambição, arranca pela
            raiz. Que eu seja boa terra, não por mérito, mas por
            disposição a ser cultivado por ti. Amém.`),
        },
        meditation: {
          prompt: t(`A parábola não culpa a semente nem o semeador pelos
            solos improdutivos — o convite não é para semear diferente,
            mas para examinar honestamente que tipo de terreno o próprio
            coração tem sido.`),
          questions: [
            'Dos quatro solos da parábola, qual descreve melhor o seu coração nesta fase da vida?',
            'O que tem sufocado a palavra de Deus em você — ansiedade, riqueza, pressa, distração?',
            'O que significaria, concretamente esta semana, "lavrar" o solo do seu coração antes de esperar fruto?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Quem Tem Ouvidos para Ouvir, Ouça',
            text: t(`Senhor Jesus, ao terminar a parábola do semeador, tu
              chamaste: "quem tem ouvidos para ouvir, ouça." Em meio a
              tantas vozes que disputam a minha atenção, dá-me ouvidos
              despertos para a tua Palavra hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 13:9, ouvir fisicamente não basta; é
              preciso atenção interior para que a semente não fique na
              superfície do caminho.`),
            questions: [
              'O que tem distraído os seus ouvidos espirituais nos últimos dias?',
              'Como você pode criar um espaço de silêncio real hoje para escutar a Deus?',
              'Que verdade simples de Cristo você precisa ouvir de novo hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Orou Insistentemente',
          text: t(`Senhor, Isaque "orou insistentemente" ao Senhor por
            sua mulher, que era estéril — não uma oração única e
            desistida, mas persistente, sustentada ao longo do tempo em
            que a resposta não vinha. E tu ouviste. Confesso que a minha
            oração muitas vezes desiste antes da tua resposta chegar,
            cansada pela demora. Ensina-me a perseverança de Isaque —
            não a ansiedade que exige resposta imediata, mas a
            fidelidade que continua orando enquanto espera. Amém.`),
        },
        meditation: {
          prompt: t(`O texto não diz quanto tempo Isaque orou antes de
            Rebeca conceber — apenas que ele "orou insistentemente" e
            "o Senhor ouviu". A persistência na oração nem sempre é
            visível de fora; é medida em fidelidade, não em duração
            determinada.`),
          questions: [
            'Existe uma oração que você já parou de fazer por cansaço da espera?',
            'O que diferencia, para você, "orar insistentemente" de simplesmente repetir um pedido sem fé?',
            'Como você pode sustentar essa oração específica por mais uma semana, confiando que Deus ouve mesmo no silêncio?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Maior Servirá ao Menor',
            text: t(`Senhor, antes mesmo de os gêmeos nascerem, revelaste
              que "o maior servirá ao menor", invertendo a ordem natural
              de mérito e privilégio. Obrigado porque a tua graça não
              segue os nossos critérios de força. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 25:23, Deus escolhe por graça livre,
              não pela força nem pela ordem humana. Isso nos ensina a
              confiar mais na misericórdia de Deus do que nos nossos
              títulos.`),
            questions: [
              'Em que área você ainda tenta se apoiar na própria força em vez de confiar na graça de Deus?',
              'Como a escolha livre de Deus humilha o orgulho e consola quem se sente pequeno?',
              'O que você precisa entregar ao Senhor nesta segunda-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Um Guisado Vermelho',
          text: t(`Deus que vês o valor real das coisas, Esaú trocou o
            seu direito de primogenitura por um prato de comida, dizendo:
            "Estou a ponto de morrer; logo, para que me servirá o direito
            de primogenitura?" A urgência do momento cegou-o para o valor
            do que estava perdendo. Quantas vezes, Senhor, eu também
            troco o que é eterno pelo que é imediato — a paciência pelo
            alívio rápido, a integridade pela conveniência, o teu chamado
            pelo conforto de agora. Dá-me visão de longo prazo quando a
            fome do momento gritar mais alto. Amém.`),
        },
        meditation: {
          prompt: t(`Esaú não estava literalmente morrendo de fome — o
            texto usa hipérbole para mostrar como a urgência sentida
            distorce o julgamento sobre o que realmente importa.`),
          questions: [
            'Que "direito de primogenitura" — algo de valor duradouro — você já trocou por alívio imediato?',
            'Em que situações a urgência do momento costuma nublar o seu julgamento de longo prazo?',
            'O que ajudaria você a fazer uma pausa antes de decisões tomadas sob pressão de "fome" imediata?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Jurei, e o Cumprirei',
            text: t(`Senhor, o salmista declara no Salmo 119: "jurei, e o
              cumprirei, que guardarei os teus justos juízos." Dá-me
              firmeza tranquila para manter os meus compromissos contigo
              mesmo quando a rotina aperta. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 119:106, a fidelidade não depende do humor
              do dia, mas de uma decisão assentada diante de Deus.`),
            questions: [
              'Que compromisso simples com Deus você precisa reafirmar hoje?',
              'O que costuma derrubar a sua constância durante a semana?',
              'Como transformar boas intenções em um passo concreto nesta terça-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Lâmpada para os Meus Pés',
          text: t(`Senhor, a tua palavra é lâmpada para os meus pés e luz
            para o meu caminho — não um holofote que ilumina todo o
            percurso de uma vez, mas luz suficiente para o próximo passo.
            "Estou continuamente em perigo de vida; todavia não me
            esqueço da tua lei" — ensina-me essa mesma fidelidade em
            meio à instabilidade. Quando a escuridão do futuro me
            angustiar, lembra-me que não preciso ver tudo, apenas o
            suficiente para dar o passo seguinte com confiança. Amém.`),
        },
        meditation: {
          prompt: t(`Uma lâmpada antiga iluminava só um pequeno raio à
            frente dos pés — não a estrada inteira. A promessa do salmo é
            de orientação suficiente, não de visão total do futuro.`),
          questions: [
            'Você tem exigido de Deus visão total do caminho antes de dar o próximo passo? O que isso revela sobre a sua confiança?',
            'Qual é o "próximo passo" que já está claro, mesmo que o resto do caminho não esteja?',
            'Como a Palavra de Deus tem sido, na prática, luz para as suas decisões recentes?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Espírito Que Ressuscitou a Jesus',
            text: t(`Senhor, se o Espírito daquele que dos mortos
              ressuscitou a Jesus habita em nós, ele também vivificará
              os nossos corpos mortais. Renova as minhas forças cansadas
              com essa vida que vem de ti. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 8:11, o mesmo poder que abriu o túmulo
              de Cristo é o que sustenta o cristão no meio da fraqueza
              diária.`),
            questions: [
              'Onde você sente que as suas forças humanas chegaram ao limite?',
              'Como lembrar que o Espírito de Deus habita em você muda o seu ânimo hoje?',
              'Que passo de esperança você pode dar nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Nenhuma Condenação',
          text: t(`Senhor, Paulo declara: "agora nenhuma condenação há
            para os que estão em Cristo Jesus." Vivo, tantas vezes, como
            se essa sentença ainda não tivesse sido dada — carregando
            culpa que já foi paga, condenando-me por falhas que tu já
            perdoaste. A lei do Espírito da vida me libertou da lei do
            pecado e da morte. Ajuda-me a viver, de fato, segundo o
            Espírito e não segundo a carne — não por medo de condenação,
            mas porque já não há condenação para buscar evitar. Amém.`),
        },
        meditation: {
          prompt: t(`"Nenhuma condenação" é uma declaração jurídica, não
            um sentimento — permanece verdadeira mesmo nos dias em que
            você não se sente perdoado.`),
          questions: [
            'Existe alguma culpa antiga que você continua carregando, mesmo sabendo que em Cristo já não há condenação?',
            'O que muda, na prática do seu dia, quando você vive a partir da aceitação já dada, e não em busca dela?',
            'Como você distingue convicção do Espírito (que leva ao arrependimento) de condenação (que já foi removida em Cristo)?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Os Espinhos Que Sufocam a Palavra',
            text: t(`Senhor Jesus, advertiste que os cuidados deste mundo
              e a sedução das riquezas sufocam a palavra, tornando-a
              infrutífera. Arranca do meu coração as preocupações que
              roubam o espaço da tua voz. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 13:22, os espinhos não arrancam a
              planta, mas crescem junto com ela até tirar-lhe o ar. O
              perigo maior muitas vezes é o excesso de preocupações.`),
            questions: [
              'Que "espinho" — ansiedade ou ambição — tem crescido junto com a sua fé e tirado o seu fôlego?',
              'O que você precisa podar na sua rotina para que a Palavra volte a respirar?',
              'Como praticar hoje uma confiança mais simples?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Boa Terra',
          text: t(`Senhor Jesus, disseste que a boa terra "ouve a palavra,
            e a entende; e dá fruto." O entendimento vem antes do fruto —
            não basta ouvir distraidamente, é preciso deixar a palavra
            penetrar fundo o suficiente para ser compreendida e não só
            registrada. Tantas vezes ouço a tua palavra sem realmente
            me deixar alcançar por ela, passando de leitura em leitura
            sem raiz nem fruto. Concede-me ouvidos que entendem, não
            apenas escutam. Amém.`),
        },
        meditation: {
          prompt: t(`A diferença entre os solos pedregoso e bom não é
            apenas receptividade inicial — é profundidade. Alegria
            superficial sem raiz murcha na primeira dificuldade.`),
          questions: [
            'Você consegue lembrar de uma palavra ou leitura bíblica recente que realmente "entendeu", em vez de apenas ouvir?',
            'O que ajuda você a aprofundar a raiz de uma verdade espiritual, em vez de deixá-la superficial?',
            'Que fruto concreto você gostaria que uma verdade específica desta semana produzisse na sua vida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Alegria do Meu Coração',
            text: t(`Senhor, o Salmo 119 declara: "os teus testemunhos
              tenho eu tomado por herança para sempre, pois são o gozo
              do meu coração." Que a tua Palavra não seja tarefa pesada,
              mas alegria real para a minha alma. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 119:111, a Escritura é chamada de herança
              e alegria. Quando lemos com amor, a Palavra deixa de ser
              obrigação e vira alimento.`),
            questions: [
              'A leitura da Bíblia tem sido um peso ou um alívio para você ultimamente?',
              'Que versículo desta semana trouxe alegria real ao seu coração?',
              'Como encerrar esta sexta-feira em gratidão pela Palavra de Deus?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Semeando com Fé',
          text: t(`Senhor, esta semana trouxe um solo a ser examinado, uma
            oração persistente, um prato trocado por um direito eterno, e
            uma lâmpada suficiente para o próximo passo. No centro de
            tudo, a mesma verdade: tu semeias generosamente, mesmo
            sabendo que nem todo solo dará fruto, e não há condenação
            para quem está em Cristo. Termino a semana pedindo que o solo
            do meu coração, cultivado por ti, produza fruto — trinta,
            sessenta, cem por um. Amém.`),
        },
        meditation: {
          prompt: t(`A generosidade do semeador — que lança sementes até
            onde sabe que não vão germinar — é um retrato da paciência de
            Deus com solos ainda não prontos, incluindo o nosso, em
            diferentes fases da vida.`),
          questions: [
            'Olhando para os últimos sete dias, em que área você sentiu o solo do seu coração mais receptivo à Palavra?',
            'O que você quer levar desta semana — a persistência de Isaque, o alerta sobre Esaú, ou a certeza de "nenhuma condenação" — para a semana seguinte?',
            'Como seria continuar cultivando, de forma prática, o solo que Deus já começou a lavrar em você?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Espírito de Deus Habita em Vós',
            text: t(`Senhor, Paulo lembra em Romanos 8 que pertencemos a
              Cristo porque o teu Espírito habita em nós. Descanso neste
              fim de semana na certeza de que não caminho sozinho, mas
              acompanhado pela tua presença. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 8:9, a morada do Espírito não é um
              privilégio raro; é a realidade de todo aquele que pertence
              a Cristo.`),
            questions: [
              'Como lembrar da presença do Espírito em você muda o seu descanso hoje?',
              'O que você quer agradecer ao Senhor ao fechar esta semana?',
              'Como entrar no domingo com o coração mais leve e atento?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 11 — Gênesis 28:10-19a · Salmo 139:1-12, 23-24 · Romanos 8:12-25 · Mateus 13:24-30, 36-43
  11: [
    {
      default: {
        prayer: {
          title: 'Deixai Crescer Ambos Juntos',
          text: t(`Senhor Jesus, na parábola do joio e do trigo, os servos
            queriam arrancar o mal imediatamente, mas tu ordenaste
            paciência: "Deixai crescer ambos juntos até a ceifa." É
            difícil conviver com o que sei ser errado — em mim, na minha
            família, no mundo — sem exigir solução instantânea. Ensina-me
            a confiar no teu tempo de julgamento, sem me tornar eu mesmo
            juiz precipitado. Que eu cuide do meu próprio crescimento como
            trigo, e deixe a ti o que só tu podes discernir com precisão.
            Amém.`),
        },
        meditation: {
          prompt: t(`O risco de arrancar o joio cedo demais é arrancar
            também o trigo — o discernimento apressado, mesmo bem
            intencionado, pode destruir o que ainda está crescendo junto.`),
          questions: [
            'Em que área da sua vida você tem tentado "arrancar o joio" antes da hora, com risco de prejudicar o que ainda está em formação?',
            'Como você distingue paciência sábia de conivência com o mal?',
            'O que significa, para você, confiar o julgamento final a Deus em vez de assumi-lo sozinho?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Os Justos Resplandecerão Como o Sol',
            text: t(`Senhor Jesus, prometeste que no fim da colheita "os
              justos resplandecerão como o sol no reino de seu Pai."
              Quando o bem parecer pequeno ou sufocado ao meu redor,
              firma o meu coração na certeza da tua ceifa final. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 13:43, a história não termina em empate
              entre o bem e o mal; o trigo tem um destino de luz e
              plenitude garantido pelo Pai.`),
            questions: [
              'Onde você tem sentido que o bem parece pequeno demais diante do mal ao redor?',
              'Como a certeza da colheita final renova a sua paciência neste domingo?',
              'Que semente de bondade você pode plantar hoje sem desanimar?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Senhor Está Neste Lugar',
          text: t(`Deus que apareces mesmo onde não te esperamos, Jacó
            fugia sozinho, com medo, dormindo ao relento com uma pedra
            por travesseiro, quando sonhou com uma escada que ligava a
            terra ao céu. Ao acordar, disse: "Realmente o Senhor está
            neste lugar; e eu não o sabia." Quantas vezes passo por
            lugares e situações difíceis sem perceber a tua presença ali.
            Abre os meus olhos para reconhecer, também nos meus momentos
            de fuga e solidão, que tu já estás presente antes mesmo que
            eu saiba pedir. Amém.`),
        },
        meditation: {
          prompt: t(`Jacó estava fugindo das consequências do próprio
            engano contra o irmão quando teve esse encontro — Deus não
            esperou que ele estivesse "em condições" para se revelar a
            ele.`),
          questions: [
            'Existe algum lugar ou momento difícil da sua vida onde, olhando para trás, você reconhece que Deus estava presente sem que você soubesse na hora?',
            'Jacó não era íntegro quando teve esse encontro — o que isso te ensina sobre quando Deus escolhe se revelar?',
            'Que "pedra por travesseiro" — circunstância dura — você está enfrentando agora, onde Deus pode estar mais presente do que você percebe?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Os Anjos Subiam e Desciam',
            text: t(`Senhor, na visão de Jacó, o céu não estava fechado;
              havia uma escada ligando a terra ao teu trono. Obrigado
              porque em Cristo temos acesso aberto ao Pai em qualquer
              lugar onde estivermos. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 28:12, a comunicação entre o céu e a
              terra é iniciativa de Deus. Mesmo no deserto da fuga, o
              céu se inclina para alcançar o ser humano.`),
            questions: [
              'Em que momentos você sente o céu distante ou fechado?',
              'Como saber que Cristo é a nossa ligação viva com o Pai muda a sua oração hoje?',
              'Que pedido simples você quer levar ao trono de Deus nesta segunda-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Tu Me Sondas e Me Conheces',
          text: t(`Senhor, tu me sondas e me conheces; conheces o meu
            sentar e o meu levantar, entendes de longe o meu pensamento.
            Não há lugar para onde eu possa fugir da tua presença — nem
            o céu, nem o abismo, nem a escuridão mais densa te escondem
            de mim, nem a mim de ti. Esse conhecimento é, ao mesmo tempo,
            consolo e exame: consolo porque nunca estou realmente
            sozinho; exame porque nada em mim está oculto de ti. "Sonda-me,
            ó Deus, e conhece o meu coração" — não com medo, mas com
            confiança na tua bondade. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo não termina em constrangimento por ser
            totalmente conhecido, mas em convite — "sonda-me" — porque
            ser plenamente conhecido por Deus é, ao final, mais seguro do
            que se esconder.`),
          questions: [
            'Você vive o conhecimento de Deus sobre você mais como ameaça ou como consolo? O que explica essa diferença?',
            'Existe algo que você tenta esconder de Deus, sabendo racionalmente que é impossível?',
            'O que significaria orar "sonda-me, ó Deus" de verdade, sem reservas, sobre uma área específica da sua vida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'As Trevas Não São Escuras para Ti',
            text: t(`Senhor, o Salmo 139 declara que "até as trevas não te
              são escuras; a noite resplandece como o dia." Quando não
              consigo enxergar um palmo à frente, tu vês tudo com
              clareza perfeita. Guia os meus passos hoje. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 139:12, a nossa cegueira momentânea não
              limita a visão de Deus. O que é noite para nós é dia claro
              para quem nos guarda.`),
            questions: [
              'Que situação "escura" ou confusa você precisa confiar à visão clara de Deus hoje?',
              'Como saber que Deus enxerga no escuro traz paz para a sua terça-feira?',
              'Quem ao seu redor precisa de uma palavra de encorajamento em meio à incerteza?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Aba, Pai',
          text: t(`Senhor, Paulo escreve que não recebemos espírito de
            escravidão para viver com medo, mas espírito de adoção, pelo
            qual clamamos: "Aba, Pai!" Tantas vezes me relaciono contigo
            como servo temeroso, tentando merecer aprovação, em vez de
            filho já adotado, já amado. Ensina-me a intimidade dessa
            palavra — Aba, tão próxima quanto "papai" — sem perder a
            reverência devida a quem és. Que eu viva como herdeiro, não
            como estranho tentando ser aceito. Amém.`),
        },
        meditation: {
          prompt: t(`"Aba" era o termo usado por crianças pequenas para se
            dirigir ao pai — íntimo, confiante, sem formalidade. Paulo o
            usa deliberadamente para descrever a nova relação com Deus
            possibilitada pelo Espírito.`),
          questions: [
            'Sua oração normalmente soa mais como súplica de servo temeroso ou como conversa de filho amado?',
            'O que mudaria se você realmente confiasse que já foi adotado, e não precisa provar nada para pertencer?',
            'Que área da sua vida você trata Deus mais como juiz distante do que como Pai íntimo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Os Sofrimentos do Tempo Presente',
            text: t(`Senhor, Paulo afirma em Romanos 8 que "os sofrimentos
              deste tempo presente não são para comparar com a glória que
              em nós há de ser revelada." Sustenta a minha esperança sem
              negar a dor de hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 8:18, Paulo não minimiza a dor presente,
              mas a coloca na balança da eternidade: a glória futura
              supera tudo o que atravessamos agora.`),
            questions: [
              'Como a esperança da glória futura ajuda você a suportar um cansaço ou dor de hoje?',
              'Você tem olhado mais para o peso do presente ou para a promessa do que Deus vai revelar?',
              'Que passo fiel você pode dar nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Coluna em Betel',
          text: t(`Senhor, depois do sonho da escada, Jacó não seguiu seu
            caminho como se nada tivesse acontecido — levantou-se de
            manhã cedo, tomou a pedra que servira de travesseiro, ergueu-a
            como coluna e a ungiu com azeite. Ele marcou o lugar do
            encontro. Ajuda-me a não deixar passar em branco os momentos
            em que percebo a tua presença — a criar, de alguma forma,
            memoriais no meu dia a dia, para que eu não esqueça o que
            vivi contigo. Amém.`),
        },
        meditation: {
          prompt: t(`Jacó transformou um objeto comum — uma pedra que
            serviu de travesseiro — num marco de memória. O gesto não
            mudou o lugar; mudou a forma como ele se lembraria dele.`),
          questions: [
            'Você tem algum hábito de marcar, de forma concreta, os momentos em que reconhece a presença de Deus?',
            'Que "pedra" da sua própria história poderia virar um memorial de gratidão, se você parasse para nomeá-la?',
            'Como criar, nesta semana, um pequeno gesto de memória para um encontro recente com Deus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Esta É a Porta dos Céus',
            text: t(`Senhor, ao acordar em Betel, Jacó disse com temor
              reverente: "este lugar não é outro senão a casa de Deus, e
              esta é a porta dos céus." Desperta a minha reverência para
              enxergar o sagrado nos lugares comuns. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 28:17, um chão de pedras no meio do
              nada vira "casa de Deus" porque o Senhor se manifestou ali.
              Qualquer lugar pode ser porta do céu quando Deus nos
              encontra.`),
            questions: [
              'Você tem separado Deus apenas para o domingo, esquecendo que ele está presente no trabalho e em casa?',
              'O que despertaria mais reverência no seu cotidiano hoje?',
              'Como honrar a presença de Deus no lugar onde você está agora?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Criação Aguarda',
          text: t(`Senhor, Paulo descreve a criação inteira gemendo com
            dores de parto, aguardando com ardente expectativa a
            revelação dos filhos de Deus. Não somos os únicos que
            esperamos e sofremos; a criação toda participa dessa espera.
            Isso me consola: as minhas dores não são sinal de que algo
            deu errado no plano, mas parte do processo em direção a algo
            que ainda não vejo plenamente. Ajuda-me a esperar com
            paciência o que ainda não vejo, sabendo que a esperança que
            se vê não é esperança. Amém.`),
        },
        meditation: {
          prompt: t(`A imagem de "dores de parto" sugere sofrimento que
            não é sem sentido, mas que produz algo — diferente de dor
            que simplesmente destrói.`),
          questions: [
            'Existe algum sofrimento atual na sua vida que você consegue ressignificar como "dor de parto" — produzindo algo, não apenas destruindo?',
            'Como a ideia de que "toda a criação geme" muda a forma como você encara o sofrimento que vê ao seu redor, não só o seu?',
            'O que significa esperar "com paciência" aquilo que você ainda não vê — sem forçar, sem desistir?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Se Somos Filhos, Somos Herdeiros',
            text: t(`Senhor, Paulo lembra que, se somos filhos, somos
              também herdeiros — herdeiros de Deus e coerdeiros com
              Cristo. Obrigado por uma herança que não foi comprada por
              nós, mas recebida por graça. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 8:17, a nossa herança está garantida
              porque está ligada a Cristo. Pertencer à família de Deus
              dá sentido tanto às alegrias quanto às lutas.`),
            questions: [
              'Você vive com a segurança de quem é herdeiro ou com o medo de quem pode ser demitido?',
              'Como essa identidade muda a forma como você enfrenta esta sexta-feira?',
              'Pelo que você pode agradecer ao Pai hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Sondado e Conhecido em Betel',
          text: t(`Senhor, esta semana começou com um sonho numa pedra
            fria e terminou com a esperança de toda a criação. No meio,
            descobri que sou sondado e conhecido em profundidade, e ainda
            assim chamado de filho, não de estranho. Como Jacó em Betel,
            quero levantar hoje um memorial — não de pedra, mas de
            gratidão — por tudo que percebi da tua presença nestes sete
            dias. O Senhor estava neste lugar, e agora eu sei. Amém.`),
        },
        meditation: {
          prompt: t(`Do medo solitário de Jacó fugindo de casa à confiança
            de quem clama "Aba, Pai", a semana percorreu uma distância
            inteira — a mesma distância que a fé percorre repetidamente ao
            longo da vida.`),
          questions: [
            'Qual dos temas desta semana — a paciência com o joio, o encontro em Betel, ser sondado, ou o clamor "Aba, Pai" — mais tocou você, e por quê?',
            'Que "Betel" — lugar de encontro reconhecido — você viveu nesta semana?',
            'Como você quer entrar na próxima semana carregando essa consciência de ser plenamente conhecido e ainda assim amado como filho?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Guia-me pelo Caminho Eterno',
            text: t(`Senhor, encerro esta semana com o último pedido do
              Salmo 139: "vê se há em mim algum caminho mau, e guia-me
              pelo caminho eterno." Entrego os meus passos ao teu cuidado
              antes do domingo. Amém.`),
          },
          meditation: {
            prompt: t(`O Salmo 139:24 fecha com humildade: pedir que Deus
              corrija o que está torto e nos conduza pelo caminho que
              permanece para sempre.`),
            questions: [
              'Que ajuste de rota você sente que Deus está pedindo na sua vida?',
              'O que você quer agradecer ao fechar esta semana?',
              'Como entrar no domingo em paz com Deus?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 12 — Gênesis 29:15-28 · Salmo 105:1-11, 45b · Romanos 8:26-39 · Mateus 13:31-33, 44-52
  12: [
    {
      default: {
        prayer: {
          title: 'Tesouro Escondido',
          text: t(`Senhor Jesus, o reino dos céus é como um tesouro
            escondido no campo — quem o encontra, movido de gozo, vende
            tudo o que tem para adquiri-lo. Não é sacrifício amargo; é
            troca alegre, porque o valor do tesouro supera de longe tudo o
            que se entrega por ele. Ajuda-me a ver o teu Reino dessa
            forma: não como obrigação que me custa, mas como descoberta
            que me enche de gozo a ponto de tornar leve qualquer coisa que
            eu precise deixar para trás por causa dele. Amém.`),
        },
        meditation: {
          prompt: t(`O homem da parábola não vende tudo com tristeza
            resignada, mas "movido de gozo" — a alegria da descoberta é o
            que torna a entrega possível, não força de vontade.`),
          questions: [
            'Você vive a fé mais como sacrifício exigido ou como descoberta alegre? O que diferencia as duas posturas?',
            'O que você já "vendeu" — priorizou, abriu mão — por causa do que descobriu ter valor eterno?',
            'Existe algo que você ainda segura com relutância, que talvez precise ser visto sob a luz do tesouro, não da perda?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Pérola de Grande Valor',
            text: t(`Senhor Jesus, o negociante que buscava boas pérolas
              encontrou uma de grande valor e vendeu tudo o que tinha
              para comprá-la. Que a minha busca por ti não se distraia
              com brilhos menores pelo caminho. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 13:45-46, o negociante já conhecia
              pérolas boas, mas reconheceu a única que valia todas as
              outras juntas.`),
            questions: [
              'Que "pérolas menores" têm competido com Cristo pelo centro da sua atenção?',
              'O que significa hoje dar prioridade absoluta ao Reino sem ressentimento?',
              'Como celebrar neste domingo a alegria de ter encontrado Cristo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Como Poucos Dias',
          text: t(`Senhor, Jacó serviu sete anos por amor a Raquel, "e
            estes lhe pareciam como poucos dias, pelo muito que a amava."
            O amor verdadeiro transforma a percepção do tempo e do
            esforço — o que seria fardo torna-se leve quando feito por
            quem se ama. Examina o meu próprio serviço: tenho trabalhado,
            orado, servido, mais como obrigação que arrasta o tempo, ou
            como expressão de amor que o encurta? Ensina-me a servir com
            o coração de quem ama, não o de quem cumpre tabela. Amém.`),
        },
        meditation: {
          prompt: t(`O texto não elogia o esforço de Jacó em si, mas o
            amor que o sustentou — o mesmo trabalho, feito por obrigação,
            teria parecido interminável.`),
          questions: [
            'Existe algo em sua vida — trabalho, cuidado com alguém, disciplina espiritual — que se tornaria mais leve se feito por amor em vez de obrigação?',
            'O que você ama o suficiente para que sete anos de espera pareçam poucos dias?',
            'Como cultivar mais amor, e não apenas mais disciplina, nas áreas em que você já está servindo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Grão de Mostarda e o Fermento',
            text: t(`Senhor Jesus, comparaste o teu Reino ao menor de
              todos os grãos e a um pouco de fermento escondido na
              massa. Dá-me paciência para confiar no crescimento
              silencioso do que semeias em mim. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 13:31-33, Deus não despreza começos
              pequenos nem processos lentos; o que começa invisível
              acaba transformando toda a massa.`),
            questions: [
              'Onde você tem desanimado só porque o fruto ainda parece pequeno demais?',
              'Como valorizar hoje os pequenos passos de fidelidade nesta segunda-feira?',
              'Que sinal discreto de crescimento espiritual você consegue notar na sua vida?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Por Que Me Enganaste?',
          text: t(`Deus de justiça, Jacó foi enganado por Labão depois de
            sete anos de trabalho fiel — recebeu Léia quando esperava
            Raquel, e teve que servir outros sete anos. A pergunta dele é
            humana e legítima: "Por que me enganaste?" Há injustiças na
            minha vida também que não encontram explicação fácil, promessas
            que pareciam certas e não se cumpriram como eu esperava.
            Não te peço para fingir que a dor da decepção não existe;
            peço força para continuar confiando em ti mesmo quando pessoas
            me decepcionam. Amém.`),
        },
        meditation: {
          prompt: t(`A narrativa não resolve a injustiça rapidamente —
            Jacó teve que trabalhar mais sete anos. A Escritura não
            promete que toda decepção terá reparação imediata, mas
            registra a dor honestamente.`),
          questions: [
            'Existe alguma decepção — de uma pessoa, de uma promessa não cumprida — que você ainda carrega sem resposta?',
            'Como você distingue entre confiar em Deus e confiar cegamente em pessoas que podem falhar?',
            'O que ajudaria você a seguir em frente depois de uma injustiça que não teve solução rápida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Buscai Continuamente a Sua Face',
            text: t(`Senhor, o Salmo 105 exorta: "buscai ao Senhor e a sua
              força; buscai a sua face continuamente." Que a minha
              oração não seja apenas um pedido de socorro nas crises,
              mas busca constante da tua presença. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 105:4, buscar a "face" de Deus é desejar
              a sua companhia e amizade, e não apenas os presentes das
              suas mãos.`),
            questions: [
              'Você tem buscado mais a força de Deus para resolver problemas ou a própria face de Deus?',
              'Como incluir momentos curtos de busca consciente de Deus no meio desta terça-feira?',
              'O que muda no seu dia quando você lembra que Deus quer estar com você?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Lembrai-vos das Maravilhas',
          text: t(`Senhor, o salmista convida: "Lembrai-vos das maravilhas
            que ele tem feito" — um chamado à memória ativa, não apenas
            à emoção do momento presente. É fácil esquecer, no meio das
            dificuldades de hoje, tudo o que já vivi da tua fidelidade em
            outros tempos. Ajuda-me a cultivar o hábito de lembrar — de
            contar, de registrar, de recontar — para que a memória da tua
            fidelidade sustente a minha fé quando o presente parecer
            incerto. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo é, em parte, um exercício de memória
            coletiva — recontar a história da aliança para fortalecer a fé
            presente da comunidade que ora.`),
          questions: [
            'Você tem algum hábito — diário, conversa, oração — de lembrar ativamente das maravilhas que Deus já fez na sua vida?',
            'Qual "maravilha" do seu passado você precisa relembrar hoje para fortalecer sua fé no presente?',
            'Como você poderia começar, nesta semana, a registrar de alguma forma a fidelidade de Deus que normalmente esquece?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Todas as Coisas Cooperam para o Bem',
            text: t(`Senhor, Paulo afirma que "todas as coisas contribuem
              juntamente para o bem daqueles que amam a Deus." Tu não
              desperdiças nem mesmo as nossas dores e desvios, mas tudo
              teces para nos parecer mais com Cristo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 8:28-29, o "bem" não é conforto
              imediato, mas sermos conformados à imagem do Filho. Deus
              usa tudo o que atravessamos para esse fim.`),
            questions: [
              'Que situação difícil do passado você hoje percebe que Deus usou para o seu amadurecimento?',
              'Como confiar nisso diante de algo que ainda está sem resposta hoje?',
              'O que você precisa entregar ao Senhor nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Gemidos Inexprimíveis',
          text: t(`Senhor, há momentos em que não sei nem o que pedir —
            e Paulo me consola: "o Espírito mesmo intercede por nós com
            gemidos inexprimíveis." Não preciso ter palavras perfeitas
            para orar; o próprio Espírito traduz o que meu coração não
            consegue formular. Nos dias de confusão, de dor sem nome, de
            cansaço que não encontra explicação, obrigado por não me
            deixar sozinho nem mesmo na minha incapacidade de orar
            direito. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não descreve uma falha na oração, mas um
            socorro — a garantia de que a comunicação com Deus não depende
            da nossa habilidade de articular sentimentos complexos.`),
          questions: [
            'Existe algo em você que você não consegue colocar em palavras para orar? Como esse texto muda a forma de encarar isso?',
            'Você já sentiu alívio em saber que o Espírito "intercede por nós", mesmo quando você não sabe o que pedir?',
            'O que significaria permitir-se orar com gemidos, sem exigir de si mesmo eloquência?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Se Deus É por Nós, Quem Será Contra?',
            text: t(`Senhor, se tu não poupaste o teu próprio Filho, mas o
              entregaste por todos nós, como não nos darás também com
              ele todas as coisas? Descanso hoje nessa generosidade que
              já deu o máximo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 8:31-32, a cruz é o argumento definitivo
              contra toda dúvida: quem já deu o Filho não vai negar o
              necessário para o caminho.`),
            questions: [
              'Que dúvida sobre o cuidado de Deus cai por terra quando você olha para a cruz?',
              'O que você precisa confiar a Deus hoje sabendo que ele está "por nós"?',
              'Como agradecer nesta quinta-feira pela generosidade do Pai?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Nada Nos Separará',
          text: t(`Senhor, Paulo pergunta: "Quem nos separará do amor de
            Cristo? A tribulação, ou a angústia, ou a perseguição, ou a
            fome?" E responde com convicção: nem morte, nem vida, nem
            anjos, nem coisas presentes, nem futuras, nada será capaz de
            nos separar do teu amor. Em dias de instabilidade, quando o
            chão parece se mover sob meus pés, quero segurar-me nessa
            certeza, não como sentimento passageiro, mas como fato
            estabelecido em Cristo. Nada me separará do teu amor. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo enumera especificamente as forças que mais
            ameaçariam essa certeza — não é otimismo ingênuo, mas
            declaração feita conhecendo bem o peso real de tribulação,
            angústia e perseguição.`),
          questions: [
            'Qual das ameaças listadas por Paulo (tribulação, angústia, perseguição, morte, vida) mais testa a sua confiança no amor de Deus hoje?',
            'O que muda quando você trata essa certeza como fato declarado, e não como sentimento que vai e vem?',
            'Como você pode lembrar dessa verdade concretamente na próxima vez que se sentir separado do amor de Deus pelas circunstâncias?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Mais Que Vencedores por Aquele Que Nos Amou',
            text: t(`Senhor, em todas estas coisas somos mais que
              vencedores, não pela nossa força, mas por meio daquele que
              nos amou. Sustenta a minha coragem nesta sexta-feira pelo
              teu amor firme. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 8:37, ser "mais que vencedor" não
              significa escapar das lutas, mas atravessá-las amparado
              pelo amor de Cristo.`),
            questions: [
              'Em que luta atual você precisa lembrar que a vitória vem do amor de Cristo, não da sua própria força?',
              'Quem ao seu redor precisa ouvir hoje que nada pode nos separar do amor de Deus?',
              'Como viver esta sexta-feira com serenidade?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Tesouros Novos e Velhos',
          text: t(`Senhor, esta semana trouxe um tesouro escondido, um
            amor que encurta sete anos, uma decepção sem resposta fácil,
            e a certeza inabalável de que nada nos separa do teu amor.
            Como o escriba da parábola, que "tira do seu tesouro coisas
            novas e velhas", quero guardar tanto as lembranças antigas da
            tua fidelidade quanto as descobertas novas desta semana.
            Termino confiando: o que quer que eu tenha vivido nestes sete
            dias, nada disso me separou de ti. Amém.`),
        },
        meditation: {
          prompt: t(`A imagem final da semana — tesouros novos e velhos —
            resume o próprio ritmo da vida espiritual: aprender coisas
            novas sem descartar o que Deus já ensinou antes.`),
          questions: [
            'Que "tesouro velho" — uma verdade que Deus já te ensinou antes — ganhou novo significado nesta semana?',
            'E que "tesouro novo" você descobriu nestes sete dias de leitura e oração?',
            'Como você quer carregar, para a próxima semana, tanto a alegria da descoberta quanto a certeza inabalável do amor de Deus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Rede Lançada ao Mar',
            text: t(`Senhor Jesus, na parábola da rede lançada ao mar, a
              separação só acontece na praia, no fim dos tempos. Dá-me
              paciência e misericórdia enquanto caminhamos juntos neste
              mundo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 13:47-50, o tempo presente é tempo de
              rede aberta e graça estendida. O juízo final pertence aos
              anjos de Deus, não às nossas mãos.`),
            questions: [
              'Como essa parábola ensina paciência com as imperfeições da igreja e das pessoas?',
              'O que você quer agradecer ao fechar esta semana?',
              'Como entrar no domingo com o coração descansado no amor de Cristo?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 13 — Gênesis 32:22-31 · Salmo 17:1-7, 15 · Romanos 9:1-5 · Mateus 14:13-21
  13: [
    {
      default: {
        prayer: {
          title: 'Dai-lhes Vós de Comer',
          text: t(`Senhor Jesus, diante de cinco mil famintos, os
            discípulos viram só o problema: "O lugar é deserto... despede
            as multidões." Tu respondeste: "Não precisam ir embora,
            dai-lhes vós de comer." Com cinco pães e dois peixes,
            multiplicaste o pouco em abundância. Tantas vezes vejo os
            meus recursos como insuficientes diante das necessidades ao
            redor e prefiro que outros resolvam. Ensina-me a trazer o
            pouco que tenho às tuas mãos, confiando que tu multiplicas o
            que é oferecido, não o que é guardado por medo. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não fez a multidão desaparecer nem criou comida
            do nada sem envolver os discípulos — pediu que eles trouxessem
            o pouco que tinham, e a partir disso agiu.`),
          questions: [
            'Que "cinco pães e dois peixes" — recurso pequeno diante de uma necessidade grande — você tem hesitado em oferecer por parecer insuficiente?',
            'Você tende a resolver problemas grandes "despedindo a multidão" (evitando) ou trazendo o pouco que tem a Deus?',
            'Onde você pode, hoje, participar de uma provisão maior do que consegue sozinho?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Levantando os Olhos ao Céu, Abençoou',
            text: t(`Senhor Jesus, antes de partir os cinco pães, tu
              olhaste para o céu e deste graças pelo pouco que havia.
              Ensina-me a agradecer pelo que já tenho nas mãos antes de
              pedir que se multiplique. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 14:19, a ação de graças precede o
              milagre. Quem não sabe agradecer pelo pouco dificilmente
              reconhece a bênção quando ela cresce.`),
            questions: [
              'Você costuma agradecer pelo que já tem hoje ou só olha para o que ainda falta?',
              'Que recurso simples nas suas mãos merece uma oração de gratidão neste domingo?',
              'Como a gratidão muda a sua disposição para repartir com os outros?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Não Te Deixarei Ir',
          text: t(`Deus que lutas comigo até o amanhecer, Jacó enfrentou
            uma noite inteira de luta com um homem misterioso, e mesmo
            ferido na juntura da coxa, recusou-se a desistir: "Não te
            deixarei ir, se me não abençoares." Há lutas espirituais na
            minha vida que eu abandono cedo demais, cansado, sem insistir
            até a bênção. Dá-me a mesma tenacidade de Jacó — não
            teimosia contra ti, mas perseverança que se recusa a soltar
            antes de receber o que busca. Amém.`),
        },
        meditation: {
          prompt: t(`Jacó saiu da luta ferido e coxeando — a bênção não
            veio sem custo. Às vezes o encontro transformador com Deus
            deixa marcas visíveis, não apenas conforto.`),
          questions: [
            'Existe alguma luta espiritual que você abandonou cedo demais, sem insistir até o fim?',
            'Jacó ficou ferido, mas abençoado. Você está disposto a sair de um encontro com Deus mudado, mesmo que isso custe algo?',
            'O que significaria, na sua vida de oração hoje, "não te deixarei ir, se me não abençoares"?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Raiou-lhe o Sol em Peniel',
            text: t(`Senhor, depois da noite inteira de luta no vau de
              Jaboque, "raiou-lhe o sol quando atravessou Peniel".
              Nenhuma noite de provação dura para sempre diante da tua
              fidelidade. Sustenta-me até o amanhecer. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 32:31, o sol nasce sobre um Jacó
              transformado. A madrugada de Deus sempre chega para quem
              persevera na sua presença.`),
            questions: [
              'Que "noite longa" você está atravessando onde precisa lembrar que o sol vai raiar?',
              'Como a certeza do amanhecer de Deus muda o seu passo nesta segunda-feira?',
              'O que você precisa entregar a Deus antes de seguir caminho hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Vi Deus Face a Face',
          text: t(`Senhor, depois da noite de luta, Jacó recebeu um novo
            nome — Israel — e disse: "Tenho visto Deus face a face, e a
            minha vida foi preservada." Ele saiu daquele encontro
            diferente: novo nome, nova identidade, e uma coxeadura que
            carregaria para sempre. Não fujo dos encontros contigo que me
            transformam, mesmo quando deixam marca. Que eu também possa
            dizer, sobre os momentos decisivos da minha fé, que vi algo
            da tua face e minha vida foi preservada, ainda que mudada.
            Amém.`),
        },
        meditation: {
          prompt: t(`O nome novo — Israel, "aquele que luta com Deus" —
            não apaga o passado de Jacó (enganador), mas o redefine a
            partir do encontro, não apenas do histórico.`),
          questions: [
            'Existe um "nome antigo" — uma identidade baseada no seu passado — que Deus pode estar querendo substituir por algo novo?',
            'Que encontro com Deus já te marcou de forma permanente, como a coxeadura de Jacó?',
            'Como você carrega, hoje, tanto a marca de lutas passadas quanto a bênção que veio com elas?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Guarda-me Como a Menina do Olho',
            text: t(`Senhor, o Salmo 17 ora com ternura: "guarda-me como a
              menina do olho; esconde-me à sombra das tuas asas." Não
              peço apenas força para lutar, mas abrigo seguro perto do
              teu coração. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 17:8, a "menina do olho" é o que
              protegemos por instinto imediato. É assim que Deus guarda
              os que se refugiam nele.`),
            questions: [
              'Em que situação você precisa se esconder "à sombra das asas" de Deus hoje?',
              'Como saber que você é guardado com tanto zelo acalma os seus medos?',
              'Que passo simples de confiança você pode dar nesta terça-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Tristeza Incessante',
          text: t(`Senhor, Paulo escreve sobre "grande tristeza e
            incessante dor" no coração por causa do seu próprio povo, a
            ponto de desejar ser separado de Cristo por amor deles. Essa
            é uma intercessão que dói, não uma oração distante e
            confortável. Confesso que raramente sinto essa dor por
            quem ainda não te conhece — mantenho distância emocional das
            pessoas pelas quais deveria interceder com mais paixão.
            Desperta em mim essa mesma tristeza incessante, que se traduz
            em oração de verdade. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não escreve sobre estranhos, mas sobre "meus
            irmãos, que são meus parentes segundo a carne" — a intercessão
            mais profunda geralmente nasce de proximidade, não de
            distância.`),
          questions: [
            'Por quem você sente uma "tristeza incessante" semelhante à de Paulo — alguém próximo que ainda não conhece a Cristo?',
            'A sua oração por essa pessoa tem sido esporádica ou verdadeiramente constante?',
            'O que significaria intensificar essa intercessão nesta semana, de forma concreta?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Cristo, Bendito Eternamente',
            text: t(`Senhor, ao recordar toda a história da aliança e das
              promessas, Paulo irrompe em louvor: Cristo é "sobre todos,
              Deus bendito eternamente." Que a minha oração hoje também
              deságue em adoração a Jesus. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 9:5, mesmo em meio à dor pelos seus,
              Paulo não perde de vista a grandeza de Cristo, que governa
              toda a história.`),
            questions: [
              'Como manter a adoração acesa mesmo quando você ora por situações difíceis?',
              'Que promessa de Deus na história fortalece a sua fé hoje?',
              'Por quem você pode orar nesta quarta-feira com esperança?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Compadecendo-se da Multidão',
          text: t(`Senhor Jesus, antes de multiplicar os pães, o texto diz
            que "compadecendo-se dela, curou os seus enfermos" — a
            multiplicação nasceu da compaixão, não do espetáculo. Tu não
            vieste primeiro para impressionar, mas para cuidar. Ensina-me
            a mesma ordem: que meu serviço ao próximo nasça de
            compaixão genuína, e não de necessidade de ser visto fazendo
            o bem. Que eu veja as multidões como tu vês — não como
            demanda incômoda, mas como gente precisando de cuidado. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus estava cansado e buscava descanso quando a
            multidão o encontrou — mesmo assim, respondeu com compaixão,
            não com irritação pela interrupção.`),
          questions: [
            'Como você costuma reagir quando é interrompido no seu próprio momento de descanso por uma necessidade alheia?',
            'O que diferencia, na prática, agir por compaixão genuína e agir para ser visto fazendo o bem?',
            'Quem, ao seu redor, precisa hoje que você o veja com os olhos de compaixão de Jesus, e não como incômodo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Sobraram Doze Cestos Cheios',
            text: t(`Senhor Jesus, depois que todos comeram e se fartaram,
              ainda sobraram doze cestos cheios. A tua graça nunca dá
              apenas a conta apertada; ela transborda. Recebo hoje a tua
              suficiência sem medo da escassez. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 14:20, os discípulos que temiam não ter
              o suficiente recolheram doze cestos de sobras — um para
              cada um carregar como lembrança da provisão.`),
            questions: [
              'Onde o medo da escassez tem impedido você de ser generoso?',
              'Que "sobra" da bondade de Deus você já experimentou recentemente?',
              'Como praticar a generosidade hoje confiando na abundância de Cristo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Faze Maravilhosas as Tuas Beneficências',
          text: t(`Senhor, o salmista pede: "Faze maravilhosas as tuas
            beneficências, ó Salvador dos que à tua destra se refugiam."
            Não é pedido de milagre espetacular, mas confiança de que o
            teu cuidado cotidiano já é, em si, maravilhoso. "Provas-me o
            coração, visitas-me de noite; examinas-me e não achas
            iniquidade" — que a minha vida, examinada, revele integridade
            construída ao longo do tempo, não apenas boas intenções
            momentâneas. Amém.`),
        },
        meditation: {
          prompt: t(`O salmista pede a Deus que examine seu coração antes
            de pedir socorro — a integridade buscada não é perfeição, mas
            honestidade que resiste ao próprio exame.`),
          questions: [
            'Você teria coragem de pedir a Deus que "provasse o seu coração" como o salmista, confiante no resultado?',
            'O que você entende por "beneficências maravilhosas" de Deus na sua vida cotidiana, sem esperar necessariamente algo espetacular?',
            'Que área da sua integridade precisaria de mais exame honesto nesta semana?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Satisfar-me-ei com a Tua Semelhança',
            text: t(`Senhor, o Salmo 17 termina com uma esperança serena:
              "eu contemplarei a tua face na justiça; eu me satisfarei da
              tua semelhança quando acordar." Nenhuma conquista terrena
              sacia a alma como a tua presença. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 17:15, a verdadeira satisfação não vem de
              acumular bens neste mundo, mas de despertar na presença de
              Deus.`),
            questions: [
              'O que você tem usado para tentar saciar a sua alma que não dura?',
              'Como a esperança de contemplar a face de Deus ordena os seus desejos hoje?',
              'Pelo que você pode agradecer nesta sexta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Face a Face, Pão Multiplicado',
          text: t(`Senhor, esta semana começou com uma luta noturna que
            deixou Jacó coxeando e abençoado, e terminou com cinco mil
            alimentados por cinco pães. Entre os dois episódios, a
            tristeza intercessora de Paulo e o exame honesto do salmista.
            O padrão se repete: tu ages através do pouco, do ferido, do
            que se entrega. Termino esta semana como Jacó — talvez
            marcado por alguma luta, mas certo de ter visto algo da tua
            face. Amém.`),
        },
        meditation: {
          prompt: t(`Tanto Jacó quanto os cinco pães ilustram o mesmo
            princípio: Deus não espera perfeição ou abundância para agir
            — ele trabalha a partir do que é oferecido, ferido ou pequeno
            que seja.`),
          questions: [
            'Dos episódios desta semana, qual mais revelou a você como Deus age a partir do pouco ou do ferido?',
            'Que "coxeadura" desta semana você carrega como sinal de um encontro real, não apenas de dificuldade sem sentido?',
            'Como você quer levar a compaixão que viu em Jesus para as pessoas que encontrará na semana que vem?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Subiu ao Monte para Orar à Parte',
            text: t(`Senhor Jesus, depois de alimentar a multidão, tu
              despediste o povo e subiste ao monte para orar sozinho.
              Ensina-me a buscar o silêncio do Pai depois dos dias
              cheios, para não servir no vazio. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 14:23, até Jesus precisou de solidão com
              o Pai após um dia intenso de compaixão. O descanso em Deus
              protege o nosso serviço.`),
            questions: [
              'Você tem separado momentos de silêncio com Deus depois de semanas cheias?',
              'O que precisa ser silenciado hoje para que você descanse no Senhor?',
              'Como entrar no domingo com a alma renovada?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 14 — Gênesis 37:1-4, 12-28 · Salmo 105:1-6, 16-22, 45b · Romanos 10:5-15 · Mateus 14:22-33
  14: [
    {
      default: {
        prayer: {
          title: 'Homem de Pouca Fé',
          text: t(`Senhor Jesus, Pedro ousou descer do barco e andar sobre
            as águas em tua direção — até sentir o vento e começar a
            afundar. "Senhor, salva-me", clamou, e imediatamente
            estendeste a mão. Tantas vezes começo com coragem e, no meio
            do caminho, sinto o vento contrário e me distraio do teu olhar
            para as circunstâncias ao redor. Não me deixes afundar sozinho
            no medo. Que a minha oração, mesmo em pânico, seja simples
            como a de Pedro: Senhor, salva-me. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não repreendeu Pedro por afundar, mas pela
            dúvida que causou o afundar — e mesmo assim o segurou antes de
            qualquer explicação ou lição.`),
          questions: [
            'Em que momento recente você "começou a afundar" ao desviar o olhar da presença de Deus para as circunstâncias?',
            'O clamor de Pedro foi curto e direto: "Senhor, salva-me." Você permite orações assim, sem precisar de elaboração?',
            'Jesus estendeu a mão imediatamente, antes de qualquer repreensão. O que isso muda na forma como você imagina a reação de Deus ao seu medo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Tende Bom Ânimo, Sou Eu',
            text: t(`Senhor Jesus, no meio da quarta vigília da noite,
              quando o barco era açoitado pelas ondas, tu disseste:
              "tende bom ânimo, sou eu, não temais." A tua presença
              precede a calmaria. Acalma o meu coração hoje antes
              mesmo de o vento parar. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 14:27, Jesus não esperou o mar acalmar
              para falar de ânimo. O motivo da paz não é o fim da
              tempestade, mas saber quem está caminhando sobre ela.`),
            questions: [
              'Que tempestade atual tem feito você esquecer que Jesus está perto?',
              'Como a palavra "sou eu" muda o seu olhar neste domingo?',
              'O que você precisa entregar ao Senhor agora para ter bom ânimo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Fez-lhe uma Túnica de Várias Cores',
          text: t(`Senhor, Israel amava José mais do que a todos os seus
            outros filhos, e o favoritismo visível — a túnica de várias
            cores — semeou ódio entre os irmãos. Não posso mudar as
            famílias de origem, mas posso examinar como o favoritismo,
            a comparação e a inveja operam nas minhas próprias relações
            hoje — em casa, no trabalho, na igreja. Dá-me olhos para ver
            quando estou alimentando divisão, seja recebendo favoritismo
            seja nutrindo ressentimento por não recebê-lo. Amém.`),
        },
        meditation: {
          prompt: t(`O texto não culpa apenas os irmãos pelo ódio — o
            favoritismo do pai é apresentado como parte da causa. Famílias
            e comunidades quebradas raramente têm um único culpado.`),
          questions: [
            'Você já foi tanto beneficiado por favoritismo quanto prejudicado por ele? Como cada experiência marcou você?',
            'Existe inveja ou ressentimento crescendo em alguma relação sua, semelhante ao que cresceu entre os irmãos de José?',
            'O que você pode fazer, de forma prática, para não alimentar comparação e favoritismo nos relacionamentos que você influencia?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Eis Que Lá Vem o Sonhador',
            text: t(`Senhor, os irmãos de José zombaram dele chamando-o
              de "sonhador" antes de jogá-lo na cova. Quando a minha
              fidelidade ou esperança parecer ingênua aos olhos dos
              outros, guarda-me de responder com amargura. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 37:19, a zombaria dos irmãos tentou
              matar o sonho antes que ele se cumprisse, mas Deus
              continuou conduzindo a história em silêncio.`),
            questions: [
              'Você já desistiu de algo bom por medo da zombaria ou do cinismo de quem estava ao redor?',
              'Como manter o coração manso quando você é mal interpretado?',
              'Que passo fiel você pode dar nesta segunda-feira sem buscar aprovação?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Lançado numa Cova',
          text: t(`Deus que vês quando somos traídos pelos mais próximos,
            José foi lançado numa cova pelos próprios irmãos e depois
            vendido como escravo — abandonado por quem deveria protegê-lo.
            Ele não escolheu essa dor, mas ela se tornaria parte do
            caminho que tu usarias para salvar toda a família anos depois.
            Não prometo entender agora as traições que enfrento, mas
            confio que tu não abandonas quem está na cova, mesmo quando o
            resgate demora anos para chegar. Amém.`),
        },
        meditation: {
          prompt: t(`A narrativa não suaviza a crueldade dos irmãos —
            eles sentaram para comer enquanto José gritava na cova
            (episódio relatado mais adiante). A Escritura registra a
            traição sem minimizá-la, mesmo sabendo o desfecho final.`),
          questions: [
            'Existe uma "cova" na sua história — uma traição de pessoas próximas — que ainda não encontrou sentido ou resolução?',
            'Como você equilibra reconhecer a dor real de uma traição com a esperança de que Deus ainda pode usar essa história?',
            'O que ajudaria você a confiar em Deus numa espera longa, sem saber quando ou como o resgate virá?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Cova Estava Vazia, Sem Água',
            text: t(`Senhor, a cova em que jogaram José "estava vazia, não
              havia água nela." Nos dias de secura em que tudo parece
              árido e sem saída, lembra-me de que tu continuas presente
              no fundo do poço. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 37:24, a ausência de água na cova
              poupou a vida de José sem que ninguém percebesse. Até na
              secura, a providência de Deus já está operando.`),
            questions: [
              'Onde você tem sentido secura hoje e precisa confiar que Deus está preservando a sua vida?',
              'Como olhar para uma situação difícil com esperança em vez de desespero?',
              'Quem hoje precisa da sua companhia em um momento árido?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Palavra Está Perto de Ti',
          text: t(`Senhor, Paulo escreve que não é preciso subir ao céu
            nem descer ao abismo para encontrar a salvação — "a palavra
            está perto de ti, na tua boca e no teu coração." Tantas vezes
            complico o que já é acessível, buscando experiências
            extraordinárias quando a verdade simples já está diante de
            mim: confessar com a boca, crer no coração. Ajuda-me a
            descansar na simplicidade do evangelho, sem torná-lo mais
            distante do que realmente é. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo contrasta a busca complicada por salvação
            (subir ao céu, descer ao abismo) com a proximidade real da
            palavra — a fé cristã não exige proeza espiritual, apenas
            resposta simples e honesta.`),
          questions: [
            'Você já complicou desnecessariamente algo que a fé oferece de forma simples?',
            'O que significa, na prática, "crer no coração e confessar com a boca" nas circunstâncias que você vive hoje?',
            'Existe alguém em sua vida que também busca algo "longe" que já está perto — como você poderia mostrar isso a essa pessoa?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Crer no Coração, Confessar com a Boca',
            text: t(`Senhor, Paulo ensina em Romanos 10 que "com o coração
              se crê para a justiça, e com a boca se faz confissão para
              a salvação." Que a minha fé interior e as minhas palavras
              caminhem unidas hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 10:10, a fé não fica presa no silêncio
              nem vira discurso vazio: ela nasce no coração e se expressa
              com verdade na boca.`),
            questions: [
              'Há alguma verdade em que você crê no coração, mas tem hesitado em confessar com mansidão?',
              'Como as suas palavras desta quarta-feira podem refletir a paz de Cristo?',
              'Que passo simples de coerência você pode dar hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Formosos os Pés dos Que Anunciam',
          text: t(`Senhor, Paulo pergunta: "Como pregarão, se não forem
            enviados?" e celebra: "Quão formosos os pés dos que anunciam
            coisas boas!" José foi enviado ao Egito por um caminho de
            sofrimento, mas terminou sendo quem anunciou boas notícias de
            provisão em tempo de fome. Às vezes o teu envio não passa
            pelo caminho que eu escolheria. Ajuda-me a confiar que, mesmo
            através de circunstâncias difíceis, tu podes estar me
            preparando para anunciar boas notícias a alguém que ainda não
            sabe. Amém.`),
        },
        meditation: {
          prompt: t(`O caminho de José até se tornar alguém que anuncia
            "boas notícias" (provisão em tempo de fome) passou pela cova,
            pela escravidão e pela prisão injusta — o envio de Deus nem
            sempre segue uma rota direta.`),
          questions: [
            'Que parte difícil da sua história pode estar, sem que você perceba ainda, te preparando para anunciar algo bom a alguém?',
            'Você já pensou em si mesmo como "enviado" — não apenas para pregar formalmente, mas para levar boa notícia através da sua própria experiência?',
            'Quem, hoje, precisa ouvir uma boa notícia que só você, pelo que viveu, pode anunciar de forma genuína?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Há Diferença Entre Judeu e Grego',
            text: t(`Senhor, Paulo lembra que "o mesmo é o Senhor de todos,
              rico para com todos os que o invocam." Obrigado porque a
              tua misericórdia não conhece fronteiras nem acepção de
              pessoas. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 10:12, a riqueza da graça de Deus está
              disponível para todo aquele que o invoca, sem barreiras
              culturais ou sociais.`),
            questions: [
              'Você tem tratado alguém como distante demais da graça de Deus?',
              'Como a amplitude do evangelho corrige os nossos preconceitos?',
              'Por quem você pode orar nesta quinta-feira com esperança?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Palavra do Senhor o Provou',
          text: t(`Senhor, o salmo resume a história de José em uma
            frase densa: "até o tempo em que a sua palavra se cumpriu; a
            palavra do Senhor o provou." A provação não foi acidente à
            margem da promessa — foi parte do processo que a cumpriu.
            Quando enfrento provações que parecem atrasar ou contradizer
            o que esperava de ti, ajuda-me a lembrar que provação e
            promessa podem caminhar juntas, mesmo quando eu só vejo uma
            delas no momento. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo não separa a provação da promessa — ambas
            fazem parte da mesma frase, sugerindo que o tempo de espera e
            dificuldade tem função no cumprimento, não é apenas obstáculo
            a ser superado.`),
          questions: [
            'Você tende a ver as provações da vida como interrupções da promessa de Deus, ou como parte do caminho até ela?',
            'Que provação atual você pode estar enfrentando que, olhando com mais tempo, pode revelar propósito?',
            'Como a história de José muda a forma como você espera pelo cumprimento de algo que Deus prometeu, mas ainda não viu?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Fé Vem pelo Ouvir',
            text: t(`Senhor, a fé vem pelo ouvir, e o ouvir pela palavra de
              Cristo. Alimenta os meus ouvidos com a tua Escritura hoje,
              para que a minha confiança cresça de dentro para fora.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 10:17, a fé não se fabrica por força
              de vontade; ela nasce quando nos expomos com atenção à
              palavra de Cristo.`),
            questions: [
              'O que tem alimentado a sua mente esta semana — mais ansiedade ou mais Palavra de Cristo?',
              'Que texto bíblico você pode reler com calma nesta sexta-feira?',
              'Como guardar o coração no fim da semana?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Segurou-o e Disse-lhe',
          text: t(`Senhor, esta semana caminhou da túnica que gerou inveja
            à cova da traição, da simplicidade da palavra perto de nós
            aos pés formosos de quem anuncia boas novas. E terminou com
            Pedro afundando e sendo seguro pela tua mão. Se José precisou
            de anos para ver o propósito da sua provação, e Pedro precisou
            apenas de um instante de fé fraquejante para ser salvo, quero
            confiar que, seja qual for o meu tempo de espera, tu estendes
            a mão antes que eu afunde de vez. Amém.`),
        },
        meditation: {
          prompt: t(`José esperou anos; Pedro foi salvo em segundos — a
            Escritura não promete um ritmo único para o resgate de Deus,
            apenas a certeza de que ele vem.`),
          questions: [
            'Dos dois padrões desta semana — a longa espera de José e o resgate imediato de Pedro — qual reflete melhor o que você está vivendo agora?',
            'O que você aprendeu nesta semana sobre confiar em Deus tanto na espera longa quanto na necessidade urgente?',
            'Como você quer entrar na próxima semana, sabendo que a mão de Deus se estende tanto para quem espera anos quanto para quem afunda hoje?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Verdadeiramente És o Filho de Deus',
            text: t(`Senhor Jesus, quando entraste no barco e o vento
              cessou, os que ali estavam te adoraram dizendo:
              "verdadeiramente tu és o Filho de Deus." Recebe a minha
              adoração serena ao encerrar esta semana. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 14:33, a tempestade acalmada termina em
              adoração no barco. Toda livramento de Deus aponta para
              quem Jesus é.`),
            questions: [
              'Pelo que você pode adorar a Jesus hoje ao olhar para esta semana?',
              'Que vento interior precisa cessar antes do domingo?',
              'Como descansar hoje na presença do Filho de Deus?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 15 — Gênesis 45:1-15 · Salmo 133 · Romanos 11:1-2a, 29-32 · Mateus 15:(10-20), 21-28
  15: [
    {
      default: {
        prayer: {
          title: 'Grande É a Tua Fé',
          text: t(`Senhor Jesus, a mulher cananeia clamou por sua filha
            mesmo diante do teu silêncio inicial e de uma resposta que
            parecia negar seu pedido. Ela insistiu, argumentou com
            humildade e engenho — "até os cachorrinhos comem das
            migalhas" — e ouviu de ti: "Grande é a tua fé!" Ensina-me essa
            mesma persistência corajosa, que não desiste diante do
            silêncio, nem se ofende diante da dificuldade, mas continua
            buscando com humildade até ser respondida. Amém.`),
        },
        meditation: {
          prompt: t(`A mulher não tinha os "credenciais" religiosos certos
            — era estrangeira, fora da aliança visível — mas sua fé
            persistente e humilde foi elogiada por Jesus como exemplar,
            acima de muitos que tinham posição religiosa mais óbvia.`),
          questions: [
            'Você já desistiu de pedir algo a Deus por sentir que "não era da sua vez" ou não tinha o direito de pedir?',
            'A mulher respondeu com humildade, não com ofensa, à dificuldade inicial. Como você reage quando a resposta de Deus parece demorar ou ser difícil?',
            'Por quem você precisa clamar hoje com essa mesma persistência corajosa?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Até os Cachorrinhos Comem das Migalhas',
            text: t(`Senhor Jesus, a mulher cananeia não exigiu um lugar
              de honra à mesa; pediu apenas as migalhas que caem dela.
              Cura a minha suscetibilidade orgulhosa e dá-me essa
              humildade alegre que confia na sobra da tua graça. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 15:27, a fé verdadeira não discute
              direitos; ela sabe que uma única migalha da mesa de Jesus
              vale mais do que qualquer banquete fora dela.`),
            questions: [
              'Em que momentos o seu orgulho se ofendeu com Deus ou com pessoas por não receber o tratamento que esperava?',
              'O que significa aproximar-se de Cristo hoje sem exigir privilégios, apenas confiando na sua bondade?',
              'Que pedido humilde você quer colocar diante dele neste domingo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Não Fostes Vós que Me Enviastes',
          text: t(`Senhor, quando José finalmente se revelou aos irmãos
            que o venderam como escravo, não os tratou com vingança, mas
            com uma interpretação transformadora: "Não fostes vós que me
            enviastes para cá, senão Deus." Ele não negou o mal que
            sofreu, mas recusou-se a deixar que esse mal tivesse a
            última palavra sobre sua história. Ajuda-me a olhar para as
            traições e injustiças que sofri com a mesma liberdade — não
            minimizando a dor, mas recusando deixá-la definir o
            significado final da minha vida. Amém.`),
        },
        meditation: {
          prompt: t(`José reconhece a ação humana ("vendestes-me") e a
            soberania de Deus ("Deus me enviou") ao mesmo tempo, sem que
            uma anule a outra — as duas verdades coexistem na mesma
            frase.`),
          questions: [
            'Existe alguma história dolorosa da sua vida que você ainda não conseguiu reinterpretar sob uma luz maior, como José fez?',
            'O que diferencia negar o mal sofrido de recusar que ele tenha a última palavra?',
            'Quem, na sua vida, precisaria ouvir de você uma palavra de perdão semelhante à de José aos irmãos?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Vos Entristeçais nem Vos Pese',
            text: t(`Senhor, José consolou os próprios irmãos que o
              venderam: "agora, pois, não vos entristeçais, nem vos pese
              aos vossos olhos." Só quem já foi curado por ti consegue
              aliviar a culpa de quem o feriu. Forma esse perdão em mim.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 45:5, José não usa o perdão para manter
              os irmãos de joelhos; ele os levanta da culpa porque sabe
              que Deus preservou a vida de todos.`),
            questions: [
              'Você costuma perdoar mantendo uma pequena cobrança ou libertando o outro de verdade?',
              'Que ferida antiga precisa ser entregue a Deus hoje para que o rancor não endureça você?',
              'Como dar um passo de paz nesta segunda-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Que Bom É os Irmãos Viverem em União',
          text: t(`Senhor, o salmo celebra: "Oh, quão bom e quão suave é
            que os irmãos vivam em união!" Depois de anos de separação,
            traição e sofrimento, José e seus irmãos finalmente
            experimentaram essa união restaurada. A reconciliação nem
            sempre é rápida, mas quando acontece, é comparada ao óleo
            precioso e ao orvalho que refresca os montes. Onde há relações
            rompidas na minha vida, planta a esperança de que a união é
            possível, mesmo que o caminho até ela seja longo. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo é curto, mas denso de imagens sensoriais —
            óleo que escorre, orvalho que refresca — sugerindo que a
            união entre irmãos não é apenas ausência de conflito, mas
            algo que se sente e refresca como bênção física.`),
          questions: [
            'Existe uma relação rompida na sua vida em que você ainda não desistiu de esperar por união, mesmo que o caminho pareça longo?',
            'O que você poderia fazer, mesmo pequeno, para começar a construir essa reconciliação?',
            'Como seria, na prática, viver "em união" com alguém de quem você está afastado — o que precisaria mudar primeiro em você?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ali Ordena o Senhor a Bênção',
            text: t(`Senhor, o Salmo 133 termina dizendo que onde há
              união entre irmãos, "ali ordena o Senhor a bênção e a vida
              para sempre." Faz de mim um construtor de paz na minha casa
              e na minha igreja hoje. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 133:3, a bênção de Deus tem endereço: ela
              repousa onde os irmãos escolhem caminhar juntos em paz.`),
            questions: [
              'Que atitude sua hoje pode trazer mais paz para o ambiente onde você vive?',
              'Há alguma conversa difícil que você tem adiado e que poderia abrir caminho para a união?',
              'Como orar hoje pela unidade da sua família ou comunidade?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Irretratáveis',
          text: t(`Senhor, Paulo declara que "os dons e a vocação de Deus
            são irretratáveis" — o que tu chamas e concedes, não retiras
            por capricho ou por causa das falhas humanas. Isso me dá
            esperança sobre o meu próprio chamado: mesmo quando falho,
            mesmo quando duvido de mim mesmo, o que tu colocaste em mim
            não foi um empréstimo condicional. Ajuda-me a viver com a
            segurança de quem confia na permanência do teu chamado, não
            na minha performance constante. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo escreve isso no contexto da fidelidade de Deus
            a Israel apesar da desobediência — o princípio se estende:
            a fidelidade de Deus ao seu chamado não depende da nossa
            consistência.`),
          questions: [
            'Existe algum dom ou chamado seu que você acha que "perdeu o direito" de exercer por causa de falhas passadas?',
            'O que mudaria se você confiasse que o chamado de Deus sobre você é irretratável, independente do seu desempenho recente?',
            'Como você distingue entre humildade genuína e a mentira de que você não é mais "digno" do que Deus já lhe deu?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Para Usar de Misericórdia com Todos',
            text: t(`Senhor, Paulo resume o mistério da história dizendo
              que tu encerraste a todos na desobediência "para com todos
              usar de misericórdia." Diante dessa graça que alcança a
              todos, calo a minha presunção e adoro. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 11:32, ninguém entra no Reino por mérito
              próprio; todos dependem da mesma misericórdia. Isso mata o
              orgulho e acende a gratidão.`),
            questions: [
              'Você tem olhado para os outros com a consciência de que também vive só por misericórdia?',
              'Quem hoje precisa receber misericórdia da sua parte em vez de julgamento?',
              'Como agradecer nesta quarta-feira pela paciência de Deus com você?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Persistir Diante do Silêncio',
          text: t(`Senhor Jesus, a mulher cananeia clamou e, no primeiro
            momento, "ele não lhe respondeu palavra." O silêncio deve ter
            sido doloroso — não uma negação clara, mas ausência de
            resposta. Ainda assim ela continuou. Há orações minhas que
            parecem receber esse mesmo silêncio, e a tentação é desistir,
            interpretando a demora como recusa definitiva. Ensina-me a
            continuar clamando através do silêncio, sem confundir espera
            com abandono. Amém.`),
        },
        meditation: {
          prompt: t(`O silêncio inicial de Jesus é um dos momentos mais
            desconfortáveis dos Evangelhos — o texto não explica por que
            ele demorou a responder, apenas registra a persistência dela
            diante disso.`),
          questions: [
            'Existe uma oração sua que parece estar recebendo silêncio de Deus há algum tempo?',
            'Como você distingue, na prática, entre "Deus está em silêncio" e "Deus disse não"?',
            'O que ajudaria você a continuar clamando, como a mulher cananeia, mesmo sem resposta imediata?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Seja-te Feito Como Queres',
            text: t(`Senhor Jesus, depois da prova, disseste à mulher
              cananeia: "seja-te feito como queres", e naquela mesma
              hora sua filha foi curada. Obrigado porque tu honras a fé
              que não solta a tua mão. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 15:28, o silêncio inicial deu lugar a uma
              resposta plena. A espera não foi rejeição; foi o espaço
              onde a fé dela cresceu diante de todos.`),
            questions: [
              'Que pedido importante você precisa continuar apresentando a Deus sem desistir?',
              'Como a resposta de Jesus à cananeia renova a sua esperança hoje?',
              'O que você pode confiar ao Senhor nesta quinta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Chegai-vos a Mim',
          text: t(`Senhor, depois de se revelar, José convidou os irmãos:
            "Chegai-vos a mim, peço-vos." Não os manteve à distância para
            testar sua sinceridade nem exigiu provas de arrependimento
            antes de reatar o vínculo — abriu-se de imediato à
            proximidade. Ensina-me essa mesma generosidade nos meus
            próprios processos de reconciliação: a disposição de encurtar
            a distância, em vez de exigir que o outro prove primeiro que
            merece minha confiança de volta. Amém.`),
        },
        meditation: {
          prompt: t(`José já havia testado os irmãos anteriormente na
            narrativa (não incluído nesta leitura) — mas no momento de se
            revelar, escolheu abertura completa, não mais suspeita.`),
          questions: [
            'Em algum relacionamento seu, você tem exigido "provas" antes de permitir proximidade de volta? O que o gesto de José sugere sobre isso?',
            'O que significaria, para você, dizer "chega-te a mim" a alguém de quem você se afastou?',
            'Como equilibrar abertura genuína com discernimento sábio nos relacionamentos que precisam de reconciliação?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Chorou em Alta Voz',
            text: t(`Senhor, ao se revelar aos irmãos, José "levantou a
              sua voz com choro" — não escondeu a emoção nem manteve
              uma pose fria. Obrigado porque a tua graça nos torna
              humanos de verdade, capazes de chorar e perdoar. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 45:2, o choro alto de José mostra que o
              perdão verdadeiro não é frieza; ele atravessa a dor com
              honestidade até chegar ao abraço.`),
            questions: [
              'Você tem evitado chorar ou mostrar vulnerabilidade por achar que isso é fraqueza?',
              'Como a honestidade emocional de José inspira você nesta sexta-feira?',
              'Quem hoje precisa de um gesto sincero de ternura da sua parte?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Óleo Precioso, Fé Persistente',
          text: t(`Senhor, esta semana trouxe a persistência corajosa de
            uma mãe estrangeira, a generosidade de José reconciliado com
            quem o traiu, e a certeza de que os teus dons não são
            retirados por capricho. Se a mulher cananeia recebeu resposta
            depois do silêncio, e os irmãos de José encontraram
            restauração depois de anos de culpa, quero confiar que
            nenhuma das minhas próprias esperas ou reconciliações
            pendentes está fora do teu alcance. Amém.`),
        },
        meditation: {
          prompt: t(`Os dois relatos principais desta semana — a mulher
            cananeia e José com os irmãos — mostram reconciliação e
            resposta chegando depois de um período de silêncio ou
            distância, não instantaneamente.`),
          questions: [
            'Qual das histórias desta semana — a persistência da mulher ou a generosidade de José — mais espelha algo que você está vivendo agora?',
            'O que você aprendeu nesta semana sobre esperar por resposta ou reconciliação sem desistir?',
            'Que passo concreto você pode dar, na semana que vem, em direção a uma união ainda pendente na sua vida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Vida Para Sempre',
            text: t(`Senhor, fecho esta semana agradecendo pela bênção da
              vida para sempre que tu ordenas onde há paz. Recebe o meu
              coração reconciliado contigo e prepara-me para o domingo.
              Amém.`),
          },
          meditation: {
            prompt: t(`O Salmo 133 termina apontando para a vida eterna:
              a comunhão que experimentamos aqui é um pequeno ensaio da
              eternidade em Deus.`),
            questions: [
              'Pelo que você pode agradecer ao fechar esta semana?',
              'Que relação sua precisa de oração por paz neste fim de semana?',
              'Como descansar hoje na misericórdia de Cristo?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 16 — Êxodo 1:8-2:10 · Salmo 124 · Romanos 12:1-8 · Mateus 16:13-20
  16: [
    {
      default: {
        prayer: {
          title: 'Tu És o Cristo',
          text: t(`Senhor Jesus, perguntaste aos discípulos: "Vós, quem
            dizeis que eu sou?" e Pedro respondeu com a confissão que
            sustenta a igreja até hoje: "Tu és o Cristo, o Filho do Deus
            vivo." Essa pergunta continua sendo feita a mim, pessoalmente
            — não basta repetir o que outros dizem sobre ti; preciso de
            uma resposta própria, nascida de encontro real. Que a minha
            confissão de fé não seja herdada por hábito, mas confirmada
            pela minha própria experiência contigo. Amém.`),
        },
        meditation: {
          prompt: t(`Antes de perguntar a opinião pessoal dos discípulos,
            Jesus perguntou o que "os homens" diziam — contrastando
            opinião alheia com convicção própria, que é o que ele
            realmente busca.`),
          questions: [
            'Se Jesus te perguntasse hoje "quem tu dizes que eu sou", sua resposta viria de convicção própria ou de repetição do que ouviu?',
            'O que na sua própria experiência de vida confirma, pessoalmente, a confissão de que Jesus é o Cristo?',
            'Como você tem construído — através de oração, leitura, experiência — uma fé que é sua, não apenas herdada?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Foi Carne e Sangue Quem To Revelou',
            text: t(`Senhor Jesus, disseste a Pedro que a sua confissão
              não veio de carne e sangue, mas do Pai que está nos céus.
              Obrigado porque conhecer-te de verdade é dom da graça, não
              troféu da nossa inteligência. Guarda-me em humildade
              grata. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 16:17, a fé salvadora é revelação do
              Pai. Isso tira qualquer motivo de orgulho e transforma a
              nossa confissão em gratidão.`),
            questions: [
              'Você tem tratado a sua fé como conquista pessoal ou como presente recebido do Pai?',
              'Por quem você pode orar hoje pedindo que o Pai revele Cristo ao coração dela?',
              'Como viver este domingo com mais gratidão pela graça que abriu os seus olhos?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Temiam a Deus',
          text: t(`Senhor, quando um novo rei ordenou às parteiras
            hebreias que matassem os meninos recém-nascidos, Sifrá e Puá
            desobedeceram, "porque temiam a Deus" mais do que temiam o
            poder de Faraó. Um ato pequeno de desobediência corajosa, feito
            por duas mulheres sem poder político, preservou vidas e
            abriu caminho para a libertação de todo um povo. Dá-me a
            mesma coragem para desobedecer ao que é errado, mesmo quando
            vem revestido de autoridade, confiando mais em ti do que em
            qualquer pressão humana. Amém.`),
        },
        meditation: {
          prompt: t(`A Escritura registra os nomes dessas parteiras —
            Sifrá e Puá — enquanto o rei do Egito permanece sem nome no
            texto. Quem resiste com integridade é lembrado; o poder
            injusto, esquecido.`),
          questions: [
            'Você já precisou escolher entre obedecer a uma autoridade e temer a Deus? Como decidiu?',
            'Que "ordem errada" você enfrenta hoje — no trabalho, na cultura, na família — que exige coragem semelhante à das parteiras?',
            'O que ajuda você a agir com integridade mesmo quando parece que ninguém está vendo ou dará crédito?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Quanto Mais os Oprimiam, Mais Cresciam',
            text: t(`Senhor, no Egito, "quanto mais os afligiam, tanto mais
              se multiplicavam e cresciam." A tua vida dentro do teu
              povo é mais forte do que a pressão que tenta esmagá-la.
              Sustenta a minha esperança nos dias difíceis. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 1:12, a opressão não conseguiu sufocar a
              promessa de Deus. Muitas vezes é justamente sob pressão que
              a fé cria raízes mais fundas.`),
            questions: [
              'Em que área difícil você percebe que Deus tem fortalecido você por dentro?',
              'Como evitar o desânimo quando as circunstâncias parecem contrárias nesta segunda-feira?',
              'Por quem você pode orar hoje que esteja enfrentando pressão injusta?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Uma Cesta no Rio',
          text: t(`Deus que preservas a vida mesmo em meio à violência
            estrutural, a mãe de Moisés não pôde escondê-lo para sempre —
            então o colocou numa cesta de junco e o confiou ao rio, o
            mesmo rio onde os meninos hebreus eram mortos por ordem do
            Faraó. Ela transformou o instrumento de morte em caminho de
            vida, através de fé e engenho. Ensina-me a confiar em ti
            mesmo quando as circunstâncias parecem apontar apenas para
            perda — tu podes fazer o mesmo rio que ameaça se tornar o
            caminho de resgate. Amém.`),
        },
        meditation: {
          prompt: t(`A mãe de Moisés não podia controlar o desfecho depois
            de colocar a cesta na água — sua fé foi agir com o que estava
            ao seu alcance e confiar o resto a Deus.`),
          questions: [
            'Existe uma situação na sua vida em que você fez tudo que podia e agora precisa, como a mãe de Moisés, confiar o resultado a Deus?',
            'Que "rio" — circunstância ameaçadora — você já viu Deus transformar em caminho de resgate?',
            'O que significaria, hoje, agir com fé e engenho dentro do seu controle, entregando o resto?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'De Longe, Observando o Que Aconteceria',
            text: t(`Senhor, enquanto a cesta seguia pelo rio, a irmã de
              Moisés ficou de longe observando com cuidado o que lhe
              aconteceria. Obrigado pelas pessoas atentas que colocas
              para velar por nós em silêncio. Faz de mim também alguém
              que cuida de perto. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 2:4, a providência de Deus agiu através da
              atenção discreta de uma irmã jovem. O cuidado divino
              muitas vezes usa olhos humanos atentos.`),
            questions: [
              'Quem você pode acompanhar com cuidado e oração discreta nesta semana?',
              'Que livramento na sua vida contou com a ajuda silenciosa de alguém?',
              'Como estar mais atento hoje a quem precisa de apoio?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Sacrifício Vivo',
          text: t(`Senhor, Paulo pede que apresentemos os nossos corpos
            como "sacrifício vivo, santo e agradável" — não um sacrifício
            que morre no altar, mas uma vida inteira oferecida em
            obediência contínua. "Não vos conformeis a este mundo, mas
            transformai-vos pela renovação da vossa mente." Reconheço
            quanto absorvo, sem perceber, os valores ao meu redor.
            Renova a minha mente para que eu discirna a tua vontade —
            boa, agradável e perfeita — em vez de simplesmente seguir o
            padrão que me cerca. Amém.`),
        },
        meditation: {
          prompt: t(`"Sacrifício vivo" é quase uma contradição em termos
            — sacrifícios morrem; este vive continuamente sendo oferecido,
            dia após dia, não numa única cerimônia.`),
          questions: [
            'Em que áreas você percebe que tem se conformado ao padrão do mundo ao seu redor sem perceber?',
            'O que significa, na prática, oferecer o corpo — não apenas pensamentos ou sentimentos — como sacrifício vivo?',
            'Que hábito de renovação da mente (leitura, oração, comunidade) tem sustentado essa transformação em você?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Pensar com Sobriedade',
            text: t(`Senhor, Paulo adverte em Romanos 12 que ninguém
              pense de si mesmo além do que convém, mas com moderação,
              segundo a medida da fé. Livra-me tanto da soberba quanto
              da falsa modéstia que me paralisa. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 12:3, a sobriedade cristã é enxergar a
              si mesmo com realismo humilde: nem maior do que os outros,
              nem inútil no corpo de Cristo.`),
            questions: [
              'Você tende mais a superestimar a sua importância ou a se diminuir demais?',
              'Como a medida da graça de Deus traz equilíbrio para a sua autoavaliação hoje?',
              'Que dom simples você pode usar com sobriedade nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Um Só Corpo, Muitos Membros',
          text: t(`Senhor, assim como o corpo tem muitos membros com
            funções diferentes, também nós, "embora muitos, somos um só
            corpo em Cristo." Tu deste a cada um dons diferentes — profecia,
            ministério, ensino, exortação, liberalidade, presidência,
            misericórdia — e nenhum é maior que o outro em valor. Livra-me
            da comparação que desvaloriza o meu próprio dom ou o de
            outros. Ajuda-me a exercer o que me foi dado com a medida de
            fé que recebi, sem inveja do que não recebi. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não hierarquiza os dons listados — profecia e
            liberalidade aparecem lado a lado, sem indicação de que um
            vale mais que o outro para o funcionamento do corpo.`),
          questions: [
            'Você já se sentiu inferior por seu dom parecer menos "espetacular" do que o de outra pessoa?',
            'Qual dos dons listados por Paulo você reconhece mais em si mesmo, e como o tem exercido?',
            'Como você pode valorizar, esta semana, o dom de alguém próximo que talvez seja subestimado por parecer discreto?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Exercitar a Misericórdia com Alegria',
            text: t(`Senhor, Paulo pede que quem exercita a misericórdia
              o faça "com alegria", e quem reparte, com liberalidade.
              Não deixes o meu serviço azedar pelo cansaço; renova o
              gozo de cuidar dos outros em ti. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 12:8, o modo como servimos importa tanto
              quanto o ato em si. A misericórdia feita com alegria
              consola duplamente quem a recebe.`),
            questions: [
              'Você tem servido ultimamente com alegria ou com peso nos ombros?',
              'O que ajudaria você a recuperar a leveza no cuidado com os outros?',
              'Que gesto generoso você pode fazer hoje com o coração alegre?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Se Não Fora o Senhor',
          text: t(`Senhor, o salmo declara: "Se não fora o Senhor, que
            esteve ao nosso lado... as águas nos teriam submergido." É um
            salmo de retrospecto — só se percebe plenamente o livramento
            depois de atravessá-lo. Olhando para trás na minha própria
            vida, reconheço momentos em que, se não fosses tu, eu teria
            sido tragado por circunstâncias que pareciam maiores do que
            eu conseguia suportar. Obrigado por teres estado ao meu lado
            nesses momentos, mesmo quando eu não percebia claramente na
            hora. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo é estruturado como testemunho comunitário —
            "ora diga Israel" — sugerindo que contar publicamente os
            livramentos de Deus fortalece a fé de toda a comunidade, não
            apenas a de quem foi salvo.`),
          questions: [
            'Existe um "se não fora o Senhor" na sua própria história que você raramente conta a outras pessoas?',
            'Como contar esse testemunho poderia fortalecer a fé de alguém que está passando por algo parecido agora?',
            'O que ajuda você a lembrar, no meio de uma dificuldade atual, dos livramentos passados?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Laço Se Quebrou e Nós Escapamos',
            text: t(`Senhor, o Salmo 124 celebra: "a nossa alma escapou,
              como um pássaro do laço dos passarinheiros; o laço
              quebrou-se, e nós escapamos." Obrigado pelas armadilhas
              das quais me livraste sem que eu sequer soubesse. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 124:7, a liberdade não vem da força do
              pássaro, mas do fato de Deus ter quebrado o laço. A nossa
              segurança está na graça que nos solta.`),
            questions: [
              'De que "laço" — hábito, medo ou situação — Deus já libertou você?',
              'Como celebrar hoje essa liberdade recebida sem voltar às antigas prisões?',
              'Pelo que você pode agradecer nesta sexta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Edificarei a Minha Igreja',
          text: t(`Senhor, esta semana caminhou da coragem discreta de
            duas parteiras à confissão pública de Pedro, do sacrifício
            vivo ao corpo com muitos membros. Tu disseste: "Sobre esta
            pedra edificarei a minha igreja, e as portas do hades não
            prevalecerão contra ela." Assim como preservaste Moisés numa
            cesta e um povo através de mulheres corajosas, continuas
            construindo algo maior através de gente comum, dons diversos e
            fidelidade discreta. Que eu seja, esta semana que começa,
            parte viva dessa construção. Amém.`),
        },
        meditation: {
          prompt: t(`Do Egito antigo à confissão de Pedro, o padrão da
            semana revela que Deus constrói seus propósitos através de
            gente comum agindo com coragem e fidelidade nos detalhes
            pequenos do cotidiano.`),
          questions: [
            'Qual dos episódios desta semana — as parteiras, Moisés na cesta, o sacrifício vivo, ou a confissão de Pedro — mais te desafiou pessoalmente?',
            'Como você quer viver, na prática, como "membro" ativo do corpo de Cristo na semana que começa?',
            'Que ato pequeno de fidelidade ou coragem você pode oferecer hoje, confiando que Deus constrói algo maior através dele?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Nosso Socorro Está no Nome do Senhor',
            text: t(`Senhor, fecho esta semana com a certeza do Salmo
              124: "o nosso socorro está no nome do Senhor, que fez o
              céu e a terra." Descanso hoje sob o cuidado de quem
              sustenta o universo inteiro. Amém.`),
          },
          meditation: {
            prompt: t(`O Salmo 124:8 lembra que o nosso ajudador não é
              limitado: é o Criador do céu e da terra.`),
            questions: [
              'Que situação da próxima semana você já pode entregar ao Criador hoje?',
              'O que você quer agradecer ao fechar esta semana?',
              'Como entrar no domingo em paz?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 17 — Êxodo 3:1-15 · Salmo 105:1-6, 23-26, 45b · Romanos 12:9-21 · Mateus 16:21-28
  17: [
    {
      default: {
        prayer: {
          title: 'Negue-se a Si Mesmo',
          text: t(`Senhor Jesus, quando anunciaste que precisarias sofrer,
            morrer e ressuscitar, Pedro te repreendeu — e tu respondeste
            com dureza: "Para trás de mim, Satanás." Logo depois
            ensinaste: "Se alguém quer vir após mim, negue-se a si mesmo,
            tome a sua cruz, e siga-me." A tentação de evitar sofrimento,
            de buscar um caminho mais fácil, não vem só de fora — às
            vezes vem disfarçada de cuidado, como veio de Pedro. Ajuda-me
            a discernir quando estou, com boas intenções, te afastando do
            caminho da cruz. Amém.`),
        },
        meditation: {
          prompt: t(`A repreensão mais dura de Jesus a um discípulo neste
            Evangelho vem logo depois da maior confissão de fé de Pedro
            (semana 12) — mostrando que confessar corretamente quem Jesus
            é não garante compreender corretamente o que ele veio fazer.`),
          questions: [
            'Você já tentou, com boa intenção, desviar alguém (ou a si mesmo) do caminho difícil que Deus estava pedindo?',
            '"Que aproveita ao homem se ganhar o mundo inteiro e perder a sua vida?" — o que você tem trocado pelo "mundo" que talvez custe mais do que vale?',
            'O que significaria, de forma concreta esta semana, "negar-se a si mesmo" numa decisão específica?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Que Aproveita Ganhar o Mundo?',
            text: t(`Senhor Jesus, perguntaste: "que aproveita ao homem
              ganhar o mundo inteiro e perder a sua alma?" Protege o meu
              coração da ilusão de trocar o eterno pelo aplauso rápido.
              Ensina-me a medir o valor real das minhas escolhas hoje.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 16:26, Jesus faz uma conta simples de
              lucro e prejuízo: nenhuma conquista visível compensa a
              perda da própria alma.`),
            questions: [
              'Que conquista ou aprovação você tem perseguido ultimamente que pode estar custando a sua paz interior?',
              'Como reordenar as suas prioridades neste domingo diante dessa pergunta de Jesus?',
              'O que vale realmente a pena guardar com zelo hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Tira os Sapatos dos Pés',
          text: t(`Senhor, Moisés viu uma sarça que ardia sem se consumir,
            e quando se aproximou por curiosidade, ouviu: "Tira os
            sapatos dos pés; porque o lugar em que tu estás é terra
            santa." O encontro começou com um gesto simples de reverência
            antes de qualquer missão ser revelada. Tantas vezes corro
            direto para o "o que fazer" sem parar primeiro diante da tua
            santidade. Ensina-me a tirar os sapatos — a desacelerar, a
            reverenciar — antes de pedir direção ou missão. Amém.`),
        },
        meditation: {
          prompt: t(`Moisés precisou primeiro se virar para "ver" a sarça
            antes de Deus falar com ele — a atenção contemplativa
            precedeu a revelação da missão.`),
          questions: [
            'Você costuma correr para "resolver" ou "fazer" antes de parar diante de Deus com reverência?',
            'Que "sarça ardente" — sinal comum tornado extraordinário — você pode estar passando sem perceber por pressa?',
            'O que significaria, na sua rotina de oração, "tirar os sapatos" antes de pedir algo a Deus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Tenho Visto a Aflição do Meu Povo',
            text: t(`Senhor, na sarça ardente disseste a Moisés: "tenho
              visto atentamente a aflição do meu povo... e conheço as
              suas dores." Obrigado porque não és um Deus indiferente à
              nossa dor; tu vês, ouves e desces para livrar. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 3:7-8, Deus conhece as dores do seu povo
              antes mesmo de Moisés abrir a boca. O cuidado divino
              antecede a nossa oração.`),
            questions: [
              'Em que dor atual você precisa lembrar que Deus já "viu atentamente" o que você passa?',
              'Como saber que Deus conhece as suas dores muda a sua segunda-feira?',
              'Quem ao seu redor precisa de um ouvido atento hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Quem Sou Eu, Para Que Vá?',
          text: t(`Deus que te revelas como "EU SOU O QUE SOU", chamaste
            Moisés para libertar um povo inteiro, e a primeira reação dele
            foi insegurança: "Quem sou eu, para que vá a Faraó?" Tu não
            negaste a pequenez dele; apenas prometeste: "Certamente eu
            serei contigo." A missão nunca dependeu da suficiência de
            Moisés, mas da tua presença com ele. Quando eu disser "quem
            sou eu" diante de um chamado que parece grande demais,
            lembra-me que a pergunta certa não é sobre minha capacidade,
            mas sobre a tua companhia. Amém.`),
        },
        meditation: {
          prompt: t(`Deus nunca responde diretamente à objeção "quem sou
            eu" — ele simplesmente promete presença, como se essa fosse a
            única credencial necessária.`),
          questions: [
            'Qual chamado ou responsabilidade você tem evitado dizendo, como Moisés, "quem sou eu para isso"?',
            'O que mudaria se a sua pergunta central deixasse de ser "sou capaz?" e passasse a ser "ele estará comigo?"',
            'Como o nome de Deus — "EU SOU" — muda a forma como você encara suas próprias limitações?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'EU SOU O QUE SOU',
            text: t(`Senhor, ao revelar o teu nome como "EU SOU O QUE SOU",
              mostraste que não dependes de ninguém e permaneces fiel em
              todo tempo. Descanso hoje na tua suficiência eterna, que
              não oscila como o meu humor. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 3:14, o nome de Deus afirma a sua
              presença constante e fiel: ele é o que sempre foi e sempre
              será para o seu povo.`),
            questions: [
              'Que insegurança sua diminui quando você lembra que Deus é imutável?',
              'Você tem tentado encaixar Deus nos seus planos ou se render ao "EU SOU"?',
              'Como confiar hoje na fidelidade constante do Senhor?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Enviou Moisés, Seu Servo',
          text: t(`Senhor, o salmo celebra em retrospecto o que Moisés
            viveu com tanta insegurança no momento: "Enviou Moisés, seu
            servo, e Arão, a quem escolhera." O que parecia incerto na
            hora do chamado tornou-se, com o tempo, motivo de louvor
            para gerações. Ajuda-me a confiar que os chamados que hoje
            me parecem confusos ou assustadores podem, um dia, ser
            contados como parte da tua fidelidade — não apesar da minha
            insegurança inicial, mas através dela. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo transforma um momento de crise e dúvida (o
            chamado relutante de Moisés) em motivo de celebração —
            o tempo revela o que a ansiedade do momento não permitia ver.`),
          questions: [
            'Existe algum chamado passado, hoje motivo de gratidão, que na época parecia assustador ou incerto?',
            'Como isso muda a forma como você encara uma incerteza atual?',
            'O que você gostaria de poder, no futuro, "cantar" sobre a fidelidade de Deus na situação que vive agora?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Alegres na Esperança, Perseverantes na Oração',
            text: t(`Senhor, Paulo resume o ritmo do discípulo em Romanos
              12: "alegrai-vos na esperança, sede pacientes na
              tribulação, perseverai na oração." Sustenta em mim esses
              três movimentos hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 12:12, a esperança acende a alegria, a
              tribulação treina a paciência e a oração sustenta as duas
              coisas.`),
            questions: [
              'Qual desses três — alegria na esperança, paciência na tribulação ou perseverança na oração — está mais fraco em você hoje?',
              'Como dar um passo simples para fortalecer essa área nesta quarta-feira?',
              'Pelo que você pode se alegrar na esperança hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Amor Seja Não Fingido',
          text: t(`Senhor, Paulo pede: "O amor seja não fingido... alegrai-vos
            com os que se alegram; chorai com os que choram." São
            instruções concretas, não sentimentos vagos: hospitalidade,
            perseverança na oração, cuidado com os que sofrem. Examina a
            qualidade do meu amor — se é genuíno ou apenas performático,
            se acompanha as pessoas na alegria e na dor de verdade ou
            apenas de longe. Forma em mim um amor que se manifesta em
            ações concretas, como as que Paulo descreve. Amém.`),
        },
        meditation: {
          prompt: t(`A lista de Paulo alterna virtudes internas
            (amor não fingido, alegria na esperança) com ações externas
            (hospitalidade, choro com quem chora) — sugerindo que o amor
            genuíno sempre se traduz em prática visível.`),
          questions: [
            'Das instruções de Paulo nesta passagem, qual você pratica com mais naturalidade, e qual exige mais esforço de você?',
            '"Chorar com os que choram" é, às vezes, mais difícil que "alegrar-se com os que se alegram". Por quê, na sua experiência?',
            'Quem, esta semana, precisa que você pratique hospitalidade ou perseverança na oração por eles?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Se Possível, Tende Paz com Todos',
            text: t(`Senhor, Paulo escreve com realismo: "se for possível,
              quanto estiver em vós, tende paz com todos os homens."
              Dá-me sabedoria para fazer a minha parte na paz sem
              carregar culpa pelo que não depende de mim. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 12:18, a Escritura é realista: nem
              sempre a paz é possível dos dois lados, mas a nossa parte
              deve estar sempre limpa diante de Deus.`),
            questions: [
              'Em que relação difícil você precisa fazer a sua parte pela paz hoje?',
              'Onde você tem carregado peso por reações que não estão sob o seu controle?',
              'Como responder com mansidão nesta quinta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Vence o Mal com o Bem',
          text: t(`Senhor, Paulo instrui: "A ninguém torneis mal por mal...
            não vos vingueis a vós mesmos, mas dai lugar à ira de Deus."
            E conclui: "Não te deixes vencer do mal, mas vence o mal com
            o bem." É contraintuitivo — o instinto normal é retribuir na
            mesma moeda. Ajuda-me, diante de quem me ofende ou me trata
            injustamente, a resistir ao impulso de retaliar e escolher,
            em vez disso, o bem — não por fraqueza, mas por confiança de
            que a vingança te pertence, não a mim. Amém.`),
        },
        meditation: {
          prompt: t(`"Dar lugar à ira de Deus" não é passividade — é
            confiar a justiça a quem realmente pode julgar com perfeição,
            liberando quem foi ofendido do peso de ser também juiz e
            executor.`),
          questions: [
            'Existe alguém contra quem você guarda o desejo de retaliação, ainda que discreta?',
            'O que significaria, na prática, "dar lugar à ira de Deus" nessa situação específica, em vez de resolver por conta própria?',
            'Como "vencer o mal com o bem" poderia mudar concretamente uma relação difícil que você vive agora?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Fogo Que Não Consome a Sarça',
            text: t(`Senhor, o anjo apareceu em chama de fogo no meio da
              sarça, e a sarça ardia sem se consumir. A tua santidade
              purifica sem destruir quem se aproxima com reverência.
              Renova o teu fogo manso em mim hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 3:2, o fogo de Deus não devorou o arbusto
              frágil. Quando Deus habita em nós, a sua presença fortalece
              a nossa fragilidade em vez de esmagá-la.`),
            questions: [
              'Você tem medo de se aproximar da santidade de Deus ou confia na sua graça?',
              'Como manter o coração aceso nesta sexta-feira sem se esgotar?',
              'Pelo que você pode agradecer ao Senhor hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Terra Santa, Cruz, Bem',
          text: t(`Senhor, esta semana começou com sapatos tirados diante
            de uma sarça ardente e terminou com o convite a vencer o mal
            com o bem. No meio, a insegurança de Moisés transformada em
            motivo de louvor, e o chamado a negar-se a si mesmo para
            seguir a ti. O fio que une tudo: tu chamas gente insegura para
            missões grandes, e prometes apenas — mas suficientemente —
            a tua presença. Que eu leve essa certeza para a semana que
            começa. Amém.`),
        },
        meditation: {
          prompt: t(`Do "quem sou eu" de Moisés ao "negue-se a si mesmo"
            de Jesus, o tema comum da semana é a renúncia ao controle —
            seja da própria insuficiência, seja da própria vida — em
            favor da confiança em Deus.`),
          questions: [
            'Qual dos textos desta semana mais confrontou sua tendência a querer controlar ou evitar o desconforto — a sarça, o chamado de Moisés, ou a cruz de Jesus?',
            'Onde você precisa, nesta semana que começa, "vencer o mal com o bem" de forma concreta?',
            'Como você quer carregar a promessa "certamente eu serei contigo" para o próximo desafio que enfrentar?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Retribuirá Segundo as Suas Obras',
            text: t(`Senhor Jesus, prometeste que o Filho do Homem virá na
              glória do Pai e retribuirá a cada um segundo as suas obras.
              Nenhum gesto fiel feito em secreto passa despercebido aos
              teus olhos. Descanso nisso hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 16:27, a certeza da volta de Cristo dá
              valor eterno até às pequenas escolhas fiéis que ninguém
              aplaude.`),
            questions: [
              'Que gesto discreto de fidelidade desta semana você entrega com alegria ao Pai?',
              'O que você quer agradecer ao fechar esta semana?',
              'Como entrar no domingo em paz?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 18 — Êxodo 12:1-14 · Salmo 149 · Romanos 13:8-14 · Mateus 18:15-20
  18: [
    {
      default: {
        prayer: {
          title: 'Dois ou Três Reunidos',
          text: t(`Senhor Jesus, prometeste: "Onde se acham dois ou três
            reunidos em meu nome, aí estou eu no meio deles." A tua
            presença não exige multidões nem estruturas grandiosas —
            basta comunhão genuína em teu nome. Isso muda a forma como
            vejo os pequenos encontros da minha semana: uma conversa
            sincera, uma oração compartilhada, um momento simples de
            comunhão. Ajuda-me a valorizar esses espaços pequenos como
            lugares reais da tua presença, não apenas como preparação
            para algo "maior". Amém.`),
        },
        meditation: {
          prompt: t(`Esta promessa aparece logo após instruções sobre
            resolver conflitos entre irmãos — sugerindo que a presença de
            Cristo se manifesta tanto na reconciliação difícil quanto na
            comunhão fácil.`),
          questions: [
            'Você tende a valorizar mais os grandes encontros religiosos do que os pequenos momentos de comunhão genuína? Por quê?',
            'Existe um conflito não resolvido em que aplicar o processo que Jesus ensina (conversa direta, depois testemunhas, depois comunidade) poderia ajudar?',
            'Como você pode buscar, esta semana, um momento simples de "dois ou três reunidos" em nome de Cristo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ganhaste o Teu Irmão',
            text: t(`Senhor Jesus, ao ensinar sobre conflitos, disseste
              que o alvo da conversa sincera é: "ganhaste o teu irmão."
              Livra-me de querer apenas provar que tenho razão e dá-me
              mansidão para buscar a restauração de quem amo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 18:15, a correção fraterna começa em
              particular e tem um único objetivo: não humilhar o outro,
              mas trazê-lo de volta para a comunhão.`),
            questions: [
              'Nas suas conversas difíceis, você busca mais vencer o argumento ou ganhar o irmão?',
              'Há alguém com quem você precisa conversar em particular com mansidão esta semana?',
              'Como orar hoje pela paz na sua comunidade?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Sangue Vos Será por Sinal',
          text: t(`Senhor, na instituição da Páscoa, ordenaste que o
            sangue do cordeiro fosse posto nos umbrais das portas — não
            como ritual vazio, mas como sinal que separava a vida da
            morte naquela noite. "Vendo eu o sangue, passarei." Reconheço
            que também dependo de um sinal de sangue — não mais de um
            cordeiro pascal, mas do próprio Cristo, o Cordeiro que se
            entregou por mim. Que eu nunca trate essa proteção como
            garantida ou automática, mas sempre como dom que exige
            gratidão e resposta. Amém.`),
        },
        meditation: {
          prompt: t(`O cordeiro precisava ser "sem defeito" e sua morte
            precisava ser marcada visivelmente — a salvação naquela noite
            não era genérica, mas específica a cada casa que obedecesse à
            instrução.`),
          questions: [
            'Você vive consciente de que a sua salvação teve um custo real — o sangue de Cristo — ou já se acostumou a ela como algo automático?',
            'O que significa, para você, marcar visivelmente sua vida como pertencente a Cristo, como o sangue marcava os umbrais?',
            'Como essa Páscoa antiga ilumina o significado da comunhão ou ceia que você participa hoje?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Este Dia Vos Será por Memorial',
            text: t(`Senhor, ordenaste em Êxodo 12 que aquele dia fosse
              guardado "por memorial" de geração em geração. Não deixes
              que o meu coração esqueça os livramentos que já recebi das
              tuas mãos. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 12:14, a memória agradecida protege a fé
              contra a ingratidão. Lembrar do que Deus fez fortalece a
              confiança para o que ainda está por vir.`),
            questions: [
              'Que livramento passado de Deus você precisa trazer à memória hoje?',
              'Como você costuma celebrar e lembrar a fidelidade de Deus na sua casa?',
              'Pelo que você pode agradecer nesta segunda-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Comereis Apressadamente',
          text: t(`Senhor, a primeira Páscoa foi comida "apressadamente"
            — lombos cingidos, sapatos nos pés, cajado na mão, prontos
            para partir a qualquer momento. Não era refeição de
            conforto e demora, mas de prontidão para obedecer ao teu
            chamado de libertação. Examina a minha própria disposição:
            estou instalado demais, confortável demais, para responder
            rapidamente quando tu chamas? Ensina-me a viver com os
            lombos cingidos — pronto para agir, não acomodado na
            rotina. Amém.`),
        },
        meditation: {
          prompt: t(`A postura de prontidão exigida na primeira Páscoa
            — comer de pé, vestido para viagem — contrasta com a
            tendência humana de se instalar e resistir à mudança, mesmo
            quando ela é libertação.`),
          questions: [
            'Existe alguma área da sua vida em que você está "instalado demais" para responder rapidamente a um chamado de Deus?',
            'O que significaria, na prática, viver com "os lombos cingidos" espiritualmente — pronto para agir quando chamado?',
            'Que mudança você tem adiado por conforto, mesmo sabendo que pode ser um chamado de Deus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Princípio dos Meses',
            text: t(`Senhor, ao instituir a Páscoa, disseste: "este mesmo
              mês vos será o princípio dos meses." A tua graça não
              apenas perdoa o passado; ela inaugura um tempo novo.
              Recomeça hoje o que parecia travado em mim. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 12:2, Deus muda o calendário do povo: a
              história passa a ser contada a partir da libertação. Em
              Cristo, sempre há possibilidade de recomeço.`),
            questions: [
              'Em que área você precisa aceitar que Deus pode inaugurar um tempo novo hoje?',
              'Que peso do passado você ainda carrega como se não pudesse recomeçar?',
              'Como dar um passo novo nesta terça-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Cantai ao Senhor um Cântico Novo',
          text: t(`Senhor, o salmo convida: "Cantai ao Senhor um cântico
            novo... Louvem-lhe o nome com danças." O louvor aqui não é
            contido nem formal — é corporal, alegre, expressivo. "O
            Senhor se agrada do seu povo." Tantas vezes reduzo minha
            adoração a hábito silencioso e controlado. Liberta-me para
            louvar com todo o corpo e toda a alegria genuína, sem medo
            de exagerar na expressão da minha gratidão por quem tu és.
            Amém.`),
        },
        meditation: {
          prompt: t(`O salmo associa louvor a dança, adufe e harpa — uma
            adoração plenamente física e comunitária, distante de
            qualquer ideia de fé apenas interior e contida.`),
          questions: [
            'A sua adoração tende a ser mais contida ou mais expressiva? O que influenciou esse padrão?',
            'O que significaria, para você, louvar a Deus com "cântico novo" — não repetindo apenas os mesmos hábitos, mas com genuína novidade e alegria?',
            'Existe alguma forma de expressão de adoração que você evita por vergonha, mas que poderia experimentar?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Senhor Se Agrada do Seu Povo',
            text: t(`Senhor, o Salmo 149 declara que "o Senhor se agrada
              do seu povo; ele adornará os mansos com a salvação." Não
              me toleras à força; tu tens prazer em cuidar dos teus.
              Descanso hoje nesse teu olhar bondoso. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 149:4, saber que Deus se agrada do seu
              povo cura a religiosidade ansiosa que tenta comprar
              aceitação.`),
            questions: [
              'Você costuma imaginar Deus satisfeito com você em Cristo ou sempre exigente?',
              'Como a certeza do agrado de Deus muda a sua disposição nesta quarta-feira?',
              'Pelo que você pode louvar a Deus hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Amor É o Cumprimento da Lei',
          text: t(`Senhor, Paulo resume toda a lei numa só palavra:
            "Amarás ao teu próximo como a ti mesmo... o amor é o
            cumprimento da lei." Não é substituição do mandamento por
            sentimento vago, mas cumprimento profundo — quem ama de
            verdade já não mata, não furta, não cobiça. Ajuda-me a não
            ver a ética cristã como lista de regras a cumprir, mas como
            fruto natural de um amor genuíno pelo próximo. Que o amor
            preceda a obediência, não o contrário. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não elimina os mandamentos específicos —
            ele mostra que todos eles já estavam contidos, desde o
            início, num único princípio: amar o próximo.`),
          questions: [
            'Você tende a viver a ética cristã mais como lista de regras a seguir ou como expressão natural de amor?',
            'Existe algum mandamento específico que faria mais sentido para você se compreendido como expressão de amor, e não como restrição arbitrária?',
            'Quem é o "próximo" que você mais precisa amar concretamente esta semana?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Única Dívida É o Amor',
            text: t(`Senhor, Paulo escreve: "a ninguém devais coisa
              alguma, a não ser o amor com que vos ameis uns aos
              outros." Que essa seja a única conta que nunca dou por
              encerrada na minha vida. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 13:8, toda dívida comum se quita, mas o
              amor é uma dívida permanente e alegre que nunca termina
              de ser paga.`),
            questions: [
              'Com quem você tem economizado amor ou paciência esta semana?',
              'Que gesto simples de cuidado você pode praticar hoje sem esperar retorno?',
              'Como amar de forma concreta nesta quinta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Vesti-vos do Senhor Jesus Cristo',
          text: t(`Senhor, Paulo escreve: "A noite é passada, e o dia é
            chegado; dispamo-nos das obras das trevas, e vistamo-nos das
            armas da luz... revesti-vos do Senhor Jesus Cristo." A imagem
            é de troca de roupa — despir hábitos antigos, vestir uma nova
            identidade. Reconheço padrões antigos que ainda visto por
            hábito, mesmo sabendo que já não me servem. Ajuda-me, hoje,
            a trocar de roupa espiritualmente — despindo o que pertence à
            noite, vestindo-me de ti. Amém.`),
        },
        meditation: {
          prompt: t(`"Vestir-se de Cristo" era linguagem batismal na
            igreja primitiva — uma troca de identidade completa, não
            apenas melhoria de comportamento superficial.`),
          questions: [
            'Que "roupa antiga" — hábito ou padrão de pensamento — você continua vestindo por costume, mesmo sabendo que já não combina com quem você é em Cristo?',
            'O que significaria, na prática hoje, "vestir-se do Senhor Jesus Cristo" numa situação específica que você vai enfrentar?',
            'Paulo fala de urgência — "o dia é chegado". Isso muda a sua disposição para essa troca, ou você prefere adiar?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Já É Hora de Despertar do Sono',
            text: t(`Senhor, Paulo lembra que "a nossa salvação está
              agora mais perto de nós do que quando aceitamos a fé."
              Desperta-me da sonolência espiritual para viver cada dia
              com sobriedade e esperança. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 13:11, o tempo não é motivo de pânico,
              mas de despertar: cada dia nos aproxima do encontro final
              com Cristo.`),
            questions: [
              'Em que área você sente que tem "cochilado" espiritualmente?',
              'O que ajudaria você a viver esta sexta-feira com mais atenção e propósito?',
              'Que atitude das trevas você precisa deixar de lado hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Prontos, Vestidos de Cristo',
          text: t(`Senhor, esta semana trouxe o sangue do cordeiro como
            sinal de proteção, a prontidão de quem come apressadamente
            antes da libertação, o louvor com dança, e o amor como
            cumprimento de toda a lei. Termino pedindo: que eu viva esta
            próxima semana com os lombos cingidos, vestido de ti, pronto
            para responder ao teu chamado — e que, onde dois ou três se
            reunirem em teu nome, eu esteja lá, confiante da tua
            presença. Amém.`),
        },
        meditation: {
          prompt: t(`Do cordeiro pascal ao chamado a "vestir-se de
            Cristo", a semana conectou dois tipos de prontidão: a
            prontidão física de sair do Egito e a prontidão espiritual de
            viver o dia que já chegou.`),
          questions: [
            'Qual imagem desta semana — o sangue nos umbrais, a refeição apressada, ou vestir-se de Cristo — mais representa onde você está espiritualmente agora?',
            'O que você precisa "despir" antes de entrar na semana que vem?',
            'Como você quer que a presença de Cristo — "onde dois ou três se reúnem" — marque seus próximos dias?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Se Dois de Vós Concordarem na Terra',
            text: t(`Senhor Jesus, prometeste que se dois de nós
              concordarem na terra acerca de qualquer coisa que pedirem,
              isso lhes será feito pelo Pai. Ensina-me a orar em acordo
              com os meus irmãos ao fechar esta semana. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 18:19, a oração comunitária tem uma
              força particular porque reflete a unidade do corpo de
              Cristo.`),
            questions: [
              'Com quem você pode orar em concordância neste fim de semana?',
              'O que você quer agradecer ao Senhor ao encerrar esta semana?',
              'Como entrar no domingo em paz e comunhão?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 19 — Êxodo 14:19-31 · Salmo 114 · Romanos 14:1-12 · Mateus 18:21-35
  19: [
    {
      default: {
        prayer: {
          title: 'Até Setenta Vezes Sete',
          text: t(`Senhor Jesus, Pedro perguntou até quantas vezes deveria
            perdoar — sugerindo sete, um número já generoso — e ouviu:
            "até setenta vezes sete." Não é aritmética a ser calculada,
            mas indicação de que o perdão cristão não tem teto. A
            parábola que se segue mostra um servo perdoado de uma dívida
            impagável que se recusa a perdoar uma dívida pequena a outro.
            Examina em mim essa mesma inconsistência: recebo de ti
            perdão imenso e, às vezes, sou avaro em perdoar ofensas bem
            menores. Amém.`),
        },
        meditation: {
          prompt: t(`A desproporção na parábola é intencional: dez mil
            talentos era uma soma impagável para um servo comum, enquanto
            cem denários era uma dívida modesta — a comparação expõe a
            incoerência de quem recebe muito e perdoa pouco.`),
          questions: [
            'Existe alguém a quem você tem dificuldade de perdoar por uma ofensa que, comparada ao que Deus já te perdoou, é relativamente pequena?',
            'Você tende a contar quantas vezes já perdoou alguém, como se houvesse um limite justo?',
            'O que ajudaria você a lembrar, no momento de decidir perdoar, do tamanho da dívida que você mesmo já teve perdoada?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Perdoai de Todo o Coração',
            text: t(`Senhor Jesus, ao encerrar a parábola, advertiste que
              devemos perdoar "de todo o coração" cada um ao seu irmão.
              Não me deixes oferecer um perdão apenas educado por fora
              enquanto guardo ressentimento por dentro. Cura a minha
              memória. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 18:35, o perdão cristão não é só uma
              trégua diplomática; é uma entrega real da mágoa diante de
              Deus.`),
            questions: [
              'Há alguém que você diz ter perdoado, mas ainda evita ou cobra por dentro?',
              'O que significa hoje entregar essa dívida nas mãos de Deus de todo o coração?',
              'Como começar este domingo com a alma mais leve?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Entre os Dois Campos',
          text: t(`Senhor, na noite antes da travessia do Mar Vermelho, a
            coluna de nuvem se colocou entre o exército egípcio e o povo
            de Israel — trevas para um lado, luz para o outro, protegendo
            sem que ninguém precisasse lutar ainda. Há momentos em que eu
            quero agir, resolver, atacar o problema imediatamente, quando
            na verdade tu já estás me protegendo em silêncio, esperando o
            tempo certo. Ensina-me a reconhecer quando devo esperar,
            confiando na tua proteção invisível antes de agir. Amém.`),
        },
        meditation: {
          prompt: t(`A nuvem não eliminou o perigo — os egípcios ainda
            estavam ali, perseguindo — mas criou espaço e tempo de
            proteção antes da libertação final se completar.`),
          questions: [
            'Existe uma situação de perigo ou ameaça em sua vida em que você pode estar sendo protegido de forma que ainda não percebe claramente?',
            'Você tende a agir por impaciência quando, na verdade, o momento pede espera confiante?',
            'Como você reconheceria, hoje, uma "coluna de nuvem" — proteção discreta de Deus — na sua própria situação?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Viu Israel a Grande Mão do Senhor',
            text: t(`Senhor, depois da travessia, "viu Israel a grande mão
              que o Senhor mostrara contra os egípcios; e o povo temeu ao
              Senhor, e creu no Senhor." Abre os meus olhos para
              reconhecer a tua mão fiel na minha história. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 14:31, a fé e o temor reverente nascem
              quando o povo olha para trás e enxerga o que Deus fez.`),
            questions: [
              'Onde você consegue enxergar a "grande mão" de Deus agindo na sua história recente?',
              'Como lembrar disso fortalece a sua confiança nesta segunda-feira?',
              'Pelo que você pode agradecer hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Terra Seca no Meio do Mar',
          text: t(`Deus que abres caminho onde parecia impossível, o mar
            se dividiu, e o povo atravessou em terra seca — depois as
            águas voltaram e a ameaça que os perseguia foi encerrada de
            vez. Não foi alívio parcial; foi libertação completa e
            definitiva. Quando enfrento obstáculos que parecem tão
            intransponíveis quanto um mar, ajuda-me a lembrar que tu já
            abriste caminhos impossíveis antes, e que a libertação que
            ofereces não é meio-termo, mas plena. Amém.`),
        },
        meditation: {
          prompt: t(`O relato enfatiza que "não ficou nem sequer um
            deles" — a ameaça egípcia não foi apenas afastada, mas
            eliminada; a libertação bíblica costuma ser descrita como
            definitiva, não parcial.`),
          questions: [
            'Que "mar" você enfrenta hoje que parece intransponível pelas suas próprias forças?',
            'Você já viveu, no passado, uma libertação de Deus que foi completa, não apenas parcial? Como isso fortalece sua fé agora?',
            'O que mudaria se você esperasse de Deus libertação definitiva, e não apenas alívio temporário, na dificuldade atual?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Da Rocha Dura Tirou Fontes de Água',
            text: t(`Senhor, o Salmo 114 lembra que tu transformaste "o
              rochedo em tanque de águas, e o seixo em manancial." Onde
              tudo parece duro e seco, tu podes fazer brotar vida nova
              hoje. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 114:8, a dureza da pedra não impede Deus
              de saciar o seu povo. Nada é duro demais para a graça
              divina.`),
            questions: [
              'Que coração duro ou situação rígida você precisa entregar a Deus hoje?',
              'Onde você precisa de água fresca para a alma nesta terça-feira?',
              'Como confiar mais no poder criador de Deus?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Os Montes Saltaram',
          text: t(`Senhor, o salmo descreve a criação inteira reagindo à
            tua presença: "o mar viu isto, e fugiu... os montes saltaram
            como carneiros." A imagem poética capta algo real: quando tu
            te manifestas, até o que parece mais fixo e imutável — montanhas,
            mares — responde. "Treme, ó terra, na presença do Senhor."
            Que eu não trate a tua presença como rotina previsível, mas
            como algo diante do qual até a criação reage com espanto e
            reverência. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo usa personificação exagerada — mares que
            fogem, montanhas que saltam — para comunicar algo que a
            linguagem literal não consegue: o tamanho real da presença de
            Deus.`),
          questions: [
            'Sua reverência diante de Deus tem diminuído com a familiaridade da rotina espiritual?',
            'O que ajudaria você a recuperar o assombro genuíno diante da presença de Deus, como a imagem poética do salmo sugere?',
            'Que "monte" da sua vida — algo que parecia imóvel e permanente — você já viu Deus mover?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Quer Vivamos, Quer Morramos, Somos do Senhor',
            text: t(`Senhor, Paulo afirma em Romanos 14 que nenhum de nós
              vive para si mesmo, nem morre para si mesmo: "quer vivamos,
              quer morramos, somos do Senhor." Descanso nessa pertença
              que dá sentido a todos os meus dias. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 14:7-8, pertencer a Cristo transforma
              toda a existência — na saúde ou na fragilidade, estamos
              nas mãos do mesmo Senhor.`),
            questions: [
              'O que muda na sua quarta-feira lembrar que você pertence ao Senhor?',
              'Em que área você ainda tenta viver "só para si mesmo"?',
              'Como essa pertença traz segurança diante das incertezas?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Cada Um Dará Conta de Si',
          text: t(`Senhor, Paulo pede que não julguemos o servo alheio em
            questões de consciência: "Para seu próprio senhor ele está em
            pé ou cai... cada um esteja inteiramente convicto em sua
            própria mente." É fácil gastar energia julgando as escolhas
            espirituais de outros em áreas que não são centrais à fé,
            esquecendo que "todos havemos de comparecer ante o tribunal
            de Deus" — cada um prestando conta da própria vida, não da
            alheia. Livra-me do hábito de julgar o que não me compete.
            Amém.`),
        },
        meditation: {
          prompt: t(`Paulo trata aqui de disputas sobre alimentação e
            dias sagrados — questões secundárias sobre as quais cristãos
            sinceros discordavam — insistindo que a unidade não exige
            uniformidade em tudo.`),
          questions: [
            'Existe alguma área de consciência (não de moral clara, mas de convicção pessoal) em que você tem julgado outros cristãos por pensarem diferente?',
            'Você vive mais preocupado em prestar conta da sua própria vida a Deus, ou em avaliar a vida alheia?',
            'O que ajudaria você a distinguir entre questões centrais da fé, onde o discernimento é necessário, e questões secundárias, onde cabe liberdade?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Acolhei o Que É Fraco na Fé',
            text: t(`Senhor, Paulo instrui: "acolhei o que é fraco na fé,
              mas não para condenar as suas dúvidas." Dá-me paciência e
              ternura com quem ainda está crescendo, assim como tu tens
              paciência comigo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 14:1, o acolhimento precede a discussão.
              Quem é forte na fé usa a sua força para carregar o outro,
              não para vencer debates.`),
            questions: [
              'Você tem sido paciente com as dúvidas e ritmos de quem está perto de você?',
              'Quem hoje precisa de acolhimento simples da sua parte sem sermão?',
              'Como praticar essa mansidão nesta quinta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Movido de Compaixão',
          text: t(`Senhor, na parábola, o senhor perdoou a dívida do
            servo porque foi "movido de compaixão" — não por cálculo,
            nem por obrigação, mas por um sentimento genuíno diante da
            súplica dele. É assim que tu me perdoas: não porque eu
            mereço ou porque calculaste que valia a pena, mas por
            compaixão real. Ajuda-me a deixar que essa compaixão que
            recebi transborde para as pessoas que me devem — literal ou
            figuradamente — algo que eu poderia exigir, mas escolho
            perdoar. Amém.`),
        },
        meditation: {
          prompt: t(`A compaixão do senhor na parábola precede qualquer
            garantia de que o servo mudaria de comportamento — ele
            perdoou antes de saber se a graça seria bem usada.`),
          questions: [
            'Você já experimentou perdão genuíno, movido por compaixão, e não por mérito seu? Como isso mudou você?',
            'Existe alguém a quem você poderia perdoar hoje, não porque essa pessoa "merece", mas porque a compaixão pede isso de você?',
            'O que impede você, na prática, de deixar a compaixão recebida transbordar para outra pessoa?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Moisés Estendeu a Mão Sobre o Mar',
            text: t(`Senhor, quando tudo parecia fechado, Moisés estendeu
              a mão sobre o mar, e tu fizeste soprar o vento forte toda
              a noite. Dá-me obediência simples para dar o passo que me
              cabe, confiando que o vento é teu. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 14:21, Moisés não tinha poder para abrir
              o mar, mas estendeu a mão como Deus ordenou. A nossa parte
              é a obediência simples; o milagre é obra do Senhor.`),
            questions: [
              'Qual é o passo simples que cabe a você dar hoje, deixando o resultado com Deus?',
              'O que você precisa parar de tentar controlar nesta sexta-feira?',
              'Pelo que você pode agradecer hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Terra Seca, Perdão Sem Limite',
          text: t(`Senhor, esta semana atravessou um mar dividido em
            terra seca e chegou a um perdão sem limite numérico. No meio,
            o convite a não julgar o servo alheio e a lembrança de que
            toda libertação real, como a do Egito, é completa, não
            parcial. Termino pedindo: que a mesma compaixão que abriu um
            caminho impossível no mar seja a compaixão que me leva a
            perdoar sem calcular limites. Amém.`),
        },
        meditation: {
          prompt: t(`A travessia do mar e o perdão "setenta vezes sete"
            compartilham uma mesma lógica: Deus não faz as coisas pela
            metade — nem a libertação, nem a graça, têm limite calculado.`),
          questions: [
            'Qual dos temas desta semana — a travessia impossível, o perdão sem limite, ou não julgar o próximo — mais desafiou você pessoalmente?',
            'Existe algum "mar" ou alguma dívida de perdão que você está pedindo a Deus para atravessar ou resolver definitivamente?',
            'Como você quer entrar na próxima semana carregando a certeza de que a graça de Deus não é calculada, mas plena?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Todo Joelho Se Dobrará',
            text: t(`Senhor, fecho esta semana diante da certeza de Romanos
              14: "a mim se dobrará todo joelho, e toda língua confessará
              a Deus." Adoro-te com reverência e descanso na tua
              soberania antes do domingo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 14:11, toda a história humana converge
              para a adoração ao Senhor. Descansar nisso acalma o coração
              no fim da semana.`),
            questions: [
              'O que você quer agradecer ao Senhor ao encerrar esta semana?',
              'Que preocupação você pode entregar diante do trono de Deus hoje?',
              'Como entrar no domingo em paz?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 21 — Êxodo 17:1-7 · Salmo 78:1-4, 12-16 · Filipenses 2:1-13 · Mateus 21:23-32
  21: [
    {
      default: {
        prayer: {
          title: 'Tende o Mesmo Sentimento de Cristo',
          text: t(`Senhor Jesus, Paulo pede que tenhamos "aquele
            sentimento que houve também em Cristo Jesus" — que, sendo
            igual a Deus, "esvaziou-se a si mesmo, tomando a forma de
            servo... humilhou-se a si mesmo, tornando-se obediente até a
            morte." A humildade não te diminuiu; foi seguida pela
            exaltação. Ajuda-me a soltar a necessidade de me afirmar, de
            defender status, de provar valor — confiando que a humildade,
            como a tua, não é perda, mas o próprio caminho da glória.
            Amém.`),
        },
        meditation: {
          prompt: t(`O hino de Filipenses descreve um movimento de descida
            e depois exaltação — Cristo não permaneceu esvaziado; a
            humilhação foi caminho, não destino final.`),
          questions: [
            'Onde você tem resistido a "esvaziar-se" — abrir mão de status, razão ou controle — por medo de perder algo importante?',
            'Você acredita, de verdade, que a humildade é caminho para algo maior, ou a trata como fraqueza a evitar?',
            'Que "forma de servo" concreta você pode assumir esta semana em algum relacionamento?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Com Que Autoridade Fazes Isto?',
            text: t(`Senhor Jesus, os chefes dos sacerdotes exigiram
              saber com que autoridade fazias as tuas obras, mas não
              creram em João nem em ti. Livra-me de exigir provas para
              adiar a obediência que já sei que me pedes hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 21:23-27, o problema dos líderes não era
              falta de informação, mas falta de disposição para se
              render à verdade que já estava diante deles.`),
            questions: [
              'Você tem pedido mais sinais a Deus sobre algo que no fundo já está claro?',
              'O que impediria você de responder com sinceridade a Jesus neste domingo?',
              'Como acolher a autoridade mansa de Cristo hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Está o Senhor no Meio de Nós?',
          text: t(`Senhor, em Refidim, sedento, o povo contendeu com
            Moisés e questionou: "Está o Senhor no meio de nós, ou não?"
            A sede real revelou uma dúvida mais profunda sobre a tua
            presença. Reconheço que as minhas próprias crises de fé
            costumam surgir assim — não de raciocínio abstrato, mas de
            necessidade concreta não atendida na hora que eu esperava.
            Quando a sede da vida me fizer questionar se estás mesmo
            comigo, lembra-me das vezes em que já respondeste. Amém.`),
        },
        meditation: {
          prompt: t(`O nome dado ao lugar — Massá e Meribá, "tentação e
            contenda" — preserva a memória da dúvida honesta do povo,
            mesmo depois que Deus proveu água da rocha.`),
          questions: [
            'Qual necessidade não atendida tem alimentado dúvidas sobre a presença de Deus na sua vida ultimamente?',
            'Você já expressou essa dúvida abertamente a Deus, como o povo fez, ou prefere reprimi-la?',
            'O que ajudaria você a lembrar da fidelidade passada de Deus no momento presente de "sede"?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Estarei Ali Diante de Ti Sobre a Rocha',
            text: t(`Senhor, em Êxodo 17 disseste a Moisés: "eis que eu
              estarei ali diante de ti sobre a rocha, em Horebe; e
              ferirás a rocha." Tu mesmo te puseste diante da vara para
              nos dar água viva. Obrigado por Cristo, a Rocha ferida
              por nós. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 17:6, Deus se coloca sobre a rocha que
              será ferida. Paulo lembrará mais tarde que essa Rocha era
              Cristo, ferido para saciar a nossa sede.`),
            questions: [
              'Como lembrar que Cristo foi ferido por você muda a forma como você enfrenta a sua "sede" hoje?',
              'Que peso você precisa deixar aos pés da Rocha nesta segunda-feira?',
              'Pelo que você pode agradecer ao Senhor hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Água da Rocha',
          text: t(`Deus provedor, mesmo diante da contenda e da dúvida do
            povo, ordenaste a Moisés que ferisse a rocha, e dela saiu
            água suficiente para toda a multidão sedenta. Não esperaste
            que a fé deles fosse perfeita para agir — respondeste à
            necessidade real, apesar da murmuração. Obrigado por não
            condicionares tua provisão à qualidade da minha fé no
            momento. Continua provendo mesmo quando minha confiança
            vacila. Amém.`),
        },
        meditation: {
          prompt: t(`Deus não repreendeu o povo antes de agir — a
            provisão veio primeiro, apesar da murmuração, revelando um
            padrão de graça que precede o merecimento.`),
          questions: [
            'Você já recebeu provisão de Deus mesmo em um momento de dúvida ou murmuração de sua parte?',
            'O que isso revela sobre o caráter de Deus, comparado com a ideia de que ele só age quando merecemos?',
            'Como você pode confiar hoje numa "rocha" — fonte inesperada de provisão — mesmo em meio à sua própria dúvida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Fendeu as Rochas no Deserto',
            text: t(`Senhor, o Salmo 78 canta que tu "fendeste as rochas
              no deserto; e lhes deste de beber como de grandes abismos."
              Não há lugar árido demais para a tua abundância. Sacia a
              minha alma hoje. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 78:15-16, a água da rocha não foi um fio
              tímido; correu como rios no meio do deserto. A graça de
              Deus é sempre maior do que a nossa secura.`),
            questions: [
              'Onde você tem esperado apenas um pouco de alívio, quando Deus pode dar água em abundância?',
              'Como alimentar a sua alma com a Palavra nesta terça-feira?',
              'Quem perto de você precisa de encorajamento hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Nada Façais por Vanglória',
          text: t(`Senhor, Paulo pede: "Nada façais por contenda ou por
            vanglória, mas com humildade cada um considere os outros
            superiores a si mesmo." É difícil discernir, nas próprias
            motivações, quanto é genuíno serviço e quanto é desejo de
            reconhecimento. Examina o meu coração nas ações que pareço
            fazer por amor — quanto delas nasce realmente de humildade, e
            quanto de necessidade de ser visto e aprovado. Purifica minha
            motivação. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não proíbe a ambição em si, mas a "vanglória"
            — o desejo de ser exaltado às custas de outros, em contraste
            com considerar os outros "superiores a si mesmo".`),
          questions: [
            'Você consegue identificar, honestamente, quando age por amor genuíno e quando age por desejo de reconhecimento?',
            'O que significaria "considerar os outros superiores a si mesmo" numa relação específica onde você costuma competir?',
            'Que ação recente sua você gostaria de examinar quanto à motivação real por trás dela?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Deus Opera o Querer e o Efetuar',
            text: t(`Senhor, Paulo lembra em Filipenses 2 que "Deus é o
              que opera em vós tanto o querer como o efetuar, segundo a
              sua boa vontade." Obrigado porque não dependo só da minha
              força de vontade; tu mesmo acendes o desejo do bem em mim.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 2:13, o esforço humano ("desenvolvei
              a vossa salvação") repousa sobre a ação prévia de Deus em
              nós. Ele trabalha dentro para que possamos agir fora.`),
            questions: [
              'Em que área você tem tentado obedecer apenas na força do braço sem pedir a Deus que mude o seu querer?',
              'Que alívio traz saber que Deus opera em você tanto o desejo quanto a realização?',
              'Como cooperar com o Espírito nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Qual dos Dois Fez a Vontade do Pai?',
          text: t(`Senhor Jesus, contaste de dois filhos: um disse "sim"
            ao pai e não foi trabalhar; outro disse "não" e depois,
            arrependido, foi. Concluíste que fazer é mais importante que
            prometer — "os publicanos e as meretrizes entram adiante de
            vós no reino de Deus" por causa disso. Examina minhas
            próprias promessas religiosas: quantas ficam só na intenção
            verbal, sem se traduzir em obediência real? Prefiro o
            arrependimento que age ao consentimento vazio que não se
            move. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus dirige essa parábola a religiosos que diziam
            "sim" a Deus com palavras, mas resistiam à ação prática —
            enquanto pecadores reconhecidos, ao ouvir a verdade, mudavam
            de vida de fato.`),
          questions: [
            'Em que área da sua vida você tem dito "sim" a Deus com palavras, mas sem seguir com ação correspondente?',
            'Você já subestimou alguém por sua resistência inicial, sem perceber que essa pessoa depois se arrependeu e agiu?',
            'O que significaria, hoje, corrigir uma promessa antiga que ainda não se transformou em obediência real?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Atentos Também ao Que É dos Outros',
            text: t(`Senhor, Paulo exorta: "não atente cada um para o que
              é propriamente seu, mas cada qual também para o que é dos
              outros." Tira os meus olhos do meu próprio umbigo hoje e
              ensina-me a notar quem precisa de mim. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 2:4, a humildade de Cristo se traduz
              em atenção prática: olhar para os interesses e necessidades
              do próximo com o mesmo cuidado que temos pelos nossos.`),
            questions: [
              'Quem perto de você está precisando de atenção prática hoje?',
              'Como sair do automático nesta quinta-feira para servir alguém sem esperar pedido?',
              'O que muda no seu dia quando você olha para fora de si?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Senhor Peleja por Nós',
          text: t(`Senhor, o salmo recorda que, apesar da rebelião e da
            murmuração do povo no deserto, tu "os guiou com segurança, de
            sorte que eles não temeram" — mesmo em meio à infidelidade
            humana, tua fidelidade continuou guiando. Não me deixes usar
            minhas próprias falhas como desculpa para desistir de
            caminhar contigo. Assim como guiaste um povo teimoso até a
            terra prometida, continua me guiando apesar das minhas
            próprias murmurações. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo não esconde a rebelião do povo — descreve-a
            com franqueza — mas também não deixa que ela seja a última
            palavra sobre a jornada; a fidelidade de Deus permanece o
            fio condutor da história.`),
          questions: [
            'Você já usou suas próprias falhas espirituais como motivo para desistir de tentar de novo? O que este salmo diz sobre isso?',
            'Olhando para sua própria "jornada no deserto", onde você reconhece que Deus continuou guiando apesar da sua murmuração?',
            'O que ajudaria você a confiar na fidelidade de Deus mesmo quando reconhece sua própria inconsistência?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Para Glória de Deus Pai',
            text: t(`Senhor Jesus, toda língua confessará que tu és
              Senhor, "para glória de Deus Pai." Que o meu trabalho, as
              minhas palavras e o meu descanso nesta sexta-feira apontem
              para a glória do Pai. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 2:11, o fim de toda a obra de Cristo
              é a glória do Pai. Quando vivemos para esse alvo, até as
              tarefas comuns ganham dignidade.`),
            questions: [
              'Como você pode fazer o seu trabalho de hoje "para glória de Deus Pai"?',
              'Que atitude precisa ser ajustada antes do fim da semana?',
              'Pelo que você pode louvar a Jesus hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Esvaziado, Sedento, Obediente',
          text: t(`Senhor, esta semana caminhou da sede do povo em
            Refidim ao esvaziamento de Cristo, da dúvida sobre a tua
            presença à obediência de um filho que primeiro disse "não" e
            depois foi trabalhar. O padrão se repete: tu respondes à
            necessidade real mesmo em meio à dúvida, e valorizas mais a
            ação obediente do que a promessa vazia. Que eu termine esta
            semana disposto a agir, não apenas a prometer. Amém.`),
        },
        meditation: {
          prompt: t(`Do "está o Senhor no meio de nós?" à humildade de
            Cristo que se esvaziou, a semana girou em torno da mesma
            pergunta: onde realmente reconheço a presença e a autoridade
            de Deus na prática, não apenas em palavras?`),
          questions: [
            'Qual dos temas desta semana — a sede no deserto, a humildade de Cristo, ou a parábola dos dois filhos — mais confrontou você?',
            'Que promessa feita a Deus você precisa transformar em ação concreta nesta semana?',
            'Como você quer carregar a humildade de Cristo — que se esvaziou e foi exaltado — para os próximos desafios?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Arrependendo-se, Foi',
            text: t(`Senhor Jesus, fecho esta semana lembrando do filho
              que primeiro recusou, mas depois "arrependendo-se, foi."
              Obrigado porque nunca é tarde para mudar de rota e
              obedecer. Recebe o meu recomeço hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 21:29, o arrependimento real não fica só
              no remorso; ele se levanta e vai trabalhar na vinha do
              Pai.`),
            questions: [
              'Em que área você precisa mudar de rota hoje antes do domingo?',
              'O que você quer agradecer ao Senhor ao encerrar esta semana?',
              'Como descansar hoje na graça de quem acolhe quem se arrepende?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 22 — Êxodo 20:1-4, 7-9, 12-20 · Salmo 19 · Filipenses 3:4b-14 · Mateus 21:33-46
  22: [
    {
      default: {
        prayer: {
          title: 'Prossigo para o Alvo',
          text: t(`Senhor, Paulo, com toda sua história religiosa
            impecável, escreve: "As coisas que atrás ficam... esquecendo-me
            delas... prossigo para o alvo." Ele não se apoiou nas
            conquistas passadas nem se paralisou pelos fracassos —
            manteve o olhar à frente. Tantas vezes fico preso ao que já
            passou, seja orgulho por conquistas ou vergonha por falhas.
            Ensina-me o mesmo movimento de Paulo: reconhecer o passado
            sem deixar que ele determine o presente, e seguir adiante
            com os olhos no alvo que tu puseste diante de mim. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo lista suas credenciais religiosas impressionantes
            apenas para declará-las "perda" diante do valor supremo de
            conhecer a Cristo — o contraste é deliberado e radical.`),
          questions: [
            'Você se apoia mais em conquistas passadas ou fica mais preso a fracassos passados? Como isso te impede de "prosseguir"?',
            'Que "credenciais" você já usou para justificar sua posição diante de Deus, que talvez precisem ser vistas como Paulo via as suas — como perda comparadas a conhecer a Cristo?',
            'O que significa, para você hoje, "esquecer-se das coisas que atrás ficam" e seguir para o alvo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Conhecer a Cristo e a Sua Ressurreição',
            text: t(`Senhor Jesus, o desejo mais fundo de Paulo era
              "conhecê-lo, e a virtude da sua ressurreição". Não quero
              apenas saber informações sobre ti; quero conhecer-te de
              perto neste domingo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 3:10, o centro da vida cristã é uma
              pessoa: conhecer a Cristo na força da sua ressurreição e na
              comunhão dos seus passos.`),
            questions: [
              'Você tem buscado mais respostas sobre Deus ou intimidade real com Cristo?',
              'Onde você precisa experimentar o poder da ressurreição de Jesus hoje?',
              'Como cultivar essa amizade com Cristo na semana que começa?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Não Terás Outros Deuses',
          text: t(`Senhor, o primeiro mandamento estabelece a base de
            todos os outros: "Não terás outros deuses diante de mim."
            Não é apenas proibição de ídolos de pedra — é convite a
            examinar tudo o que ocupa o lugar que só a ti pertence:
            trabalho, aprovação, segurança financeira, relacionamentos.
            Examina os altares que ergo sem perceber. Que nada usurpe o
            lugar que só tu deves ocupar no centro da minha vida. Amém.`),
        },
        meditation: {
          prompt: t(`Os dez mandamentos começam não com uma regra de
            comportamento, mas com uma declaração de identidade e
            relação: "Eu sou o Senhor teu Deus, que te tirei da terra do
            Egito" — a obediência flui da redenção já recebida, não a
            precede.`),
          questions: [
            'Que "deus" — não literal, mas prático — ocupa hoje um espaço central demais na sua vida?',
            'Como a lembrança de que Deus já te libertou (como libertou Israel do Egito) muda a motivação por trás de guardar seus mandamentos?',
            'O que significaria colocar Deus concretamente em primeiro lugar numa área específica esta semana?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Tomarás o Nome do Senhor em Vão',
            text: t(`Senhor, tu nos ordenaste não tomar o teu santo nome em
              vão. Livra-me de usar o teu nome por hábito vazio, ou de
              invocar a tua autoridade para justificar os meus próprios
              interesses. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 20:7, honrar o nome de Deus vai além das
              palavras; significa carregar com reverência e verdade o
              caráter daquele a quem pertencemos.`),
            questions: [
              'Como você pode honrar o nome de Deus nas suas conversas desta segunda-feira?',
              'Há algum momento em que você usa linguagem religiosa de forma automática ou leviana?',
              'O que significa representar bem o nome de Cristo hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Lembra-te do Sábado',
          text: t(`Senhor, entre os mandamentos está o descanso: "Seis
            dias trabalharás... mas o sétimo dia é o sábado do Senhor teu
            Deus." Não é sugestão, é mandamento — o descanso regular é
            tão sagrado quanto a proibição de matar ou furtar. Vivo numa
            cultura que trata o descanso como fraqueza ou preguiça.
            Ensina-me a honrar o ritmo que tu mesmo estabeleceste na
            criação, confiando que parar também é obediência, não apenas
            produtividade. Amém.`),
        },
        meditation: {
          prompt: t(`O mandamento do sábado inclui explicitamente
            servos, animais e estrangeiros — o descanso não é privilégio
            de poucos, mas direito estendido a toda a comunidade, mesmo
            aos que não têm poder para exigi-lo.`),
          questions: [
            'Você trata o descanso como mandamento sagrado ou como luxo que só se permite quando "sobra tempo"?',
            'Quem, ao seu redor, você poderia ajudar a descansar — alguém sob sua autoridade ou cuidado?',
            'Como seria, na prática, honrar um ritmo real de descanso na sua semana, não apenas em teoria?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Dirás Falso Testemunho',
            text: t(`Senhor, nos teus mandamentos proteges a verdade e o
              próximo: "não dirás falso testemunho contra o teu próximo."
              Guarda a minha língua de exageros, fofocas e meias verdades
              que ferem quem não está presente. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 20:16, a verdade nas palavras é um ato de
              amor ao próximo. A nossa fala pode construir confiança ou
              destruir reputações.`),
            questions: [
              'Você tem cuidado da reputação das pessoas ausentes nas suas conversas?',
              'Que hábito de fala precisa de mais mansidão e verdade hoje?',
              'Como praticar a verdade com amor nesta terça-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Os Céus Proclamam a Glória de Deus',
          text: t(`Senhor, o salmo declara que "os céus proclamam a
            glória de Deus" sem palavras audíveis, e logo depois celebra
            a lei do Senhor: "perfeita... fiel... reta... pura." A
            revelação geral da criação e a revelação específica da
            Palavra caminham juntas, ambas testemunhando quem tu és.
            Ajuda-me a ouvir tua voz tanto na grandeza do céu estrelado
            quanto na disciplina de estudar tua Palavra — sem desprezar
            nenhuma das duas formas com que te revelas. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo termina pedindo purificação de "pecados de
            presunção" — depois de contemplar a grandeza cósmica e a lei
            perfeita, o salmista se volta à humildade pessoal diante
            delas.`),
          questions: [
            'Quando foi a última vez que você parou, de verdade, para contemplar a criação como testemunho da glória de Deus?',
            'A sua relação com a Palavra de Deus se parece mais com "doce como mel" (o salmo) ou com obrigação cansativa?',
            'Que "pecado de presunção" — algo que você faz sabendo ser errado, sem se preocupar — precisa ser trazido à luz hoje?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Lei do Senhor Refrigera a Alma',
            text: t(`Senhor, o Salmo 19 canta que "a lei do Senhor é
              perfeita, e refrigera a alma." A tua Palavra não é peso
              que esmaga, mas água fresca que restaura quem caminha
              cansado. Renova-me hoje. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 19:7, a Escritura é comparada a um
              refrigério. Quando nos aproximamos dela com o coração
              aberto, ela devolve o fôlego à alma.`),
            questions: [
              'Que texto da Escritura trouxe refrigério real para você recentemente?',
              'Como transformar a leitura bíblica de hoje em descanso, e não em tarefa apressada?',
              'Pelo que você pode agradecer nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Pedra Rejeitada',
          text: t(`Senhor Jesus, na parábola dos lavradores maus, que
            mataram os servos e o próprio filho do dono da vinha, citaste
            o salmo: "A pedra que os edificadores rejeitaram, essa foi
            posta como pedra angular." A rejeição que sofreste não
            impediu o teu propósito — tornou-se o próprio fundamento.
            Quando eu enfrentar rejeição por causa da fé, ou vir alguém
            sendo descartado injustamente, ajuda-me a lembrar que aquilo
            que é rejeitado pelos homens pode ser exatamente o que tu
            escolhes para fundamentar algo novo. Amém.`),
        },
        meditation: {
          prompt: t(`A parábola é dirigida diretamente aos líderes
            religiosos que ouviam Jesus — eles "entenderam que era deles
            que Jesus falava" — uma confrontação direta disfarçada de
            história.`),
          questions: [
            'Você já experimentou rejeição por causa de convicções de fé? Como esse texto ressignifica essa experiência?',
            'Existe alguém, ao seu redor, sendo tratado como "pedra rejeitada" que talvez Deus esteja usando de forma que ninguém percebe ainda?',
            'O que significa, para você, confiar que Deus pode construir algo importante a partir do que os outros descartam?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Sejam Agradáveis as Palavras da Minha Boca',
            text: t(`Senhor, rocha minha e redentor meu, oro com o Salmo
              19: "sejam agradáveis as palavras da minha boca e a
              meditação do meu coração perante a tua face." Alinha o que
              penso por dentro com o que falo por fora. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 19:14, o salmista entrega tanto a boca
              quanto o coração ao Senhor. A integridade começa na fonte
              dos nossos pensamentos.`),
            questions: [
              'Há algo na sua fala ou nos seus pensamentos desta semana que precisa ser alinhado diante de Deus?',
              'Como lembrar de Deus como "rocha e redentor" muda o tom das suas conversas hoje?',
              'Que palavra boa você pode oferecer a alguém nesta quinta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Refugo por Amor de Cristo',
          text: t(`Senhor, Paulo considerou "refugo" tudo o que antes
            valorizava, "para que possa ganhar a Cristo." Não é
            autodesprezo, mas reordenação radical de prioridades — nada
            se compara ao "conhecê-lo, e o poder da sua ressurreição."
            Examina minhas próprias prioridades: o que eu ainda trato
            como tesouro que, à luz de conhecer a ti, deveria ser visto
            como secundário? Reordena os meus valores segundo os teus.
            Amém.`),
        },
        meditation: {
          prompt: t(`Paulo usa uma palavra forte — traduzida como
            "refugo" ou "lixo" — para descrever conquistas genuinamente
            impressionantes, não coisas óbvias más; a reordenação de
            valores exige comparação com algo de valor supremo.`),
          questions: [
            'O que você trata hoje como "tesouro" que, comparado a conhecer profundamente a Cristo, talvez precise de reavaliação?',
            'Você já passou por uma reordenação radical de prioridades como a de Paulo? O que a motivou?',
            'O que significaria, na prática, "querer conhecer a Cristo" mais do que qualquer conquista pessoal esta semana?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Frutos a Seu Tempo',
            text: t(`Senhor Jesus, na parábola dos lavradores, o dono da
              vinha esperava os frutos a seu tempo. O que colocaste nas
              minhas mãos não é meu para sempre; sou mordomo da tua
              vinha. Ensina-me a prestar contas com fidelidade. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 21:41, tudo o que temos — tempo, dons,
              família — foi confiado por Deus para dar fruto de amor e
              justiça.`),
            questions: [
              'Que responsabilidade você tem tratado como posse sua em vez de mordomia confiada por Deus?',
              'Que fruto simples de fidelidade você pode entregar nesta sexta-feira?',
              'Pelo que você pode agradecer ao Senhor hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Prosseguindo para o Alvo',
          text: t(`Senhor, esta semana começou com mandamentos que
            fundamentam a vida em comunidade e terminou com Paulo
            contando tudo como perda por amor de conhecer a ti. No meio,
            os céus proclamando tua glória e uma pedra rejeitada tornada
            fundamento. Termino pedindo a mesma disposição de Paulo:
            esquecer o que ficou para trás — conquistas e fracassos — e
            prosseguir para o alvo que tu puseste diante de mim. Amém.`),
        },
        meditation: {
          prompt: t(`Do primeiro mandamento (não terás outros deuses) à
            confissão de Paulo (tudo é perda comparado a Cristo), a
            semana inteira girou sobre a mesma questão: o que realmente
            ocupa o centro da vida.`),
          questions: [
            'O que, nesta semana, você identificou como algo que precisa deixar de ocupar o "centro" que só pertence a Deus?',
            'Qual conquista ou fracasso do seu passado você quer, como Paulo, deixar realmente para trás nesta próxima semana?',
            'Como você quer manter os olhos "no alvo" nos próximos dias, mesmo diante de distrações?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Justiça Que Vem pela Fé',
            text: t(`Senhor, fecho esta semana descansando na certeza de
              Filipenses 3: não tenho justiça própria, mas aquela que
              vem pela fé em Cristo. Entro no domingo em paz, revestido
              da tua graça. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 3:9, a nossa paz não repousa no que
              conseguimos produzir, mas na justiça perfeita de Cristo
              recebida pela fé.`),
            questions: [
              'O que você precisa soltar hoje para descansar na justiça de Cristo?',
              'O que você quer agradecer ao Senhor ao encerrar esta semana?',
              'Como entrar no domingo com o coração leve?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 23 — Êxodo 32:1-14 · Salmo 106:1-6, 19-23 · Filipenses 4:1-9 · Mateus 22:1-14
  23: [
    {
      default: {
        prayer: {
          title: 'Não Andeis Ansiosos',
          text: t(`Senhor, Paulo instrui: "Não andeis ansiosos por coisa
            alguma; antes em tudo sejam os vossos pedidos conhecidos
            diante de Deus pela oração... e a paz de Deus, que excede
            todo entendimento, guardará os vossos corações." A ansiedade
            é convertida em oração, não reprimida nem ignorada. Trago
            diante de ti hoje as preocupações que tenho carregado
            sozinho, pedindo não que elas desapareçam magicamente, mas
            que a tua paz — que não depende de eu entender tudo — guarde
            o meu coração enquanto elas se resolvem. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não promete que os problemas desaparecerão —
            promete uma paz que "excede todo entendimento", guardando o
            coração mesmo quando as circunstâncias continuam incertas.`),
          questions: [
            'Que ansiedade você tem carregado sozinho, sem trazê-la explicitamente em oração?',
            'Você já experimentou uma paz que não veio da resolução do problema, mas que guardou seu coração enquanto o problema persistia?',
            'O que significaria, hoje, trocar a ansiedade por oração com ação de graças sobre uma preocupação específica?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Tudo O Que É Verdadeiro e Puro',
            text: t(`Senhor, Paulo orienta em Filipenses 4: "tudo o que é
              verdadeiro, tudo o que é honesto, tudo o que é justo, tudo
              o que é puro... nisso pensai." Guarda a minha mente do
              lixo e da ansiedade que entram sem filtro. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 4:8, a paz do coração também passa
              pela dieta da mente: aquilo que ruminamos o dia inteiro
              molda o nosso temor ou a nossa esperança.`),
            questions: [
              'O que tem ocupado os seus pensamentos ultimamente — mais medo ou mais gratidão?',
              'Que fonte de ruído ou ansiedade você precisa desligar neste domingo?',
              'Em que verdade boa de Deus você quer fixar a mente hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Faze-nos um Deus',
          text: t(`Senhor, enquanto Moisés ainda estava no monte, o povo
            não suportou a espera e pediu a Arão: "Faze-nos um deus que
            vá adiante de nós." A impaciência os levou a substituir a
            tua presença invisível por um ídolo visível e controlável.
            Reconheço essa mesma tentação em mim — quando a tua resposta
            demora, busco substitutos que eu possa controlar e ver
            imediatamente. Ensina-me a suportar a espera sem fabricar
            deuses de conveniência. Amém.`),
        },
        meditation: {
          prompt: t(`O bezerro de ouro não substituiu a fé em Deus por
            ateísmo — o povo continuou chamando aquilo de "deus que te
            tirou do Egito" — o problema não foi deixar de crer, mas
            querer um deus controlável em vez do Deus real.`),
          questions: [
            'Que "bezerro de ouro" — substituto tangível e controlável — você já criou quando a espera por Deus pareceu longa demais?',
            'O que diferencia confiar em Deus de tentar controlar a forma como ele age?',
            'Como você pode suportar melhor os períodos de silêncio ou demora sem recorrer a substitutos?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Sabemos O Que Sucedeu a Moisés',
            text: t(`Senhor, no pé do monte, o povo olhou para a demora de
              Moisés e concluiu que havia sido abandonado. Livra-me de
              confundir o teu silêncio temporário com ausência. Ensina-me
              a esperar por ti com paciência. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 32:1, a impaciência nasceu da falta de
              visão: enquanto o povo achava que nada acontecia, Deus
              estava entregando as tábuas da aliança no alto do monte.`),
            questions: [
              'Em que espera atual você tem concluído apressadamente que Deus esqueceu?',
              'Como manter a fidelidade nesta segunda-feira mesmo sem ver o que Deus está preparando?',
              'O que você precisa entregar ao Senhor hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Moisés Se Interpôs',
          text: t(`Senhor, diante da tua ira justa contra o povo idólatra,
            Moisés intercedeu, suplicando que te lembrasses das tuas
            próprias promessas a Abraão, Isaque e Israel — e a Escritura
            registra que "arrependeste-te do mal que dissera havia de
            fazer ao seu povo." A intercessão de um homem mudou o curso
            dos acontecimentos. Ensina-me a interceder com essa mesma
            ousadia por pessoas que talvez nem saibam que precisam de
            alguém orando por elas. Amém.`),
        },
        meditation: {
          prompt: t(`Moisés não minimiza o pecado do povo nem pede que
            Deus finja não ver — ele apela à identidade e às promessas de
            Deus como fundamento para a súplica de misericórdia.`),
          questions: [
            'Por quem você poderia interceder hoje com a mesma ousadia de Moisés, mesmo sabendo que essa pessoa errou gravemente?',
            'O que significa apelar às promessas de Deus, e não à inocência de quem você intercede, como Moisés fez?',
            'Você acredita que a intercessão realmente pode influenciar o curso dos acontecimentos? Como isso muda sua vida de oração?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Pecamos Como Nossos Pais',
            text: t(`Senhor, o Salmo 106 confessa com humildade: "nós
              pecamos como nossos pais; cometemos iniquidade, andamos
              perversamente." Tira de mim o dedo apontado só para os
              outros e dá-me um coração pronto a se arrepender. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 106:6, o salmista não se coloca acima da
              história do povo; ele se inclui na confissão. A renovação
              começa quando assumimos a nossa parte.`),
            questions: [
              'Você costuma apontar mais os erros dos outros ou reconhecer os seus diante de Deus?',
              'Que atitude sua nesta semana precisa de confissão simples e sincera?',
              'Como experimentar hoje a misericórdia de quem perdoa?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Trocaram a Sua Glória',
          text: t(`Senhor, o salmo lamenta com honestidade: "Trocaram a
            sua glória pela figura de um boi que come erva." É uma
            imagem quase cômica de tão absurda — e ainda assim
            reconheço a mesma lógica em mim, trocando o que é eterno por
            substitutos incapazes de realmente satisfazer. Mostra-me,
            com clareza, quando estou fazendo essa mesma troca ruim —
            segurança verdadeira por controle ilusório, comunhão real
            por distração passageira. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo usa ironia deliberada — "um boi que come
            erva" — para expor o absurdo de trocar o Deus vivo por
            qualquer substituto, por mais impressionante que pareça no
            momento.`),
          questions: [
            'Que "boi que come erva" — substituto obviamente inferior, visto com clareza — você já trocou pelo que realmente importa?',
            'Por que, mesmo sabendo racionalmente que a troca é ruim, ainda somos tentados a fazê-la?',
            'O que ajudaria você a reconhecer mais rápido quando está fazendo esse tipo de troca?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Seja Conhecida a Vossa Moderação',
            text: t(`Senhor, Paulo pede em Filipenses 4: "seja a vossa
              equidade notória a todos os homens." Num mundo apressado e
              reativo, faz de mim uma presença serena, mansa e justa no
              trato com todos. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 4:5, a mansidão equilibrada do
              cristão é um testemunho visível para quem vive cercado de
              aspereza e pressa.`),
            questions: [
              'Em que situação desta semana você precisa responder com mais serenidade e menos reatividade?',
              'O que ajuda você a manter a calma quando alguém ao seu redor perde a paciência?',
              'Como praticar essa mansidão nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Regozijai-vos Sempre',
          text: t(`Senhor, Paulo escreve da prisão: "Regozijai-vos sempre
            no Senhor; outra vez digo, regozijai-vos." A alegria que ele
            pede não depende das circunstâncias — ele mesmo estava preso
            quando escreveu isso. É uma alegria enraizada "no Senhor",
            não nas condições externas. Ensina-me essa mesma alegria
            persistente, não como negação da dificuldade real, mas como
            confiança que não depende de tudo estar bem para se sustentar.
            Amém.`),
        },
        meditation: {
          prompt: t(`A repetição — "outra vez digo" — sugere que Paulo
            antecipa resistência à ideia de alegria constante, e insiste
            mesmo assim, escrevendo de dentro de uma prisão real.`),
          questions: [
            'Você associa alegria genuína apenas a circunstâncias boas, ou já experimentou alegria "no Senhor" mesmo em dificuldade?',
            'O que Paulo, preso, poderia te ensinar sobre alegria que não depende do contexto externo?',
            'Como você pode praticar essa alegria hoje, mesmo que a circunstância atual não seja ideal?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ide às Encruzilhadas dos Caminhos',
            text: t(`Senhor Jesus, na parábola das bodas, o rei mandou os
              servos às encruzilhadas para convidar a todos quantos
              encontrassem — maus e bons. Obrigado porque o teu banquete
              não é clube fechado, mas graça aberta. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 22:9-10, a sala das bodas se enche com
              quem ninguém esperava ver ali. A graça de Deus surpreende
              as nossas fronteiras.`),
            questions: [
              'Você tem tratado a igreja ou a fé como um espaço para "os certos" ou como mesa aberta para quem precisa?',
              'Quem você pode acolher com bondade nesta quinta-feira?',
              'Como agradecer hoje pelo convite que você mesmo recebeu de graça?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Vestidos para as Bodas',
          text: t(`Senhor Jesus, na parábola das bodas, um convidado
            entrou sem a veste nupcial apropriada e foi expulso — o
            convite foi universal, mas a resposta esperada exigia
            transformação real, não apenas presença física. Ajuda-me a
            não confundir estar presente com estar realmente vestido para
            o teu Reino — a receber o convite gratuito, mas também a
            responder com a mudança de vida que ele pede. Amém.`),
        },
        meditation: {
          prompt: t(`A veste nupcial provavelmente era fornecida pelo
            anfitrião na cultura da época — a recusa do convidado em
            vesti-la sugere recusa da transformação oferecida, não falta
            de recursos.`),
          questions: [
            'Você tem aceitado o convite de Deus, mas resistido à transformação que ele pede como resposta?',
            'O que significaria, para você, "vestir a roupa" que Deus oferece, em vez de tentar entrar como está?',
            'Existe alguma área da sua vida onde você está "presente" na fé, mas ainda resistente à mudança real?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Que Aprendestes, Isso Praticai',
            text: t(`Senhor, Paulo conclui em Filipenses 4: "o que
              também aprendestes, e recebestes, e ouvistes, e vistes em
              mim, isso fazei; e o Deus de paz será convosco." Une o meu
              ouvir ao meu fazer hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 4:9, a paz de Deus caminha junto com
              a prática simples daquilo que já aprendemos na Escritura.`),
            questions: [
              'Qual ensinamento desta semana você precisa colocar em prática nesta sexta-feira?',
              'O que muda quando passamos da teoria para o gesto simples?',
              'Pelo que você pode agradecer ao Senhor hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Intercessão e Alegria',
          text: t(`Senhor, esta semana trouxe a impaciência de um povo
            que fabricou deuses, a intercessão corajosa de Moisés, e o
            convite de Paulo à alegria constante e à paz que excede
            entendimento. Termino pedindo que, diante da minha própria
            tentação de fabricar substitutos convenientes, eu escolha em
            vez disso a oração persistente e a alegria que não depende
            das circunstâncias. Amém.`),
        },
        meditation: {
          prompt: t(`A intercessão de Moisés e a alegria de Paulo,
            escrita da prisão, compartilham a mesma raiz: confiança em
            Deus que não depende de circunstâncias favoráveis para se
            sustentar.`),
          questions: [
            'Qual dos temas desta semana — o bezerro de ouro, a intercessão de Moisés, ou a alegria de Paulo — mais te desafiou?',
            'Por quem você quer interceder, com ousadia, na semana que vem?',
            'Como você quer praticar "alegria no Senhor" de forma concreta nos próximos dias, independente das circunstâncias?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Perto Está o Senhor',
            text: t(`Senhor, fecho esta semana com a frase curta de
              Filipenses 4:5: "perto está o Senhor." Não caminho sozinho
              para o domingo nem para a próxima semana; tu estás perto.
              Descanso nisso hoje. Amém.`),
          },
          meditation: {
            prompt: t(`"Perto está o Senhor" é o alicerce de toda a
              alegria e paz de Filipenses 4. A proximidade de Cristo
              sustenta o coração cansado.`),
            questions: [
              'O que você quer agradecer ao Senhor ao encerrar esta semana?',
              'Que preocupação você pode entregar agora sabendo que o Senhor está perto?',
              'Como entrar no domingo em paz?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 24 — Êxodo 33:12-23 · Salmo 99 · 1 Tessalonicenses 1:1-10 · Mateus 22:15-22
  24: [
    {
      default: {
        prayer: {
          title: 'A César o Que É de César',
          text: t(`Senhor Jesus, diante da armadilha sobre pagar tributo
            a César, respondeste com sabedoria que expôs a hipocrisia dos
            teus questionadores: "Dai, pois, a César o que é de César, e
            a Deus o que é de Deus." A resposta não evita a pergunta;
            reordena a prioridade — há coisas que pertencem ao mundo, mas
            tudo, no fim, pertence a ti. Ajuda-me a viver com essa mesma
            clareza, cumprindo responsabilidades terrenas sem esquecer a
            quem, em última instância, tudo — inclusive eu — pertence.
            Amém.`),
        },
        meditation: {
          prompt: t(`A moeda carregava a imagem de César; os seres
            humanos carregam a imagem de Deus (Gênesis 1:27) — a resposta
            de Jesus sugere que, se a moeda pertence a quem tem sua
            imagem, nós pertencemos a quem tem a nossa.`),
          questions: [
            'Você vive mais preocupado em cumprir obrigações "de César" (trabalho, sociedade) do que em reconhecer a quem pertence, em última instância, sua vida?',
            'O que significa, para você, dar "a Deus o que é de Deus" — considerando que você foi feito à imagem dele?',
            'Existe alguma área da sua vida onde você confunde o que pertence ao mundo com o que pertence a Deus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'De Quem É Esta Imagem?',
            text: t(`Senhor Jesus, ao segurar a moeda, perguntaste: "de
              quem é esta efígie e esta inscrição?" Lembra-me hoje que
              o meu coração carrega a tua imagem, não a de César.
              Devolve-me inteiro a ti neste domingo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 22:20, a pergunta sobre o imposto vira
              um espelho sobre a nossa própria identidade: a quem
              pertencemos de verdade?`),
            questions: [
              'O que tem tentado imprimir a sua própria marca sobre o seu coração ultimamente?',
              'Como viver hoje honrando a imagem de Deus que você carrega?',
              'Que área da sua vida precisa ser devolvida a Deus sem reservas?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Mostra-me os Teus Caminhos',
          text: t(`Senhor, Moisés pediu: "Mostra-me agora os teus
            caminhos, para que eu te conheça." Não bastava a ele saber
            que Deus estava com ele — queria conhecê-lo mais
            profundamente. Ajuda-me a não me contentar com uma relação
            superficial contigo, apenas funcional, mas a buscar, como
            Moisés, conhecer os teus caminhos, o teu caráter, a tua
            forma de agir — não apenas o que podes fazer por mim. Amém.`),
        },
        meditation: {
          prompt: t(`Moisés já tinha a promessa da presença de Deus ("eu
            mesmo irei contigo") quando pediu para conhecer seus
            caminhos — a intimidade genuína busca mais do que a garantia
            de companhia.`),
          questions: [
            'Você busca principalmente o que Deus pode fazer por você, ou também conhecê-lo mais profundamente como ele é?',
            'O que significaria, na prática, pedir hoje "mostra-me os teus caminhos" numa área específica da sua vida?',
            'Como sua oração poderia se aprofundar de pedidos funcionais para busca genuína de intimidade?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Se a Tua Presença Não For Comigo',
            text: t(`Senhor, Moisés declarou em Êxodo 33: "se a tua
              presença não for conosco, não nos faças subir daqui."
              Não quero nenhuma conquista nem terra prometida se tu não
              estiveres no meio do caminho comigo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 33:15, Moisés prefere o deserto com Deus
              do que a terra prometida sem Deus. A presença do Senhor é
              o verdadeiro tesouro.`),
            questions: [
              'Você tem pedido mais as bênçãos de Deus ou a própria presença de Deus?',
              'Em que decisão desta segunda-feira você precisa da companhia de Deus antes de dar qualquer passo?',
              'Como cultivar a consciência da presença do Senhor hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Me Verás Pelas Costas',
          text: t(`Senhor, quando Moisés pediu para ver a tua glória,
            respondeste que nenhum homem pode ver a tua face e viver —
            mas o colocaste na fenda da penha, cobriste-o com tua mão, e
            permitiste que ele visse as tuas costas depois que passasses.
            Mesmo essa revelação parcial foi suficientemente gloriosa.
            Ensina-me a aceitar revelações parciais de ti sem exigir
            compreensão total — confiando que o pouco que vejo já é
            suficiente para sustentar a fé. Amém.`),
        },
        meditation: {
          prompt: t(`A imagem de Deus protegendo Moisés com a própria mão
            enquanto passa sugere cuidado, não distanciamento — a
            limitação da revelação é proteção, não rejeição.`),
          questions: [
            'Você exige de Deus compreensão total antes de confiar, ou consegue viver com revelações parciais, como Moisés?',
            'Que "fenda da penha" — proteção de Deus enquanto ele revela algo de si mesmo — você já experimentou?',
            'O que significa para você que Deus, ao se revelar parcialmente, ainda assim cuida ativamente de proteger quem o busca?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Farei Passar Toda a Minha Bondade',
            text: t(`Senhor, quando Moisés pediu para ver a tua glória,
              tu respondeste: "eu farei passar toda a minha bondade por
              diante de ti." A tua glória mais profunda se revela na tua
              bondade e misericórdia. Adoro-te por quem tu és. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 33:19, Deus define a própria glória pela
              sua bondade e compaixão. O Deus todo-poderoso é
              essencialmente bom.`),
            questions: [
              'Onde você já viu a bondade de Deus passar diante da sua história?',
              'Como lembrar que a glória de Deus é a sua bondade muda a sua oração nesta terça-feira?',
              'A quem você pode refletir essa bondade hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Senhor Reina',
          text: t(`Senhor, o salmo proclama: "O Senhor reina, tremam os
            povos... És Rei poderoso que amas a justiça." A tua soberania
            não é abstrata ou distante — é acompanhada de amor pela
            justiça e de resposta a quem clama, como Moisés, Arão e
            Samuel. Que eu não trate a tua realeza apenas como conceito
            teológico, mas como realidade viva diante da qual me
            posiciono com reverência e confiança de que a justiça,
            finalmente, está em tuas mãos. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo une majestade (tremam os povos) e
            proximidade (clamavam ao Senhor, e ele os ouvia) — a
            grandeza de Deus não o torna inacessível à oração.`),
          questions: [
            'Você consegue segurar, ao mesmo tempo, a reverência diante da majestade de Deus e a confiança de que ele ouve sua oração pessoal?',
            'O que significa, para você, que Deus "ama a justiça" — como isso molda sua confiança em situações de injustiça que você vive ou observa?',
            'Como você pode viver hoje com mais consciência da realeza ativa de Deus sobre as circunstâncias?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Exaltai ao Senhor, Pois Ele É Santo',
            text: t(`Senhor, o Salmo 99 chama o povo a adorar no teu santo
              monte porque "santo é o Senhor nosso Deus", um Deus que
              ouve e perdoa. Recebe a minha adoração reverente nesta
              quarta-feira. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 99:8-9, a santidade de Deus não afasta o
              servo arrependido; ela caminha junto com o perdão e a
              resposta à oração.`),
            questions: [
              'Você tem se aproximado de Deus com reverência e confiança ao mesmo tempo?',
              'Pelo que você pode exaltar ao Senhor hoje?',
              'Como guardar o coração em paz no meio da semana?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Obra de Fé, Trabalho de Amor',
          text: t(`Senhor, Paulo elogia a igreja de Tessalônica por sua
            "obra de fé, trabalho de amor e firmeza de esperança" — três
            virtudes que se tornam visíveis em ação, não apenas em
            sentimento interior. A fé deles se tornou modelo para outros,
            "de tal maneira que não temos necessidade de falar coisa
            alguma." Que a minha própria fé produza essa mesma obra
            visível, capaz de testemunhar sem precisar de muitas
            palavras. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não elogia apenas a crença correta dos
            tessalonicenses, mas o resultado prático dela — obra, trabalho
            e firmeza — que se tornaram testemunho visível para outras
            igrejas.`),
          questions: [
            'Sua fé tem produzido "obra" visível, ou permanece mais no campo da convicção interior?',
            'Que "trabalho de amor" você tem sustentado, mesmo quando ele exige esforço contínuo?',
            'Como você gostaria que sua vida "falasse" pelo seu testemunho, sem precisar de muitas palavras, como aconteceu com a igreja de Tessalônica?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Alegria do Espírito na Tribulação',
            text: t(`Senhor, os tessalonicenses receberam a palavra "em
              muita tribulação, com gozo do Espírito Santo." Dá-me essa
              alegria que não depende da facilidade do dia, mas da tua
              presença em mim. Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 1:6, a tribulação e a alegria
              do Espírito coexistem. O Espírito sustenta o coração mesmo
              quando o caminho aperta.`),
            questions: [
              'Onde você precisa pedir hoje a alegria do Espírito no meio de uma dificuldade?',
              'Como essa alegria mansa pode ser testemunho para alguém perto de você?',
              'O que você pode agradecer nesta quinta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Convertestes dos Ídolos',
          text: t(`Senhor, Paulo descreve a mudança da igreja de
            Tessalônica: "Convertestes dos ídolos a Deus, para servirdes
            ao Deus vivo e verdadeiro." A conversão não foi apenas troca
            de opinião religiosa, mas mudança radical de lealdade — de
            ídolos mudos a um Deus vivo. Examina os "ídolos" que ainda
            disputam minha lealdade, mesmo depois de eu professar fé em
            ti. Que a minha conversão continue se aprofundando, não
            apenas na crença, mas na prática diária. Amém.`),
        },
        meditation: {
          prompt: t(`A conversão descrita não é apenas evento pontual —
            "servirdes ao Deus vivo" é presente contínuo, sugerindo
            processo permanente, não conquista finalizada num único
            momento.`),
          questions: [
            'A sua conversão a Cristo foi um evento único no passado, ou você a vive como processo contínuo?',
            'Que "ídolo" — não necessariamente religioso, mas prático — ainda compete pela sua lealdade hoje?',
            'O que significaria aprofundar sua conversão nesta área específica esta semana?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Esperar dos Céus o Seu Filho',
            text: t(`Senhor, Paulo lembra que servimos ao Deus vivo
              enquanto esperamos dos céus o seu Filho, Jesus, que nos
              livra da ira futura. Que essa esperança firme oriente as
              minhas escolhas nesta sexta-feira. Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 1:10, a espera pela volta de
              Cristo não gera passividade, mas serviço fiel e livre do
              medo.`),
            questions: [
              'Como a esperança da volta de Jesus muda a forma como você encara os problemas desta semana?',
              'Que medo precisa ser entregue a Cristo hoje?',
              'Como servir ao Deus vivo com alegria nesta sexta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A César e a Deus',
          text: t(`Senhor, esta semana trouxe o desejo de Moisés de
            conhecer teus caminhos, a proclamação da tua realeza, e a
            conversão radical da igreja de Tessalônica. Termino com a
            sabedoria de Jesus: dar a César o que é de César, e a ti o
            que é teu — e, sabendo que fui feito à tua imagem, entrego a
            ti não apenas parte, mas tudo o que sou. Amém.`),
        },
        meditation: {
          prompt: t(`Do pedido de Moisés por intimidade à conversão
            completa dos tessalonicenses, a semana revelou um padrão:
            conhecer Deus de verdade sempre leva a uma reordenação total
            de lealdades, não apenas parcial.`),
          questions: [
            'Qual dos temas desta semana — o pedido de intimidade de Moisés, a realeza de Deus, ou a conversão dos tessalonicenses — mais tocou você?',
            'O que você "deve a César" e o que você deve, sem divisão, a Deus?',
            'Como você quer buscar conhecer mais profundamente os caminhos de Deus na semana que começa?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Minha Presença Irá Contigo',
            text: t(`Senhor, fecho esta semana descansando na promessa de
              Êxodo 33:14: "a minha presença irá contigo, e eu te darei
              descanso." Entro no domingo em paz, seguro na tua
              companhia. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 33:14, o verdadeiro descanso não é
              ausência de tarefas, mas a presença garantida de Deus no
              meio delas.`),
            questions: [
              'O que você quer agradecer ao Senhor ao encerrar esta semana?',
              'Que cansaço você pode entregar a Deus hoje?',
              'Como entrar no domingo com o coração quieto?',
            ],
          },
        },
      },
    },
  ],

  // Próprio 25 — Levítico 19:1-2, 15-18 · Salmo 1 · 1 Tessalonicenses 2:1-8 · Mateus 22:34-46
  25: [
    {
      default: {
        prayer: {
          title: 'O Grande Mandamento',
          text: t(`Senhor Jesus, quando te perguntaram qual era o maior
            mandamento, respondeste com dois que não se separam: "Amarás
            ao Senhor teu Deus" e "Amarás ao teu próximo como a ti
            mesmo." Toda a lei e os profetas dependem disso. Tantas vezes
            tento cumprir regras religiosas isoladas sem que o amor as
            sustente, ou digo que amo a ti sem que isso se traduza em
            amor concreto ao próximo. Une em mim essas duas direções do
            amor, para que eu não separe o que tu nunca separaste. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não escolhe entre os dois mandamentos — ele os
            apresenta como inseparáveis, o segundo "semelhante" ao
            primeiro, sugerindo que amor a Deus sem amor ao próximo é
            incompleto.`),
          questions: [
            'Você tende a viver mais o amor "vertical" (a Deus) ou o "horizontal" (ao próximo)? O que explica esse desequilíbrio?',
            'Como o amor genuíno a Deus deveria mudar concretamente a forma como você trata as pessoas mais próximas?',
            'Existe alguém que você ama "em teoria" — reconhece o mandamento — mas não em prática cotidiana?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'De Todo o Coração, Alma e Entendimento',
            text: t(`Senhor Jesus, pediste que amemos a Deus "de todo o
              coração, de toda a alma, e de todo o pensamento." Não
              quero te dar apenas um canto reservado da minha agenda,
              mas a totalidade do que sou neste domingo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 22:37, Deus não aceita uma fé
              compartimentada. Amar com a mente, o afeto e a vontade
              integra toda a nossa vida diante dele.`),
            questions: [
              'Qual parte sua — mente, emoções ou decisões práticas — tem ficado mais distante do amor a Deus?',
              'O que significa amar a Deus também com o entendimento nesta semana?',
              'Como começar este domingo em entrega inteira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Sereis Santos',
          text: t(`Senhor, o chamado à santidade em Levítico não é
            abstrato — vem acompanhado de instruções bem práticas: "não
            farás injustiça no juízo... não andarás como mexeriqueiro."
            Santidade e ética cotidiana caminham juntas. Examina minhas
            próprias práticas diárias — como trato quem tem menos poder
            que eu, como falo dos ausentes, como julgo com justiça ou
            com favoritismo. Que a minha santidade não seja apenas
            religiosa, mas visível nas escolhas comuns do dia a dia.
            Amém.`),
        },
        meditation: {
          prompt: t(`A ordem "sereis santos, porque eu, o Senhor vosso
            Deus, sou santo" é seguida imediatamente de instruções sobre
            justiça social, não de rituais — santidade bíblica é
            inseparável de como se trata o próximo.`),
          questions: [
            'Você associa "santidade" mais a práticas religiosas ou a comportamento ético no cotidiano?',
            'Em que área da sua vida você tem feito "acepção de pessoas" — tratando diferente conforme o status de alguém?',
            'Que hábito prático de justiça você poderia cultivar esta semana, como reflexo de santidade real?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Andarás Como Mexeriqueiro',
            text: t(`Senhor, em Levítico 19 proibiste andar como
              mexeriqueiro entre o povo. Guarda a minha boca de
              espalhar histórias que diminuem os outros e dá-me
              discrição e lealdade nas minhas conversas. Amém.`),
          },
          meditation: {
            prompt: t(`Em Levítico 19:16, a fofoca é tratada como coisa
              séria porque destrói a confiança da comunidade. O silêncio
              leal protege o próximo.`),
            questions: [
              'Você costuma repassar comentários sobre outros sem necessidade?',
              'Como você pode cortar uma conversa de fofoca com mansidão esta semana?',
              'Que palavra construtiva você pode dizer hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Não Odiarás no Coração',
          text: t(`Senhor, a lei antiga já apontava para o coração:
            "Não odiarás a teu irmão no teu coração... não te vingarás
            nem guardarás ira." Não bastava evitar a violência externa;
            era preciso lidar com o ódio interno antes que ele
            amadurecesse. Reconheço em mim ressentimentos guardados que
            nunca se tornaram ação, mas que já corrompem meu coração por
            dentro. Ajuda-me a lidar com essas raízes antes que produzam
            fruto amargo, seguindo o teu conselho: "não deixarás de
            repreender o teu próximo" com honestidade, em vez de guardar
            rancor em silêncio. Amém.`),
        },
        meditation: {
          prompt: t(`O texto liga diretamente evitar o ódio interno à
            prática de "repreender o próximo" — a alternativa ao rancor
            silencioso não é fingir que está tudo bem, mas o confronto
            honesto e amoroso.`),
          questions: [
            'Existe algum ressentimento que você guarda internamente, sem nunca ter conversado abertamente com a pessoa envolvida?',
            'Você prefere guardar rancor em silêncio ou arriscar uma conversa honesta, como a lei recomenda?',
            'O que ajudaria você a "repreender" com amor, sem cair em acusação ou explosão?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Se Assenta na Roda dos Escarnecedores',
            text: t(`Senhor, o Salmo 1 ensina que é bem-aventurado quem
              não anda no conselho dos ímpios nem se assenta na roda dos
              escarnecedores. Dá-me discernimento para escolher as
              vozes e companhias que moldam o meu coração. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 1:1, o afastamento de Deus raramente é
              brusco; começa andando, depois parando, depois assentando.
              Vale vigiar as pequenas influências do dia.`),
            questions: [
              'Que vozes ou ambientes têm enfraquecido a sua sensibilidade espiritual ultimamente?',
              'Como manter compaixão pelas pessoas sem absorver o cinismo ao redor?',
              'Que boa companhia você pode buscar nesta terça-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Como Árvore Junto às Águas',
          text: t(`Senhor, o salmo descreve o bem-aventurado como aquele
            que "tem seu prazer na lei do Senhor, e na sua lei medita de
            dia e noite" — comparado a uma árvore plantada junto às
            correntes de águas, que dá fruto na estação própria. Não é
            esforço convulsivo, mas enraizamento constante. Ajuda-me a
            cultivar esse mesmo hábito de meditação contínua na tua
            Palavra, não como tarefa esporádica, mas como raiz profunda
            que sustenta fruto duradouro. Amém.`),
        },
        meditation: {
          prompt: t(`A árvore do salmo não produz fruto imediatamente após
            ser plantada — a imagem sugere tempo de enraizamento antes da
            fruta aparecer "na estação própria".`),
          questions: [
            'A sua meditação na Palavra de Deus tem sido raiz constante ou esforço esporádico apenas em momentos de crise?',
            'Você já experimentou frustração por não ver "fruto" imediato de uma disciplina espiritual? O que essa imagem ensina sobre tempo e paciência?',
            'O que significaria, na prática, plantar-se "junto às correntes de águas" nesta fase da sua vida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Aprovados por Deus para o Evangelho',
            text: t(`Senhor, Paulo escreve que fomos aprovados por Deus
              para que o evangelho nos fosse confiado; por isso falamos
              não para agradar aos homens, mas a Deus, que prova os
              nossos corações. Livra-me da escravidão do aplauso. Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 2:4, quem vive diante dos
              olhos de Deus ganha liberdade para falar e agir com
              integridade, sem depender da aprovação humana.`),
            questions: [
              'Onde você tem buscado agradar mais às pessoas do que a Deus?',
              'Que alívio traz lembrar que Deus conhece o seu coração?',
              'Como agir com integridade simples nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Como uma Ama que Acaricia',
          text: t(`Senhor, Paulo descreve seu ministério com uma imagem
            terna: "nos apresentamos brandos entre vós, qual ama que
            acaricia seus próprios filhos." Ele tinha autoridade
            apostólica, mas escolheu ternura, não imposição — "de boa
            vontade desejávamos comunicar-vos não somente o evangelho de
            Deus, mas ainda as nossas próprias almas." Ensina-me esse
            modelo de influência: não busca de poder ou controle, mas
            entrega genuína de mim mesmo por quem sirvo. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo, com autoridade real para exigir respeito como
            apóstolo, escolhe explicitamente a imagem mais terna e menos
            hierárquica possível para descrever sua liderança.`),
          questions: [
            'Você associa liderança ou influência mais a autoridade exigida ou a ternura oferecida?',
            'Existe alguém sob sua influência — filho, aluno, liderado — que precisaria de mais ternura e menos exigência de você?',
            'O que significaria "comunicar não apenas a mensagem, mas a própria alma" em alguma relação que você tem hoje?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Sem Palavras de Lisonja nem Avareza',
            text: t(`Senhor, Paulo lembra que nunca usou "palavras de
              lisonja" nem "pretexto de avareza" diante da igreja.
              Purifica as minhas intenções de todo interesse oculto
              quando sirvo ou converso com os outros. Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 2:5, a transparência diante de
              Deus protege o serviço cristão da manipulação e da busca
              por vantagem pessoal.`),
            questions: [
              'Você tem sido sincero nos seus elogios e no seu serviço?',
              'Que intenção escondida precisa ser entregue a Deus hoje?',
              'Como servir com mãos limpas nesta quinta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'De Quem É Filho o Cristo?',
          text: t(`Senhor Jesus, depois de responder sobre o grande
            mandamento, viraste a pergunta aos fariseus: "De quem é
            filho o Cristo?" e mostraste, pela própria Escritura deles,
            que o Messias era mais do que descendente de Davi — era
            também Senhor de Davi. "Ninguém podia responder-lhe palavra."
            A tua identidade escapa às categorias fáceis que tentamos te
            encaixar. Ajuda-me a não reduzir quem tu és a explicações
            confortáveis demais, mas a permanecer aberto ao mistério
            real da tua pessoa. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus usa a própria autoridade das Escrituras que
            seus interlocutores respeitavam para expandir, não contradizer,
            a compreensão deles sobre o Messias — o confronto não é
            hostil, é revelador.`),
          questions: [
            'Você já tentou encaixar Jesus numa categoria confortável demais — apenas professor, apenas exemplo moral — que reduz quem ele realmente é?',
            'O que significa para você que Jesus é, ao mesmo tempo, "filho de Davi" (humano, histórico) e "Senhor de Davi" (divino, eterno)?',
            'Como você mantém abertura ao mistério de Cristo, sem tentar simplificá-lo demais?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'As Suas Folhas Não Murcham',
            text: t(`Senhor, o Salmo 1 promete que a árvore plantada junto
              às águas tem folhas que não murcham, e tudo o que faz
              prospera. Sustenta a minha vitalidade em ti mesmo nos dias
              secos desta sexta-feira. Amém.`),
          },
          meditation: {
            prompt: t(`No Salmo 1:3, a folha não murcha porque a raiz está
              em contato contínuo com a água. A constância vem da fonte,
              não do clima externo.`),
            questions: [
              'O que tem mantido a sua alma hidratada em Deus esta semana?',
              'Onde você sente que as "folhas" estão secando por falta de raiz?',
              'Pelo que você pode agradecer hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Santidade que Ama',
          text: t(`Senhor, esta semana uniu a santidade prática de
            Levítico ao grande mandamento do amor, a imagem da árvore
            enraizada à ternura pastoral de Paulo. No fim, tudo aponta
            para a mesma verdade: amar a ti e ao próximo não são deveres
            separados, mas uma única raiz que produz fruto visível na
            justiça cotidiana. Que eu leve, para a semana que começa, o
            amor que se enraíza e se manifesta em ação concreta. Amém.`),
        },
        meditation: {
          prompt: t(`Do mandamento duplo do amor à imagem da árvore junto
            às águas, a semana conectou consistentemente meditação
            interior e fruto exterior — a fé genuína sempre produz os
            dois.`),
          questions: [
            'Qual dos temas desta semana — o grande mandamento, a santidade prática, ou a ternura pastoral de Paulo — mais moldou sua forma de ver o próximo?',
            'Que "fruto" concreto de amor você quer que sua fé produza na semana que começa?',
            'Como você quer equilibrar, daqui para frente, meditação profunda na Palavra e ação prática de justiça e amor?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Destes Dois Depende Toda a Lei',
            text: t(`Senhor Jesus, fecho esta semana lembrando que de
              amar a Deus e ao próximo "dependem toda a lei e os
              profetas." Simplifica o meu coração neste fim de semana
              para que o amor seja a minha régua. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 22:40, toda a Escritura converge para o
              amor. Quando o amor governa, a obediência deixa de ser
              fardo.`),
            questions: [
              'O que você quer agradecer ao Senhor ao encerrar esta semana?',
              'Como você pode amar alguém de forma concreta neste fim de semana?',
              'Como entrar no domingo em paz?',
            ],
          },
        },
      },
    },
  ],

  // Semana Próprio 3 — Deuteronômio 30:15-20 · Salmo 131 · 1 Coríntios 4:1-5 · Mateus 6:24-34
  3: [
    {
      default: {
        prayer: {
          title: 'Não Vos Inquieteis',
          text: t(`Senhor Jesus, disseste: "Ninguém pode servir a dois
            senhores... não podeis servir a Deus e às riquezas." E logo
            depois: "não estejais ansiosos quanto à vossa vida." As duas
            coisas andam juntas — a ansiedade constante muitas vezes
            revela a quem realmente sirvo. Examina os meus medos sobre
            comida, roupa, futuro, segurança: quanto disso é cuidado
            responsável, e quanto é escravidão disfarçada de prudência?
            Ensina-me a buscar primeiro o teu Reino, confiando que o
            resto se ordena a partir daí. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não condena o trabalho ou o planejamento — ele
            aponta para as aves e os lírios como quem não trabalha em
            vão, mas também não se consome de ansiedade. A confiança não
            é passividade.`),
          questions: [
            'A que "senhor" — dinheiro, aprovação, controle — você tem servido sem perceber, pela quantidade de ansiedade que ele produz em você?',
            'O que mudaria se você tratasse a ansiedade recorrente como sintoma, não como destino inevitável?',
            'O que significa, para você hoje, "buscar primeiro o Reino de Deus" numa decisão prática específica?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Pai Sabe do Que Necessitais',
            text: t(`Pai, Jesus lembrou que os gentios buscam todas
              essas coisas com ansiedade, mas nós temos um Pai celestial
              que sabe do que precisamos antes mesmo de pedirmos. Cura a
              minha orfandade prática que age como se eu estivesse
              sozinho no mundo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 6:32, o antídoto contra a ansiedade não
              é a indiferença estoica, mas a paternidade de Deus: "o
              vosso Pai celestial sabe".`),
            questions: [
              'Em que área da vida você tem agido como se não tivesse um Pai que cuida?',
              'Como a certeza de que Deus já conhece a sua necessidade muda a forma como você ora hoje?',
              'Que preocupação você pode entregar explicitamente ao cuidado do Pai neste domingo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Escolhe a Vida',
          text: t(`Senhor, através de Moisés puseste diante do teu povo
            uma escolha clara: "a vida e o bem, a morte e o mal...
            escolhe, pois, a vida." Não é escolha única e distante, mas
            decisão renovada a cada dia — amar-te, andar nos teus
            caminhos, apegar-me a ti, "pois ele é a tua vida." Reconheço
            que muitas das minhas pequenas escolhas diárias, somadas,
            apontam mais para a morte do que para a vida que prometes.
            Ajuda-me a escolher, hoje, de forma concreta. Amém.`),
        },
        meditation: {
          prompt: t(`O texto trata a escolha entre vida e morte não como
            evento único, mas como orientação constante — "amando",
            "obedecendo", "apegando-se" são verbos contínuos, não atos
            isolados.`),
          questions: [
            'Que escolha pequena e repetida no seu dia a dia, somada ao longo do tempo, tem apontado mais para a morte do que para a vida?',
            'O que significa, na prática, "apegar-se" a Deus — não apenas acreditar nele, mas se agarrar a ele?',
            'Que decisão concreta de hoje você pode reorientar na direção da vida que Deus oferece?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Palavra Está Perto de Ti',
            text: t(`Senhor, em Deuteronômio 30 disseste que o teu
              mandamento não está longe demais, além do mar ou acima dos
              céus, mas perto — na nossa boca e no nosso coração.
              Livra-me de complicar a obediência para adiar o que já
              sei que devo fazer. Amém.`),
          },
          meditation: {
            prompt: t(`Muitas vezes usamos a desculpa de que a vontade
              de Deus é misteriosa demais, quando o que falta é
              obedecer ao que já está claro e perto.`),
            questions: [
              'Que instrução simples de Deus você tem tratado como "complicada" para não praticar?',
              'O que já está na sua boca e no seu coração hoje esperando apenas um passo de obediência?',
              'Como simplificar a sua fidelidade nesta segunda-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Alma Sossegada',
          text: t(`Senhor, o salmista descreve uma alma que desistiu de
            se ocupar "de assuntos grandes e maravilhosos demais" para
            si, e em vez disso "acalmou e sossegou" — "qual criança
            desmamada sobre o seio de sua mãe." Não é resignação
            derrotada, mas descanso confiante. Reconheço quanto da minha
            própria inquietação vem de tentar controlar o que não me
            cabe controlar. Ensina-me esse mesmo sossego — não porque
            entendo tudo, mas porque confio em quem entende. Amém.`),
        },
        meditation: {
          prompt: t(`A imagem de uma criança já desmamada — que não chora
            mais exigindo o peito, mas simplesmente descansa no colo da
            mãe — descreve uma confiança que já não precisa de prova
            constante.`),
          questions: [
            'Você se ocupa de "assuntos grandes demais" — preocupações que não estão sob seu controle real?',
            'O que ajudaria você a passar de uma fé que "exige provas constantes" para uma fé que "descansa no colo"?',
            'Como seria, hoje, praticar esse sossego específico numa área de ansiedade recorrente?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Espero no Senhor Desde Agora',
            text: t(`Senhor, o Salmo 131 termina chamando todo o povo:
              "espera, ó Israel, no Senhor, desde agora e para sempre."
              Que a paz que encontro em ti não fique trancada só em mim,
              mas transborde em esperança firme para quem caminha ao meu
              lado. Amém.`),
          },
          meditation: {
            prompt: t(`O sossego interior do salmista não é isolamento
              egoísta; ele se torna convite comunitário à esperança em
              Deus.`),
            questions: [
              'A sua fé tem gerado paz e esperança nas pessoas que convivem com você?',
              'Quem ao seu redor precisa hoje de uma presença calma que aponte para a fidelidade de Deus?',
              'O que significa esperar no Senhor "desde agora", sem adiar a confiança para depois?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Despenseiros Fiéis',
          text: t(`Senhor, Paulo escreve que o que se requer dos
            despenseiros dos mistérios de Deus "é que cada um seja
            encontrado fiel" — e acrescenta: "nada julgueis antes do
            tempo." Reconheço a tentação de me julgar, e de julgar
            outros, por resultados visíveis, quando tu pedes apenas
            fidelidade no que foi confiado. Livra-me da ansiedade de
            precisar provar meu valor por conquistas, e da pressa de
            julgar antes que a verdade venha à luz. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo distingue claramente entre ser fiel (o que é
            pedido) e ser bem-sucedido aos olhos humanos (o que
            frequentemente se cobra) — "mui pouco se me dá de ser
            julgado por vós."`),
          questions: [
            'Você mede seu próprio valor mais pela fidelidade nas pequenas coisas ou pelos resultados visíveis que consegue mostrar?',
            'Existe algum julgamento precipitado — sobre você mesmo ou sobre outra pessoa — que você precisa suspender "até que venha o Senhor"?',
            'O que significaria, hoje, ser um "despenseiro fiel" numa responsabilidade específica que você tem?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Livre da Autojustificação',
            text: t(`Senhor, Paulo afirma em 1 Coríntios 4 que nem ele
              mesmo se julga, pois "quem me julga é o Senhor". Liberta-me
              tanto da vaidade de me aplaudir quanto da crueldade de me
              condenar o tempo todo. Descanso no teu juízo justo e
              misericordioso. Amém.`),
          },
          meditation: {
            prompt: t(`Quando entendemos que o veredicto final pertence
              ao Senhor, somos libertos do tribunal exaustivo da nossa
              própria consciência e da opinião alheia.`),
            questions: [
              'Você costuma ser um juiz mais severo consigo mesmo do que a própria Palavra de Deus é?',
              'Como a liberdade de Paulo diante dos tribunais humanos muda a forma como você trabalha hoje?',
              'O que você precisa entregar ao Senhor para parar de se autojustificar?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Olhai para as Aves do Céu',
          text: t(`Senhor Jesus, apontaste para as aves que "não semeiam,
            nem ceifam" e para os lírios que "não trabalham nem fiam" —
            e ainda assim são cuidados e vestidos com esplendor. "Não
            valeis vós muito mais do que elas?" Não é chamado à
            preguiça, mas lembrete de que a tua providência antecede o
            meu esforço. Ajuda-me a trabalhar sem a ansiedade de que
            tudo depende só de mim. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não usa as aves e os lírios para ensinar
            passividade, mas para relativizar a ansiedade — a natureza
            trabalha (as aves buscam alimento), mas não se consome de
            preocupação sobre o resultado.`),
          questions: [
            'O que diferencia, na sua vida, trabalho responsável de ansiedade que consome sem necessidade?',
            'Você já parou para observar, de verdade, algum sinal simples da provisão de Deus — como Jesus pede que se observe as aves e os lírios?',
            '"Não valeis vós muito mais do que elas?" — você vive como se acreditasse nisso?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Quem Pode Acrescentar Um Côvado?',
            text: t(`Senhor Jesus, perguntaste com realismo: "qual de
              vós, por ansioso que esteja, pode acrescentar um côvado ao
              curso da sua vida?" A ansiedade promete controle, mas não
              entrega nada além de cansaço. Ensina-me a trocar a
              preocupação estéril pela oração confiante. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 6:27, Jesus expõe a inutilidade prática
              da ansiedade: ela consome energia hoje sem alterar em nada
              o tamanho da nossa história.`),
            questions: [
              'Qual preocupação atual está consumindo suas forças sem produzir nenhuma solução real?',
              'O que você pode fazer concretamente hoje e o que precisa reconhecer que está fora do seu alcance?',
              'Como transformar esse pensamento ansioso em um pedido simples de oração agora?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Basta a Cada Dia o Seu Mal',
          text: t(`Senhor, terminaste o ensino sobre ansiedade com uma
            frase que soa quase severa em sua simplicidade: "não vos
            inquieteis, pois, pelo dia de amanhã... basta a cada dia o
            seu mal." Não prometes ausência de dificuldade, mas
            suficiência de graça para o dia presente. Ajuda-me a viver
            hoje, plenamente, sem emprestar do amanhã as preocupações que
            ainda não chegaram. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não nega que cada dia terá seu próprio "mal" —
            reconhece isso abertamente — mas ensina a enfrentá-lo um dia
            de cada vez, não acumulado com as preocupações futuras.`),
          questions: [
            'Quanto da sua ansiedade de hoje pertence, na verdade, a preocupações sobre o futuro que ainda não chegou?',
            'O que significaria, na prática, viver "um dia de cada vez" nesta semana específica?',
            'Que graça você já recebeu hoje que confirma que Deus supre o suficiente para o dia presente?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Todas Estas Coisas Vos Serão Acrescentadas',
            text: t(`Senhor, tu não desprezaste as nossas necessidades
              diárias, mas colocaste tudo na ordem certa: primeiro o
              Reino e a justiça, e o resto como acréscimo das tuas mãos.
              Reordena os meus desejos nesta sexta-feira. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 6:33, Deus não pede que ignoremos o pão
              de cada dia, mas que não façamos dele o nosso deus. Quando
              o Reino é o centro, todo o resto encontra o seu lugar.`),
            questions: [
              'O que tem ocupado o primeiro lugar na sua atenção esta semana?',
              'Como seria buscar a justiça do Reino no seu trabalho ou família hoje?',
              'Que "acréscimo" da bondade de Deus você pode agradecer agora?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Buscar Primeiro o Reino',
          text: t(`Senhor, esta semana trouxe a escolha entre servir a
            dois senhores, a decisão diária entre vida e morte, o
            sossego de uma alma que já não exige provas, e a fidelidade
            pedida a um despenseiro. Termino pedindo o que Jesus
            ensinou como prioridade acima de todas: que eu busque
            primeiro o teu Reino e a tua justiça, confiando que o resto
            se ordena a partir daí. Amém.`),
        },
        meditation: {
          prompt: t(`Do "escolhe a vida" de Deuteronômio ao "buscai
            primeiro o Reino" de Jesus, a semana inteira girou em torno
            da mesma pergunta: o que realmente governa as suas escolhas
            diárias?`),
          questions: [
            'Qual dos temas desta semana — a escolha entre vida e morte, o sossego da alma, ou a confiança nas aves e lírios — mais desafiou sua ansiedade específica?',
            'O que significaria, concretamente, "buscar primeiro o Reino" na semana que começa?',
            'Como você quer levar o sossego do Salmo 131 para os próximos dias, mesmo em meio a incertezas reais?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Apegar-se ao Senhor Que É a Tua Vida',
            text: t(`Senhor, ao encerrar esta semana, ecoa a palavra de
              Moisés: "ama ao Senhor teu Deus e apega-te a ele, pois ele
              é a tua vida." Mais do que resolver os meus problemas, tu
              mesmo és a minha vida. Firma o meu coração em ti. Amém.`),
          },
          meditation: {
            prompt: t(`Deuteronômio 30:20 resume toda a espiritualidade
              bíblica numa frase: Deus não é apenas o meio para uma vida
              melhor — ele mesmo é a nossa vida.`),
            questions: [
              'Você tem buscado a Deus mais pelo que ele resolve ou por quem ele é?',
              'O que desta semana você quer guardar no coração antes do próximo domingo?',
              'Como você pode descansar hoje na presença daquele que é a sua vida?',
            ],
          },
        },
      },
    },
  ],

  // Semana Próprio 4 — Gênesis 6:9-22; 7:24; 8:14-19 · Salmo 46 · Romanos 1:16-17; 3:22b-28, (29-31) · Mateus 7:21-29
  4: [
    {
      default: {
        prayer: {
          title: 'Casa Sobre a Rocha',
          text: t(`Senhor Jesus, ensinaste que ouvir as tuas palavras não
            basta — "todo aquele que ouve estas minhas palavras e as
            põe em prática, será comparado a um homem prudente, que
            edificou a casa sobre a rocha." As tempestades vêm igual
            para os dois construtores; a diferença aparece só na hora do
            teste. Examina o fundamento sobre o qual tenho construído
            minha vida — convicções ouvidas mas nunca praticadas, ou
            obediência real que resiste à tempestade. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não distingue os dois construtores pela
            quantidade de conhecimento ("estas minhas palavras" são as
            mesmas para ambos) — a diferença é inteiramente sobre prática,
            não sobre informação.`),
          questions: [
            'Que ensinamento de Jesus você conhece bem, mas ainda não colocou em prática de forma consistente?',
            'Como você reconheceria, na sua própria vida, se está construindo sobre a rocha ou sobre a areia?',
            'Que "tempestade" atual está revelando a solidez — ou a fragilidade — do que você construiu?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Nem Todo o Que Diz: Senhor, Senhor',
            text: t(`Senhor Jesus, advertiste que nem todo o que diz
              "Senhor, Senhor" entrará no Reino, mas aquele que faz a
              vontade do Pai. Livra-me de confundir vocabulário cristão
              com obediência real. Que a minha boca e as minhas mãos
              caminhem na mesma direção hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 7:21-23, é possível até realizar obras
              religiosas impressionantes sem nunca ter conhecido a
              intimidade da obediência ao Pai.`),
            questions: [
              'Onde há distância hoje entre o que você confessa com os lábios e o que pratica no dia a dia?',
              'O que significa para você "fazer a vontade do Pai" nas decisões desta semana?',
              'Como cultivar uma fé que não seja apenas discurso, mas obediência simples?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Andava com Deus',
          text: t(`Senhor, de Noé se diz simplesmente: "era homem justo e
            perfeito em suas gerações, e andava com Deus" — numa geração
            inteira corrompida, ele foi exceção. Não escolheu a
            integridade porque era fácil ou popular, mas porque
            cultivava proximidade contigo em meio a um mundo que se
            afastava. Ensina-me essa mesma integridade que não depende
            da aprovação da maioria, mas de caminhar contigo mesmo
            quando isso me deixa sozinho. Amém.`),
        },
        meditation: {
          prompt: t(`O texto não descreve Noé como perfeito em sentido
            absoluto, mas como alguém que "andava com Deus" — uma
            relação contínua e ativa, não um estado estático de
            perfeição moral.`),
          questions: [
            'Você já se sentiu como Noé — íntegro numa direção diferente da maioria ao seu redor? Como lidou com isso?',
            'O que significa, na prática, "andar com Deus" — não apenas acreditar nele, mas caminhar continuamente ao lado dele?',
            'Que influência ao seu redor tem te puxado para longe da integridade que Deus pede?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Terra Estava Cheia de Violência',
            text: t(`Senhor, antes do dilúvio, viste que a terra estava
              corrompida e cheia de violência. Obrigado porque não és
              indiferente à injustiça nem à dor dos oprimidos. Guarda o
              meu coração de se acostumar com a dureza do mundo ou de
              reproduzi-la em casa. Amém.`),
          },
          meditation: {
            prompt: t(`O juízo de Gênesis 6 não é capricho arbitrário, mas
              resposta de um Deus santo diante de um mundo tomado pela
              violência.`),
            questions: [
              'A que formas de violência ou injustiça você sente que tem se acostumado sem reagir em oração?',
              'Como você pode ser instrumento de mansidão e paz no seu ambiente hoje?',
              'O que precisa ser purificado nas suas próprias palavras e atitudes?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Arca no Meio do Juízo',
          text: t(`Senhor, ordenaste a Noé que construísse uma arca —
            instrução estranha, trabalho longo, sem sinal visível de
            chuva no horizonte. Ele obedeceu mesmo sem ver ainda o
            motivo completo. Reconheço que às vezes me peço provas antes
            de obedecer, quando tu pedes obediência antes da prova
            aparecer. Ensina-me a construir o que me pedes, mesmo quando
            o céu ainda está limpo e ninguém mais entende por quê. Amém.`),
        },
        meditation: {
          prompt: t(`Noé construiu a arca ao longo de anos, presumivelmente
            debaixo de zombaria, sem nenhuma evidência climática de que
            o dilúvio viria — a obediência precedeu inteiramente a
            confirmação visível.`),
          questions: [
            'Existe algo que Deus pede que você comece a construir hoje, mesmo sem ver ainda plenamente o motivo?',
            'Como você lida com a zombaria ou o ceticismo de quem não entende sua obediência a Deus?',
            'O que ajudaria você a perseverar numa obediência de longo prazo, como a construção da arca?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Lembrou-se Deus de Noé',
            text: t(`Senhor, depois de meses de águas cobrindo tudo, "se
              lembrou Deus de Noé" e fez soprar um vento sobre a terra.
              Nos meus períodos de espera longa, em que parece que nada
              muda, firma a minha fé na certeza de que tu nunca te
              esqueces dos teus. Amém.`),
          },
          meditation: {
            prompt: t(`Na Bíblia, "Deus se lembrou" não significa que ele
              havia esquecido, mas que chegou a hora marcada da sua
              ação fiel em favor da aliança.`),
            questions: [
              'Em que espera prolongada você tem se sentido esquecido dentro da "arca"?',
              'Como a fidelidade de Deus em Gênesis 8 renova a sua paciência hoje?',
              'O que você pode fazer com fidelidade hoje enquanto espera as águas baixarem?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Deus É o Nosso Refúgio',
          text: t(`Senhor, o salmo declara: "Deus é o nosso refúgio e
            fortaleza, socorro bem presente na angústia. Pelo que não
            temeremos, ainda que a terra se mude." Mesmo quando tudo ao
            redor parece instável — nações bramindo, reinos se
            abalando — tu permaneces o rio que alegra a cidade de Deus.
            Que eu não busque estabilidade nas circunstâncias que mudam,
            mas em ti, que não mudas. Aquieta-me, e ensina-me a saber
            que és Deus. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo não nega o caos real — "bramam nações,
            reinos se abalam" — mas insiste que, no meio dele, há um rio
            que não seca, uma cidade que não é abalada.`),
          questions: [
            'Que instabilidade externa você está enfrentando que testa sua confiança em Deus como refúgio?',
            '"Aquietai-vos, e sabei que eu sou Deus" — o que ajudaria você a praticar essa quietude hoje?',
            'Onde você tem buscado refúgio que não seja genuinamente seguro, mesmo parecendo sólido?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Aquietai-vos e Sabei Que Eu Sou Deus',
            text: t(`Senhor, no meio do barulho das nações e das minhas
              próprias lutas, ordenas: "aquietai-vos, e sabei que eu sou
              Deus". Desarma as minhas mãos que querem resolver tudo na
              força e ensina-me a descansar na tua soberania. Amém.`),
          },
          meditation: {
            prompt: t(`"Aquietai-vos" no Salmo 46:10 significa literalmente
              "soltai as armas, baixai os braços". A paz começa quando
              paramos de tentar ser deus da nossa própria história.`),
            questions: [
              'Que "armas" de controle ou autodefesa você precisa soltar hoje diante de Deus?',
              'Por que é tão difícil ficar quieto quando as circunstâncias parecem fora do lugar?',
              'Como você pode praticar cinco minutos de silêncio diante de Deus hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'O Justo Viverá da Fé',
          text: t(`Senhor, Paulo declara sem hesitação: "não me
            envergonho do evangelho, pois é o poder de Deus para
            salvação de todo aquele que crê." E acrescenta a verdade que
            moveria toda a Reforma: "o justo viverá da fé." Não é
            conquista minha, mas dom recebido pela fé, de fé em fé.
            Livra-me de qualquer vergonha em declarar essa verdade, e
            ensina-me a viver, de fato, pela fé que professo. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo escreve isso como alguém que já enfrentou
            rejeição e perseguição por causa do evangelho — "não me
            envergonho" é declaração feita com plena consciência do
            custo social de proclamá-lo.`),
          questions: [
            'Existe algum contexto em que você sente vergonha, mesmo sutil, de declarar sua fé?',
            'O que significa, na prática do seu dia a dia, "viver da fé" e não apenas professá-la teoricamente?',
            'Como o evangelho já se mostrou "poder de Deus" concretamente na sua própria vida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'De Fé em Fé',
            text: t(`Senhor, a tua justiça se revela no evangelho "de fé em
              fé" — do primeiro passo até o último, tudo é confiança em
              ti. Não permitas que eu comece pela graça e tente terminar
              no meu próprio esforço. Amém.`),
          },
          meditation: {
            prompt: t(`"De fé em fé" (Rm 1:17) mostra que a fé não é apenas
              a porta de entrada da vida cristã, mas o próprio ar que
              respiramos todos os dias.`),
            questions: [
              'Em que área você começou confiando em Deus, mas voltou a carregar o peso sozinho?',
              'O que significa dar hoje o próximo passo "de fé em fé"?',
              'Como a certeza da justiça de Cristo recebida pela fé traz alívio para a sua consciência?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Justificados Gratuitamente',
          text: t(`Senhor, Paulo escreve que somos "justificados
            gratuitamente pela sua graça, mediante a redenção que há em
            Cristo Jesus" — não há distinção, "porque todos pecaram e
            destituídos estão da glória de Deus." A justificação não
            vem de méritos acumulados, mas de dom recebido. Liberta-me
            da tentação constante de tentar merecer o que já me foi dado
            gratuitamente, e ensina-me a viver a partir da graça, não em
            busca dela. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo insiste que "não há distinção" entre judeus e
            gentios diante do pecado e da graça — a justificação pela fé
            nivela toda pretensão de superioridade baseada em mérito
            próprio.`),
          questions: [
            'Você vive como se precisasse constantemente merecer o amor de Deus, ou descansa na graça já dada?',
            'Existe alguma comparação de mérito espiritual — "sou melhor que fulano" — que essa verdade da graça igualitária confronta em você?',
            'O que significaria hoje agir a partir da graça recebida, não em busca de aprovação?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Onde Está a Jactância? Foi Excluída',
            text: t(`Senhor, diante da cruz de Cristo, Paulo pergunta:
              "onde está a jactância? Foi de todo excluída." A graça
              mata o meu orgulho pela raiz e me coloca no mesmo chão que
              qualquer outro pecador perdoado. Ensina-me a humildade
              alegre de quem vive de favor. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 3:27, a lei da fé exclui qualquer
              vanglória. Quem entende que foi salvo de graça não tem
              como olhar para o lado com superioridade.`),
            questions: [
              'Que forma sutil de orgulho espiritual ainda tenta sobreviver no seu coração?',
              'Como a graça gratuita torna você mais misericordioso com os erros dos outros hoje?',
              'Pelo que você pode agradecer hoje reconhecendo que tudo é dom?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Fundamento na Rocha',
          text: t(`Senhor, esta semana trouxe a integridade silenciosa de
            Noé, a obediência que constrói sem ver o motivo completo, o
            refúgio seguro em meio à instabilidade, e a justificação
            gratuita pela fé. Termino pedindo: que eu construa minha
            vida sobre a rocha da tua Palavra praticada, não apenas
            ouvida — andando contigo, como Noé, mesmo quando o mundo ao
            redor se corrompe. Amém.`),
        },
        meditation: {
          prompt: t(`De Noé, que andou com Deus em meio à corrupção geral,
            à parábola da casa sobre a rocha, a semana inteira ensinou
            que fé genuína se prova na prática consistente, não na
            circunstância favorável.`),
          questions: [
            'Qual dos temas desta semana — a integridade de Noé, o refúgio seguro, ou a justificação pela graça — mais moldou sua semana?',
            'Que "casa" você está construindo agora — sobre rocha ou sobre areia — e o que precisaria mudar?',
            'Como você quer "andar com Deus" de forma mais intencional nos próximos dias?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ensinava Como Quem Tem Autoridade',
            text: t(`Senhor Jesus, ao terminar o Sermão do Monte, as
              multidões se admiraram porque ensinavas como quem tem
              autoridade, e não como os escribas. Que a tua Palavra não
              seja apenas mais uma opinião na minha semana, mas a voz
              soberana que governa a minha casa. Amém.`),
          },
          meditation: {
            prompt: t(`Mateus 7:28-29 fecha o Sermão do Monte destacando a
              autoridade singular de Jesus: ele não cita outros rabinos;
              ele fala como o próprio Senhor da aliança.`),
            questions: [
              'Em que área da sua vida a palavra de Jesus ainda compete com outras opiniões em pé de igualdade?',
              'O que desta semana você quer levar como compromisso prático para o domingo?',
              'Como responder hoje com reverência e alegria à autoridade mansa de Cristo?',
            ],
          },
        },
      },
    },
  ],

  // Semana Próprio 6 — Gênesis 18:1-15, (21:1-7) · Salmo 116:1-2, 12-19 · Romanos 5:1-8 · Mateus 9:35-10:8, (9-23)
  6: [
    {
      default: {
        prayer: {
          title: 'A Seara É Grande',
          text: t(`Senhor Jesus, vendo as multidões, "compadeceste-te
            delas, porque andavam desgarradas e espalhadas como ovelhas
            que não têm pastor" — e disseste aos discípulos: "a seara é
            grande, mas os trabalhadores são poucos." Depois os enviaste
            com autoridade para curar e anunciar. Não me chamas a
            observar a necessidade à distância, mas a ser enviado nela.
            Desperta em mim a mesma compaixão que viste, e a disposição
            de ser resposta à oração por trabalhadores. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus pede que os discípulos orem por mais
            trabalhadores — e no versículo seguinte, os envia a eles
            mesmos. A oração pela necessidade alheia frequentemente
            precede o próprio envio de quem ora.`),
          questions: [
            'Você já orou por uma necessidade e, olhando para trás, percebeu que a resposta começou com o seu próprio envio?',
            'Que "seara" ao seu redor você tem visto com compaixão, mas ainda não se sentiu enviado a ela?',
            'O que significaria, hoje, oferecer-se como trabalhador em vez de apenas observar a necessidade?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'De Graça Recebestes, de Graça Dai',
            text: t(`Senhor Jesus, ao enviar os doze, ordenaste: "de graça
              recebestes, de graça dai." Liberta-me de transformar o que
              me deste em moeda de troca ou privilégio fechado. Que a
              generosidade que recebi de ti flua livremente através das
              minhas mãos hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 10:8, a regra do Reino é simples: ninguém
              comprou a graça que recebeu, portanto ninguém tem o
              direito de cobrá-la dos outros.`),
            questions: [
              'O que você recebeu de graça de Deus (perdão, tempo, dons) que tem segurado só para si?',
              'Como seria praticar o "de graça dai" em uma relação concreta neste domingo?',
              'Por que é tão libertador servir sem esperar reconhecimento em troca?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Três Visitantes ao Meio-Dia',
          text: t(`Senhor, apareceste a Abraão "no maior calor do dia" —
            momento incômodo, sem aviso — e ele correu ao encontro dos
            visitantes, ofereceu água, sombra e uma refeição preparada
            às pressas. A hospitalidade dele não calculou o custo antes
            de agir. Ensina-me essa mesma prontidão para acolher — não
            esperando o momento conveniente, mas respondendo à
            oportunidade de servir assim que ela aparece. Amém.`),
        },
        meditation: {
          prompt: t(`Abraão não sabia, no início, que estava recebendo o
            próprio Senhor — sua hospitalidade generosa precedeu
            qualquer reconhecimento de quem realmente visitava sua
            tenda.`),
          questions: [
            'Você tende a hospedar e servir de forma calculada, ou com a prontidão espontânea de Abraão?',
            'Que oportunidade de acolhida você já deixou passar por chegar em "hora inconveniente"?',
            'Como Abraão, você já serviu alguém sem saber o alcance real do que estava fazendo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Passes Adiante do Teu Servo',
            text: t(`Senhor, Abraão suplicou à porta da tenda: "se achei
              graça aos teus olhos, rogo-te que não passes adiante do
              teu servo." Quero ter essa mesma fome pela tua presença no
              meio do dia comum. Fica comigo hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 18:3, Abraão não deixa o momento passar:
              ele pede que o Senhor pare e fique. A intimidade com Deus
              também se cultiva nessa insistência humilde.`),
            questions: [
              'Você tem deixado o Senhor "passar adiante" na correria dos seus dias sem convidá-lo a ficar?',
              'O que mudaria na sua segunda-feira se você parasse alguns minutos para acolher a presença de Deus?',
              'Quem hoje precisa de uma mesa aberta e de um ouvido atento da sua parte?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Há Coisa Demasiado Maravilhosa?',
          text: t(`Senhor, quando Sara riu, descrente, ao ouvir que
            teria um filho na velhice, tua pergunta ecoou através dos
            séculos: "Há, porventura, coisa demasiado maravilhosa para
            o Senhor?" Reconheço as vezes em que também rio, por dentro,
            diante de promessas tuas que parecem biologicamente ou
            circunstancialmente impossíveis. Perdoa minha incredulidade
            disfarçada de realismo, e renova em mim a fé de que nada é
            maravilhoso demais para ti. Amém.`),
        },
        meditation: {
          prompt: t(`Deus não repreende Sara com dureza pelo riso
            descrente — apenas faz a pergunta que expõe, com gentileza,
            o tamanho real do seu próprio poder comparado à
            impossibilidade que ela via.`),
          questions: [
            'Que promessa de Deus você já riu por dentro, achando-a impossível demais para se realizar?',
            'Como a pergunta "há coisa demasiado maravilhosa para o Senhor?" muda a forma como você encara essa situação?',
            'O que significaria hoje voltar a esperar por algo que você desistiu de esperar por parecer impossível?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Por Que Se Riu Sara?',
            text: t(`Senhor, quando Sara negou ter rido por medo, tu
              respondente com firmeza e verdade: "não é assim; porque
              riste." Livra-me de esconder a minha incredulidade atrás de
              desculpas piedosas. Ensina-me a trazer as minhas dúvidas
              honestamente diante de ti. Amém.`),
          },
          meditation: {
            prompt: t(`Em Gênesis 18:15, Sara tenta negar o próprio riso,
              mas Deus prefere a honestidade da nossa dúvida à máscara da
              aparência religiosa.`),
            questions: [
              'Que dúvida ou cansaço você tem escondido de Deus por medo de parecer sem fé?',
              'Como a honestidade diante de Deus abre caminho para a cura da incredulidade?',
              'O que você precisa confessar hoje sem disfarces?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Amo ao Senhor',
          text: t(`Senhor, o salmista declara com simplicidade: "Amo ao
            Senhor, porque ele ouve a minha voz e a minha súplica."
            Não é amor abstrato, mas resposta a uma experiência real de
            ser ouvido. "Que darei eu ao Senhor por todos os benefícios
            que me tem feito?" — a gratidão nasce de memória concreta,
            não de obrigação vaga. Desperta em mim essa mesma gratidão
            específica pelas vezes em que já me ouviste. Amém.`),
        },
        meditation: {
          prompt: t(`O amor do salmista não é sentimento genérico — nasce
            de uma experiência concreta e lembrada: "porque ele ouve a
            minha voz." A gratidão específica sustenta o amor duradouro.`),
          questions: [
            'Você consegue nomear um momento específico e concreto em que sentiu que Deus "ouviu a sua voz"?',
            'O que significaria "pagar os teus votos ao Senhor" — cumprir um compromisso de gratidão que você fez em oração?',
            'Como cultivar, hoje, esse tipo de amor específico e memorioso, não apenas devoção genérica?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Preciosa É a Vida dos Teus Santos',
            text: t(`Senhor, o Salmo 116 declara que é preciosa aos teus
              olhos a morte dos teus santos — tu não tratas a nossa dor
              nem a nossa fragilidade como algo descartável. Obrigado
              porque cada lágrima nossa tem peso diante de ti. Amém.`),
          },
          meditation: {
            prompt: t(`Em meio à angústia, o salmista descobre que a sua
              vida — e até a sua morte — importa profundamente para
              Deus.`),
            questions: [
              'Em que momento de fraqueza você duvidou de que a sua dor importava para Deus?',
              'Como saber que você é precioso aos olhos do Senhor muda a forma como você enfrenta esta quarta-feira?',
              'Quem hoje precisa ouvir de você que a vida dela tem valor diante de Deus?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Tribulação Produz Perseverança',
          text: t(`Senhor, Paulo escreve que "a tribulação produz a
            perseverança, e a perseverança a experiência, e a experiência
            a esperança." Não é caminho que eu escolheria — preferiria
            esperança sem o percurso da tribulação — mas reconheço que
            és tu quem forma caráter através do que atravesso, não
            apesar disso. Sustenta-me nas tribulações presentes, para
            que produzam em mim o fruto que prometes, não apenas
            desgaste. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo descreve uma sequência causal — tribulação leva
            a perseverança, que leva a experiência, que leva a esperança
            — sugerindo que pular etapas ou evitar a tribulação também
            significa perder o processo de formação.`),
          questions: [
            'Que tribulação atual você tem tentado evitar ou apressar, sem deixar que ela produza o que Deus quer formar?',
            'Olhando para trás, que "esperança" na sua vida você reconhece ter nascido de uma tribulação passada?',
            'O que ajudaria você a confiar nesse processo, mesmo no meio de uma tribulação ainda não resolvida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Temos Paz com Deus por Cristo',
            text: t(`Senhor, justificados pela fé, "temos paz com Deus,
              por nosso Senhor Jesus Cristo." A guerra entre o meu
              coração e a tua santidade foi encerrada na cruz. Ensina-me
              a viver hoje nessa paz conquistada por Cristo. Amém.`),
          },
          meditation: {
            prompt: t(`Antes de ser um sentimento calmo, a "paz com Deus"
              de Romanos 5:1 é um fato objetivo: o fim da inimizade por
              meio da obra de Jesus.`),
            questions: [
              'Você ainda se aproxima de Deus como quem teme um inimigo ou como quem já tem paz pelo sangue de Cristo?',
              'O que muda na sua consciência hoje saber que a paz com Deus já foi estabelecida?',
              'Como levar essa paz para um conflito que você está vivendo nesta semana?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Quando Ainda Éramos Pecadores',
          text: t(`Senhor, Paulo escreve a frase que resume o evangelho:
            "quando éramos ainda pecadores, Cristo morreu por nós." Não
            esperaste que eu melhorasse para me amar; o amor veio
            primeiro, antes de qualquer mérito. "Dificilmente haverá
            quem morra por um justo" — mas tu morreste pelo injusto.
            Que essa certeza sustente minha identidade, não o
            desempenho que ainda tento alcançar. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo contrasta o amor humano, que às vezes se
            arrisca por alguém excepcionalmente bom, com o amor de Cristo,
            que se entregou por quem ainda era inimigo — uma ordem
            invertida de tudo que consideramos razoável.`),
          questions: [
            'Você vive como alguém amado antes do mérito, ou ainda tenta "se tornar digno" do amor que já recebeu?',
            'O que significa, para você, que Cristo morreu especificamente "quando ainda éramos pecadores" — não depois de melhorarmos?',
            'Como essa certeza muda a forma como você trata alguém que considera "indigno" de amor hoje?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Nisso Prova Deus o Seu Amor',
            text: t(`Senhor, o teu amor não ficou apenas em palavras; tu o
              provaste na história, entregando o teu Filho por nós.
              Quando as circunstâncias tentarem me fazer duvidar do teu
              cuidado, volta os meus olhos para a cruz. Amém.`),
          },
          meditation: {
            prompt: t(`Em Romanos 5:8, o verbo está no presente ("prova"):
              a cruz passada continua sendo a demonstração atual e
              definitiva do amor de Deus por nós.`),
            questions: [
              'Que circunstância difícil tem tentado fazer você duvidar do amor de Deus ultimamente?',
              'Por que a cruz é uma prova mais segura do amor de Deus do que o nosso humor ou conforto?',
              'Como você pode responder hoje a esse amor provado na cruz?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Enviados com Compaixão',
          text: t(`Senhor, esta semana trouxe a hospitalidade generosa de
            Abraão, o riso incrédulo de Sara transformado em espanto
            diante do teu poder, a gratidão concreta do salmista, e a
            certeza de que fomos amados antes de merecer. Termino
            pedindo que a mesma compaixão que viste nas multidões
            desgarradas me mova, esta semana, a ser trabalhador na
            seara, não apenas espectador da necessidade. Amém.`),
        },
        meditation: {
          prompt: t(`Da hospitalidade de Abraão ao envio dos discípulos, a
            semana revelou o mesmo padrão: quem recebe generosamente
            também é enviado a servir generosamente.`),
          questions: [
            'Qual dos temas desta semana — a hospitalidade de Abraão, a incredulidade transformada de Sara, ou o envio à seara — mais tocou você?',
            'Que promessa "demasiado maravilhosa" você quer voltar a esperar depois desta semana?',
            'Como você quer viver, nos próximos dias, como alguém enviado — não apenas observando a necessidade ao redor?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ovelhas Sem Pastor',
            text: t(`Senhor Jesus, ao olhar para as multidões cansadas, tu
              não sentiste irritação nem pressa, mas compaixão. Dá-me os
              teus olhos para enxergar as pessoas ao meu redor além das
              minhas tarefas. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 9:36, a compaixão de Jesus nasce do olhar
              atento: ele vê o cansaço real por trás da aparência das
              multidões.`),
            questions: [
              'Você tem olhado para as pessoas ao seu redor com pressa ou com a compaixão de Jesus?',
              'Quem hoje parece "desgarrado e cansado" no seu círculo próximo?',
              'Qual gesto simples de cuidado você pode oferecer antes do fim desta semana?',
            ],
          },
        },
      },
    },
  ],

  // Semana Próprio 20 — Êxodo 16:2-15 · Salmo 105:1-6, 37-45 · Filipenses 1:21-30 · Mateus 20:1-16
  20: [
    {
      default: {
        prayer: {
          title: 'És Mau Porque Eu Sou Bom?',
          text: t(`Senhor Jesus, na parábola dos trabalhadores da vinha,
            quem foi contratado por último recebeu o mesmo salário de
            quem trabalhou o dia inteiro — e os primeiros murmuraram.
            Tu respondeste: "Não te faço injustiça... és mau porque eu
            sou bom?" A tua generosidade não segue a lógica do mérito
            comparado. Examina em mim o ressentimento que às vezes sinto
            quando a tua graça alcança outra pessoa "menos merecedora"
            do que eu acho que sou. Ensina-me a me alegrar com a tua
            bondade, mesmo quando ela não segue minha régua. Amém.`),
        },
        meditation: {
          prompt: t(`Os trabalhadores da primeira hora não foram
            prejudicados — receberam exatamente o combinado. O problema
            não era injustiça; era comparação, que transformou um
            salário justo em motivo de amargura.`),
          questions: [
            'Você já sentiu ressentimento diante da graça de Deus alcançando alguém que você julgava "menos merecedor"?',
            'O que a pergunta "és mau porque eu sou bom?" confronta em você?',
            'Como seria viver mais atento à generosidade recebida e menos à comparação com o que os outros recebem?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Os Últimos Serão Primeiros',
            text: t(`Senhor Jesus, encerraste a parábola lembrando que no
              teu Reino "os últimos serão primeiros, e os primeiros serão
              últimos." Desarma o meu orgulho de querer sempre o lugar
              da frente e ensina-me a servir sem exigir prioridade.
              Amém.`),
          },
          meditation: {
            prompt: t(`A inversão do Reino em Mateus 20:16 não é apenas
              sobre o fim dos tempos; ela corrige hoje a nossa sede de
              status e reconhecimento.`),
            questions: [
              'Onde você tem buscado ser "o primeiro" — em atenção, crédito ou influência?',
              'Como a inversão de Jesus liberta você para servir em lugares discretos?',
              'Quem ao seu redor é tratado como "último" e precisa ser honrado hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Panelas de Carne',
          text: t(`Senhor, mal saído da escravidão, o povo já murmurava
            contra Moisés, com saudade das "panelas de carne" do Egito
            — esquecendo a opressão que ali sofria. A liberdade recém-
            conquistada trouxe desconforto, e a memória distorcida
            preferiu romantizar o passado a enfrentar o presente
            incerto. Reconheço essa mesma tentação em mim: voltar a
            padrões antigos, mesmo destrutivos, só porque eram
            previsíveis. Dá-me memória honesta e paciência para o
            desconforto da liberdade ainda em formação. Amém.`),
        },
        meditation: {
          prompt: t(`A murmuração do povo não nega os fatos básicos —
            eles de fato comiam no Egito — mas distorce a memória,
            esquecendo a escravidão que também fazia parte daquela
            realidade.`),
          questions: [
            'Existe algum "Egito" — situação antiga, mesmo prejudicial — de que você sente saudade só porque era conhecido?',
            'Como você distingue nostalgia legítima de memória distorcida que esconde o que era realmente ruim?',
            'O que ajudaria você a suportar o desconforto de uma liberdade ou mudança ainda em processo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'As Vossas Murmurações São Contra o Senhor',
            text: t(`Senhor, Moisés disse ao povo: "as vossas murmurações
              não são contra nós, mas contra o Senhor." Muitas vezes
              reclamo das pessoas ou das circunstâncias quando, no
              fundo, estou questionando a tua bondade. Perdoa o meu
              coração queixoso e dá-me gratidão. Amém.`),
          },
          meditation: {
            prompt: t(`Em Êxodo 16:8, a queixa crônica revela falta de
              confiança em quem conduz o caminho. Trocar a murmuração
              pela oração honesta muda a postura da alma.`),
            questions: [
              'De que você tem reclamado com mais frequência esta semana?',
              'Se você transformasse essa queixa em oração sincera diante de Deus, o que diria?',
              'Como a gratidão concreta pode interromper o hábito da murmuração hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Porção para Cada Dia',
          text: t(`Senhor, deste maná que devia ser colhido diariamente
            — "a porção para cada dia" — sem permitir acúmulo além do
            necessário, exceto na véspera do sábado. Era treino de
            confiança diária, não de segurança acumulada. Confesso que
            prefiro garantias de longo prazo a depender de ti a cada
            manhã. Ensina-me a confiança que recolhe o suficiente para
            hoje, sem ansiedade sobre o excesso que ainda não tenho.
            Amém.`),
        },
        meditation: {
          prompt: t(`O maná apodrecia se guardado além da porção diária —
            a provisão de Deus era desenhada especificamente para impedir
            acúmulo ansioso, forçando dependência renovada a cada manhã.`),
          questions: [
            'Você tende a confiar mais em reservas acumuladas do que na provisão renovada de Deus a cada dia?',
            'O que mudaria se você tratasse cada dia como uma nova "colheita" de provisão, sem tentar controlar o dia seguinte?',
            'Existe alguma forma de "acúmulo ansioso" — não apenas material, mas emocional ou espiritual — que você precisa soltar?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Pão do Céu no Deserto',
            text: t(`Senhor, ao verem o maná pela manhã, os israelitas
              perguntaram: "Que é isto?" — pois não o conheciam. Tu
              sustentas os teus filhos com provisões inesperadas, que
              não cabem nos nossos cálculos prévios. Abre os meus olhos
              para o pão que já enviaste hoje. Amém.`),
          },
          meditation: {
            prompt: t(`A palavra "maná" vem da pergunta "que é isto?".
              Muitas vezes Deus responde às nossas necessidades de um
              jeito tão novo que nem reconhecemos de imediato.`),
            questions: [
              'Que ajuda ou provisão inesperada Deus colocou no seu caminho recentemente?',
              'Você tem pedido pão a Deus apenas nos formatos que já conhece?',
              'Como agradecer hoje pelo sustento simples que mantém você de pé?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Fez Sair com Alegria',
          text: t(`Senhor, o salmo celebra: "fez sair com alegria o seu
            povo, e com cânticos de júbilo os seus escolhidos" — não
            esconde a dificuldade da jornada, mas insiste em contá-la
            como motivo de louvor, "para que guardassem os seus
            preceitos." Ajuda-me a olhar para trás na minha própria
            história com essa mesma alegria — não negando as
            dificuldades, mas reconhecendo tua fidelidade nelas. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo transforma uma história de fome, opressão e
            deserto numa narrativa de alegria e cântico — o mesmo evento
            pode ser contado como sofrimento puro ou como fidelidade
            celebrada, dependendo de onde se coloca o foco.`),
          questions: [
            'Como você tem contado a história dos seus próprios momentos difíceis — como puro sofrimento, ou também como fidelidade de Deus?',
            'Que "cântico de júbilo" você poderia cantar hoje sobre uma travessia que já passou?',
            'O que significaria guardar, com gratidão, o que Deus já ensinou através de uma dificuldade superada?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Lembrou-se da Sua Santa Palavra',
            text: t(`Senhor, o Salmo 105 lembra que tu libertaste o povo
              "porque se lembrou da sua santa palavra". A nossa
              segurança não está na firmeza da nossa memória, mas na
              fidelidade da tua aliança. Descanso hoje na tua palavra
              que não falha. Amém.`),
          },
          meditation: {
            prompt: t(`Mesmo quando a nossa fé oscila, Deus permanece fiel
              à sua própria palavra. A aliança é sustentada por quem ele
              é, não pelo nosso desempenho perfeito.`),
            questions: [
              'Que promessa da Escritura sustenta você nos dias em que a sua própria fé parece fraca?',
              'Como lembrar da fidelidade passada de Deus fortalece a sua confiança hoje?',
              'Pelo que você pode louvar a Deus agora reconhecendo que ele nunca falhou?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Para Mim, o Viver É Cristo',
          text: t(`Senhor, Paulo escreveu da prisão, sem saber se sairia
            vivo: "para mim o viver é Cristo, e o morrer é lucro."
            Nenhum dos dois desfechos o assustava, porque ambos
            pertenciam a ti. Confesso que minha própria identidade
            costuma estar presa a coisas menores — carreira, aprovação,
            conforto — de um jeito que Paulo não permitia. Ensina-me a
            viver de tal forma que Cristo seja, de fato, o centro
            organizador de tudo o que sou. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo escreve isso genuinamente incerto sobre seu
            próprio futuro (prisão, possível execução) — a frase não é
            teoria abstrata, mas convicção testada em circunstância
            real de risco.`),
          questions: [
            'Se você completasse a frase "para mim, o viver é ___", o que preencheria essa lacuna hoje, honestamente?',
            'O que mudaria se Cristo fosse, de fato, o centro organizador da sua identidade, e não apenas uma parte dela?',
            'Você teria a mesma paz de Paulo diante de incerteza sobre o próprio futuro?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Concedeu-vos Não Só Crer, Mas Sofrer por Ele',
            text: t(`Senhor, Paulo diz aos filipenses que lhes foi
              concedida a graça não somente de crer em Cristo, mas
              também de padecer por ele. Dá-me maturidade para não fugir
              de toda dificuldade como se fosse abandono, mas confiar que
              tu estás comigo também na prova. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 1:29, a fé e o sofrimento fiel são
              chamados de "graça concedida". Não buscamos a dor, mas não
              precisamos temê-la quando ela vem por fidelidade a Cristo.`),
            questions: [
              'Você costuma interpretar qualquer dificuldade como sinal de que Deus está longe?',
              'Como a perspectiva de Paulo muda a forma como você enfrenta um incômodo por causa da fé?',
              'Quem hoje precisa da sua oração por estar passando por uma provação difícil?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'De Modo Digno do Evangelho',
          text: t(`Senhor, Paulo pede que a igreja se porte "dum modo
            digno do evangelho de Cristo," permanecendo firme "num só
            espírito, combatendo juntamente com uma só alma pela fé."
            Não é individual apenas, mas comunitário — unidade que
            resiste junto às pressões externas. Ajuda-me a viver de
            forma que meu testemunho, junto com o da minha comunidade de
            fé, honre o evangelho que professamos, especialmente sob
            pressão. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo liga diretamente "modo digno do evangelho" a
            unidade comunitária — não é apenas comportamento individual,
            mas como a igreja resiste, unida, às adversidades externas.`),
          questions: [
            'O que significaria, para você, viver "de modo digno do evangelho" nesta fase específica da sua vida?',
            'Como está a unidade da sua comunidade de fé diante das pressões que ela enfrenta hoje?',
            'Que contribuição você pode dar para que sua comunidade combata "com uma só alma" pela fé, em vez de dividida?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Em Nada Amedrontados',
            text: t(`Senhor, Paulo exorta a igreja a não se deixar
              amedrontar em coisa alguma pelos adversários. Liberta-me do
              medo da opinião alheia e dá-me a coragem serena de quem
              sabe em quem tem crido. Amém.`),
          },
          meditation: {
            prompt: t(`Em Filipenses 1:28, a firmeza sem pânico diante da
              oposição é, por si só, um testemunho claro de que a nossa
              segurança não vem deste mundo.`),
            questions: [
              'Que medo tem silenciado você ou feito você recuar ultimamente?',
              'Qual é a diferença entre ser agressivo e ser firme sem medo?',
              'Onde você precisa praticar essa coragem serena nesta sexta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Mesma Graça Para Todos',
          text: t(`Senhor, esta semana trouxe a generosidade que
            incomoda quem calcula mérito, a memória honesta sobre o
            Egito deixado para trás, a provisão diária do maná, e a
            convicção de Paulo de que viver é Cristo. Termino pedindo:
            que eu me alegre com a tua generosidade, mesmo quando ela
            não segue minha régua, e que eu viva, como Paulo, com Cristo
            como centro de tudo o que sou. Amém.`),
        },
        meditation: {
          prompt: t(`Da parábola da vinha à convicção de Paulo, a semana
            revelou o mesmo padrão: a generosidade de Deus não segue a
            lógica humana de mérito comparado — ela é dada por graça,
            recebida por confiança.`),
          questions: [
            'Qual dos temas desta semana — a generosidade que incomoda, a provisão diária, ou "viver é Cristo" — mais desafiou sua forma de pensar?',
            'Que comparação de mérito você quer soltar, depois desta semana, para viver mais livre?',
            'Como você quer levar a confiança na provisão diária de Deus para a semana que começa?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ide Também Vós para a Vinha',
            text: t(`Senhor Jesus, até na hora undécima o dono da vinha
              saiu à praça chamando: "ide também vós para a vinha."
              Obrigado porque nunca é tarde demais para responder ao teu
              chamado e servir com alegria. Amém.`),
          },
          meditation: {
            prompt: t(`Na parábola de Mateus 20, ninguém é dispensado por
              ter chegado tarde. O Senhor da vinha continua saindo ao
              encontro dos que ainda estão parados na praça.`),
            questions: [
              'Em que área você tem pensado que "já passou da hora" de começar ou servir?',
              'Como o convite constante do Senhor da vinha renova a sua disposição para a próxima semana?',
              'Que passo simples de serviço você pode dar hoje mesmo?',
            ],
          },
        },
      },
    },
  ],

  // Semana Próprio 26 — Josué 3:7-17 · Salmo 107:1-7, 33-37 · 1 Tessalonicenses 2:9-13 · Mateus 23:1-12
  26: [
    {
      default: {
        prayer: {
          title: 'O Maior Será Vosso Servo',
          text: t(`Senhor Jesus, criticaste líderes religiosos que "atam
            fardos pesados... mas eles mesmos nem com o dedo querem
            movê-los" e buscam os primeiros lugares. Contra essa lógica,
            ensinaste: "o maior dentre vós há de ser vosso servo."
            Examina minhas próprias motivações quando busco
            reconhecimento ou posição — quanto disso é genuíno desejo de
            servir, e quanto é vaidade disfarçada de liderança. Que a
            minha grandeza, se houver, seja medida pelo serviço. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não critica o conteúdo do ensino dos escribas
            ("tudo o que vos disserem, isso fazei") — critica a
            incoerência entre o que ensinam e como vivem.`),
          questions: [
            'Você já exigiu de outros um padrão que você mesmo não pratica?',
            'Que "fardo pesado" você pode estar colocando sobre outros sem ajudar a carregar?',
            'O que significaria buscar ser "o servo" num espaço onde você normalmente busca reconhecimento?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Um Só É o Vosso Mestre',
            text: t(`Senhor Jesus, tu nos lembraste: "um só é o vosso
              Mestre, e todos vós sois irmãos." Cura a minha sede de
              títulos, precedência e superioridade. Ensina-me a caminhar
              ao lado dos outros como irmão, debaixo da tua única
              autoridade. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 23:8-10, Jesus desmonta a pirâmide de
              vaidades religiosas com uma palavra simples: somos todos
              irmãos, e só ele é o Mestre.`),
            questions: [
              'Em que ambiente você sente mais dificuldade de se colocar simplesmente como "irmão" igual aos outros?',
              'Que título ou status ainda tem peso demais na forma como você se vê?',
              'Como honrar hoje a autoridade única de Cristo nas suas relações?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Santificai-vos',
          text: t(`Senhor, antes de atravessar o Jordão, ordenaste a
            Josué: "Hoje começarei a engrandecer-te... para que saibam
            que, assim como fui com Moisés, serei contigo." A promessa
            da tua presença veio antes da travessia, não depois dela.
            Reconheço que muitas vezes exijo ver o milagre antes de
            confiar na promessa. Ensina-me a fé que se prepara e avança
            confiando na tua presença prometida, mesmo antes de ver as
            águas se abrirem. Amém.`),
        },
        meditation: {
          prompt: t(`Deus promete a Josué confirmação pública de sua
            liderança "hoje" — antes da travessia acontecer — a
            promessa precede a prova visível, não a substitui.`),
          questions: [
            'Você tende a exigir ver o resultado antes de confiar na promessa, ou consegue avançar confiando primeiro?',
            'Que "travessia" você está diante de hoje, esperando ver o milagre antes de dar o primeiro passo?',
            'Como a promessa da presença de Deus, mais do que a garantia do resultado, pode sustentar você agora?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'O Deus Vivo Está no Meio de Vós',
            text: t(`Senhor, Josué anunciou ao povo: "nisto conhecereis
              que o Deus vivo está no meio de vós." Tu não és uma ideia
              do passado nem um nome distante, mas o Deus vivo que
              caminha conosco hoje. Abre os meus olhos para a tua
              presença ativa. Amém.`),
          },
          meditation: {
            prompt: t(`Em Josué 3:10, o propósito do milagre no Jordão não
              era exibir poder, mas convencer o povo de que o Deus vivo
              estava realmente no meio deles.`),
            questions: [
              'Você tem se relacionado com Deus como uma lembrança antiga ou como o Deus vivo presente hoje?',
              'Onde você precisa lembrar nesta segunda-feira que Deus está no meio da situação?',
              'Que sinal simples da presença viva de Deus você pode agradecer agora?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'As Águas Pararam',
          text: t(`Senhor, quando os sacerdotes que levavam a arca
            puseram os pés nas águas do Jordão — que na época transbordava
            suas ribanceiras — as águas pararam, "levantaram-se num
            montão," e o povo atravessou em terra seca. O milagre exigiu
            o passo de fé antes da confirmação: os pés molharam antes
            das águas pararem. Ensina-me essa mesma disposição de agir
            em direção à promessa antes de ver o caminho completamente
            aberto. Amém.`),
        },
        meditation: {
          prompt: t(`As águas não pararam antes dos sacerdotes agirem —
            pararam no momento exato em que os pés deles tocaram a
            água. A fé aqui não é espera passiva, mas passo dado em
            direção ao impossível.`),
          questions: [
            'Existe algo que você está esperando "parar" ou "abrir caminho" antes de dar o primeiro passo, quando talvez Deus espere o passo primeiro?',
            'Que "Jordão transbordando" — obstáculo que parece maior do que o normal — você enfrenta agora?',
            'Como essa história muda a forma como você encara o momento de agir em meio à incerteza?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Arca Firme no Meio do Rio',
            text: t(`Senhor, os sacerdotes com a arca permaneceram firmes
              no meio do Jordão até que todo o povo acabasse de passar.
              Obrigado porque não nos abandonas na metade da travessia,
              nem deixas para trás quem caminha mais devagar. Amém.`),
          },
          meditation: {
            prompt: t(`Em Josué 3:17, a arca da aliança ficou parada no
              leito seco até o último israelita cruzar. A fidelidade de
              Deus espera por todos os seus.`),
            questions: [
              'Você já teve medo de ficar "para trás" enquanto outros parecem avançar mais rápido na fé?',
              'Como a imagem da arca firme no meio do rio consola você hoje?',
              'Quem ao seu redor precisa de paciência e companhia para atravessar um momento difícil?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Clamaram e Ele os Livrou',
          text: t(`Senhor, o salmo descreve um povo "desgarrado pelo
            deserto... famintos e sedentos," até que "clamaram ao Senhor
            na sua tribulação, e ele os livrou das suas angústias." O
            padrão se repete tantas vezes na Escritura e na minha
            própria vida: a angústia real, o clamor sincero, e a
            libertação que só tu podes dar. Que eu não hesite em clamar
            quando estiver desgarrado, confiando que tu ouves e livras.
            Amém.`),
        },
        meditation: {
          prompt: t(`O salmo não minimiza a angústia real do povo
            ("desfalecia-lhes a alma") antes de descrever a libertação —
            o clamor sincero reconhece a dor antes de esperar a
            resposta.`),
          questions: [
            'Existe uma angústia atual que você ainda não trouxe a Deus em clamor sincero, talvez por achar que precisa "aguentar sozinho"?',
            'Que libertação passada você já experimentou depois de clamar a Deus na tribulação?',
            'Como você pode, hoje, trazer sua própria "sede e fome" diante de Deus com honestidade?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Transformou o Deserto em Mananciais',
            text: t(`Senhor, o Salmo 107 celebra que tu transformas o
              deserto em açude de águas e a terra seca em mananciais.
              Onde a minha alma está árida e sem forças, faz brotar
              vida nova pela tua graça. Amém.`),
          },
          meditation: {
            prompt: t(`Deus não apenas nos tira do deserto; muitas vezes
              ele transforma o próprio lugar da nossa aridez em fonte de
              água viva.`),
            questions: [
              'Qual área da sua vida hoje parece mais com uma "terra seca"?',
              'Você consegue crer que Deus pode fazer brotar fruto exatamente onde hoje há cansaço?',
              'O que pode alimentar a sua alma com água viva nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Trabalhando Noite e Dia',
          text: t(`Senhor, Paulo lembra à igreja: "trabalhando noite e
            dia, para não sermos pesados a nenhum de vós, vos pregamos o
            evangelho de Deus... como um pai a seus filhos." O cuidado
            pastoral dele não foi teórico — foi trabalho sustentado,
            visível, coerente com o que pregava. Examina a coerência
            entre o que digo acreditar e como realmente vivo diante de
            quem me observa. Que a minha vida sustente, não contradiga, o
            que professo. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo poderia ter exigido sustento financeiro como
            apóstolo, mas escolheu trabalhar por conta própria
            especificamente para remover qualquer dúvida sobre suas
            motivações.`),
          questions: [
            'Existe alguma área da sua vida onde as palavras que você professa e as ações que pratica não estão totalmente alinhadas?',
            'Você já abriu mão de um direito legítimo para remover dúvidas sobre suas motivações, como Paulo fez?',
            'O que significaria viver de forma tão coerente que ninguém precisasse duvidar da sinceridade da sua fé?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Recebestes Como Palavra de Deus',
            text: t(`Senhor, Paulo dá graças porque os tessalonicenses
              acolheram a pregação não como palavra de homens, mas como
              Palavra de Deus, que opera eficazmente nos que creem. Abre
              o meu coração para receber a tua Palavra com essa mesma
              reverência. Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 2:13, a diferença não está na
              eloquência do pregador, mas na fé de quem acolhe a
              Escritura como voz viva de Deus.`),
            questions: [
              'Você tem lido a Bíblia como um livro comum ou como Palavra viva de Deus que opera em você?',
              'Que texto bíblico recente confrontou ou consolou você de forma concreta?',
              'Como guardar mais espaço de escuta atenta à Escritura hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Não Para Serem Vistos',
          text: t(`Senhor Jesus, descreveste líderes religiosos que fazem
            "todas as suas obras... a fim de serem vistos pelos homens"
            — alargando filactérios, buscando os primeiros lugares.
            Examina as minhas próprias práticas religiosas: quantas eu
            faço realmente diante de ti, e quantas faço, mesmo
            inconscientemente, para impressionar quem está olhando?
            Purifica a minha motivação na oração, no serviço, na
            generosidade. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não condena as práticas em si — condena
            fazê-las "para serem vistos", expondo que o problema está na
            motivação, não no ato.`),
          questions: [
            'Existe alguma prática espiritual sua que você percebe ser mais performática do que genuína?',
            'Como você distingue, na prática, servir a Deus de servir à própria imagem diante dos outros?',
            'O que mudaria se você praticasse, esta semana, um ato de fé deliberadamente escondido?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Quem Se Humilhar Será Exaltado',
            text: t(`Senhor Jesus, ensinaste que quem a si mesmo se
              exaltar será humilhado, e quem a si mesmo se humilhar será
              exaltado. Livra-me da corrida exaustiva por me promover.
              Ensina-me o descanso de quem deixa a honra nas tuas mãos.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 23:12, a humildade não é falsa modéstia;
              é a liberdade de não precisar fabricar a própria grandeza
              porque confiamos no juízo de Deus.`),
            questions: [
              'Onde você tem gasto energia tentando provar o seu valor para os outros?',
              'Que alívio traz lembrar que você não precisa se autopromover diante de Deus?',
              'Como praticar hoje um gesto discreto de serviço sem esperar aplauso?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Travessia e Serviço',
          text: t(`Senhor, esta semana atravessou um rio que parava
            diante da fé, um povo que clamou e foi livrado, o trabalho
            coerente de Paulo, e o convite a servir sem buscar ser
            visto. Termino pedindo: que eu atravesse os meus próprios
            "Jordões" confiando na tua presença prometida, e que eu sirva,
            esta semana, sem precisar do primeiro lugar. Amém.`),
        },
        meditation: {
          prompt: t(`Da travessia do Jordão ao chamado a servir sem
            buscar reconhecimento, a semana revelou o mesmo padrão: fé
            genuína avança confiando na promessa, e serve sem exigir
            crédito.`),
          questions: [
            'Qual dos temas desta semana — a travessia, o clamor ouvido, ou o chamado a servir — mais representa onde você está agora?',
            'Que "Jordão" você quer atravessar com mais confiança na semana que vem?',
            'Como você quer servir, nos próximos dias, sem precisar ser visto fazendo isso?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Conduziu-os por Caminho Direito',
            text: t(`Senhor, ao fechar esta semana, agradeço com o Salmo
              107 porque tu nos conduzes "por um caminho direito, para
              irmos a uma cidade que habitássemos". Mesmo nos trechos
              em que não entendi o mapa, a tua mão me guiou. Amém.`),
          },
          meditation: {
            prompt: t(`O Salmo 107:7 lembra que o deserto não é o destino
              final: Deus guia o seu povo por caminho seguro até um
              lugar de morada e descanso.`),
            questions: [
              'Olhando para trás nesta semana, onde você percebe que Deus guiou os seus passos?',
              'O que você quer agradecer antes de entrar no descanso do domingo?',
              'Como entrar na próxima semana com o coração mais humilde e confiante?',
            ],
          },
        },
      },
    },
  ],

  // Semana Próprio 27 — Josué 24:1-3a, 14-25 · Salmo 78:1-7 · 1 Tessalonicenses 4:13-18 · Mateus 25:1-13
  27: [
    {
      default: {
        prayer: {
          title: 'Vigiai, Pois Não Sabeis',
          text: t(`Senhor Jesus, na parábola das dez virgens, cinco
            estavam preparadas com azeite suficiente, e cinco não — e
            quando o noivo chegou, já era tarde demais para as
            despreparadas se prepararem. "Vigiai pois, porque não sabeis
            nem o dia nem a hora." Examina se a minha fé é reserva
            genuína — enraizada, sustentável — ou apenas entusiasmo que
            se esgota rápido diante da demora. Amém.`),
        },
        meditation: {
          prompt: t(`A diferença entre as virgens prudentes e as
            insensatas não era a lâmpada, mas a reserva de azeite — algo
            que não podia ser emprestado nem compartilhado no último
            momento, exigindo preparação antecipada.`),
          questions: [
            'Sua fé é sustentada por reserva profunda ou por entusiasmo momentâneo que se esgota na demora?',
            'O que representaria, na prática, ter "azeite extra" — disciplinas que sustentam mesmo quando a resposta demora?',
            'Existe algo que você tem adiado se preparar, achando que ainda há tempo de sobra?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Tardando o Noivo, Todas Dormitaram',
            text: t(`Senhor Jesus, na parábola, até as prudentes
              dormitaram enquanto o noivo tardava — o que as salvou não
              foi força sobre-humana, mas o azeite guardado antes da
              noite. Sustenta a minha fidelidade nos períodos em que
              pareces demorar. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 25:5, todas dormiram. Deus não exige que
              nunca sintamos cansaço na espera, mas que cultivemos hoje
              o que nos manterá firmes quando a noite chegar.`),
            questions: [
              'Como você lida com o cansaço espiritual quando uma resposta de Deus parece demorar?',
              'Que hábito simples de oração hoje funciona como "azeite" para os dias mais secos?',
              'Onde você precisa trocar a culpa pelo cansaço por uma rotina fiel e leve?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Escolhei Hoje a Quem Servireis',
          text: t(`Senhor, Josué desafiou o povo, no fim da sua vida: "Se
            vos parece mal o servirdes ao Senhor, escolhei hoje a quem
            haveis de servir." E declarou sua própria escolha antes de
            esperar a resposta deles: "Eu e a minha casa serviremos ao
            Senhor." A fé não é herança automática — cada geração
            precisa fazer sua própria escolha consciente. Ajuda-me a não
            viver a fé por costume herdado, mas a escolher hoje,
            deliberadamente, a quem sirvo. Amém.`),
        },
        meditation: {
          prompt: t(`Josué não pressiona o povo escondendo alternativas —
            menciona abertamente os outros deuses possíveis antes de
            convidar à escolha consciente pelo Senhor.`),
          questions: [
            'A sua fé é escolha consciente e renovada, ou principalmente hábito herdado da família ou cultura em que cresceu?',
            'Se você tivesse que declarar hoje, como Josué, "eu e a minha casa serviremos ao Senhor" — o que isso mudaria na prática?',
            'Que "outros deuses" — prioridades concorrentes — você precisa nomear honestamente antes de reafirmar sua escolha?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Deitai Fora os Deuses Estranhos',
            text: t(`Senhor, Josué pediu ao povo que lançasse fora os
              deuses estranhos que ainda estavam no meio deles. Não
              basta afirmar com a boca que te sirvo se continuo
              guardando ídolos discretos no coração. Limpa a minha casa
              interior hoje. Amém.`),
          },
          meditation: {
            prompt: t(`Em Josué 24:23, o povo já tinha dito "serviremos ao
              Senhor", mas ainda guardava deuses estranhos consigo. A
              fidelidade pede limpeza concreta, não só boas intenções.`),
            questions: [
              'Que "ídolo discreto" — segurança, hábito ou apego — ainda disputa espaço com Deus no seu coração?',
              'O que você precisa "lançar fora" hoje para servir ao Senhor com inteireza?',
              'Como a graça de Deus dá coragem para essa limpeza sem medo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Não Podereis Servir ao Senhor',
          text: t(`Senhor, depois que o povo prometeu fidelidade com
            entusiasmo, Josué os surpreendeu: "Não podereis servir ao
            Senhor, porque é Deus santo, é Deus zeloso" — um alerta
            sério sobre a seriedade do compromisso que estavam
            assumindo. Reconheço que às vezes faço promessas espirituais
            com entusiasmo momentâneo, sem medir o peso real do
            compromisso. Ajuda-me a fazer votos com os olhos abertos
            para o custo, não apenas com o calor do momento. Amém.`),
        },
        meditation: {
          prompt: t(`Josué, paradoxalmente, desafia a própria promessa
            que acabou de conseguir — não para desanimar o povo, mas
            para que a escolha fosse feita com plena consciência, não
            impulso.`),
          questions: [
            'Você já fez um voto espiritual no calor do momento que depois se mostrou mais difícil de cumprir do que imaginava?',
            'O que significa, para você, levar a sério a "santidade zelosa" de Deus ao fazer compromissos com ele?',
            'Como você pode renovar hoje, com mais consciência do custo real, um compromisso de fé que fez no passado?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Vós Sois Testemunhas Contra Vós Mesmos',
            text: t(`Senhor, diante da pedra levantada em Siquém, o povo
              assumiu: "somos testemunhas". Reconheço que a fidelidade
              não é só emoção privada, mas aliança séria diante de ti.
              Dá-me firmeza para honrar a palavra que te dei. Amém.`),
          },
          meditation: {
            prompt: t(`Em Josué 24:22, a aliança tem peso público e
              memória física. Deus nos leva a sério quando respondemos ao
              seu chamado.`),
            questions: [
              'Que compromisso com Deus você tem tratado de forma leve demais ultimamente?',
              'O que ajuda você a manter a palavra dada mesmo quando o entusiasmo inicial passa?',
              'Como renovar hoje a sua aliança com Deus em humildade e dependência?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Puseram em Deus a Sua Esperança',
          text: t(`Senhor, o salmo descreve o propósito de contar a fé
            às próximas gerações: "para que pusessem em Deus a sua
            esperança, e não se esquecessem das obras de Deus." A
            transmissão da fé não é apenas informação — é formação de
            esperança. Ajuda-me a contar minha própria história de fé de
            um jeito que aponte para ti, plantando esperança genuína em
            quem ouve. Amém.`),
        },
        meditation: {
          prompt: t(`O objetivo declarado da transmissão da fé não é
            preservar tradição por si mesma, mas produzir esperança viva
            em Deus na geração seguinte.`),
          questions: [
            'Quando você conta sua história de fé, o foco tende a estar em Deus ou em você mesmo?',
            'Como você poderia contar uma experiência de fé de forma que plante esperança real em quem ouve?',
            'Que geração mais jovem você tem intencionalmente ajudado a "não se esquecer das obras de Deus"?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Esconderemos aos Seus Filhos',
            text: t(`Senhor, o salmista promete: "não os esconderemos aos
              seus filhos, antes contaremos à geração vindoura os
              louvores do Senhor." Livra-me da omissão que guarda as
              tuas obras só para si. Dá-me voz clara para testemunhar.
              Amém.`),
          },
          meditation: {
            prompt: t(`O Salmo 78:4 trata o silêncio sobre os feitos de
              Deus como uma perda para quem vem depois. Contar o que
              Deus fez é um ato de amor pela próxima geração.`),
            questions: [
              'Que obra de Deus na sua história você tem guardado em silêncio e poderia compartilhar com alguém mais jovem?',
              'Por que às vezes temos receio de falar com naturalidade sobre a fidelidade de Deus?',
              'Como você pode transmitir fé hoje sem ser pesado, mas verdadeiro?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Não Vos Entristeçais Como os Outros',
          text: t(`Senhor, Paulo consola a igreja sobre os que já
            morreram: "não queremos que sejais ignorantes... para que
            não vos entristeçais como os outros que não têm esperança."
            Não proíbe o luto — proíbe o luto sem esperança. "Se cremos
            que Jesus morreu e ressurgiu, assim também... Deus os
            tornará a trazer." Conforta-me nas perdas que carrego,
            lembrando que a despedida não é definitiva para quem está em
            ti. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não pede que a igreja finja não sentir tristeza
            — distingue entre tristeza com esperança e tristeza sem
            esperança, um consolo real que não nega a dor.`),
          questions: [
            'Existe uma perda que você carrega e que precisa ser trazida diante de Deus com essa esperança específica, não apenas resignação?',
            'Como você distingue, na prática, entre negar a dor e viver o luto com esperança?',
            'Que palavra desta passagem você poderia oferecer a alguém que está enlutado hoje?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Estaremos Para Sempre com o Senhor',
            text: t(`Senhor Jesus, Paulo resume o nosso futuro numa única
              promessa: "e assim estaremos para sempre com o Senhor." O
              centro da nossa esperança não é apenas um lugar, mas a tua
              companhia eterna. Firma o meu coração nessa certeza. Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 4:17, a esperança cristã tem um
              rosto: estar para sempre com o Senhor, sem mais distância,
              morte ou despedida.`),
            questions: [
              'Como a certeza de estar "para sempre com o Senhor" muda o peso das suas preocupações de hoje?',
              'Você pensa na eternidade mais como uma ideia abstrata ou como encontro pessoal com Cristo?',
              'O que essa esperança pede que você relativize nesta quinta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'De Certo Não Chegaria',
          text: t(`Senhor Jesus, na parábola, as virgens prudentes não
            puderam compartilhar seu azeite: "de certo não chegaria para
            nós e para vós." Há preparações espirituais que ninguém pode
            fazer por mim — minha própria vida de oração, meu próprio
            conhecimento da tua Palavra. Ajuda-me a cultivar essa relação
            pessoal e intransferível contigo, hoje, não apenas na hora
            da urgência. Amém.`),
        },
        meditation: {
          prompt: t(`A recusa das virgens prudentes não é falta de
            generosidade — é reconhecimento honesto de que certas coisas
            simplesmente não podem ser transferidas de última hora.`),
          questions: [
            'Você tem dependido da fé de outras pessoas sem cultivar a sua própria relação pessoal com Deus?',
            'O que significaria começar a "guardar seu próprio azeite" — investir em disciplinas espirituais pessoais?',
            'Existe algo que você tem adiado, esperando poder "pegar emprestado" de outra pessoa no último momento?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Porta Se Fechou',
            text: t(`Senhor Jesus, na parábola, "as que estavam preparadas
              entraram com ele para as bodas, e fechou-se a porta." Dá-me
              senso de urgência mansa para responder ao teu chamado hoje,
              enquanto a porta está aberta. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 25:10, o tempo da graça é generoso, mas
              não é indefinido. A vigilância cristã valoriza o "hoje" que
              Deus nos dá.`),
            questions: [
              'Que decisão espiritual ou reconciliação você tem empurrado para "algum dia"?',
              'Como viver com urgência saudável sem cair em ansiedade?',
              'O que você pode responder a Deus hoje mesmo?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Escolha Renovada, Esperança Viva',
          text: t(`Senhor, esta semana trouxe o desafio de Josué a
            escolher a quem servir, a esperança viva sobre os que já
            dormem em ti, e o chamado a manter reserva própria de fé.
            Termino pedindo que eu e a minha casa, esta semana, sirvamos
            ao Senhor não apenas em palavras, mas vigilantes, prontos,
            com azeite suficiente para qualquer hora em que a demora
            testar minha paciência. Amém.`),
        },
        meditation: {
          prompt: t(`De Josué desafiando o povo a escolher até a
            vigilância pedida pelas dez virgens, a semana revelou que fé
            genuína exige renovação constante da escolha, não decisão
            única no passado.`),
          questions: [
            'Qual dos temas desta semana — a escolha de Josué, a esperança sobre os que dormem, ou a vigilância das virgens — mais tocou você?',
            'O que significaria, concretamente, "escolher hoje" renovar seu compromisso de servir ao Senhor?',
            'Como você quer viver, nos próximos dias, vigilante mas não ansioso?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Consolai-vos Uns aos Outros',
            text: t(`Senhor, Paulo encerra a passagem dizendo: "consolai-vos
              uns aos outros com estas palavras." Que a esperança que
              recebi esta semana não fique só comigo, mas vire consolo
              concreto para alguém cansado ao meu redor. Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 4:18, a teologia da esperança
              termina em cuidado mútuo: as promessas de Deus foram feitas
              para serem compartilhadas.`),
            questions: [
              'Quem ao seu redor precisa de uma palavra de consolo e esperança neste fim de semana?',
              'O que desta semana você quer levar como âncora para o domingo?',
              'Como você pode descansar hoje na fidelidade de quem prometeu voltar?',
            ],
          },
        },
      },
    },
  ],

  // Semana Próprio 28 — Juízes 4:1-7 · Salmo 123 · 1 Tessalonicenses 5:1-11 · Mateus 25:14-30
  28: [
    {
      default: {
        prayer: {
          title: 'Servo Bom e Fiel',
          text: t(`Senhor Jesus, na parábola dos talentos, os dois
            servos que negociaram e multiplicaram o que receberam
            ouviram: "Muito bem, servo bom e fiel; sobre o pouco foste
            fiel, sobre muito te colocarei." O elogio não foi pelo
            tamanho do resultado, mas pela fidelidade no uso do que foi
            dado. Examina o que me confiaste — tempo, dons, recursos —
            e mostra-me se tenho arriscado usá-los com fé, ou se, por
            medo, os enterro para "protegê-los". Amém.`),
        },
        meditation: {
          prompt: t(`Os servos receberam quantias diferentes "segundo a
            sua capacidade" — o padrão de avaliação não é comparação
            entre servos, mas fidelidade de cada um com o que lhe foi
            especificamente confiado.`),
          questions: [
            'Que "talento" você tem enterrado por medo de arriscar e falhar?',
            'Você se compara com o que outros receberam, em vez de focar na fidelidade com o que foi confiado a você?',
            'O que significaria, na prática esta semana, "negociar" com um talento específico em vez de escondê-lo?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Entra no Gozo do Teu Senhor',
            text: t(`Senhor Jesus, aos servos fiéis tu não ofereceste
              apenas descanso passivo, mas um convite íntimo: "entra no
              gozo do teu senhor." Que a minha fidelidade hoje não seja
              pesada nem amarga, mas animada pela tua alegria. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 25:21, o destino do servo fiel é
              participar da própria alegria do seu Senhor. O serviço
              cristão nasce e deságua no gozo de Deus.`),
            questions: [
              'Você tem servido a Deus com alegria ou com sensação de peso e obrigação?',
              'O que significa para você "entrar no gozo do Senhor" já nas pequenas tarefas de hoje?',
              'Como celebrar hoje o privilégio de servir a um Senhor generoso?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Débora Julgava a Israel',
          text: t(`Senhor, num tempo em que "os filhos de Israel tornaram
            a fazer o que era mau" e foram entregues à opressão,
            levantaste Débora, profetisa, para julgar teu povo — "os
            filhos de Israel subiam a ter com ela para julgamento." Numa
            época de liderança fraca e infidelidade generalizada,
            usaste quem talvez ninguém esperasse. Ensina-me a confiar
            que podes levantar liderança sábia mesmo nos tempos mais
            difíceis, e a reconhecer sabedoria onde quer que ela apareça.
            Amém.`),
        },
        meditation: {
          prompt: t(`Débora não conquistou sua posição por força militar
            — o texto descreve simplesmente que o povo "subia a ter com
            ela" reconhecendo sua sabedoria, um tipo de liderança
            baseada em confiança acumulada, não em conquista.`),
          questions: [
            'Você reconhece sabedoria mesmo quando ela vem de onde menos espera?',
            'Que tipo de liderança — pela força ou pela confiança acumulada — você mais admira e tenta praticar?',
            'Em tempos de "liderança fraca" ao seu redor, como você pode ser parte da resposta de Deus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Clamaram ao Senhor na Opressão',
            text: t(`Senhor, mesmo depois de vinte anos de opressão
              causada pela própria infidelidade do povo, tu ouviste
              quando eles clamaram a ti. Obrigado porque a tua
              misericórdia não se esgota diante das nossas recaídas.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Juízes 4:3, Deus não respondeu porque o povo
              merecia, mas porque ouviu o clamor. A graça sempre começa
              quando paramos de esconder a nossa dor.`),
            questions: [
              'Há alguma área em que você demorou a pedir ajuda a Deus por vergonha das próprias escolhas?',
              'Como saber que Deus ouve o clamor mesmo após longos desvios encoraja você hoje?',
              'Que pedido sincero você precisa colocar diante de Deus nesta segunda-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Liderança Compartilhada',
          text: t(`Senhor, Débora chamou Baraque e o comissionou para a
            batalha, transmitindo a tua ordem específica. Ela não
            precisou fazer tudo sozinha — chamou outros para a missão,
            compartilhando liderança e responsabilidade. Ensina-me essa
            mesma disposição de convocar e capacitar outros, em vez de
            tentar carregar tudo sozinho. Que eu reconheça quando é hora
            de chamar alguém para caminhar comigo na missão. Amém.`),
        },
        meditation: {
          prompt: t(`Débora exerce autoridade profética sem excluir
            Baraque da ação — a liderança bíblica frequentemente aparece
            como parceria, não como protagonismo solitário.`),
          questions: [
            'Você tende a tentar fazer tudo sozinho quando poderia chamar outros para compartilhar a missão?',
            'Quem você poderia "comissionar" hoje para uma tarefa que você tem carregado sozinho?',
            'O que ajudaria você a liderar em parceria, como Débora e Baraque, em vez de isoladamente?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Se Tu Fores Comigo, Irei',
            text: t(`Senhor, Baraque confessou a Débora: "se tu fores
              comigo, irei; porém, se não fores, não irei." Obrigado
              pelos irmãos e irmãs que colocas ao nosso lado para nos
              dar coragem quando as nossas pernas tremem. Amém.`),
          },
          meditation: {
            prompt: t(`Em Juízes 4:8, Deus não despreza a necessidade de
              companhia de Baraque. A fé cristã nunca foi pensada para
              ser vivida de forma solitária.`),
            questions: [
              'Quem Deus colocou na sua vida que fortalece a sua coragem nos dias difíceis?',
              'Para quem você pode ser hoje essa presença amiga que diz "eu vou com você"?',
              'Onde você precisa pedir apoio em vez de insistir em caminhar sozinho?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Ti Levanto os Meus Olhos',
          text: t(`Senhor, o salmista descreve uma dependência humilde:
            "assim como os olhos dos servos atentam para a mão do seu
            senhor... assim os nossos olhos atentam para o Senhor nosso
            Deus, até que ele se compadeça de nós." É imagem de espera
            atenta, não de resignação passiva. Ensina-me essa mesma
            atenção constante à tua direção, especialmente nos momentos
            em que me sinto "farto de desprezo" e preciso da tua
            compaixão. Amém.`),
        },
        meditation: {
          prompt: t(`A imagem do servo que observa a mão do senhor
            esperando o próximo sinal descreve atenção ativa, não
            passividade — o servo está pronto para responder no instante
            em que a direção vier.`),
          questions: [
            'Sua espera por Deus se parece mais com atenção ativa ou com passividade desatenta?',
            'Que "desprezo" ou humilhação você tem carregado, precisando trazer diante de Deus como o salmista faz?',
            'Como seria, hoje, "levantar os olhos" com essa mesma atenção constante à direção de Deus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Tem Compaixão de Nós, Senhor',
            text: t(`Senhor, o Salmo 123 repete um pedido simples e
              desarmado: "tem compaixão de nós, Senhor, tem compaixão de
              nós." Quando faltam argumentos e sobram feridas, essa
              oração curta basta para alcançar o teu coração. Amém.`),
          },
          meditation: {
            prompt: t(`Às vezes a oração mais honesta não tem discursos
              longos; é apenas o pedido repetido por misericórdia até a
              alma descansar.`),
            questions: [
              'Em que situação você precisa abandonar explicações complicadas e orar apenas "tem compaixão de mim"?',
              'Como a misericórdia de Deus acolhe você nos dias em que falta força?',
              'De quem você precisa ter compaixão prática hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Filhos da Luz',
          text: t(`Senhor, Paulo escreve que "todos vós sois filhos da
            luz e filhos do dia" — não devemos viver como quem dorme na
            escuridão, mas sóbrios, "vestindo-nos da couraça da fé e do
            amor." É identidade que precede qualquer ação: já somos
            filhos da luz, e a partir disso vivemos com vigilância.
            Ajuda-me a viver de acordo com quem já sou em ti. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo fundamenta a exortação à vigilância numa
            identidade já dada ("sois filhos da luz"), não numa conquista
            a ser alcançada — o comportamento flui da identidade.`),
          questions: [
            'Você vive mais tentando "se tornar" filho da luz, ou a partir da certeza de que já é?',
            'O que significa, na prática, "vestir a couraça da fé e do amor" numa situação difícil que você enfrenta agora?',
            'Como a certeza da sua identidade em Cristo muda a forma como você enfrenta a tentação de "dormir" espiritualmente?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Não Nos Destinou para a Ira',
            text: t(`Senhor, Paulo afirma em 1 Tessalonicenses 5 que "Deus
              não nos destinou para a ira, mas para alcançar a salvação
              por nosso Senhor Jesus Cristo." Descanso nessa certeza
              firme que dissipa o medo do futuro. Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 5:9, a vigilância cristã não
              nasce do terror da condenação, mas da segurança de quem
              foi destinado para a salvação em Cristo.`),
            questions: [
              'O seu pensamento sobre o futuro é movido mais pelo medo ou pela esperança em Cristo?',
              'Como a certeza de ser amado e salvo liberta você para amar mais hoje?',
              'Que preocupação sobre o amanhã você pode entregar agora?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Um Homem Duro',
          text: t(`Senhor, o servo que escondeu seu talento justificou o
            medo dizendo: "Eu te conhecia, que és um homem duro." A
            percepção distorcida que ele tinha de seu senhor moldou sua
            inação. Examina se a minha própria imagem distorcida de ti —
            como exigente demais, difícil de agradar — tem me
            paralisado de arriscar em fé. Que eu te conheça como
            realmente és: generoso, confiante em mim. Amém.`),
        },
        meditation: {
          prompt: t(`A parábola sugere que a imagem que temos de Deus
            determina diretamente nossa disposição a arriscar em fé —
            uma imagem distorcida de Deus como "duro" produz paralisia,
            não prudência.`),
          questions: [
            'Sua imagem de Deus é mais próxima de "generoso e confiante em você" ou "duro e difícil de agradar"?',
            'Como essa imagem — correta ou distorcida — tem afetado sua disposição a arriscar em obediência?',
            'O que ajudaria você a corrigir uma imagem distorcida de Deus que talvez ainda carregue?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ao Que Tem, Mais Lhe Será Dado',
            text: t(`Senhor Jesus, ensinaste que "a qualquer que tiver
              será dado, e terá em abundância." O dom que exercitamos em
              amor cresce nas nossas mãos. Dá-me coragem para usar hoje
              o pouco que tenho em favor dos outros. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 25:29, a lei do Reino é a do uso fiel:
              aquilo que colocamos em circulação para servir multiplica,
              enquanto o que trancamos por medo definha.`),
            questions: [
              'Que dom ou recurso seu cresceu quando você decidiu colocá-lo em prática?',
              'O que você tem guardado por medo de perder, que na verdade precisa ser usado?',
              'Como você pode investir hoje o que Deus já colocou nas suas mãos?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Fidelidade e Vigilância',
          text: t(`Senhor, esta semana trouxe a liderança sábia de
            Débora, a espera atenta do salmista, a identidade de filhos
            da luz, e o convite a arriscar com fé, sem a paralisia do
            medo. Termino pedindo: que eu use, como o servo fiel, o que
            me foi confiado sem medo de um Deus que na verdade é
            generoso, e que eu reconheça e compartilhe liderança como
            Débora fez com Baraque. Amém.`),
        },
        meditation: {
          prompt: t(`Da liderança inesperada de Débora à fidelidade
            arriscada do servo bom, a semana compartilhou a mesma raiz:
            confiança em Deus mesmo sem garantias visíveis do resultado
            final.`),
          questions: [
            'Qual dos temas desta semana — a liderança de Débora, a espera atenta, ou o risco do servo fiel — mais te desafiou?',
            'Que "talento" ou responsabilidade você quer arriscar com mais coragem na semana que vem?',
            'Como você quer corrigir, de forma prática, qualquer imagem distorcida de Deus que tenha te paralisado até aqui?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Edificai-vos Uns aos Outros',
            text: t(`Senhor, Paulo conclui dizendo: "consolai-vos uns aos
              outros e edificai-vos uns aos outros, como também o
              fazeis." Que as minhas palavras neste fim de semana sejam
              tijolos de encorajamento na vida de quem caminha comigo.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em 1 Tessalonicenses 5:11, a vigilância cristã se
              traduz em edificação mútua. Ninguém chega ao fim da
              jornada sozinho.`),
            questions: [
              'Quem você pode encorajar hoje com uma palavra sincera de apoio?',
              'O que você aprendeu nesta semana que quer levar para o domingo?',
              'Como descansar hoje na alegria do Senhor?',
            ],
          },
        },
      },
    },
  ],

  // Semana Próprio 29 (Cristo Rei) — Ezequiel 34:11-16, 20-24 · Salmo 100 · Efésios 1:15-23 · Mateus 25:31-46
  29: [
    {
      default: {
        prayer: {
          title: 'A Mim o Fizestes',
          text: t(`Senhor Jesus, no juízo final descrito na parábola,
            identificas-te com quem tem fome, sede, é forasteiro, está
            nu, doente ou preso: "sempre que o fizestes a um destes meus
            irmãos, mesmo dos mais pequeninos, a mim o fizestes." O
            cuidado com o necessitado não é apenas ética social — é
            encontro real contigo, disfarçado nos rostos que preferimos
            evitar. Abre os meus olhos para te reconhecer nessas pessoas
            hoje, e move as minhas mãos a agir. Amém.`),
        },
        meditation: {
          prompt: t(`Nem os "justos" nem os "malditos" na parábola
            percebiam que estavam servindo ou negligenciando o próprio
            Cristo — o serviço genuíno ao próximo não exige consciência
            de estar fazendo algo espiritualmente significativo.`),
          questions: [
            'Você já ajudou alguém sem perceber, na hora, que esse gesto tinha peso maior do que imaginava?',
            'Quem, na sua rotina, representa hoje "um destes pequeninos" que você poderia servir?',
            'O que impede você de agir diante da necessidade alheia: falta de tempo, medo, ou não perceber?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Quando Te Vimos Com Fome?',
            text: t(`Senhor Jesus, os justos perguntaram admirados:
              "Senhor, quando te vimos com fome e te demos de comer?"
              Eles não serviram para ganhar pontos nem para serem
              vistos; serviram por amor simples. Purifica o meu serviço
              de qualquer cálculo. Amém.`),
          },
          meditation: {
            prompt: t(`Em Mateus 25:37, a surpresa dos justos revela a
              natureza do amor cristão: ele não anota méritos num
              caderno, mas responde com naturalidade à necessidade
              diante dos olhos.`),
            questions: [
              'Você tem servido esperando reconhecimento, ou com a leveza de quem nem percebe que está acumulando mérito?',
              'Que necessidade simples diante de você hoje pode ser atendida sem alarde?',
              'Como cultivar um coração atento aos pequenos detalhes da dor alheia?',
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
            eu, eu mesmo, procurarei as minhas ovelhas, e as buscarei...
            a perdida buscarei, e a desgarrada tornarei a trazer."
            Diante de pastores que exploravam em vez de cuidar,
            prometeste vir tu mesmo pastorear. Não me deixaste entregue
            a lideranças falhas — vens pessoalmente buscar quem se
            perdeu. Obrigado por seres o pastor que não terceiriza o
            cuidado por mim. Amém.`),
        },
        meditation: {
          prompt: t(`A ênfase repetida — "eu mesmo" — vem logo depois de
            uma denúncia severa contra pastores humanos que exploravam o
            rebanho (não incluída nesta leitura) — Deus promete cuidado
            pessoal e direto diante da liderança que falhou.`),
          questions: [
            'Você já foi decepcionado por uma liderança humana — religiosa ou não — que deveria cuidar de você e não cuidou?',
            'Como a promessa de que Deus "mesmo" busca a ovelha perdida muda a forma como você encara essa decepção?',
            'Em que área você se sente hoje "perdido" ou "desgarrado", precisando ser buscado por Deus?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Ligarei a Quebrada e Fortalecerei a Fraca',
            text: t(`Senhor, em Ezequiel 34 prometeste: "a quebrada
              eligarei, e a enferma fortalecerei." Tu não exiges que a
              ovelha ferida chegue curada para ser acolhida; tu mesmo
              enfaixas as feridas. Entrego hoje as minhas partes
              quebradas ao teu cuidado. Amém.`),
          },
          meditation: {
            prompt: t(`O Bom Pastor não rejeita a ovelha machucada nem a
              apressa no passo; ele para, enfaixa e fortalece até que
              ela consiga caminhar de novo.`),
            questions: [
              'Que ferida ou cansaço você tem tentado esconder de Deus por achar que deveria estar mais forte?',
              'Como a ternura de Ezequiel 34:16 consola você nesta segunda-feira?',
              'Quem ao seu redor precisa de cuidado paciente em vez de cobrança?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Julgarei Entre Ovelha e Ovelha',
          text: t(`Senhor, além de buscar as perdidas, prometeste
            julgar "entre a ovelha gorda e a ovelha magra" — confrontando
            quem empurra e escorneia os fracos "até que as espalhais
            para fora." O teu cuidado pastoral inclui justiça, não
            apenas ternura: proteges o vulnerável de quem abusa da
            própria força dentro da comunidade. Examina se tenho, de
            alguma forma, "empurrado" os mais fracos ao meu redor.
            Amém.`),
        },
        meditation: {
          prompt: t(`A imagem de ovelhas "gordas" empurrando as "magras"
            para fora do pasto retrata opressão dentro da própria
            comunidade — Deus não ignora a injustiça interna ao seu
            povo, só porque vem de dentro.`),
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
            title: 'Um Só Pastor Sobre Elas',
            text: t(`Senhor, prometeste levantar sobre o rebanho "um só
              pastor" que as apascentará. Em meio a tantas vozes
              divididas e interesses concorrentes, reúne o teu povo sob
              o governo manso de Cristo, o único Bom Pastor. Amém.`),
          },
          meditation: {
            prompt: t(`Em Ezequiel 34:23, a cura da dispersão do rebanho
              não é um novo sistema, mas um só Pastor: Cristo reúne o
              que o egoísmo humano espalhou.`),
            questions: [
              'Que vozes concorrentes têm disputado a sua atenção e dividido a sua paz?',
              'Como você pode ser um instrumento de unidade na sua igreja ou família hoje?',
              'O que significa descansar sob o governo de um só Pastor?',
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
            alegria... sabei que o Senhor é Deus! Foi ele quem nos fez,
            e somos dele; somos o seu povo e ovelhas do seu pasto." No
            fim do ano litúrgico, ao celebrar Cristo Rei, quero renovar
            essa alegria simples: pertenço a ti, sou cuidado por ti.
            Que essa certeza seja motivo de louvor genuíno, não apenas
            declaração teológica distante. Amém.`),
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
            title: 'Entrai pelas Portas com Ações de Graças',
            text: t(`Senhor, o Salmo 100 ensina o caminho para a tua
              presença: "entrai pelas portas dele com ações de graças, e
              nos seus átrios com louvor." Antes de pedir qualquer coisa
              hoje, quero agradecer por quem tu és. Amém.`),
          },
          meditation: {
            prompt: t(`A gratidão não é apenas boa educação espiritual;
              ela é a porta que abre o nosso coração para perceber a
              presença de Deus.`),
            questions: [
              'Você costuma entrar na oração primeiro com pedidos ou com ações de graças?',
              'Por quais três coisas concretas desta semana você pode agradecer a Deus agora?',
              'Como a gratidão muda o clima do seu coração nesta quarta-feira?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'A Suprema Grandeza do Seu Poder',
          text: t(`Senhor, Paulo ora para que os olhos do meu coração
            sejam iluminados, "para que saibais qual seja a esperança da
            sua vocação... e qual a suprema grandeza do seu poder para
            conosco." O mesmo poder que ressuscitou Cristo e o colocou
            acima de todo principado está operando em mim. Que eu não
            viva pequeno, esquecido do poder que já habita em quem crê.
            Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não ora por mais informação, mas por
            "iluminação dos olhos do coração" — um tipo de conhecimento
            que é revelação vivida, não apenas dado intelectual.`),
          questions: [
            'Você vive consciente do "poder supremo" que Paulo descreve operando em quem crê, ou vive como se estivesse sozinho na própria força?',
            'O que significaria orar, como Paulo, por olhos do coração iluminados numa área específica da sua vida?',
            'Como a exaltação de Cristo "acima de todo principado e poder" muda a forma como você encara os desafios que parecem grandes demais?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'Cabeça Sobre Todas as Coisas para a Igreja',
            text: t(`Senhor Jesus, o Pai te constituiu "cabeça sobre
              todas as coisas" em favor da igreja, que é o teu corpo.
              Obrigado porque não governas o universo à parte de nós,
              mas usas todo o teu poder para sustentar o teu povo.
              Amém.`),
          },
          meditation: {
            prompt: t(`Em Efésios 1:22-23, a soberania cósmica de Cristo
              está ligada diretamente ao cuidado pela igreja. O Rei do
              universo é a Cabeça do corpo.`),
            questions: [
              'Como saber que Cristo governa "todas as coisas" acalma a sua ansiedade sobre o mundo atual?',
              'Você tem vivido conectado ao corpo de Cristo ou isolado?',
              'De que forma você pode honrar a Cristo como Cabeça nas suas decisões hoje?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Apartai-vos de Mim',
          text: t(`Senhor Jesus, a mesma parábola que celebra quem
            serviu os pequeninos condena, com igual seriedade, quem os
            negligenciou: "Apartai-vos de mim... porque tive fome, e não
            me destes de comer." A negligência não é neutra — tem peso
            moral real. Examina as vezes em que vi necessidade e
            escolhi olhar para o outro lado. Desperta em mim
            sensibilidade ativa, não passividade confortável. Amém.`),
        },
        meditation: {
          prompt: t(`Os "malditos" na parábola não são condenados por
            maldades ativas cometidas, mas por omissão — o pecado de não
            fazer o bem que estava ao alcance deles.`),
          questions: [
            'Existe alguma necessidade que você tem visto repetidamente e escolhido ignorar?',
            'O que essa parábola ensina sobre a seriedade da omissão, não apenas da ação ativamente errada?',
            'Que passo concreto você pode dar esta semana para responder a uma necessidade que tem evitado?',
          ],
        },
      },
      occurrences: {
        2: {
          prayer: {
            title: 'A Sua Misericórdia Dura Para Sempre',
            text: t(`Senhor, o Salmo 100 termina lembrando que "o Senhor é
              bom, e eterna a sua misericórdia; e a sua verdade estende-
              se de geração em geração." Ao fechar este ano litúrgico,
              descanso na tua bondade que não muda com o calendário.
              Amém.`),
          },
          meditation: {
            prompt: t(`Os anos passam, os ciclos mudam, mas o caráter de
              Deus permanece idêntico: bom, misericordioso e fiel de
              geração em geração.`),
            questions: [
              'Onde você viu a misericórdia de Deus sustentar você ao longo deste ano?',
              'Que preocupação você pode deixar para trás antes de começar o novo ano litúrgico?',
              'Como celebrar hoje a fidelidade constante de Deus?',
            ],
          },
        },
      },
    },
    {
      default: {
        prayer: {
          title: 'Vinde, Benditos de Meu Pai',
          text: t(`Senhor, encerramos hoje o Tempo Comum com tua palavra
            final aos justos: "vinde, benditos de meu Pai, possuí por
            herança o reino que vos está preparado desde a fundação do
            mundo." Não realeza de governante distante, mas a do Pastor
            que se identifica com os pequeninos e recompensa quem os
            serviu sem saber que servia a ti. Ao longo destas semanas
            caminhamos por Gênesis e Êxodo, por profetas e juízas, por
            parábolas de talentos e virgens vigilantes. Hoje, diante do
            teu trono, reconheço: tu és Rei — não pela força, mas pelo
            amor que se faz serviço. Que o novo ano litúrgico, que
            começa com o Advento, me encontre mais disposto a servir-te
            nos pequeninos do que estava há um ano. Amém.`),
        },
        meditation: {
          prompt: t(`O ano litúrgico termina não com uma imagem de poder
            triunfante distante, mas com o Rei que se identifica com quem
            tem fome, sede e está preso — a realeza de Cristo se define
            pelo serviço, não pela dominação.`),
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
            title: 'O Reino Preparado Desde a Fundação',
            text: t(`Senhor Jesus, Rei eterno, encerramos este ciclo
              lembrando que o teu Reino foi preparado desde a fundação
              do mundo e não terá fim. Recebe a nossa adoração e prepara
              o nosso coração para o Advento que começa amanhã. Amém.`),
          },
          meditation: {
            prompt: t(`O fim do ano litúrgico encontra o seu começo:
              adoramos o Rei que já reina e nos preparamos para celebrar
              a sua vinda no Advento.`),
            questions: [
              'Com que disposição de coração você entra neste novo Advento?',
              'O que você quer deixar sob o senhorio de Cristo neste novo ano que começa?',
              'Como você pode adorar o Rei servindo alguém hoje?',
            ],
          },
        },
      },
    },
  ],
};

export default ordinaryA;
