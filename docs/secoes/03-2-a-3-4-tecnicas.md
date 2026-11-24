## 3.2 Aplicação de Técnicas de Teste e Definição de Casos de Teste

### Passo a passo da aplicação das técnicas

Os casos de teste foram derivados da especificação da Parte 1 (cenários CE, regras de negócio RN e critérios de aceite) com as técnicas funcionais de particionamento em classes de equivalência, análise de valor limite e grafo causa-efeito (Myers et al., 2011; ISO/IEC/IEEE, 2021b), seguindo o mesmo roteiro para cada *user story*:

1. **Leitura da especificação.** Para cada US, foram listados os campos de entrada, as pré-condições, as mensagens de validação transcritas e as saídas esperadas. Nessa leitura foram identificadas as inconsistências registradas na seção "Correções sugeridas à Parte 1" (por exemplo, o CE009 duplicado na US001, tratado aqui como CE010).
2. **Identificação das condições de entrada.** Cada regra de negócio foi convertida em uma ou mais condições de entrada mensuráveis — por exemplo, "comprimento do First name (F)" para a RN02 e "Qty" para a RN16/RN22.
3. **Particionamento em classes de equivalência.** Para cada condição, foram definidas as classes válidas (CVn) e inválidas (CIn). A numeração recomeça em cada US. Escolheu-se pelo menos um representante por classe, combinando várias classes válidas no mesmo caso quando possível e isolando cada classe inválida em um caso próprio, para que a causa de uma recusa seja inequívoca.
4. **Análise de valor limite.** Nas condições com domínio ordenado (comprimento de texto, quantidade, tamanho do termo de busca, itens no carrinho), testaram-se os valores V.I.−1, V.I., V.I.+1, V.S.−1, V.S. e V.S.+1. Quando a especificação não define limite superior (por exemplo, Qty), registrou-se apenas o limite inferior. Quando a regra cita um valor robusto (999 caracteres na RN02), ele foi incluído.
5. **Grafo causa-efeito.** As condições foram reescritas como causas booleanas (Cn) e as saídas como efeitos (En), ligados por operadores AND, OR e NÃO, com as restrições de dependência entre causas (por exemplo, o formato do e-mail só é avaliado se o campo estiver preenchido).
6. **Tabela de decisão.** O grafo foi convertido em regras (Rn), uma por combinação relevante de causas, usando `V` (verdadeiro), `F` (falso) e `-` (indiferente). Cada regra recebeu ao menos um caso de teste.
7. **Definição dos casos de teste.** Cada CT recebeu identificador (CTxx.y, em que xx é a US), objetivo, entradas concretas, passos e saída esperada, transcrita exatamente como na Parte 1. Os dados-base e as convenções estão em `docs/casos-de-teste.md`.
8. **Rastreabilidade.** Cada CT foi associado ao cenário (CE), às regras (RN), às classes ou limites e à regra da tabela de decisão de origem (Quadro 1). Os casos que dependem de condições inexistentes no site público foram marcados como não executáveis (CT03.12, CT04.8 e CT05.1).

**Convenções.** `CVn` = classe válida; `CIn` = classe inválida; V.I. = valor inferior do domínio válido; V.S. = valor superior do domínio válido; nas tabelas de decisão, `V` = verdadeiro, `F` = falso e `-` = indiferente. Na coluna "Técnica", CE = classes de equivalência, VL = valor limite e CEF = grafo causa-efeito/tabela de decisão (não confundir com o identificador de cenário CE00x).

**Quadro 1 – Matriz de rastreabilidade dos casos de teste**

