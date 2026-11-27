# Script — Naum Josafá Dieb da Silva

**Tempo alvo:** ~2 min 30 s  
**Ordem:** 2 de 4  
**Abrir no Docs:** seção 3.2 (técnicas); Tabela 7 US002; INC-03 e INC-04

---

## Texto para falar

Obrigado, Denise. Eu sou o Naum.

Em cerca de vinte segundos: as três técnicas de caixa preta que usamos. **Classes de equivalência** separam entradas que o sistema trata do mesmo jeito. **Valor limite** testa as bordas dessas classes. **Grafo causa-efeito** liga causas a efeitos e vira tabela de decisão. Com isso chegamos aos cinquenta e oito casos, todos rastreáveis até cenário e regra de negócio. `[mostrar Quadro 1 ou início da 3.2 — 5 segundos]`

Eu fiquei com a **US002**, busca de produtos: dez casos, CT02.1 a CT02.10. Os limites de tamanho do termo — duzentos e cinquenta e quatro, duzentos e cinquenta e cinco, duzentos e cinquenta e seis caracteres — passaram. Os problemas foram outros.

**INC-03:** a Parte 1 diz paginação de **seis** itens. No site, o seletor Display vem em **oito**, com opções quatro, oito e doze. Com sete resultados, todos aparecem numa página só. Por isso CT02.3 e CT02.4 falharam. `[mostrar INC-03 ou Figura da busca]`

**INC-04:** a especificação diz que campo vazio **ou só com espaços** abre o alerta “Please enter some search keyword”. Só o campo **vazio** abre o alerta. Com cinco espaços, a consulta vai para `/search` e a mensagem vira “Search term minimum length is 3 characters”.

Aqui aparece a diferença entre manual e automático. No **CT02.1**, eu aprovei no manual porque havia só quatro resultados e o limite de seis não era ultrapassado. O script conferiu a **configuração** do seletor — oito em vez de seis — e **reprovou**. Ou seja: o oráculo automático foi mais estrito que o critério humano. `[mostrar linha CT02.1 na Tabela 11]`

A classificação sugerida: paginação como especificação a ajustar, e espaços como ambos, de baixa severidade — itens B2 e B3.

Passo à **Raquel**, que fala do gift card e também da user story do computador.

---

## Dicas de gravação

- A parte das técnicas deve caber em ~20–25 s; não detalhe os grafos Mermaid.
- Enfatize CT02.1: é o melhor exemplo de manual × automático.
