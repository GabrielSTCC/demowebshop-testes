# Script — Gabriel Santos Teixeira

**Tempo alvo:** ~2 min 30 s–3 min de fala + ~2 min de vídeo  
**Ordem:** 4 de 4 (fecha a apresentação)  
**Documento:** `_Trabalho_V_V_Teste_FINAL.pdf`  
**Vídeo:** `docs/apresentacao/suite-automatizada.mp4`

Grave **câmera + tela**. Avance a página quando o script pedir. Em cada tabela/figura, **aponte** o que está falando.

---

## Texto para falar (com explicação das tabelas e gráficos)

Obrigado, Raquel. Eu sou o Gabriel, e fecho a apresentação.

### Página 32 — Ambiente

`[página 32]`

Começo na seção **2. Recursos**, **2.1 Ambiente de testes**. O texto diz que o sistema sob teste é o **Demo Web Shop** público da Tricentis, em nopCommerce. Como é de terceiros, **não houve servidor próprio**: todos os testes foram pela internet.

Abaixo, a lista da **Máquina M1**. Destaco quatro itens: **Arch Linux**, que hospeda tudo; **Chromium**, da execução manual; **Firefox** em headless, controlado pelo Selenium — dá para abrir visível com `npm run test:demo`; e a pilha **Node.js**, **selenium-webdriver**, **geckodriver** e **Mocha**, com timeout de sessenta segundos por teste.

### Páginas 33–35 — Tabelas 1 e 2

`[página 33 — Tabela 1]`

A **Tabela 1** lista as pessoas, a função e o ambiente. Cada linha é um integrante e a user story dele. Na minha linha — **Gabriel Santos Teixeira** — a função é testador da **US005**, cupom e gift card, e da **US006**, checkout, e responsável pela **suíte Selenium**. Ambiente: M1, a mesma máquina de todo mundo.

`[páginas 34–35 — Tabela 2, bloco Gabriel]`

A **Tabela 2** detalha o que cada um fez e quando. No meu bloco: especificar US005 e US006; preparar CT05.1 a CT05.6 e CT06.1 a CT06.6; testes manuais, com **CT05.1 bloqueado**; **construir a suíte**; e rodar os automáticos de **todas** as US. Tudo na data **19/11/2026**.

### Página 61 — Figura 10 e Tabela 8.5 (US005)

`[página 61]`

Aqui está a **Figura 10**, o **grafo causa-efeito da US005**, e a **Tabela 8.5**, que transforma esse grafo em regras.

Na tabela, as colunas **C1, C2 e C3** são causas — por exemplo: há item no carrinho, o cupom é válido, o gift card é válido. Cada linha **R1 a R4** é uma combinação.

- **R1:** carrinho vazio → efeito **E1**: mensagem “Your Shopping Cart is empty!” e os blocos de cupom e gift card ficam ocultos. Isso vira o CT05.6.
- **R2 e R3:** carrinho com item, mas cupom ou gift card inválido → efeito **E2**: “The coupon code you entered couldn't be applied to your order”, totais inalterados. São os CT05.2 a CT05.5.
- **R4:** tudo válido → efeito **E3**: linha de desconto, total recalculado, notificação verde. Esse era o CT05.1 — o único que não rodou no site público.

Ou seja: o gráfico mostra **se… então…**; a tabela lista as regras; e cada regra vira caso de teste.

### Página 62 — Tabela 7.6 (US006)

`[página 62]`

A **Tabela 7.6** é a decisão da **US006**, checkout. Nas colunas estão os casos **R1 a R6**, que são CT06.1 a CT06.6. Nas linhas de **causa**: checkbox dos termos marcado ou não; usuário visitante ou autenticado; se escolhe “Checkout as Guest”; se os oito campos do Billing estão preenchidos; e se o e-mail é válido.

Nas linhas de **efeito**, a tabela marca o que deve acontecer: ficar no carrinho com o modal “Terms of service”; ir para `/login`; abrir o one page checkout; avançar ao Passo 2; ou permanecer no Passo 1 com mensagens de erro.

Em resumo: a coluna **R1** é checkout sem termos; **R2** visitante; **R3** autenticado; **R4** billing válido; **R5** billing em branco; **R6** e-mail inválido. Foi assim que montamos os seis casos.

### Páginas 117–119 — Tabela de registros (CT05 e CT06)

`[página 117]`

Agora a tabela de **registros automáticos**. Cada linha tem: ID do caso, funcionalidade, o que foi testado, entradas, valor, resultado esperado, Testador 1 — eu no manual — e Testador 2 — o Selenium.

No **CT05.1**, código válido: esperado desconto e total recalculado. No manual: **bloqueado**. No automático: **pendente**, `it.skip`, porque não há código válido publicado.

**CT05.2, 05.3 e 05.4:** cupom inexistente, gift card inexistente e cupom em branco. Esperado a mensagem de cupom não aplicado e totais iguais. Os três: **passei** no manual e **executado com sucesso** no automático, em cerca de um segundo cada.

`[páginas 118–119]`

**CT05.5 e 05.6:** gift card só com espaços e carrinho vazio — também passaram.

