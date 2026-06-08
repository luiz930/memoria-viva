import type { TimelineEvent } from "@/types/memorial";

export const timelineCategoryLabels: Record<TimelineEvent["category"], string> = {
  ascensao_nazista: "Ascensao nazista",
  persecucao: "Perseguicao",
  guerra: "Guerra",
  guetos: "Guetos",
  campos: "Campos",
  resistencia: "Resistencia",
  exterminio: "Exterminio",
  libertacao: "Libertacao",
  julgamento: "Julgamento",
  fim_da_guerra: "Fim da guerra"
};

const ushmmHitler = "https://encyclopedia.ushmm.org/content/en/article/adolf-hitler-key-dates";
const ushmmNaziParty = "https://encyclopedia.ushmm.org/narrative/61038/en";
const ushmmReichstag = "https://encyclopedia.ushmm.org/content/en/article/the-reichstag-fire";
const britannicaThirdReich = "https://www.britannica.com/place/Third-Reich/The-Enabling-Act-and-the-Nazi-revolution";
const ushmmBookBurning = "https://encyclopedia.ushmm.org/content/en/article/book-burning";
const ushmmNuremberg = "https://encyclopedia.ushmm.org/content/en/article/the-nuremberg-race-laws";
const ushmmKristallnacht = "https://encyclopedia.ushmm.org/content/en/article/kristallnacht";
const ushmmWarEurope = "https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-europe";
const ushmmGhettos = "https://encyclopedia.ushmm.org/content/en/article/ghettos";
const ushmmWarsaw = "https://encyclopedia.ushmm.org/content/en/article/warsaw";
const ushmmImplementation = "https://encyclopedia.ushmm.org/content/en/question/how-did-the-nazis-and-their-collaborators-implement-the-holocaust";
const ushmmBabiYar = "https://encyclopedia.ushmm.org/content/en/article/kiev-and-babi-yar";
const ushmmChelmno = "https://encyclopedia.ushmm.org/content/en/article/chelmno";
const ushmmWannsee = "https://encyclopedia.ushmm.org/content/en/article/the-wannsee-conference-and-the-final-solution";
const ushmmWarsawUprising = "https://encyclopedia.ushmm.org/narrative/3636/en";
const ushmmDeathMarchAuschwitz = "https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1942-1945/death-march-from-auschwitz";
const ushmmLiberation = "https://encyclopedia.ushmm.org/content/en/article/liberation-of-nazi-camps";
const iwmDday = "https://www.iwm.org.uk/history/d-day-explained";
const iwmBattleBritain = "https://www.iwm.org.uk/history/battle-of-britain-80";
const iwmVEDay = "https://www.iwm.org.uk/history/what-you-need-to-know-about-ve-day";
const ww2PearlHarbor = "https://www.nationalww2museum.org/war/topics/pearl-harbor-december-7-1941";
const britannicaWWII = "https://www.britannica.com/event/World-War-II";
const nationalArmyElAlamein = "https://www.nam.ac.uk/explore/battle-alamein";
const yadVashemAuschwitz = "https://www.yadvashem.org/holocaust/about/final-solution/auschwitz.html";

function event(input: TimelineEvent): TimelineEvent {
  return input;
}

