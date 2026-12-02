/**
 * Quaresma — Ciclo C — conteúdo ancorado no RCL (leituras reais),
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

// Quaresma 1 — Deuteronômio 26:1-11 · Salmo 91:1-2, 9-16 · Romanos 10:8b-13 · Lucas 4:1-13
const week1: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Arameu Prestes a Perecer Era Meu Pai',
      text: t(`Senhor, a instrução para oferecer as primícias começa
        com uma confissão de origem humilde: "arameu prestes a
        perecer era meu pai." A gratidão genuína começa reconhecendo
        de onde realmente viemos, não pretendendo grandeza original.
        Que minha própria oferta comece com essa mesma humildade
        honesta. Amém.`),
    },
    meditation: {
      prompt: t(`A liturgia das primícias exige que cada geração
        recite ativamente a própria história de vulnerabilidade e
        resgate — memória ritualizada que impede esquecimento
        confortável das origens humildes.`),
      questions: [
        'Você mantém memória ativa das suas próprias origens humildes, ou tende a esquecer de onde realmente veio?',
        'Como recitar conscientemente sua própria história de resgate poderia aprofundar sua gratidão hoje?',
        'Que "primícias" — melhor parte do que você recebeu — você poderia oferecer a Deus nesta primeira semana de Quaresma?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porás Tudo no Cesto e Irás ao Lugar',
          text: t(`Senhor, em Deuteronômio 26, a gratidão não fica só
            no pensamento: ela pede um cesto real, uma caminhada até o
            altar e uma entrega concreta diante de ti. Ensina-me a
            transformar reconhecimento interior em gesto visível de
            generosidade. Amém.`),
        },
        meditation: {
          prompt: t(`A fé bíblica une memória e gesto concreto: colocar
            os primeiros frutos no cesto torna tangível a dependência
            de Deus que sustentou toda a colheita.`),
          questions: [
            'Onde sua gratidão tem ficado apenas em palavras sem se traduzir em gesto concreto?',
            'O que significa hoje separar o melhor — e não as sobras — para oferecer a Deus e ao próximo?',
            'Como a prática de dar concretude à gratidão pode marcar o início desta sua Quaresma?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Senhor Ouviu a Nossa Voz',
      text: t(`Senhor, a confissão continua: "clamamos ao Senhor
        Deus de nossos pais, e o Senhor ouviu a nossa voz, e atentou
        para a nossa aflição." Um Deus que genuinamente escuta e
        responde ao clamor real do seu povo. Que eu clame com essa
        mesma confiança de ser ouvido. Amém.`),
    },
    meditation: {
      prompt: t(`A confissão liga deliberadamente clamor humano e
        resposta divina — não oração enviada ao vazio, mas diálogo
        real onde Deus genuinamente "atenta" para aflição específica.`),
      questions: [
        'Você clama a Deus com a confiança genuína de que ele "atenta" para sua aflição específica?',
        'Que aflição você precisa trazer, com essa mesma confiança de ser realmente ouvido, nesta Quaresma?',
        'Como lembrar de momentos passados em que Deus genuinamente ouviu e respondeu poderia fortalecer sua fé presente?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Te Alegrarás por Todo o Bem',
          text: t(`Senhor, depois da confissão e da oferta, ordenas ao
            teu povo: "te alegrarás por todo o bem que o Senhor teu Deus
            te tem dado, tu, o levita e o estrangeiro." Que minha
            gratidão sempre transborde em mesa partilhada com quem está
            à margem. Amém.`),
        },
        meditation: {
          prompt: t(`A liturgia das primícias termina em alegria
            comunitária que inclui o levita e o estrangeiro, mostrando
            que a bênção recebida de Deus nunca é para consumo fechado.`),
          questions: [
            'Quem são os "estrangeiros" ou pessoas vulneráveis ao seu redor que poderiam participar da sua alegria e provisão?',
            'Você costuma celebrar os bens recebidos com gratidão aberta ou com medo de faltar?',
            'Que atitude prática de partilha pode expressar hoje sua alegria diante de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Aquele Que Habita no Esconderijo do Altíssimo',
      text: t(`Senhor, o salmista declara: "aquele que habita no
        esconderijo do Altíssimo, à sombra do Todo-Poderoso
        descansará." Um lugar de refúgio genuíno e permanente, não
        visita ocasional. Que eu "habite" nessa proteção, não apenas
        a visite esporadicamente. Amém.`),
    },
    meditation: {
      prompt: t(`O verbo "habitar" sugere residência permanente, não
        visita temporária — o salmo convida a uma relação de morada
        contínua na proteção de Deus, não apenas recurso ocasional em
        crise.`),
      questions: [
        'Sua relação com a proteção de Deus se parece mais com "habitar" continuamente ou "visitar" apenas em momentos de crise?',
        'O que significaria cultivar essa morada permanente, não apenas recurso emergencial?',
        'Como essa Quaresma poderia ser oportunidade de aprofundar esse "habitar", não apenas visitas ocasionais a Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Estou com Ele na Angústia',
          text: t(`Senhor, no final do Salmo 91, não prometes ausência
            de tribulação, mas companhia fiel: "eu estou com ele na
            angústia; livrá-lo-ei e o glorificarei." Obrigado porque
            não esperas que eu saia da dor para então me encontrar.
            Amém.`),
        },
        meditation: {
          prompt: t(`A voz de Deus no encerramento do salmo muda a
            promessa de proteção abstrata para presença pessoal dentro
            da própria angústia.`),
          questions: [
            'Você espera que Deus apenas remova a angústia ou consegue perceber a presença dele dentro dela?',
            'Como a certeza de que Deus está com você na angústia muda sua forma de atravessar dias pesados?',
            'Em que situação atual você precisa se apoiar mais na companhia de Deus do que em respostas rápidas?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Todo Aquele Que Invocar o Nome do Senhor Será Salvo',
      text: t(`Senhor, Paulo declara: "todo aquele que invocar o
        nome do Senhor será salvo... não há distinção entre judeu e
        grego." Uma promessa universal e acessível, sem barreiras
        étnicas ou de mérito. Que eu invoque teu nome hoje com essa
        mesma confiança simples. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo enfatiza deliberadamente a ausência de
        distinção — "o mesmo Senhor... rico para com todos" — uma
        promessa radicalmente inclusiva que rompe categorias sociais
        rígidas da época.`),
      questions: [
        'Você já se excluiu, mesmo inconscientemente, dessa promessa universal por sentir que não se qualifica de alguma forma?',
        'Como essa ausência de distinção — nenhuma barreira étnica, social ou de mérito — muda sua confiança em se aproximar de Deus?',
        'O que significaria invocar hoje o nome do Senhor com essa mesma simplicidade acessível?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Palavra Está Perto de Ti',
          text: t(`Senhor, Paulo lembra que não precisamos subir ao
            céu nem descer ao abismo para alcançar tua graça, pois "a
            palavra está perto de ti, na tua boca e no teu coração".
            Livra-me de complicar o que já colocaste ao alcance da minha
            fé. Amém.`),
        },
        meditation: {
          prompt: t(`Citando Deuteronômio, Paulo mostra que a fé não
            exige proezas impossíveis, mas acolhida sincera da palavra
            que já foi aproximada de nós em Cristo.`),
          questions: [
            'Em que momentos você transforma o caminho da fé em uma escalada pesada, esquecendo que a palavra está perto?',
            'Há coerência hoje entre o que está na sua boca e o que você guarda no coração?',
            'Como acolher com simplicidade a graça que Deus já colocou diante de você?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Cheio do Espírito Santo, Voltou do Jordão',
      text: t(`Senhor Jesus, "cheio do Espírito Santo, voltou do
        Jordão; e era levado pelo Espírito no deserto." A mesma
        plenitude do Espírito que marcou teu batismo te conduziu
        diretamente à provação. Que eu confie que o Espírito me guia
        mesmo através de deserto, não apenas para longe dele. Amém.`),
    },
    meditation: {
      prompt: t(`Lucas enfatiza a plenitude contínua do Espírito —
        "cheio... era levado" — mesmo durante a experiência do
        deserto, sugerindo que a presença do Espírito não garante
        ausência de provação, mas sustenta através dela.`),
      questions: [
        'Você associa a plenitude do Espírito apenas com momentos confortáveis, ou reconhece que ele também guia através de desertos?',
        'Como essa continuidade — cheio do Espírito antes e durante a provação — muda sua expectativa sobre dificuldades presentes?',
        'Que "deserto" você está atravessando agora, precisando confiar nessa mesma condução contínua do Espírito?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quarenta Dias Tentado pelo Diabo',
          text: t(`Senhor Jesus, passaste quarenta dias no deserto
            enfrentando provação contínua, não apenas no último
            instante. Obrigado porque conheces por dentro o desgaste
            das lutas prolongadas e não nos abandonas quando o tempo
            parece se estender. Amém.`),
        },
        meditation: {
          prompt: t(`A Quaresma espelha os quarenta dias de Jesus: a
            fidelidade se forja na constância diária, especialmente
            quando o cansaço se acumula.`),
          questions: [
            'Como você lida com provações que não se resolvem em um dia, mas exigem perseverança por semanas?',
            'O que sustenta sua fidelidade quando o entusiasmo inicial diminui?',
            'Que prática simples pode manter seu coração ancorado em Cristo durante estes dias de deserto?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nem Só de Pão Viverá o Homem',
      text: t(`Senhor Jesus, diante da primeira tentação, respondeste:
        "nem só de pão viverá o homem." Priorizaste a Palavra mesmo
        diante de fome física real depois de quarenta dias. Ensina-me
        essa mesma prioridade diante das minhas próprias necessidades
        urgentes. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus não nega a realidade da fome física genuína
        — ele simplesmente recusa deixar que essa necessidade real
        dite suas escolhas acima da fidelidade à Palavra.`),
      questions: [
        'Que necessidade real e urgente você está enfrentando que poderia te tentar a comprometer princípios por alívio imediato?',
        'Como Jesus modela reconhecer necessidade real sem deixar que ela determine automaticamente a resposta?',
        'O que significaria priorizar a Palavra de Deus mesmo diante de uma necessidade física ou emocional genuína?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ao Senhor Teu Deus Adorarás',
          text: t(`Senhor Jesus, quando o tentador ofereceu todos os
            reinos do mundo em troca de um único gesto de submissão,
            recusaste atalhos e declaraste: "ao Senhor teu Deus
            adorarás, e só a ele servirás." Guarda-me de trocar
            fidelidade por influência ou facilidade. Amém.`),
        },
        meditation: {
          prompt: t(`A segunda tentação em Lucas expõe a sedução do
            atalho: conquistar poder e alcance sem passar pelo caminho
            da cruz e da obediência exclusiva a Deus.`),
          questions: [
            'Que atalhos sedutores têm aparecido diante de você, prometendo resultado rápido ao custo da integridade?',
            'O que hoje disputa sua adoração exclusiva além de Deus?',
            'Como discernir entre oportunidades legítimas e compromissos que exigem dobrar o joelho ao que não vem de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Até Ocasião Oportuna',
      text: t(`Senhor, encerramos esta primeira semana com o detalhe
        significativo: depois de resistir às três tentações, "o
        Diabo... retirou-se dele até ocasião oportuna." A vitória
        naquele momento não significava fim permanente da provação.
        Que eu permaneça vigilante mesmo depois de resistir com
        sucesso a uma tentação específica. Amém.`),
    },
    meditation: {
      prompt: t(`Lucas, diferente de Mateus e Marcos, inclui essa
        nota inquietante — a tentação retorna "até ocasião oportuna"
        — preparando o leitor para reconhecer que a provação de Jesus
        continuaria ao longo de todo o ministério.`),
      questions: [
        'Esta primeira semana de Quaresma — da confissão humilde das primícias às tentações resistidas por Jesus — o que te ensinou sobre vigilância contínua?',
        'Você já baixou a guarda depois de resistir a uma tentação específica, esquecendo que ela poderia retornar em outro momento?',
        'Como você quer entrar na segunda semana da Quaresma, mantendo essa vigilância sem ansiedade excessiva?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Tentarás o Senhor Teu Deus',
          text: t(`Senhor Jesus, no pináculo do templo, recusaste
            forçar um espetáculo para testar o cuidado do Pai. Livra-me
            de exigir provas teatrais da tua fidelidade quando já me
            deste tua palavra suficiente para caminhar hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A última tentação em Lucas confronta a
            presunção religiosa: usar promessas bíblicas para manipular
            Deus em vez de confiar nele com humildade.`),
          questions: [
            'Em que situações você se sente tentado a "testar" Deus exigindo sinais extraordinários em vez de obedecer ao que já sabe?',
            'Qual é a diferença entre confiar na proteção de Deus e agir com imprudência espiritual?',
            'Como você quer entrar na segunda semana da Quaresma, escolhendo confiança humilde em vez de espetáculo?',
          ],
        },
      },
    },
  },
];

// Quaresma 2 — Gênesis 15:1-12, 17-18 · Salmo 27 · Filipenses 3:17-4:1 · Lucas 13:31-35
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Não Temas, Abrão; Eu Sou o Teu Escudo',
      text: t(`Senhor, disseste a Abrão: "não temas, Abrão; eu sou o
        teu escudo, o teu galardão será grandíssimo." Uma promessa de
        proteção e recompensa que precedeu qualquer pergunta ou
        dúvida de Abrão. Que eu receba essa mesma garantia antes de
        trazer minhas próprias ansiedades. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa vem espontaneamente, não como resposta a
        pedido específico — Deus antecipa o medo de Abrão antes que
        ele seja verbalizado, oferecendo segurança proativa.`),
      questions: [
        'Você já experimentou Deus oferecendo segurança antes mesmo de você verbalizar seu próprio medo?',
        'Como a imagem de Deus como "escudo" muda sua percepção de proteção real diante de ameaças presentes?',
        'Que medo não verbalizado você precisa trazer hoje diante dessa mesma promessa proativa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Olha Agora para os Céus e Conta as Estrelas',
          text: t(`Senhor, quando Abrão só via a própria esterilidade e
            limitação, tu o levaste para fora da tenda e disseste: "olha
            agora para os céus e conta as estrelas." Tira-me do espaço
            estreito das minhas preocupações e amplia meu horizonte com
            tuas promessas. Amém.`),
        },
        meditation: {
          prompt: t(`Deus responde à limitação humana tirando Abrão de
            dentro da tenda para contemplar o céu noturno: a fé nasce
            quando olhamos para o tamanho de Deus, não só para os
            nossos recursos.`),
          questions: [
            'Em que áreas da sua vida você tem permanecido dentro da "tenda", olhando apenas para o que falta?',
            'O que significa hoje dar um passo para fora e contemplar a grandeza de Deus?',
            'Que promessa de Deus parece grande demais para os seus recursos atuais?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Creu Abrão no Senhor',
      text: t(`Senhor, diante da promessa de descendência
        incontável como as estrelas, "creu Abrão no Senhor, e o
        Senhor imputou-lhe isto como justiça." Fé genuína, não
        certeza baseada em evidência visível completa. Que minha
        própria fé seja contada dessa mesma forma. Amém.`),
    },
    meditation: {
      prompt: t(`A fé de Abrão é declarada justiça precisamente no
        momento de maior incerteza visível — antes de qualquer
        cumprimento tangível da promessa, apenas confiança na palavra
        dada.`),
      questions: [
        'Você associa "justiça" ou aprovação de Deus mais com desempenho visível ou com fé genuína, mesmo sem evidência completa?',
        'Que promessa de Deus você ainda precisa crer, apesar de não ver evidência visível completa dela?',
        'Como essa história desafia sua necessidade de certeza total antes de confiar?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Um Fogo Fumegante e Uma Tocha Acesa',
          text: t(`Senhor, na aliança com Abrão, somente tu passaste
            entre os pedaços divididos, assumindo sozinho o peso do
            juramento. Agradeço porque a firmeza da tua aliança depende
            da tua fidelidade inabalável, e não da minha força
            oscilante. Amém.`),
        },
        meditation: {
          prompt: t(`No ritual antigo de aliança, ambas as partes
            passavam entre os animais partidos; em Gênesis 15, apenas
            Deus passa, tornando-se fiador unilateral da promessa.`),
          questions: [
            'Como muda sua paz saber que Deus assumiu a responsabilidade principal pela aliança com você?',
            'Onde você ainda tenta "merecer" pela própria força o que Deus já garantiu por graça?',
            'Que área instável da sua vida precisa descansar hoje na fidelidade de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Uma Coisa Pedi ao Senhor',
      text: t(`Senhor, o salmista foca seu desejo mais profundo: "uma
        coisa pedi ao Senhor, e a buscarei: que possa morar na casa
        do Senhor todos os dias da minha vida." Diante de tantos
        pedidos possíveis, ele escolhe presença contínua acima de
        tudo. Ajuda-me a simplificar meus próprios desejos até esse
        núcleo. Amém.`),
    },
    meditation: {
      prompt: t(`Em meio a um salmo que reconhece adversários reais
        e perigo genuíno, o pedido central do salmista não é
        livramento das circunstâncias, mas proximidade contínua com
        Deus.`),
      questions: [
        'Se pudesse fazer apenas "uma coisa" pedida a Deus, seria proximidade contínua com ele, ou outra coisa?',
        'O que revela sobre suas prioridades reais a lista de coisas que você mais pede a Deus?',
        'Como simplificar seus desejos até esse núcleo de presença contínua, sem negar necessidades reais?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Espera no Senhor, Anima-te',
          text: t(`Senhor, o Salmo 27 termina com um chamado à
            coragem paciente: "espera no Senhor, anima-te, e ele
            fortalecerá o teu coração." Quando a resposta demora,
            sustenta minha alma para que eu não desista antes da hora.
            Amém.`),
        },
        meditation: {
          prompt: t(`Esperar no Senhor, na linguagem dos salmos, não é
            passividade resignada, mas vigilância firme que fortalece o
            coração enquanto o tempo de Deus se cumpre.`),
          questions: [
            'O que costuma enfraquecer seu ânimo quando você precisa esperar por uma resposta de Deus?',
            'Qual é a diferença entre esperar com ansiedade e esperar com o coração fortalecido no Senhor?',
            'Em que situação atual você precisa ouvir hoje: "espera no Senhor, anima-te"?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Nossa Pátria Está nos Céus',
      text: t(`Senhor, Paulo lembra: "a nossa pátria está nos céus,
        donde também aguardamos um Salvador." Uma identidade que
        transcende cidadania terrena, moldando prioridades presentes.
        Que eu viva com essa consciência de pertencimento maior, sem
        negligenciar responsabilidades terrenas reais. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo escreve isso alertando contra aqueles "cujo
        deus é o ventre" — pessoas cuja identidade última está
        completamente presa às coisas terrenas, em contraste com essa
        cidadania celestial que reorienta prioridades.`),
      questions: [
        'Sua identidade principal está mais ancorada em "cidadania terrena" (nacionalidade, carreira, status) ou nessa pátria celestial?',
        'Como viver com essa consciência dupla, sem negligenciar responsabilidades terrenas reais nem esquecer o pertencimento maior?',
        'O que significaria reorganizar hoje uma prioridade específica à luz dessa cidadania celestial?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sede Meus Imitadores, Irmãos',
          text: t(`Senhor, em Filipenses 3, Paulo convida os cristãos
            a observarem quem caminha segundo o exemplo da cruz. Dá-me
            discernimento para escolher boas referências de fé e
            integridade para que minha vida também aponte para Cristo.
            Amém.`),
        },
        meditation: {
          prompt: t(`Ninguém amadurece na fé isolado: Paulo destaca a
            importância de modelos visíveis que encarnam o caminho da
            cruz em contraste com a busca por glória própria.`),
          questions: [
            'Quem são hoje as pessoas cujo exemplo de fé e humildade inspira seu caminhar com Cristo?',
            'Que tipo de exemplo sua rotina diária tem deixado para quem convive com você?',
            'Como você pode cultivar amizades espirituais mais saudáveis nesta Quaresma?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ide e Dizei a Essa Raposa',
      text: t(`Senhor Jesus, diante da ameaça de Herodes, respondeste
        com firmeza corajosa: "ide e dizei a essa raposa: eis que vou
        expulsando demônios e fazendo curas, hoje e amanhã." Nenhuma
        intimidação te desviou do teu propósito determinado. Que eu
        tenha essa mesma coragem diante de ameaças ao meu próprio
        chamado. Amém.`),
    },
    meditation: {
      prompt: t(`A resposta de Jesus não é nem covarde nem
        imprudentemente confrontadora — ele nomeia a ameaça
        diretamente, mas mantém o foco em continuar sua missão, não
        em reagir emocionalmente à intimidação.`),
      questions: [
        'Você já se deixou desviar do seu propósito por intimidação ou ameaça, mesmo quando o chamado permanecia claro?',
        'Como a resposta calma mas firme de Jesus poderia moldar sua própria reação diante de oposição?',
        'Que "raposa" ameaçadora você precisa enfrentar hoje sem desviar do que já sabe que deve fazer?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Hoje, Amanhã e ao Terceiro Dia',
          text: t(`Senhor Jesus, caminhaste para Jerusalém sabendo
            exatamente o ritmo da tua missão: "hoje e amanhã, e ao
            terceiro dia serei consumado." Livra-me da pressa ansiosa e
            da paralisia pelo medo, dando-me fidelidade passo a passo.
            Amém.`),
        },
        meditation: {
          prompt: t(`Jesus não tem a agenda ditada por Herodes nem
            pelos boatos; Ele caminha no tempo estabelecido pelo Pai,
            com lucidez até o terceiro dia.`),
          questions: [
            'Quem ou o que tem ditado o ritmo dos seus dias: a urgência dos outros ou o propósito de Deus?',
            'Como a certeza de que sua vida está nas mãos do Pai traz serenidade diante de pressões externas?',
            'Qual é a tarefa fiel de "hoje e amanhã" que Deus colocou diante de você?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Quantas Vezes Quis Eu Ajuntar os Teus Filhos',
      text: t(`Senhor Jesus, lamentaste sobre Jerusalém: "quantas
        vezes quis eu ajuntar os teus filhos, como a galinha ajunta a
        sua ninhada debaixo das asas, e não quiseste!" Um desejo
        genuíno de proteção rejeitado repetidamente, mas não retirado.
        Que eu não resista à tua proteção quando ela é oferecida.
        Amém.`),
    },
    meditation: {
      prompt: t(`A imagem maternal — galinha protegendo seus
        filhotes — combinada com lamento genuíno por rejeição
        repetida, revela um Deus cujo amor persiste mesmo diante de
        recusa contínua.`),
      questions: [
        'Você já resistiu à proteção genuína de Deus, preferindo autonomia que na verdade te deixava mais vulnerável?',
        'Como essa imagem maternal — tão diferente de imagens de poder distante — muda sua percepção do desejo de Deus por você?',
        'O que significaria, hoje, parar de resistir e aceitar essa proteção genuinamente oferecida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Que a Vossa Casa Vos Ficará Deserta',
          text: t(`Senhor Jesus, teu lamento sobre Jerusalém mostra a
            dor de quem vê um povo escolher o caminho da ruína apesar
            de tantos convites à paz. Quebra minha dureza de coração
            para que eu reconheça o tempo da tua visitação. Amém.`),
        },
        meditation: {
          prompt: t(`O juízo anunciado por Jesus não nasce de frieza,
            mas de um coração partido pela recusa humana em acolher o
            cuidado oferecido repetidas vezes.`),
          questions: [
            'Há algum convite recorrente de Deus ao qual você tem respondido com adiamento ou resistência?',
            'Por que às vezes preferimos o orgulho da autossuficiência ao abrigo oferecido por Cristo?',
            'Que passo de retorno sincero você pode dar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Bendito Aquele Que Vem em Nome do Senhor',
      text: t(`Senhor, encerramos esta segunda semana com a
        profecia de Jesus sobre seu próprio retorno futuro:
        "bendito aquele que vem em nome do Senhor." Um vislumbre da
        entrada triunfal que já se aproxima nesta jornada quaresmal.
        Que eu antecipe essa celebração mesmo em meio às dificuldades
        atuais. Amém.`),
    },
    meditation: {
      prompt: t(`Esta profecia antecipa diretamente as palavras que
        a multidão gritaria no Domingo de Ramos — Jesus já sabe, nesta
        segunda semana de Quaresma, exatamente como será recebido
        quando entrar em Jerusalém.`),
      questions: [
        'Esta segunda semana — da promessa de proteção a Abrão ao lamento amoroso sobre Jerusalém — o que te ensinou sobre o desejo persistente de Deus por você?',
        'Como antecipar, mesmo agora, a alegria do Domingo de Ramos que se aproxima nesta jornada quaresmal?',
        'O que você quer levar desta semana para a terceira semana da Quaresma que se inicia?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Transformará o Nosso Corpo Abatido',
          text: t(`Senhor Jesus, ao fechar esta semana, lembro com
            Filipenses 3 que tu transformarás nosso corpo abatido para
            ser conforme o teu corpo glorioso. Sustenta minha esperança
            no teu poder que sujeita todas as coisas a ti. Amém.`),
        },
        meditation: {
          prompt: t(`A esperança cristã não ignora a fragilidade do
            corpo presente, mas confia na transformação futura operada
            pelo Cristo ressurreto.`),
          questions: [
            'Em que momentos sua fragilidade física ou emocional tem pesado mais nesta Quaresma?',
            'Como a promessa da transformação final renova sua coragem para continuar caminhando?',
            'Com que esperança concreta você entra na terceira semana da Quaresma?',
          ],
        },
      },
    },
  },
];

// Quaresma 3 — Isaías 55:1-9 · Salmo 63:1-8 · 1 Coríntios 10:1-13 · Lucas 13:1-9
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Vinde às Águas, Vinde e Comprai Sem Dinheiro',
      text: t(`Senhor, convidas: "todos os que tendes sede, vinde às
        águas... vinde e comprai, sem dinheiro e sem preço." Um
        convite radicalmente generoso, sem barreira financeira ou de
        mérito. Que eu venha hoje sem hesitar, confiando nessa
        acessibilidade total. Amém.`),
    },
    meditation: {
      prompt: t(`O paradoxo deliberado — "comprai sem dinheiro" —
        comunica que o que Deus oferece transcende completamente
        economia de mérito ou troca comercial, um dom genuinamente
        gratuito.`),
      questions: [
        'Você ainda hesita em vir a Deus por sentir que precisa "pagar" de alguma forma antes de merecer o que ele oferece?',
        'Que "sede" você reconhece hoje que precisa levar diante dessa oferta gratuita?',
        'Como viver mais plenamente a partir dessa acessibilidade total, sem barreiras autoimpostas?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Buscai ao Senhor Enquanto Se Pode Achar',
          text: t(`Senhor, em Isaías 55, o convite gratuito vem
            acompanhado de urgência: "buscai ao Senhor enquanto se pode
            achar, invocai-o enquanto está perto." Desperta minha alma
            da indiferença para responder hoje à tua aproximação.
            Amém.`),
        },
        meditation: {
          prompt: t(`A graça é gratuita, mas não banal: Isaías une a
            generosidade da oferta ao chamado urgente para abandonar
            caminhos que afastam de Deus.`),
          questions: [
            'Há alguma decisão espiritual que você vem adiando para "quando tiver mais tempo"?',
            'O que hoje impede você de responder imediatamente à proximidade de Deus?',
            'Como unir gratidão pela graça gratuita com seriedade diante do chamado ao arrependimento?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Por Que Gastais o Dinheiro Naquilo Que Não É Pão?',
      text: t(`Senhor, perguntas com ternura: "por que gastais o
        dinheiro naquilo que não é pão! e o produto do vosso trabalho
        naquilo que não pode satisfazer?" Examina onde tenho investido
        energia e recursos em coisas que nunca poderiam realmente
        satisfazer. Redireciona meu investimento para o que realmente
        importa. Amém.`),
    },
    meditation: {
      prompt: t(`A pergunta de Deus não condena o desejo de
        satisfação — ela questiona a sabedoria de buscar essa
        satisfação em fontes que, por sua própria natureza, nunca
        poderiam genuinamente satisfazer.`),
      questions: [
        'Em que você tem "gastado" tempo, energia ou dinheiro que, honestamente, nunca traz a satisfação genuína que promete?',
        'O que ajudaria você a redirecionar esse investimento para o que realmente pode satisfazer?',
        'Como essa pergunta gentil de Deus, não julgamento severo, poderia abrir espaço para mudança genuína?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Os Meus Pensamentos Não São os Vossos Pensamentos',
          text: t(`Senhor, lembras em Isaías que, assim como os céus
            são mais altos do que a terra, assim os teus caminhos são
            mais altos do que os nossos. Quando não compreendo tua
            misericórdia ou teu tempo, ensina-me a confiar na tua
            sabedoria. Amém.`),
        },
        meditation: {
          prompt: t(`No contexto de Isaías 55, a grandeza dos
            pensamentos de Deus se manifesta especialmente na sua
            disposição de perdoar com abundância além da lógica humana.`),
          questions: [
            'Em que situação atual você está tentando encaixar Deus dentro dos limites do seu próprio raciocínio?',
            'Por que às vezes achamos difícil aceitar que a misericórdia de Deus seja maior que a nossa?',
            'Como descansar hoje na sabedoria mais alta de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Minha Alma Tem Sede de Ti',
      text: t(`Senhor, o salmista declara: "ó Deus, tu és o meu
        Deus; ansiosamente te busco. A minha alma tem sede de ti."
        Desejo ativo e consciente, não busca casual. Que minha própria
        sede espiritual seja tão genuína e reconhecida quanto essa.
        Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem física intensa — "sede", "carne
        deseja" — comunica busca visceral, não intelectual distante,
        um modelo de desejo genuíno e corporal por Deus.`),
      questions: [
        'Você reconhece sua própria "sede" espiritual com essa mesma intensidade visceral, ou ela permanece abstrata?',
        'O que ajudaria você a buscar Deus "ansiosamente", com essa urgência genuína, não apenas rotina distante?',
        'Que prática ajudaria você a reconectar com essa sede real por Deus nesta terceira semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porque a Tua Benignidade É Melhor do Que a Vida',
          text: t(`Senhor, no Salmo 63, mesmo em terra seca e
            cansada, o salmista canta: "a tua benignidade é melhor do
            que a vida; os meus lábios te louvarão." Que teu amor leal
            seja meu maior tesouro, acima de qualquer conforto.
            Amém.`),
        },
        meditation: {
          prompt: t(`A alegria do salmista não depende de o deserto
            virar jardim primeiro; ela nasce da certeza de que o amor
            fiel de Deus vale mais que a própria sobrevivência.`),
          questions: [
            'O que hoje você tende a colocar acima do amor fiel de Deus como fonte de segurança?',
            'Como seria louvar a Deus mesmo no meio de uma fase "seca" da vida?',
            'Que motivo concreto de gratidão pelo amor de Deus você pode expressar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deus Não Deixará Que Sejais Tentados Acima do Que Podeis',
      text: t(`Senhor, Paulo assegura: "fiel é Deus, o qual não
        deixará que sejais tentados acima do que podeis resistir,
        antes com a tentação dará também o meio de saída." Uma
        promessa de suficiência real diante de qualquer provação. Que
        eu confie nessa fidelidade quando a tentação parece
        avassaladora. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa não elimina a tentação — ela garante
        suficiência de recursos para resistir, incluindo "o meio de
        saída", uma provisão ativa e específica, não apenas
        resistência passiva.`),
      questions: [
        'Você já sentiu que uma tentação estava "acima do que podia resistir", esquecendo essa promessa específica?',
        'Que "meio de saída" Deus já te ofereceu numa tentação recente, talvez sem você reconhecer conscientemente?',
        'Como buscar ativamente esse meio de saída hoje, em vez de resignação passiva diante da tentação?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Aquele Que Cuida Estar em Pé, Olhe Não Caia',
          text: t(`Senhor, em 1 Coríntios 10, Paulo lembra a história
            de Israel no deserto para nos curar da autoconfiança cega:
            "aquele, pois, que cuida estar em pé, olhe não caia."
            Mantém-me vigilante e dependente da tua graça todos os dias.
            Amém.`),
        },
        meditation: {
          prompt: t(`Ter privilégios espirituais não imuniza ninguém
            contra a queda: a humildade vigilante é a melhor proteção
            contra a presunção.`),
          questions: [
            'Em que área da sua vida espiritual você se sente tão seguro que talvez tenha baixado a guarda?',
            'O que você aprende com os tropeços do passado para não repetir os mesmos padrões?',
            'Como cultivar vigilância sem cair em paranoia ou medo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se Não Vos Arrependerdes, Todos de Igual Modo Perecereis',
      text: t(`Senhor Jesus, diante de tragédias recentes, rejeitaste
        a teologia simplista de que vítimas eram "piores pecadores":
        "não, eu vos digo; antes, se não vos arrependerdes, todos de
        igual modo perecereis." Um chamado urgente ao arrependimento
        universal, não julgamento seletivo de outros. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus redireciona deliberadamente uma conversa
        sobre julgar a culpa alheia para um chamado urgente ao
        arrependimento pessoal de quem está perguntando — a tragédia
        alheia se torna espelho, não distração confortável.`),
      questions: [
        'Você já usou a desgraça de outra pessoa como forma de evitar examinar seu próprio precisão de arrependimento?',
        'Como essa correção de Jesus redireciona conversas sobre julgamento alheio de volta para autoexame genuíno?',
        'Que arrependimento urgente você tem adiado, distraído por julgamento sobre outros?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eram Mais Pecadores do Que Todos os Outros?',
          text: t(`Senhor Jesus, quando a torre de Siloé caiu,
            desmontaste a crueldade de quem transforma a dor alheia em
            sentença moral. Livra-me de explicar o sofrimento dos outros
            com arrogância religiosa e ensina-me compaixão humilde.
            Amém.`),
        },
        meditation: {
          prompt: t(`Jesus rejeita a ideia de que tragédias sejam
            termômetro direto de culpa individual, protegendo os
            sofredores de julgamentos injustos.`),
          questions: [
            'Você já tentou explicar a dor de alguém como "merecimento" para se sentir mais protegido?',
            'Como a postura de Jesus muda sua forma de estar ao lado de quem atravessa tragédias?',
            'Onde você precisa trocar explicações fáceis por presença compassiva?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deixa-a Este Ano Ainda',
      text: t(`Senhor, na parábola da figueira infrutífera, o
        viticultor intercede: "deixa-a este ano ainda, até que eu
        cave em derredor, e lhe deite estrume." Paciência ativa,
        investindo esforço adicional antes de desistir completamente.
        Que eu receba essa mesma paciência intercessora quando estou
        infrutífero. Amém.`),
    },
    meditation: {
      prompt: t(`O viticultor não apenas pede mais tempo passivamente
        — ele propõe trabalho adicional específico (cavar, adubar),
        intercessão que envolve esforço real, não apenas prazo
        estendido sem mudança.`),
      questions: [
        'Você já recebeu esse tipo de intercessão paciente e ativa de alguém, quando poderia ter sido simplesmente descartado?',
        'Que área "infrutífera" da sua vida precisa dessa mesma paciência ativa — não apenas mais tempo, mas trabalho adicional investido?',
        'Por quem você poderia interceder dessa forma, oferecendo esforço adicional antes de desistir?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Me Ocupa Ainda a Terra?',
          text: t(`Senhor, a pergunta do dono da vinha sobre a
            figueira sem fruto confronta minha própria acomodação.
            Obrigado porque, em vez de me arrancar de imediato, ainda
            me concedes tempo de graça para responder com vida fecunda.
            Amém.`),
        },
        meditation: {
          prompt: t(`A parábola lembra que existimos para dar fruto
            que alimente outros, não apenas para ocupar espaço e
            consumir recursos da terra.`),
          questions: [
            'Que recursos, dons ou oportunidades Deus tem confiado a você que ainda não geraram o fruto esperado?',
            'O que precisa ser "cavado" ao redor da sua rotina para que a graça penetre mais fundo?',
            'Qual é um fruto concreto de amor ou justiça que você pode cultivar nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se No Futuro Der Fruto, Bem; Mas, Se Não, Cortá-la-ás',
      text: t(`Senhor, encerramos esta terceira semana com a
        condição final da parábola: paciência real, mas não
        indefinida — "se no futuro der fruto, bem; mas, se não,
        cortá-la-ás." Um equilíbrio entre misericórdia genuína e
        seriedade sobre a necessidade real de fruto. Que eu leve a
        sério ambos os lados dessa verdade. Amém.`),
    },
    meditation: {
      prompt: t(`A parábola não promete paciência ilimitada — ela
        oferece uma extensão real e significativa, mas mantém a
        expectativa genuína de fruto eventual, evitando tanto
        legalismo severo quanto tolerância sem limites.`),
      questions: [
        'Esta terceira semana — do convite gratuito às águas à paciência limitada com a figueira — o que te ensinou sobre equilibrar graça e seriedade sobre fruto real?',
        'Você trata a paciência de Deus como ilimitada e sem expectativa, ou reconhece também essa seriedade genuína sobre fruto eventual?',
        'Que fruto específico você precisa começar a produzir, aproveitando essa temporada extra de paciência ativa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Assim Será a Minha Palavra Que Sair da Minha Boca',
          text: t(`Senhor, ao encerrar esta semana, confio na promessa
            de Isaías 55: tua palavra não voltará vazia, mas fará o que
            te apraz. Rega a terra seca do meu coração para que ela
            brote em obediência e alegria. Amém.`),
        },
        meditation: {
          prompt: t(`Como a chuva e a neve fecundam a terra, a Palavra
            de Deus possui eficácia própria para gerar vida onde antes
            havia esterilidade.`),
          questions: [
            'Que palavra de Deus ouvida nesta semana ainda precisa encontrar solo fértil em suas atitudes?',
            'Como você pode abrir mais espaço para que a Escritura molde suas decisões na quarta semana?',
            'Com que disposição de coração você segue adiante nesta caminhada quaresmal?',
          ],
        },
      },
    },
  },
];

// Quaresma 4 — Josué 5:9-12 · Salmo 32 · 2 Coríntios 5:16-21 · Lucas 15:1-3, 11b-32
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Hoje Revolvi de Sobre Vós o Opróbrio do Egito',
      text: t(`Senhor, ao entrar na terra prometida, declaraste a
        Josué: "hoje revolvi de sobre vós o opróbrio do Egito." Uma
        vergonha antiga finalmente removida, marcando início
        genuinamente novo. Que eu reconheça os "opróbrios" antigos que
        já removeste da minha própria vida. Amém.`),
    },
    meditation: {
      prompt: t(`O momento marca transição decisiva — não apenas
        chegada geográfica, mas remoção simbólica de identidade
        antiga de escravidão, abrindo espaço para identidade nova como
        povo estabelecido na própria terra.`),
      questions: [
        'Que "opróbrio" ou vergonha antiga você continua carregando, mesmo que Deus já o tenha removido?',
        'Como reconhecer e celebrar essa remoção, em vez de continuar vivendo a partir da identidade antiga?',
        'O que significaria entrar hoje, como Israel entrou na terra prometida, numa identidade genuinamente nova?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Celebraram a Páscoa nas Campinas de Jericó',
          text: t(`Senhor, antes mesmo de conquistar a cidade, o povo
            celebrou a Páscoa às portas de Jericó, lembrando tua
            libertação fiel. Ensina-me a celebrar tua fidelidade no
            meio do caminho, sem esperar que todas as batalhas terminem
            para agradecer. Amém.`),
        },
        meditation: {
          prompt: t(`Em Josué 5, a adoração precede a conquista: o povo
            firma sua identidade na memória do livramento de Deus antes
            de enfrentar os muros à frente.`),
          questions: [
            'Você costuma adiar a gratidão até que todos os problemas estejam resolvidos?',
            'Que memória da fidelidade de Deus no passado fortalece sua coragem diante dos "muros" de hoje?',
            'Como você pode celebrar a graça de Deus hoje mesmo em meio a desafios inacabados?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Cessou o Maná',
      text: t(`Senhor, assim que o povo comeu do produto da nova
        terra, "cessou o maná... e os filhos de Israel não o tiveram
        mais." Provisão milagrosa temporária cedeu lugar a provisão
        ordinária da terra prometida. Ajuda-me a reconhecer quando uma
        estação de provisão especial está cedendo lugar a algo novo e
        sustentável. Amém.`),
    },
    meditation: {
      prompt: t(`A transição do maná sobrenatural para o alimento
        comum da terra sugere que nem toda provisão de Deus precisa
        ser miraculosa — às vezes a bênção madura em sustento
        ordinário e estabelecido.`),
      questions: [
        'Você já resistiu a deixar uma "provisão especial" temporária, mesmo quando Deus já estava oferecendo algo novo e sustentável?',
        'Como distinguir entre nostalgia por intervenção miraculosa passada e abertura para provisão madura presente?',
        'Que "maná" você precisa deixar ir, confiando na nova provisão que Deus já preparou?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Comeram dos Frutos da Terra naquele Mesmo Dia',
          text: t(`Senhor, quando o maná cessou, o povo não ficou
            desamparado: alimentou-se do trigo e dos frutos da nova
            terra. Abre meus olhos para reconhecer tua provisão fiel no
            pão cotidiano e no trabalho simples de cada dia. Amém.`),
        },
        meditation: {
          prompt: t(`O cuidado de Deus não diminui quando muda de
            formato; o fruto cultivado na terra prometida é tão dom da
            graça quanto o maná caído do céu.`),
          questions: [
            'Você tem dificuldade de enxergar a mão de Deus nas coisas comuns e previsíveis da rotina?',
            'Que bênçãos "ordinárias" da sua semana merecem hoje um agradecimento explícito?',
            'Como cultivar gratidão pelo sustento diário sem depender apenas de sinais extraordinários?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Confessei-te o Meu Pecado',
      text: t(`Senhor, o salmista declara: "confessei-te o meu
        pecado, e a minha iniqüidade não encobri... e tu perdoaste a
        culpa do meu pecado." Alívio genuíno vem da confissão
        honesta, não do disfarce prolongado. Que eu confesse
        abertamente o que tenho escondido. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo descreve o peso físico do pecado não
        confessado ("consumiram-se os meus ossos") em contraste
        direto com o alívio imediato que segue confissão honesta —
        uma experiência corporal, não apenas teológica abstrata.`),
      questions: [
        'Você já experimentou fisicamente o peso de esconder algo de Deus, e o alívio real de finalmente confessá-lo?',
        'O que impede você de confessar mais prontamente algo que ainda esconde?',
        'Que confissão específica você precisa trazer hoje, confiando no perdão já prometido?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tu És o Lugar em Que Me Escondo',
          text: t(`Senhor, no Salmo 32, depois de sair do esconderijo da
            culpa, o salmista encontra em ti um novo abrigo: "tu és o
            lugar em que me escondo; tu me preservas da angústia." Que
            eu nunca mais me esconda de ti, mas em ti. Amém.`),
        },
        meditation: {
          prompt: t(`O salmo mostra dois tipos de esconderijo: o
            silêncio culpado que adoece por dentro e o refúgio seguro
            na presença perdoadora de Deus.`),
          questions: [
            'Quando você erra, seu primeiro impulso é se esconder de Deus ou correr para Ele?',
            'O que significa ser cercado por "alegres cantos de livramento"?',
            'Como a certeza do perdão transforma sua disposição para ouvir a instrução de Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se Alguém Está em Cristo, Nova Criatura É',
      text: t(`Senhor, Paulo declara: "se alguém está em Cristo, nova
        criatura é; as coisas velhas já passaram; eis que tudo se fez
        novo." Transformação completa, não reforma parcial. Que eu
        viva a partir dessa identidade genuinamente nova, não da
        antiga que já passou. Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem é absoluta — "as coisas velhas já
        passaram... tudo se fez novo" — não melhoria gradual, mas
        transformação categórica de identidade em Cristo.`),
      questions: [
        'Você vive mais a partir dessa identidade "nova criatura" já estabelecida, ou ainda se apega à identidade "velha" que já passou?',
        'Que "coisa velha" você precisa deliberadamente deixar ir, confiando que já passou de verdade?',
        'O que significaria viver hoje plenamente a partir dessa novidade completa, não parcial?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'De Sorte Que Somos Embaixadores da Parte de Cristo',
          text: t(`Senhor, em 2 Coríntios 5, reconciliados contigo,
            recebemos o ministério da reconciliação. Usa minhas palavras
            e atitudes hoje para anunciar paz onde há divisão e
            ressentimento. Amém.`),
        },
        meditation: {
          prompt: t(`Quem foi reconciliado com Deus por meio de Cristo
            não guarda a graça só para si: torna-se embaixador ativo
            de reconciliação no mundo.`),
          questions: [
            'Em que relacionamento próximo Deus está chamando você hoje para ser instrumento de reconciliação?',
            'O que significa representar Cristo com mansidão e verdade no seu ambiente diário?',
            'Há alguém a quem você precisa estender um gesto concreto de paz nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Estando Ele Ainda Longe, Seu Pai o Viu',
      text: t(`Senhor, na parábola do filho pródigo, "estando ele
        ainda longe, seu pai o viu, encheu-se de compaixão e,
        correndo, lançou-se-lhe ao pescoço." O pai não esperou
        passivamente — correu ao encontro antes mesmo de qualquer
        palavra de arrependimento completa. Que eu confie nessa
        mesma disposição tua de correr ao meu encontro. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem do pai correndo — indignidade social para
        um homem idoso na cultura da época — revela urgência de amor
        que ultrapassa qualquer preocupação com dignidade própria ou
        protocolo social.`),
      questions: [
        'Você já duvidou que Deus correria ao seu encontro, mesmo "ainda longe", antes de você provar arrependimento completo?',
        'Como essa disposição do pai — abandonando dignidade própria por amor — muda sua imagem de como Deus te recebe de volta?',
        'Que "longe" você ainda está, precisando confiar nesse encontro que já está a caminho?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tornando em Si, Disse: Quantos Trabalhadores de Meu Pai',
          text: t(`Senhor, antes do abraço na estrada, houve um
            instante de lucidez no chiqueiro: o filho "tornou em si" e
            lembrou que a casa do pai tinha pão de sobra. Dá-me
            sobriedade para reconhecer quando estou longe do teu lar.
            Amém.`),
        },
        meditation: {
          prompt: t(`O arrependimento começa com lucidez: cair em si,
            reconhecer a própria fome espiritual e decidir dar o
            primeiro passo de volta para casa.`),
          questions: [
            'Em que área da sua vida você precisa "tornar em si" e admitir que as soluções improvisadas não sustentam?',
            'O que costuma segurar você na terra distante mesmo depois de perceber que está vazio?',
            'Qual é o primeiro passo simples de retorno que você pode dar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Este Meu Filho Estava Morto, e Reviveu',
      text: t(`Senhor, o pai declara sobre o filho que retornou:
        "este meu filho estava morto, e reviveu; tinha-se perdido, e
        foi achado." Linguagem de ressurreição, não apenas reconciliação
        comum. Que meu próprio retorno a ti seja recebido com essa
        mesma celebração intensa. Amém.`),
    },
    meditation: {
      prompt: t(`A linguagem usada — "morto... reviveu" — eleva a
        reconciliação familiar comum a categoria quase de
        ressurreição, comunicando o peso genuíno que Deus atribui a
        cada retorno arrependido.`),
      questions: [
        'Você trata seu próprio retorno a Deus, depois de afastamento, com essa mesma seriedade de "morte e vida", ou minimiza sua importância?',
        'Como essa celebração intensa do pai desafia qualquer tendência sua de minimizar a alegria de alguém que retorna à fé?',
        'Que "morto que reviveu" você poderia celebrar hoje — em sua própria vida ou na de outra pessoa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Trazei Depressa a Melhor Roupa e Vesti-lho',
          text: t(`Senhor, o pai não aceitou o filho de volta como
            empregado de segunda classe, mas o vestiu com a melhor
            túnica, anel e sandálias. Cura minha tendência de me
            aproximar de ti como servo assustado em vez de filho amado.
            Amém.`),
        },
        meditation: {
          prompt: t(`A graça do Pai restaura dignidade plena: túnica,
            anel e sandálias devolvem ao filho o lugar na família, não
            apenas tolerância sob suspeita.`),
          questions: [
            'Você se sente mais como "empregado" tentando pagar uma dívida ou como filho acolhido por graça?',
            'Como você trata pessoas que erraram e estão tentando recomeçar na comunidade?',
            'Que sinal da dignidade recebida em Cristo você precisa lembrar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tudo o Que É Meu É Teu',
      text: t(`Senhor, encerramos esta quarta semana com a resposta
        do pai ao filho mais velho ressentido: "filho, tu sempre
        estás comigo, e tudo o que é meu é teu." Um lembrete de que
        proximidade constante já era, o tempo todo, riqueza que não
        precisava de celebração especial para ser real. Que eu
        reconheça essa mesma riqueza constante na minha própria
        proximidade contigo. Amém.`),
    },
    meditation: {
      prompt: t(`A parábola termina sem resolução clara sobre o
        filho mais velho — um final deliberadamente aberto que
        convida cada ouvinte a examinar sua própria resposta ao amor
        generoso de Deus por outros.`),
      questions: [
        'Esta quarta semana — da remoção do opróbrio antigo à celebração do filho que retornou — o que te ensinou sobre a generosidade completa de Deus?',
        'Você se identifica mais com o filho pródigo que retorna ou com o filho mais velho ressentido pela generosidade do pai com outro?',
        'O que você quer levar desta semana para reconhecer, sem ressentimento, a riqueza constante da sua própria proximidade com Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Mas Era Justo Alegrarmo-nos e Folgarmos',
          text: t(`Senhor, diante da música e da dança da graça,
            liberta meu coração da amargura de quem calcula méritos e
            ensina-me a entrar na festa sempre que alguém perdido é
            achado. Amém.`),
        },
        meditation: {
          prompt: t(`O irmão mais velho ficou do lado de fora da festa
            por orgulho e comparação; a graça nos convida a trocar a
            contabilidade moral pela alegria do Pai.`),
          questions: [
            'Em que situações você já se sentiu incomodado quando Deus abençoou alguém que "não merecia"?',
            'O que impede você de entrar plenamente na alegria da graça hoje?',
            'Com que atitude de coração você deseja iniciar a quinta semana da Quaresma?',
          ],
        },
      },
    },
  },
];

// Quaresma 5 — Isaías 43:16-21 · Salmo 126 · Filipenses 3:4b-14 · João 12:1-8
const week5: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Eis Que Faço Uma Coisa Nova',
      text: t(`Senhor, prometes: "não vos lembreis das coisas
        passadas, nem considereis as antigas. Eis que faço uma coisa
        nova; agora está saindo à luz." Um convite a soltar o passado
        para receber genuína novidade. Que eu não permaneça preso a
        fracassos ou glórias antigas, a ponto de perder o que fazes
        agora. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução de "não lembrar" não nega a realidade
        histórica passada — ela pede que essa memória não impeça o
        reconhecimento de algo genuinamente novo que Deus já está
        fazendo.`),
      questions: [
        'Que "coisas passadas" — fracassos ou até sucessos antigos — você tem carregado de forma que impede reconhecer o novo?',
        'Como distinguir entre memória saudável e apego que bloqueia novidade genuína?',
        'Que "coisa nova" você suspeita que Deus já está fazendo, mas ainda não percebeu completamente por estar preso ao passado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porventura Não o Sabeis?',
          text: t(`Senhor, em Isaías 43, perguntas ao teu povo: "agora
            está saindo à luz; porventura não o sabeis?" Dá-me olhos
            despertos para enxergar os brotos da tua ação nova mesmo
            quando o cenário ao redor ainda parece seco. Amém.`),
        },
        meditation: {
          prompt: t(`O novo de Deus muitas vezes já está emergindo em
            silêncio antes de se tornar óbvio; a fé aprende a notar os
            primeiros sinais de vida.`),
          questions: [
            'Que pequenos sinais de renovação Deus tem colocado na sua rotina que você quase não percebeu?',
            'Por que às vezes é mais confortável olhar para o passado conhecido do que acolher o novo de Deus?',
            'Como treinar sua atenção espiritual para discernir o que Deus está fazendo agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Porei Águas no Deserto',
      text: t(`Senhor, prometes: "porei águas no deserto, e rios no
        ermo, para dar de beber ao meu povo." Provisão em lugares
        onde naturalmente não haveria — criação onde faltava
        completamente. Confia que podes fazer isso também nos
        desertos da minha vida. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa não fala de melhorar recursos escassos
        já existentes — fala de criar provisão inteiramente onde não
        havia nada, no próprio deserto, o lugar de maior escassez
        imaginável.`),
      questions: [
        'Que "deserto" — área de escassez total, não apenas insuficiência — você reconhece na sua vida hoje?',
        'Você consegue crer que Deus pode criar provisão genuína mesmo onde parece impossível?',
        'O que significaria confiar nessa promessa específica hoje, diante de uma necessidade que parece impossível de suprir?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Que Conte o Meu Louvor',
          text: t(`Senhor, o povo que formaste para ti no deserto tem
            um propósito claro: "para que conte o meu louvor." Que toda
            provisão que recebo de ti não termine em mim mesmo, mas se
            torne testemunho vivo da tua fidelidade. Amém.`),
        },
        meditation: {
          prompt: t(`Em Isaías 43, a água no deserto não serve apenas
            para matar a sede; ela forma um povo cuja própria história
            de sustento anuncia quem Deus é.`),
          questions: [
            'De que maneira uma provisão passada de Deus na sua vida pode encorajar alguém hoje?',
            'Você costuma guardar para si ou compartilhar com gratidão o que Deus tem feito?',
            'Como sua vida pode "contar o louvor" de Deus nesta semana?',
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
          title: 'Os Que Semeiam em Lágrimas Segarão com Alegria',
          text: t(`Senhor, o Salmo 126 promete que quem sai andando e
            chorando, levando a preciosa semente, voltará com júbilo
            trazendo seus feixes. Sustenta minha fidelidade quando o
            trabalho de hoje ainda parece regado apenas por lágrimas.
            Amém.`),
        },
        meditation: {
          prompt: t(`A esperança bíblica não exige alegria artificial
            durante a semeadura: ela honra as lágrimas de quem continua
            semeando mesmo sem ver a colheita imediata.`),
          questions: [
            'Que semente boa você tem plantado com esforço e lágrimas, esperando o tempo da colheita?',
            'Como evitar o desânimo quando o resultado demora a aparecer?',
            'Quem ao seu redor precisa de encorajamento para não parar de semear?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tenho Também Como Perda Todas as Coisas',
      text: t(`Senhor, Paulo declara sobre suas próprias
        credenciais impressionantes: "tenho também como perda todas
        as coisas pela excelência do conhecimento de Cristo Jesus,
        meu Senhor." Ele solta genuína conquista pessoal por algo
        maior. Que eu tenha essa mesma disposição de reavaliar minhas
        próprias conquistas à luz de ti. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não despreza conquistas vazias — ele lista
        credenciais genuinamente impressionantes (linhagem, zelo,
        justiça legal) antes de escolher deliberadamente considerá-las
        "perda" diante de algo maior.`),
      questions: [
        'Que conquista genuína sua você trata como identidade central, quando poderia ser reavaliada à luz de algo maior?',
        'Como a disposição de Paulo de "perder" credenciais reais desafia seu próprio apego a realizações impressionantes?',
        'O que significaria hoje reorganizar sua identidade em torno do "conhecimento de Cristo" acima de qualquer outra conquista?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Esquecendo-me das Coisas Que Atrás Ficam',
          text: t(`Senhor, com Paulo em Filipenses 3, quero avançar
            para o que está adiante, prosseguindo para o alvo do prêmio
            da soberana vocação em Cristo Jesus. Liberta-me da
            paralisia pelo passado e renova meu passo rumo à Semana
            Santa. Amém.`),
        },
        meditation: {
          prompt: t(`A corrida cristã exige olhar para frente: nem os
            tropeços nem os troféus de ontem podem prender quem foi
            alcançado por Cristo.`),
          questions: [
            'O que "fica para trás" que ainda puxa sua atenção e atrasa sua corrida hoje?',
            'Qual é o "alvo" concreto que mantém seu foco espiritual aceso nesta reta final da Quaresma?',
            'Como você pode dar um passo firme para frente ainda hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ungiu os Pés de Jesus, e os Enxugou com os Seus Cabelos',
      text: t(`Senhor, Maria "ungiu os pés de Jesus, e os enxugou
        com os seus cabelos" — um gesto extravagante e vulnerável de
        adoração, sem preocupação com aparência ou custo. Que minha
        própria adoração tenha essa mesma disposição de generosidade
        vulnerável. Amém.`),
    },
    meditation: {
      prompt: t(`O gesto de Maria era socialmente chocante —
        soltar os cabelos em público, usar perfume de valor
        extraordinário — uma adoração que ultrapassava completamente
        convenções de decoro social por amor genuíno.`),
      questions: [
        'Sua própria adoração tende a ser contida e "apropriada", ou você já experimentou esse tipo de generosidade vulnerável e extravagante?',
        'O que impede você de oferecer adoração dessa forma mais livre, sem preocupação com aparência externa?',
        'Que "perfume de grande valor" — recurso precioso — você poderia oferecer livremente a Cristo nesta última semana antes da Semana Santa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E Encheu-se a Casa do Cheiro do Unguento',
          text: t(`Senhor, o gesto silencioso de Maria em Betânia não
            ficou escondido: "encheu-se a casa do cheiro do unguento."
            Que minha devoção a ti, mesmo sem grandes discursos,
            perfume o ambiente onde vivo com graça e ternura. Amém.`),
        },
        meditation: {
          prompt: t(`Em João 12, o amor derramado aos pés de Jesus
            transforma a atmosfera de toda a casa, alcançando até quem
            não compreende o gesto.`),
          questions: [
            'Que tipo de "perfume" suas atitudes têm espalhado dentro de casa e no trabalho?',
            'Como um gesto simples de serviço ou carinho pode transformar hoje o clima de um ambiente tenso?',
            'Você permite que sua devoção a Cristo transborde de forma perceptível para os outros?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Para o Dia da Minha Preparação Para a Sepultura',
      text: t(`Senhor Jesus, defendeste o gesto de Maria contra a
        crítica de Judas: "deixa-a; para o dia da minha preparação
        para a sepultura o guardou." Ela reconheceu, talvez
        intuitivamente, o que se aproximava. Que eu também reconheça
        os momentos significativos que se aproximam, respondendo com
        generosidade apropriada. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus interpreta o gesto de Maria com significado
        profético que talvez nem ela completamente compreendesse —
        adoração genuína às vezes antecipa, intuitivamente, verdades
        que a mente consciente ainda não processou completamente.`),
      questions: [
        'Você já teve uma resposta intuitiva e generosa a algo, cujo significado completo só compreendeu depois?',
        'Como cultivar essa sensibilidade para momentos significativos, respondendo generosamente mesmo sem entender completamente por quê?',
        'Que "preparação" você sente que precisa fazer, à medida que a Semana Santa se aproxima?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Porque Tivesse Cuidado dos Pobres',
          text: t(`Senhor, o evangelho expõe a falsidade de quem
            critica a generosidade alheia usando causas nobres como
            disfarce. Purifica minhas motivações e livra-me de julgar
            o amor dos outros com cinismo. Amém.`),
        },
        meditation: {
          prompt: t(`João desmascara a crítica calculista de Judas:
            muitas vezes, a aparente preocupação prática esconde
            avareza ou resistência ao amor sem medidas.`),
          questions: [
            'Em que momentos você já criticou a iniciativa generosa de alguém por trás de argumentos aparentemente "práticos"?',
            'Como manter juntos o amor extravagante a Cristo e o cuidado sincero com quem passa necessidade?',
            'Que motivação oculta precisa ser trazida à luz diante de Jesus hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Os Pobres Sempre os Tendes Convosco',
      text: t(`Senhor, encerramos esta última semana antes da Semana
        Santa com tua declaração: "os pobres sempre os tendes
        convosco; mas a mim nem sempre me tendes." Não desvalorização
        do cuidado com os pobres, mas reconhecimento da urgência única
        deste momento específico contigo. Que eu discirna os momentos
        que pedem prioridade extraordinária. Amém.`),
    },
    meditation: {
      prompt: t(`A declaração de Jesus não nega a importância
        contínua do cuidado com os pobres (compromisso constante e
        legítimo) — ela reconhece que certos momentos pedem resposta
        extraordinária e única, não repetível.`),
      questions: [
        'Esta última semana da Quaresma — da promessa de coisas novas à adoração extravagante de Maria — o que te ensinou sobre reconhecer momentos únicos que pedem resposta especial?',
        'Você consegue discernir entre compromissos contínuos importantes e momentos que pedem prioridade extraordinária única?',
        'Como você quer entrar no Domingo de Ramos e na Semana Santa que se aproxima, carregando essa capacidade de discernimento e generosidade?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Conhecer a Virtude da Sua Ressurreição',
          text: t(`Senhor Jesus, ao concluir a Quaresma, faço minha a
            oração de Paulo: quero conhecer-te, o poder da tua
            ressurreição e a comunhão dos teus sofrimentos. Conduz-me
            pela Semana Santa com o coração inteiro voltado para ti.
            Amém.`),
        },
        meditation: {
          prompt: t(`A jornada quaresmal prepara o coração para a
            Semana Santa: não apenas observar de longe, mas participar
            com Cristo da entrega e da esperança da ressurreição.`),
          questions: [
            'O que você sente que mais amadureceu na sua fé ao longo destas cinco semanas de Quaresma?',
            'Que distração você precisa deixar de lado para viver com profundidade a Semana Santa?',
            'Com que oração simples você entra amanhã no Domingo de Ramos?',
          ],
        },
      },
    },
  },
];

const lentC: Record<number, DevotionalSlot[]> = {
  1: week1,
  2: week2,
  3: week3,
  4: week4,
  5: week5,
};

export default lentC;
