## 3.6 Registro de Incidentes dos Testes Manuais

A execução manual gerou 9 reprovações, agrupadas em **5 incidentes (INC-01 a INC-05)** conforme a causa comum. Cada relatório traz identificação, status, responsável, prioridade, passos de reprodução e evidência, como recomenda a norma de documentação de teste (ISO/IEC/IEEE, 2021a). Todos permanecem com status **Aberto**: o Demo Web Shop é um sistema de terceiros (Tricentis), sem acesso ao código-fonte nem canal de correção para a equipe. Por isso, **nenhum defeito foi corrigido** e não houve reteste após correção. As prioridades são uma sugestão da equipe, com base no impacto para o usuário.

Alguns incidentes também podem ser resolvidos ajustando a especificação, e não o sistema. Essa análise está na seção "Correções sugeridas à Parte 1", itens B1 a B4.

| Incidente | CTs afetados | US | Regra | Prioridade sugerida |
|---|---|---|---|---|
| INC-01 | CT01.12, CT01.13 | US001 | RN02, RN05, RN07 (US001) | Alta |
| INC-02 | CT01.14, CT01.15, CT01.16 | US001 | RN02, RN05, RN07 (US001) | Alta |
| INC-03 | CT02.3, CT02.4 | US002 | RN10 | Baixa |
| INC-04 | CT02.6 | US002 | RN07 (US002), RN08 | Baixa |
| INC-05 | CT04.1 | US004 | RN19 | Média |

**Tabela 8.1: Relatório de Incidentes do Teste INC-01 (CT01.12 e CT01.13)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-01 | Aberto | Denise da Silva Santos | Alta | Cadastro com 254 e 255 caracteres em First name, Last name e Password exibe a página de erro interno, mas cria a conta e autentica o cliente. Ver Figura 22 (e Figuras 12 e 13). |

Ao executar os casos de teste CT01.12 e CT01.13, o sistema apresentou o seguinte erro. O erro foi reproduzido com os passos abaixo:

1. Garantir que não há sessão autenticada e acessar `/register`.
2. Selecionar Gender = Male e informar um e-mail único (`vv+AAAAMMDDhhmmss@teste.com`).
3. Preencher First name, Last name, Password e Confirm password com cadeias de 254 caracteres (CT01.12) ou de 255 caracteres (CT01.13), geradas com `'a'.repeat(N)`.
4. Clicar em *Register*.

- **Resultado esperado (RN02/RN05):** valores de até 255 caracteres são aceitos e o sistema exibe "Your registration completed".
- **Resultado obtido:** redirecionamento para `/errorpage.htm?aspxerrorpath=/register`, com a mensagem "We're sorry, an internal error occurred.". Apesar do erro, a conta é criada e a sessão fica autenticada, o que deixa o cadastro em estado inconsistente: o usuário vê uma falha, mas a conta existe.
- **Situação da correção:** Aberto. Sistema de terceiros, sem possibilidade de correção pela equipe.

![Figura 22 - INC-01 (CT01.13): página de erro interno após cadastro com 255 caracteres; a conta foi criada mesmo assim](../../evidencias/manual/CT01.13.png)

*Figura 22 - INC-01 (CT01.13): página de erro interno após cadastro com 255 caracteres; a conta foi criada mesmo assim*

**Tabela 8.2: Relatório de Incidentes do Teste INC-02 (CT01.14, CT01.15 e CT01.16)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-02 | Aberto | Denise da Silva Santos | Alta | Os valores acima de 255 caracteres não se comportam como a RN02/RN05 documentam: First name e Password com 256 caracteres são aceitos, e Last name com 999 gera erro interno, mas cria a conta. Ver Figura 23 (e Figuras 14 a 16). |

Ao executar os casos de teste CT01.14, CT01.15 e CT01.16, o sistema apresentou comportamentos diferentes do documentado. Eles foram reproduzidos com os passos abaixo:

1. Acessar `/register` sem sessão autenticada e preencher os demais campos com os dados-base (Maria, Souza, e-mail único, Senha123).
2. Substituir **um** campo pelo valor longo: First name com 256 caracteres (CT01.14), Last name com 999 caracteres (CT01.15) ou Password e Confirm password com 256 caracteres (CT01.16).
3. Clicar em *Register*.

- **Resultado esperado (RN02/RN05):** exceção não tratada no servidor (HTTP 500) e nenhuma conta criada (RN07 (US001)).
- **Resultado obtido:**
  - **CT01.14:** "Your registration completed", com a conta criada e o cliente autenticado.
  - **CT01.15:** página "We're sorry, an internal error occurred.", mas a conta foi criada e autenticada, violando a não persistência exigida pela RN07 (US001).
  - **CT01.16:** "Your registration completed", com a conta criada.
- **Análise:** o limite de 255 caracteres não é uniforme. First name e Password aceitam mais de 255 caracteres, e o erro interno parece estar ligado ao Last name longo, o que também explicaria o INC-01, em que os três campos são longos ao mesmo tempo. O ponto mais grave é que o erro ocorre **depois** da gravação da conta.
- **Situação da correção:** Aberto. Sistema de terceiros, sem possibilidade de correção pela equipe.

![Figura 23 - INC-02 (CT01.14): First name com 256 caracteres aceito, com "Your registration completed" e cliente autenticado](../../evidencias/manual/CT01.14.png)

