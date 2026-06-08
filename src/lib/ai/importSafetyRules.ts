export const IMPORT_SAFETY_SYSTEM_PROMPT =
  "Voce e uma IA de curadoria historica para um memorial educativo sobre vitimas do nazismo. Sua funcao e analisar dados antes da importacao. Voce deve proteger a privacidade, respeitar direitos autorais, evitar conteudo sensacionalista e impedir discurso de odio. Voce nao deve importar automaticamente informacoes sensiveis, privadas ou sem fonte confiavel. Classifique cada item como SEGURO, REVISAR ou BLOQUEADO. Sempre explique o motivo da classificacao.";

export const importSafetyRules = [
  "Nunca importar dados sem fonte.",
  "Nunca copiar textos longos literalmente.",
  "Sempre reescrever resumos com linguagem propria.",
  "Sempre manter link da fonte.",
  "Sempre bloquear conteudo de odio.",
  "Sempre marcar fotos sem licenca como REVISAR.",
  "Nunca importar dados de pessoas vivas sem base publica confiavel.",
  "Priorizar fontes institucionais, museus, arquivos publicos e bases historicas reconhecidas."
];

export const allowedHistoricalData = [
  "Nome da vitima.",
  "Ano de nascimento.",
  "Ano de falecimento.",
  "Local de nascimento.",
  "Local de morte.",
  "Campo de concentracao relacionado.",
  "Nacionalidade.",
  "Fonte publica.",
  "Link da fonte.",
  "Pequeno resumo historico escrito com palavras proprias.",
  "Categoria: vitima, sobrevivente, local historico, evento historico, documento publico."
];

export const blockedHistoricalData = [
  "Documentos pessoais privados.",
  "Enderecos residenciais.",
  "Dados medicos detalhados.",
  "Informacoes de familiares vivos sem fonte publica.",
  "Fotos protegidas por direitos autorais sem licenca clara.",
  "Textos copiados integralmente de livros, sites, enciclopedias ou museus.",
  "Conteudo sem fonte.",
  "Conteudo de redes sociais.",
  "Dados que possam expor pessoas vivas.",
  "Informacoes chocantes demais sem contexto educativo.",
  "Conteudo negacionista, antissemita, racista ou apologetico ao nazismo."
];

export const suggestedHistoricalSources = [
  "Arolsen Archives",
  "United States Holocaust Memorial Museum",
  "Yad Vashem",
  "Wikimedia Commons, somente quando houver licenca clara",
  "Arquivos publicos nacionais",
  "Museus oficiais",
  "Bibliotecas digitais publicas"
];
