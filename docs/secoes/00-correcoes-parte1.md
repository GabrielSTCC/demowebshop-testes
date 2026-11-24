# Correções sugeridas à Parte 1

Esta seção reúne as inconsistências encontradas no documento da primeira parte durante a derivação e a execução dos casos de teste. Ela se divide em dois blocos: (A) correções editoriais e de identificação, que não dependem da execução; e (B) regras de negócio contraditas pelo comportamento observado do sistema, identificadas pelos casos de teste da segunda parte.

Para manter a rastreabilidade com os casos de teste já escritos, a segunda parte deste relatório **mantém a numeração original** das regras e dos cenários, com os desambiguadores indicados a seguir — por exemplo, "RN07 (US001)" e "RN07 (US002)", e "CE010 (US001)" para o segundo CE009.

## A. Correções editoriais e de identificação

| Nº | Local na Parte 1 | Problema | Correção sugerida |
|---|---|---|---|
| A1 | US001, cenário "Realizar cadastro sem preencher o Confirm Password" | Identificador **CE009** duplicado: o cenário "Confirm Password diferente do campo Password" já usa CE009. | Renomear o cenário de Confirm Password vazio para **CE010 (US001)**. Na Parte 2, o CT01.10 já o referencia como CE010. |
| A2 | US001, CE007 (e-mail já existente) | A mensagem citada é "email is registered", mas a RN04, o critério de aceite e o próprio sistema exibem **"The specified email already exists"** (confirmado no CT01.7). | Substituir a mensagem do CE007 por "The specified email already exists". |
| A3 | US001 (RN07) e US002 (RN07) | O identificador **RN07** aparece duas vezes: na US001 (não persistência da conta) e na US002 (campo Search store obrigatório). | Renumerar conforme o Quadro A1, a seguir. |
| A4 | US005, RN26 e RN27 | As duas regras têm **texto idêntico** (trim + verificação case-insensitive). | Fundir as duas em uma única regra e eliminar a duplicata (Quadro A1). |
| A5 | US005, RN29 | A fórmula "Total= (0,Sub-Total-Desconto+Shipping+Tax)" está quebrada: falta a função de máximo e o parêntese está mal posicionado. | **Total = max(0, Sub-Total − Desconto) + Shipping + Tax**, ou seja, o desconto nunca torna o valor dos produtos negativo. |
| A6 | US005, "Saídas e pós-condição" | O exemplo "Discount: -10. 00 𝑜𝑢 𝐺𝑖𝑓𝑡𝐶𝑎𝑟𝑑: −25.00" saiu com caracteres matemáticos em itálico (artefato de conversão) e a fórmula repete o problema da RN29. | Reescrever como "Discount: −10.00 ou Gift card: −25.00" e alinhar a fórmula com a RN29 corrigida. |
| A7 | US001, CE001 | Palavra repetida: "E informa **informa** uma Password com 6 ou mais caracteres". | "E informa uma Password com 6 ou mais caracteres". |
| A8 | US003, CE002 | Erro ortográfico: "**Omisão** ou invalidez dos campos". | "**Omissão** ou invalidez dos campos". |
| A9 | Capa | E-mails dos alunos ausentes: os marcadores "E-mail_aluno2" a "E-mail_aluno6" não foram substituídos, e há **seis** marcadores para **cinco** integrantes. | Informar o e-mail institucional (@alu.ufc.br) de cada integrante e remover o sexto marcador. |
| A10 | Seções 1.1, 1.2 e "Referências" | Títulos com parênteses vazios: "1.1 Definição do Sistema ()", "1.2 Definição dos Artefatos ()" e "Referências ()". | Remover os parênteses ou preenchê-los com o conteúdo esperado pelo template. |
| A11 | Capa | "Professor: Dr. Jacilane Rabelo". | "Professora: Dr.ª Jacilane Rabelo". |
| A12 | US001, RN01 x CE002–CE005 | A RN01 transcreve as mensagens sem ponto final ("First name is required"), enquanto os cenários e o sistema usam ponto ("First name is required."). | Padronizar com ponto final, como o sistema exibe (CT01.2 a CT01.5). |
| A13 | US001, RN05 | Aspas abertas e não fechadas: "Mensagem observada: “The password should have at least 6 characters, já o limite…". | Fechar as aspas após "characters." e separar a mensagem do texto sobre o limite máximo. |
| A14 | US002, RN07 | A frase começa sem artigo e em minúscula: "RN07. campo Search store é…". | "RN07. O campo Search store é…". |

**Quadro A1 – Proposta de renumeração das regras de negócio (itens A3 e A4)**

| Numeração original | Numeração proposta | Observação |
|---|---|---|
| RN01 a RN07 (US001) | RN01 a RN07 | Sem alteração. |
| RN07 (US002) | RN08 | Desloca +1. |
| RN08 a RN26 | RN09 a RN27 | Desloca +1. |
| RN27 (duplicata da RN26) | — | Removida (conteúdo fundido na nova RN27). |
| RN28 a RN36 | RN28 a RN36 | Sem alteração: a remoção da duplicata compensa o deslocamento. |

