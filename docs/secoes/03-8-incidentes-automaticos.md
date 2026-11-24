## 3.8 Registro de Incidentes dos Testes Automáticos

A execução automática teve 9 reprovações. Todas correspondem a divergências do sistema já registradas na execução manual (INC-01 a INC-05) e, por isso, recebem a mesma identificação. As diferenças de resultado entre as duas modalidades (CT01.15 e CT02.1) são indicadas em cada tabela. Os incidentes do sistema permanecem **Abertos**, pois o Demo Web Shop é um sistema de terceiros, sem possibilidade de correção pela equipe.

Além deles, durante a construção da suíte foram encontrados **dois defeitos no próprio script de teste** (SCR-01 e SCR-02). Eles foram corrigidos pela equipe antes da execução final registrada em `evidencias/auto/resultado.txt` e constam abaixo com status **Corrigido**.

Na coluna "Responsável pela Identificação", os incidentes do sistema indicam a execução automatizada (Testador 2), operada na máquina M1. **[EDITÁVEL — confirmar o integrante que operou a suíte.]**

| Incidente | CTs reprovados na automação | Correspondência com o manual | Status |
|---|---|---|---|
| INC-01 | CT01.12, CT01.13 | Mesmos CTs | Aberto |
| INC-02 | CT01.14, CT01.16 | No manual também inclui o CT01.15, aprovado na automação | Aberto |
| INC-03 | CT02.1, CT02.3, CT02.4 | No manual, o CT02.1 foi aprovado com observação | Aberto |
| INC-04 | CT02.6 | Mesmo CT | Aberto |
| INC-05 | CT04.1 | Mesmo CT | Aberto |
| SCR-01 | (CT06.5 e CT06.6, antes da correção) | Defeito do script, sem relação com o sistema | Corrigido |
| SCR-02 | (CT02.4, antes da correção) | Defeito do script, sem relação com o sistema | Corrigido |

**Tabela 12.1: Relatório de Incidentes do Teste INC-01 (automático – CT01.12 e CT01.13)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-01 | Aberto | Execução automatizada (Selenium) – Gabriel Santos Teixeira | Alta | Com 254 e 255 caracteres em First name, Last name e Password, a asserção "erro interno do servidor (HTTP 500) em vez de concluir o cadastro" falhou: o sistema exibiu a página "We're sorry, an internal error occurred.". Ver Figuras 27 e 28. |

O script falha já na primeira asserção (`erroServidor()` deveria ser `false`), por isso não chega a verificar a mensagem de sucesso nem a sessão. A informação de que a conta é criada apesar do erro vem da execução manual (Tabela 8.1).

![Figura 27 - INC-01 (automático, CT01.12): página de erro interno após cadastro com 254 caracteres no Firefox](../../evidencias/auto/CT01.12.png)

*Figura 27 - INC-01 (automático, CT01.12): página de erro interno após cadastro com 254 caracteres no Firefox*

![Figura 28 - INC-01 (automático, CT01.13): página de erro interno após cadastro com 255 caracteres no Firefox](../../evidencias/auto/CT01.13.png)

*Figura 28 - INC-01 (automático, CT01.13): página de erro interno após cadastro com 255 caracteres no Firefox*

**Tabela 12.2: Relatório de Incidentes do Teste INC-02 (automático – CT01.14 e CT01.16; diferença no CT01.15)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-02 | Aberto | Execução automatizada (Selenium) – Gabriel Santos Teixeira | Alta | First name com 256 caracteres (CT01.14) e Password com 256 caracteres (CT01.16) foram aceitos; a asserção "cadastro foi concluído (esperado HTTP 500)" falhou. O CT01.15 (Last name com 999) foi **aprovado** na automação, porque o script só verifica a página de erro; na execução manual, ele foi reprovado porque a conta foi criada. Ver Figuras 29 a 31. |

**Diferença em relação ao manual (CT01.15).** A Figura 30 mostra a mesma página de erro observada no manual (Figura 15). A diferença está apenas no que foi verificado: o script não confere se a conta foi persistida. Para que a automação reproduza o achado manual, recomenda-se incluir, após a página de erro, a verificação de que não há sessão autenticada com a conta nova (`contaLogada().logado === false`). Com essa asserção, o CT01.15 passaria a falhar também na automação, alinhando as duas modalidades.

