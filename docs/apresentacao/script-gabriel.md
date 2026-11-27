# Script — Gabriel Santos Teixeira

**Tempo alvo:** ~2 min 30 s de fala + ~2 min de vídeo  
**Ordem:** 4 de 4 (fecha a apresentação)  
**Abrir no Docs:** seção 2.1; 3.7/3.8; 3.9 (Relatório Resumo / Tabela 15)  
**Vídeo:** `docs/apresentacao/suite-automatizada.mp4`

---

## Texto para falar

Obrigado, Raquel. Eu sou o Gabriel.

Ambiente, em uma frase: testamos o Demo Web Shop público, em Arch Linux, execução manual no Chromium e automação com **Node, Mocha, Selenium WebDriver e Firefox**. O geckodriver vem pelo Selenium Manager. `[mostrar seção 2.1 — 5 segundos]`

Eu fiquei com a **US005**, cupom e gift card no carrinho, e a **US006**, checkout. Nos casos executados, tudo passou. O **CT05.1**, código válido, ficou **bloqueado**: não existe cupom válido publicado no site. Na US006 o aprendizado técnico foi o **SCR-01**: o billing valida por AJAX, e o script lia as mensagens cedo demais. Corrigimos a espera; CT06.5 e CT06.6 passaram. O **SCR-02** era uma asserção a mais no CT02.4, sem base na saída esperada — também corrigido. Defeito de **script**, não do sistema. `[mostrar SCR-01 se couber]`

Também construí a suíte: Page Objects em `tests/paginas/` e um `it` por caso em `tests/specs/`. Vou mostrar a execução com Firefox visível. Enquanto roda, observem: a maior parte passa; falham os limites do cadastro, a paginação e o HDD; três ficam pending. `[tocar suite-automatizada.mp4 — comentar por cima sem narrar cada CT]`

`[após o vídeo, ou no final dele]`

Números da seção 3.9: **cinquenta e oito** casos criados; **cinquenta e cinco** executados — noventa e quatro vírgula oitenta e três por cento; **quarenta e seis** aprovações e **nove** reprovações em cada modalidade — oitenta e três vírgula sessenta e quatro por cento de sucesso; **zero por cento** corrigido pelo desenvolvedor, porque o sistema é da Tricentis. Os cinco incidentes do sistema seguem **abertos**. `[mostrar Tabela 15]`

A suíte e a documentação estão no GitHub: **GabrielSTCC/demowebshop-testes**. Com isso encerramos. Obrigado.

---

## Dicas de gravação / ao vivo

- Fale a parte técnica **antes** do vídeo; no vídeo só comente falhas conhecidas.
- Se o vídeo passar de ~3,5 min na hora, use o trecho: início da suíte + uma falha da US001 + uma da US002 + fechamento “46 passing / 9 failing / 3 pending”.
- Não leia a URL inteira; diga o nome do repositório.
