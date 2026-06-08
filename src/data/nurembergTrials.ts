export type NurembergEventType = "julgamento_principal" | "julgamentos_posteriores";

export type NurembergEvent = {
  id: string;
  year: number;
  date: string;
  title: string;
  description: string;
  details: string;
  eventType: NurembergEventType;
  sourceName: string;
  sourceUrl: string;
  status: "Registro verificado";
  sensitive?: boolean;
};

export type NurembergDefendant = {
  name: string;
  role: string;
  verdict: string;
  sentence: string;
  note?: string;
};

const ushmmNuremberg = "https://encyclopedia.ushmm.org/content/en/article/the-nuremberg-trials";
const harvardImt = "https://nuremberg.law.harvard.edu/imt_intro";
const harvardTrials = "https://nuremberg.law.harvard.edu/trials";
const yaleCharter = "https://avalon.law.yale.edu/imt/imtconst.asp";
const yaleJudgment = "https://avalon.law.yale.edu/subject_menus/judcont.asp";
const yaleSentences = "https://avalon.law.yale.edu/imt/10-01-46.asp";
const ww2MuseumNuremberg = "https://www.nationalww2museum.org/war/topics/nuremberg-trials";
const britannicaNuremberg = "https://www.britannica.com/event/Nurnberg-trials";
const locBlueSeries = "https://www.loc.gov/item/2011525338/";

export const nurembergSourceLinks = [
  { name: "USHMM - Nuremberg Trials", url: ushmmNuremberg },
  { name: "Harvard Law School Library - IMT", url: harvardImt },
  { name: "Harvard Law School Library - 13 Nuremberg Trials", url: harvardTrials },
  { name: "Yale Avalon Project - Charter of the IMT", url: yaleCharter },
  { name: "Yale Avalon Project - Judgment of the IMT", url: yaleJudgment },
  { name: "The National WWII Museum - Nuremberg Trials", url: ww2MuseumNuremberg },
  { name: "Encyclopaedia Britannica - Nuremberg trials", url: britannicaNuremberg },
  { name: "Library of Congress - official IMT Blue Series", url: locBlueSeries }
];

export const nurembergIntro = {
  eyebrow: "Justica pos-guerra",
  title: "Julgamentos de Nuremberg",
  description:
    "Os julgamentos de Nuremberg reuniram tribunais criados pelos Aliados para responsabilizar lideres nazistas, funcionarios do Estado, militares, medicos, juristas, industriais e membros de organizacoes envolvidas em crimes do regime. A abordagem aqui e educativa, baseada em registros historicos e juridicos verificaveis.",
  summaryCards: [
    {
      label: "Tribunal principal",
      value: "1945-1946",
      text: "O Tribunal Militar Internacional julgou os principais lideres politicos, militares e administrativos da Alemanha nazista."
    },
    {
      label: "Acusacoes",
      value: "4 eixos",
      text: "Conspiracao, crimes contra a paz, crimes de guerra e crimes contra a humanidade formaram o nucleo juridico do processo."
    },
    {
      label: "Julgamentos posteriores",
      value: "12 casos",
      text: "Entre 1946 e 1949, tribunais militares norte-americanos julgaram medicos, juizes, industriais, oficiais e funcionarios."
    }
  ]
};