Começa a **US006**. **CT06.1** sem termos: modal e permanece em `/cart` — passou. **CT06.2** visitante e **CT06.3** autenticado — passaram, com observação de URL. **CT06.4** billing válido — passou.

**CT06.5 e CT06.6** — billing em branco e e-mail inválido — também passaram, mas a coluna do automático diz: **após a correção do script SCR-01**, ver Figuras 37 e 38. Ou seja: o sistema estava certo; o teste é que falhava.

### Páginas 134–137 — SCR-01, Figuras 37–38 e SCR-02

`[página 134 — tabela do SCR-01]`

Esta tabela de incidente do **SCR-01** tem as colunas: ID, Status, Responsável, Prioridade, Descrição e quem corrigiu.

Leia comigo: ID **SCR-01**; status **Corrigido**; responsável **eu**; prioridade **alta**, porque bloqueava dois CTs. A descrição: nas primeiras execuções, CT06.5 e CT06.6 falhavam porque o script lia as mensagens do Billing **antes** de elas aparecerem. No one page checkout, o Continue manda os dados por **AJAX** — “Loading next step...” — e as mensagens só vêm na resposta. A correção foi esperar a mensagem, o alerta ou o Passo 2. Isso é defeito do **script**, não do Demo Web Shop.

`[páginas 135–136]`

A **Figura 37** é a evidência do CT06.5 depois da correção: Billing em branco, as **oito** mensagens de obrigatoriedade, e a tela **ainda no Passo 1**.

A **Figura 38** é o CT06.6: e-mail `usuario.com`, mensagem **“Wrong email”**, sem ir para o Passo 2.

`[página 137 — SCR-02]`

A tabela do **SCR-02**: também **Corrigido**, prioridade média. A primeira versão do CT02.4 cobrava o texto do campo de busca depois da consulta — critério que **não** está na saída esperada da seção 3.2. A asserção extra foi removida. De novo: falha do teste, não do sistema. Por isso SCR-01 e SCR-02 **não** entram no zero por cento de correção do produto.

### Vídeo

`[tocar suite-automatizada.mp4]`

Agora a suíte com Firefox visível. Enquanto roda: a maior parte passa; falham os limites do cadastro, a paginação e o HDD — os incidentes que o grupo já mostrou; três ficam pending: CT03.12, CT04.8 e o **CT05.1**.

### Páginas 141–143 — Finalização e Tabela 15

`[página 141]`

Na **Finalização**, o texto explica duas bases: **executados**, cinquenta e cinco; e **total**, cinquenta e oito, incluindo os três bloqueados. O Relatório Resumo resume o projeto, as datas 19/11/2026 e que as duas modalidades deram quarenta e seis a nove.

`[página 142 — Relatório Resumo e Tabela 15]`

Nos percentuais do resumo: **94,83%** executados — 55 de 58; **83,64%** de sucesso — 46 de 55; **16,36%** de erro; e **0%** corrigido pelo desenvolvedor.

A **Tabela 15** compara três colunas: **Manual**, **Automático** e **Consolidado**. Em cada modalidade: 58 criados, 55 executados, 3 bloqueados, 46 aprovados, 9 reprovados. No consolidado, 45 passaram nas duas e 10 falharam em pelo menos uma — porque CT01.15 e CT02.1 divergiram entre manual e automático.

`[página 143]`

Nas **Conclusões**, o ciclo completo de caixa preta em sistema real: especificar, derivar, executar nas duas modalidades, registrar incidentes e fechar o relatório.

### Páginas 146–147 (opcional)

`[páginas 146–147, se sobrar tempo]`

Na minha percepção: o ambiente limitou o CT05.1; o SCR-01 mostrou que AJAX exige espera explícita; e o Page Object transforma cada saída esperada num oráculo preciso.

### Fechamento

A suíte está no GitHub: **GabrielSTCC/demowebshop-testes**. Com isso encerramos. Obrigado.

---

## Mapa rápido

| Página | O que explicar |
|---|---|
| 32 | Lista M1: para que serve cada ferramenta |
| 33–35 | Tabela 1 (quem faz o quê) e Tabela 2 (suas atividades) |
| 61 | Figura 10 + Tabela 8.5: causas C1–C3 → efeitos E1–E3 → CTs |
| 62 | Tabela 7.6: colunas CT06.1–06.6, causas e efeitos |
| 117–119 | Linhas da tabela de registro: esperado × manual × automático |
| 134–137 | Colunas do SCR-01; Figuras 37–38; SCR-02 |
| vídeo | 46 / 9 / 3 |
| 141–142 | Bases 55 e 58; percentuais; colunas da Tabela 15 |
| 143 | Conclusões |

## Dicas

- Em cada tabela, **aponte com o cursor** a coluna ou linha enquanto fala.
- Se passar de 3 min de fala, enxugue a página 62 (diga só “seis colunas = seis CTs”) e pule 146–147.
- Mantenha sempre: 61 (R1–R4), 117 (CT05.1), 134–136 (SCR-01 + figuras) e 142 (Tabela 15).