export const timelineEvents: TimelineEvent[] = [
  event({
    id: "1933-hitler-chancellor",
    year: 1933,
    date: "30 de janeiro de 1933",
    title: "Hitler e nomeado chanceler da Alemanha",
    description: "A nomeacao de Adolf Hitler abre caminho para a desmontagem da democracia alema.",
    details:
      "Hitler chega ao cargo de chanceler por meio de uma coalizao conservadora. Nos meses seguintes, o regime usa crise politica, violencia e decretos para concentrar poder.",
    context: "O evento marca o inicio institucional da ditadura nazista e da perseguicao organizada pelo Estado.",
    category: "ascensao_nazista",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmHitler,
    status: "Registro verificado",
    featured: true
  }),
  event({
    id: "1933-reichstag-fire",
    year: 1933,
    date: "27 de fevereiro de 1933",
    title: "Incendio do Reichstag",
    description: "O incendio do parlamento alemao e usado pelos nazistas para ampliar poderes de emergencia.",
    details:
      "O regime explorou o incendio para justificar repressao contra opositores politicos, suspensao de liberdades civis e prisao de adversarios.",
    context: "A crise acelerou a destruicao das garantias democraticas da Republica de Weimar.",
    category: "ascensao_nazista",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmReichstag,
    status: "Registro verificado"
  }),
  event({
    id: "1933-enabling-act",
    year: 1933,
    date: "23 de marco de 1933",
    title: "Lei de Plenos Poderes",
    description: "A lei permite ao governo nazista legislar sem controle parlamentar efetivo.",
    details:
      "A Lei de Plenos Poderes criou a base legal da ditadura, permitindo que Hitler e seu gabinete emitissem leis sem o Parlamento.",
    context: "Foi um ponto decisivo na transformacao do Estado alemao em regime totalitario.",
    category: "ascensao_nazista",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaThirdReich,
    relatedSources: [{ name: "USHMM - Nazi Party", url: ushmmNaziParty }],
    status: "Registro verificado"
  }),
  event({
    id: "1933-boycott-jewish-businesses",
    year: 1933,
    date: "1 de abril de 1933",
    title: "Boicote a lojas judaicas",
    description: "O regime organiza uma acao nacional contra negocios e profissionais judeus.",
    details:
      "O boicote foi uma das primeiras medidas publicas de exclusao antissemita, anunciando a normalizacao da discriminacao pelo Estado.",
    context: "A acao ajudou a transformar preconceito em politica governamental.",
    category: "persecucao",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmImplementation,
    status: "Registro verificado"
  }),
  event({
    id: "1933-civil-service-law",
    year: 1933,
    date: "7 de abril de 1933",
    title: "Lei para a Restauracao do Servico Publico Profissional",
    description: "A lei exclui judeus e opositores politicos de cargos publicos.",
    details:
      "A medida removeu servidores considerados indesejaveis pelo regime e aprofundou a segregacao no Estado alemao.",
    context: "Foi parte da nazificacao das instituicoes publicas.",
    category: "persecucao",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmNaziParty,
    status: "Registro verificado"
  }),
  event({
    id: "1933-book-burning",
    year: 1933,
    date: "10 de maio de 1933",
    title: "Queima de livros pelos nazistas",
    description: "Obras vistas como contrarias a ideologia nazista sao queimadas em atos publicos.",
    details:
      "Estudantes, professores e autoridades participaram de queimadas de livros que simbolizavam censura, intolerancia e controle cultural.",
    context: "A violencia cultural acompanhou a repressao politica e racial.",
    category: "ascensao_nazista",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmBookBurning,
    status: "Registro verificado"
  }),
  event({
    id: "1933-one-party-state",
    year: 1933,
    date: "14 de julho de 1933",
    title: "Partido Nazista torna-se o unico partido legal",
    description: "A Alemanha passa formalmente a ser um Estado de partido unico.",
    details:
      "A proibicao de outros partidos eliminou a competicao politica e consolidou a ditadura nazista.",
    context: "O pluralismo democratico foi substituido por obediencia ao partido-Estado.",
    category: "ascensao_nazista",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaThirdReich,
    status: "Registro verificado"
  }),
  event({
    id: "1934-night-long-knives",
    year: 1934,
    date: "30 de junho a 2 de julho de 1934",
    title: "Noite das Facas Longas",
    description: "Hitler ordena uma purga violenta contra liderancas e rivais politicos.",
    details:
      "A purga eliminou opositores reais e percebidos, reforcando a autoridade pessoal de Hitler e o apoio das Forcas Armadas.",
    context: "O episodio demonstrou que o regime usaria assassinato politico como instrumento de poder.",
    category: "ascensao_nazista",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaThirdReich,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1934-hindenburg-death",
    year: 1934,
    date: "2 de agosto de 1934",
    title: "Morte de Hindenburg e poder total de Hitler",
    description: "Hitler acumula os cargos de chefe de governo e chefe de Estado.",
    details:
      "Com a morte do presidente Paul von Hindenburg, Hitler combina funcoes e fortalece o culto ao lider.",
    context: "A concentracao de cargos encerrou mais uma barreira institucional ao poder nazista.",
    category: "ascensao_nazista",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmHitler,
    status: "Registro verificado"
  }),
  event({
    id: "1935-nuremberg-laws",
    year: 1935,
    date: "15 de setembro de 1935",
    title: "Leis de Nuremberg",
    description: "Leis raciais retiram direitos civis de judeus alemaes e institucionalizam o antissemitismo.",
    details:
      "As leis definiram cidadania por criterios raciais e proibiram relacoes classificadas pelo regime como mistas.",
    context: "Elas deram forma juridica a exclusao que precedeu deportacoes e assassinatos em massa.",
    category: "persecucao",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmNuremberg,
    status: "Registro verificado",
    featured: true
  }),
  event({
    id: "1936-rhineland",
    year: 1936,
    date: "7 de marco de 1936",
    title: "Remilitarizacao da Renania",
    description: "A Alemanha envia tropas a Renania, violando acordos do pos-Primeira Guerra.",
    details:
      "A remilitarizacao fortaleceu a posicao interna de Hitler e testou a resposta das potencias europeias.",
    context: "O episodio marcou uma etapa da politica expansionista que levaria a guerra.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1936-berlin-olympics",
    year: 1936,
    date: "Agosto de 1936",
    title: "Jogos Olimpicos de Berlim",
    description: "O regime usa os Jogos para projetar imagem de normalidade e poder.",
    details:
      "Durante o evento, a Alemanha nazista buscou reduzir sinais publicos de violencia e propaganda antissemita para visitantes estrangeiros.",
    context: "Os Jogos revelam como propaganda internacional podia mascarar repressao interna.",
    category: "ascensao_nazista",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: "https://encyclopedia.ushmm.org/content/en/article/the-nazi-olympics-berlin-1936",
    status: "Registro verificado"
  }),
  event({
    id: "1938-anschluss",
    year: 1938,
    date: "12 de marco de 1938",
    title: "Anschluss: anexacao da Austria",
    description: "A Alemanha nazista incorpora a Austria ao Reich.",
    details:
      "A anexacao ampliou o territorio sob controle nazista e levou rapidamente a persecucao de judeus austríacos.",
    context: "O expansionismo territorial andou junto com a expansao das politicas raciais.",
    category: "guerra",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmWarEurope,
    status: "Registro verificado"
  }),
  event({
    id: "1938-munich-agreement",
    year: 1938,
    date: "29 a 30 de setembro de 1938",
    title: "Acordo de Munique",
    description: "Potencias europeias cedem a Alemanha a regiao dos Sudetos.",
    details:
      "O acordo buscou evitar a guerra, mas fortaleceu a politica expansionista de Hitler e enfraqueceu a Tchecoslovaquia.",
    context: "A politica de apaziguamento fracassou em conter a agressao nazista.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1938-kristallnacht",
    year: 1938,
    date: "9 a 10 de novembro de 1938",
    title: "Noite dos Cristais",
    description: "Violencia coordenada atinge judeus, sinagogas, lojas e residencias.",
    details:
      "O pogrom marcou uma escalada aberta da violencia antissemita. Milhares foram presos e comunidades judaicas foram aterrorizadas.",
    context: "O evento mostrou que a perseguicao havia passado para violencia publica organizada.",
    category: "persecucao",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmKristallnacht,
    status: "Registro verificado",
    sensitive: true,
    featured: true
  }),
  event({
    id: "1939-czechoslovakia",
    year: 1939,
    date: "15 de marco de 1939",
    title: "Ocupacao da Tchecoslovaquia",
    description: "A Alemanha ocupa territorios tchecos e rompe novas promessas diplomaticas.",
    details:
      "A ocupacao confirmou que as ambicoes nazistas iam alem de reivindicacoes territoriais limitadas.",
    context: "A crise aumentou a percepcao de que uma guerra europeia era iminente.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1939-poland-invasion",
    year: 1939,
    date: "1 de setembro de 1939",
    title: "Invasao da Polonia",
    description: "A invasao alema da Polonia inicia a Segunda Guerra Mundial na Europa.",
    details:
      "A campanha militar foi acompanhada por ocupacao brutal, perseguição de civis e politicas raciais em territorio polones.",
    context: "A guerra ampliou drasticamente o alcance da violencia nazista.",
    category: "guerra",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmWarEurope,
    status: "Registro verificado",
    featured: true
  }),
  event({
    id: "1939-britain-france-war",
    year: 1939,
    date: "3 de setembro de 1939",
    title: "Reino Unido e Franca declaram guerra",
    description: "A invasao da Polonia leva Reino Unido e Franca a declarar guerra contra a Alemanha.",
    details:
      "A decisao transformou a agressao contra a Polonia em uma guerra europeia mais ampla.",
    context: "O conflito passaria a envolver frentes militares e civis em escala global.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1939-ghettos-begin",
    year: 1939,
    date: "Outubro de 1939",
    title: "Inicio da criacao de guetos na Polonia ocupada",
    description: "Autoridades alemas comecam a isolar judeus em guetos sob ocupacao.",
    details:
      "O primeiro ghetto em territorio polones ocupado foi estabelecido em Piotrkow Trybunalski. A politica se expandiria para grandes cidades.",
    context: "Os guetos concentraram pessoas sob fome, confinamento e violencia, preparando deportacoes posteriores.",
    category: "guetos",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmGhettos,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1940-denmark-norway",
    year: 1940,
    date: "Abril de 1940",
    title: "Invasao da Dinamarca e Noruega",
    description: "A Alemanha amplia a guerra no norte da Europa.",
    details:
      "A ofensiva buscava vantagens estrategicas e controle de rotas no Atlantico Norte.",
    context: "A expansao militar reforcou o dominio alemao no continente.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1940-western-europe",
    year: 1940,
    date: "Maio de 1940",
    title: "Invasao da Belgica, Holanda, Luxemburgo e Franca",
    description: "A Alemanha lanca ofensiva contra a Europa Ocidental.",
    details:
      "A campanha derrotou rapidamente varios paises e levou a ocupacao de grandes areas da Europa Ocidental.",
    context: "Milhoes de pessoas passaram a viver sob dominio nazista ou regimes colaboradores.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1940-paris-occupied",
    year: 1940,
    date: "14 de junho de 1940",
    title: "Paris e ocupada",
    description: "Tropas alemas entram em Paris durante a derrota francesa.",
    details:
      "A ocupacao de Paris simbolizou a queda militar da Franca e inaugurou anos de ocupacao e colaboracionismo.",
    context: "A vida judaica e politica na Franca seria afetada por perseguicoes e deportacoes.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1940-battle-britain",
    year: 1940,
    date: "10 de julho de 1940",
    title: "Inicio da Batalha da Gra-Bretanha",
    description: "A campanha aerea alema contra o Reino Unido encontra resistencia britanica.",
    details:
      "A Batalha da Gra-Bretanha foi uma campanha aerea decisiva no verao e outono de 1940.",
    context: "A resistencia britanica impediu a superioridade aerea necessaria para uma invasao alema.",
    category: "guerra",
    sourceName: "Imperial War Museums",
    sourceUrl: iwmBattleBritain,
    status: "Registro verificado"
  }),
  event({
    id: "1940-warsaw-ghetto-sealed",
    year: 1940,
    date: "Novembro de 1940",
    title: "Gueto de Varsovia e fechado",
    description: "O maior gueto da Polonia ocupada e isolado por muros e vigilancia.",
    details:
      "Mais de 400 mil judeus foram confinados em area extremamente pequena, sob fome, doencas e repressao.",
    context: "O gueto se tornaria centro de sofrimento, resistencia e deportacoes.",
    category: "guetos",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmWarsaw,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1941-barbarossa",
    year: 1941,
    date: "22 de junho de 1941",
    title: "Operacao Barbarossa",
    description: "A Alemanha invade a Uniao Sovietica, abrindo uma frente de guerra imensa.",
    details:
      "A invasao foi acompanhada por violencia ideologica, execucoes em massa e perseguicao de judeus, Roma, prisioneiros sovieticos e civis.",
    context: "No leste europeu, a guerra assumiu carater de aniquilacao.",
    category: "guerra",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmWarEurope,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1941-babi-yar",
    year: 1941,
    date: "Setembro de 1941",
    title: "Massacre de Babi Yar",
    description: "Forcas alemas e auxiliares assassinam dezenas de milhares de judeus perto de Kiev.",
    details:
      "Babi Yar tornou-se um dos maiores massacres por fuzilamento da Segunda Guerra Mundial e simbolo da Shoah por balas.",
    context: "O assassinato em massa no leste precedeu e acompanhou o sistema de centros de extermínio.",
    category: "exterminio",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmBabiYar,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1941-pearl-harbor",
    year: 1941,
    date: "7 de dezembro de 1941",
    title: "Ataque a Pearl Harbor",
    description: "O ataque japones leva os Estados Unidos a entrar diretamente na guerra.",
    details:
      "O ataque a base naval norte-americana no Havai ampliou a guerra para o Pacifico e acelerou a entrada dos EUA no conflito.",
    context: "A guerra tornou-se plenamente global.",
    category: "guerra",
    sourceName: "The National WWII Museum",
    sourceUrl: ww2PearlHarbor,
    status: "Registro verificado"
  }),
  event({
    id: "1941-germany-declares-us",
    year: 1941,
    date: "11 de dezembro de 1941",
    title: "Alemanha declara guerra aos Estados Unidos",
    description: "A declaracao consolida a entrada norte-americana na guerra europeia.",
    details:
      "Dias apos Pearl Harbor, Alemanha e Italia declararam guerra aos Estados Unidos, ampliando a coalizao Aliada.",
    context: "A capacidade industrial e militar dos EUA se tornaria decisiva.",
    category: "guerra",
    sourceName: "National Museum of American History",
    sourceUrl: "https://www.americanhistory.si.edu/explore/exhibitions/price-of-freedom/online/world-war-ii/america-enters-war",
    status: "Registro verificado"
  }),
  event({
    id: "1941-chelmno",
    year: 1941,
    date: "Dezembro de 1941",
    title: "Inicio dos assassinatos em massa em Chelmno",
    description: "Chelmno passa a operar como centro de assassinato por gas.",
    details:
      "Chelmno foi o primeiro centro estacionario onde nazistas usaram gas venenoso para assassinar judeus em massa.",
    context: "O local marcou uma etapa na industrializacao do genocidio.",
    category: "exterminio",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmChelmno,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1942-wannsee",
    year: 1942,
    date: "20 de janeiro de 1942",
    title: "Conferencia de Wannsee",
    description: "Autoridades nazistas coordenam a implementacao da chamada Solucao Final.",
    details:
      "A reuniao em Wannsee articulou administrativamente deportacoes e assassinatos em escala continental.",
    context: "Ela nao iniciou o genocidio, mas coordenou mecanismos burocraticos ja em andamento.",
    category: "exterminio",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmWannsee,
    status: "Registro verificado",
    sensitive: true,
    featured: true
  }),
  event({
    id: "1942-deportations",
    year: 1942,
    date: "Marco de 1942",
    title: "Deportacoes em massa para campos de exterminio",
    description: "Deportacoes de judeus para centros de assassinato se intensificam.",
    details:
      "Trens e sistemas administrativos passam a sustentar deportacoes em larga escala para centros de extermínio na Polonia ocupada.",
    context: "A deportacao transformou comunidades inteiras em alvo de assassinato sistematico.",
    category: "exterminio",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmImplementation,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1942-warsaw-deportation",
    year: 1942,
    date: "Julho de 1942",
    title: "Grande deportacao do Gueto de Varsovia",
    description: "Centenas de milhares de judeus do gueto sao deportados, sobretudo para Treblinka.",
    details:
      "A deportacao reduziu drasticamente a populacao do gueto e antecedeu a resistencia armada de 1943.",
    context: "O evento evidencia a ligacao entre guetos, deportacoes e centros de extermínio.",
    category: "guetos",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmWarsaw,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1942-el-alamein",
    year: 1942,
    date: "23 de outubro de 1942",
    title: "Segunda Batalha de El Alamein",
    description: "A batalha torna-se ponto de virada na campanha do Norte da Africa.",
    details:
      "As forcas Aliadas impedem o avanço do Eixo no Egito e alteram o equilibrio militar na regiao.",
    context: "A campanha norte-africana afetou rotas estrategicas e a posicao do Eixo no Mediterraneo.",
    category: "guerra",
    sourceName: "National Army Museum",
    sourceUrl: nationalArmyElAlamein,
    status: "Registro verificado"
  }),
  event({
    id: "1942-operation-torch",
    year: 1942,
    date: "Novembro de 1942",
    title: "Operacao Torch no Norte da Africa",
    description: "Forcas Aliadas desembarcam no Norte da Africa controlado por Vichy.",
    details:
      "A operacao abriu nova pressao militar contra o Eixo e preparou campanhas posteriores no Mediterraneo.",
    context: "O movimento ajudou a deslocar a iniciativa estrategica para os Aliados.",
    category: "guerra",
    sourceName: "The National WWII Museum",
    sourceUrl: "https://www.nationalww2museum.org/war/articles/operation-torch-allied-invasion-north-africa",
    status: "Registro verificado"
  }),
  event({
    id: "1943-stalingrad",
    year: 1943,
    date: "2 de fevereiro de 1943",
    title: "Rendicao alema em Stalingrado",
    description: "A derrota alema em Stalingrado muda o curso da guerra no leste.",
    details:
      "A rendicao marcou uma das maiores derrotas militares da Alemanha nazista e fortaleceu a ofensiva sovietica.",
    context: "Stalingrado tornou-se simbolo da virada militar contra o Eixo.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1943-warsaw-ghetto-uprising",
    year: 1943,
    date: "19 de abril de 1943",
    title: "Levante do Gueto de Varsovia",
    description: "Combatentes judeus resistem a liquidacao final do gueto.",
    details:
      "O levante foi a maior revolta judaica durante a Segunda Guerra Mundial e inspirou outras formas de resistencia.",
    context: "Mesmo diante de forcas desiguais, a resistencia afirmou dignidade e memoria.",
    category: "resistencia",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmWarsawUprising,
    status: "Registro verificado",
    sensitive: true,
    featured: true
  }),
  event({
    id: "1943-kursk",
    year: 1943,
    date: "5 de julho de 1943",
    title: "Batalha de Kursk",
    description: "Grande batalha no front oriental confirma a perda de iniciativa alema.",
    details:
      "Kursk envolveu enormes forcas blindadas e consolidou a capacidade sovietica de avancar contra a Alemanha.",
    context: "Depois de Kursk, a Wehrmacht perdeu margem para ofensivas decisivas no leste.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1943-mussolini-falls",
    year: 1943,
    date: "25 de julho de 1943",
    title: "Queda de Mussolini",
    description: "O lider fascista italiano e removido do poder.",
    details:
      "A crise italiana enfraqueceu o Eixo e abriu caminho para mudancas militares e politicas no Mediterraneo.",
    context: "A queda mostrou fissuras entre os aliados da Alemanha nazista.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1943-italy-armistice",
    year: 1943,
    date: "8 de setembro de 1943",
    title: "Italia assina armisticio com os Aliados",
    description: "A Italia deixa formalmente a alianca militar com a Alemanha nazista.",
    details:
      "O armisticio levou a ocupacao alema de partes da Italia e a continuidade da guerra na peninsula.",
    context: "A situacao italiana tornou-se complexa, com guerra, ocupacao e resistencia.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1944-hungary-occupation",
    year: 1944,
    date: "19 de marco de 1944",
    title: "Ocupacao alema da Hungria",
    description: "A Alemanha ocupa a Hungria e acelera a perseguicao aos judeus hungaros.",
    details:
      "A ocupacao criou condicoes para deportacoes em massa, especialmente para Auschwitz-Birkenau.",
    context: "Mesmo perto do fim da guerra, o genocidio continuou com grande intensidade.",
    category: "exterminio",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmImplementation,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1944-d-day",
    year: 1944,
    date: "6 de junho de 1944",
    title: "Dia D: desembarque na Normandia",
    description: "Forcas Aliadas desembarcam na Franca ocupada.",
    details:
      "A invasao da Normandia abriu uma frente ocidental decisiva contra a Alemanha nazista.",
    context: "O Dia D acelerou a libertacao da Europa Ocidental.",
    category: "guerra",
    sourceName: "Imperial War Museums",
    sourceUrl: iwmDday,
    status: "Registro verificado",
    featured: true
  }),
  event({
    id: "1944-hitler-assassination-attempt",
    year: 1944,
    date: "20 de julho de 1944",
    title: "Tentativa de assassinato contra Hitler",
    description: "Oficiais alemaes tentam matar Hitler e derrubar o regime.",
    details:
      "A tentativa fracassou e foi seguida por dura repressao contra conspiradores e suspeitos.",
    context: "O episodio revela tensoes internas tardias contra a lideranca nazista.",
    category: "resistencia",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaThirdReich,
    status: "Registro verificado"
  }),
  event({
    id: "1944-paris-liberated",
    year: 1944,
    date: "Agosto de 1944",
    title: "Libertacao de Paris",
    description: "Paris e libertada apos avancos Aliados e resistencia francesa.",
    details:
      "A libertacao simbolizou o enfraquecimento do dominio alemao na Europa Ocidental.",
    context: "O retorno de Paris ao controle aliado teve enorme impacto politico e moral.",
    category: "libertacao",
    sourceName: "Imperial War Museums",
    sourceUrl: iwmDday,
    status: "Registro verificado"
  }),
  event({
    id: "1944-sonderkommando-revolt",
    year: 1944,
    date: "Outubro de 1944",
    title: "Revolta do Sonderkommando em Auschwitz",
    description: "Prisioneiros forçados no complexo de assassinato organizam uma revolta.",
    details:
      "Membros do Sonderkommando danificaram instalacoes de assassinato em Auschwitz-Birkenau em ato de resistencia extrema.",
    context: "O episodio deve ser lembrado com cuidado, como resistencia em condicoes de violencia radical.",
    category: "resistencia",
    sourceName: "Yad Vashem",
    sourceUrl: yadVashemAuschwitz,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1944-battle-bulge",
    year: 1944,
    date: "16 de dezembro de 1944",
    title: "Batalha das Ardenas",
    description: "A Alemanha lanca sua ultima grande ofensiva no oeste.",
    details:
      "A ofensiva surpreendeu os Aliados, mas acabou esgotando recursos militares alemaes.",
    context: "A derrota alemã nas Ardenas acelerou o colapso militar do Reich.",
    category: "guerra",
    sourceName: "The National WWII Museum",
    sourceUrl: "https://www.nationalww2museum.org/war/articles/battle-of-the-bulge",
    status: "Registro verificado"
  }),
  event({
    id: "1945-auschwitz-death-marches",
    year: 1945,
    date: "17 de janeiro de 1945",
    title: "Evacuacao de Auschwitz e marchas da morte",
    description: "A SS força prisioneiros a marchas brutais diante do avanço sovietico.",
    details:
      "Com tropas sovieticas se aproximando, prisioneiros foram evacuados sob frio, fome e violencia.",
    context: "As marchas da morte prolongaram o sofrimento das vitimas ate os ultimos meses do regime.",
    category: "campos",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmDeathMarchAuschwitz,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1945-auschwitz-liberation",
    year: 1945,
    date: "27 de janeiro de 1945",
    title: "Libertacao de Auschwitz",
    description: "Tropas sovieticas libertam Auschwitz-Birkenau.",
    details:
      "A libertacao revelou ao mundo sobreviventes, evidencias materiais e a escala dos crimes cometidos no complexo.",
    context: "O dia 27 de janeiro tornou-se marco internacional de memoria do Holocausto.",
    category: "libertacao",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmLiberation,
    relatedSources: [{ name: "Yad Vashem - Auschwitz", url: yadVashemAuschwitz }],
    status: "Registro verificado",
    sensitive: true,
    featured: true
  }),
  event({
    id: "1945-yalta",
    year: 1945,
    date: "Fevereiro de 1945",
    title: "Conferencia de Yalta",
    description: "Lideres Aliados discutem a fase final da guerra e o pos-guerra europeu.",
    details:
      "Estados Unidos, Reino Unido e Uniao Sovietica negociaram arranjos politicos para a Europa apos a derrota alema.",
    context: "Yalta antecipou tensoes do pos-guerra e a reorganizacao do continente.",
    category: "fim_da_guerra",
    sourceName: "The National WWII Museum",
    sourceUrl: "https://www.nationalww2museum.org/sites/default/files/2017-07/timeline-full-lesson.pdf",
    status: "Registro verificado"
  }),
  event({
    id: "1945-dresden",
    year: 1945,
    date: "13 a 15 de fevereiro de 1945",
    title: "Bombardeio de Dresden",
    description: "Bombardeios Aliados destroem grande parte de Dresden.",
    details:
      "O ataque ocorreu na fase final da guerra europeia e permanece objeto de debate historico sobre guerra aerea e civis.",
    context: "O evento exige abordagem cuidadosa, sem equivalencias indevidas nem sensacionalismo.",
    category: "guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado",
    sensitive: true
  }),
  event({
    id: "1945-hitler-suicide",
    year: 1945,
    date: "30 de abril de 1945",
    title: "Hitler comete suicidio",
    description: "Hitler morre em Berlim enquanto o regime colapsa.",
    details:
      "A morte de Hitler ocorreu em meio ao avanço sovietico e ao colapso militar e politico da Alemanha nazista.",
    context: "O fim pessoal de Hitler nao encerrou imediatamente a guerra, mas sinalizou a queda iminente do regime.",
    category: "fim_da_guerra",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: ushmmHitler,
    status: "Registro verificado"
  }),
  event({
    id: "1945-berlin-surrenders",
    year: 1945,
    date: "2 de maio de 1945",
    title: "Berlim se rende",
    description: "A capital alema cai diante das forcas sovieticas.",
    details:
      "A rendicao de Berlim confirmou o colapso militar do centro politico do Reich.",
    context: "A queda da capital antecedeu a rendicao incondicional alema.",
    category: "fim_da_guerra",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaWWII,
    status: "Registro verificado"
  }),
  event({
    id: "1945-ve-day",
    year: 1945,
    date: "8 de maio de 1945",
    title: "Dia da Vitoria na Europa",
    description: "A Alemanha nazista se rende; termina a guerra na Europa.",
    details:
      "A rendicao encerrou a guerra europeia, mas deixou um continente marcado por perdas, deslocamentos e revelacao dos crimes nazistas.",
    context: "A memoria do fim da guerra deve incluir libertacao, luto, justica e responsabilidade historica.",
    category: "fim_da_guerra",
    sourceName: "Imperial War Museums",
    sourceUrl: iwmVEDay,
    status: "Registro verificado",
    featured: true
  }),
  event({
    id: "1945-nuremberg-trials",
    year: 1945,
    date: "20 de novembro de 1945",
    title: "Inicio dos Julgamentos de Nuremberg",
    description: "Lideres nazistas sao julgados por crimes de guerra e crimes contra a humanidade.",
    details:
      "Os julgamentos criaram precedentes juridicos internacionais e documentaram publicamente crimes do regime nazista.",
    context: "Nuremberg tornou-se marco de responsabilizacao e memoria juridica.",
    category: "julgamento",
    sourceName: "United States Holocaust Memorial Museum",
    sourceUrl: "https://encyclopedia.ushmm.org/content/en/article/the-nuremberg-trials",
    relatedSources: [{ name: "The National WWII Museum - timeline", url: "https://www.nationalww2museum.org/sites/default/files/2017-07/timeline-full-lesson.pdf" }],
    status: "Registro verificado",
    featured: true
  })
];

export const timelinePreviewEvents = timelineEvents.filter((eventItem) => eventItem.featured);