| CT | Título curto | US | CE | RN | Técnica | Executável |
|---|---|---|---|---|---|---|
| CT01.1 | Cadastro válido (V.I.+1) | US001 | CE001 | RN01–RN06 | CE, VL, CEF | Sim |
| CT01.2 | First name vazio | US001 | CE002 | RN01, RN07 (US001) | CE, VL, CEF | Sim |
| CT01.3 | Last name vazio | US001 | CE003 | RN01, RN07 (US001) | CE, VL, CEF | Sim |
| CT01.4 | Email vazio | US001 | CE004 | RN01, RN07 (US001) | CE, CEF | Sim |
| CT01.5 | Password vazia | US001 | CE005 | RN01, RN07 (US001) | CE, CEF | Sim |
| CT01.6 | Email inválido | US001 | CE006 | RN03, RN07 (US001) | CE, CEF | Sim |
| CT01.7 | Email duplicado (maiúsculas) | US001 | CE007 | RN04, RN07 (US001) | CE, CEF | Sim |
| CT01.8 | Password com 5 caracteres | US001 | CE008 | RN05, RN07 (US001) | CE, VL, CEF | Sim |
| CT01.9 | Confirm diferente (caixa) | US001 | CE009 | RN06, RN07 (US001) | CE, CEF | Sim |
| CT01.10 | Confirm vazio | US001 | CE010 | RN01, RN06, RN07 (US001) | CE, CEF | Sim |
| CT01.11 | Limite inferior, sem Gender | US001 | CE001 | RN01, RN02, RN05 | CE, VL, CEF | Sim |
| CT01.12 | 254 caracteres (V.S.−1) | US001 | CE001 | RN02, RN05 | VL, CEF | Sim |
| CT01.13 | 255 caracteres (V.S.) | US001 | CE001 | RN02, RN05 | VL, CEF | Sim |
| CT01.14 | First name 256 (HTTP 500) | US001 | CE001 | RN02, RN07 (US001) | CE, VL, CEF | Sim |
| CT01.15 | Last name 999 (HTTP 500) | US001 | CE001 | RN02, RN07 (US001) | CE, VL, CEF | Sim |
| CT01.16 | Password 256 (HTTP 500) | US001 | CE001 | RN05, RN07 (US001) | CE, VL, CEF | Sim |
| CT02.1 | Busca "computer" (visitante) | US002 | CE001 | RN10, RN12 | CE, CEF | Sim |
| CT02.2 | Termo com 2 caracteres | US002 | CE002 | RN09 | CE, VL, CEF | Sim |
| CT02.3 | Termo com 3 caracteres | US002 | CE001 | RN09, RN10 | VL, CEF | Sim |
| CT02.4 | "  COMP  " autenticado | US002 | CE001 | RN08, RN09, RN10, RN12 | CE, VL, CEF | Sim |
| CT02.5 | Busca vazia | US002 | CE003 | RN07 (US002) | CE, VL, CEF | Sim |
| CT02.6 | Busca só com espaços | US002 | CE003 | RN07 (US002), RN08 | CE, VL, CEF | Sim |
| CT02.7 | Sem correspondência | US002 | CE004 | RN10, RN11 | CE, CEF | Sim |
| CT02.8 | Termo com 254 caracteres | US002 | CE004 | RN09, RN10, RN11 | VL, CEF | Sim |
| CT02.9 | Termo com 255 caracteres | US002 | CE004 | RN09, RN10, RN11 | VL, CEF | Sim |
| CT02.10 | Termo com 256 caracteres | US002 | CE004 | RN09 | CE, VL, CEF | Sim |
| CT03.1 | Gift card válido, Qty 1 | US003 | CE001 | RN13, RN15–RN18 | CE, VL, CEF | Sim |
| CT03.2 | Message vazia, Qty 2 | US003 | CE001 | RN15, RN16, RN17 | CE, VL, CEF | Sim |
| CT03.3 | Recipient's Name vazio | US003 | CE002 | RN13, RN14 | CE, CEF | Sim |
| CT03.4 | Recipient's Email inválido | US003 | CE002 | RN13, RN14 | CE, CEF | Sim |
| CT03.5 | Your Name vazio | US003 | CE002 | RN13, RN14 | CE, CEF | Sim |
| CT03.6 | Your Email inválido | US003 | CE002 | RN13, RN14 | CE, CEF | Sim |
| CT03.7 | Quatro campos vazios | US003 | CE002 | RN13, RN14, RN15 | CE, CEF | Sim |
| CT03.8 | Qty 0 | US003 | CE003 | RN16 | CE, VL, CEF | Sim |
| CT03.9 | Qty −1 | US003 | CE003 | RN16 | CE, VL, CEF | Sim |
| CT03.10 | Qty 1.5 | US003 | CE003 | RN16 | CE, VL, CEF | Sim |
| CT03.11 | Qty vazia | US003 | CE003 | RN16 | CE, VL, CEF | Sim |
| CT03.12 | Gift card sem estoque | US003 | CE004 | RN16, RN17 | CE, CEF | Não |
| CT04.1 | Configuração padrão, Qty 1 | US004 | CE001 | RN19, RN20, RN22, RN24 | CE, VL, CEF | Sim |
| CT04.2 | Configuração alterada, Qty 2 | US004 | CE001 | RN19–RN22, RN24 | CE, VL, CEF | Sim |
| CT04.3 | Qty 0 | US004 | CE002 | RN22 | CE, VL, CEF | Sim |
| CT04.4 | Qty −1 | US004 | CE002 | RN22 | CE, VL, CEF | Sim |
| CT04.5 | Qty 1.5 | US004 | CE002 | RN22 | CE, VL, CEF | Sim |
| CT04.6 | Qty "abc" | US004 | CE002 | RN22 | CE, VL, CEF | Sim |
| CT04.7 | Qty vazia | US004 | CE002 | RN22 | CE, VL, CEF | Sim |
| CT04.8 | Computador sem estoque | US004 | CE003 | RN23 | CE, CEF | Não |
| CT05.1 | Código válido | US005 | CE001 | RN25, RN26, RN27, RN29 | CE, CEF | Não |
| CT05.2 | Cupom inexistente | US005 | CE002 | RN25, RN28, RN30 | CE, VL, CEF | Sim |
| CT05.3 | Gift card inexistente | US005 | CE002 | RN25, RN28, RN30 | CE, CEF | Sim |
| CT05.4 | Cupom em branco | US005 | CE003 | RN28, RN30 | CE, VL, CEF | Sim |
| CT05.5 | Gift card só com espaços | US005 | CE003 | RN26, RN27, RN28, RN30 | CE, VL, CEF | Sim |
| CT05.6 | Carrinho vazio | US005 | CE004 | RN31 | CE, VL, CEF | Sim |
| CT06.1 | Checkout sem termos | US006 | CE004 | RN32 | CE, CEF | Sim |
| CT06.2 | Checkout como visitante | US006 | CE001 | RN32, RN33, RN34 | CE, CEF | Sim |
| CT06.3 | Checkout autenticado | US006 | CE002 | RN32, RN34 | CE, CEF | Sim |
| CT06.4 | Billing válido | US006 | CE003 | RN34, RN35, RN36 | CE, CEF | Sim |
| CT06.5 | Billing em branco | US006 | CE005 | RN35 | CE, CEF | Sim |
| CT06.6 | Billing com e-mail inválido | US006 | CE005 | RN35 | CE, CEF | Sim |

Total: 58 casos de teste — 55 executáveis no site público e 3 não executáveis (CT03.12, CT04.8 e CT05.1). Todos os cenários da Parte 1 (CE001 a CE010 da US001 e os cenários das US002 a US006) são cobertos por pelo menos um CT.

