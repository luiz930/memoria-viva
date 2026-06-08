# Fontes historicas

Este projeto deve exibir nomes e historias reais somente quando houver fonte historica verificavel. A integracao com bases externas foi preparada de forma responsavel, sem scraping automatico.

## Como importar CSV

1. Acesse `/admin`.
2. Abra a area `Importacao de Registros Historicos`.
3. Baixe o modelo em `/templates/modelo-registros-historicos.csv`.
4. Preencha os campos obrigatorios:
   - `fullName`
   - `persecutedGroup`
   - `sourceName`
   - `sourceUrl`
   - `recordType`
5. Envie o CSV e revise a tabela de pre-visualizacao.
6. Importe apenas registros marcados como validos.

Campos aceitos:

```csv
fullName,birthDate,birthPlace,deathDate,deathPlace,persecutedGroup,shortBio,sourceName,sourceUrl,photoUrl,recordType,isVerified
```

`recordType` deve ser `victim` ou `survivor`.

## Como validar fontes

Antes de salvar, confirme se a fonte original:

- identifica claramente a pessoa ou o registro;
- informa a instituicao responsavel;
- possui URL estavel ou referencia arquivistica;
- permite consulta publica;
- nao proibe redistribuicao do dado em outro site.

Quando a fonte nao autorizar reproducao completa, mantenha apenas resumo minimo e link para consulta original.

## Como evitar duplicatas

O painel marca como possivel duplicata quando ja existe registro com:

- mesmo `fullName`;
- mesma `birthDate`;
- mesma `sourceUrl`.

Duplicatas nao devem ser importadas automaticamente. Revise manualmente casos de nomes alternativos, transliteracoes, datas incompletas e fontes complementares.

## Por que nao fazer scraping

Bases historicas sobre vitimas do nazismo e do Holocausto possuem dados sensiveis, direitos institucionais, limites tecnicos e regras de uso. Scraping agressivo pode:

- violar termos de uso;
- degradar servicos publicos de pesquisa;
- copiar dados fora de contexto;
- reproduzir imagens ou documentos sem permissao;
- transformar memoria historica em acumulacao indevida de dados.

Futuras integracoes devem usar API oficial, permissao institucional ou processo de curadoria documentado.

## Como citar corretamente as fontes

Cada registro deve conter:

- nome da instituicao ou base;
- URL original;
- dados biograficos com linguagem de incerteza quando necessario;
- data de acesso em documentacao editorial quando aplicavel.

Exemplo de citacao operacional:

`Fonte: Yad Vashem - Central Database of Shoah Victims' Names. Link original: https://yvng.yadvashem.org/`

## Imagens e documentos

O site nao precisa de Firebase Storage para fotos. Use `photoUrl` para guardar uma URL externa publica no Firestore, desde que a fonte permita esse uso.

Nao baixe ou republice imagens automaticamente. Antes de usar foto, documento ou fac-simile:

- verifique licenca e direitos de uso;
- confirme se a instituicao permite redistribuicao;
- prefira linkar a pagina original quando houver restricao;
- mantenha texto alternativo respeitoso;
- remova qualquer material se a fonte solicitar.

Evite salvar imagem em base64 no Firestore. Isso aumenta custo, piora desempenho e pode ultrapassar o limite de tamanho de documento.

## Bases recomendadas

- Yad Vashem - Central Database of Shoah Victims' Names
- United States Holocaust Memorial Museum - Collections Search
- Arolsen Archives - Online Archive
- Auschwitz-Birkenau Memorial and Museum
- EHRI - European Holocaust Research Infrastructure
