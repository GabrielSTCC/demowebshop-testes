# Execução manual de testes — Demo Web Shop (Tricentis)

- **Data/hora da execução:** 19/11/2026, ~18:43 a ~18:58 (UTC-3)
- **Site:** https://demowebshop.tricentis.com
- **Navegador:** navegador embutido do Cursor (Chromium/Electron)
- **Evidências:** `evidencias/manual/CTxx.y.png` (CT06.2 tem dois prints: `CT06.2-passo4.png` e `CT06.2.png`)
- **Resumo:** 58 CTs — 46 Passou, 9 Falhou, 3 Bloqueado.

**Observações de método**
- Entradas longas (254/255/256/999 caracteres) foram preenchidas via JavaScript (`'a'.repeat(n)`).
- E-mails de cadastro no padrão `vv+AAAAMMDDhhmmss@teste.com`.
- Conta do CT01.1 reaproveitada no CT02.4: `vv+20261119184325@teste.com` / `Teste12`.

| ID | US | Entrada(s) | Resultado esperado | Resultado obtido | Status | Evidência |
|---|---|---|---|---|---|---|
| CT01.1 | US001 | Dados válidos | "Your registration completed" | `/registerresult/1`, "Your registration completed" | Passou | CT01.1.png |
| CT01.2 | US001 | First name vazio | "First name is required." | Mensagem exibida | Passou | CT01.2.png |
| CT01.3 | US001 | Last name vazio | "Last name is required." | Mensagem exibida | Passou | CT01.3.png |
| CT01.4 | US001 | Email vazio | "Email is required." | Mensagem exibida | Passou | CT01.4.png |
| CT01.5 | US001 | Password vazia | "Password is required." | Exibida, mais "The password and confirmation password do not match." | Passou (obs.) | CT01.5.png |
| CT01.6 | US001 | Email `joao@.com` | "Wrong email" | Mensagem exibida | Passou | CT01.6.png |
| CT01.7 | US001 | Email já cadastrado em maiúsculas | "The specified email already exists" | Mensagem exibida | Passou | CT01.7.png |
| CT01.8 | US001 | Password com 5 caracteres | "The password should have at least 6 characters." | Mensagem exibida | Passou | CT01.8.png |
| CT01.9 | US001 | Confirm diferente (só caixa) | "The password and confirmation password do not match." | Mensagem exibida | Passou | CT01.9.png |
| CT01.10 | US001 | Confirm password vazio | "Password is required." | Mensagem exibida | Passou | CT01.10.png |
| CT01.11 | US001 | Limite inferior (1/1/6), sem Gender | Cadastro concluído | "Your registration completed" | Passou | CT01.11.png |
| CT01.12 | US001 | Nome/Sobrenome/Senha com 254 caracteres | "Your registration completed" | `/errorpage.htm?aspxerrorpath=/register`, "We're sorry, an internal error occurred."; conta criada | Falhou | CT01.12.png |
| CT01.13 | US001 | 255 caracteres | "Your registration completed" | Mesma página de erro; conta criada e autenticada | Falhou | CT01.13.png |
| CT01.14 | US001 | First name com 256 | Erro HTTP 500, sem conta | "Your registration completed"; conta criada | Falhou | CT01.14.png |
| CT01.15 | US001 | Last name com 999 | Erro HTTP 500, sem conta | Página de erro; conta criada e autenticada | Falhou | CT01.15.png |
| CT01.16 | US001 | Password/Confirm com 256 | Erro HTTP 500 | "Your registration completed" | Falhou | CT01.16.png |
| CT02.1 | US002 | `computer` (visitante) | Grade, Position, no máximo 6 por página | `/search?q=computer`, 4 produtos, Position, "Display 8 per page" | Passou (obs.) | CT02.1.png |
| CT02.2 | US002 | `ab` | "Search term minimum length is 3 characters" | Mensagem exibida, sem produtos | Passou | CT02.2.png |
| CT02.3 | US002 | `com` | No máximo 6 por página | 7 produtos numa página, sem paginação, "Display 8 per page" | Falhou | CT02.3.png |
| CT02.4 | US002 | `  COMP  ` (logado) | Trim + case-insensitive, no máximo 6 por página | 7 resultados, 8 por página, sem paginação (trim e caixa OK) | Falhou | CT02.4.png |
| CT02.5 | US002 | Vazio | Alerta "Please enter some search keyword" | Alerta exibido, permanece em `/` | Passou | CT02.5.png |
| CT02.6 | US002 | 5 espaços | Alerta "Please enter some search keyword" | Sem alerta; `/search` com "Search term minimum length is 3 characters" | Falhou | CT02.6.png |
| CT02.7 | US002 | `xyz999` | "No products were found that matched your criteria." | Mensagem exibida | Passou | CT02.7.png |
| CT02.8 | US002 | 254 `x` | Sem erro no servidor | "No products were found that matched your criteria." | Passou | CT02.8.png |
| CT02.9 | US002 | 255 `x` | Sem erro no servidor | Mesma mensagem | Passou | CT02.9.png |
| CT02.10 | US002 | 256 `x` | Sem HTTP 500 | Mesma mensagem, sem erro | Passou | CT02.10.png |
| CT03.1 | US003 | Gift card válido, Qty 1 | "The product has been added to your shopping cart", contador +1 | Mensagem exibida; contador (0)→(1); `/cart` com From/For, 5.00 | Passou | CT03.1.png |
| CT03.2 | US003 | Message vazia, Qty 2 | Adicionado | Contador (1)→(3) | Passou | CT03.2.png |
| CT03.3 | US003 | Recipient's Name vazio | "Enter valid recipient name" | Mensagem exibida | Passou | CT03.3.png |
| CT03.4 | US003 | Recipient's Email inválido | "Enter valid recipient email" | Mensagem exibida | Passou | CT03.4.png |
| CT03.5 | US003 | Your Name vazio | "Enter valid sender name" | Mensagem exibida | Passou | CT03.5.png |
| CT03.6 | US003 | Your Email inválido | "Enter valid sender email" | Mensagem exibida | Passou | CT03.6.png |
| CT03.7 | US003 | Quatro campos vazios | Quatro mensagens | Quatro mensagens exibidas | Passou | CT03.7.png |
| CT03.8 | US003 | Qty 0 | "Quantity should be positive" | Mensagem exibida; contador inalterado | Passou | CT03.8.png |
| CT03.9 | US003 | Qty -1 | "Quantity should be positive" | Mensagem exibida | Passou | CT03.9.png |
| CT03.10 | US003 | Qty 1.5 | "Quantity should be positive" | Mensagem exibida | Passou | CT03.10.png |
| CT03.11 | US003 | Qty vazia | "Quantity should be positive" | Mensagem exibida | Passou | CT03.11.png |
| CT03.12 | US003 | Gift card sem estoque | "Out of stock", botão oculto | Não executado: não há gift card virtual com estoque zero | Bloqueado | — |
| CT04.1 | US004 | Configuração padrão, Qty 1 | Opções obrigatórias pré-selecionadas; sucesso, contador +1 | HDD sem pré-seleção e Office já marcado; "Please select HDD"; nada adicionado | Falhou | CT04.1.png |
| CT04.2 | US004 | 400 GB, 8 GB, Windows 10, 3 softwares, Qty 2 | Adicionado; total = 2 × unitário | Contador (3)→(5); unitário 1500.00; total 3000.00 | Passou (obs.) | CT04.2.png |
| CT04.3 | US004 | Qty 0 | "Quantity should be positive" | Mensagem exibida | Passou | CT04.3.png |
| CT04.4 | US004 | Qty -1 | "Quantity should be positive" | Mensagem exibida | Passou | CT04.4.png |
| CT04.5 | US004 | Qty 1.5 | "Quantity should be positive" | Mensagem exibida | Passou | CT04.5.png |
| CT04.6 | US004 | Qty `abc` | "Quantity should be positive" | Mensagem exibida | Passou | CT04.6.png |
| CT04.7 | US004 | Qty vazia | "Quantity should be positive" | Mensagem exibida | Passou | CT04.7.png |
| CT04.8 | US004 | Computador sem estoque | "Out of stock", botão oculto | Não executado: não há produto com estoque zero | Bloqueado | — |
| CT05.1 | US005 | Código válido | Total reduzido, barra verde | Não executado: não há cupom/gift card válido publicado | Bloqueado | — |
| CT05.2 | US005 | Cupom `INVALIDO123` | "The coupon code you entered couldn't be applied to your order"; totais inalterados | Mensagem exibida; Sub-Total 10.00, Total 10.00; livro mantido | Passou | CT05.2.png |
| CT05.3 | US005 | Gift card `ABCDEFGH` | Mesma mensagem; totais inalterados | Mensagem exibida no bloco Gift Cards; totais inalterados | Passou | CT05.3.png |
| CT05.4 | US005 | Cupom em branco | Mesma mensagem | Mensagem exibida; totais inalterados | Passou | CT05.4.png |
| CT05.5 | US005 | Gift card com 5 espaços | Mesma mensagem | Mensagem exibida; totais inalterados | Passou | CT05.5.png |
| CT05.6 | US005 | Carrinho vazio | "Your Shopping Cart is empty!"; blocos ocultos | Mensagem exibida; blocos ausentes do DOM | Passou | CT05.6.png |
| CT06.1 | US006 | Termos desmarcados | Permanece em `/cart`; modal "Terms of service" | Modal com "Please accept the terms of service before the next step."; URL `/cart` | Passou | CT06.1.png |
| CT06.2 | US006 | Visitante, termos marcados | `/login` com 3 opções → `/onepagecheckout` Passo 1 | `/login/checkoutasguest?returnUrl=%2Fcart` com as 3 opções; depois `/onepagecheckout` com Billing Address e 6 etapas | Passou (obs.) | CT06.2-passo4.png, CT06.2.png |
| CT06.3 | US006 | Cliente autenticado, termos marcados | Direto para `/onepagecheckout` com dados pré-carregados | Direto para `/onepagecheckout`; First/Last name e Email preenchidos | Passou (obs.) | CT06.3.png |
| CT06.4 | US006 | Billing válido | Passo 2 expandido, pedido não finalizado | Passo 2 (Shipping Address) ativo; sem `/checkout/completed` | Passou | CT06.4.png |
| CT06.5 | US006 | Billing em branco | 8 mensagens de obrigatoriedade | As 8 mensagens exibidas; não avança | Passou | CT06.5.png |
| CT06.6 | US006 | Email `usuario.com` | "Wrong email" | "Wrong email" junto ao campo; não avança | Passou | CT06.6.png |