### 3.2.1 Técnica de Análise de Classe de Equivalência

As tabelas a seguir apresentam, para cada US, as condições de entrada e as classes válidas e inválidas derivadas das regras de negócio. A coluna "Caso de Teste" indica os CTs que exercitam cada condição.

**Tabela 3.1: Casos de classes de equivalência do sistema Demo Web Shop – US001 (Cadastro)**

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT01.1, CT01.2, CT01.11, CT01.12, CT01.13, CT01.14 | Comprimento do First name (F) | CV1: 1 ≤ F ≤ 255 | CI1: F = 0 (vazio); CI2: F > 255 |
| CT01.1, CT01.3, CT01.11, CT01.12, CT01.13, CT01.15 | Comprimento do Last name (L) | CV2: 1 ≤ L ≤ 255 | CI3: L = 0 (vazio); CI4: L > 255 |
| CT01.1, CT01.11 | Conteúdo de First name / Last name | CV3: letras (inclusive acentuadas), números e caracteres especiais | — (a RN02 não define caractere proibido) |
| CT01.1, CT01.4, CT01.6 | Formato do Email | CV4: `usuario@dominio.tld` (letras, números, ponto, hífen, underline, `+`) | CI5: vazio; CI6: formato inválido (ex.: `joao@.com`) |
| CT01.1, CT01.7 | Unicidade do Email (case-insensitive) | CV5: e-mail ainda não cadastrado | CI7: e-mail já cadastrado, inclusive com variação de maiúsculas/minúsculas |
| CT01.1, CT01.5, CT01.8, CT01.11, CT01.12, CT01.13, CT01.16 | Comprimento da Password (P) | CV6: 6 ≤ P ≤ 255 | CI8: P = 0 (vazio); CI9: 1 ≤ P ≤ 5; CI10: P > 255 |
| CT01.1, CT01.9, CT01.10 | Confirm password | CV7: idêntico à Password (comparação case-sensitive) | CI11: vazio; CI12: diferente da Password (inclusive só na caixa) |
| CT01.1, CT01.11 | Gender | CV8: informado (Male/Female); CV9: não informado (opcional) | — |

**Tabela 3.2: Casos de classes de equivalência do sistema Demo Web Shop – US002 (Busca)**

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT02.1 a CT02.6, CT02.8, CT02.9, CT02.10 | Comprimento útil do termo após trim (T) | CV1: 3 ≤ T ≤ 255 | CI1: campo vazio; CI2: apenas espaços; CI3: 1 ≤ T ≤ 2; CI4: T > 255 (comportamento não especificado) |
| CT02.1, CT02.4 | Espaços nas bordas do termo | CV2: sem espaços nas bordas; CV3: com espaços nas bordas (removidos pelo trim) | — |
| CT02.1, CT02.4 | Caixa do termo | CV4: minúsculas; CV5: maiúsculas (busca case-insensitive) | — |
| CT02.1, CT02.7 | Correspondência no título dos produtos | CV6: existe produto com o termo no título; CV7: termo válido sem correspondência ("No products were found that matched your criteria.") | — |
| CT02.1, CT02.4 | Perfil do usuário | CV8: visitante; CV9: cliente autenticado | — |

**Tabela 3.3: Casos de classes de equivalência do sistema Demo Web Shop – US003 (Gift card virtual)**

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT03.1, CT03.3, CT03.7 | Recipient's Name | CV1: preenchido | CI1: vazio |
| CT03.1, CT03.4, CT03.7 | Recipient's Email | CV2: formato válido | CI2: vazio; CI3: formato inválido (ex.: `destinatario.com`) |
| CT03.1, CT03.5, CT03.7 | Your Name | CV3: preenchido | CI4: vazio |
| CT03.1, CT03.6, CT03.7 | Your Email | CV4: formato válido | CI5: vazio; CI6: formato inválido (ex.: `remetente@`) |
| CT03.1, CT03.2 | Message (opcional) | CV5: preenchida; CV6: vazia | — |
| CT03.1, CT03.2, CT03.8 a CT03.11 | Qty | CV7: inteiro ≥ 1 | CI7: 0; CI8: negativo; CI9: decimal (ex.: 1.5); CI10: vazio |
| CT03.1, CT03.12 | Estoque do produto | CV8: com estoque | CI11: sem estoque (Out of stock) |

**Tabela 3.4: Casos de classes de equivalência do sistema Demo Web Shop – US004 (Computador personalizado)**

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT04.1, CT04.2 | Atributos obrigatórios (Processor, RAM, HDD, OS) | CV1: opções padrão pré-selecionadas; CV2: opções alteradas pelo usuário | — (pela RN19, um grupo sem seleção não seria alcançável pela interface) |
| CT04.1, CT04.2 | Software (opcional) | CV3: nenhum item marcado; CV4: um ou mais itens marcados | — |
| CT04.1 a CT04.7 | Qty | CV5: inteiro ≥ 1 | CI1: 0; CI2: inteiro negativo; CI3: decimal; CI4: não numérico; CI5: vazio |
| CT04.2 | Preço com variações pagas | CV6: preço-base 1200.00 somado aos acréscimos selecionados | — |
| CT04.1, CT04.8 | Estoque | CV7: In stock | CI6: Out of stock |