Com essa proposta, só mudam os números de RN07 (US002) até RN26; as demais regras permanecem com a numeração atual. Se a renumeração for adotada, as referências a RN nas seções 3.2 a 3.8 devem ser atualizadas pela mesma tabela.

## B. Regras contraditas pelo comportamento observado do sistema

Os itens abaixo resultam da execução dos casos de teste (seções 3.5 a 3.8). Para cada um, indica-se se a divergência é tratada como **defeito do sistema** (o comportamento observado é inadequado independentemente do que a especificação diga), como **especificação a ajustar** (o sistema se comporta de forma coerente, mas diferente do que foi documentado) ou como **ambos**. A classificação é uma recomendação da equipe: como o Demo Web Shop é um sistema de terceiros, a decisão final sobre o que é requisito cabe ao responsável pelo produto.

| Nº | Regra | O que a Parte 1 afirma | O que foi observado | CTs | Classificação sugerida |
|---|---|---|---|---|---|
| B1 | RN02 e RN05 (US001) — limite de 255 caracteres e HTTP 500 | First name, Last name e Password aceitam até 255 caracteres; acima disso ocorre exceção não tratada (HTTP 500). | Com 254 e 255 caracteres nos três campos, o sistema exibe a página "We're sorry, an internal error occurred." e, segundo a execução manual, **cria a conta e autentica o cliente**. First name com 256 e Password com 256 são **aceitos** ("Your registration completed"). Last name com 999 gera a página de erro, mas a conta também é criada. | CT01.12 a CT01.16 | **Ambos.** (a) Defeito do sistema: exibir erro interno depois de gravar a conta deixa o cadastro em estado inconsistente e viola a RN07 (US001), que proíbe persistir a conta quando há violação de regra. (b) Especificação a ajustar: o limite real não é 255 de forma uniforme (o campo Password declara `data-val-length-max="999"` no HTML), e um requisito não deveria prescrever um HTTP 500 como resultado esperado; o recomendável é especificar o limite efetivo de cada campo e uma mensagem de validação amigável. |
| B2 | RN10 (US002) — paginação | Resultados paginados a cada **6** itens. | O seletor "Display" vem com **8** por página (opções 4, 8 e 12); buscas com 7 resultados os mostram em uma única página. | CT02.1, CT02.3, CT02.4 | **Especificação a ajustar.** A grade, a ordenação por Position e o filtro por substring funcionam; apenas o tamanho de página documentado difere do configurado na loja. Se o valor 6 for um requisito de negócio, passa a ser defeito de configuração. |
| B3 | RN07 (US002) — termo só com espaços | Campo vazio **ou só com espaços** impede a consulta e exibe o alerta "Please enter some search keyword". | Só o campo vazio dispara o alerta. Com 5 espaços, a consulta é enviada a `/search` e o servidor responde "Search term minimum length is 3 characters". | CT02.6 | **Ambos, de baixa severidade.** A busca continua sendo recusada (nenhum produto é listado), mas por outra regra (RN09) e com outra mensagem. Pode-se ajustar a RN07 para descrever esse comportamento ou registrar a falta de trim na validação do cliente como defeito menor. |
| B4 | RN19 (US004) — pré-seleção dos atributos obrigatórios | Processor, RAM, HDD e OS carregam com opções válidas pré-selecionadas. | O grupo **HDD vem sem nenhuma opção marcada**; ao clicar em *Add to cart* sem escolher, o sistema exibe "Please select HDD" e não adiciona o item. Além disso, o Software "Microsoft Office" vem **marcado** por padrão. | CT04.1 | **Especificação a ajustar.** A obrigatoriedade do HDD é garantida por validação explícita, o que preserva o objetivo da regra (evitar submissões incompletas). A RN19 e o critério de aceite devem descrever que o HDD exige seleção manual e que o Office vem pré-marcado. Se a pré-seleção for requisito, passa a ser defeito. |

### Observações menores (sem falha de caso de teste)

Estes pontos não reprovaram nenhum CT, mas também merecem ajuste no texto da Parte 1:

- **RN01/RN06 (US001):** com a Password vazia, o sistema exibe, além de "Password is required.", a mensagem "The password and confirmation password do not match." (CT01.5).
- **RN21 (US004):** a opção padrão de Processor tem acréscimo de +15.00, que não aparece nos exemplos de variações pagas. No CT04.2, o preço unitário no carrinho foi 1500.00 (1485.00 + 15.00); na página do produto, o preço exibido permaneceu 1200.00 ao trocar as opções.
- **US006 (pré-condições):** a tela intermediária do visitante usa a URL `/login/checkoutasguest?returnUrl=%2Fcart`, e não `/login` puro (CT06.2).
- **RN18 (US003):** o texto do campo Message não aparece na linha do item no carrinho, que mostra apenas remetente e destinatário (CT03.1). Não foi possível confirmar se a mensagem fica gravada no item.
- **US003 CE004, US004 CE003 e US005 CE001:** esses cenários dependem de produto sem estoque ou de cupom/gift card válido, condições que não existem no site público. Convém registrar na Parte 1 que só são verificáveis com acesso administrativo.
