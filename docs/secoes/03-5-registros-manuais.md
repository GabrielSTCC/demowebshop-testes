## 3.5 Registros dos Casos de Testes Manuais

A Tabela 7 registra os 58 casos de teste definidos na seção 3.2, com o resultado de cada execução. As colunas de resultado seguem a convenção do plano (seção 3.1):

- **Testador 1** — integrante responsável pela US, em execução **manual** no navegador Chromium (US001: Denise; US002: Naum; US003: Raquel; US004: Ana Lívia; US005 e US006: Gabriel). **[EDITÁVEL — distribuição sugerida.]**
- **Testador 2** — execução **automatizada** pela suíte Selenium WebDriver + Mocha no Firefox 159.0.1 (detalhes na seção 3.7).
- **Testador 3** — reservado para uma reexecução; ainda não há dados.

Todas as execuções ocorreram em **19/11/2026** no sistema público https://demowebshop.tricentis.com. Nos e-mails de cadastro, `AAAAMMDDhhmmss` é substituído pela data/hora da execução, o que garante um endereço único a cada execução (ex.: `vv+20261119184325@teste.com`). "Executado com sucesso, com observação" indica que o resultado esperado foi atendido, mas houve um comportamento adicional digno de registro.

**Tabela 7: Casos de teste**

