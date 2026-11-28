# Script — Gabriel Santos Teixeira

**Base:** roteiro enviado pela colega (Bloco 5), adaptado  
**Quem passa a bola:** Raquel (não Ana Lívia)  
**Documento:** `_Trabalho_V_V_Teste_FINAL.pdf`  
**Vídeo:** `docs/apresentacao/suite-automatizada.mp4`

Avance a página quando aparecer `[página …]`. O texto abaixo é o que você fala.

---

## 5.1 US005 — Cupom / gift card (CT05.1 a CT05.6)

`[páginas 61 e 117 — grafo/tabela da US005 e, se quiser, a linha CT05.1 na tabela de registros]`

Obrigado, Raquel. Boa noite, professora, boa noite, pessoal. Eu fiquei responsável pelas User Stories **US005** e **US006**, pela construção e execução da suíte automatizada para todo o projeto e pela consolidação do relatório final.

Começando pela **US005** — aplicar cupom de desconto ou código de gift card no carrinho, regida pelas regras **RN25 a RN31**. Derivei **6** casos de teste, CT05.1 a CT05.6, combinando classes de equivalência, valores limite — 0 itens versus 1 ou mais no carrinho, e o comprimento útil do código depois do trim — e um grafo causa-efeito com **3 causas, 3 efeitos e 4 regras** de decisão.

O **CT05.1** — aplicar cupom ou gift card válido com espaços nas bordas, como `' 50off '` ou `'GC-100-VALIDO'` — ficou **bloqueado** no manual e **pendente** (`it.skip`) no automático, porque o Demo Web Shop é ambiente público, sem códigos válidos publicados, e os exemplos da Parte 1 eram fictícios.

Todos os **5** casos executáveis, CT05.2 a CT05.6, foram **100% aprovados** nas duas modalidades. Testamos cupom inexistente (`INVALIDO123` no CT05.2), gift card inexistente (`ABCDEFGH` no CT05.3), cupom em branco (CT05.4) e gift card só com 5 espaços (CT05.5). Em todos eles, como os dois botões compartilham o mesmo componente global de validação (**RN28**), o sistema exibiu exatamente *“The coupon code you entered couldn't be applied to your order”* e manteve produtos e valores do carrinho intactos. Já no **CT05.6**, com carrinho vazio, exibiu *“Your Shopping Cart is empty!”* e ocultou os blocos de inserção de códigos.

---

## 5.2 US006 — Checkout, termos e Billing (CT06.1 a CT06.6)

`[páginas 62 e 118–119 — tabela da US006 e registros CT06]`

Na **US006** — iniciar checkout com aceite dos Termos de Serviço e validação de Billing Address, regras **RN32 a RN36** — derivei mais **6** casos, CT06.1 a CT06.6. Como as entradas são sobretudo booleanas ou de obrigatoriedade e formato, a cobertura veio de classes de equivalência e de um grafo causa-efeito com **5 causas, 7 efeitos e 6 regras** de decisão.

Todos os **6** casos foram **100% aprovados** no manual e no automático.

No **CT06.1**, ao clicar em Checkout sem marcar o checkbox *Terms of service*, o sistema bloqueia o avanço em `/cart` e abre o modal *Terms of service* com a mensagem *“Please accept the terms of service before the next step.”*

No **CT06.2**, como visitante com os termos aceitos, o sistema vai para a tela intermediária — URL `/login/checkoutasguest?returnUrl=%2Fcart` — com as três opções: Checkout as Guest, Register e Returning Customer. Ao escolher Checkout as Guest, segue para `/onepagecheckout` no Passo 1, com as 6 etapas visíveis.

No **CT06.3**, como cliente autenticado com termos aceitos, o avanço vai direto para `/onepagecheckout` com o Billing pré-carregado. Observação do manual: o site público mantém estado compartilhado, e um endereço residual de outro checkout apareceu na conta nova. Removemos em `/customer/addresses` e repetimos o caso — a exclusão removeu o endereço, mas mostrou uma página de erro interno.

Nos **CT06.4, CT06.5 e CT06.6** testamos o Passo 1, Billing Address: com os 8 campos válidos (CT06.4), o sistema salva a cobrança e expande o Passo 2, Shipping Address, sem finalizar o pedido; com os 8 campos em branco (CT06.5), exibe as 8 mensagens vermelhas de obrigatoriedade; e com e-mail inválido `usuario.com` (CT06.6), exibe *“Wrong email”* e mantém o usuário no Passo 1.

---

## 5.3 Suíte automatizada e SCR-01 / SCR-02

`[página 32 — ambiente/stack; depois 134–137 — SCR-01, Figuras 37–38, SCR-02]`

`[página 32]`

