## 3.7 Registros dos Casos de Testes Automáticos

Os 58 casos de teste da seção 3.2 foram automatizados com **Selenium WebDriver** (Selenium, s.d.), versão 4.53.0 do pacote selenium-webdriver, executados pelo **Mocha** 11.8.0 (Mocha, s.d.) sobre **Node.js** v24.22.1, no **Mozilla Firefox 159.0.1** em modo *headless*. O geckodriver foi obtido automaticamente pelo Selenium Manager. A execução final ocorreu em **19/11/2026, às 18:55:48** (UTC-3), e durou cerca de 2 minutos.

**Resultado:** 58 casos — **46 aprovados** (*passing*), **9 reprovados** (*failing*) e **3 pendentes** (*pending*, os casos não executáveis CT03.12, CT04.8 e CT05.1, marcados com `it.skip`).

### Estrutura da suíte (padrão Page Object)

A suíte separa a interação com as páginas (Page Objects, sem asserções) da verificação dos resultados esperados (specs, com um `it()` por caso de teste, cujo título começa pelo ID do CT):

```
tests/
  suporte/driver.js        # cria o driver Firefox, gera e-mail único e salva a evidência de cada teste
  paginas/                 # Page Objects (sem asserts)
    PaginaBase.js          #   navegação, contador do carrinho, barra de notificação, detecção de erro interno
    RegisterPage.js        #   /register (US001)
    SearchPage.js          #   busca no cabeçalho e /search (US002)
    GiftCardPage.js        #   /5-virtual-gift-card (US003)
    ComputerPage.js        #   /build-your-own-computer (US004)
    CartPage.js            #   /cart, cupom, gift card e termos (US005 e US006)
    CheckoutPage.js        #   /login (Checkout as Guest) e /onepagecheckout (US006)
  specs/                   # um arquivo por US, um it() por CT
    us001-cadastro.spec.js ... us006-checkout.spec.js
.mocharc.cjs               # timeout de 60 s, padrão dos specs e carga do hook global
```

Principais decisões de projeto:

- **Um `it()` por CT**, com o título iniciado pelo ID (ex.: `CT01.15 - Last name com 999 caracteres gera HTTP 500`). Isso mantém a rastreabilidade direta com a Tabela 7 e com o Quadro 1.
- **Evidência automática:** um *hook* global `afterEach` (em `tests/suporte/driver.js`) salva uma captura de tela de **todo** teste executado, aprovado ou não, em `evidencias/auto/<ID>.png`.
- **Dados únicos:** a função `emailUnico()` gera `vv+<Date.now()>@teste.com`, evitando colisão com contas criadas em execuções anteriores.
- **Esperas explícitas** (`until.elementLocated`, `until.elementIsVisible`, `until.urlContains`), sem pausas fixas, para tolerar a latência do site público.
- **Casos não executáveis** declarados com `it.skip(...)` e o motivo no título, para que apareçam como *pending* no relatório.

### Como executar

```bash
npm install          # instala selenium-webdriver e mocha
npm test             # executa os 58 casos no Firefox headless
npm run test:demo    # mesma execução com o Firefox visível (HEADED=1)
npx mocha 2>&1 | tee evidencias/auto/resultado.txt   # grava a saída do console
```

A variável opcional `BASE_URL` muda o endereço do sistema (padrão: `https://demowebshop.tricentis.com`).

### Trecho de um spec real

O trecho abaixo, copiado de `tests/specs/us001-cadastro.spec.js`, mostra a função auxiliar usada pelos casos de valor limite superior (CT01.14 a CT01.16) e o caso CT01.15:

```javascript
  async function registrarComErroServidor(dados) {
    await pagina.preencher(dados);
    await pagina.registrar();

    assert.notEqual(await pagina.resultado(), SUCESSO, "cadastro foi concluído (esperado HTTP 500)");
    assert.equal(await pagina.erroServidor(), true, "página de erro do servidor (HTTP 500) não exibida");
  }

  // ...

  it("CT01.15 - Last name com 999 caracteres gera HTTP 500", async function () {
    await registrarComErroServidor(dadosBase({ lastName: "b".repeat(999) }));
  });
```

