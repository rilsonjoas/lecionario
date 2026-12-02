/**
 * Epifania — conteúdo comum aos 3 ciclos.
 *
 * `epiphanyDay` — o próprio 6/jan (visita dos magos, Isaías 60/Mateus
 * 2:1-12), uma das poucas leituras fixas do RCL, igual nos 3 ciclos.
 * `epiphanyGapWeek` — os dias entre 6/jan e o 1º domingo real depois
 * da Epifania (sempre o Batismo do Senhor), que variam de 0 a 6
 * dependendo do dia da semana em que cai 6/jan. Mesmo padrão de
 * `trinityWeek{A,B,C}` em ordinary-*.ts: 6 entradas, indexadas por
 * `date.getDay() - 1` (1=segunda…6=sábado), meditações sobre a
 * própria narrativa da Epifania, comuns aos 3 ciclos já que o RCL não
 * atribui leitura própria a esses dias.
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

// Epifania do Senhor (6/jan) — Isaías 60:1-6 · Salmo 72:1-7, 10-14 · Efésios 3:1-12 · Mateus 2:1-12
export const epiphanyDay: DevotionalSlot = {
  default: {
    prayer: {
      title: 'Do Oriente Vimos a Sua Estrela',
      text: t(`Senhor, os magos vieram "do oriente" — de fora do povo
        da promessa — guiados apenas por uma estrela, dizendo: "vimos a
        sua estrela e viemos adorá-lo." Tua revelação sempre foi maior
        do que as fronteiras que os homens traçam. Ajuda-me a reconhecer
        que tua luz chama gente de todo lugar, inclusive de onde eu
        menos esperaria. Amém.`),
    },
    meditation: {
      prompt: t(`Os magos eram estrangeiros, provavelmente astrólogos
        pagãos — não faziam parte do povo da aliança, e ainda assim
        foram os primeiros gentios a reconhecer e adorar o Messias,
        antes mesmo dos líderes religiosos de Jerusalém.`),
      questions: [
        'Você já subestimou a capacidade de alguém "de fora" reconhecer Deus genuinamente?',
        'Que "estrela" — sinal inesperado, pista incomum — Deus já usou para te guiar até ele?',
        'Como a inclusão dos magos, logo no início do evangelho, já anuncia o alcance universal de Jesus?',
      ],
    },
  },
  occurrences: {
    2: {
      prayer: {
        title: 'Voltar por Outro Caminho',
        text: t(`Senhor, em Jerusalém todos sabiam onde o Cristo deveria
          nascer, mas ninguém deu um passo até Belém; só os magos se
          prostraram e, avisados, voltaram por outro caminho. Livra-me
          de conhecer as tuas promessas de cabeça e permanecer imóvel
          por medo ou comodismo. Quando eu me encontrar contigo, muda
          a minha rota de volta. Amém.`),
      },
      meditation: {
        prompt: t(`Herodes e toda Jerusalém "se perturbaram" com a
          notícia do novo rei, e os escribas citaram Miqueias com
          precisão — mas nenhum deles caminhou os poucos quilômetros
          até Belém. Ter a informação certa não equivale a adorar; o
          encontro verdadeiro com Cristo sempre altera o caminho de
          retorno.`),
        questions: [
          'Em que área da sua vida você tem "conhecimento bíblico de Jerusalém" sem a disposição de caminhar até Belém?',
          'O que em você "se perturba" quando o reinado de Jesus ameaça os seus próprios planos ou seguranças?',
          'Que "outro caminho" — mudança prática de rota ou hábito — Deus está pedindo no seu retorno hoje?',
        ],
      },
    },
  },
};

// Dias entre a Epifania e o Batismo do Senhor (varia de 0 a 6 dias,
// dependendo do dia da semana em que cai 6/jan)
export const epiphanyGapWeek: DevotionalSlot[] = [
  {
    default: {
      prayer: {
        title: 'Toda a Jerusalém Se Perturbou',
        text: t(`Senhor, quando os magos anunciaram o nascimento do
          "rei dos judeus", Herodes "perturbou-se, e com ele toda a
          Jerusalém." A chegada do Messias não foi recebida com alegria
          universal — muitos a sentiram como ameaça ao poder
          estabelecido. Examina em mim qualquer resistência semelhante
          diante do que tua presença pode reordenar. Amém.`),
      },
      meditation: {
        prompt: t(`A reação de medo e perturbação, vinda precisamente
          de quem detinha poder religioso e político, contrasta com a
          alegria simples dos magos — a mesma notícia gerou reações
          opostas dependendo do que cada um tinha a perder.`),
        questions: [
          'Existe algo em você que reage com resistência, não alegria, diante de mudanças que Deus pode estar trazendo?',
          'O que você teria a "perder" se Deus reordenasse completamente suas prioridades atuais?',
          'Como distinguir entre preocupação legítima e resistência ao que Deus está fazendo?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Profecia na Boca dos Escribas',
          text: t(`Senhor, os principais sacerdotes e escribas citaram
            Miqueias sem hesitar: "Em Belém da Judeia", mas nenhum deles
            se levantou para ir adorar. Guarda-me da frieza de quem
            domina as respostas certas sobre ti enquanto o coração
            permanece sentado à distância. Transforma o meu saber em
            caminhada. Amém.`),
        },
        meditation: {
          prompt: t(`Os escribas conheciam o texto profético de cor, mas
            serviram apenas de placa de sinalização para os estrangeiros
            passarem. É possível ser tecnicamente ortodoxo e
            espiritualmente imóvel.`),
          questions: [
            'Em que momento você percebeu que sabia explicar uma verdade bíblica, mas não a estava vivendo?',
            'O que costuma anestesiar o seu coração mesmo quando você está cercado de boa teologia?',
            'Qual é o próximo passo simples de obediência que você já sabe que precisa dar hoje?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Inquiriu com Precisão',
        text: t(`Senhor, Herodes "inquiriu com precisão" sobre o tempo
          do nascimento, mas usou esse conhecimento para o mal, não
          para adoração. Conhecimento sobre ti sem disposição de
          submissão pode se tornar instrumento de destruição, não de
          vida. Examina como uso o que sei sobre ti. Amém.`),
      },
      meditation: {
        prompt: t(`Herodes demonstra investigação cuidadosa e precisa —
          ele não ignora a profecia, ele a estuda atentamente — mas seu
          conhecimento serve a intenções destrutivas, não à adoração
          genuína.`),
        questions: [
          'Você já usou conhecimento religioso ou bíblico para fins que não eram genuinamente de adoração?',
          'Como conhecimento preciso sobre Deus pode coexistir com um coração completamente fechado a ele?',
          'O que garante que seu próprio conhecimento sobre Deus se traduza em adoração, não em controle ou manipulação?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fingir Adoração para Matar',
          text: t(`Senhor, Herodes pediu notícias do menino "para que
            também eu vá adorá-lo", usando a linguagem da piedade para
            esconder o medo de perder o trono. Desmascara em mim toda
            religiosidade que só quer te manter sob controle. Que a minha
            adoração seja entrega real, não fachada. Amém.`),
        },
        meditation: {
          prompt: t(`A frase "para que também eu vá adorá-lo" é uma das
            maiores ironias do evangelho: a piedade usada como disfarce
            da autopreservação.`),
          questions: [
            'Onde você tende a usar linguagem espiritual para proteger uma posição ou vontade própria?',
            'Por que é tão difícil admitir a Deus que temos medo de perder o controle?',
            'Como seria orar hoje sem nenhuma máscara, entregando o trono que você tenta segurar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'A Estrela Ia Adiante Deles',
        text: t(`Senhor, depois de saírem de Jerusalém, "a estrela que
          tinham visto quando no oriente ia adiante deles, até que...
          se deteve sobre o lugar onde estava o menino." Tua orientação
          continuou, passo a passo, até o destino final. Confio que
          continuas guiando, mesmo quando o caminho não está
          completamente claro de uma vez. Amém.`),
      },
      meditation: {
        prompt: t(`A estrela não revela o destino completo de uma vez
          — ela guia progressivamente, "adiante deles", exigindo
          disposição de continuar seguindo passo a passo.`),
        questions: [
          'Você prefere ver o caminho inteiro de uma vez, ou consegue confiar em orientação passo a passo?',
          'Que "estrela" — sinal, convicção, oportunidade — está te guiando atualmente, mesmo sem revelar o destino completo?',
          'O que ajudaria você a continuar seguindo, mesmo sem certeza total do que vem depois?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quando a Luz Volta Fora do Palácio',
          text: t(`Senhor, a estrela só reapareceu aos magos depois que
            eles deixaram o palácio de Herodes e retomaram a estrada.
            Muitas vezes procuro tua clareza dentro dos centros de poder
            e aprovação humana, quando tua luz me espera do lado de
            fora. Dá-me coragem para sair. Amém.`),
        },
        meditation: {
          prompt: t(`Em Jerusalém, os magos dependeram de informações
            políticas; só ao saírem da cidade a estrela voltou a
            brilhar. Há direções de Deus que só se tornam visíveis quando
            deixamos certas dependências para trás.`),
          questions: [
            'De que "palácios" ou aprovações humanas você tem dependido para tomar decisões que cabiam só a Deus?',
            'Você já sentiu a luz de Deus voltar justamente depois de abandonar uma segurança artificial?',
            'O que você precisa deixar para trás hoje para voltar a enxergar a direção com clareza?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Regozijaram-se com Grande Alegria',
        text: t(`Senhor, ao verem a estrela se deter, os magos
          "regozijaram-se com grande alegria." Depois de uma longa
          jornada, a chegada trouxe alegria genuína, não apenas alívio.
          Que minha própria busca por ti, quando alcançar seus momentos
          de resposta, produza essa mesma alegria plena. Amém.`),
      },
      meditation: {
        prompt: t(`A intensidade da reação — "grande alegria" — depois
          de uma jornada longa e incerta, sugere que buscas prolongadas,
          quando alcançam seu objetivo, produzem alegria mais profunda
          do que respostas fáceis e imediatas.`),
        questions: [
          'Você já experimentou alegria mais profunda precisamente porque a busca foi longa e incerta?',
          'Que busca prolongada você está sustentando atualmente, confiando numa alegria semelhante no fim?',
          'Como cultivar essa esperança de alegria plena, mesmo no meio da jornada ainda incompleta?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Uma Casa Comum, Não um Palácio',
          text: t(`Senhor, a estrela não parou sobre uma corte, mas sobre
            uma casa simples, onde os magos viram "o menino com Maria,
            sua mãe". Ensina-me a não desprezar os lugares pequenos onde
            escolhes habitar. Que eu saiba me prostrar diante da tua
            humildade. Amém.`),
        },
        meditation: {
          prompt: t(`Sábios acostumados a palácios não se escandalizaram
            com a simplicidade de uma casa comum em Belém. A grandeza
            de Deus raramente usa a estética do poder humano.`),
          questions: [
            'Você costuma procurar Deus apenas em experiências grandiosas e ignora a sua presença no cotidiano simples?',
            'O que na humildade de Jesus ainda desafia as suas expectativas sobre como Deus deveria agir?',
            'Onde, na sua rotina comum de hoje, você pode reconhecer a presença do Rei e se prostrar?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Abrindo os Seus Tesouros',
        text: t(`Senhor, os magos, "abrindo os seus tesouros, ofertaram-
          lhe dádivas: ouro incenso e mirra." A adoração genuína se
          expressou em generosidade concreta, não apenas em sentimento
          interno. Que minha própria adoração se traduza em ofertas
          reais, não apenas em palavras. Amém.`),
      },
      meditation: {
        prompt: t(`As três dádivas — ouro (realeza), incenso
          (divindade), mirra (sofrimento e morte) — carregam significado
          profético sobre quem Jesus era e o que enfrentaria, tornando a
          oferta dos magos mais do que presente comum.`),
        questions: [
          'Sua adoração se traduz em ofertas concretas — tempo, recursos, atenção — ou permanece apenas em sentimento interno?',
          'O que você poderia "abrir" hoje — recursos guardados, talentos não usados — como oferta genuína a Deus?',
          'Como as dádivas proféticas dos magos (realeza, divindade, sofrimento) enriquecem sua compreensão de quem Jesus é?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mirra no Berço do Rei',
          text: t(`Senhor, entre ouro e incenso, os magos colocaram mirra
            diante de uma criança — perfume de sepultamento para um Rei
            que nasceu para morrer por nós. Obrigado porque a tua cruz
            não foi acidente, mas amor decidido desde o princípio.
            Recebe a minha gratidão silenciosa. Amém.`),
        },
        meditation: {
          prompt: t(`Dar mirra a um recém-nascido parece estranho à
            primeira vista, mas antecipa o destino do Messias: o mesmo
            corpo adorado em Belém seria ungido para o sepultamento.`),
          questions: [
            'Como muda a sua oração lembrar que Jesus assumiu a nossa história já sabendo do preço da cruz?',
            'Você consegue adorar a Deus não só pelo que ele dá, mas pelo que ele decidiu sofrer por você?',
            'Que área difícil da sua vida precisa ser colocada hoje diante desse Rei que conhece a dor?',
          ],
        },
      },
    },
  },
  {
    default: {
      prayer: {
        title: 'Regressaram à Sua Terra por Outro Caminho',
        text: t(`Senhor, encerramos esta semana com os magos avisados
          em sonho, regressando "à sua terra por outro caminho." O
          encontro contigo mudou até a rota do retorno — não voltaram
          pelo mesmo caminho de antes. Que meu próprio encontro contigo
          mude concretamente a direção da minha vida daqui em diante.
          Amém.`),
      },
      meditation: {
        prompt: t(`O detalhe do "outro caminho" é simbólico além do
          literal — um encontro genuíno com Cristo torna impossível
          voltar exatamente pela mesma rota de antes, em qualquer
          sentido da vida.`),
        questions: [
          'Como um encontro genuíno com Deus já mudou a "rota" da sua própria vida, de forma concreta?',
          'Que "caminho antigo" você precisa deixar de seguir, à luz do que já conheceu de Cristo?',
          'O que significaria, esta semana, escolher deliberadamente "outro caminho" em alguma área específica da sua vida?',
        ],
      },
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Avisados no Silêncio do Sono',
          text: t(`Senhor, enquanto Herodes armava estratégias no
            palácio, tu falaste com os magos em sonho, no silêncio da
            noite, livrando-os da armadilha. Confio na tua proteção
            discreta, que age mesmo quando eu não estou no controle.
            Guarda os meus passos hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Deus não precisou enfrentar Herodes publicamente
            para proteger os magos; bastou um aviso silencioso durante
            o sono. A providência de Deus costuma ser mais discreta do
            que os nossos medos.`),
          questions: [
            'Você consegue descansar sabendo que Deus continua cuidando da sua história mesmo quando você dorme?',
            'Em que situação atual você está tentando resolver na força o que pede confiança na providência de Deus?',
            'Como cultivar mais silêncio e escuta para perceber os avisos sutis de Deus?',
          ],
        },
      },
    },
  },
];