export const nurembergTimelineEvents: NurembergEvent[] = [
  {
    id: "nuremberg-1945-london-agreement",
    year: 1945,
    date: "8 de agosto de 1945",
    title: "Acordo de Londres cria a base legal do Tribunal Militar Internacional",
    description:
      "Estados Unidos, Reino Unido, Franca e Uniao Sovietica assinam o acordo que institui o tribunal para julgar os principais criminosos de guerra do Eixo europeu.",
    details:
      "A Carta do Tribunal definiu jurisdicao, composicao, regras basicas do processo e categorias de crimes, incluindo responsabilidade individual por atos praticados em nome do Estado.",
    eventType: "julgamento_principal",
    sourceName: "Yale Avalon Project",
    sourceUrl: yaleCharter,
    status: "Registro verificado"
  },
  {
    id: "nuremberg-1945-indictment",
    year: 1945,
    date: "18 de outubro de 1945",
    title: "Acusacao formal contra lideres nazistas",
    description:
      "A acusacao e apresentada contra individuos e organizacoes ligados ao comando politico, militar e administrativo do regime nazista.",
    details:
      "O processo incluiu 24 individuos indiciados e seis organizacoes. Robert Ley morreu por suicidio antes do julgamento e Gustav Krupp foi considerado incapaz para ser julgado.",
    eventType: "julgamento_principal",
    sourceName: "Harvard Law School Library",
    sourceUrl: harvardImt,
    status: "Registro verificado"
  },
  {
    id: "nuremberg-1945-main-trial-start",
    year: 1945,
    date: "20 de novembro de 1945",
    title: "Inicio do julgamento principal",
    description:
      "O Tribunal Militar Internacional inicia as sessoes em Nuremberg, com juizes das quatro potencias Aliadas.",
    details:
      "O julgamento examinou documentos, depoimentos, filmes e registros oficiais para demonstrar planejamento de guerra agressiva, perseguicao, deportacoes, trabalho forcado e assassinatos em massa.",
    eventType: "julgamento_principal",
    sourceName: "The National WWII Museum",
    sourceUrl: ww2MuseumNuremberg,
    status: "Registro verificado",
    sensitive: true
  },
  {
    id: "nuremberg-1946-evidence",
    year: 1946,
    date: "Janeiro a agosto de 1946",
    title: "Evidencias, testemunhos e defesa",
    description:
      "A corte ouve testemunhas, recebe milhares de documentos e registra depoimentos de acusacao, defesa e organizacoes indiciadas.",
    details:
      "O processo se destacou pelo uso amplo de registros documentais do proprio regime, depoimentos e provas de crimes contra civis, prisioneiros de guerra e grupos perseguidos.",
    eventType: "julgamento_principal",
    sourceName: "Harvard Law School Library",
    sourceUrl: harvardImt,
    status: "Registro verificado",
    sensitive: true
  },
  {
    id: "nuremberg-1946-last-statements",
    year: 1946,
    date: "31 de agosto de 1946",
    title: "Declaracoes finais dos acusados",
    description:
      "A fase final do julgamento permite que os acusados facam suas ultimas declaracoes antes da decisao do tribunal.",
    details:
      "As declaracoes encerraram meses de apresentacao de provas, interrogatorios e sustentacoes juridicas antes da leitura das sentencas.",
    eventType: "julgamento_principal",
    sourceName: "Yale Avalon Project",
    sourceUrl: yaleJudgment,
    status: "Registro verificado"
  },
  {
    id: "nuremberg-1946-sentences",
    year: 1946,
    date: "1 de outubro de 1946",
    title: "Sentencas do Tribunal Militar Internacional",
    description:
      "O tribunal anuncia condenacoes, absolucoes e penas para os principais acusados do julgamento.",
    details:
      "Dezenove reus foram considerados culpados, tres foram absolvidos e doze receberam pena de morte. Houve tambem penas de prisao perpetua e penas temporarias.",
    eventType: "julgamento_principal",
    sourceName: "Yale Avalon Project",
    sourceUrl: yaleSentences,
    status: "Registro verificado"
  },
  {
    id: "nuremberg-1946-goering-suicide",
    year: 1946,
    date: "15 de outubro de 1946",
    title: "Hermann Göring morre por suicidio antes da execucao",
    description:
      "Condenado a morte, Hermann Göring morre na prisao antes que a sentenca fosse executada.",
    details:
      "O episodio ocorreu na vespera das execucoes e aparece nos registros historicos como uma das principais notas sobre as sentencas do julgamento.",
    eventType: "julgamento_principal",
    sourceName: "Encyclopaedia Britannica",
    sourceUrl: britannicaNuremberg,
    status: "Registro verificado",
    sensitive: true
  },
  {
    id: "nuremberg-1946-executions",
    year: 1946,
    date: "16 de outubro de 1946",
    title: "Execucao de condenados a morte",
    description:
      "As sentencas de morte sao cumpridas contra dez condenados do julgamento principal.",
    details:
      "Martin Bormann havia sido condenado a morte in absentia, e Hermann Göring morreu antes da execucao. Os demais condenados a morte executados foram lideres e funcionarios centrais do regime.",
    eventType: "julgamento_principal",
    sourceName: "The National WWII Museum",
    sourceUrl: ww2MuseumNuremberg,
    status: "Registro verificado",
    sensitive: true
  },
  {
    id: "nuremberg-1946-1949-subsequent-trials",
    year: 1946,
    date: "1946 a 1949",
    title: "Julgamentos posteriores de Nuremberg",
    description:
      "Doze tribunais militares posteriores julgam outros grupos de acusados ligados a crimes medicos, judiciais, militares, economicos e administrativos.",
    details:
      "Esses processos ampliaram a responsabilizacao para medicos, juizes, industriais, membros da SS, oficiais, diplomatas e funcionarios de ministerios, documentando a estrutura de apoio da ditadura nazista.",
    eventType: "julgamentos_posteriores",
    sourceName: "Harvard Law School Library",
    sourceUrl: harvardTrials,
    status: "Registro verificado",
    sensitive: true
  }
];

