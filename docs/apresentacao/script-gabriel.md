# Script — Gabriel Santos Teixeira

**Tempo alvo:** ~3 min de fala + ~2 min de vídeo  
**Documento:** `_Trabalho_V_V_Teste_FINAL.pdf` (câmera + tela)  
**Vídeo:** `docs/apresentacao/suite-automatizada.mp4`

Avance a página quando o script pedir. Fale como conversa — não leia números de coluna.

---

## Texto para falar

Obrigado, Raquel. Boa noite, professora, boa noite, pessoal. Eu fiquei responsável pelas User Stories **US005** e **US006**, pela construção e execução da suíte automatizada de todo o projeto e pela consolidação do relatório final.

---

### Páginas 32–35 — Quem sou eu no trabalho e o ambiente

`[página 32]`

Começo pelo ambiente. Testamos o **Demo Web Shop** público da Tricentis, pela internet, sem servidor próprio. Na máquina M1: Arch Linux, Chromium no manual, e na automação **Firefox** com **Node.js**, **Selenium**, **geckodriver** e **Mocha**.

`[páginas 33–35 — Tabelas 1 e 2]`

Nas Tabelas 1 e 2 aparece a minha função: US005, US006 e a suíte Selenium. Na prática, preparei e executei os CT05 e CT06, montei a automação das seis user stories e consolidei o relatório — tudo em 19/11/2026. O **CT05.1** já aparece como bloqueado, e eu explico o porquê agora.

---

### Página 61 — US005 (cupom e gift card)

`[página 61 — Figura 10 e tabela da US005]`

A **US005** é aplicar cupom ou código de gift card no carrinho. Derivei **seis** casos, CT05.1 a CT05.6, com classes de equivalência, valor limite — zero itens versus um ou mais no carrinho — e este **grafo causa-efeito**.

O que este gráfico e esta tabela querem dizer, de forma simples: três perguntas sobre o carrinho.

1. Tem item no carrinho?  
2. O cupom é válido?  
3. O gift card é válido?

Conforme a resposta, o sistema faz uma de três coisas: avisa que o carrinho está vazio; recusa o código e mantém os valores; ou aplica o desconto.

Na prática:
- O **CT05.1**, código válido — por exemplo `' 50off '` ou `'GC-100-VALIDO'` — ficou **bloqueado** no manual e **pendente** no automático. O site público não tem cupom válido publicado; os exemplos da Parte 1 eram fictícios.
- Os outros **cinco** casos passaram **100%** nas duas modalidades. Cupom inexistente, gift card inexistente, cupom em branco e gift card só com espaços: em todos, o sistema mostrou *“The coupon code you entered couldn't be applied to your order”* e **não alterou** o carrinho. Com o carrinho vazio, mostrou *“Your Shopping Cart is empty!”* e escondeu os blocos de código.

Ou seja: para códigos inválidos e carrinho vazio, a loja se comportou exatamente como a especificação pedia. Só o caminho “código válido” não deu para exercitar no ambiente público.

---

### Página 62 — US006 (checkout) — versão didática

`[página 62 — tabela da US006]`

A **US006** é iniciar o checkout: aceitar os termos e validar o endereço de cobrança. Também são **seis** casos, CT06.1 a CT06.6.

Esta tabela parece cheia, mas a ideia é só uma: **cada coluna é um caminho do usuário**, do “tentei sair sem aceitar os termos” até “preenchi o billing errado”.

Em linguagem de loja:

- **Sem marcar os termos** → o sistema trava no carrinho e abre o aviso para aceitar.  
- **Visitante com termos aceitos** → passa por uma tela intermediária e pode seguir como convidado.  
- **Cliente já logado** → vai direto ao checkout, com billing.  
- **Billing preenchido certo** → avança para o próximo passo, sem fechar o pedido.  
- **Billing em branco** → oito avisos vermelhos, continua no mesmo passo.  
- **E-mail inválido**, tipo `usuario.com` → mensagem *“Wrong email”*, também sem avançar.

Todos os **seis** casos passaram no manual e no automático. O detalhe técnico importante — o script que lia a mensagem cedo demais — eu mostro daqui a pouco, no SCR-01.

---

### Páginas 117–119 — O que a tabela de registros confirma

`[páginas 117–119]`

Aqui está a mesma história em formato de registro: uma linha por caso, com o que esperávamos e o que o manual e o Selenium obtiveram.

Apontem comigo o **CT05.1**: bloqueado / pendente. Em seguida CT05.2 a CT05.6 e CT06.1 a CT06.4: **passou** dos dois lados. Nos **CT06.5 e CT06.6**, a própria tabela já avisa: passaram **depois** da correção do script, ver Figuras 37 e 38.

---