Sobre a suíte automatizada: foi construída na estação **M1** (Arch Linux) com **Node.js v24**, **selenium-webdriver 4.53**, **geckodriver**, **Mocha 11.8** e asserções nativas `node:assert/strict`, controlando o **Firefox 159** em headless — e também em modo visível para demonstração.

Estruturamos o projeto com o padrão **Page Object** (`tests/paginas/` e `tests/specs/`), separando o mapeamento de elementos e ações das páginas das especificações de cada User Story. Isso **trouxe** organização, reuso e manutenção mais fácil, mantendo o teste de caixa preta: o Selenium só interage com a interface, como um usuário. Para evitar interferência no ambiente público, cada spec abre um Firefox limpo; a suíte da US006 limpa cookies antes de cada teste para isolar o carrinho; e os cadastros geram e-mails únicos com timestamp. A suíte completa executa os **58** casos — 55 rodados e 3 com `it.skip` — em cerca de **2 minutos**, com screenshots automáticos.

`[tocar suite-automatizada.mp4 — opcional aqui ou depois dos SCRs; se preferir, toque agora e volte às páginas 134–137]`

`[página 134]`

Durante o desenvolvimento da automação, detectamos e corrigimos **dois** defeitos nos próprios scripts, documentados como **SCR-01** e **SCR-02**.

O **SCR-01** ocorreu nos CT06.5 e CT06.6: o botão Continue do One Page Checkout envia os dados por **AJAX** — aparece *“Loading next step...”* — e a primeira versão do script lia as mensagens de validação **antes** de o servidor responder, gerando falso negativo. Corrigimos trocando leitura imediata por **esperas explícitas** (`wait`) pela mensagem de erro ou pelo avanço de etapa.

`[páginas 135–136]`

A Figura **37** é o CT06.5 depois da correção: billing em branco e as oito mensagens. A Figura **38** é o CT06.6: *“Wrong email”*.

`[página 137]`

O **SCR-02** ocorreu na primeira versão do CT02.4, que tinha uma asserção extra verificando se o texto digitado permanecia no campo de busca após a consulta — critério que **não** existia na especificação e que foi removido.

---

## 5.4 Síntese, indicadores e conclusão

`[páginas 141–143 — Finalização, Tabela 15 e Conclusões]`

Para encerrar, a síntese do ciclo de testes:

Dos **58** casos criados, **55** foram executados (**94,83%**) e **3** ficaram bloqueados/pendentes (**5,17%**).

Em **ambas** as modalidades — manual e automatizada — obtivemos **46** aprovações (**83,64%** dos executados) e **9** reprovações (**16,36%**), coincidindo em **53** dos 55 casos rodados.

Na visão consolidada — união entre manual e automático — **45** casos aprovados nas duas modalidades e **10** casos distintos com divergência (**18,18%**), agrupados nos **5** incidentes do sistema (INC-01 a INC-05), que permanecem **Abertos** por ser sistema de terceiros, sem acesso para correção.

Esse trabalho deixou **cinco** lições para a atuação em Engenharia de Software:

1. **A especificação também deve ser verificada** — encontrar ambiguidades e regras duplicadas antes da execução reduz custos.  
2. **Os valores-limite concentram os defeitos críticos** — na US001, todas as falhas estavam nos limites superiores e expuseram integridade ao gravar a conta antes do erro interno.  
3. **Nem toda reprovação é defeito de código** — cabe ao testador classificar com neutralidade o que é bug do sistema (como o HTTP 500 após persistência), o que é ajuste de especificação (paginação de 8 itens, HDD sem pré-seleção) e o que é falha do próprio script.  
4. **Manual e automatizado se complementam** — a automação dá velocidade, repetibilidade e rigor (como a paginação no CT02.1); a observação humana ainda pega efeito fora do oráculo (como a conta logada no CT01.15).  
5. **O ambiente condiciona a cobertura** — daí a importância de homologação com massa de dados controlada em projetos reais.

A suíte está no GitHub: **GabrielSTCC/demowebshop-testes**. Com isso encerramos. Obrigado.

---

## Mapa página ↔ trecho

| Quando falar | Página |
|---|---|
| Abertura + US005 (grafo, CT05.1 bloqueado, 5/5 ok) | **61** (e **117** se quiser a linha CT05.1) |
| US006 caso a caso | **62**, depois **118–119** |
| Stack / Page Object | **32** |
| Vídeo da suíte | `suite-automatizada.mp4` |
| SCR-01, Figuras 37–38, SCR-02 | **134–137** |
| Números + 5 lições | **141–143** |

## Ordem sugerida na tela

**61 → 117 → 62 → 118–119 → 32 → vídeo → 134 → 135–136 → 137 → 141–143**
