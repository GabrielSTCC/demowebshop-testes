## 3.9 Finalização

O relatório a seguir resume o processo de teste no formato sugerido pelo template. Como houve duas modalidades de execução (manual e automática) e três casos não puderam ser executados, os percentuais são apresentados com a **base de cálculo explícita**:

- **Base "executados" (55):** considera apenas os casos efetivamente executados. É a base usada no quadro principal.
- **Base "total" (58):** considera todos os casos criados, incluindo os 3 bloqueados (CT03.12, CT04.8 e CT05.1).

**Relatório Resumo de Teste**

| Campo | Valor |
|---|---|
| **Nome do projeto** | Demo Web Shop (Tricentis / nopCommerce) – Testes de Caixa Preta das US001 a US006 |
| **Data início teste** | 19/11/2026 |
| **Data fim teste** | 19/11/2026 |
| **Descrição teste** | A criação prévia dos 58 casos de teste, derivados por classes de equivalência, análise de valor limite e grafo causa-efeito, permitiu executar o mesmo conjunto de forma manual (Chromium) e automatizada (Selenium WebDriver + Mocha, Firefox), com rastreabilidade de cada caso até o cenário e a regra de negócio de origem. As duas execuções tiveram o mesmo total de aprovações (46) e reprovações (9) e revelaram 10 casos distintos com divergência, agrupados em 5 incidentes (INC-01 a INC-05). Os incidentes envolvem os limites de tamanho do cadastro (incluindo erro interno com a conta criada mesmo assim), a paginação da busca, a validação de busca só com espaços e a pré-seleção do HDD no computador configurável. Como o sistema é de terceiros, nenhum defeito pôde ser enviado ao desenvolvedor nem corrigido, e os incidentes permanecem abertos, com recomendação de correção do sistema ou de ajuste da especificação. A comparação entre as duas modalidades também expôs dois defeitos do próprio script de teste, corrigidos pela equipe, e um oráculo automatizado incompleto (CT01.15). |
| **Pessoas envolvidas** | Denise da Silva Santos, Naum Josafá Dieb da Silva, Raquel Santos Silva, Ana Lívia Nascimento Ramos e Gabriel Santos Teixeira |
| **Número do teste** | |
| Casos de testes criados antes do teste | 58 |
| Casos de testes criados durante o teste (manual) | 0 |
| Casos de testes criados durante o teste (automático) | 0 |
| Casos de testes com erro | 10 casos distintos (9 na execução manual e 9 na automática, sendo 8 comuns às duas) |
| Casos de testes enviados para correção | 10 (os mesmos casos com erro, reportados em 5 incidentes: INC-01 a INC-05) |
| **Percentual** | |
| Casos de testes executados | 94,83% (55 de 58) |
| Casos de testes executados com sucesso | 83,64% (46 de 55 executados, em cada modalidade) |
| Casos de testes com incidência de erro | 16,36% (9 de 55 executados, em cada modalidade); 18,18% (10 de 55) considerando as duas modalidades em conjunto |
| Casos de testes corrigidos pelo desenvolvedor | 0% (0 de 10; sistema de terceiros, sem acesso para correção) |

### Detalhamento dos números e bases de cálculo

**Tabela 15: Resultados por modalidade e base de cálculo**

| Indicador | Manual | Automático | Consolidado (manual ∪ automático) |
|---|---|---|---|
| Casos criados | 58 | 58 | 58 |
| Executados | 55 | 55 | 55 |
| Não executados (bloqueados/pendentes) | 3 | 3 | 3 |
| Aprovados | 46 | 46 | 45 (aprovados nas duas modalidades) |
| Reprovados | 9 | 9 | 10 (reprovados em pelo menos uma modalidade) |
| % executados (base total 58) | 94,83% | 94,83% | 94,83% |
| % não executados (base total 58) | 5,17% | 5,17% | 5,17% |
| % sucesso (base executados 55) | 83,64% | 83,64% | 81,82% |
| % erro (base executados 55) | 16,36% | 16,36% | 18,18% |
| % sucesso (base total 58) | 79,31% | 79,31% | 77,59% |
| % erro (base total 58) | 15,52% | 15,52% | 17,24% |

Na base total, sucesso + erro + não executados somam 100% (79,31% + 15,52% + 5,17%, em cada modalidade). Na base de executados, sucesso + erro somam 100% (83,64% + 16,36%).

Composição dos casos com erro:

- **Reprovados nas duas modalidades (8):** CT01.12, CT01.13, CT01.14, CT01.16, CT02.3, CT02.4, CT02.6 e CT04.1.
- **Reprovado só no manual (1):** CT01.15. A conta foi criada apesar da página de erro, e o script verifica apenas a página de erro.
- **Reprovado só no automático (1):** CT02.1. O script verifica o tamanho de página configurado (8 em vez de 6), enquanto o manual avaliou a contagem visível de 4 itens.

**Casos enviados para correção x corrigidos.** Os 10 casos com erro foram documentados em 5 relatórios de incidente (Tabelas 8.1 a 8.5 e 12.1 a 12.5), todos com status **Aberto**. O índice de casos corrigidos pelo desenvolvedor é **0%**: o Demo Web Shop é mantido pela Tricentis, e a equipe não tem acesso ao código nem canal de correção. Por isso, não houve ciclo de "pronto para testar novamente" nem reteste. Os 2 defeitos corrigidos durante o processo (SCR-01 e SCR-02) eram do **script de teste**, e não do sistema; por isso, não entram no indicador de correções do desenvolvedor.

**Casos criados durante o teste.** Nenhum caso novo foi criado durante as execuções: os 58 casos foram definidos antes da execução (seção 3.2). Os comportamentos adicionais observados (por exemplo, a URL `/login/checkoutasguest`, a mensagem extra no CT01.5 e o acréscimo de +15.00 do Processor) foram registrados como observações e como sugestões de correção da Parte 1, sem gerar novos CTs.