| ID | Funcionalidade | Descrição | Entradas | Valor da Entrada | Resultado esperado | Resultado do Testador 1 (responsável pela US – manual) | Resultado do Testador 2 (execução automática – Selenium) | Resultado do Testador 3 (reexecução) |
|---|---|---|---|---|---|---|---|---|
| CT01.1 | Cadastro de cliente (US001) | Cadastro com dados válidos (V.I.+1) | Gender; First name; Last name; Email; Password; Confirm password | Female; "Lu"; "Sá"; vv+AAAAMMDDhhmmss@teste.com; "Teste12"; "Teste12" | "Your registration completed"; cliente autenticado | Denise – Data da Execução: 19/11/2026 – Executado com sucesso | Data da Execução: 19/11/2026 – Executado com sucesso | A preencher |
| CT01.2 | Cadastro de cliente (US001) | Verificar a validação do First name vazio | First name (demais campos com dados-base) | "" (vazio) | "First name is required."; cadastro não concluído | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.3 | Cadastro de cliente (US001) | Verificar a validação do Last name vazio | Last name | "" (vazio) | "Last name is required."; cadastro não concluído | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.4 | Cadastro de cliente (US001) | Verificar a validação do Email vazio | Email | "" (vazio) | "Email is required."; cadastro não concluído | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.5 | Cadastro de cliente (US001) | Verificar a validação da Password vazia | Password; Confirm password | "" (vazio); "Senha123" | "Password is required."; cadastro não concluído | Denise – 19/11/2026 – Executado com sucesso, com observação: também exibe "The password and confirmation password do not match." | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.6 | Cadastro de cliente (US001) | Verificar Email em formato inválido | Email | "joao@.com" | "Wrong email"; cadastro não concluído | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.7 | Cadastro de cliente (US001) | Verificar Email já cadastrado, informado em maiúsculas | Email (1º e 2º cadastro) | vv+AAAAMMDDhhmmss@teste.com; VV+AAAAMMDDHHMMSS@TESTE.COM | 2º cadastro: "The specified email already exists"; sem segunda conta | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.8 | Cadastro de cliente (US001) | Verificar Password com 5 caracteres (V.I.−1) | Password; Confirm password | "Abc12"; "Abc12" | "The password should have at least 6 characters." | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.9 | Cadastro de cliente (US001) | Verificar Confirm password diferente apenas na caixa | Password; Confirm password | "Senha123"; "senha123" | "The password and confirmation password do not match." | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.10 | Cadastro de cliente (US001) | Verificar Confirm password vazio | Password; Confirm password | "Senha123"; "" (vazio) | "Password is required." no Confirm password | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.11 | Cadastro de cliente (US001) | Cadastro no limite inferior (V.I.), sem Gender | Gender; First name; Last name; Email; Password/Confirm | (nenhum); "A"; "7"; vv+AAAAMMDDhhmmss@teste.com; "abc123" | "Your registration completed"; cliente autenticado | Denise – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT01.12 | Cadastro de cliente (US001) | Cadastro com 254 caracteres (V.S.−1) | First name; Last name; Password/Confirm | 'a'.repeat(254); 'b'.repeat(254); 'c'.repeat(254) | "Your registration completed"; cliente autenticado | Denise – 19/11/2026 – **Falhou**: página "We're sorry, an internal error occurred."; conta criada – ver Figura 12 | 19/11/2026 – **Falhou**: página de erro interno (HTTP 500) – ver Figura 27 | A preencher |
| CT01.13 | Cadastro de cliente (US001) | Cadastro com 255 caracteres (V.S.) | First name; Last name; Password/Confirm | 'a'.repeat(255); 'b'.repeat(255); 'c'.repeat(255) | "Your registration completed"; cliente autenticado | Denise – 19/11/2026 – **Falhou**: mesma página de erro; conta criada e autenticada – ver Figura 13 | 19/11/2026 – **Falhou**: página de erro interno (HTTP 500) – ver Figura 28 | A preencher |
| CT01.14 | Cadastro de cliente (US001) | First name com 256 caracteres (V.S.+1) | First name | 'a'.repeat(256) | Erro HTTP 500; nenhuma conta criada (RN02) | Denise – 19/11/2026 – **Falhou**: "Your registration completed"; conta criada – ver Figura 14 | 19/11/2026 – **Falhou**: cadastro concluído – ver Figura 29 | A preencher |
| CT01.15 | Cadastro de cliente (US001) | Last name com 999 caracteres (valor robusto) | Last name | 'b'.repeat(999) | Erro HTTP 500; nenhuma conta criada (RN02) | Denise – 19/11/2026 – **Falhou**: página de erro exibida, mas conta criada e autenticada – ver Figura 15 | 19/11/2026 – Executado com sucesso (o script verifica apenas a página de erro, não a criação da conta) – ver Figura 30 | A preencher |
| CT01.16 | Cadastro de cliente (US001) | Password com 256 caracteres (V.S.+1) | Password; Confirm password | 'c'.repeat(256); 'c'.repeat(256) | Erro HTTP 500; nenhuma conta criada (RN05) | Denise – 19/11/2026 – **Falhou**: "Your registration completed" – ver Figura 16 | 19/11/2026 – **Falhou**: cadastro concluído – ver Figura 31 | A preencher |
| CT02.1 | Busca de produtos (US002) | Busca válida como visitante | Search store | "computer" | /search?q=computer; grade; Position; no máximo 6 por página | Naum – 19/11/2026 – Executado com sucesso, com observação: 4 produtos em grade, Position, seletor "Display 8 per page" – ver Figura 17 | 19/11/2026 – **Falhou**: tamanho de página "8" em vez de "6" – ver Figura 32 | A preencher |
| CT02.2 | Busca de produtos (US002) | Termo com 2 caracteres (V.I.−1) | Search store | "ab" | "Search term minimum length is 3 characters"; nenhum produto | Naum – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT02.3 | Busca de produtos (US002) | Termo com 3 caracteres (V.I.) | Search store | "com" | Grade com os produtos que contêm "com"; Position; 6 por página | Naum – 19/11/2026 – **Falhou**: 7 produtos numa única página, "Display 8 per page" – ver Figura 18 | 19/11/2026 – **Falhou**: 7 itens na página (máximo 6) – ver Figura 33 | A preencher |
| CT02.4 | Busca de produtos (US002) | Termo com espaços nas bordas e maiúsculas, autenticado (V.I.+1) | Search store (cliente autenticado) | "  COMP  " | Busca por "COMP" sem distinção de caixa; grade; Position; 6 por página | Naum – 19/11/2026 – **Falhou**: trim e caixa corretos, mas 7 resultados numa página, 8 por página – ver Figura 19 | 19/11/2026 – **Falhou**: 7 itens na página (máximo 6) – ver Figura 34 | A preencher |
| CT02.5 | Busca de produtos (US002) | Campo de busca vazio | Search store | "" (vazio) | Alerta "Please enter some search keyword"; sem consulta | Naum – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT02.6 | Busca de produtos (US002) | Campo de busca apenas com espaços | Search store | "     " (5 espaços) | Alerta "Please enter some search keyword"; sem consulta | Naum – 19/11/2026 – **Falhou**: sem alerta; /search com "Search term minimum length is 3 characters" – ver Figura 20 | 19/11/2026 – **Falhou**: alerta não exibido – ver Figura 35 | A preencher |
| CT02.7 | Busca de produtos (US002) | Termo válido sem correspondência | Search store | "xyz999" | "No products were found that matched your criteria." | Naum – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT02.8 | Busca de produtos (US002) | Termo com 254 caracteres (V.S.−1) | Search store | 'x'.repeat(254) | Sem erro no servidor; "No products were found..." | Naum – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT02.9 | Busca de produtos (US002) | Termo com 255 caracteres (V.S.) | Search store | 'x'.repeat(255) | Sem erro nem truncamento; "No products were found..." | Naum – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT02.10 | Busca de produtos (US002) | Termo com 256 caracteres (V.S.+1) | Search store | 'x'.repeat(256) | Oráculo mínimo: sem HTTP 500 e sem grade (requisito omisso) | Naum – 19/11/2026 – Executado com sucesso ("No products were found...") | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.1 | Gift card virtual (US003) | Gift card com dados válidos e Message (V.I.) | Recipient's Name; Recipient's Email; Your Name; Your Email; Message; Qty | "Ana Lívia"; destinatario@teste.com; "Gabriel"; remetente@teste.com; "Feliz aniversário!"; 1 | "The product has been added to your shopping cart"; contador N+1; dados no carrinho | Raquel – 19/11/2026 – Executado com sucesso, com observação: o texto de Message não aparece na linha do carrinho | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.2 | Gift card virtual (US003) | Message vazia e Qty 2 (V.I.+1) | Message; Qty | "" (vazio); 2 | Mensagem de sucesso; contador N+2 | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.3 | Gift card virtual (US003) | Recipient's Name vazio | Recipient's Name | "" (vazio) | "Enter valid recipient name"; contador inalterado | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.4 | Gift card virtual (US003) | Recipient's Email inválido | Recipient's Email | "destinatario.com" | "Enter valid recipient email"; contador inalterado | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.5 | Gift card virtual (US003) | Your Name vazio | Your Name | "" (vazio) | "Enter valid sender name"; contador inalterado | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.6 | Gift card virtual (US003) | Your Email inválido | Your Email | "remetente@" | "Enter valid sender email"; contador inalterado | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.7 | Gift card virtual (US003) | Quatro campos obrigatórios vazios | Recipient's Name; Recipient's Email; Your Name; Your Email | "" (todos vazios); Qty 1 | As quatro mensagens de validação; contador inalterado | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.8 | Gift card virtual (US003) | Qty igual a 0 (V.I.−1) | Qty | 0 | "Quantity should be positive"; contador inalterado | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.9 | Gift card virtual (US003) | Qty negativa | Qty | −1 | "Quantity should be positive" | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.10 | Gift card virtual (US003) | Qty decimal | Qty | 1.5 | "Quantity should be positive" | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.11 | Gift card virtual (US003) | Qty vazia | Qty | "" (vazio) | "Quantity should be positive" | Raquel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT03.12 | Gift card virtual (US003) | Gift card sem estoque | Estoque do produto | 0 (estoque zerado) | "Out of stock"; Add to cart desabilitado/oculto | Raquel – 19/11/2026 – **Bloqueado**: não há gift card virtual com estoque zero no site público | 19/11/2026 – Pendente (não executável) | A preencher |
| CT04.1 | Computador personalizado (US004) | Configuração padrão, sem Software, Qty 1 (V.I.) | Processor; RAM; HDD; OS; Software; Qty | Opções pré-selecionadas; nenhum; 1 | Obrigatórios pré-selecionados; "The product has been added to your shopping cart"; N+1 | Ana Lívia – 19/11/2026 – **Falhou**: HDD sem pré-seleção (Office já marcado); "Please select HDD"; nada adicionado – ver Figura 21 | 19/11/2026 – **Falhou**: HDD sem opção pré-selecionada – ver Figura 36 | A preencher |
| CT04.2 | Computador personalizado (US004) | Configuração alterada com Software e Qty 2 (V.I.+1) | RAM; HDD; OS; Software; Qty | 8 GB; 400 GB; Windows 10; Office + Acrobat + Total Commander; 2 | Sucesso; N+2; unitário = base + acréscimos; total = 2 × unitário | Ana Lívia – 19/11/2026 – Executado com sucesso, com observação: unitário 1500.00 (inclui +15.00 do Processor); total 3000.00 | 19/11/2026 – Executado com sucesso | A preencher |
| CT04.3 | Computador personalizado (US004) | Qty igual a 0 (V.I.−1) | Qty | 0 | "Quantity should be positive"; contador inalterado | Ana Lívia – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT04.4 | Computador personalizado (US004) | Qty negativa | Qty | −1 | "Quantity should be positive" | Ana Lívia – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT04.5 | Computador personalizado (US004) | Qty decimal | Qty | 1.5 | "Quantity should be positive" | Ana Lívia – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT04.6 | Computador personalizado (US004) | Qty não numérica | Qty | "abc" | "Quantity should be positive" | Ana Lívia – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT04.7 | Computador personalizado (US004) | Qty vazia | Qty | "" (vazio) | "Quantity should be positive" | Ana Lívia – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT04.8 | Computador personalizado (US004) | Computador sem estoque | Estoque do produto | 0 (estoque zerado) | "Out of stock"; Add to cart desabilitado/oculto | Ana Lívia – 19/11/2026 – **Bloqueado**: produto está In stock; zerar o estoque exige acesso administrativo | 19/11/2026 – Pendente (não executável) | A preencher |
| CT05.1 | Cupom e gift card (US005) | Código válido reduz o total | Discount Code; Gift Cards | " 50off "; "GC-100-VALIDO" | Linha de desconto, Total recalculado, barra verde | Gabriel – 19/11/2026 – **Bloqueado**: não há cupom nem gift card válido publicado | 19/11/2026 – Pendente (não executável) | A preencher |
| CT05.2 | Cupom e gift card (US005) | Cupom inexistente | Discount Code | "INVALIDO123" | "The coupon code you entered couldn't be applied to your order"; totais e itens inalterados | Gabriel – 19/11/2026 – Executado com sucesso (Sub-Total e Total 10.00 mantidos) | 19/11/2026 – Executado com sucesso | A preencher |
| CT05.3 | Cupom e gift card (US005) | Código de gift card inexistente | Gift Cards | "ABCDEFGH" | Mesma mensagem; totais e itens inalterados | Gabriel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT05.4 | Cupom e gift card (US005) | Cupom em branco | Discount Code | "" (vazio) | Mesma mensagem; resumo inalterado | Gabriel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT05.5 | Cupom e gift card (US005) | Gift card apenas com espaços | Gift Cards | "     " (5 espaços) | Mesma mensagem; resumo inalterado | Gabriel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT05.6 | Cupom e gift card (US005) | Carrinho vazio | Itens no carrinho | 0 | "Your Shopping Cart is empty!"; blocos de código ocultos | Gabriel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT06.1 | Checkout (US006) | Checkout sem aceite dos termos | Checkbox de termos | Desmarcado | Permanece em /cart; modal "Terms of service" com "Please accept the terms of service before the next step." | Gabriel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT06.2 | Checkout (US006) | Checkout como visitante com termos aceitos | Checkbox de termos; opção em /login | Marcado; Checkout as Guest | /login com 3 opções; /onepagecheckout no Passo 1 com as 6 etapas | Gabriel – 19/11/2026 – Executado com sucesso, com observação: URL intermediária /login/checkoutasguest?returnUrl=%2Fcart | 19/11/2026 – Executado com sucesso | A preencher |
| CT06.3 | Checkout (US006) | Checkout como cliente autenticado com termos aceitos | Conta nova; checkbox de termos | Maria Souza, vv+AAAAMMDDhhmmss@teste.com, "Senha123"; marcado | Direto para /onepagecheckout; Billing pré-carregado | Gabriel – 19/11/2026 – Executado com sucesso, com observação: foi preciso remover um endereço residual e repetir o caso | 19/11/2026 – Executado com sucesso | A preencher |
| CT06.4 | Checkout (US006) | Billing Address com dados válidos | First name; Last name; Email; Country; City; Address 1; Zip; Phone | Maria; Souza; vv+AAAAMMDDhhmmss@teste.com; Brazil; Fortaleza; Av. da Universidade, 2853; 60020-181; 85999990000 | Salva cobrança; expande o Passo 2; pedido não finalizado | Gabriel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso | A preencher |
| CT06.5 | Checkout (US006) | Billing Address com campos obrigatórios em branco | 8 campos obrigatórios | "" (todos vazios); Country = "Select country" | 8 mensagens de obrigatoriedade; permanece no Passo 1 | Gabriel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso (após correção do script, SCR-01) | A preencher |
| CT06.6 | Checkout (US006) | Billing Address com Email inválido | Email (demais válidos) | "usuario.com" | "Wrong email"; permanece no Passo 1 | Gabriel – 19/11/2026 – Executado com sucesso | 19/11/2026 – Executado com sucesso (após correção do script, SCR-01) | A preencher |