export const nurembergCrimeCharges = [
  {
    title: "Conspiracao",
    description:
      "Acusacao de plano comum para cometer crimes contra a paz, crimes de guerra e crimes contra a humanidade.",
    sourceUrl: harvardImt
  },
  {
    title: "Crimes contra a paz",
    description:
      "Planejamento, preparacao, inicio ou conducao de guerra de agressao ou violacao de tratados internacionais.",
    sourceUrl: yaleCharter
  },
  {
    title: "Crimes de guerra",
    description:
      "Violacoes das leis e costumes de guerra, incluindo maus-tratos a prisioneiros, deportacao, trabalho forcado, pilhagem e destruicao sem necessidade militar.",
    sourceUrl: yaleCharter
  },
  {
    title: "Crimes contra a humanidade",
    description:
      "Assassinato, exterminio, escravizacao, deportacao e perseguicoes politicas, raciais ou religiosas contra populacoes civis.",
    sourceUrl: yaleCharter
  }
];

export const nurembergJudges = [
  {
    country: "Estados Unidos",
    members: [
      { name: "Francis Biddle", role: "Juiz titular" },
      { name: "John J. Parker", role: "Juiz suplente" }
    ]
  },
  {
    country: "Reino Unido",
    members: [
      { name: "Geoffrey Lawrence", role: "Presidente do tribunal e juiz titular" },
      { name: "Norman Birkett", role: "Juiz suplente" }
    ]
  },
  {
    country: "Franca",
    members: [
      { name: "Henri Donnedieu de Vabres", role: "Juiz titular" },
      { name: "Robert Falco", role: "Juiz suplente" }
    ]
  },
  {
    country: "Uniao Sovietica",
    members: [
      { name: "Iona Nikitchenko", role: "Juiz titular" },
      { name: "Alexander Volchkov", role: "Juiz suplente" }
    ]
  }
];

export const nurembergProsecutors = [
  { country: "Estados Unidos", names: "Robert H. Jackson" },
  { country: "Reino Unido", names: "Hartley Shawcross" },
  { country: "Franca", names: "François de Menthon; Auguste Champetier de Ribes" },
  { country: "Uniao Sovietica", names: "Roman Rudenko" }
];

export const nurembergDefendants: NurembergDefendant[] = [
  { name: "Hermann Göring", role: "Lider da Luftwaffe e alto dirigente nazista", verdict: "Culpado", sentence: "Morte", note: "Morreu por suicidio antes da execucao." },
  { name: "Rudolf Hess", role: "Ex-vice-lider de Hitler", verdict: "Culpado", sentence: "Prisao perpetua" },
  { name: "Joachim von Ribbentrop", role: "Ministro das Relacoes Exteriores", verdict: "Culpado", sentence: "Morte" },
  { name: "Wilhelm Keitel", role: "Chefe do Alto Comando das Forcas Armadas", verdict: "Culpado", sentence: "Morte" },
  { name: "Ernst Kaltenbrunner", role: "Chefe do RSHA", verdict: "Culpado", sentence: "Morte" },
  { name: "Alfred Rosenberg", role: "Ideologo nazista e ministro dos territorios ocupados no leste", verdict: "Culpado", sentence: "Morte" },
  { name: "Hans Frank", role: "Governador-geral da Polonia ocupada", verdict: "Culpado", sentence: "Morte" },
  { name: "Wilhelm Frick", role: "Ministro do Interior", verdict: "Culpado", sentence: "Morte" },
  { name: "Julius Streicher", role: "Editor do Der Sturmer", verdict: "Culpado", sentence: "Morte" },
  { name: "Walther Funk", role: "Ministro da Economia e presidente do Reichsbank", verdict: "Culpado", sentence: "Prisao perpetua" },
  { name: "Hjalmar Schacht", role: "Ex-ministro da Economia e ex-presidente do Reichsbank", verdict: "Absolvido", sentence: "Sem pena" },
  { name: "Karl Dönitz", role: "Comandante naval e sucessor designado de Hitler", verdict: "Culpado", sentence: "10 anos de prisao" },
  { name: "Erich Raeder", role: "Grande-almirante", verdict: "Culpado", sentence: "Prisao perpetua" },
  { name: "Baldur von Schirach", role: "Lider da Juventude Hitlerista e Gauleiter de Viena", verdict: "Culpado", sentence: "20 anos de prisao" },
  { name: "Fritz Sauckel", role: "Responsavel por trabalho forcado", verdict: "Culpado", sentence: "Morte" },
  { name: "Alfred Jodl", role: "Chefe de operacoes do Alto Comando", verdict: "Culpado", sentence: "Morte" },
  { name: "Franz von Papen", role: "Diplomata e ex-chanceler", verdict: "Absolvido", sentence: "Sem pena" },
  { name: "Arthur Seyss-Inquart", role: "Dirigente na Austria e nos Paises Baixos ocupados", verdict: "Culpado", sentence: "Morte" },
  { name: "Albert Speer", role: "Ministro de Armamentos", verdict: "Culpado", sentence: "20 anos de prisao" },
  { name: "Konstantin von Neurath", role: "Ex-ministro das Relacoes Exteriores e protetor na Boemia e Moravia", verdict: "Culpado", sentence: "15 anos de prisao" },
  { name: "Hans Fritzsche", role: "Funcionario da propaganda de radio e imprensa", verdict: "Absolvido", sentence: "Sem pena" },
  { name: "Martin Bormann", role: "Chefe da Chancelaria do Partido", verdict: "Culpado", sentence: "Morte in absentia", note: "Julgado sem estar presente." }
];

