# 4. Conclusões

## 4.1 Resumo Geral

O trabalho aplicou, a um sistema real e público, o ciclo completo de verificação e validação por caixa preta: especificação das *user stories* (Parte 1), derivação sistemática de casos de teste, execução manual e automatizada, registro de incidentes e relatório de finalização. Partindo de seis *user stories* e das regras de negócio RN01 a RN36, as técnicas de particionamento em classes de equivalência, análise de valor limite e grafo causa-efeito (Myers et al., 2011; ISO/IEC/IEEE, 2021b) produziram 58 casos de teste rastreáveis. Desses, 55 puderam ser executados no ambiente público, com 46 aprovações e 9 reprovações em cada modalidade (83,64% de sucesso sobre os executados).

As principais lições aprendidas foram:

1. **A especificação também é objeto de verificação.** Antes de qualquer execução, a derivação dos casos de teste revelou identificadores duplicados (CE009, RN07), regras idênticas (RN26/RN27), uma fórmula quebrada (RN29) e mensagens divergentes (CE007 x RN04). Depois da execução, quatro regras foram contraditas pelo próprio sistema. Isso confirma o princípio de que defeitos de requisito, quando detectados cedo, custam menos que defeitos de código (Pressman & Maxim, 2016; Sommerville, 2011).
2. **Os valores-limite concentram os defeitos.** Todas as reprovações da US001 ocorreram nos limites superiores (254, 255, 256 e 999 caracteres). Nenhuma ocorreu nas classes "centrais". Os testes de limite mostraram ainda uma falha grave de integridade: o sistema exibe erro interno **depois** de gravar a conta.
3. **Uma reprovação não é, por si só, um defeito do sistema.** Das falhas encontradas, parte decorre do sistema (por exemplo, o erro interno após a persistência) e parte de uma especificação que não corresponde ao comportamento configurado (por exemplo, a paginação de 8 itens). Além disso, dois defeitos do próprio script de automação precisaram ser corrigidos. Classificar cada divergência com neutralidade, como defeito do sistema ou especificação a ajustar, é parte essencial do trabalho do testador.
4. **Teste manual e automatizado se complementam.** As duas modalidades chegaram aos mesmos totais, mas não aos mesmos casos. O testador manual percebeu que a conta havia sido criada no CT01.15, algo que o script não verificava; o script, por sua vez, foi mais estrito que o manual no CT02.1 ao conferir a configuração de paginação. A automação garante repetibilidade, velocidade (58 casos em cerca de 2 minutos) e evidência padronizada, mas só detecta o que o oráculo programado verifica.
5. **O ambiente condiciona o que pode ser testado.** A ausência de acesso administrativo impediu os cenários de estoque zerado e de cupom válido (3 casos bloqueados). Em um projeto real, isso indicaria a necessidade de um ambiente de homologação com massa de dados controlada.

**Aplicação na vida profissional.** Os conceitos trabalhados aplicam-se diretamente ao desenvolvimento de software:

- Escrever critérios de aceite verificáveis e sem ambiguidade já na especificação.
- Derivar casos de teste por técnicas formais, e não por intuição, o que garante cobertura demonstrável e rastreabilidade até o requisito.
- Automatizar a regressão com padrões de projeto que favorecem a manutenção, como o Page Object, e integrá-la a pipelines de integração contínua.
- Registrar incidentes com passos de reprodução, evidência e prioridade, para que o desenvolvedor possa agir sem retrabalho.
- Reportar indicadores com bases de cálculo explícitas, para que gestores e equipe tomem decisões sobre a qualidade do produto com informação correta (ISO/IEC/IEEE, 2021a).

## 4.2 Percepções individuais

> **[RASCUNHO — cada aluno deve revisar e personalizar]** Os textos abaixo são rascunhos elaborados a partir dos resultados da US de cada integrante. Cada aluno deve reescrevê-los com suas próprias palavras, acrescentando o que aprendeu, as dificuldades que enfrentou e sua percepção pessoal sobre teste de caixa preta e de caixa branca. Pelas instruções do trabalho, o aluno que não descrever suas conclusões perde 2,0 pontos.

### 4.2.1 Percepção de Denise da Silva Santos (US001 – Cadastro de cliente)

**[RASCUNHO — cada aluno deve revisar e personalizar]**

Ser responsável pela US001 me mostrou na prática por que a análise de valor limite é considerada uma das técnicas mais produtivas do teste de caixa preta. Os casos com valores "comuns" (campos vazios, e-mail inválido, senha curta, confirmação divergente) passaram, mas todos os cinco casos de limite superior (CT01.12 a CT01.16) revelaram divergências. O mais preocupante foi perceber que o sistema exibe "We're sorry, an internal error occurred." e, mesmo assim, cria a conta e autentica o usuário. Um usuário real tentaria se cadastrar de novo e receberia "The specified email already exists".

Como o teste foi de caixa preta, só consegui observar o sintoma. Não foi possível saber qual campo, de fato, provoca o erro nem por que o limite não é uniforme. Em um teste de caixa branca, com acesso ao código e ao banco de dados, eu poderia verificar o tamanho das colunas e a ordem entre a gravação da conta e a falha, e projetar casos para cobrir esse caminho de exceção. Ao comparar a execução manual com a automatizada, vi que o script aprovou o CT01.15 porque só checava a página de erro, enquanto, manualmente, percebi a conta criada no cabeçalho. Aprendi que a automação é tão boa quanto o oráculo que programamos nela. A maior dificuldade foi decidir se o comportamento observado era defeito do sistema ou erro da nossa própria especificação, que previa um HTTP 500 como resultado "esperado".

### 4.2.2 Percepção de Naum Josafá Dieb da Silva (US002 – Busca de produtos)

