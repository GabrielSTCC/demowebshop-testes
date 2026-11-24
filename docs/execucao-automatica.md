# Execução automatizada dos casos de teste — Demo Web Shop

- **Data/hora da execução final:** 19/11/2026, 18:55:48 (UTC-3)
- **Sistema sob teste:** https://demowebshop.tricentis.com
- **Casos de origem:** `docs/casos-de-teste.md` (CT01.1 a CT06.6)
- **Saída bruta do Mocha:** `evidencias/auto/resultado.txt`
- **Evidências:** uma captura de tela por teste executado (passou ou falhou) em `evidencias/auto/<ID>.png`, salva por um hook global `afterEach` (`tests/suporte/driver.js`).

## Ambiente

| Item | Versão |
|---|---|
| Sistema operacional | Arch Linux (kernel 7.2.14-arch1-1) |
| Node.js | v24.22.1 |
| Navegador | Mozilla Firefox 159.0.1 (headless) |
| selenium-webdriver | 4.53.0 (geckodriver obtido pelo Selenium Manager) |
| mocha | 11.8.0 |

## Como rodar

```bash
npm install
npm test            # Firefox headless
npm run test:demo   # Firefox visível (HEADED=1)
npx mocha 2>&1 | tee evidencias/auto/resultado.txt   # gera o resultado desta execução
```

Variável opcional: `BASE_URL` (padrão `https://demowebshop.tricentis.com`).

## Resumo

| Total | Passou | Falhou | Pulado (não executável) |
|---|---|---|---|
| 58 | 46 | 9 | 3 |

Todas as 9 falhas são **divergências do sistema em relação ao resultado esperado do documento** (incidentes). Na execução final nenhuma decorre de erro do script: os asserts seguem as mensagens e os comportamentos exatos de `casos-de-teste.md`. Durante a primeira rodada foram corrigidos dois defeitos do próprio script (espera do AJAX em CT06.5/CT06.6 e um assert extra no CT02.4), registrados como SCR-01 e SCR-02 na seção 3.8.

## Resultados por caso