E o trecho de `tests/specs/us002-busca.spec.js` que verifica a grade de resultados (usado pelos CT02.1, CT02.3 e CT02.4):

```javascript
    assert.equal(await pagina.opcaoSelecionada("products-viewmode"), "Grid");
    assert.equal(await pagina.opcaoSelecionada("products-orderby"), "Position");
    assert.ok(titulos.length <= 6, `${titulos.length} itens na página (máximo 6)`);
    assert.equal(await pagina.opcaoSelecionada("products-pagesize"), "6", "paginação diferente de 6 por página");
```

### Trecho da saída da execução (`evidencias/auto/resultado.txt`)

```
  US002 — Buscar produtos no catálogo
    5) CT02.1 - busca válida por 'computer' como visitante
    ✔ CT02.2 - termo com 2 caracteres (V.I.-1) (791ms)
    6) CT02.3 - termo com 3 caracteres (V.I.)
    7) CT02.4 - termo '  COMP  ' com espaços e maiúsculas, autenticado (V.I.+1)
    ✔ CT02.5 - campo de busca vazio (64ms)
    8) CT02.6 - campo de busca apenas com espaços
    ...

  46 passing (2m)
  3 pending
  9 failing

  5) US002 — Buscar produtos no catálogo
       CT02.1 - busca válida por 'computer' como visitante:

      AssertionError [ERR_ASSERTION]: paginação diferente de 6 por página

'8' !== '6'
```

### Tabela de resultados

A Tabela 11 segue o formato da Tabela 7. A coluna Testador 2 traz o resultado da suíte automatizada, com a duração informada pelo Mocha (o Mocha não informa a duração dos testes reprovados) ou a mensagem de asserção da falha. A coluna Testador 1 repete, de forma resumida, o resultado manual, para facilitar a comparação.

**Tabela 11: Casos de teste (execução automática)**