**[RASCUNHO — cada aluno deve revisar e personalizar]**

Na US002, as classes de equivalência ajudaram a separar situações que, para o usuário, parecem iguais, mas que o sistema trata de formas diferentes: campo vazio, campo só com espaços e termo com 1 ou 2 caracteres. Foi justamente essa separação que revelou o INC-04: o campo vazio dispara o alerta "Please enter some search keyword", mas o campo só com espaços é enviado ao servidor e recebe outra mensagem. Os testes de limite (254, 255 e 256 caracteres) passaram, e o CT02.10 me ensinou a lidar com requisito omisso, adotando um oráculo mínimo (ausência de erro no servidor) e registrando o comportamento observado.

A diferença entre manual e automatizado ficou clara no CT02.1. Manualmente, considerei o caso aprovado, porque havia apenas 4 resultados e o limite de 6 por página não era ultrapassado. O script, que conferia a configuração do seletor de paginação, reprovou o caso. Isso me fez refletir sobre como redigir a saída esperada de forma inequívoca. Sobre caixa branca, eu poderia inspecionar a validação JavaScript do cabeçalho para confirmar que ela não faz *trim*, e testar diretamente o parâmetro de tamanho de página. Sem o código, a caixa preta me obrigou a raciocinar só pelo comportamento externo, o que é mais próximo da visão do usuário, mas limita o diagnóstico da causa.

### 4.2.3 Percepção de Raquel Santos Silva (US003 – Gift card virtual)

**[RASCUNHO — cada aluno deve revisar e personalizar]**

A US003 foi a única com 100% de aprovação entre os casos executados (11 de 11), tanto no manual quanto no automático. No início, isso me pareceu "pouco resultado", mas entendi que um conjunto de testes bem derivado que não encontra defeitos também é evidência de qualidade: as classes inválidas de cada campo (nomes vazios, e-mails sem @ ou sem domínio, quantidade 0, negativa, decimal ou vazia) foram todas recusadas com a mensagem correta. O grafo causa-efeito foi útil para planejar o CT03.7, que combina as quatro causas inválidas e verifica se as quatro mensagens aparecem juntas.

A dificuldade foi o CT03.12 (gift card sem estoque), que ficou bloqueado, porque não temos acesso administrativo para zerar o estoque. Em um teste de caixa branca, ou com acesso ao banco de dados, esse cenário poderia ser simulado diretamente, e eu também poderia confirmar se o campo Message fica gravado no item do carrinho, já que ele não aparece na tela. Na comparação entre manual e automatizado, percebi que a automação é ideal para casos repetitivos como os da US003, em que a mesma página é preenchida várias vezes com pequenas variações: o script executou os 11 casos em poucos segundos, com evidência para cada um.

### 4.2.4 Percepção de Ana Lívia Nascimento Ramos (US004 – Computador personalizado)

**[RASCUNHO — cada aluno deve revisar e personalizar]**

Na US004, o resultado mais importante veio de um caso que parecia o mais simples: adicionar o computador com a configuração padrão (CT04.1). A especificação dizia que Processor, RAM, HDD e OS vêm pré-selecionados, mas o HDD vem sem opção marcada e o Microsoft Office já vem marcado. Isso mostrou que a especificação foi escrita com base em uma suposição, e não na observação cuidadosa do sistema. Também aprendi a separar defeito de especificação a ajustar: o sistema continua impedindo a compra sem HDD (com "Please select HDD"), então o objetivo da regra é atendido, só que de forma diferente da descrita.

Os casos de quantidade inválida (0, −1, 1.5, "abc" e vazio) passaram, e o CT04.2 permitiu conferir o cálculo do preço com acréscimos: o unitário de 1500.00 incluía um acréscimo de +15.00 do processador que não constava na especificação. Pela caixa preta, conferi o resultado final; pela caixa branca, seria possível testar a função de cálculo de preço isoladamente, com testes de unidade cobrindo cada combinação de opções. A automação foi muito útil para não errar a conta do preço esperado, porque o script soma ao preço-base os acréscimos de cada opção escolhida (inclusive o do processador, lido da própria página), enquanto, no teste manual, esse cálculo é mais sujeito a erro humano.

### 4.2.5 Percepção de Gabriel Santos Teixeira (US005 – Cupom/gift card e US006 – Checkout)

**[RASCUNHO — cada aluno deve revisar e personalizar]**

Fiquei responsável pela US005, pela US006 e pela construção da suíte automatizada com Selenium WebDriver e Mocha. Nas minhas US, todos os casos executados passaram, mas o CT05.1 (código válido) ficou bloqueado por não existir cupom válido publicado, o que mostra como o ambiente de teste limita a cobertura. Na US006, o maior aprendizado foi técnico: o *one page checkout* valida o Billing Address por AJAX, e meu script inicialmente lia as mensagens antes da resposta do servidor. O CT06.5 falhava por um defeito do teste, e não do sistema (SCR-01). A correção, uma espera explícita por mensagens, alerta ou próximo passo, me ensinou a não confiar em pausas fixas e a sempre conferir uma falha automática com a execução manual antes de abrir um incidente.

Sobre caixa preta e caixa branca: neste trabalho, a automação continuou sendo caixa preta, porque o Selenium interage apenas com a interface, como um usuário. O padrão Page Object, no entanto, trouxe para o teste preocupações típicas de código (organização, reuso, manutenção), e escrever os *asserts* me obrigou a transformar cada saída esperada em um oráculo preciso. O CT01.15 mostrou o risco de um oráculo incompleto, e o CT02.1, o de um oráculo mais estrito que o critério humano. Com acesso ao código, a caixa branca permitiria medir a cobertura dos caminhos de validação e testar as regras de desconto (RN25 a RN29) em nível de unidade, sem depender de dados do ambiente público.