| ID | US | Spec | Resultado esperado | Resultado obtido | Status | Evidência |
|---|---|---|---|---|---|---|
| CT01.1 | US001 | us001-cadastro.spec.js | "Your registration completed"; cliente autenticado | Conforme esperado | Passou | evidencias/auto/CT01.1.png |
| CT01.2 | US001 | us001-cadastro.spec.js | "First name is required." | Conforme esperado | Passou | evidencias/auto/CT01.2.png |
| CT01.3 | US001 | us001-cadastro.spec.js | "Last name is required." | Conforme esperado | Passou | evidencias/auto/CT01.3.png |
| CT01.4 | US001 | us001-cadastro.spec.js | "Email is required." | Conforme esperado | Passou | evidencias/auto/CT01.4.png |
| CT01.5 | US001 | us001-cadastro.spec.js | "Password is required." | Conforme esperado | Passou | evidencias/auto/CT01.5.png |
| CT01.6 | US001 | us001-cadastro.spec.js | "Wrong email" | Conforme esperado | Passou | evidencias/auto/CT01.6.png |
| CT01.7 | US001 | us001-cadastro.spec.js | 2º cadastro (maiúsculas): "The specified email already exists" | Conforme esperado | Passou | evidencias/auto/CT01.7.png |
| CT01.8 | US001 | us001-cadastro.spec.js | "The password should have at least 6 characters." | Conforme esperado | Passou | evidencias/auto/CT01.8.png |
| CT01.9 | US001 | us001-cadastro.spec.js | "The password and confirmation password do not match." | Conforme esperado | Passou | evidencias/auto/CT01.9.png |
| CT01.10 | US001 | us001-cadastro.spec.js | "Password is required." (Confirm password) | Conforme esperado | Passou | evidencias/auto/CT01.10.png |
| CT01.11 | US001 | us001-cadastro.spec.js | "Your registration completed" (1 caractere, sem Gender) | Conforme esperado | Passou | evidencias/auto/CT01.11.png |
| CT01.12 | US001 | us001-cadastro.spec.js | "Your registration completed" (254 caracteres) | Página "We're sorry, an internal error occurred." (HTTP 500) | Falhou | evidencias/auto/CT01.12.png |
| CT01.13 | US001 | us001-cadastro.spec.js | "Your registration completed" (255 caracteres) | Página "We're sorry, an internal error occurred." (HTTP 500) | Falhou | evidencias/auto/CT01.13.png |
| CT01.14 | US001 | us001-cadastro.spec.js | HTTP 500; cadastro não concluído (First name 256) | "Your registration completed"; conta criada e autenticada | Falhou | evidencias/auto/CT01.14.png |
| CT01.15 | US001 | us001-cadastro.spec.js | HTTP 500; cadastro não concluído (Last name 999) | Página de erro interno (HTTP 500) | Passou | evidencias/auto/CT01.15.png |
| CT01.16 | US001 | us001-cadastro.spec.js | HTTP 500; cadastro não concluído (Password 256) | "Your registration completed"; conta criada e autenticada | Falhou | evidencias/auto/CT01.16.png |
| CT02.1 | US002 | us002-busca.spec.js | /search?q=computer; grade; Position; máx. 6 por página | Grade e Position corretos; paginação padrão "8 per page" | Falhou | evidencias/auto/CT02.1.png |
| CT02.2 | US002 | us002-busca.spec.js | "Search term minimum length is 3 characters" | Conforme esperado | Passou | evidencias/auto/CT02.2.png |
| CT02.3 | US002 | us002-busca.spec.js | Grade com "com"; máx. 6 por página | 7 produtos numa única página (paginação de 8) | Falhou | evidencias/auto/CT02.3.png |
| CT02.4 | US002 | us002-busca.spec.js | "  COMP  " tratado como "COMP"; grade; máx. 6 por página | Trim e busca sem distinção de caixa corretos; 7 produtos numa única página | Falhou | evidencias/auto/CT02.4.png |
| CT02.5 | US002 | us002-busca.spec.js | Alerta "Please enter some search keyword" | Conforme esperado | Passou | evidencias/auto/CT02.5.png |
| CT02.6 | US002 | us002-busca.spec.js | Alerta "Please enter some search keyword" (só espaços) | Sem alerta; consulta enviada e "Search term minimum length is 3 characters" | Falhou | evidencias/auto/CT02.6.png |
| CT02.7 | US002 | us002-busca.spec.js | "No products were found that matched your criteria." | Conforme esperado | Passou | evidencias/auto/CT02.7.png |
| CT02.8 | US002 | us002-busca.spec.js | Sem erro; "No products were found..." (254) | Conforme esperado | Passou | evidencias/auto/CT02.8.png |
| CT02.9 | US002 | us002-busca.spec.js | Sem erro nem truncamento; "No products were found..." (255) | Conforme esperado | Passou | evidencias/auto/CT02.9.png |
| CT02.10 | US002 | us002-busca.spec.js | Oráculo mínimo: sem HTTP 500 e sem grade (256) | Sem erro; "No products were found that matched your criteria." (lacuna registrada) | Passou | evidencias/auto/CT02.10.png |
| CT03.1 | US003 | us003-gift-card.spec.js | "The product has been added to your shopping cart"; N+1; dados no carrinho | Conforme esperado | Passou | evidencias/auto/CT03.1.png |
| CT03.2 | US003 | us003-gift-card.spec.js | Mensagem de sucesso; N+2 | Conforme esperado | Passou | evidencias/auto/CT03.2.png |
| CT03.3 | US003 | us003-gift-card.spec.js | "Enter valid recipient name"; contador inalterado | Conforme esperado | Passou | evidencias/auto/CT03.3.png |
| CT03.4 | US003 | us003-gift-card.spec.js | "Enter valid recipient email"; contador inalterado | Conforme esperado | Passou | evidencias/auto/CT03.4.png |
| CT03.5 | US003 | us003-gift-card.spec.js | "Enter valid sender name"; contador inalterado | Conforme esperado | Passou | evidencias/auto/CT03.5.png |
| CT03.6 | US003 | us003-gift-card.spec.js | "Enter valid sender email"; contador inalterado | Conforme esperado | Passou | evidencias/auto/CT03.6.png |
| CT03.7 | US003 | us003-gift-card.spec.js | As quatro mensagens; contador inalterado | Conforme esperado | Passou | evidencias/auto/CT03.7.png |
| CT03.8 | US003 | us003-gift-card.spec.js | "Quantity should be positive" (Qty 0) | Conforme esperado | Passou | evidencias/auto/CT03.8.png |
| CT03.9 | US003 | us003-gift-card.spec.js | "Quantity should be positive" (Qty -1) | Conforme esperado | Passou | evidencias/auto/CT03.9.png |
| CT03.10 | US003 | us003-gift-card.spec.js | "Quantity should be positive" (Qty 1.5) | Conforme esperado | Passou | evidencias/auto/CT03.10.png |
| CT03.11 | US003 | us003-gift-card.spec.js | "Quantity should be positive" (Qty vazia) | Conforme esperado | Passou | evidencias/auto/CT03.11.png |
| CT03.12 | US003 | us003-gift-card.spec.js | "Out of stock"; Add to cart desabilitado | Não executável no site público | Pulado | — |
| CT04.1 | US004 | us004-computador.spec.js | Processor, RAM, HDD e OS pré-selecionados; adição com sucesso; N+1 | HDD sem nenhuma opção pré-selecionada | Falhou | evidencias/auto/CT04.1.png |
| CT04.2 | US004 | us004-computador.spec.js | Sucesso; N+2; unitário 1500.00 (1485.00 + Processor 15.00); total 2× | Conforme esperado | Passou | evidencias/auto/CT04.2.png |
| CT04.3 | US004 | us004-computador.spec.js | "Quantity should be positive" (Qty 0) | Conforme esperado | Passou | evidencias/auto/CT04.3.png |
| CT04.4 | US004 | us004-computador.spec.js | "Quantity should be positive" (Qty -1) | Conforme esperado | Passou | evidencias/auto/CT04.4.png |
| CT04.5 | US004 | us004-computador.spec.js | "Quantity should be positive" (Qty 1.5) | Conforme esperado | Passou | evidencias/auto/CT04.5.png |
| CT04.6 | US004 | us004-computador.spec.js | "Quantity should be positive" (Qty abc) | Conforme esperado | Passou | evidencias/auto/CT04.6.png |
| CT04.7 | US004 | us004-computador.spec.js | "Quantity should be positive" (Qty vazia) | Conforme esperado | Passou | evidencias/auto/CT04.7.png |
| CT04.8 | US004 | us004-computador.spec.js | "Out of stock"; Add to cart desabilitado | Não executável no site público | Pulado | — |
| CT05.1 | US005 | us005-cupom.spec.js | Linha de desconto e Total recalculado | Não executável no site público | Pulado | — |
| CT05.2 | US005 | us005-cupom.spec.js | "The coupon code you entered couldn't be applied to your order"; totais e itens inalterados | Conforme esperado | Passou | evidencias/auto/CT05.2.png |
| CT05.3 | US005 | us005-cupom.spec.js | Mesma mensagem (gift card inexistente); totais e itens inalterados | Conforme esperado | Passou | evidencias/auto/CT05.3.png |
| CT05.4 | US005 | us005-cupom.spec.js | Mesma mensagem (cupom vazio); resumo inalterado | Conforme esperado | Passou | evidencias/auto/CT05.4.png |
| CT05.5 | US005 | us005-cupom.spec.js | Mesma mensagem (gift card só com espaços); resumo inalterado | Conforme esperado | Passou | evidencias/auto/CT05.5.png |
| CT05.6 | US005 | us005-cupom.spec.js | "Your Shopping Cart is empty!"; blocos ocultos | Conforme esperado | Passou | evidencias/auto/CT05.6.png |
| CT06.1 | US006 | us006-checkout.spec.js | Permanece em /cart; modal "Terms of service" com a mensagem | Conforme esperado | Passou | evidencias/auto/CT06.1.png |
| CT06.2 | US006 | us006-checkout.spec.js | /login com as 3 opções; Guest leva ao Passo 1 com as 6 etapas | Conforme esperado | Passou | evidencias/auto/CT06.2.png |
| CT06.3 | US006 | us006-checkout.spec.js | /onepagecheckout direto; Billing pré-carregado | Conforme esperado | Passou | evidencias/auto/CT06.3.png |
| CT06.4 | US006 | us006-checkout.spec.js | Salva cobrança e expande Passo 2 | Conforme esperado | Passou | evidencias/auto/CT06.4.png |
| CT06.5 | US006 | us006-checkout.spec.js | 8 mensagens de obrigatoriedade; permanece no Passo 1 | Conforme esperado | Passou | evidencias/auto/CT06.5.png |
| CT06.6 | US006 | us006-checkout.spec.js | "Wrong email"; permanece no Passo 1 | Conforme esperado | Passou | evidencias/auto/CT06.6.png |