## Divergências encontradas

### INC-01 — Cadastro com 254/255 caracteres retorna página de erro e cria a conta (CT01.12, CT01.13)
- **Passos:** abrir `/register`; preencher First name, Last name e Password/Confirm com 254 (ou 255) caracteres e e-mail único; clicar em *Register*.
- **Esperado (RN02/RN05):** aceitar até 255 caracteres e exibir "Your registration completed".
- **Obtido:** redireciona para `/errorpage.htm?aspxerrorpath=/register` ("We're sorry, an internal error occurred."), mas a conta é criada e a sessão fica autenticada.

### INC-02 — Limites de 256/999 caracteres não se comportam como documentado (CT01.14, CT01.15, CT01.16)
- **CT01.14** (First name 256): esperado HTTP 500 sem conta; obtido "Your registration completed".
- **CT01.15** (Last name 999): página de erro, mas a conta foi criada e autenticada (RN07 viola a não persistência).
- **CT01.16** (Password 256): esperado HTTP 500; obtido "Your registration completed".

### INC-03 — Busca ignora o limite de 6 resultados por página (CT02.3, CT02.4)
- **Passos:** buscar `com` (ou `  COMP  ` logado).
- **Esperado (RN10):** paginação a cada 6 itens.
- **Obtido:** 7 produtos numa única página, "Display 8 per page", sem paginação.