**Tabela 3.5: Casos de classes de equivalência do sistema Demo Web Shop – US005 (Cupom e gift card)**

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT05.2, CT05.6 | Itens no carrinho | CV1: ≥ 1 item | CI1: 0 itens (carrinho vazio) |
| CT05.1, CT05.2, CT05.4 | Código no bloco Discount Code | CV2: cupom cadastrado, ativo, não expirado e elegível (RN25), em qualquer caixa e com espaços nas bordas (RN26/RN27) | CI2: código inexistente (ex.: `INVALIDO123`); CI3: vazio ou só espaços |
| CT05.1, CT05.3, CT05.5 | Código no bloco Gift Cards | CV3: gift card cadastrado, ativo e com saldo (RN25) | CI4: código inexistente (ex.: `ABCDEFGH`); CI5: vazio ou só espaços |

Observação: pela RN28, os dois botões usam o mesmo componente de notificação de falha. Por isso, as variantes "vazio" e "só espaços" foram distribuídas entre os dois blocos (CT05.4: cupom vazio; CT05.5: gift card só com espaços).

**Tabela 3.6: Casos de classes de equivalência do sistema Demo Web Shop – US006 (Checkout)**

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT06.1, CT06.2 | Checkbox "I agree with the terms of service..." | CV1: marcado | CI1: desmarcado |
| CT06.2, CT06.3 | Perfil do usuário ao acionar Checkout | CV2: visitante (passa por /login e escolhe Checkout as Guest); CV3: autenticado (vai direto a /onepagecheckout) | — |
| CT06.4, CT06.5 | Campos obrigatórios do Billing Address (8 campos) | CV4: todos preenchidos | CI2: um ou mais em branco |
| CT06.4, CT06.6 | Email do Billing Address | CV5: formato válido | CI3: formato inválido (ex.: `usuario.com`) |

## 3.3 Técnica de análise de valor limite

Para cada condição com domínio ordenado, foram escolhidos os valores imediatamente abaixo, sobre e acima de cada limite. Entre parênteses está o CT que exercita cada valor.

**Tabela 4.1: Casos de técnica de análise do valor limite do sistema Demo Web Shop – US001**

| Caso de Teste | Condição de Entrada | V.I.−1 (inválido) | V.I. | V.I.+1 (válido) | V.S.−1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT01.2, CT01.11, CT01.1, CT01.12, CT01.13, CT01.14 | First name (nº de caracteres) | 0 (CT01.2) | 1 (CT01.11) | 2 (CT01.1) | 254 (CT01.12) | 255 (CT01.13) | 256 (CT01.14) |
| CT01.3, CT01.11, CT01.1, CT01.12, CT01.13, CT01.15 | Last name (nº de caracteres) | 0 (CT01.3) | 1 (CT01.11) | 2 (CT01.1) | 254 (CT01.12) | 255 (CT01.13) | 999 (CT01.15) — valor robusto acima de V.S.+1, citado na RN02 |
| CT01.8, CT01.11, CT01.1, CT01.12, CT01.13, CT01.16 | Password (nº de caracteres) | 5 (CT01.8) | 6 (CT01.11) | 7 (CT01.1) | 254 (CT01.12) | 255 (CT01.13) | 256 (CT01.16) |

Observações: First name e Last name seguem a mesma regra (RN02); a combinação dos dois campos garante os valores 0, 1, 2, 254, 255 e um valor acima de 255 para cada um. Segundo a RN02 e a RN05, valores acima de 255 resultariam em exceção não tratada (HTTP 500); esse comportamento foi usado como oráculo documentado, e as divergências estão registradas nas seções 3.6 e 3.8.

**Tabela 4.2: Casos de técnica de análise do valor limite do sistema Demo Web Shop – US002**

| Caso de Teste | Condição de Entrada | V.I.−1 (inválido) | V.I. | V.I.+1 (válido) | V.S.−1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT02.2, CT02.3, CT02.4, CT02.8, CT02.9, CT02.10 | Termo de busca (nº de caracteres úteis) | 2 (CT02.2) | 3 (CT02.3) | 4 (CT02.4) | 254 (CT02.8) | 255 (CT02.9) | 256 (CT02.10) |
| CT02.5, CT02.6 | Termo vazio / apenas espaços (0 caracteres úteis) | 0 — vazio (CT02.5) e só espaços (CT02.6) | — | — | — | — | — |

**Tabela 4.3: Casos de técnica de análise do valor limite do sistema Demo Web Shop – US003**

| Caso de Teste | Condição de Entrada | V.I.−1 (inválido) | V.I. | V.I.+1 (válido) | V.S.−1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT03.8, CT03.1, CT03.2 | Qty | 0 (CT03.8) | 1 (CT03.1) | 2 (CT03.2) | — | — | — (sem limite superior especificado) |
| CT03.9, CT03.10, CT03.11 | Qty — valores especiais | −1 (CT03.9); 1.5 (CT03.10); vazio (CT03.11) | — | — | — | — | — |

**Tabela 4.4: Casos de técnica de análise do valor limite do sistema Demo Web Shop – US004**

| Caso de Teste | Condição de Entrada | V.I.−1 (inválido) | V.I. | V.I.+1 (válido) | V.S.−1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT04.3, CT04.1, CT04.2 | Qty | 0 (CT04.3) | 1 (CT04.1) | 2 (CT04.2) | — | — | — (sem limite superior especificado) |
| CT04.4, CT04.5, CT04.6, CT04.7 | Qty — valores especiais | −1 (CT04.4); 1.5 (CT04.5); `abc` (CT04.6); vazio (CT04.7) | — | — | — | — | — |

**Tabela 4.5: Casos de técnica de análise do valor limite do sistema Demo Web Shop – US005**

| Caso de Teste | Condição de Entrada | V.I.−1 (inválido) | V.I. | V.I.+1 (válido) | V.S.−1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT05.6, CT05.2 | Quantidade de itens no carrinho | 0 (CT05.6) | 1 (CT05.2 a CT05.5) | — | — | — | — (sem limite superior especificado) |
| CT05.4, CT05.5 | Comprimento útil do código após trim | 0 (CT05.4, CT05.5) | — | — | — | — | — (a Parte 1 não define o tamanho do código) |