![Figura 29 - INC-02 (automático, CT01.14): First name com 256 caracteres aceito, com "Your registration completed"](../../evidencias/auto/CT01.14.png)

*Figura 29 - INC-02 (automático, CT01.14): First name com 256 caracteres aceito, com "Your registration completed"*

![Figura 30 - CT01.15 (automático): página de erro interno com Last name de 999 caracteres; aprovado pelo script, que não verifica a criação da conta](../../evidencias/auto/CT01.15.png)

*Figura 30 - CT01.15 (automático): página de erro interno com Last name de 999 caracteres; aprovado pelo script, que não verifica a criação da conta*

![Figura 31 - INC-02 (automático, CT01.16): Password com 256 caracteres aceita, com "Your registration completed" e cliente autenticado](../../evidencias/auto/CT01.16.png)

*Figura 31 - INC-02 (automático, CT01.16): Password com 256 caracteres aceita, com "Your registration completed" e cliente autenticado*

**Tabela 12.3: Relatório de Incidentes do Teste INC-03 (automático – CT02.1, CT02.3 e CT02.4)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-03 | Aberto | Execução automatizada (Selenium) – Gabriel Santos Teixeira | Baixa | O seletor de tamanho de página da busca vem em "8", e não em "6" (CT02.1: `'8' !== '6'`); com 7 resultados, todos aparecem em uma única página (CT02.3 e CT02.4: "7 itens na página (máximo 6)"). Grade, ordenação por Position, *trim* e busca sem distinção de caixa estão corretos. Ver Figuras 32 a 34. |

**Diferença em relação ao manual (CT02.1).** No manual, o CT02.1 foi aprovado com observação: a busca por "computer" retorna só 4 produtos, o que satisfaz "no máximo 6 por página". O script, porém, verifica também a configuração do seletor (`products-pagesize` = "6"), como determina a RN10, e por isso reprovou o caso. A causa é a mesma dos CT02.3 e CT02.4, de modo que o CT02.1 foi incluído no INC-03 na execução automática.

![Figura 32 - INC-03 (automático, CT02.1): busca por "computer" com 4 produtos e seletor "Display 8 per page"](../../evidencias/auto/CT02.1.png)

*Figura 32 - INC-03 (automático, CT02.1): busca por "computer" com 4 produtos e seletor "Display 8 per page"*

![Figura 33 - INC-03 (automático, CT02.3): 7 produtos numa única página na busca por "com"](../../evidencias/auto/CT02.3.png)

*Figura 33 - INC-03 (automático, CT02.3): 7 produtos numa única página na busca por "com"*

![Figura 34 - INC-03 (automático, CT02.4): 7 produtos numa única página na busca por "  COMP  " como cliente autenticado](../../evidencias/auto/CT02.4.png)

*Figura 34 - INC-03 (automático, CT02.4): 7 produtos numa única página na busca por "  COMP  " como cliente autenticado*

**Tabela 12.4: Relatório de Incidentes do Teste INC-04 (automático – CT02.6)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-04 | Aberto | Execução automatizada (Selenium) – Gabriel Santos Teixeira | Baixa | Ao buscar 5 espaços, nenhum alerta JavaScript foi aberto (texto obtido: '' em vez de 'Please enter some search keyword'); a consulta foi enviada a /search, que respondeu "Search term minimum length is 3 characters". Ver Figura 35. |

![Figura 35 - INC-04 (automático, CT02.6): busca só com espaços enviada a /search, com "Search term minimum length is 3 characters"; a sessão autenticada vem do CT02.4, executado antes no mesmo navegador, sem efeito sobre a busca, que é pública](../../evidencias/auto/CT02.6.png)

*Figura 35 - INC-04 (automático, CT02.6): busca só com espaços enviada a /search, com "Search term minimum length is 3 characters"; a sessão autenticada vem do CT02.4, executado antes no mesmo navegador, sem efeito sobre a busca, que é pública (RN12)*