export const nurembergSpecialDefendantNotes = [
  "Robert Ley foi indiciado, mas morreu por suicidio antes do inicio do julgamento.",
  "Gustav Krupp von Bohlen und Halbach foi considerado incapaz para julgamento por razoes de saude."
];

export const nurembergOrganizations = [
  {
    name: "SS",
    status: "Declarada criminosa",
    description: "Incluia estruturas centrais de repressao, violencia e administracao de crimes do regime."
  },
  {
    name: "Gestapo",
    status: "Declarada criminosa",
    description: "Policia secreta do Estado nazista, vinculada a perseguicao politica e racial."
  },
  {
    name: "SD",
    status: "Declarada criminosa",
    description: "Servico de seguranca associado a inteligencia, policiamento politico e crimes em territorios ocupados."
  },
  {
    name: "Lideranca do Partido Nazista",
    status: "Declarada criminosa",
    description: "Corpo dirigente partidario que sustentou a autoridade politica do regime."
  },
  {
    name: "SA",
    status: "Nao declarada criminosa pelo IMT",
    description: "Organizacao paramilitar nazista indiciada, mas nao declarada criminosa na decisao final."
  },
  {
    name: "Alto Comando das Forcas Armadas",
    status: "Nao declarado criminoso pelo IMT",
    description: "Grupo militar indiciado; o tribunal recusou a declaracao coletiva de criminalidade."
  }
];

export const nurembergSubsequentTrials = [
  {
    title: "Julgamento dos Medicos",
    description: "Processo contra medicos e funcionarios ligados a experimentos, assassinatos medicos e programas de extermínio."
  },
  {
    title: "Julgamento dos Juizes",
    description: "Processo contra juristas e funcionarios do sistema judicial que aplicaram leis e sentencas de persecucao."
  },
  {
    title: "Julgamento dos Einsatzgruppen",
    description: "Processo contra oficiais de unidades moveis de assassinato envolvidas em execucoes em massa no leste europeu."
  },
  {
    title: "Julgamentos de industriais",
    description: "Casos contra dirigentes economicos, incluindo empresas e grupos industriais ligados a trabalho forcado e crimes de guerra."
  },
  {
    title: "Julgamentos de oficiais militares",
    description: "Casos contra comandantes e oficiais por crimes em territorios ocupados, prisioneiros e civis."
  },
  {
    title: "Julgamentos de ministros e funcionarios",
    description: "Processos contra diplomatas, ministros e administradores que sustentaram a politica criminal do regime."
  }
];

export const nurembergLegacyCards = [
  {
    title: "Responsabilidade individual",
    description:
      "Nuremberg reforcou que cargos oficiais e ordens superiores nao eliminam responsabilidade por crimes internacionais."
  },
  {
    title: "Direito penal internacional",
    description:
      "O tribunal ajudou a consolidar precedentes usados por tribunais internacionais posteriores."
  },
  {
    title: "Documentacao publica",
    description:
      "Registros, transcricoes e provas preservaram evidencias contra negacionismo e apagamento historico."
  },
  {
    title: "Crimes contra a humanidade",
    description:
      "A categoria juridica ganhou destaque para nomear violencia sistematica contra populacoes civis."
  },
  {
    title: "Julgamentos posteriores",
    description:
      "Os 12 processos seguintes mostraram que a criminalidade nazista envolveu Estado, economia, medicina, justica e forcas armadas."
  }
];