**Resumo da execução manual por US**

| US | Responsável (Testador 1) | CTs | Passou | Falhou | Bloqueado |
|---|---|---|---|---|---|
| US001 | Denise da Silva Santos | 16 | 11 | 5 | 0 |
| US002 | Naum Josafá Dieb da Silva | 10 | 7 | 3 | 0 |
| US003 | Raquel Santos Silva | 12 | 11 | 0 | 1 |
| US004 | Ana Lívia Nascimento Ramos | 8 | 6 | 1 | 1 |
| US005 | Gabriel Santos Teixeira | 6 | 5 | 0 | 1 |
| US006 | Gabriel Santos Teixeira | 6 | 6 | 0 | 0 |
| **Total** | | **58** | **46** | **9** | **3** |

As execuções manual e automática coincidem no total (46 aprovados, 9 reprovados e 3 não executados), mas não nos casos: o CT01.15 falhou só na execução manual e o CT02.1, só na automática. A explicação dessas diferenças está na seção 3.7.

### Defeitos identificados na execução manual

As figuras a seguir são as capturas de tela da execução manual (Chromium) dos casos reprovados e do CT02.1, aprovado com observação.

![Figura 12 - CT01.12: cadastro com 254 caracteres em First name, Last name e Password redireciona para a página de erro interno ("We're sorry, an internal error occurred."), embora a conta seja criada](../../evidencias/manual/CT01.12.png)

