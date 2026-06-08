# Importacao Segura com IA

Este modulo ajuda administradores a analisar dados historicos antes de importar para o memorial. Ele nao faz scraping, nao baixa imagens automaticamente e nao publica itens sem fonte.

## Como funciona

1. O administrador acessa `/admin`.
2. Abre a aba `Importacao IA`.
3. Informa uma fonte publica, envia CSV/JSON ou cola texto historico.
4. A assistente analisa os dados fornecidos.
5. Cada item recebe um nivel de risco:
   - `SEGURO`: pode ser importado.
   - `REVISAR`: exige aprovacao humana antes de publicar.
   - `BLOQUEADO`: nao pode ser importado.
6. O administrador pode editar a previa antes de salvar o job.
7. Jobs, itens e acoes ficam registrados no Firestore.
8. Apenas itens seguros ou revisados/aprovados podem ser importados para `historicalRecords`.

## Dados permitidos

- Nome da vitima.
- Ano de nascimento.
- Ano de falecimento.
- Local de nascimento.
- Local de morte.
- Campo de concentracao relacionado.
- Nacionalidade.
- Fonte publica.
- Link da fonte.
- Pequeno resumo historico reescrito com palavras proprias.
- Categoria: vitima, sobrevivente, local historico, evento historico ou documento publico.

## Dados proibidos

- Documentos pessoais privados.
- Enderecos residenciais.
- Dados medicos detalhados.
- Informacoes de familiares vivos sem fonte publica confiavel.
- Fotos protegidas por direitos autorais sem licenca clara.
- Textos longos copiados integralmente de livros, sites, enciclopedias ou museus.
- Conteudo sem fonte.
- Conteudo de redes sociais.
- Dados que possam expor pessoas vivas.
- Informacoes chocantes sem contexto educativo.
- Conteudo negacionista, antissemita, racista ou apologetico ao nazismo.

## Regras da IA

A regra principal e curadoria, nao automacao cega. A assistente deve:

- nunca importar dados sem fonte;
- nunca copiar textos longos literalmente;
- sempre reescrever resumos com linguagem propria;
- sempre manter link da fonte;
- sempre bloquear conteudo de odio;
- sempre marcar fotos sem licenca como `REVISAR`;
- nunca importar dados de pessoas vivas sem base publica confiavel;
- priorizar fontes institucionais, museus, arquivos publicos e bases historicas reconhecidas.

## Colecoes Firestore

`safe_import_jobs`

- metadados da analise;
- tipo da fonte;
- URL;
- arquivo enviado;
- totais por risco.

`safe_import_items`

- dados extraidos;
- resumo reescrito;
- fonte;
- nivel de risco;
- motivos;
- status de revisao.

`import_audit_logs`

- acoes administrativas;
- aprovacoes;
- rejeicoes;
- importacoes;
- mensagens de auditoria.

Logs nao podem ser apagados pelo painel comum.

## Revisao humana

Itens `REVISAR` nao devem ser publicados sem aprovacao humana. O administrador precisa verificar:

- confiabilidade da fonte;
- termos de uso;
- risco de copyright;
- risco de expor pessoa viva;
- se o resumo esta reescrito e contextualizado.

Itens `BLOQUEADO` nao devem ser salvos no banco publico.

## Importacao final

Quando um item e importado, ele e salvo em `historicalRecords` com:

- nome;
- anos e locais conhecidos;
- nacionalidade;
- categoria;
- resumo;
- fonte;
- link original;
- `importedByAI: true`;
- `reviewedByHuman` conforme risco/aprovacao.

## Fontes sugeridas

- Arolsen Archives.
- United States Holocaust Memorial Museum.
- Yad Vashem.
- Wikimedia Commons, somente quando houver licenca clara.
- Arquivos publicos nacionais.
- Museus oficiais.
- Bibliotecas digitais publicas.

## Limites importantes

Este modulo nao substitui pesquisa historica humana. Ele apenas ajuda a estruturar e reduzir riscos antes da importacao. Toda publicacao deve preservar a memoria historica com responsabilidade, respeito e fonte verificavel.
