import type { MemorialStory } from "@/types/memorial";

export const memorialStories: MemorialStory[] = [
  {
    id: "anne-frank",
    type: "Vitima",
    fullName: "Annelies Marie Frank",
    birthDate: "12 de junho de 1929",
    birthPlace: "Frankfurt am Main, Alemanha",
    deathDate: "fevereiro ou marco de 1945",
    deathPlace: "Campo de Bergen-Belsen",
    location: "Alemanha, Paises Baixos e Bergen-Belsen",
    persecutedGroup: "Judeus",
    shortBio:
      "Adolescente judia que registrou em diario a vida escondida durante a ocupacao nazista dos Paises Baixos.",
    biography:
      "Anne Frank nasceu em Frankfurt e mudou-se com a familia para Amsterda apos a ascensao nazista. Durante a ocupacao alema, sua familia viveu escondida em um anexo secreto ate ser descoberta em 1944. Anne morreu em Bergen-Belsen pouco antes da libertacao. Seu diario se tornou um dos testemunhos mais conhecidos sobre a perseguicao nazista, a vida sob medo constante e a humanidade das vitimas.",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Anne_Frank_passport_photo%2C_May_1942.jpg/512px-Anne_Frank_passport_photo%2C_May_1942.jpg",
    sourceUrl: "https://encyclopedia.ushmm.org/content/en/id-card/anne-frank",
    sourceTitle: "USHMM - Anne Frank ID Card",
    isVerified: true,
    createdAt: "2026-06-07T00:00:00.000Z",
    updatedAt: "2026-06-07T00:00:00.000Z"
  },
  {
    id: "primo-levi",
    type: "Sobrevivente",
    fullName: "Primo Levi",
    birthDate: "31 de julho de 1919",
    birthPlace: "Turim, Italia",
    location: "Italia e Auschwitz",
    persecutedGroup: "Judeus",
    shortBio:
      "Quimico e escritor italiano, sobrevivente de Auschwitz, autor de relatos essenciais sobre o campo.",
    biography:
      "Primo Levi foi preso em 1943 por sua origem judaica e por sua ligacao com a resistencia antifascista. Deportado para Auschwitz, sobreviveu ao trabalho forcado e a fome. Depois da guerra, escreveu obras que documentam a experiencia concentracionaria e refletem sobre memoria, responsabilidade e desumanizacao.",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Primo_Levi_1950s.jpg/512px-Primo_Levi_1950s.jpg",
    sourceUrl: "https://www.yadvashem.org/odot_pdf/Microsoft%20Word%20-%206504.pdf",
    sourceTitle: "Yad Vashem - Primo Levi",
    isVerified: true,
    createdAt: "2026-06-07T00:00:00.000Z",
    updatedAt: "2026-06-07T00:00:00.000Z"
  },
  {
    id: "romani-genocide",
    type: "Vitima",
    fullName: "Familias Roma e Sinti perseguidas",
    birthDate: "Diversas datas",
    birthPlace: "Europa",
    deathDate: "1939-1945",
    deathPlace: "Campos, guetos e locais de execucao",
    location: "Europa ocupada pelos nazistas",
    persecutedGroup: "Roma e Sinti",
    shortBio:
      "Registro coletivo dedicado aos Roma e Sinti perseguidos, deportados e assassinados pelo regime nazista.",
    biography:
      "Roma e Sinti foram alvos de politicas raciais nazistas, deportacoes, encarceramento em campos e assassinatos em massa. Este registro coletivo existe para destacar que a memoria do Holocausto inclui grupos perseguidos alem da populacao judaica, sem reduzir a especificidade de cada historia e comunidade.",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Bundesarchiv_R_165_Bild-244-48%2C_Westerland%2C_Sinti_und_Roma.jpg/640px-Bundesarchiv_R_165_Bild-244-48%2C_Westerland%2C_Sinti_und_Roma.jpg",
    sourceUrl: "https://encyclopedia.ushmm.org/content/en/article/roma-gypsies-in-prewar-europe",
    sourceTitle: "USHMM - Roma in Prewar Europe",
    isVerified: true,
    createdAt: "2026-06-07T00:00:00.000Z",
    updatedAt: "2026-06-07T00:00:00.000Z"
  }
];