*Figura 12 - CT01.12: cadastro com 254 caracteres redireciona para a página de erro interno, embora a conta seja criada*

![Figura 13 - CT01.13: cadastro com 255 caracteres (V.S.) também resulta na página de erro interno; a conta é criada e a sessão fica autenticada](../../evidencias/manual/CT01.13.png)

*Figura 13 - CT01.13: cadastro com 255 caracteres (V.S.) resulta na página de erro interno; a conta é criada e autenticada*

![Figura 14 - CT01.14: First name com 256 caracteres é aceito e o sistema exibe "Your registration completed", com o cliente autenticado no cabeçalho](../../evidencias/manual/CT01.14.png)

*Figura 14 - CT01.14: First name com 256 caracteres é aceito ("Your registration completed"), em vez do HTTP 500 documentado*

![Figura 15 - CT01.15: Last name com 999 caracteres exibe a página de erro interno, mas a conta é criada e autenticada](../../evidencias/manual/CT01.15.png)

*Figura 15 - CT01.15: Last name com 999 caracteres exibe a página de erro interno, mas a conta é criada e autenticada*

![Figura 16 - CT01.16: Password com 256 caracteres é aceita e o cadastro é concluído](../../evidencias/manual/CT01.16.png)

*Figura 16 - CT01.16: Password com 256 caracteres é aceita e o cadastro é concluído, em vez do HTTP 500 documentado*