## Falhas por divergência do sistema

| ID | Esperado (documento) | Obtido (sistema) |
|---|---|---|
| CT01.12 | First name, Last name e Password com 254 caracteres concluem o cadastro ("Your registration completed"). | Exceção não tratada: página "We're sorry, an internal error occurred." (HTTP 500). Na execução manual verificou-se que a conta é criada mesmo assim (INC-01). |
| CT01.13 | Com 255 caracteres (V.S.), cadastro concluído. | Mesma página de erro interno (HTTP 500). O limite real é inferior a 254 em pelo menos um dos campos. |
| CT01.14 | First name com 256 caracteres gera HTTP 500 e não cria conta. | Cadastro concluído ("Your registration completed") e cliente autenticado. O campo aceita mais de 255 caracteres. |
| CT01.16 | Password com 256 caracteres gera HTTP 500 e não cria conta. | Cadastro concluído e cliente autenticado (o HTML declara `data-val-length-max="999"` para a senha). |
| CT02.1 | Resultado paginado com no máximo 6 itens por página. | Seletor "Display" com padrão **8** per page (opções 4/8/12). Grade e ordenação Position corretas. |
| CT02.3 | Resultado com "com" paginado a 6 por página. | 7 produtos exibidos numa única página (paginação de 8). |
| CT02.4 | "  COMP  " buscado como "COMP", paginado a 6 por página. | Trim e busca sem distinção de caixa funcionam, mas 7 produtos aparecem numa única página (paginação de 8). Mesma causa do CT02.1. |
| CT02.6 | Termo só com espaços tratado como vazio: alerta "Please enter some search keyword" e consulta não executada. | Sem alerta: a validação do cabeçalho não faz trim, a consulta é enviada a /search e o servidor responde "Search term minimum length is 3 characters". |
| CT04.1 | Processor, RAM, HDD e OS já com uma opção pré-selecionada (RN19). | O HDD (radio 320 GB / 400 GB) vem **sem nenhuma opção marcada**. Também se observou que o Software "Microsoft Office" vem marcado por padrão; o teste desmarca esse item conforme o passo 3. |

Observação sobre o CT01.12 e o CT01.13: o caso combina os três campos no mesmo cadastro, por isso a automação não isola qual deles provoca o erro. Como o CT01.14 (First name 256) e o CT01.16 (Password 256) foram aceitos, a causa provável é o Last name (o CT01.15, com 999 caracteres, também gerou HTTP 500).
