/**
 * Epifania — Ciclo B — conteúdo ancorado no RCL (leituras reais),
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

// Batismo do Senhor — Gênesis 1:1-5 · Salmo 29 · Atos 19:1-7 · Marcos 1:4-11
const week2: DevotionalSlot[] = [
  {
    prayer: {
      title: 'O Espírito de Deus Pairava Sobre as Águas',
      text: t(`Senhor, no princípio, "a terra era sem forma e vazia...
        mas o Espírito de Deus pairava sobre a face das águas." Antes
        de qualquer palavra criadora, tua presença já se movia sobre
        o caos. Que eu confie nessa mesma presença pairando sobre o
        que em mim ainda está "sem forma e vazio". Amém.`),
    },
    meditation: {
      prompt: t(`A leitura do Batismo no Ciclo B começa
        deliberadamente com a criação — associando as águas do
        batismo com as águas primordiais sobre as quais o Espírito já
        se movia antes de qualquer ordem existir.`),
      questions: [
        'Que área da sua vida você descreveria hoje como "sem forma e vazia", ainda esperando ordem?',
        'Como a imagem do Espírito "pairando" — presente antes mesmo da criação visível — muda sua confiança sobre o caos presente?',
        'O que significaria confiar que Deus já está presente e ativo mesmo antes de você ver qualquer resultado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E Fez Separação Entre a Luz e as Trevas',
          text: t(`Senhor, em Gênesis 1:4 lemos que "fez Deus separação
            entre a luz e as trevas". Tua palavra não apenas ilumina,
            mas traz discernimento claro onde tudo parecia misturado.
            Dá-me clareza hoje para distinguir o que vem de ti do que
            apenas confunde. Amém.`),
        },
        meditation: {
          prompt: t(`Na criação, o primeiro ato organizador de Deus é
            separar luz e trevas — o discernimento espiritual começa
            quando deixamos a Palavra nomear cada coisa.`),
          questions: [
            'Onde na sua vida as coisas têm parecido misturadas e confusas?',
            'Que decisão atual precisa da clareza da luz de Deus?',
            'Como você pode buscar discernimento antes de agir hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Disse Deus: Haja Luz',
      text: t(`Senhor, a primeira palavra criadora foi simples e
        direta: "disse Deus: haja luz. E houve luz." Tua palavra tem
        poder criador imediato — não precisa de mais nada além de
        ser falada. Confio que tua palavra sobre mim tem esse mesmo
        poder de trazer luz onde havia escuridão. Amém.`),
    },
    meditation: {
      prompt: t(`A simplicidade da ordem — "haja luz" — e a
        imediatidade da resposta — "e houve luz" — revelam poder
        criador absoluto que não precisa de processos complicados ou
        elaborados.`),
      questions: [
        'Que "escuridão" em você precisa hoje dessa mesma palavra simples e poderosa: "haja luz"?',
        'Você confia que a palavra de Deus tem poder imediato, ou espera processos longos e complicados para mudança?',
        'Como cultivar mais confiança nesse poder direto e simples da palavra de Deus sobre sua própria vida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Voz do Senhor Sobre as Águas',
          text: t(`Senhor, o Salmo 29:3 proclama: "A voz do Senhor
            ouve-se sobre as águas; o Deus da glória troveja." Onde
            há turbulência e medo, a tua voz reina acima das ondas.
            Acalma hoje as águas agitadas do meu coração. Amém.`),
        },
        meditation: {
          prompt: t(`Nas Escrituras, as "muitas águas" representam o
            caos; o Salmo 29 afirma que a voz de Deus governa
            soberanamente sobre todas elas.`),
          questions: [
            'Qual "água agitada" ou preocupação tem feito barulho na sua mente hoje?',
            'Como a soberania da voz de Deus sobre as águas traz descanso para você?',
            'O que você precisa entregar ao Senhor agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Viu Deus Que a Luz Era Boa',
      text: t(`Senhor, depois de criar a luz, "viu Deus que a luz era
        boa." Tua avaliação da própria obra é de aprovação genuína,
        não crítica constante. Que eu aprenda essa mesma capacidade
        de reconhecer o que é bom, em mim e ao meu redor, sem
        perfeccionismo excessivo. Amém.`),
    },
    meditation: {
      prompt: t(`Deus pausa deliberadamente para reconhecer e
        declarar bondade em sua própria criação — um padrão de
        avaliação positiva que se repete ao longo do relato da
        criação.`),
      questions: [
        'Você tende a reconhecer genuinamente o que é bom em si mesmo e ao seu redor, ou foca principalmente em falhas?',
        'O que significaria cultivar esse mesmo hábito — pausar para reconhecer bondade genuína, não apenas buscar defeitos?',
        'Que "luz" recente em sua própria vida você ainda não parou para reconhecer como boa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Dai ao Senhor a Glória Devida ao Seu Nome',
          text: t(`Senhor, o Salmo 29:2 convida: "Dai ao Senhor a glória
            devida ao seu nome; adorai o Senhor na beleza da
            santidade." Hoje não quero apenas pedir favores; quero
            reconhecer quem tu és e te adorar com sinceridade. Recebe
            o meu louvor. Amém.`),
        },
        meditation: {
          prompt: t(`Adorar "na beleza da santidade" é responder à
            grandeza de Deus com reverência e alegria, tirando o foco
            das nossas pequenas demandas.`),
          questions: [
            'Suas orações têm sido mais listas de pedidos ou momentos de adoração?',
            'Pelo que você quer glorificar a Deus hoje?',
            'Como a adoração muda a sua perspectiva sobre os problemas do dia?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Recebestes Vós o Espírito Santo?',
      text: t(`Senhor, Paulo pergunta aos discípulos de Éfeso:
        "recebestes vós o Espírito Santo quando crestes?" — e eles
        nem sequer conheciam sua existência. Examina se há áreas da
        minha própria fé que ainda estão incompletas, esperando
        plenitude que ainda não recebi. Amém.`),
    },
    meditation: {
      prompt: t(`Os discípulos em Éfeso tinham fé genuína, mas
        incompleta — conheciam apenas o batismo de João, sem saber da
        plenitude do Espírito Santo já disponível através de Cristo.`),
      questions: [
        'Existe alguma área da sua fé que, como os discípulos de Éfeso, permanece genuína mas incompleta?',
        'O que significaria estar aberto a receber mais do que você já conhece de Deus, mesmo depois de anos de fé?',
        'Como a disposição desses discípulos de aprender mais, sem defensividade, desafia você?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Veio Sobre Eles o Espírito Santo',
          text: t(`Senhor, em Atos 19:6 lemos que, quando Paulo impôs as
            mãos, "veio sobre eles o Espírito Santo". O mesmo Espírito
            que renovou aqueles discípulos em Éfeso habita em nós
            hoje. Desperta em mim a consciência viva da tua presença.
            Amém.`),
        },
        meditation: {
          prompt: t(`A vinda do Espírito em Atos 19 transforma uma fé
            apenas informada em experiência viva de poder e
            comunhão.`),
          questions: [
            'Em que área você precisa mais do poder do Espírito Santo hoje?',
            'Você tem tratado o Espírito como doutrina distante ou como companheiro presente?',
            'Como você pode dar mais espaço à direção do Espírito hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Veio Jesus de Nazaré da Galiléia',
      text: t(`Senhor Jesus, vieste "de Nazaré da Galiléia" para seres
        batizado — uma cidade sem prestígio especial, região
        periférica. Tua disposição de vir de um lugar comum, para um
        rio comum, entre pessoas comuns, revela humildade radical.
        Que eu não desprezes minha própria origem comum. Amém.`),
    },
    meditation: {
      prompt: t(`Nazaré era conhecida por sua insignificância — "pode
        haver coisa bem vinda de Nazaré?" perguntaria Natanael mais
        tarde — e ainda assim é de lá que o Messias emerge para seu
        batismo público.`),
      questions: [
        'Você já desprezou sua própria origem ou contexto por parecer "comum demais" para grandes propósitos?',
        'Como a disposição de Jesus de vir de Nazaré desafia hierarquias de prestígio que valorizamos?',
        'O que significaria confiar que Deus pode usar plenamente seu contexto comum, sem precisar de origem impressionante?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ele Vos Batizará com o Espírito Santo',
          text: t(`Senhor Jesus, João anuncia em Marcos 1:8: "Eu, em
            verdade, tenho-vos batizado com água; ele, porém, vos
            batizará com o Espírito Santo." A água lava por fora, mas
            tu transformas por dentro. Renova hoje o meu interior com
            o teu Espírito. Amém.`),
        },
        meditation: {
          prompt: t(`João aponta para a diferença entre o rito externo
            e a obra interna que somente Jesus realiza.`),
          questions: [
            'Onde você tem buscado apenas mudanças externas quando precisa de renovação interior?',
            'Como a promessa de Jesus em Marcos 1:8 renova sua esperança de transformação?',
            'Que área do seu caráter você entrega ao Espírito Santo hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Viu os Céus se Abrirem',
      text: t(`Senhor, no momento do batismo, Jesus "viu os céus se
        abrirem, e o Espírito, qual pomba, a descer sobre ele."
        Abertura visível entre céu e terra, comunicação direta e
        inconfundível. Que eu busque essa mesma abertura em minha
        própria oração hoje, não apenas rotina distante. Amém.`),
    },
    meditation: {
      prompt: t(`A imagem dos "céus se abrindo" sugere ruptura de uma
        barreira normalmente fechada — um momento extraordinário de
        comunicação direta entre o divino e o humano.`),
      questions: [
        'Você já experimentou um momento de oração que pareceu genuinamente "os céus se abrindo", não apenas rotina?',
        'O que poderia ajudar você a buscar essa abertura mais genuína na sua oração hoje?',
        'Como a imagem da pomba — suave, não intimidadora — descreve a forma como o Espírito frequentemente se aproxima?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Espírito Como Pomba Descendo Sobre Ele',
          text: t(`Senhor, no Jordão o Espírito desceu sobre Jesus
            "como pomba" (Marcos 1:10) — não com violência, mas com
            mansidão e paz. Ensina-me a reconhecer a tua ação nas
            formas suaves e silenciosas em que te aproximas de mim.
            Amém.`),
        },
        meditation: {
          prompt: t(`A pomba simboliza paz, pureza e mansidão — o
            Espírito de Deus age com delicadeza, não com imposição
            brutal.`),
          questions: [
            'Você costuma esperar que Deus fale apenas em grandes estrondos, ignorando os toques suaves?',
            'Como você pode cultivar mais mansidão nas suas conversas de hoje?',
            'Que sinal discreto da presença de Deus você percebeu esta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tu És Meu Filho Amado',
      text: t(`Senhor, encerramos esta semana com a voz do céu: "tu
        és meu Filho amado; em ti me comprazo." Uma declaração
        pessoal e direta — "tu", não "ele" — dirigida intimamente a
        Jesus. Que eu ouça essa mesma declaração pessoal e direta
        sobre mim, não apenas como verdade genérica sobre outros.
        Amém.`),
    },
    meditation: {
      prompt: t(`No relato de Marcos, a voz se dirige diretamente a
        Jesus na segunda pessoa ("tu és") — uma comunicação íntima e
        pessoal, não um anúncio público em terceira pessoa.`),
      questions: [
        'Esta semana — da criação ao batismo de Jesus — o que te ensinou sobre a intimidade da comunicação de Deus?',
        'Você ouve declarações de amor de Deus como verdades genéricas distantes ou como palavra pessoal e direta a você?',
        'O que significaria receber hoje, pessoalmente, essa mesma declaração: "tu és meu filho amado"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Em Ti Me Comprazo',
          text: t(`Senhor, ao encerrar a semana do Batismo, descanso na
            alegria do Pai sobre o Filho em Marcos 1:11: "em ti me
            comprazo". Em Cristo, sou recebido com o mesmo favor.
            Entro na próxima semana sem precisar provar meu valor, mas
            vivendo a partir do teu amor. Amém.`),
        },
        meditation: {
          prompt: t(`O favor do Pai sobre Jesus se estende a todos os
            que estão unidos a ele pela fé.`),
          questions: [
            'Que peso de autoaprovação você pode soltar ao entrar na próxima semana?',
            'Como viver a partir da certeza de ser amado por Deus muda suas atitudes?',
            'Com que gratidão você encerra esta semana?',
          ],
        },
      },
    },
  },
];

// 2º Domingo após a Epifania — 1 Samuel 3:1-20 · Salmo 139:1-6, 13-18 · 1 Coríntios 6:12-20 · João 1:43-51
const week3: DevotionalSlot[] = [
  {
    prayer: {
      title: 'A Palavra do Senhor Era Muito Rara',
      text: t(`Senhor, o texto observa: "a palavra do Senhor era
        muito rara naqueles dias; as visões não eram freqüentes." Um
        tempo de silêncio espiritual precedeu o chamado a Samuel. Que
        eu não desanime durante meus próprios períodos de silêncio,
        confiando que tua palavra ainda pode vir. Amém.`),
    },
    meditation: {
      prompt: t(`O contexto histórico de escassez de revelação torna
        o chamado subsequente a Samuel ainda mais notável — Deus fala
        precisamente num momento de silêncio geral prolongado.`),
      questions: [
        'Você está atravessando um período que parece "silêncio espiritual", sem revelação clara?',
        'Como a história de Samuel te encoraja a continuar atento, mesmo em tempos de aparente silêncio geral?',
        'O que significaria permanecer disponível, como Samuel, mesmo sem expectativa imediata de resposta?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Samuel Ainda Não Conhecia ao Senhor',
          text: t(`Senhor, em 1 Samuel 3:7 lemos que "Samuel ainda não
            conhecia ao Senhor, e ainda não lhe tinha sido manifestada
            a palavra do Senhor". Mesmo servindo no templo, ele ainda
            precisava de um encontro pessoal contigo. Que minha rotina
            religiosa nunca substitua te conhecer de perto. Amém.`),
        },
        meditation: {
          prompt: t(`Estar perto das coisas sagradas não equivale
            automaticamente a conhecer o Senhor pessoalmente — Samuel
            servia no santuário antes de ouvir a voz de Deus.`),
          questions: [
            'Em que momentos sua prática religiosa parece mais hábito do que encontro pessoal com Deus?',
            'O que ajuda você a passar de "servir no templo" para "conhecer ao Senhor"?',
            'Que espaço de silêncio você pode abrir hoje para ouvir Deus?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Eis-Me Aqui',
      text: t(`Senhor, três vezes chamaste Samuel, e três vezes ele
        correu a Eli dizendo: "eis-me aqui." Disponibilidade genuína,
        mesmo sem entender completamente quem chamava. Que eu tenha
        essa mesma prontidão de resposta, mesmo antes de compreender
        totalmente. Amém.`),
    },
    meditation: {
      prompt: t(`A resposta repetida de Samuel — "eis-me aqui" —
        antes mesmo de reconhecer que era Deus quem chamava, revela
        disponibilidade genuína como precursora do reconhecimento
        pleno.`),
      questions: [
        'Você já respondeu "eis-me aqui" a um chamado antes de entender completamente sua origem ou propósito?',
        'O que a paciência de Eli em orientar Samuel ensina sobre o papel de mentores no discernimento de chamados?',
        'Que chamado recente você ainda não reconheceu completamente, mas já sente convidando à resposta?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Sondaste-me e Me Conheces',
          text: t(`Senhor, o Salmo 139:1 abre com transparência total:
            "Senhor, tu me sondaste, e me conheces." Não preciso
            construir uma versão melhorada de mim mesmo para me
            apresentar a ti; tu já conheces cada pensamento e caminho.
            Recebe-me inteiro hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Ser completamente conhecido por Deus não é ameaça
            quando sabemos que o seu olhar é de amor fiel, não de
            desprezo.`),
          questions: [
            'Que parte da sua história você ainda tenta esconder na oração, esquecendo que Deus já conhece?',
            'Como a certeza de ser totalmente conhecido e amado traz descanso hoje?',
            'O que você pode conversar com Deus sem filtros agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Fala, Senhor, Porque o Teu Servo Ouve',
      text: t(`Senhor, orientado por Eli, Samuel finalmente respondeu
        corretamente: "fala, Senhor, porque o teu servo ouve." A
        disposição de escutar veio antes de qualquer pedido ou
        agenda própria. Ensina-me essa mesma postura receptiva antes
        de trazer minhas próprias demandas a ti. Amém.`),
    },
    meditation: {
      prompt: t(`A oração de Samuel é notavelmente receptiva, não
        demandante — "fala... ouve" — um modelo de disposição para
        receber instrução, não apenas apresentar pedidos.`),
      questions: [
        'Sua oração tende a ser mais receptiva (escutando) ou mais demandante (pedindo)?',
        'O que ajudaria você a cultivar essa postura genuína de escuta antes de trazer suas próprias demandas?',
        'Como a estrutura simples dessa oração de Samuel poderia moldar sua própria prática devocional?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'De Um Modo Assombroso e Maravilhoso Me Formaste',
          text: t(`Senhor, no Salmo 139:14 o salmista louva: "Eu te
            louvarei, porque de um modo assombroso, e tão maravilhoso
            fui feito." Quando a comparação e a autocrítica pesam sobre
            mim, lembra-me de que a minha vida é obra cuidadosa das
            tuas mãos. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 139 celebra a criação de cada pessoa no
            oculto como obra artesanal de Deus — dignidade que não
            depende de comparação.`),
          questions: [
            'Em que área você tem se criticado ou comparado com outros ultimamente?',
            'Como lembrar que você foi formado por Deus muda seu olhar sobre si mesmo?',
            'Pelo que no seu corpo e na sua história você quer agradecer hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Vosso Corpo É Santuário do Espírito Santo',
      text: t(`Senhor, Paulo declara: "não sabeis que o vosso corpo é
        santuário do Espírito Santo, que habita em vós?" Uma dignidade
        atribuída à existência física, não apenas à alma. Que eu trate
        meu próprio corpo com o respeito devido a esse santuário. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo eleva a dignidade do corpo físico a um nível
        surpreendente — santuário do Espírito Santo — desafiando
        qualquer desprezo pela existência corporal como meramente
        secundária ou descartável.`),
      questions: [
        'Você trata seu próprio corpo com o respeito devido a um "santuário", ou como algo secundário à sua vida espiritual?',
        'Que hábito concreto de cuidado corporal poderia refletir melhor essa dignidade atribuída por Paulo?',
        'Como essa verdade muda decisões práticas sobre descanso, alimentação, ou uso do seu corpo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Fostes Comprados Por Bom Preço',
          text: t(`Senhor, em 1 Coríntios 6:20 Paulo lembra: "Porque
            fostes comprados por bom preço; glorificai, pois, a Deus no
            vosso corpo." Não sou dono absoluto de mim mesmo; fui
            resgatado pelo amor de Cristo. Que a minha vida inteira
            honre o preço que pagaste por mim. Amém.`),
        },
        meditation: {
          prompt: t(`Pertencer a Cristo por resgate ("comprados por bom
            preço") não é escravidão, mas liberdade de pertencer a quem
            nos ama até a cruz.`),
          questions: [
            'Em que escolha prática de hoje você pode glorificar a Deus com o seu corpo e tempo?',
            'Como lembrar do preço pago por Cristo muda sua visão sobre o próprio valor?',
            'Que atitude você quer ajustar por pertencer a ele?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Pode Haver Coisa Bem Vinda de Nazaré?',
      text: t(`Senhor, quando Felipe anunciou Jesus de Nazaré,
        Natanael reagiu com ceticismo: "pode haver coisa bem vinda de
        Nazaré?" Preconceito baseado em origem geográfica quase o fez
        perder o encontro mais importante da sua vida. Livra-me dos
        meus próprios preconceitos que poderiam me impedir de
        reconhecer algo genuíno. Amém.`),
    },
    meditation: {
      prompt: t(`A resposta de Felipe ao ceticismo de Natanael não é
        argumento elaborado, mas convite simples — "vem e vê" —
        confiando que experiência direta dissolveria o preconceito
        melhor que qualquer debate.`),
      questions: [
        'Que preconceito baseado em origem, aparência ou reputação já quase te impediu de reconhecer algo genuíno?',
        'Como o convite simples de Felipe — "vem e vê" — em vez de argumentação defensiva, poderia ser seu próprio modelo?',
        'Existe algo ou alguém que você está rejeitando hoje sem realmente ter dado uma chance direta?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vem e Vê',
          text: t(`Senhor Jesus, Filipe não discutiu com Natanael;
            apenas disse em João 1:46: "Vem, e vê." Às vezes falo
            demais tentando convencer pessoas, quando o melhor caminho
            é convidá-las a te experimentar. Dá-me simplicidade para
            apontar para ti hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O evangelho avança pelo convite à experiência ("vem
            e vê"), não apenas por debates teóricos.`),
          questions: [
            'Quem ao seu redor precisa de um convite simples e acolhedor em vez de um argumento?',
            'O que você mesmo precisa "ver" de novo na sua caminhada com Jesus?',
            'Como você pode ser uma ponte acolhedora hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Vi-te Debaixo da Figueira',
      text: t(`Senhor Jesus, surpreendeste Natanael dizendo: "antes
        que Felipe te chamasse, eu te vi, quando estavas debaixo da
        figueira." Um conhecimento íntimo e prévio que dissolveu
        instantaneamente o ceticismo dele. Que eu confie que também
        me conheces dessa forma profunda, antes mesmo de eu te
        procurar. Amém.`),
    },
    meditation: {
      prompt: t(`O conhecimento específico de Jesus sobre um momento
        privado de Natanael — não observado por ninguém mais —
        transformou instantaneamente ceticismo em reconhecimento pleno
        de que "és rei de Israel".`),
      questions: [
        'Como a certeza de que Jesus já te via, em momentos privados, antes mesmo de você buscá-lo, muda sua percepção da sua própria história?',
        'Que "debaixo da figueira" — momento privado e específico — Jesus talvez já tenha visto em você, mesmo sem você perceber?',
        'O que essa cena ensina sobre como Deus conhece você muito antes de você reconhecê-lo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eis Aqui um Verdadeiro Israelita',
          text: t(`Senhor Jesus, ao receber Natanael em João 1:47,
            elogiaste sua sinceridade: "Eis aqui um verdadeiro
            israelita, em quem não há dolo." Mesmo com dúvidas, ele
            era transparente diante de ti. Dá-me um coração sem
            máscaras nem fingimentos hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus valoriza a franqueza sem dissimulação ("em
            quem não há dolo") muito acima de uma religiosidade polida
            e falsa.`),
          questions: [
            'Em que área você tem usado máscaras para parecer mais forte do que realmente está?',
            'Como a aceitação de Jesus te encoraja a ser transparente hoje?',
            'O que você quer dizer a Deus com total sinceridade agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Coisas Maiores do Que Estas Verás',
      text: t(`Senhor, encerramos esta semana com tua promessa a
        Natanael: "coisas maiores do que estas verás." O
        reconhecimento inicial era apenas o começo de uma jornada de
        revelação ainda maior. Que eu permaneça aberto a ver coisas
        ainda maiores do que já experimentei de ti. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus não trata o reconhecimento inicial de
        Natanael como conclusão, mas como início de algo maior — uma
        promessa que se estenderia por todo o resto do evangelho.`),
      questions: [
        'Esta semana — do silêncio antes do chamado de Samuel ao reconhecimento surpreendente de Natanael — o que te ensinou sobre disponibilidade e revelação progressiva?',
        'Você trata seu conhecimento atual de Deus como conclusão, ou permanece aberto a "coisas maiores"?',
        'O que significaria entrar na próxima semana esperando ainda mais revelação, não menos?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Céu Aberto e os Anjos Subindo e Descendo',
          text: t(`Senhor Jesus, em João 1:51 prometes a Natanael que
            veriam "o céu aberto, e os anjos de Deus subindo e descendo
            sobre o Filho do homem". Tu és a escada viva entre o céu e
            a terra. Entro na próxima semana confiando que em ti tenho
            acesso aberto ao Pai. Amém.`),
        },
        meditation: {
          prompt: t(`Jesus aplica a si mesmo o sonho de Jacó: ele é o
            ponto de encontro definitivo entre Deus e a humanidade.`),
          questions: [
            'Como lembrar que Jesus é o caminho aberto até o Pai muda sua confiança na oração?',
            'Que expectativa você leva para a próxima semana?',
            'Por que você quer agradecer ao encerrar esta semana?',
          ],
        },
      },
    },
  },
];

// 3º Domingo após a Epifania — Jonas 3:1-5, 10 · Salmo 62:5-12 · 1 Coríntios 7:29-31 · Marcos 1:14-20
const week4: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Pela Segunda Vez Veio a Palavra do Senhor',
      text: t(`Senhor, depois da desobediência inicial de Jonas, "pela
        segunda vez veio a palavra do Senhor" — uma segunda chance,
        não abandono diante da falha. Que eu confie que meus próprios
        fracassos em obedecer não encerram teu chamado sobre mim.
        Amém.`),
    },
    meditation: {
      prompt: t(`A disposição de Deus de repetir o chamado a Jonas,
        depois de sua fuga anterior para Társis, revela paciência
        genuína diante de desobediência real, não apenas hesitação
        menor.`),
      questions: [
        'Existe um chamado que você já abandonou ou fugiu dele, mas que Deus talvez esteja repetindo agora?',
        'Como essa "segunda vez" desafia a ideia de que uma falha encerra definitivamente uma oportunidade?',
        'O que significaria responder desta vez, diferente de como respondeu antes?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Levanta-te, e Vai à Grande Cidade de Nínive',
          text: t(`Senhor, em Jonas 3:2 a tua ordem é renovada:
            "Levanta-te, e vai à grande cidade de Nínive, e prega
            contra ela a pregação que eu te digo." Quando me levanto
            da queda, não preciso inventar minha própria mensagem;
            basta obedecer à palavra que me dás. Dá-me coragem para
            dar o primeiro passo hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Deus não muda o destino nem reduz o chamado de
            Jonas — ele o restaura para a mesma missão, mostrando que
            a graça nos coloca de volta no caminho.`),
          questions: [
            'Onde você precisa se levantar hoje para retomar algo que Deus te confiou?',
            'Você tem tentado falar por conta própria ou transmitir o que Deus realmente disse?',
            'Qual é o próximo passo simples de obediência diante de você?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Os Homens de Nínive Creram em Deus',
      text: t(`Senhor, apesar da mensagem breve e relutante de Jonas,
        "os homens de Nínive creram em Deus" e se arrependeram
        completamente. Tua palavra pode produzir fruto genuíno mesmo
        através de um mensageiro relutante e imperfeito. Usa-me
        assim, apesar das minhas próprias limitações. Amém.`),
    },
    meditation: {
      prompt: t(`A eficácia da mensagem não dependeu do entusiasmo
        ou perfeição do mensageiro — Jonas pregava com relutância
        evidente, e ainda assim toda a cidade se arrependeu.`),
      questions: [
        'Você já hesitou em compartilhar algo importante por se sentir um "mensageiro imperfeito" demais?',
        'Como essa história liberta você de precisar ser um comunicador perfeito antes de ser útil a Deus?',
        'Que mensagem você tem relutado em compartilhar, apesar de saber que precisa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Viu Deus as Obras Deles, Como Se Converteram',
          text: t(`Senhor, em Jonas 3:10 lemos que "viu Deus as obras
            deles, como se converteram do seu mau caminho; e Deus se
            arrependeu do mal que tinha dito lhes faria". Tua
            misericórdia responde prontamente a qualquer coração que
            se volta para ti com sinceridade. Recebe hoje o meu
            arrependimento. Amém.`),
        },
        meditation: {
          prompt: t(`Em Nínive, o arrependimento não ficou só em
            palavras: Deus viu a mudança concreta de caminho e
            respondeu com compaixão.`),
          questions: [
            'Que atitude prática hoje pode mostrar que seu arrependimento é sincero?',
            'Como a prontidão de Deus em perdoar Nínive encoraja você a não esconder suas falhas?',
            'A quem você precisa estender compaixão hoje em vez de julgamento?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ó Minha Alma, Espera Silenciosa em Deus',
      text: t(`Senhor, o salmista se instrui: "ó minha alma, espera
        silenciosa somente em Deus, porque dele vem a minha
        esperança." Uma disciplina interna deliberada de silêncio e
        confiança exclusiva. Que eu pratique essa mesma quietude
        diante das minhas próprias ansiedades hoje. Amém.`),
    },
    meditation: {
      prompt: t(`O salmista se dirige à própria alma, num diálogo
        interno deliberado — a espera silenciosa não é passividade
        natural, mas disciplina ativa que precisa ser praticada e
        lembrada.`),
      questions: [
        'Você pratica esse tipo de diálogo interno deliberado, instruindo sua própria alma a esperar silenciosamente em Deus?',
        'O que dificulta essa espera silenciosa quando ansiedade ou pressa tomam conta?',
        'Que prática concreta ajudaria você a cultivar esse silêncio confiante hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Derramai Perante Ele o Vosso Coração',
          text: t(`Senhor, no Salmo 62:8 o convite é aberto: "Confiai
            nele, ó povo, em todos os tempos; derramai perante ele o
            vosso coração; Deus é o nosso refúgio." Não preciso
            organizar frases bonitas antes de orar; posso derramar
            diante de ti tudo o que pesa. Amém.`),
        },
        meditation: {
          prompt: t(`"Derramar o coração" significa esvaziar diante de
            Deus toda angústia, medo ou cansaço sem guardar nada.`),
          questions: [
            'O que você tem guardado só para si em vez de derramar diante de Deus?',
            'Como muda seu dia quando você trata Deus como refúgio seguro em todos os tempos?',
            'Que peso você quer entregar em oração agora mesmo?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Tempo Se Abrevia',
      text: t(`Senhor, Paulo escreve com urgência: "o tempo se
        abrevia... a aparência deste mundo passa." Uma consciência da
        brevidade que deveria moldar prioridades presentes, sem
        negligenciar responsabilidades reais. Ajuda-me a viver com
        essa urgência saudável, sem ansiedade paralisante. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não pede abandono de responsabilidades
        normais (casamento, trabalho, posses) — ele pede uma
        perspectiva relativizada sobre elas, à luz da brevidade e da
        vinda iminente do Senhor.`),
      questions: [
        'Como a consciência da brevidade do tempo deveria mudar suas prioridades atuais, sem paralisá-lo?',
        'Que atividade ou preocupação você trata como permanente, quando na verdade é passageira?',
        'O que significaria viver hoje com esse senso saudável de urgência, sem abandonar responsabilidades reais?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Aparência Deste Mundo Passa',
          text: t(`Senhor, em 1 Coríntios 7:31 Paulo lembra que "a
            aparência deste mundo passa". Quando me apego demais a
            status, bens ou aprovações passageiras, perco a leveza de
            quem pertence à eternidade. Liberta hoje o meu coração do
            apego ao que é provisório. Amém.`),
        },
        meditation: {
          prompt: t(`Saber que "a aparência deste mundo passa" não nos
            torna indiferentes à vida, mas livres da tirania das
            coisas temporárias.`),
          questions: [
            'Que coisa passageira tem ocupado espaço demais nas suas preocupações?',
            'Como investir hoje no que permanece para a eternidade?',
            'O que traz leveza ao seu coração quando você lembra que este mundo passa?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Tempo Está Cumprido',
      text: t(`Senhor Jesus, iniciaste teu ministério declarando: "o
        tempo está cumprido, e é chegado o reino de Deus.
        Arrependei-vos, e crede no evangelho." Um anúncio de urgência
        e oportunidade simultâneas. Que eu responda a esse anúncio
        hoje, não apenas o reconheça intelectualmente. Amém.`),
    },
    meditation: {
      prompt: t(`A primeira mensagem pública de Jesus combina
        anúncio ("o tempo está cumprido") com convite direto à ação
        ("arrependei-vos... crede") — não apenas informação, mas
        chamado imediato à resposta.`),
      questions: [
        'Você reconhece intelectualmente a mensagem do evangelho, mas ainda não respondeu completamente a ela em alguma área?',
        'O que significaria "arrepender-se e crer" hoje, concretamente, não apenas como conceito teológico?',
        'Que oportunidade presente você reconhece como "tempo cumprido" para uma mudança que tem adiado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Crede no Evangelho',
          text: t(`Senhor Jesus, em Marcos 1:15 o teu chamado termina
            em confiança: "crede no evangelho". O arrependimento só é
            completo quando nos voltamos para a boa notícia da tua
            graça. Ajuda-me a crer hoje que o teu evangelho é realmente
            uma boa notícia para mim. Amém.`),
        },
        meditation: {
          prompt: t(`Crer no evangelho significa aceitar que Deus nos
            ama e nos recebe por meio de Cristo, não pelo nosso
            desempenho.`),
          questions: [
            'Em que área da sua vida você ainda tem dificuldade de crer que a graça de Deus é suficiente?',
            'Como a boa notícia do evangelho transforma o seu humor e suas relações hoje?',
            'Para quem você pode levar uma palavra de boa notícia hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Deixando Imediatamente as Suas Redes',
      text: t(`Senhor, ao chamar os primeiros discípulos, "eles,
        deixando imediatamente as suas redes, o seguiram." Resposta
        imediata a um chamado direto, sem negociação prolongada. Que
        eu tenha essa mesma prontidão diante de convites claros que
        já reconheço. Amém.`),
    },
    meditation: {
      prompt: t(`A palavra "imediatamente" aparece repetidamente na
        narrativa de chamado de Marcos — um evangelho conhecido por
        seu ritmo urgente, refletindo a natureza também urgente do
        próprio chamado de Jesus.`),
      questions: [
        'Existe um chamado claro que você reconhece, mas ainda está adiando responder "imediatamente"?',
        'O que os pescadores "deixaram" — e o que isso te ensina sobre o custo real de seguir prontamente?',
        'Como cultivar essa mesma prontidão de resposta, sem impulsividade irresponsável?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vinde Após Mim, e Eu Vos Farei',
          text: t(`Senhor Jesus, ao chamar Simão e André em Marcos 1:17,
            disseste: "Vinde após mim, e eu vos farei pescadores de
            homens." Tu não chamas apenas quem já sabe tudo; tu formas
            quem aceita caminhar contigo. Ensina-me a aprender contigo
            no caminho hoje. Amém.`),
        },
        meditation: {
          prompt: t(`O discipulado começa com um passo de proximidade
            ("vinde após mim") — a transformação acontece na convivência
            com Jesus.`),
          questions: [
            'Onde você tem esperado estar "pronto" antes de dar o próximo passo com Jesus?',
            'Como você pode caminhar mais perto de Cristo hoje?',
            'O que ele está te ensinando nesta estação da vida?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Consertando as Redes',
      text: t(`Senhor, encerramos esta semana com Tiago e João
        "consertando as redes" quando foram chamados — no meio de
        trabalho ordinário e produtivo, não em crise ou ociosidade.
        Que eu reconheça que teu chamado pode vir precisamente no meio
        do meu trabalho comum, não apenas em momentos extraordinários.
        Amém.`),
    },
    meditation: {
      prompt: t(`O chamado não interrompe uma vida vazia ou
        desocupada — encontra os discípulos em trabalho produtivo e
        legítimo, sugerindo que Deus frequentemente chama no meio da
        vida ordinária, não apesar dela.`),
      questions: [
        'Esta semana — da segunda chance de Jonas ao chamado imediato dos discípulos — o que te ensinou sobre responder prontamente sem esperar circunstâncias "perfeitas"?',
        'Você espera que o chamado de Deus venha em momentos extraordinários, ignorando possibilidades no meio do seu trabalho comum atual?',
        'O que significaria estar atento a um chamado, mesmo "consertando redes" na sua rotina comum desta semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deixando Seu Pai Zebedeu no Barco',
          text: t(`Senhor Jesus, Tiago e João responderam ao teu chamado
            "deixando seu pai Zebedeu no barco com os jornaleiros"
            (Marcos 1:20). Ao encerrar esta semana, peço coragem para
            colocar o teu chamado acima de qualquer expectativa
            humana na semana que começa. Amém.`),
        },
        meditation: {
          prompt: t(`Seguir a Jesus exige reorganizar prioridades
            legítimas em torno do Reino de Deus.`),
          questions: [
            'Que expectativa de outras pessoas tem pesado mais do que a voz de Jesus na sua vida?',
            'Com que clareza de propósito você quer entrar na próxima semana?',
            'Qual passo prático de obediência você quer dar nos próximos dias?',
          ],
        },
      },
    },
  },
];

// 4º Domingo após a Epifania — Deuteronômio 18:15-20 · Salmo 111 · 1 Coríntios 8:1-13 · Marcos 1:21-28
const week5: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Um Profeta Semelhante a Mim',
      text: t(`Senhor, Moisés profetiza: "o Senhor teu Deus te
        suscitará... um profeta semelhante a mim; a ele ouvirás."
        Prometeste continuidade de revelação, não abandono depois de
        Moisés. Que eu confie que continuas levantando vozes fiéis
        para me guiar hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa de um "profeta semelhante" reconhece que
        a revelação de Deus não termina com uma única figura — há
        continuidade prometida, cumprida definitivamente em Cristo,
        mas também através de vozes fiéis ao longo da história.`),
      questions: [
        'Que vozes fiéis Deus tem levantado na sua vida para te guiar, continuando sua revelação?',
        'Como você discerne entre voz profética genuína e vozes que apenas reivindicam autoridade?',
        'O que significaria estar mais atento a essas vozes que Deus continua levantando?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Ele Ouvireis',
          text: t(`Senhor, em Deuteronômio 18:15 o mandamento é direto:
            "a ele ouvirás". Diante de tantas vozes que competem pela
            minha atenção, quero treinar meu coração para reconhecer e
            obedecer à voz de Cristo. Abre hoje meus ouvidos para a tua
            palavra. Amém.`),
        },
        meditation: {
          prompt: t(`Ouvir o Profeta prometido significa mais do que
            curiosidade intelectual; é disposição prática de acolher a
            direção de Deus.`),
          questions: [
            'Qual voz tem disputado espaço com a palavra de Cristo na sua rotina?',
            'O que você ouviu de Deus recentemente que pede uma resposta prática hoje?',
            'Como você pode silenciar ruídos desnecessários neste dia?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Porei as Minhas Palavras na Sua Boca',
      text: t(`Senhor, prometes ao profeta futuro: "porei as minhas
        palavras na sua boca, e ele lhes falará tudo o que eu lhe
        ordenar." A autoridade profética não vem de opinião própria,
        mas de palavra recebida e transmitida fielmente. Que eu
        distinga entre minha própria opinião e o que genuinamente vem
        de ti. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa enfatiza recepção, não originalidade —
        o profeta genuíno transmite o que recebe, não inventa mensagem
        própria, um padrão importante para discernir autoridade
        espiritual legítima.`),
      questions: [
        'Como você distingue, na sua própria vida espiritual, entre convicção genuinamente recebida de Deus e opinião pessoal disfarçada de autoridade divina?',
        'Você já confundiu sua própria vontade com a vontade de Deus, apresentando-a com falsa autoridade?',
        'O que ajudaria você a testar mais cuidadosamente suas próprias convicções antes de apresentá-las como palavra de Deus?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Temor do Senhor É o Princípio da Sabedoria',
          text: t(`Senhor, o Salmo 111:10 declara: "O temor do Senhor é
            o princípio da sabedoria; bom entendimento têm todos os
            que cumprem os seus mandamentos." A verdadeira sabedoria
            começa na reverência diante de ti e se prova na obediência
            simples. Dá-me hoje essa sabedoria prática. Amém.`),
        },
        meditation: {
          prompt: t(`No Salmo 111, sabedoria não é acúmulo de teoria,
            mas reverência a Deus vivida no cotidiano.`),
          questions: [
            'Em que decisão atual você precisa mais de temor do Senhor do que de opinião própria?',
            'Como a obediência simples tem trazido clareza para sua vida?',
            'Por que você quer louvar a Deus com sabedoria hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Grandes São as Obras do Senhor',
      text: t(`Senhor, o salmista declara: "grandes são as obras do
        Senhor, e para serem estudadas por todos os que nelas se
        comprazem." Tuas obras convidam contemplação deliberada, não
        apenas reconhecimento superficial e apressado. Que eu dedique
        tempo genuíno a estudar o que já fizeste. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo usa linguagem de estudo intelectual
        deliberado — "estudadas" — sugerindo que apreciar as obras de
        Deus exige atenção cuidadosa, não apenas reconhecimento
        passageiro.`),
      questions: [
        'Você dedica tempo genuíno para "estudar" — não apenas notar rapidamente — as obras de Deus na sua vida e no mundo?',
        'Que obra específica de Deus você gostaria de contemplar com mais profundidade esta semana?',
        'Como esse tipo de estudo deliberado poderia enriquecer sua gratidão e adoração?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Piedoso e Misericordioso É o Senhor',
          text: t(`Senhor, no Salmo 111:4 celebramos o teu caráter:
            "Fez memoráveis as suas maravilhas; piedoso e
            misericordioso é o Senhor." Tuas obras grandiosas nunca
            são frias; elas carregam compaixão pelos pequenos. Que eu
            me lembre hoje da tua misericórdia fiel. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 111 une grandeza ("maravilhas") e ternura
            ("piedoso e misericordioso") como marcas inseparáveis de
            Deus.`),
          questions: [
            'Qual maravilha ou cuidado de Deus na sua vida merece ser lembrado com gratidão hoje?',
            'Como você pode refletir essa mesma misericórdia com alguém hoje?',
            'O que traz conforto ao saber que o Deus poderoso é também piedoso?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Ciência Incha, Mas o Amor Edifica',
      text: t(`Senhor, Paulo alerta: "a ciência incha, mas o amor
        edifica." Conhecimento sem amor pode se tornar orgulho, em
        vez de construção genuína da comunidade. Que meu próprio
        conhecimento sirva para edificar outros, não para me sentir
        superior. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo não desvaloriza conhecimento genuíno — ele
        alerta especificamente contra conhecimento desconectado de
        amor, que se torna instrumento de orgulho em vez de edificação
        comunitária.`),
      questions: [
        'Você já usou conhecimento genuíno de forma que "inchou" seu próprio orgulho em vez de edificar outros?',
        'Como distinguir entre compartilhar conhecimento por amor genuíno e exibi-lo por vaidade?',
        'Que conhecimento você possui que poderia usar mais deliberadamente para edificar, não apenas impressionar?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Para Nós Há Um Só Deus, o Pai',
          text: t(`Senhor, em 1 Coríntios 8:6 Paulo confessa: "para nós
            há um só Deus, o Pai, de quem é tudo e para quem nós
            vivemos; e um só Senhor, Jesus Cristo". Minha existência
            tem origem e destino em ti. Alinha hoje o meu propósito ao
            teu amor. Amém.`),
        },
        meditation: {
          prompt: t(`"De quem é tudo e para quem nós vivemos" resume a
            vocação cristã: não vivemos para nós mesmos, mas para Deus
            em Cristo.`),
          questions: [
            'Em que área você tem vivido mais para si mesmo do que para Deus?',
            'Como lembrar que tudo vem do Pai traz gratidão e humildade?',
            'De que maneira você pode honrar a Jesus como único Senhor hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ensinava Como Tendo Autoridade',
      text: t(`Senhor Jesus, na sinagoga de Cafarnaum, "ensinava como
        tendo autoridade, e não como os escribas." Uma diferença
        percebida imediatamente pela multidão — autenticidade que
        transcende técnica religiosa aprendida. Que meu próprio
        testemunho carregue essa mesma autenticidade genuína. Amém.`),
    },
    meditation: {
      prompt: t(`O contraste entre a autoridade de Jesus e a dos
        escribas não era sobre conteúdo formal ou credenciais — era
        sobre uma qualidade percebida de autenticidade genuína versus
        transmissão meramente técnica de tradição.`),
      questions: [
        'Você já sentiu a diferença entre ensino que carrega autoridade genuína e ensino que é apenas repetição técnica?',
        'O que confere autenticidade real ao seu próprio testemunho de fé, além de conhecimento acumulado?',
        'Como cultivar essa qualidade de autoridade genuína, não apenas competência técnica em assuntos espirituais?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Maravilhavam-se da Sua Doutrina',
          text: t(`Senhor Jesus, em Marcos 1:22 a multidão "se
            maravilhava da sua doutrina". Não deixes que a
            familiaridade com as Escrituras apague em mim o espanto
            diante da tua palavra. Renova hoje a minha admiração por
            quem tu és. Amém.`),
        },
        meditation: {
          prompt: t(`A rotina pode anestesiar nossa admiração por
            Jesus; o espanto da multidão nos convida a ouvir Cristo
            com ouvidos novos.`),
          questions: [
            'Você ainda se maravilha com as palavras de Jesus ou as lê no piloto automático?',
            'Qual ensinamento de Cristo te surpreendeu recentemente?',
            'Como você pode ler a Palavra hoje com atenção renovada?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Cala-te, e Sai Dele',
      text: t(`Senhor Jesus, diante do espírito imundo, ordenaste:
        "cala-te, e sai dele" — e imediatamente ele obedeceu. Tua
        palavra tem autoridade real sobre forças que me oprimem, não
        apenas conselho útil. Confio nesse mesmo poder libertador
        sobre o que me aprisiona hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A ordem é breve e direta, sem elaboração ou
        ritual complexo — a autoridade de Jesus se manifesta em
        comando simples que produz obediência imediata mesmo de
        forças espirituais hostis.`),
      questions: [
        'Que força opressora em sua vida você precisa trazer diante dessa mesma autoridade direta de Jesus?',
        'Você confia que a palavra de Jesus tem poder real de libertação, não apenas conselho moral útil?',
        'O que significaria buscar essa libertação hoje, com a mesma confiança direta demonstrada nesta cena?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Eu Te Conheço, Quem És: o Santo de Deus',
          text: t(`Senhor Jesus, até o espírito imundo reconheceu em
            Marcos 1:24 quem tu és: "o Santo de Deus". Mas não basta
            conhecer a verdade sobre ti apenas na mente; quero te
            acolher como Senhor com amor e obediência. Reina sobre o
            meu coração hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Reconhecer quem Jesus é sem se render a ele não
            salva ninguém; a fé verdadeira une conhecimento e entrega
            confiante.`),
          questions: [
            'Há alguma verdade sobre Jesus que você reconhece na teoria, mas ainda resiste na prática?',
            'O que significa chamar Jesus de "o Santo de Deus" na sua rotina?',
            'Como você pode responder a ele com obediência alegre hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Correu a Sua Fama por Toda a Região',
      text: t(`Senhor, encerramos esta semana com o resultado: "logo
        correu a sua fama por toda a região da Galiléia." A
        autoridade genuína de Jesus, demonstrada em ação concreta, se
        espalhou naturalmente. Que meu próprio testemunho, quando
        genuíno, também alcance além do que espero. Amém.`),
    },
    meditation: {
      prompt: t(`A propagação da fama de Jesus acontece naturalmente
        — sem estratégia de marketing ou promoção deliberada — como
        resultado direto de autenticidade e poder genuínos
        demonstrados.`),
      questions: [
        'Esta semana — da promessa de um profeta fiel ao poder libertador de Jesus — o que te ensinou sobre autoridade genuína versus aparente?',
        'Você confia que testemunho genuíno se espalha naturalmente, sem precisar de promoção forçada?',
        'O que você quer levar desta semana para continuar buscando autenticidade real, não apenas aparência religiosa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Que Nova Doutrina É Esta?',
          text: t(`Senhor Jesus, ao encerrar esta semana, lembro a
            pergunta admirada do povo em Marcos 1:27: "Que nova
            doutrina é esta, que com autoridade ordena até aos
            espíritos imundos, e eles lhe obedecem?" Entro na próxima
            semana confiando nessa tua autoridade que liberta e
            restaura. Amém.`),
        },
        meditation: {
          prompt: t(`A autoridade de Jesus em Marcos 1 une palavra e
            libertação concreta — nada fica fora do alcance dele.`),
          questions: [
            'Que área da sua vida precisa experimentar a autoridade libertadora de Cristo na próxima semana?',
            'Como você pode caminhar com mais confiança diante dos desafios que vêm?',
            'Pelo que você quer agradecer ao fechar esta semana?',
          ],
        },
      },
    },
  },
];

// 5º Domingo após a Epifania — Isaías 40:21-31 · Salmo 147:1-11, 20c · 1 Coríntios 9:16-23 · Marcos 1:29-39
const week6: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Não Se Cansa Nem Se Fatiga',
      text: t(`Senhor, Isaías declara: "o eterno Deus, o Senhor, o
        Criador dos confins da terra, não se cansa nem se fatiga."
        Diante do meu próprio cansaço, encontro descanso na certeza de
        que tua força nunca se esgota. Ajuda-me a buscar minha energia
        em ti, não apenas nas minhas próprias reservas limitadas.
        Amém.`),
    },
    meditation: {
      prompt: t(`A afirmação sobre a inesgotabilidade de Deus vem
        precisamente num contexto de povo cansado e desanimado —
        oferecendo não apenas informação teológica, mas fonte real de
        renovação.`),
      questions: [
        'Você tem buscado energia e força principalmente nas suas próprias reservas limitadas, ou na fonte inesgotável de Deus?',
        'Como a certeza de que Deus "não se cansa" muda sua confiança quando você mesmo está exausto?',
        'O que significaria, concretamente hoje, buscar renovação nessa fonte que nunca se esgota?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Dá Força ao Cansado',
          text: t(`Senhor, em Isaías 40:29 prometes: "Dá força ao
            cansado, e multiplica as forças ao que não tem nenhum
            vigor." Não preciso fingir que tenho energia quando estou
            esgotado; é justamente na minha fraqueza que a tua força
            se multiplica. Sustenta-me hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Deus não exige que cheguemos fortes; ele oferece
            vigor justamente a quem admite que não tem mais força
            alguma.`),
          questions: [
            'Onde você tem tentado disfarçar o cansaço em vez de entregá-lo a Deus?',
            'Como a promessa de Isaías 40:29 muda o seu ritmo hoje?',
            'Quem ao seu redor está cansado e precisa de cuidado?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Renovarão as Suas Forças',
      text: t(`Senhor, a promessa continua: "os que esperam no Senhor
        renovarão as suas forças; subirão com asas como águias." Não
        apenas resistência, mas renovação genuína e ascendente. Que
        eu experimente essa mesma renovação enquanto espero em ti,
        não apenas sobrevivência cansada. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa não é apenas de resistência passiva —
        "renovarão", "subirão" — sugerindo transformação ativa e
        ascendente para quem espera genuinamente no Senhor, não apenas
        aguenta.`),
      questions: [
        'Você tem esperado em Deus de forma que produz renovação genuína, ou apenas resistência cansada?',
        'O que significaria "subir com asas como águias" na sua situação atual específica?',
        'Como distinguir espera genuína e ativa de simples resignação passiva ao cansaço?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Caminharão, e Não Se Fatigarão',
          text: t(`Senhor, Isaías 40:31 termina no ritmo comum da
            vida: "caminharão, e não se fatigarão". Mais do que voos
            altos, preciso da tua graça para continuar caminhando nos
            dias comuns sem desistir. Dá-me perseverança serena hoje.
            Amém.`),
        },
        meditation: {
          prompt: t(`A promessa de Isaías 40:31 vai do voo da águia ao
            caminhar diário — porque a maior parte da vida cristã se
            vive passo a passo.`),
          questions: [
            'Em que rotina diária você tem sentido mais fadiga ultimamente?',
            'Como você pode depender de Deus no passo a passo de hoje?',
            'O que renova o seu fôlego espiritual durante a semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Ele Sara os Quebrantados de Coração',
      text: t(`Senhor, o salmista celebra que "sara os quebrantados de
        coração, e cura-lhes as feridas" — e, na mesma respiração,
        "conta o número das estrelas." O mesmo Deus que governa o
        cosmos se ocupa do meu coração ferido. Que eu confie nessa
        atenção simultânea ao grandioso e ao íntimo. Amém.`),
    },
    meditation: {
      prompt: t(`A justaposição — cura de corações feridos ao lado
        de contagem de estrelas — comunica que o cuidado íntimo de
        Deus com a dor individual não é diminuído pela sua grandeza
        cósmica.`),
      questions: [
        'Você já duvidou que um Deus tão grandioso se importaria genuinamente com sua dor pessoal específica?',
        'Como essa justaposição — estrelas e corações feridos — muda sua confiança na atenção pessoal de Deus?',
        'Que "quebrantamento" você precisa trazer hoje a esse mesmo Deus que numera as estrelas?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Senhor Sustenta os Humildes',
          text: t(`Senhor, o Salmo 147:6 declara: "O Senhor sustenta os
            humildes, e abate os ímpios até à terra." Quando reconheço
            minha pequenez diante de ti, encontro amparo seguro nas
            tuas mãos. Mantém-me humilde e sustentado por ti hoje.
            Amém.`),
        },
        meditation: {
          prompt: t(`A humildade não nos deixa desamparados; ela nos
            coloca exatamente onde Deus promete sustento.`),
          questions: [
            'Onde o orgulho tem impedido você de pedir ajuda a Deus ou a outros?',
            'Como a certeza do sustento divino traz paz ao seu coração?',
            'Por que você quer agradecer ao Senhor hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Fiz-me Tudo para Todos',
      text: t(`Senhor, Paulo descreve sua adaptabilidade radical:
        "fiz-me tudo para todos, para por todos os meios chegar a
        salvar alguns." Flexibilidade genuína a serviço de um
        propósito fixo — o evangelho. Ensina-me essa mesma
        adaptabilidade sem perder o essencial. Amém.`),
    },
    meditation: {
      prompt: t(`A flexibilidade de Paulo não era ausência de
        convicção — era estratégia deliberada a serviço de um
        propósito claro e inegociável: "para dele tornar-me
        co-participante".`),
      questions: [
        'Você consegue ser flexível em métodos e abordagens sem comprometer suas convicções essenciais?',
        'Onde você poderia se adaptar mais — em linguagem, contexto, abordagem — para alcançar melhor quem precisa ouvir o evangelho?',
        'Como distinguir flexibilidade estratégica genuína de compromisso de convicções centrais?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Ai de Mim, Se Não Anunciar o Evangelho',
          text: t(`Senhor, em 1 Coríntios 9:16 Paulo confessa a urgência
            do seu chamado: "ai de mim, se não anunciar o evangelho!"
            Que falar do teu amor não seja apenas uma obrigação
            externa, mas uma alegria que transborda do que recebi de
            ti. Amém.`),
        },
        meditation: {
          prompt: t(`Paulo não prega por vaidade, mas por gratidão e
            responsabilidade diante da graça recebida.`),
          questions: [
            'Com quem você pode compartilhar uma palavra de esperança cristã esta semana?',
            'O que tem silenciado seu testemunho no dia a dia?',
            'Como lembrar da graça de Cristo desperta alegria em servir?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Tomando-a Pela Mão, a Levantou',
      text: t(`Senhor Jesus, ao ver a sogra de Simão doente,
        "chegando-se e tomando-a pela mão, a levantou; e a febre a
        deixou." Um gesto simples de contato físico e cuidado direto.
        Que eu não hesite em me aproximar fisicamente de quem sofre,
        não apenas orar à distância. Amém.`),
    },
    meditation: {
      prompt: t(`A cura acontece através de contato físico direto —
        "tomando-a pela mão" — não à distância ou apenas através de
        palavra, um padrão de proximidade real que caracteriza grande
        parte do ministério de Jesus.`),
      questions: [
        'Você tende a ajudar quem sofre mais à distância (orações, conselhos) ou com proximidade física real quando apropriado?',
        'Quem em sua vida precisa desse tipo de cuidado próximo, "tomando pela mão", não apenas apoio distante?',
        'Como o gesto simples de Jesus desafia formas mais impessoais de cuidado que às vezes praticamos?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E Ela Os Servía',
          text: t(`Senhor Jesus, curada por ti em Marcos 1:31, a sogra
            de Simão imediatamente "os servia". A restauração que
            operas em nós não termina em nós mesmos; ela nos devolve
            a alegria de servir aos outros. Usa a minha saúde e o meu
            tempo para servir hoje. Amém.`),
        },
        meditation: {
          prompt: t(`Ser tocado por Jesus restaura nossa capacidade de
            amar e servir com gratidão.`),
          questions: [
            'Como você tem usado as forças que Deus já te devolveu?',
            'A quem você pode servir de forma prática hoje?',
            'Que diferença faz servir por gratidão e não por obrigação?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Foi a Um Lugar Deserto, e Ali Orava',
      text: t(`Senhor Jesus, mesmo em meio a demanda intensa por teu
        ministério, "de madrugada... foi a um lugar deserto, e ali
        orava." Priorizaste tempo a sós com o Pai, mesmo quando
        multidões esperavam por ti. Ensina-me essa mesma disciplina de
        buscar solidão diante de demanda constante. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus se retira deliberadamente para oração
        precisamente no momento de maior demanda e sucesso ministerial
        — não espera por um momento "mais conveniente", que talvez
        nunca chegasse.`),
      questions: [
        'Você tende a adiar tempo de oração e solidão até que "as coisas se acalmem" — momento que talvez nunca chegue?',
        'O que ajudaria você a priorizar esse tempo a sós, mesmo em meio a demandas legítimas e urgentes?',
        'Como a disciplina de Jesus aqui desafia a cultura de disponibilidade constante que muitas vezes vivemos?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Todos Te Buscam',
          text: t(`Senhor Jesus, quando os discípulos disseram em Marcos
            1:37 "Todos te buscam", tu não te deixaste levar pela
            pressão das expectativas alheias. Ajuda-me a não viver
            refém da urgência dos outros, mas guiado pela comunhão com
            o Pai. Amém.`),
        },
        meditation: {
          prompt: t(`A oração da madrugada deu a Jesus clareza para não
            confundir popularidade com propósito.`),
          questions: [
            'Que expectativas de outras pessoas têm pressionado sua agenda ultimamente?',
            'Como a oração te ajuda a dizer "sim" e "não" com sabedoria?',
            'Que pausa você precisa fazer hoje antes de responder às demandas?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Pois para Isso É Que Vim',
      text: t(`Senhor, encerramos esta semana com tua resposta clara
        aos discípulos que queriam te manter num só lugar: "vamos a
        outras partes... pois para isso é que vim." Clareza de
        propósito que resistiu até à pressão de sucesso local. Que eu
        também mantenha clareza sobre meu próprio propósito, mesmo
        diante de pressões para permanecer confortável. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus resiste à pressão de permanecer onde já
        havia sucesso e reconhecimento evidentes — sua clareza de
        propósito ("para isso é que vim") supera a tentação de
        conforto e aprovação imediata.`),
      questions: [
        'Esta semana — da força inesgotável de Deus à clareza de propósito de Jesus — o que te ensinou sobre buscar renovação sem perder direção?',
        'Você já sentiu pressão para permanecer num lugar confortável de sucesso, mesmo sentindo chamado para outro lugar?',
        'O que significaria manter clareza sobre seu próprio propósito, mesmo diante de pressão para permanecer onde já é bem-sucedido?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vamos às Povoações Vizinhas',
          text: t(`Senhor Jesus, ao fechar esta semana, sigo o teu
            movimento em Marcos 1:38: "Vamos às povoações vizinhas,
            para que eu ali também pregue." Dá-me disposição para sair
            da comodidade e amar quem está perto de mim na semana que
            começa. Amém.`),
        },
        meditation: {
          prompt: t(`O evangelho é movimento de amor que não se fecha em
            círculos confortáveis.`),
          questions: [
            'Qual é a "povoação vizinha" — pessoa ou ambiente próximo — que você tem evitado alcançar?',
            'O que você leva desta semana para os próximos dias?',
            'Com que oração de entrega você encerra este dia?',
          ],
        },
      },
    },
  },
];

// 6º Domingo após a Epifania — 2 Reis 5:1-14 · Salmo 30 · 1 Coríntios 9:24-27 · Marcos 1:40-45
const week7: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Era Homem Valente, Porém Leproso',
      text: t(`Senhor, Naamã era "grande homem... homem valente,
        porém leproso" — status e sucesso coexistindo com fragilidade
        oculta. Nenhuma conquista humana protege contra a necessidade
        real de cura que carrego. Examina minhas próprias fraquezas
        escondidas atrás de conquistas visíveis. Amém.`),
    },
    meditation: {
      prompt: t(`O texto justapõe deliberadamente prestígio e
        fragilidade — "grande... porém leproso" — uma combinação que
        desafia a suposição de que sucesso externo garante ausência
        de necessidade real.`),
      questions: [
        'Que "lepra" escondida você carrega atrás de uma fachada de sucesso ou competência?',
        'Por que é mais difícil admitir fragilidade quando já se tem reconhecimento e status?',
        'Quem, como a jovem escrava desta história, poderia te apontar para a cura, se você estivesse disposto a ouvir?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Oxalá que o Meu Senhor Estivesse Diante do Profeta',
          text: t(`Senhor, em 2 Reis 5:3 a salvação de um general
              poderoso começou pela voz simples de uma jovem escrava:
              "Oxalá que o meu senhor estivesse diante do profeta!"
              Tu usas quem o mundo ignora para apontar o caminho da
              cura. Dá-me humildade para ouvir conselhos vindos de
              lugares inesperados. Amém.`),
        },
        meditation: {
          prompt: t(`A menina israelita não tinha poder nem status, mas
            tinha fé simples e compaixão pelo seu senhor.`),
          questions: [
            'De quem você tem evitado ouvir um bom conselho por causa da idade ou posição da pessoa?',
            'Como você pode ser uma voz de esperança simples para alguém hoje?',
            'Que sinal da graça de Deus aparece em pessoas comuns ao seu redor?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Vai, Lava-te Sete Vezes',
      text: t(`Senhor, Naamã esperava ritual grandioso, digno de um
        general — e recebeu apenas a instrução simples: vai e lava-te
        sete vezes no Jordão. A cura estava na simplicidade, não na
        grandiosidade que ele esperava. Ensina-me a aceitar tuas
        instruções simples, mesmo quando meu orgulho preferiria algo
        mais impressionante. Amém.`),
    },
    meditation: {
      prompt: t(`Eliseu nem sequer sai para receber Naamã
        pessoalmente — envia apenas um mensageiro com instrução
        anticlimática, testando se o general aceitaria simplicidade em
        vez de exigir algo à altura do seu status.`),
      questions: [
        'Você já rejeitou uma solução simples porque esperava algo mais "à altura" da sua dor?',
        'O que o orgulho de Naamã revela sobre como às vezes tratamos a instrução de Deus quando parece pequena demais?',
        'Que "Jordão" simples você está evitando mergulhar, esperando um milagre mais espetacular em vez disso?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'E a Sua Carne Tornou Como a de Um Menino',
          text: t(`Senhor, quando Naamã deixou o orgulho e obedeceu em
            2 Reis 5:14, "a sua carne tornou, como a carne dum menino,
            e ficou purificado". A obediência simples abre a porta
            para uma restauração completa. Cura hoje o que em mim
            precisa de renovação. Amém.`),
        },
        meditation: {
          prompt: t(`A cura de Naamã não aconteceu na primeira
            tentativa, mas na sétima — perseverar na obediência
            simples traz vida nova.`),
          questions: [
            'Onde você tem desistido cedo demais em vez de perseverar até o fim?',
            'Que área da sua vida precisa de obediência paciente hoje?',
            'Como você pode agradecer pela restauração que Deus já operou em você?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Choro Pode Durar Uma Noite',
      text: t(`Senhor, o salmista promete: "o choro pode durar uma
        noite; pela manhã, porém, vem o cântico de júbilo." Não
        prometes ausência de sofrimento, mas que ele não é a palavra
        final. Sustenta-me nas noites longas com essa esperança —
        que a manhã, mesmo que demore, virá. Amém.`),
    },
    meditation: {
      prompt: t(`O salmo não minimiza a realidade da noite de choro
        — ele a reconhece plenamente, apenas insiste que ela não é
        permanente.`),
      questions: [
        'Em que área da sua vida você está numa "noite" prolongada, esperando pela manhã?',
        'Como a promessa de que o choro "pode durar uma noite" — não que desaparece instantaneamente — muda sua expectativa sobre cura?',
        'Que "cântico de júbilo" passado você pode lembrar hoje como evidência de que as manhãs de fato chegam?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tornaste o Meu Pranto em Folguedo',
          text: t(`Senhor, no Salmo 30:11 o salmista celebra: "Tornaste
            o meu pranto em folguedo; desataste o meu pano de saco, e
            me cingiste de alegria." Tu não apenas enxugas lágrimas;
            tu transformas a estação inteira. Renova hoje a minha
            alegria em ti. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 30 celebra a passagem do luto para a dança
            como obra exclusiva da misericórdia de Deus.`),
          questions: [
            'Em que momento passado Deus transformou seu pranto em alegria?',
            'Como essa memória fortalece sua fé hoje?',
            'Quem precisa ouvir uma palavra dessa esperança hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Correi de Tal Maneira que o Alcanceis',
      text: t(`Senhor, Paulo instrui: "correi de tal maneira que o
        alcanceis... todo aquele que luta, exerce domínio próprio em
        todas as coisas." Disciplina séria e intencional, não esforço
        casual. Que minha própria busca por ti tenha esse mesmo
        compromisso disciplinado. Amém.`),
    },
    meditation: {
      prompt: t(`A metáfora atlética enfatiza disciplina intencional
        — "domínio próprio em todas as coisas" — não esforço ocasional
        ou casual, mas comprometimento sério comparável ao
        treinamento de um atleta competitivo.`),
      questions: [
        'Sua busca espiritual se parece mais com esforço casual ou disciplina séria e intencional?',
        'Que "domínio próprio" específico você precisa exercitar mais seriamente para correr bem sua própria corrida?',
        'O que significaria tratar sua vida espiritual com o mesmo comprometimento de um atleta em treinamento?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Corro Sem Meta',
          text: t(`Senhor, em 1 Coríntios 9:26 Paulo afirma: "Pois eu
            assim corro, não como a coisa incerta; assim combato, não
            como batendo no ar." Dá-me clareza de alvo para não gastar
            minhas forças em distrações sem propósito. Foca hoje os
            meus passos em ti. Amém.`),
        },
        meditation: {
          prompt: t(`Correr com meta significa alinhar energia e tempo
            com o que realmente importa no Reino de Deus.`),
          questions: [
            'Onde você tem sentido que está "batendo no ar", gastando energia sem direção?',
            'Qual é a meta principal que Deus coloca diante de você nesta semana?',
            'Que distração precisa ficar de lado hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Se Quiseres, Bem Podes Tornar-me Limpo',
      text: t(`Senhor Jesus, um leproso rogou: "se quiseres, bem
        podes tornar-me limpo" — confiança total na tua capacidade,
        combinada com humildade sobre tua vontade. Que minha própria
        oração combine essa mesma confiança e submissão. Amém.`),
    },
    meditation: {
      prompt: t(`A oração do leproso é modelo de fé madura — ele não
        duvida do poder de Jesus ("bem podes"), mas também não exige
        automaticamente que sua vontade seja cumprida ("se
        quiseres").`),
      questions: [
        'Sua própria oração combina confiança total no poder de Deus com submissão genuína à vontade dele?',
        'Você tende a duvidar mais do poder de Deus ou a resistir mais à sua vontade específica?',
        'Como essa oração simples e equilibrada poderia moldar como você traz seus próprios pedidos hoje?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Quero; Sê Limpo',
          text: t(`Senhor Jesus, a tua resposta em Marcos 1:41 foi
            imediata e cheia de amor: "Quero; sê limpo!" Não há má
            vontade no teu coração diante de quem te busca com
            humildade. Aproxima-te hoje das minhas feridas com o teu
            "quero". Amém.`),
        },
        meditation: {
          prompt: t(`"Quero; sê limpo" revela a disposição alegre de
            Jesus em restaurar quem se aproxima dele sem reservas.`),
          questions: [
            'Você tem duvidado da boa vontade de Deus em cuidar de você?',
            'Que área da sua vida precisa ouvir hoje o "quero; sê limpo" de Jesus?',
            'Como você pode responder com gratidão?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Compadecido Dele, Estendendo a Mão, Tocou-o',
      text: t(`Senhor Jesus, "compadecido dele, estendendo a mão,
        tocou-o" — contato físico direto com alguém ritualmente
        impuro, socialmente evitado. Tua compaixão superou qualquer
        preocupação com contaminação ou reputação. Que eu também
        toque, não apenas trate à distância, quem a sociedade evita.
        Amém.`),
    },
    meditation: {
      prompt: t(`O toque de Jesus era radical dentro do contexto —
        leprosos eram evitados fisicamente por lei religiosa — e ainda
        assim ele escolhe contato direto, não apenas cura à distância
        (que também estava ao seu alcance).`),
      questions: [
        'Quem, na sua comunidade, é "evitado" fisicamente ou socialmente, como o leproso era evitado?',
        'Você já preferiu ajudar à distância, quando proximidade real (mesmo que arriscada ou desconfortável) seria mais significativa?',
        'Que "toque" concreto você poderia oferecer a alguém marginalizado esta semana?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'A Lepra Desapareceu Dele Logo',
          text: t(`Senhor Jesus, em Marcos 1:42 lemos que "logo a lepra
            desapareceu dele, e ficou limpo". Onde havia exclusão e
            vergonha, a tua palavra trouxe restauração imediata.
            Restaura hoje a minha esperança onde tudo parecia
            estagnado. Amém.`),
        },
        meditation: {
          prompt: t(`O toque de Jesus não apenas cura o corpo, mas
            devolve o homem à comunhão com a família e a comunidade.`),
          questions: [
            'Que barreira ou vergonha tem mantido você afastado da comunhão?',
            'Como você pode acolher alguém que se sente excluído hoje?',
            'Pelo que você quer agradecer a Jesus nesta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Iam Ter com Ele de Todos os Lados',
      text: t(`Senhor, encerramos esta semana com o resultado da cura
        divulgada: "de todos os lados iam ter com ele." A
        transformação genuína, mesmo contra instrução explícita de
        silêncio, se espalhou naturalmente. Que minha própria
        experiência de transformação também testemunhe, mesmo sem
        esforço deliberado de propaganda. Amém.`),
    },
    meditation: {
      prompt: t(`Apesar da instrução explícita de Jesus para
        silêncio, a alegria transbordante do homem curado não pôde
        ser contida — testemunho genuíno frequentemente resiste a
        qualquer tentativa de controle ou supressão.`),
      questions: [
        'Esta semana — do orgulho de Naamã à compaixão que toca o intocável — o que te ensinou sobre humildade e cuidado direto?',
        'Sua própria experiência de transformação transborda naturalmente, ou você a mantém cuidadosamente contida?',
        'O que você quer levar desta semana para continuar buscando cura com humildade e oferecendo compaixão concreta a outros?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Começou a Apregoar Muitas Coisas',
          text: t(`Senhor Jesus, o homem curado em Marcos 1:45 "começou
            a apregoar muitas coisas, e a divulgar o que acontecera".
            Ao encerrar esta semana, não quero guardar em silêncio o
            que tens feito por mim. Levo tua bondade nos lábios para a
            próxima semana. Amém.`),
        },
        meditation: {
          prompt: t(`Quem experimenta a graça de Cristo se torna
            naturalmente uma testemunha viva da sua compaixão.`),
          questions: [
            'O que Deus fez por você nesta semana que merece ser contado?',
            'Com quem você pode compartilhar uma palavra de encorajamento nos próximos dias?',
            'Com que atitude você entra na próxima semana?',
          ],
        },
      },
    },
  },
];

// 7º Domingo após a Epifania — Isaías 43:18-25 · Salmo 41 · 2 Coríntios 1:18-22 · Marcos 2:1-12
const week8: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Não Vos Lembreis das Coisas Passadas',
      text: t(`Senhor, instruis: "não vos lembreis das coisas
        passadas, nem considereis as antigas. Eis que faço uma coisa
        nova." Um convite a soltar o passado para receber genuína
        novidade. Que eu não permaneça preso a fracassos ou glórias
        antigas, a ponto de perder o que fazes agora. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução de "não lembrar" não nega a
        realidade histórica passada — ela pede que essa memória não
        impeça o reconhecimento de algo genuinamente novo que Deus já
        está fazendo.`),
      questions: [
        'Que "coisas passadas" — fracassos ou até sucessos antigos — você tem carregado de forma que impede reconhecer o novo?',
        'Como distinguir entre memória saudável e apego que bloqueia novidade genuína?',
        'Que "coisa nova" você suspeita que Deus já está fazendo, mas ainda não percebeu completamente por estar preso ao passado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Porventura Não o Sabereis?',
          text: t(`Senhor, em Isaías 43:19 perguntas com ternura: "Eis
            que faço uma coisa nova; agora sairá à luz; porventura não
            a percebereis?" Abre os meus olhos para enxergar os brotos
            discretos da tua graça que já estão nascendo no meio da
            minha rotina. Amém.`),
        },
        meditation: {
          prompt: t(`A "coisa nova" de Deus muitas vezes começa pequena
            e discreta — é preciso atenção espiritual para percebê-la
            antes de se tornar óbvia.`),
          questions: [
            'Que pequeno sinal de renovação Deus já tem feito na sua vida que você quase não notou?',
            'O que costuma cegar sua percepção para o agir presente de Deus?',
            'Como você pode cultivar um olhar mais atento hoje?',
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
        onde naturalmente não haveria — não apenas melhoria do que já
        existia, mas criação onde faltava completamente. Confia que
        podes fazer isso também nos desertos da minha vida. Amém.`),
    },
    meditation: {
      prompt: t(`A promessa não fala de melhorar recursos escassos
        já existentes — fala de criar provisão inteiramente onde não
        havia nada, no próprio deserto, o lugar de maior escassez
        imaginável.`),
      questions: [
        'Que "deserto" — área de escassez total, não apenas insuficiência — você reconhece na sua vida hoje?',
        'Você consegue crer que Deus pode criar provisão genuína mesmo onde parece impossível, não apenas melhorar o pouco que já existe?',
        'O que significaria confiar nessa promessa específica hoje, diante de uma necessidade que parece impossível de suprir?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Este Povo Formei Para Mim',
          text: t(`Senhor, em Isaías 43:21 lembras o propósito da nossa
            existência: "A esse povo que formei para mim, para que
            publicasse o meu louvor." Não fui criado para carregar o
            mundo sozinho, mas para pertencer a ti e refletir o teu
            louvor. Restaura hoje esse propósito simples em mim. Amém.`),
        },
        meditation: {
          prompt: t(`A identidade do povo de Deus nasce da formação
            divina ("formei para mim") e se expressa em louvor
            genuíno.`),
          questions: [
            'Em que momentos você esquece que foi formado por Deus para o louvor dele?',
            'Como você pode publicar o louvor de Deus através das suas atitudes de hoje?',
            'Que motivo concreto de gratidão você tem agora?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Dos Teus Pecados Não Me Lembro',
      text: t(`Senhor, apesar da acusação de infidelidade contínua,
        prometes: "eu, eu mesmo, sou o que apago as tuas transgressões
        por amor de mim, e dos teus pecados não me lembro." Perdão
        que serve à tua própria glória, não apenas à minha
        conveniência. Que eu receba esse perdão completo hoje. Amém.`),
    },
    meditation: {
      prompt: t(`A dupla ênfase — "eu, eu mesmo" — sublinha que o
        perdão vem inteiramente da iniciativa de Deus, "por amor de
        mim", não como resposta a mérito ou súplica suficiente do
        povo.`),
      questions: [
        'Você recebe o perdão de Deus como algo que ele genuinamente escolhe fazer "por amor de si mesmo", ou como concessão relutante?',
        'Que pecado específico você ainda carrega, mesmo sabendo que Deus já "não se lembra" dele?',
        'Como viver hoje com a certeza plena desse esquecimento divino deliberado?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Bem-Aventurado o Que Atende ao Pobre',
          text: t(`Senhor, o Salmo 41:1 abre com uma bênção clara:
            "Bem-aventurado é aquele que atende ao pobre; o Senhor o
            livrará no dia do mal." Quando olho para a necessidade de
            quem está ao lado, tu mesmo cuidas de mim na minha hora
            difícil. Abre hoje os meus olhos para quem precisa. Amém.`),
        },
        meditation: {
          prompt: t(`"Atender ao pobre" no Salmo 41 significa prestar
            atenção cuidadosa, não apenas dar uma esmola apressada.`),
          questions: [
            'Quem ao seu redor precisa da sua atenção cuidadosa hoje?',
            'Você tem cuidado dos outros com a mesma compaixão que espera receber de Deus?',
            'Que gesto simples de cuidado você pode praticar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nele Houve Sim',
      text: t(`Senhor, Paulo declara sobre Cristo: "não foi sim e não;
        mas nele houve sim. Pois, tantas quantas forem as promessas de
        Deus, nele está o sim." Confiabilidade absoluta, sem
        ambiguidade nem contradição. Que eu confie completamente
        nessa consistência inabalável. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo enfatiza a consistência absoluta de Cristo
        como cumprimento de toda promessa divina — não parcial ou
        condicional, mas "sim" completo e definitivo em cada
        promessa.`),
      questions: [
        'Você confia na consistência absoluta das promessas de Deus, ou vive com dúvida sobre se elas realmente se cumprirão?',
        'Que promessa específica de Deus você precisa reafirmar hoje como "sim" definitivo, não condicional?',
        'Como essa confiabilidade de Cristo poderia inspirar mais consistência na sua própria palavra e compromissos?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deu o Penhor do Espírito em Nossos Corações',
          text: t(`Senhor, em 2 Coríntios 1:22 Paulo assegura que nos
            "selou, e deu o penhor do Espírito em nossos corações". O
            Espírito Santo dentro de nós é a garantia viva de que
            todas as tuas promessas futuras são reais. Descanso hoje
            nessa garantia. Amém.`),
        },
        meditation: {
          prompt: t(`"Penhor" é a primeira parcela que garante o
            pagamento completo — o Espírito hoje é a amostra real da
            herança eterna.`),
          questions: [
            'Em que momento recente você sentiu a consolação do Espírito como garantia da presença de Deus?',
            'Como lembrar que você foi "selado" por Deus traz segurança diante das dúvidas?',
            'De que maneira você pode honrar a presença do Espírito hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Descobriram o Telhado',
      text: t(`Senhor, diante da multidão impedindo acesso, os
        amigos do paralítico "descobriram o telhado... e baixaram o
        leito." Criatividade e determinação a serviço de trazer
        alguém até ti, mesmo diante de obstáculos reais. Que eu tenha
        essa mesma disposição de remover barreiras por quem precisa
        de ti. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus vê "a fé deles" — no plural, dos amigos, não
        apenas do paralítico — sugerindo que às vezes somos levados
        até Cristo pela fé determinada de outros, não apenas pela
        nossa própria.`),
      questions: [
        'Por quem você poderia "abrir um telhado" — agir com criatividade determinada — para trazê-lo até Jesus?',
        'Você já foi carregado até Deus pela fé de amigos, mesmo quando sua própria fé estava fraca?',
        'Que obstáculo real você precisaria superar criativamente para ajudar alguém a se aproximar de Cristo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Vendo Jesus a Fé Deles',
          text: t(`Senhor Jesus, em Marcos 2:5 não olhaste apenas para a
            incapacidade do paralítico, mas "vendo a fé deles" — dos
            amigos que o carregaram. Que a minha fé nunca seja
            individualista, mas capaz de carregar quem já não tem
            forças para andar sozinho. Amém.`),
        },
        meditation: {
          prompt: t(`A fé comunitária tem peso diante de Jesus: podemos
            interceder e carregar uns aos outros até a presença dele.`),
          questions: [
            'Quem está cansado espiritualmente e precisa ser carregado pela sua oração hoje?',
            'Você tem permitido que outros também carreguem você quando suas forças faltam?',
            'Que atitude prática de amizade cristã você pode ter esta semana?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Filho, Perdoados São os Teus Pecados',
      text: t(`Senhor Jesus, antes de curar o corpo do paralítico,
        primeiro disseste: "filho, perdoados são os teus pecados."
        Priorizaste a cura mais profunda antes da mais visível. Que
        eu busque, na minha própria vida, a cura interior tanto
        quanto busco alívio das dificuldades externas. Amém.`),
    },
    meditation: {
      prompt: t(`Jesus aborda primeiro uma necessidade invisível
        (perdão) antes da necessidade visível e óbvia (paralisia) —
        uma ordem de prioridades que desafia nossa tendência de
        buscar alívio apenas do que é externamente visível.`),
      questions: [
        'Você tende a buscar mais alívio de dificuldades visíveis ou cura de feridas interiores menos óbvias?',
        'Que "perdão" você precisa receber hoje antes mesmo de resolver problemas externos mais visíveis?',
        'Como a ordem de prioridades de Jesus aqui desafia sua própria forma de buscar ajuda?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Levanta-te, Toma o Teu Leito, e Vai',
          text: t(`Senhor Jesus, em Marcos 2:11 ordenaste ao homem
            perdoado: "Levanta-te, toma o teu leito, e vai para tua
            casa." O perdão nos devolve a dignidade de ficar de pé e
            voltar para a vida. Que eu caminhe hoje na liberdade de
            quem foi levantado por ti. Amém.`),
        },
        meditation: {
          prompt: t(`A cura de Jesus é integral: ele perdoa a culpa e
            devolve o movimento para que o homem volte para casa
            transformado.`),
          questions: [
            'Onde você tem permanecido deitado na culpa quando Jesus já te mandou levantar?',
            'O que significa voltar "para sua casa" hoje levando o testemunho da graça?',
            'Como você pode encorajar alguém a se levantar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Nunca Vimos Coisa Semelhante',
      text: t(`Senhor, encerramos esta semana com a reação da
        multidão: "todos pasmavam e glorificavam a Deus, dizendo:
        Nunca vimos coisa semelhante." Diante de uma obra genuína de
        Deus, a resposta apropriada é assombro que glorifica, não
        apenas curiosidade. Que minha própria reação às tuas obras
        seja sempre de glorificação genuína. Amém.`),
    },
    meditation: {
      prompt: t(`A resposta da multidão une assombro genuíno
        ("pasmavam") com direcionamento correto de glória ("a Deus")
        — reconhecimento que não fica apenas na admiração da cena, mas
        aponta para sua fonte real.`),
      questions: [
        'Esta semana — da promessa de coisas novas ao perdão que precede a cura — o que te ensinou sobre a ordem das prioridades de Deus?',
        'Sua reação a obras genuínas de Deus tende mais para curiosidade passageira ou glorificação genuína que aponta para ele?',
        'O que você quer levar desta semana para continuar reconhecendo, com assombro apropriado, o que Deus continua fazendo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Filho do Homem Tem Poder para Perdoar Pecados',
          text: t(`Senhor Jesus, ao encerrar esta semana, guardo a
            certeza de Marcos 2:10: "o Filho do homem tem na terra
            poder para perdoar pecados". Entro na semana da
            Transfiguração descansando no teu poder que perdoa, cura e
            renova todas as coisas. Amém.`),
        },
        meditation: {
          prompt: t(`A autoridade de Jesus para perdoar pecados na terra
            é o alicerce da nossa paz diante de Deus.`),
          questions: [
            'Que culpa ou peso você precisa deixar aos pés de Jesus antes da próxima semana?',
            'Como a certeza do perdão renova sua alegria de servir?',
            'Com que expectativa você entra na semana da Transfiguração?',
          ],
        },
      },
    },
  },
];

// Domingo da Transfiguração — 2 Reis 2:1-12 · Salmo 50:1-6 · 2 Coríntios 4:3-6 · Marcos 9:2-9
export const transfigurationWeek: DevotionalSlot[] = [
  {
    prayer: {
      title: 'Vive o Senhor, e Vive a Tua Alma, Que Não Te Deixarei',
      text: t(`Senhor, três vezes Elias disse a Eliseu para ficar
        para trás, e três vezes Eliseu respondeu: "vive o Senhor, e
        vive a tua alma, que não te deixarei." Perseverança
        inabalável, mesmo sem saber exatamente o que viria. Ensina-me
        essa mesma lealdade discipular. Amém.`),
    },
    meditation: {
      prompt: t(`A repetição — três recusas de Elias, três respostas
        idênticas de Eliseu — enfatiza determinação inabalável, mesmo
        sem saber que estava prestes a testemunhar algo
        extraordinário.`),
      questions: [
        'Você já perseverou em seguir alguém ou algo, mesmo sem entender completamente para onde estava indo?',
        'O que sustenta esse tipo de lealdade quando o caminho não está claro?',
        'Que "não te deixarei" você precisa dizer hoje — a Deus, a um compromisso, a uma pessoa?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Se Me Vires Quando For Tomado de Ti',
          text: t(`Senhor, em 2 Reis 2:10 Elias diz a Eliseu: "se me
            vires quando for tomado de ti, assim se te fará". A
            herança espiritual exige olhos atentos até o último
            instante, sem se distrair no meio do caminho. Mantém meu
            olhar fixo em ti hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A condição dada a Eliseu ("se me vires") premia a
            vigilância perseverante até o momento da transição.`),
          questions: [
            'Onde a distração tem roubado sua atenção espiritual nesta semana?',
            'O que significa manter os olhos fixos em Cristo hoje?',
            'Que compromisso você quer sustentar até o fim?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Dobrada Porção do Teu Espírito',
      text: t(`Senhor, quando perguntado o que desejava antes da
        partida de Elias, Eliseu pediu: "dobrada porção de teu
        espírito." O maior desejo dele era continuar a obra espiritual
        que havia testemunhado. Examina meus próprios desejos mais
        profundos — voltados para o que realmente importa? Amém.`),
    },
    meditation: {
      prompt: t(`Elias chama o pedido de "coisa difícil" — exigia que
        Eliseu genuinamente testemunhasse o momento da partida, uma
        condição que não estava sob seu controle.`),
      questions: [
        'Se pudesse pedir uma única coisa espiritual hoje, o que seria — e o que isso revela sobre suas prioridades reais?',
        'Você busca continuar o legado espiritual de quem te formou na fé?',
        'O que significa um pedido "difícil" que exige presença genuína, não apenas desejo passivo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'O Deus Poderoso, o Senhor, Falou',
          text: t(`Senhor, o Salmo 50:1 abre com majestade: "O Deus
            poderoso, o Senhor, falou, e chamou a terra desde o
            nascimento do sol até ao seu ocaso." Tua voz não fica
            presa a um canto pequeno; ela convoca toda a criação.
            Inclino hoje o meu coração para ouvir a tua voz. Amém.`),
        },
        meditation: {
          prompt: t(`O Salmo 50 apresenta Deus falando com soberania
            universal — antes da Quaresma, somos lembrados de quem é o
            Senhor que nos chama.`),
          questions: [
            'Como a grandeza de Deus no Salmo 50 muda o tom das suas orações hoje?',
            'Em que área da sua vida você precisa ouvir o chamado de Deus?',
            'Que louvor você quer oferecer ao Deus poderoso hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Um Carro de Fogo os Separou',
      text: t(`Senhor, "um carro de fogo, com cavalos de fogo, os
        separou um do outro; e Elias subiu ao céu num redemoinho."
        Uma despedida dramática e definitiva, marcando transição de
        liderança espiritual. Ajuda-me a aceitar minhas próprias
        transições, mesmo quando são súbitas e dolorosas. Amém.`),
    },
    meditation: {
      prompt: t(`A separação é abrupta e visualmente dramática — um
        momento de transição que Eliseu não controlava, mas que
        exigia dele resposta imediata (rasgar as vestes, tomar a
        capa) para seguir em frente.`),
      questions: [
        'Que transição abrupta em sua vida você ainda está processando ou resistindo aceitar completamente?',
        'Como Eliseu respondeu praticamente (tomando a capa de Elias) depois da perda súbita — o que isso ensina sobre continuar mesmo em luto?',
        'O que significaria "pegar a capa" — continuar o trabalho — depois de uma perda ou transição significativa em sua vida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'De Sião, Perfeição de Formosura, Resplandeceu Deus',
          text: t(`Senhor, o Salmo 50:2 canta: "Desde Sião, perfeição de
            formosura, resplandeceu Deus." A tua santidade não é fria;
            ela é beleza que ilumina tudo ao redor. Faz resplandecer a
            tua beleza na minha alma hoje. Amém.`),
        },
        meditation: {
          prompt: t(`A glória de Deus é descrita como "perfeição de
            formosura" — a beleza divina atrai o coração para a
            adoração.`),
          questions: [
            'Onde você tem percebido a beleza de Deus na criação ou na sua semana?',
            'Como contemplar a beleza de Deus acalma a pressa do seu dia?',
            'Que momento de admiração você pode reservar hoje?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'O Deus Deste Século Cegou os Entendimentos',
      text: t(`Senhor, Paulo explica por que alguns não veem a
        glória do evangelho: "o deus deste século cegou os
        entendimentos dos incrédulos, para que lhes não resplandeça a
        luz." Há forças reais de cegueira espiritual operando. Abre
        meus próprios olhos, e os de quem oro, para essa luz. Amém.`),
    },
    meditation: {
      prompt: t(`Paulo reconhece resistência espiritual real e ativa
        contra o evangelho — não apenas indiferença neutra, mas
        cegueira ativamente imposta, o que explica por que argumentos
        puramente racionais nem sempre bastam.`),
      questions: [
        'Você já orou especificamente pela remoção de "cegueira espiritual" em alguém, não apenas por melhor argumentação?',
        'Como reconhecer essa dimensão espiritual da resistência muda sua abordagem ao testemunhar a alguém resistente?',
        'Que "cegueira" você reconhece ainda em sua própria compreensão que precisa ser removida?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Deus Disse Que das Trevas Resplandecesse a Luz',
          text: t(`Senhor, em 2 Coríntios 4:6 Paulo compara a conversão
            à própria criação: "Porque Deus, que disse que das trevas
            resplandecesse a luz, é quem resplandeceu em nossos
            corações." A luz que brilha em mim não é mérito meu; é
            obra criadora tua. Brilha hoje através de mim. Amém.`),
        },
        meditation: {
          prompt: t(`O mesmo Deus que criou a luz em Gênesis 1 acende
            a luz do conhecimento de Cristo no coração humano.`),
          questions: [
            'Como lembrar que sua fé é obra criadora de Deus traz humildade?',
            'Onde você precisa que a luz de Cristo brilhe com mais clareza hoje?',
            'Quem precisa ver esse reflexo de luz através de você?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Foi Transfigurado Diante Deles',
      text: t(`Senhor Jesus, "foi transfigurado diante deles; as
        suas vestes tornaram-se resplandecentes." Por um momento, a
        glória divina, normalmente velada, tornou-se visível a três
        discípulos. Que eu confie que essa mesma glória, ainda que
        velada, está sempre presente em ti. Amém.`),
    },
    meditation: {
      prompt: t(`A Transfiguração revela algo que sempre foi
        verdadeiro sobre Jesus — não transformação criando algo novo,
        mas revelação momentânea da glória que sua humanidade
        normalmente velava.`),
      questions: [
        'Como a ideia de glória "sempre presente, mas normalmente velada" muda sua percepção da presença comum de Jesus?',
        'Você já teve um momento de clareza súbita sobre algo que sempre foi verdade, mas que não conseguia ver antes?',
        'O que significaria viver com maior consciência dessa glória velada em cada encontro comum com Cristo?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Tomou Consigo a Pedro, Tiago e João',
          text: t(`Senhor Jesus, em Marcos 9:2 "tomou consigo a Pedro, e
            a Tiago, e a João, e os levou sós, em particular, a um
            alto monte". Tu ainda chamas os teus discípulos para
            momentos reservados contigo antes das batalhas no vale.
            Leva-me hoje para um lugar de comunhão particular contigo.
            Amém.`),
        },
        meditation: {
          prompt: t(`Antes da descida para a cruz, Jesus separa um
            tempo exclusivo no alto do monte com os discípulos.`),
          questions: [
            'Você tem reservado momentos "em particular" com Jesus longe do barulho?',
            'O que precisa ser deixado na base do monte para subir em oração hoje?',
            'Como a comunhão com Cristo prepara você para os desafios da Quaresma?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'Não Sabia o Que Havia de Dizer',
      text: t(`Senhor, diante da visão, Pedro "não sabia o que havia
        de dizer, porque ficaram atemorizados." Nem toda experiência
        espiritual intensa vem com clareza imediata de resposta —
        às vezes o assombro genuíno precede a compreensão. Aceita
        meus próprios momentos de silêncio confuso diante de ti. Amém.`),
    },
    meditation: {
      prompt: t(`Marcos preserva honestamente a confusão de Pedro —
        não edita a cena para parecer mais composta — um retrato
        realista de como experiências genuínas do sagrado podem
        deixar até discípulos próximos temporariamente sem palavras.`),
      questions: [
        'Você já teve um momento diante de Deus onde simplesmente "não sabia o que dizer"?',
        'Como essa honestidade sobre confusão e temor legítimos te dá permissão para suas próprias experiências não resolvidas?',
        'O que significaria aceitar esse tipo de silêncio confuso como parte válida da experiência espiritual, não fracasso?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Não Viram Mais Ninguém, Senão Só a Jesus',
          text: t(`Senhor Jesus, em Marcos 9:8, quando olharam ao redor,
            "não viram mais ninguém consigo, senão só a Jesus". Toda a
            história e toda a lei apontam para ti e descansam em ti.
            Que nenhuma distração ocupe o lugar que pertence somente a
            ti. Amém.`),
        },
        meditation: {
          prompt: t(`Quando a nuvem passa, fica apenas Jesus — o
            centro suficiente de toda a nossa fé.`),
          questions: [
            'O que tem disputado o centro da sua atenção espiritual ultimamente?',
            'Como seria viver hoje olhando "senão só a Jesus"?',
            'Que paz nasce quando tudo se resume a caminhar com ele?',
          ],
        },
      },
    },
  },
  {
    prayer: {
      title: 'A Este Ouvi',
      text: t(`Senhor, encerramos esta semana entre a Epifania e a
        Quaresma com a instrução final da nuvem: "este é o meu Filho
        amado; a ele ouvi." Não Moisés, não Elias — só Jesus continua
        merecendo atenção definitiva. Que toda a minha jornada de fé
        se resolva, no fim, em ouvir só a ti. Amém.`),
    },
    meditation: {
      prompt: t(`A instrução final da nuvem é simples e definitiva —
        "a ele ouvi" — resolvendo qualquer tentação de tratar Moisés,
        Elias e Jesus como iguais; só Jesus permanece como voz final
        de autoridade.`),
      questions: [
        'Esta temporada da Epifania inteira — do Batismo à Transfiguração — o que revelou sobre quem Jesus realmente é?',
        'Existem outras "vozes" importantes que você às vezes trata com autoridade igual à de Cristo?',
        'Como você quer entrar na Quaresma que se aproxima, carregando essa instrução simples: "a ele ouvi"?',
      ],
    },
    occurrences: {
      2: {
        prayer: {
          title: 'Até Que o Filho do Homem Ressuscitasse',
          text: t(`Senhor Jesus, ao descer do monte em Marcos 9:9,
            ordenaste silêncio "até que o Filho do homem ressuscitasse
            dentre os mortos". A glória da Transfiguração só se
            completa passando pela cruz e pela ressurreição.
            Acompanha-me na Quaresma que começa. Amém.`),
        },
        meditation: {
          prompt: t(`Marcos 9:9 liga a glória do monte à cruz e à
            ressurreição — preparando os discípulos para a jornada
            quaresmal.`),
          questions: [
            'Como a luz da Transfiguração fortalece sua fé para atravessar a Quaresma?',
            'O que você quer levar desta estação da Epifania para os próximos 40 dias?',
            'Com que oração de entrega você se prepara para a Quarta-feira de Cinzas?',
          ],
        },
      },
    },
  },
];

const epiphanyB: Record<number, DevotionalSlot[]> = {
  2: week2,
  3: week3,
  4: week4,
  5: week5,
  6: week6,
  7: week7,
  8: week8,
};

export default epiphanyB;