**US006:** a análise de valor limite não se aplica de forma significativa. As entradas são booleanas (checkbox marcado ou não; usuário autenticado ou não) ou de obrigatoriedade e formato, sem domínio numérico ordenado especificado. A cobertura da US006 é feita pelas classes de equivalência (Tabela 3.6) e pela tabela de decisão (Tabela 6.6).

## 3.4 Técnica de Análise de Grafo Causa-Efeito

Para cada US, são apresentadas as causas e os efeitos (Tabelas 5.1 a 5.6), o grafo causa-efeito (Figuras 6 a 11) e a tabela de decisão derivada (Tabelas 6.1 a 6.6). A última coluna de cada tabela de decisão liga a regra aos casos de teste.

> **Nota para o Google Docs:** os grafos estão em notação Mermaid. Antes de colar, renderize cada bloco (por exemplo, em https://mermaid.live), exporte como PNG e insira a imagem com a legenda indicada.

### US001 — Cadastrar nova conta de cliente

**Tabela 5.1: Causas e efeitos do sistema Demo Web Shop – US001**

| Tipo | ID | Descrição |
|---|---|---|
| Causa | C1 | First name preenchido |
| Causa | C2 | Last name preenchido |
| Causa | C3 | Email preenchido |
| Causa | C4 | Email em formato válido |
| Causa | C5 | Email ainda não cadastrado (comparação case-insensitive) |
| Causa | C6 | Password preenchida |
| Causa | C7 | Password com 6 ou mais caracteres |
| Causa | C8 | Confirm password preenchido |
| Causa | C9 | Confirm password idêntico à Password (case-sensitive) |
| Causa | C10 | First name, Last name e Password com até 255 caracteres |
| Efeito | E1 | Conta criada, cliente autenticado e mensagem "Your registration completed" |
| Efeito | E2 | "First name is required." |
| Efeito | E3 | "Last name is required." |
| Efeito | E4 | "Email is required." |
| Efeito | E5 | "Wrong email" |
| Efeito | E6 | "The specified email already exists" |
| Efeito | E7 | "Password is required." (campo Password) |
| Efeito | E8 | "The password should have at least 6 characters." |
| Efeito | E9 | "Password is required." (campo Confirm password) |
| Efeito | E10 | "The password and confirmation password do not match." |
| Efeito | E11 | Exceção não tratada no servidor (Erro HTTP 500) |

Restrições: C4 só é avaliada se C3 for verdadeira; C5, se C4 for verdadeira; C7, se C6 for verdadeira; e C9, se C8 for verdadeira. Qualquer efeito de E2 a E11 implica que nenhuma conta é criada (RN07 (US001)).

```mermaid
flowchart LR
    C1["C1: First name preenchido"]
    C2["C2: Last name preenchido"]
    C3["C3: Email preenchido"]
    C4["C4: Email em formato válido"]
    C5["C5: Email não cadastrado"]
    C6["C6: Password preenchida"]
    C7["C7: Password com 6 ou mais caracteres"]
    C8["C8: Confirm password preenchido"]
    C9["C9: Confirm password igual à Password"]
    C10["C10: Campos de texto com até 255 caracteres"]
    AND1{{"AND"}}
    AND2{{"AND"}}
    AND3{{"AND"}}
    AND4{{"AND"}}
    AND5{{"AND"}}
    E1["E1: Conta criada - Your registration completed"]
    E2["E2: First name is required."]
    E3["E3: Last name is required."]
    E4["E4: Email is required."]
    E5["E5: Wrong email"]
    E6["E6: The specified email already exists"]
    E7["E7: Password is required. - campo Password"]
    E8["E8: The password should have at least 6 characters."]
    E9["E9: Password is required. - campo Confirm password"]
    E10["E10: The password and confirmation password do not match."]
    E11["E11: Erro HTTP 500"]
    C1 --> AND1
    C2 --> AND1
    C3 --> AND1
    C4 --> AND1
    C5 --> AND1
    C6 --> AND1
    C7 --> AND1
    C8 --> AND1
    C9 --> AND1
    C10 --> AND1
    AND1 --> E1
    C1 -->|NÃO| E2
    C2 -->|NÃO| E3
    C3 -->|NÃO| E4
    C3 --> AND2
    C4 -->|NÃO| AND2
    AND2 --> E5
    C4 --> AND3
    C5 -->|NÃO| AND3
    AND3 --> E6
    C6 -->|NÃO| E7
    C6 --> AND4
    C7 -->|NÃO| AND4
    AND4 --> E8
    C8 -->|NÃO| E9
    C8 --> AND5
    C9 -->|NÃO| AND5
    AND5 --> E10
    C10 -->|NÃO| E11
```

*Figura 6 - Grafo causa-efeito da US001 (Cadastro de cliente)*

**Tabela 6.1: Tabela de decisão do sistema Demo Web Shop – US001**

| Regra | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | Ação | CT |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| R1 | V | V | V | V | V | V | V | V | V | V | E1: conta criada, "Your registration completed" | CT01.1, CT01.11, CT01.12, CT01.13 |
| R2 | F | V | V | V | V | V | V | V | V | V | E2: "First name is required." | CT01.2 |
| R3 | V | F | V | V | V | V | V | V | V | V | E3: "Last name is required." | CT01.3 |
| R4 | V | V | F | - | - | V | V | V | V | V | E4: "Email is required." | CT01.4 |
| R5 | V | V | V | F | - | V | V | V | V | V | E5: "Wrong email" | CT01.6 |
| R6 | V | V | V | V | F | V | V | V | V | V | E6: "The specified email already exists" | CT01.7 |
| R7 | V | V | V | V | V | F | - | V | - | V | E7: "Password is required." | CT01.5 |
| R8 | V | V | V | V | V | V | F | V | V | V | E8: "The password should have at least 6 characters." | CT01.8 |
| R9 | V | V | V | V | V | V | V | F | - | V | E9: "Password is required." (Confirm) | CT01.10 |
| R10 | V | V | V | V | V | V | V | V | F | V | E10: "The password and confirmation password do not match." | CT01.9 |
| R11 | V | V | V | V | V | V | V | V | V | F | E11: Erro HTTP 500 | CT01.14, CT01.15, CT01.16 |

### US002 — Buscar produtos no catálogo

**Tabela 5.2: Causas e efeitos do sistema Demo Web Shop – US002**

| Tipo | ID | Descrição |
|---|---|---|
| Causa | C1 | Termo não vazio após trim |
| Causa | C2 | Comprimento útil do termo ≥ 3 |
| Causa | C3 | Comprimento útil do termo ≤ 255 |
| Causa | C4 | Existe produto cujo título contém o termo |
| Efeito | E1 | Alerta "Please enter some search keyword"; consulta não executada |
| Efeito | E2 | "Search term minimum length is 3 characters"; nenhum produto listado |
| Efeito | E3 | Rota /search com produtos em grade, ordenados por Position, 6 por página |
| Efeito | E4 | "No products were found that matched your criteria."; sem grade |
| Efeito | E5 | Comportamento não especificado; oráculo mínimo: sem erro no servidor |

```mermaid
flowchart LR
    C1["C1: Termo não vazio após trim"]
    C2["C2: Termo com 3 ou mais caracteres úteis"]
    C3["C3: Termo com até 255 caracteres"]
    C4["C4: Existe produto com o termo no título"]
    AND1{{"AND"}}
    AND2{{"AND"}}
    AND3{{"AND"}}
    AND4{{"AND"}}
    E1["E1: Please enter some search keyword"]
    E2["E2: Search term minimum length is 3 characters"]
    E3["E3: Grade em /search - Position - 6 por página"]
    E4["E4: No products were found that matched your criteria."]
    E5["E5: Não especificado - sem erro no servidor"]
    C1 -->|NÃO| E1
    C1 --> AND1
    C2 -->|NÃO| AND1
    AND1 --> E2
    C1 --> AND2
    C2 --> AND2
    C3 --> AND2
    C4 --> AND2
    AND2 --> E3
    C1 --> AND3
    C2 --> AND3
    C3 --> AND3
    C4 -->|NÃO| AND3
    AND3 --> E4
    C1 --> AND4
    C2 --> AND4
    C3 -->|NÃO| AND4
    AND4 --> E5
```

*Figura 7 - Grafo causa-efeito da US002 (Busca de produtos)*

**Tabela 6.2: Tabela de decisão do sistema Demo Web Shop – US002**

| Regra | C1 | C2 | C3 | C4 | Ação | CT |
|---|---|---|---|---|---|---|
| R1 | F | - | - | - | E1: alerta "Please enter some search keyword"; consulta não executada | CT02.5, CT02.6 |
| R2 | V | F | - | - | E2: "Search term minimum length is 3 characters"; nenhum produto listado | CT02.2 |
| R3 | V | V | V | V | E3: rota /search com produtos em grade, ordenados por Position, 6 por página | CT02.1, CT02.3, CT02.4 |
| R4 | V | V | V | F | E4: "No products were found that matched your criteria."; sem grade | CT02.7, CT02.8, CT02.9 |
| R5 | V | V | F | - | E5: não especificado; esperado no mínimo: sem erro no servidor | CT02.10 |

### US003 — Adicionar gift card virtual ao carrinho

**Tabela 5.3: Causas e efeitos do sistema Demo Web Shop – US003**

| Tipo | ID | Descrição |
|---|---|---|
| Causa | C1 | Recipient's Name preenchido |
| Causa | C2 | Recipient's Email preenchido e em formato válido |
| Causa | C3 | Your Name preenchido |
| Causa | C4 | Your Email preenchido e em formato válido |
| Causa | C5 | Qty inteiro ≥ 1 |
| Causa | C6 | Produto com estoque disponível |
| Efeito | E1 | Produto adicionado ao carrinho, contador incrementado e "The product has been added to your shopping cart" |
| Efeito | E2 | "Enter valid recipient name" |
| Efeito | E3 | "Enter valid recipient email" |
| Efeito | E4 | "Enter valid sender name" |
| Efeito | E5 | "Enter valid sender email" |
| Efeito | E6 | "Quantity should be positive" |
| Efeito | E7 | Indicador "Out of stock" e botão Add to cart desabilitado/oculto |
| Efeito | E8 | Item não adicionado e contador do cabeçalho inalterado |

```mermaid
flowchart LR
    C1["C1: Recipient's Name preenchido"]
    C2["C2: Recipient's Email válido"]
    C3["C3: Your Name preenchido"]
    C4["C4: Your Email válido"]
    C5["C5: Qty inteiro maior ou igual a 1"]
    C6["C6: Produto com estoque"]
    AND1{{"AND"}}
    OR1{{"OR"}}
    E1["E1: Adicionado - The product has been added to your shopping cart"]
    E2["E2: Enter valid recipient name"]
    E3["E3: Enter valid recipient email"]
    E4["E4: Enter valid sender name"]
    E5["E5: Enter valid sender email"]
    E6["E6: Quantity should be positive"]
    E7["E7: Out of stock e Add to cart desabilitado"]
    E8["E8: Item não adicionado e contador inalterado"]
    C1 --> AND1
    C2 --> AND1
    C3 --> AND1
    C4 --> AND1
    C5 --> AND1
    C6 --> AND1
    AND1 --> E1
    C1 -->|NÃO| E2
    C2 -->|NÃO| E3
    C3 -->|NÃO| E4
    C4 -->|NÃO| E5
    C5 -->|NÃO| E6
    C6 -->|NÃO| E7
    C1 -->|NÃO| OR1
    C2 -->|NÃO| OR1
    C3 -->|NÃO| OR1
    C4 -->|NÃO| OR1
    C5 -->|NÃO| OR1
    C6 -->|NÃO| OR1
    OR1 --> E8
```

*Figura 8 - Grafo causa-efeito da US003 (Gift card virtual)*

**Tabela 6.3: Tabela de decisão do sistema Demo Web Shop – US003**

| Regra | C1 | C2 | C3 | C4 | C5 | C6 | Ação | CT |
|---|---|---|---|---|---|---|---|---|
| R1 | V | V | V | V | V | V | E1: adicionado, "The product has been added to your shopping cart" | CT03.1, CT03.2 |
| R2 | F | V | V | V | V | V | E2 + E8: "Enter valid recipient name" | CT03.3 |
| R3 | V | F | V | V | V | V | E3 + E8: "Enter valid recipient email" | CT03.4 |
| R4 | V | V | F | V | V | V | E4 + E8: "Enter valid sender name" | CT03.5 |
| R5 | V | V | V | F | V | V | E5 + E8: "Enter valid sender email" | CT03.6 |
| R6 | F | F | F | F | V | V | E2 + E3 + E4 + E5 + E8: as quatro mensagens | CT03.7 |
| R7 | V | V | V | V | F | V | E6 + E8: "Quantity should be positive" | CT03.8, CT03.9, CT03.10, CT03.11 |
| R8 | - | - | - | - | - | F | E7 + E8: "Out of stock", Add to cart desabilitado/oculto | CT03.12 |

### US004 — Configurar e adicionar computador personalizado ao carrinho

**Tabela 5.4: Causas e efeitos do sistema Demo Web Shop – US004**

| Tipo | ID | Descrição |
|---|---|---|
| Causa | C1 | Atributos obrigatórios (Processor, RAM, HDD, OS) selecionados — sempre V pela pré-seleção prevista na RN19 |
| Causa | C2 | Qty inteiro ≥ 1 |
| Causa | C3 | Estoque disponível |
| Causa | C4 | Algum item de Software marcado |
| Efeito | E1 | Adiciona ao carrinho, "The product has been added to your shopping cart" |
| Efeito | E2 | Adiciona com os acréscimos de preço das opções escolhidas (mesma mensagem de sucesso) |
| Efeito | E3 | "Quantity should be positive"; contador inalterado |
| Efeito | E4 | "Out of stock"; Add to cart desabilitado/oculto |

```mermaid
flowchart LR
    C1["C1: Atributos obrigatórios selecionados"]
    C2["C2: Qty inteiro maior ou igual a 1"]
    C3["C3: Estoque disponível"]
    C4["C4: Software marcado"]
    AND1{{"AND"}}
    AND2{{"AND"}}
    E1["E1: Adicionado - The product has been added to your shopping cart"]
    E2["E2: Adicionado com acréscimos de preço"]
    E3["E3: Quantity should be positive"]
    E4["E4: Out of stock e Add to cart desabilitado"]
    C1 --> AND1
    C2 --> AND1
    C3 --> AND1
    AND1 --> E1
    AND1 --> AND2
    C4 --> AND2
    AND2 --> E2
    C2 -->|NÃO| E3
    C3 -->|NÃO| E4
```

*Figura 9 - Grafo causa-efeito da US004 (Computador personalizado)*

**Tabela 6.4: Tabela de decisão do sistema Demo Web Shop – US004**

| Regra | C1 | C2 | C3 | C4 | Ação | CT |
|---|---|---|---|---|---|---|
| R1 | V | V | V | F | E1: adiciona ao carrinho, "The product has been added to your shopping cart" | CT04.1 |
| R2 | V | V | V | V | E2: adiciona com acréscimos de preço, mesma mensagem de sucesso | CT04.2 |
| R3 | V | F | V | - | E3: "Quantity should be positive"; contador inalterado | CT04.3, CT04.4, CT04.5, CT04.6, CT04.7 |
| R4 | - | - | F | - | E4: "Out of stock"; Add to cart desabilitado/oculto | CT04.8 |

### US005 — Aplicar cupom de desconto ou código de gift card no carrinho

**Tabela 5.5: Causas e efeitos do sistema Demo Web Shop – US005**

| Tipo | ID | Descrição |
|---|---|---|
| Causa | C1 | Carrinho com ≥ 1 item |
| Causa | C2 | Código preenchido após trim |
| Causa | C3 | Código válido e aplicável (RN25) |
| Efeito | E1 | "Your Shopping Cart is empty!"; blocos Discount Code e Gift Cards ocultos |
| Efeito | E2 | "The coupon code you entered couldn't be applied to your order"; totais e itens inalterados |
| Efeito | E3 | Linha de desconto/gift card inserida, Total recalculado e notificação verde |

```mermaid
flowchart LR
    C1["C1: Carrinho com 1 ou mais itens"]
    C2["C2: Código preenchido após trim"]
    C3["C3: Código válido e aplicável"]
    AND1{{"AND"}}
    AND2{{"AND"}}
    AND3{{"AND"}}
    OR1{{"OR"}}
    E1["E1: Your Shopping Cart is empty! - blocos ocultos"]
    E2["E2: The coupon code you entered couldn't be applied to your order"]
    E3["E3: Desconto aplicado e Total recalculado"]
    C1 -->|NÃO| E1
    C1 --> AND1
    C2 -->|NÃO| AND1
    AND1 --> OR1
    C1 --> AND2
    C2 --> AND2
    C3 -->|NÃO| AND2
    AND2 --> OR1
    OR1 --> E2
    C1 --> AND3
    C2 --> AND3
    C3 --> AND3
    AND3 --> E3
```

*Figura 10 - Grafo causa-efeito da US005 (Cupom e gift card)*

**Tabela 6.5: Tabela de decisão do sistema Demo Web Shop – US005**

| Regra | C1 | C2 | C3 | Ação | CT |
|---|---|---|---|---|---|
| R1 | F | - | - | E1: "Your Shopping Cart is empty!"; blocos Discount Code e Gift Cards ocultos | CT05.6 |
| R2 | V | F | - | E2: "The coupon code you entered couldn't be applied to your order"; totais inalterados | CT05.4, CT05.5 |
| R3 | V | V | F | E2: "The coupon code you entered couldn't be applied to your order"; totais e itens inalterados | CT05.2, CT05.3 |
| R4 | V | V | V | E3: linha de desconto/gift card inserida, Total recalculado, notificação verde | CT05.1 |

### US006 — Iniciar checkout com aceite dos Termos de Serviço e Billing Address

**Tabela 5.6: Causas e efeitos do sistema Demo Web Shop – US006**

| Tipo | ID | Descrição |
|---|---|---|
| Causa | C1 | Checkbox dos termos marcado |
| Causa | C2 | Usuário autenticado |
| Causa | C3 | Visitante seleciona Checkout as Guest em /login |
| Causa | C4 | Os 8 campos obrigatórios do Billing Address preenchidos |
| Causa | C5 | Email do Billing Address em formato válido |
| Efeito | E1 | Permanece em /cart e abre o modal "Terms of service" com "Please accept the terms of service before the next step." |
| Efeito | E2 | Redireciona para /login com as opções Checkout as Guest, Register e Returning Customer |
| Efeito | E3 | Exibe /onepagecheckout no Passo 1 (Billing Address) |
| Efeito | E4 | Billing Address pré-carregado com os dados do cliente |
| Efeito | E5 | Salva os dados de cobrança e expande o Passo 2 (Shipping Address) |
| Efeito | E6 | Mensagens de obrigatoriedade em vermelho e permanência no Passo 1 |
| Efeito | E7 | Mensagem "Wrong email" e permanência no Passo 1 |

```mermaid
flowchart LR
    C1["C1: Checkbox dos termos marcado"]
    C2["C2: Usuário autenticado"]
    C3["C3: Seleciona Checkout as Guest"]
    C4["C4: 8 campos obrigatórios do Billing preenchidos"]
    C5["C5: Email do Billing em formato válido"]
    AND1{{"AND"}}
    AND2{{"AND"}}
    AND3{{"AND"}}
    OR1{{"OR"}}
    AND4{{"AND"}}
    AND5{{"AND"}}
    AND6{{"AND"}}
    E1["E1: Modal Terms of service - permanece em /cart"]
    E2["E2: Redireciona para /login"]
    E3["E3: /onepagecheckout no Passo 1 Billing Address"]
    E4["E4: Billing pré-carregado com dados do cliente"]
    E5["E5: Salva cobrança e expande Passo 2 Shipping Address"]
    E6["E6: Mensagens de obrigatoriedade e permanece no Passo 1"]
    E7["E7: Wrong email e permanece no Passo 1"]
    C1 -->|NÃO| E1
    C1 --> AND1
    C2 -->|NÃO| AND1
    AND1 --> E2
    AND1 --> AND2
    C3 --> AND2
    C1 --> AND3
    C2 --> AND3
    AND3 --> E4
    AND2 --> OR1
    AND3 --> OR1
    OR1 --> E3
    OR1 --> AND4
    C4 --> AND4
    C5 --> AND4
    AND4 --> E5
    OR1 --> AND5
    C4 -->|NÃO| AND5
    AND5 --> E6
    OR1 --> AND6
    C4 --> AND6
    C5 -->|NÃO| AND6
    AND6 --> E7
```

*Figura 11 - Grafo causa-efeito da US006 (Checkout)*

**Tabela 6.6: Tabela de decisão do sistema Demo Web Shop – US006**

| Regra | C1 Termos | C2 Autenticado | C3 Guest | C4 8 campos | C5 Email válido | Ação | CT |
|---|---|---|---|---|---|---|---|
| R1 | F | - | - | - | - | E1: modal "Terms of service", permanece em /cart | CT06.1 |
| R2 | V | F | V | - | - | E2 → E3: /login, depois /onepagecheckout no Passo 1 | CT06.2 |
| R3 | V | V | - | - | - | E3 + E4: /onepagecheckout direto, Billing pré-carregado | CT06.3 |
| R4 | V | - | - | V | V | E5: salva cobrança e avança ao Passo 2 | CT06.4 |
| R5 | V | - | - | F | - | E6: mensagens de obrigatoriedade, permanece no Passo 1 | CT06.5 |
| R6 | V | - | - | V | F | E7: "Wrong email", permanece no Passo 1 | CT06.6 |

Nas regras R4 a R6, o acesso ao Passo 1 se dá por R2 (visitante) ou R3 (autenticado); por isso, C2 e C3 são indiferentes.
