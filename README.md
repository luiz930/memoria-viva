# Memória Viva

Memorial digital dedicado as vitimas do nazismo e do Holocausto. O projeto tem finalidade educativa, historica e de preservacao da memoria.

## Principios

- Nao glorificar, promover, defender ou romantizar o nazismo.
- Usar linguagem memorial, respeitosa e historicamente responsavel.
- Associar conteudo historico a fontes verificaveis.
- Preservar acessibilidade, contraste WCAG AA e navegacao por teclado.

## Stack

- Next.js 15
- React
- TypeScript
- TailwindCSS
- Framer Motion
- Firebase Authentication
- Firestore
- Fotos por `photoUrl` externo salvo no Firestore, sem dependencia de Firebase Storage
- Firebase Hosting

## Rotas

- `/` - Home com hero, secoes educativas, historias e linha do tempo.
- `/holocausto` - Explicacao historica do Holocausto.
- `/vitimas` - Categorias de grupos perseguidos com estimativas e fontes.
- `/historias` - Listagem dinamica preparada para Firestore.
- `/historias/[id]` - Registro individual.
- `/fontes-historicas` - Links para bases oficiais e orientacao de pesquisa externa.
- `/linha-do-tempo` - Timeline vertical.
- `/auschwitz` - Pagina educativa com mapa simplificado e galeria historica.
- `/nunca-mais` - Educacao contra extremismo e negacionismo.
- `/mensagens` - Mural memorial com aprovacao administrativa.
- `/admin` - Painel protegido por Firebase Authentication.

## Instalar

```bash
npm install
```

## Ambiente

Copie `.env.example` para `.env.local` e preencha as credenciais do Firebase:

```bash
cp .env.example .env.local
```

Usuario administrativo inicial recomendado:

- Email: `admin@memoriaviva.local`
- Senha: `Admin12345!`

Troque essa senha antes de publicar ou usar em producao.

## Desenvolvimento

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Seed Firestore

Para popular dados iniciais com Firebase Admin SDK:

```bash
$env:FIREBASE_PROJECT_ID="seu-projeto"
$env:FIREBASE_CLIENT_EMAIL="firebase-adminsdk@seu-projeto.iam.gserviceaccount.com"
$env:FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
npm run seed
```

Colecoes populadas:

- `victims`
- `survivors`
- `historicalRecords`
- `timelineEvents`
- `sources`
- `visitorMessages`

## Firebase

Arquivos incluidos:

- `firebase.json`
- `firestore.rules`
- `firestore.indexes.json`
- `storage.rules`

As regras permitem leitura publica de registros verificados, criacao publica de mensagens com `approved = false` e escrita administrativa somente para o email `admin@memoriaviva.local`.

## Integracao responsavel com fontes historicas

O projeto inclui a collection `historicalRecords` para registros com fonte verificavel. O painel admin possui uma area de `Importacao de Registros Historicos` com cadastro manual, upload CSV, pre-visualizacao, validacao obrigatoria e bloqueio de possiveis duplicatas.

As fotos nao dependem do Firebase Storage. Use o campo `photoUrl` em `historicalRecords` para salvar uma URL externa publica e permitida pela fonte original. O site carrega essa URL em tempo real na listagem de historias.

Nao ha scraping automatico. Placeholders para futuras APIs ficam em `src/lib/external-sources/` e dependem dos termos de uso/API oficial de cada instituicao.

Documentacao especifica: `docs/fontes-historicas.md`.

Modelo CSV: `public/templates/modelo-registros-historicos.csv`.

Importacao segura com IA: `README_IMPORTACAO_SEGURA.md`.

## Fontes historicas recomendadas

- United States Holocaust Memorial Museum
- Yad Vashem
- Auschwitz-Birkenau Memorial and Museum
- International Holocaust Remembrance Alliance
- The Wiener Holocaust Library

## Producao

Antes de publicar:

1. Troque a senha do administrador padrao.
2. Configure dominios reais em `metadataBase`, `sitemap.ts` e `robots.ts`.
3. Revise cada registro historico e confirme suas fontes.
4. Publique regras Firestore e Storage.
5. Rode `npm run build`.