| ID | Funcionalidade | Descrição | Entradas | Valor da Entrada | Resultado esperado | Resultado do Testador 1 (responsável pela US – manual) | Resultado do Testador 2 (execução automática – Selenium) | Resultado do Testador 3 (reexecução) |
|---|---|---|---|---|---|---|---|---|
| CT01.1 | Cadastro de cliente (US001) | Cadastro válido (V.I.+1) | Gender; First/Last name; Email; Password/Confirm | Female; "Lu"/"Sá"; e-mail único; "Teste12" | "Your registration completed"; autenticado | Denise – Passou | Data da Execução: 19/11/2026 – Executado com sucesso (1341 ms) | A preencher |
| CT01.2 | Cadastro de cliente (US001) | First name vazio | First name | "" | "First name is required." | Denise – Passou | 19/11/2026 – Executado com sucesso (173 ms) | A preencher |
| CT01.3 | Cadastro de cliente (US001) | Last name vazio | Last name | "" | "Last name is required." | Denise – Passou | 19/11/2026 – Executado com sucesso (178 ms) | A preencher |
| CT01.4 | Cadastro de cliente (US001) | Email vazio | Email | "" | "Email is required." | Denise – Passou | 19/11/2026 – Executado com sucesso (164 ms) | A preencher |
| CT01.5 | Cadastro de cliente (US001) | Password vazia | Password | "" | "Password is required." | Denise – Passou (obs.) | 19/11/2026 – Executado com sucesso (159 ms) | A preencher |
| CT01.6 | Cadastro de cliente (US001) | Email inválido | Email | "joao@.com" | "Wrong email" | Denise – Passou | 19/11/2026 – Executado com sucesso (174 ms) | A preencher |
| CT01.7 | Cadastro de cliente (US001) | Email duplicado em maiúsculas | Email | e-mail do 1º cadastro em maiúsculas | "The specified email already exists" | Denise – Passou | 19/11/2026 – Executado com sucesso (3639 ms) | A preencher |
| CT01.8 | Cadastro de cliente (US001) | Password com 5 caracteres | Password/Confirm | "Abc12" | "The password should have at least 6 characters." | Denise – Passou | 19/11/2026 – Executado com sucesso (172 ms) | A preencher |
| CT01.9 | Cadastro de cliente (US001) | Confirm diferente na caixa | Password; Confirm | "Senha123"; "senha123" | "The password and confirmation password do not match." | Denise – Passou | 19/11/2026 – Executado com sucesso (170 ms) | A preencher |
| CT01.10 | Cadastro de cliente (US001) | Confirm vazio | Confirm password | "" | "Password is required." | Denise – Passou | 19/11/2026 – Executado com sucesso (168 ms) | A preencher |
| CT01.11 | Cadastro de cliente (US001) | Limite inferior, sem Gender | First/Last name; Password | "A"/"7"; "abc123" | "Your registration completed" | Denise – Passou | 19/11/2026 – Executado com sucesso (1231 ms) | A preencher |
| CT01.12 | Cadastro de cliente (US001) | 254 caracteres (V.S.−1) | First/Last name; Password | 254 caracteres cada | "Your registration completed" | Denise – Falhou | 19/11/2026 – **Falhou**: "erro interno do servidor (HTTP 500) em vez de concluir o cadastro" – ver Figura 27 | A preencher |
| CT01.13 | Cadastro de cliente (US001) | 255 caracteres (V.S.) | First/Last name; Password | 255 caracteres cada | "Your registration completed" | Denise – Falhou | 19/11/2026 – **Falhou**: "erro interno do servidor (HTTP 500) em vez de concluir o cadastro" – ver Figura 28 | A preencher |
| CT01.14 | Cadastro de cliente (US001) | First name 256 (V.S.+1) | First name | 256 caracteres | HTTP 500; sem conta | Denise – Falhou | 19/11/2026 – **Falhou**: "cadastro foi concluído (esperado HTTP 500)" – ver Figura 29 | A preencher |
| CT01.15 | Cadastro de cliente (US001) | Last name 999 | Last name | 999 caracteres | HTTP 500; sem conta | Denise – **Falhou** (conta criada) | 19/11/2026 – Executado com sucesso (1118 ms) – **diferença em relação ao manual**, ver Figura 30 | A preencher |
| CT01.16 | Cadastro de cliente (US001) | Password 256 (V.S.+1) | Password/Confirm | 256 caracteres | HTTP 500; sem conta | Denise – Falhou | 19/11/2026 – **Falhou**: "cadastro foi concluído (esperado HTTP 500)" – ver Figura 31 | A preencher |
| CT02.1 | Busca de produtos (US002) | Busca "computer" (visitante) | Search store | "computer" | Grade; Position; 6 por página | Naum – **Passou (obs.)** | 19/11/2026 – **Falhou**: "paginação diferente de 6 por página" ('8' !== '6') – **diferença em relação ao manual**, ver Figura 32 | A preencher |
| CT02.2 | Busca de produtos (US002) | Termo com 2 caracteres | Search store | "ab" | "Search term minimum length is 3 characters" | Naum – Passou | 19/11/2026 – Executado com sucesso (791 ms) | A preencher |
| CT02.3 | Busca de produtos (US002) | Termo com 3 caracteres | Search store | "com" | Grade; 6 por página | Naum – Falhou | 19/11/2026 – **Falhou**: "7 itens na página (máximo 6)" – ver Figura 33 | A preencher |
| CT02.4 | Busca de produtos (US002) | "  COMP  " autenticado | Search store | "  COMP  " | Trim; case-insensitive; 6 por página | Naum – Falhou | 19/11/2026 – **Falhou**: "7 itens na página (máximo 6)" – ver Figura 34 | A preencher |
| CT02.5 | Busca de produtos (US002) | Busca vazia | Search store | "" | Alerta "Please enter some search keyword" | Naum – Passou | 19/11/2026 – Executado com sucesso (64 ms) | A preencher |
| CT02.6 | Busca de produtos (US002) | Busca só com espaços | Search store | 5 espaços | Alerta "Please enter some search keyword" | Naum – Falhou | 19/11/2026 – **Falhou**: alerta não exibido (texto obtido: '' em vez de 'Please enter some search keyword') – ver Figura 35 | A preencher |
| CT02.7 | Busca de produtos (US002) | Sem correspondência | Search store | "xyz999" | "No products were found that matched your criteria." | Naum – Passou | 19/11/2026 – Executado com sucesso (949 ms) | A preencher |
| CT02.8 | Busca de produtos (US002) | Termo com 254 caracteres | Search store | 254 × "x" | Sem erro; sem resultados | Naum – Passou | 19/11/2026 – Executado com sucesso (936 ms) | A preencher |
| CT02.9 | Busca de produtos (US002) | Termo com 255 caracteres | Search store | 255 × "x" | Sem erro nem truncamento | Naum – Passou | 19/11/2026 – Executado com sucesso (923 ms) | A preencher |
| CT02.10 | Busca de produtos (US002) | Termo com 256 caracteres | Search store | 256 × "x" | Sem HTTP 500; sem grade | Naum – Passou | 19/11/2026 – Executado com sucesso (927 ms); comportamento registrado: "No products were found that matched your criteria." | A preencher |
| CT03.1 | Gift card virtual (US003) | Dados válidos, Qty 1 | 4 campos + Message; Qty | dados de referência; 1 | Sucesso; N+1; dados no carrinho | Raquel – Passou (obs.) | 19/11/2026 – Executado com sucesso (1346 ms) | A preencher |
| CT03.2 | Gift card virtual (US003) | Message vazia, Qty 2 | Message; Qty | ""; 2 | Sucesso; N+2 | Raquel – Passou | 19/11/2026 – Executado com sucesso (537 ms) | A preencher |
| CT03.3 | Gift card virtual (US003) | Recipient's Name vazio | Recipient's Name | "" | "Enter valid recipient name" | Raquel – Passou | 19/11/2026 – Executado com sucesso (540 ms) | A preencher |
| CT03.4 | Gift card virtual (US003) | Recipient's Email inválido | Recipient's Email | "destinatario.com" | "Enter valid recipient email" | Raquel – Passou | 19/11/2026 – Executado com sucesso (533 ms) | A preencher |
| CT03.5 | Gift card virtual (US003) | Your Name vazio | Your Name | "" | "Enter valid sender name" | Raquel – Passou | 19/11/2026 – Executado com sucesso (529 ms) | A preencher |
| CT03.6 | Gift card virtual (US003) | Your Email inválido | Your Email | "remetente@" | "Enter valid sender email" | Raquel – Passou | 19/11/2026 – Executado com sucesso (537 ms) | A preencher |
| CT03.7 | Gift card virtual (US003) | Quatro campos vazios | 4 campos obrigatórios | "" | As quatro mensagens | Raquel – Passou | 19/11/2026 – Executado com sucesso (520 ms) | A preencher |
| CT03.8 | Gift card virtual (US003) | Qty 0 | Qty | 0 | "Quantity should be positive" | Raquel – Passou | 19/11/2026 – Executado com sucesso (540 ms) | A preencher |
| CT03.9 | Gift card virtual (US003) | Qty negativa | Qty | −1 | "Quantity should be positive" | Raquel – Passou | 19/11/2026 – Executado com sucesso (529 ms) | A preencher |
| CT03.10 | Gift card virtual (US003) | Qty decimal | Qty | 1.5 | "Quantity should be positive" | Raquel – Passou | 19/11/2026 – Executado com sucesso (531 ms) | A preencher |
| CT03.11 | Gift card virtual (US003) | Qty vazia | Qty | "" | "Quantity should be positive" | Raquel – Passou | 19/11/2026 – Executado com sucesso (529 ms) | A preencher |
| CT03.12 | Gift card virtual (US003) | Gift card sem estoque | Estoque | 0 | "Out of stock" | Raquel – Bloqueado | 19/11/2026 – Pendente (`it.skip`: não há gift card virtual com estoque zerado) | A preencher |
| CT04.1 | Computador personalizado (US004) | Configuração padrão, Qty 1 | Atributos; Software; Qty | padrão; nenhum; 1 | Obrigatórios pré-selecionados; sucesso; N+1 | Ana Lívia – Falhou | 19/11/2026 – **Falhou**: "atributo obrigatório HDD sem opção pré-selecionada" – ver Figura 36 | A preencher |
| CT04.2 | Computador personalizado (US004) | Configuração alterada, Qty 2 | RAM; HDD; OS; Software; Qty | 8 GB; 400 GB; Windows 10; 3 softwares; 2 | Sucesso; N+2; unitário 1500.00; total 3000.00 | Ana Lívia – Passou (obs.) | 19/11/2026 – Executado com sucesso (2121 ms) | A preencher |
| CT04.3 | Computador personalizado (US004) | Qty 0 | Qty | 0 | "Quantity should be positive" | Ana Lívia – Passou | 19/11/2026 – Executado com sucesso (500 ms) | A preencher |
| CT04.4 | Computador personalizado (US004) | Qty negativa | Qty | −1 | "Quantity should be positive" | Ana Lívia – Passou | 19/11/2026 – Executado com sucesso (504 ms) | A preencher |
| CT04.5 | Computador personalizado (US004) | Qty decimal | Qty | 1.5 | "Quantity should be positive" | Ana Lívia – Passou | 19/11/2026 – Executado com sucesso (497 ms) | A preencher |
| CT04.6 | Computador personalizado (US004) | Qty não numérica | Qty | "abc" | "Quantity should be positive" | Ana Lívia – Passou | 19/11/2026 – Executado com sucesso (494 ms) | A preencher |
| CT04.7 | Computador personalizado (US004) | Qty vazia | Qty | "" | "Quantity should be positive" | Ana Lívia – Passou | 19/11/2026 – Executado com sucesso (495 ms) | A preencher |
| CT04.8 | Computador personalizado (US004) | Computador sem estoque | Estoque | 0 | "Out of stock" | Ana Lívia – Bloqueado | 19/11/2026 – Pendente (`it.skip`: produto In stock, sem acesso administrativo) | A preencher |
| CT05.1 | Cupom e gift card (US005) | Código válido | Discount Code; Gift Cards | " 50off "; "GC-100-VALIDO" | Desconto aplicado; Total recalculado | Gabriel – Bloqueado | 19/11/2026 – Pendente (`it.skip`: não há código válido publicado) | A preencher |
| CT05.2 | Cupom e gift card (US005) | Cupom inexistente | Discount Code | "INVALIDO123" | "The coupon code you entered couldn't be applied to your order"; totais inalterados | Gabriel – Passou | 19/11/2026 – Executado com sucesso (818 ms) | A preencher |
| CT05.3 | Cupom e gift card (US005) | Gift card inexistente | Gift Cards | "ABCDEFGH" | Mesma mensagem; totais inalterados | Gabriel – Passou | 19/11/2026 – Executado com sucesso (1187 ms) | A preencher |
| CT05.4 | Cupom e gift card (US005) | Cupom em branco | Discount Code | "" | Mesma mensagem | Gabriel – Passou | 19/11/2026 – Executado com sucesso (824 ms) | A preencher |
| CT05.5 | Cupom e gift card (US005) | Gift card só com espaços | Gift Cards | 5 espaços | Mesma mensagem | Gabriel – Passou | 19/11/2026 – Executado com sucesso (793 ms) | A preencher |
| CT05.6 | Cupom e gift card (US005) | Carrinho vazio | Itens no carrinho | 0 | "Your Shopping Cart is empty!"; blocos ocultos | Gabriel – Passou | 19/11/2026 – Executado com sucesso (1905 ms) | A preencher |
| CT06.1 | Checkout (US006) | Checkout sem termos | Checkbox de termos | Desmarcado | Modal "Terms of service"; permanece em /cart | Gabriel – Passou | 19/11/2026 – Executado com sucesso (2583 ms) | A preencher |
| CT06.2 | Checkout (US006) | Checkout como visitante | Termos; opção em /login | Marcado; Checkout as Guest | /login com 3 opções; Passo 1 com 6 etapas | Gabriel – Passou (obs.) | 19/11/2026 – Executado com sucesso (4054 ms) | A preencher |
| CT06.3 | Checkout (US006) | Checkout autenticado | Conta nova; termos | Maria Souza; marcado | /onepagecheckout direto; Billing pré-carregado | Gabriel – Passou (obs.) | 19/11/2026 – Executado com sucesso (5116 ms) | A preencher |
| CT06.4 | Checkout (US006) | Billing válido | 8 campos | dados válidos de Billing | Passo 2 expandido; pedido não finalizado | Gabriel – Passou | 19/11/2026 – Executado com sucesso (4992 ms) | A preencher |
| CT06.5 | Checkout (US006) | Billing em branco | 8 campos | "" | 8 mensagens; permanece no Passo 1 | Gabriel – Passou | 19/11/2026 – Executado com sucesso (5184 ms), após a correção do script SCR-01 – ver Figura 37 | A preencher |
| CT06.6 | Checkout (US006) | Billing com e-mail inválido | Email | "usuario.com" | "Wrong email"; permanece no Passo 1 | Gabriel – Passou | 19/11/2026 – Executado com sucesso (3927 ms), após a correção do script SCR-01 – ver Figura 38 | A preencher |