### Páginas 32 (lembrar stack) + 134–137 — Suíte e SCR-01 / SCR-02

`[pode voltar um instante à 32 se quiser mostrar a stack; senão siga na 134]`

A suíte foi feita na M1 com Node, Selenium, Mocha e Firefox, no padrão **Page Object**: as páginas ficam em `tests/paginas/`, os casos em `tests/specs/`. Assim separamos “como clicar na tela” de “o que este caso verifica”. Continua sendo caixa preta — o Selenium só vê a interface, como um usuário — mas o código fica organizado e reutilizável.

Cada spec abre um Firefox limpo; na US006 limpamos cookies para isolar o carrinho; e os cadastros usam e-mail único com timestamp. A suíte toda — 58 casos, 55 rodando e 3 com `it.skip` — leva cerca de **dois minutos** e grava screenshot de cada caso.

`[página 134]`

Durante a automação encontramos **dois** defeitos no **próprio script**, não no Demo Web Shop.

O **SCR-01**, nesta tabela: status **Corrigido**, prioridade alta. Nos CT06.5 e CT06.6, o botão Continue do one page checkout manda o billing por **AJAX** — aparece “Loading next step...”. A primeira versão do script lia as mensagens **antes** da resposta do servidor e gerava falso negativo. A correção foi uma **espera explícita** pela mensagem de erro ou pelo próximo passo.

`[páginas 135–136]`

A **Figura 37** mostra o CT06.5 depois da correção: billing em branco, oito mensagens, ainda no Passo 1.  
A **Figura 38** mostra o CT06.6: *“Wrong email”*, sem avançar.

`[página 137]`

O **SCR-02** foi na busca, CT02.4: havia uma asserção a mais sobre o texto do campo após a consulta, critério que **não** estava na especificação. Removemos. Os dois SCRs entram no relatório como defeito de teste; **não** entram no zero por cento de correção do produto.

---

### Vídeo da suíte

`[tocar suite-automatizada.mp4]`

Agora a execução com Firefox visível. Enquanto roda: a maior parte passa; falham os casos que o grupo já mostrou — limites do cadastro, paginação, HDD; e três ficam pending, entre eles o nosso CT05.1.

---

### Páginas 141–143 — Síntese e conclusão

`[página 141–142]`

Para fechar os números. Dos **58** casos, **55** rodaram — 94,83% — e **3** ficaram bloqueados. Em **cada** modalidade: **46** aprovações e **9** reprovações — 83,64% e 16,36% dos executados. No consolidado, **45** passaram nas duas e **10** divergiram, reunidos nos cinco incidentes do sistema, todos **abertos**, porque a loja é de terceiros. Correção pelo desenvolvedor: **0%**.

A **Tabela 15** só organiza isso lado a lado: manual, automático e união dos dois.

`[página 143]`

Cinco lições que este trabalho deixa:

1. **A especificação também se verifica** — ambiguidade e regra duplicada, achadas cedo, custam menos.  
2. **Os valores-limite concentram defeito** — na US001, as falhas graves estavam nas bordas, inclusive gravar a conta e depois mostrar erro interno.  
3. **Nem toda reprovação é bug de código** — cabe ao testador separar defeito do sistema, ajuste de especificação e falha do próprio script.  
4. **Manual e automático se complementam** — a automação pega rigor e repetição; o olho humano pega efeito fora do oráculo, como a conta criada no CT01.15.  
5. **O ambiente limita a cobertura** — sem cupom válido e sem estoque zerado, três casos não rodaram; em projeto real, isso pede homologação com massa controlada.

A suíte está no GitHub: **GabrielSTCC/demowebshop-testes**. Com isso encerramos. Obrigado.

---

## Mapa rápido

| Página | Fale sobre |
|---|---|
| 32–35 | Ambiente + sua função nas Tabelas 1 e 2 |
| 61 | US005 em linguagem simples: 3 perguntas → 3 respostas; CT05.1 bloqueado; 5/5 ok |
| 62 | US006: cada caminho do checkout em português de loja (sem “coluna R5”) |
| 117–119 | Confirmar na tabela: CT05.1 pendente; 06.5/06.6 após SCR-01 |
| 134–137 | Suíte Page Object; SCR-01 AJAX; Figuras 37–38; SCR-02 |
| vídeo | 46 / 9 / 3 |
| 141–143 | Números + cinco lições + fechamento |

## O que mudou em relação à versão anterior

- Página **62** sem jargão de “causa C1 / efeito com X”: só caminhos do usuário.  
- US005 e US006 no tom do roteiro da colega (resultados, mensagens, 100% nos executáveis).  
- Bloco de automação + SCR alinhado ao texto que ela mandou.  
- Fechamento com as **cinco lições**, não só a Tabela 15.
