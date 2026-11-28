# Script — Gabriel Santos Teixeira

**Tempo alvo:** ~2 min 30 s de fala + ~2 min de vídeo  
**Ordem:** 4 de 4 (fecha a apresentação)  
**Documento:** `_Trabalho_V_V_Teste_FINAL.pdf` (mesmo conteúdo do Docs)  
**Vídeo:** `docs/apresentacao/suite-automatizada.mp4`

Grave **câmera + tela**, com o PDF/Docs aberto. Avance a página quando o script pedir `[página N]`.

---

## Texto para falar (siga as páginas)

Obrigado, Raquel. Eu sou o Gabriel, e fecho a apresentação.

`[página 32]`

Começo na seção **2. Recursos**, ambiente de testes. O sistema sob teste é o **Demo Web Shop** público da Tricentis. Não provisionamos servidor próprio: tudo rodou contra o site na internet. Na máquina M1 usamos Arch Linux, Chromium na execução manual e **Firefox** na automação, com **Node.js**, **selenium-webdriver**, **geckodriver** via Selenium Manager e **Mocha**.

`[página 33 — rolar até Tabela 1]`

Aqui está a **Tabela 1**. Eu fiquei como analista e testador da **US005**, cupom e gift card, e da **US006**, checkout, e também como responsável pela suíte automatizada.

`[página 34 → 35 — Tabela 2, bloco Gabriel]`

Na **Tabela 2** estão as minhas atividades: especificar as duas US, preparar os CT05 e CT06, executar o manual — com o **CT05.1 bloqueado** — construir a suíte Selenium e rodar os automáticos de todas as user stories.

`[página 61]`

Nas técnicas, a **Figura 10** e a tabela de causa-efeito da **US005**: carrinho vazio, cupom inválido, gift card inválido e o caminho de sucesso com desconto.

`[página 62]`

Na **US006**, a tabela liga o aceite dos termos, visitante ou autenticado, e o preenchimento do Billing Address aos casos CT06.1 a CT06.6.

`[página 117]`

Nos registros automáticos, a **US005**. O **CT05.1**, código válido, ficou **pendente**: não há cupom válido publicado no site. Os demais — cupom inexistente, gift card inválido, campos em branco ou só com espaços, carrinho vazio — **passaram**.

`[páginas 118–119]`

Na **US006**, checkout sem termos, visitante, autenticado e billing válido também passaram. Os **CT06.5** e **CT06.6** passaram **depois** da correção do script **SCR-01**, apontada aqui para as Figuras 37 e 38.

`[página 134]`

O **SCR-01** foi defeito do **teste**, não do sistema: no one page checkout o Continue manda o billing por AJAX, e o script lia as mensagens antes de elas aparecerem. Prioridade alta, porque bloqueava dois casos. Status: **corrigido**.

`[páginas 135–136]`

Figura **37**: billing em branco, oito mensagens, permanece no Passo 1. Figura **38**: e-mail inválido, mensagem “Wrong email”, sem avançar.

`[página 137]`

O **SCR-02** era uma asserção a mais no CT02.4, sobre o texto do campo de busca, que não estava na saída esperada. Também **corrigido**. Nenhum dos dois entra no índice de correção do produto.

`[tocar suite-automatizada.mp4]`

Agora a suíte com Firefox visível. Enquanto roda: a maior parte passa; falham limites do cadastro, paginação e HDD; três ficam pending — CT03.12, CT04.8 e CT05.1.

`[após o vídeo → página 141]`

Na **Finalização**, base explícita: cinquenta e cinco executados, ou cinquenta e oito no total, com três bloqueados.

`[página 142 — Relatório Resumo / Tabela 15]`

Números: **cinquenta e oito** casos criados; **noventa e quatro vírgula oitenta e três por cento** executados; **oitenta e três vírgula sessenta e quatro por cento** de sucesso nos executados — quarenta e seis a nove em cada modalidade; **zero por cento** corrigido pelo desenvolvedor, porque o sistema é de terceiros. Os cinco incidentes do sistema seguem abertos.

`[página 143]`

Nas **Conclusões**, o ciclo completo de caixa preta em sistema real: especificar, derivar, executar manual e automático, registrar incidentes e fechar o relatório.

`[opcional — páginas 146–147, se sobrar tempo]`

Na minha percepção: o ambiente limitou o CT05.1; o SCR-01 ensinou a não confiar em pausa fixa no AJAX; e a automação continua caixa preta, mas o Page Object obriga a transformar cada saída esperada num oráculo preciso.

A suíte está no GitHub: **GabrielSTCC/demowebshop-testes**. Com isso encerramos. Obrigado.

---

## Mapa rápido (para colar ao lado da tela)

| Página | Fala em uma linha |
|---|---|
| 32 | Ambiente M1 + Selenium/Mocha/Firefox |
| 33–35 | Tabela 1 e 2 — US005, US006, suíte |
| 61–62 | Grafo/tabela US005 e US006 |
| 117–119 | CT05 bloqueado + CT06 / SCR-01 citado |
| 134–137 | SCR-01 (corrigido) + Figuras 37–38 + SCR-02 |
| vídeo | Suíte 46 / 9 / 3 |
| 141–142 | Finalização e Tabela 15 |
| 143 | Conclusões / fechamento |
| 146–147 | Percepção (só se der tempo) |

## Dicas de gravação

- Avance a página **antes** de falar o trecho correspondente.
- No vídeo, não narre cada CT: só “passou / falhou conhecido / pending”.
- Se o tempo apertar, pule 61–62 e 146–147; mantenha 32 → 117–119 → 134–137 → vídeo → 141–143.