**Resumo da execução automática por US**

| US | Spec | CTs | Passou | Falhou | Pendente |
|---|---|---|---|---|---|
| US001 | us001-cadastro.spec.js | 16 | 12 | 4 | 0 |
| US002 | us002-busca.spec.js | 10 | 6 | 4 | 0 |
| US003 | us003-gift-card.spec.js | 12 | 11 | 0 | 1 |
| US004 | us004-computador.spec.js | 8 | 6 | 1 | 1 |
| US005 | us005-cupom.spec.js | 6 | 5 | 0 | 1 |
| US006 | us006-checkout.spec.js | 6 | 6 | 0 | 0 |
| **Total** | | **58** | **46** | **9** | **3** |

### Diferenças entre a execução manual e a automática

As duas execuções têm os mesmos totais (46/9/3) e coincidem em 53 dos 55 casos executados, apesar de usarem navegadores diferentes (Chromium no manual, Firefox no automático). Nenhuma diferença foi atribuída ao navegador. As duas divergências decorrem do **oráculo**, ou seja, do que cada modalidade efetivamente verificou:

| CT | Manual | Automático | Explicação |
|---|---|---|---|
| CT01.15 | **Falhou** | **Passou** | O resultado esperado tem duas partes: (1) erro HTTP 500 e (2) nenhuma conta criada. A testadora manual percebeu que, após a página de erro, a sessão estava autenticada com a conta nova, o que viola a parte (2) e a RN07 (US001). O script (função `registrarComErroServidor`, acima) verifica apenas a parte (1): que o cadastro não exibiu "Your registration completed" e que a página de erro apareceu. Ele não verifica se a conta foi persistida, por isso aprovou o caso. Trata-se de um **oráculo automatizado incompleto**, que gera um falso "aprovado". A correção recomendada é acrescentar a asserção `assert.equal((await pagina.contaLogada()).logado, false)` após a página de erro; o método `contaLogada()` já existe no Page Object `RegisterPage`. |
| CT02.1 | **Passou com observação** | **Falhou** | A saída esperada diz "no máximo 6 itens por página". A busca por "computer" retorna apenas 4 produtos, então o critério visível (≤ 6 itens) foi atendido, e a testadora manual registrou o seletor "Display 8 per page" apenas como observação. O script, além de contar os itens, verifica que o seletor de tamanho de página está em "6", como a RN10 determina ("paginados a cada 6 itens"), e falhou com `'8' !== '6'`. As duas leituras são defensáveis; a automática é mais estrita e revela a mesma causa do INC-03, que aparece no manual só quando há mais de 6 resultados (CT02.3 e CT02.4). Recomenda-se reescrever a saída esperada do CT02.1 de forma inequívoca (por exemplo, "tamanho de página configurado em 6"). |

Há também uma diferença na **profundidade da verificação** dos CT01.12 e CT01.13. Os dois falham nas duas modalidades, mas o script interrompe a verificação na primeira asserção (a página de erro interno), sem checar a criação da conta. A informação de que a conta é criada mesmo com o erro vem exclusivamente da execução manual (INC-01).