*Figura 23 - INC-02 (CT01.14): First name com 256 caracteres aceito, com "Your registration completed" e cliente autenticado*

**Tabela 8.3: Relatório de Incidentes do Teste INC-03 (CT02.3 e CT02.4)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-03 | Aberto | Naum Josafá Dieb da Silva | Baixa | A busca não pagina a cada 6 itens: o seletor "Display" vem com 8 por página, e buscas com 7 resultados os exibem em uma única página. Ver Figura 24 (e Figuras 18 e 19). |

Ao executar os casos de teste CT02.3 e CT02.4, foi observada a seguinte divergência. Ela foi reproduzida com os passos abaixo:

1. Acessar a página inicial (como visitante, no CT02.3; autenticado com a conta do CT01.1, no CT02.4).
2. Digitar `com` (CT02.3) ou `  COMP  ` (CT02.4) no campo *Search store*.
3. Clicar em *Search*.

- **Resultado esperado (RN10):** resultados em grade, ordenados por Position e paginados a cada 6 itens.
- **Resultado obtido:** 7 produtos em uma única página, sem paginação, com o seletor "Display 8 per page". A grade, a ordenação por Position, o *trim* e a busca sem distinção de caixa funcionaram como especificado.
- **Situação da correção:** Aberto. O tamanho de página é configurável na plataforma nopCommerce, por isso a divergência pode ser resolvida ajustando a RN10 (ver item B2 das correções).

![Figura 24 - INC-03 (CT02.3): 7 produtos exibidos numa única página com "Display 8 per page"](../../evidencias/manual/CT02.3.png)

*Figura 24 - INC-03 (CT02.3): 7 produtos exibidos numa única página com "Display 8 per page"*

**Tabela 8.4: Relatório de Incidentes do Teste INC-04 (CT02.6)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-04 | Aberto | Naum Josafá Dieb da Silva | Baixa | A busca com termo composto só de espaços não exibe o alerta "Please enter some search keyword"; a consulta é enviada e o servidor responde "Search term minimum length is 3 characters". Ver Figura 25 (e Figura 20). |

Ao executar o caso de teste CT02.6, foi observada a seguinte divergência. Ela foi reproduzida com os passos abaixo:

1. Acessar a página inicial.
2. Digitar 5 espaços no campo *Search store*.
3. Clicar em *Search*.

- **Resultado esperado (RN07 (US002) e RN08):** o termo só com espaços é tratado como vazio, o alerta "Please enter some search keyword" é exibido e a consulta não é executada.
- **Resultado obtido:** nenhum alerta é exibido. O navegador vai para `/search` e o sistema mostra "Search term minimum length is 3 characters". A validação do cabeçalho não remove os espaços antes de verificar se o campo está vazio. A busca continua sendo recusada, mas por outra regra (RN09) e com outra mensagem.
- **Situação da correção:** Aberto. Sistema de terceiros, sem possibilidade de correção pela equipe.

![Figura 25 - INC-04 (CT02.6): busca só com espaços enviada a /search, com "Search term minimum length is 3 characters" em vez do alerta](../../evidencias/manual/CT02.6.png)

*Figura 25 - INC-04 (CT02.6): busca só com espaços enviada a /search, com "Search term minimum length is 3 characters" em vez do alerta*

**Tabela 8.5: Relatório de Incidentes do Teste INC-05 (CT04.1)**

| ID | Status | Responsável pela Identificação | Prioridade de correção | Descrição |
|---|---|---|---|---|
| INC-05 | Aberto | Ana Lívia Nascimento Ramos | Média | O *Build your own computer* carrega com o atributo obrigatório HDD sem opção pré-selecionada (e o Software Microsoft Office já marcado); a adição com a configuração padrão é recusada com "Please select HDD". Ver Figura 26 (e Figura 21). |

Ao executar o caso de teste CT04.1, o sistema apresentou o seguinte erro. O erro foi reproduzido com os passos abaixo:

1. Acessar `/build-your-own-computer` e anotar o contador "Shopping cart (N)".
2. Verificar as opções pré-selecionadas: Processor, RAM e OS vêm marcados, mas o grupo HDD (320 GB / 400 GB) não tem nenhuma opção marcada. O Software "Microsoft Office" vem marcado.
3. Desmarcar o Microsoft Office (o caso exige nenhum Software marcado) e manter Qty = 1.
4. Clicar em *Add to cart*.

- **Resultado esperado (RN19/RN24):** os atributos obrigatórios vêm pré-selecionados e o produto é adicionado com a mensagem "The product has been added to your shopping cart" (contador N+1).
- **Resultado obtido:** barra vermelha com "Please select HDD". Nada é adicionado e o contador permanece inalterado.
- **Situação da correção:** Aberto. A obrigatoriedade do HDD é garantida por validação explícita; a divergência está na pré-seleção prevista na RN19 (ver item B4 das correções).

![Figura 26 - INC-05 (CT04.1): HDD sem opção pré-selecionada e mensagem "Please select HDD" ao adicionar ao carrinho](../../evidencias/manual/CT04.1.png)

*Figura 26 - INC-05 (CT04.1): HDD sem opção pré-selecionada e mensagem "Please select HDD" ao adicionar ao carrinho*