![Figura 17 - CT02.1: busca por "computer" lista 4 produtos em grade, ordenados por Position, com o seletor "Display 8 per page"](../../evidencias/manual/CT02.1.png)

*Figura 17 - CT02.1 (aprovado com observação): busca por "computer" lista 4 produtos em grade, ordenados por Position, com o seletor "Display 8 per page"*

![Figura 18 - CT02.3: busca por "com" exibe 7 produtos numa única página, sem paginação a cada 6 itens](../../evidencias/manual/CT02.3.png)

*Figura 18 - CT02.3: busca por "com" exibe 7 produtos numa única página ("Display 8 per page"), sem paginação a cada 6 itens*

![Figura 19 - CT02.4: busca por "  COMP  " como cliente autenticado; trim e caixa tratados, mas 7 resultados numa única página com 8 por página](../../evidencias/manual/CT02.4.png)

*Figura 19 - CT02.4: busca por "  COMP  " como cliente autenticado; trim e caixa tratados, mas 7 resultados numa única página (8 por página)*

![Figura 20 - CT02.6: busca com 5 espaços não exibe o alerta "Please enter some search keyword"; a consulta é enviada e retorna "Search term minimum length is 3 characters"](../../evidencias/manual/CT02.6.png)

*Figura 20 - CT02.6: busca com 5 espaços não exibe o alerta esperado; a consulta é enviada a /search e retorna "Search term minimum length is 3 characters"*

