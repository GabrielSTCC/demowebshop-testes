# Script — Denise da Silva Santos

**Tempo alvo:** ~2 min 30 s  
**Ordem:** 1 de 4  
**Abrir no Docs:** capa / Correções sugeridas; seção 3.5 (Tabela 7, US001); seções 3.6 INC-01 e INC-02

---

## Texto para falar

Bom dia. Eu sou a Denise, e vou abrir a apresentação do nosso trabalho de Verificação e Validação no Demo Web Shop.

Somos cinco no grupo. Na apresentação de hoje falamos em quatro: eu, o Naum, a Raquel e o Gabriel. A Ana Lívia não participa desta apresentação, e a Raquel cobre a user story dela mais à frente.

Na Parte 1 nós especificamos as user stories. Na Parte 2 derivamos **cinquenta e oito** casos de teste, executamos manualmente e com Selenium, e registramos incidentes. Antes disso, a própria especificação mostrou inconsistências: identificadores duplicados, mensagens diferentes do sistema e regras que os testes contradisseram. Isso está no bloco de correções sugeridas, itens A e B. `[mostrar Correções sugeridas — 5 segundos]`

Eu fiquei com a **US001**, o cadastro de cliente: dezesseis casos, CT01.1 a CT01.16. Os casos “centrais” passaram — nome vazio, e-mail inválido, senha curta, confirmação diferente. O problema apareceu nos **valores-limite**. `[mostrar Tabela 7, linhas CT01.12 a CT01.16]`

Com **duzentos e cinquenta e quatro** e **duzentos e cinquenta e cinco** caracteres em First name, Last name e Password, o sistema mostra a página “We're sorry, an internal error occurred.”. Na execução manual, a conta **ainda é criada** e o usuário fica autenticado. Com **duzentos e cinquenta e seis** caracteres em First name ou em Password, o cadastro é **aceito**. Isso são os incidentes **INC-01** e **INC-02**, e a classificação sugerida no item **B1**: defeito do sistema e especificação a ajustar. `[mostrar INC-01 ou Figura 22/27]`

Em resumo: a análise de valor limite foi a que mais revelou falha no cadastro, e a falha mais grave é o erro interno depois de gravar a conta.

Passo a palavra ao **Naum**, que fala da busca e das técnicas que usamos.

---

## Dicas de gravação

- Fale em ritmo de conversa; se passar de 2:45, corte a frase sobre a Ana Lívia (a Raquel repete).
- Não leia a tabela inteira: aponte só CT01.12 a CT01.16.