### INC-04 — Busca só com espaços não exibe o alerta (CT02.6)
- **Passos:** digitar 5 espaços em *Search store* e clicar em *Search*.
- **Esperado (RN07 da US002):** alerta "Please enter some search keyword".
- **Obtido:** navega para `/search` com "Search term minimum length is 3 characters".

### INC-05 — Build your own computer não adiciona com a configuração padrão (CT04.1)
- **Passos:** acessar `/build-your-own-computer`, manter os padrões (desmarcando o Office), Qty 1, *Add to cart*.
- **Esperado (RN19):** opções obrigatórias pré-selecionadas e adição com sucesso.
- **Obtido:** HDD sem pré-seleção; mensagem "Please select HDD"; nada adicionado.

## Observações adicionais (não são divergências de CT)
- CT03.1: o texto de Message não aparece na linha do carrinho (só From/For).
- CT04.2: preço unitário no carrinho 1500.00; o preço exibido na página do produto permaneceu 1200.00 ao trocar opções (não confirmado como defeito).
- CT06.2: a tela intermediária usa a URL `/login/checkoutasguest?returnUrl=%2Fcart`, não `/login` puro.
- CT06.3: o endereço do guest checkout anterior foi associado à conta nova; foi removido em `/customer/addresses` e o caso repetido. A exclusão do endereço gerou `/errorpage.htm?aspxerrorpath=/customer/addressdelete/<id>`, embora o endereço tenha sido removido.