![Figura 21 - CT04.1: Build your own computer com o HDD sem opção pré-selecionada; ao adicionar, o sistema exibe "Please select HDD" e não inclui o produto](../../evidencias/manual/CT04.1.png)

*Figura 21 - CT04.1: Build your own computer com o HDD sem opção pré-selecionada; ao clicar em Add to cart, o sistema exibe "Please select HDD" e não inclui o produto*

### Observações da execução manual (sem reprovação de CT)

- **CT01.5:** além de "Password is required.", o sistema exibe "The password and confirmation password do not match.".
- **CT03.1:** o texto do campo Message não aparece na linha do item no carrinho, que mostra apenas remetente e destinatário (From/For).
- **CT04.2:** o preço unitário no carrinho foi 1500.00 (1200.00 de base + acréscimos de RAM, HDD, OS e Software + 15.00 do Processor padrão), e o total, 3000.00. O preço exibido na página do produto permaneceu 1200.00 ao trocar as opções (não confirmado como defeito).
- **CT06.2:** a tela intermediária usa a URL `/login/checkoutasguest?returnUrl=%2Fcart`, e não `/login` puro. As três opções (Checkout as Guest, Register e Returning Customer) estavam presentes.
- **CT06.3:** o endereço de um *guest checkout* anterior foi associado à conta nova. Ele foi removido em `/customer/addresses` e o caso foi repetido; a exclusão gerou a página de erro `/errorpage.htm?aspxerrorpath=/customer/addressdelete/<id>`, embora o endereço tenha sido removido.