**Tabela 12.5: Relatório de Incidentes do Teste INC-05 (automático – CT04.1)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-05 | Aberto | Execução automatizada (Selenium) – Gabriel Santos Teixeira | Média | A asserção "atributo obrigatório HDD sem opção pré-selecionada" falhou: Processor, RAM e OS vêm marcados, mas nenhum *radio* do HDD (320 GB / 400 GB) está selecionado. O Software "Microsoft Office" vem marcado por padrão. Ver Figura 36. |

![Figura 36 - INC-05 (automático, CT04.1): HDD sem opção pré-selecionada e Microsoft Office marcado por padrão no Build your own computer](../../evidencias/auto/CT04.1.png)

*Figura 36 - INC-05 (automático, CT04.1): HDD sem opção pré-selecionada e Microsoft Office marcado por padrão no Build your own computer*

**Tabela 12.6: Relatório de Incidentes do Teste SCR-01 (defeito do script – CT06.5 e CT06.6)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| SCR-01 | Corrigido | Gabriel Santos Teixeira | Alta (bloqueava a avaliação de dois CTs) | Nas primeiras execuções, os CT06.5 e CT06.6 falhavam porque o script lia as mensagens de validação do Billing Address antes de elas aparecerem. No *one page checkout*, o botão Continue envia os dados por AJAX ("Loading next step..."), e as mensagens só são exibidas quando a resposta retorna. |

**Correção aplicada:** a leitura imediata (e uma espera fixa por alerta) foi substituída pelo método `aguardarRespostaBilling()` do Page Object `CheckoutPage`. O método aguarda, por até 15 s, uma de três condições: as mensagens de validação junto aos campos, um alerta JavaScript ou a exibição do Passo 2. Após a correção, os dois casos passaram (5184 ms e 3927 ms) e confirmaram o comportamento esperado: as 8 mensagens de obrigatoriedade (CT06.5) e "Wrong email" (CT06.6), sem avanço para o Passo 2.

```javascript
  // A validação do Billing volta por AJAX: aguarda mensagens nos campos, um alerta ou o Passo 2.
  async aguardarRespostaBilling() {
    let alerta = "";
    await this.driver
      .wait(async () => {
        try {
          const caixa = await this.driver.switchTo().alert();
          alerta = await caixa.getText();
          await caixa.accept();
          return true;
        } catch {
          // sem alerta
        }
        try {
          return (await this.mensagensBilling()).length > 0 || (await this.passoVisivel("checkout-step-shipping"));
        } catch {
          return false;
        }
      }, 15000)
      .catch(() => {});
    return alerta;
  }
```

![Figura 37 - SCR-01 corrigido (CT06.5): Billing Address em branco com as 8 mensagens de obrigatoriedade e permanência no Passo 1](../../evidencias/auto/CT06.5.png)

*Figura 37 - SCR-01 corrigido (CT06.5): Billing Address em branco com as 8 mensagens de obrigatoriedade e permanência no Passo 1*

![Figura 38 - SCR-01 corrigido (CT06.6): Billing Address com e-mail "usuario.com" e mensagem "Wrong email", sem avanço para o Passo 2](../../evidencias/auto/CT06.6.png)

*Figura 38 - SCR-01 corrigido (CT06.6): Billing Address com e-mail "usuario.com" e mensagem "Wrong email", sem avanço para o Passo 2*

**Tabela 12.7: Relatório de Incidentes do Teste SCR-02 (defeito do script – CT02.4)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| SCR-02 | Corrigido | Gabriel Santos Teixeira | Média | A primeira versão do CT02.4 continha uma asserção extra sobre o valor exibido no campo de busca após a consulta, verificação que não consta na saída esperada do caso de teste (seção 3.2). Essa asserção reprovava o caso por um critério sem base na especificação. |

**Correção aplicada:** a asserção foi removida, e o CT02.4 passou a ser avaliado apenas pelos critérios documentados: *trim* do termo, busca sem distinção de caixa, grade, ordenação por Position e paginação a cada 6 itens. Após a correção, o CT02.4 continua reprovado, agora pelo motivo legítimo do INC-03 (7 itens em uma única página), conforme a Tabela 12.3 e a Figura 34.

**Lição registrada:** os dois incidentes de script mostram que uma falha na automação não indica, por si só, um defeito do sistema. Antes de abrir um incidente contra o produto, toda reprovação automática foi conferida com a execução manual e com a saída esperada do CT.
