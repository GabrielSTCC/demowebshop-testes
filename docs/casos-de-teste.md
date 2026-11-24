# Casos de Teste de Caixa Preta — Demo Web Shop (Tricentis / nopCommerce)

Disciplina: Verificação e Validação de Software (UFC)
Sistema sob teste: https://demowebshop.tricentis.com
Base: parte 1 do trabalho (US001 a US006, cenários CE e regras RN01–RN36).

---

## 0. Convenções e observações

### 0.1 Convenções

- **URL base:** `https://demowebshop.tricentis.com` (as rotas abaixo são relativas a ela).
- **Classes de equivalência:** `CVn` = classe válida, `CIn` = classe inválida. A numeração recomeça em cada US.
- **Valor limite:** V.I. = valor inferior do domínio válido, V.S. = valor superior do domínio válido.
- **Tabelas de decisão:** `V` = verdadeiro, `F` = falso, `-` = indiferente.
- **Técnica de origem (matriz final):** `CE` = Classes de Equivalência, `VL` = Análise de Valor Limite, `CEF` = Grafo Causa-Efeito / Tabela de Decisão. (Não confundir com o identificador de cenário `CE00x`.)
- **E-mail único de cadastro:** `vv+<timestamp>@teste.com`, em que `<timestamp>` é a data/hora da execução no formato `AAAAMMDDhhmmss` (ex.: `vv+20261119183000@teste.com`). Gerar um valor novo a cada execução.
- **Cadeias longas:** gerar no console do navegador (F12) com `'a'.repeat(N)` e colar no campo. Ex.: `'a'.repeat(255)`.
- **Produto simples para carrinho:** livro *Computing and Internet* (`/computing-and-internet`).
- **Gift card virtual:** *$5 Virtual Gift Card* (`/5-virtual-gift-card`).
- **Dados-base de cadastro válido** (usados quando o caso diz "demais campos válidos"): Gender = Male; First name = `Maria`; Last name = `Souza`; Email = `vv+<timestamp>@teste.com`; Password = `Senha123`; Confirm password = `Senha123`.
- As mensagens esperadas foram transcritas **exatamente** como aparecem no documento da parte 1.

### 0.2 Observações sobre o documento da parte 1

1. Em US001 o cenário "Confirm password vazio" aparece com ID duplicado `CE009`. Neste documento ele é tratado como **CE010 (US001)**.
2. Em US001 CE007 a mensagem citada é "email is registered", mas a RN04 e o critério de aceite definem **"The specified email already exists"**. Adota-se a mensagem da RN04.
3. O identificador `RN07` aparece duas vezes (US001 e US002). Para desambiguar, usa-se **RN07 (US001)** e **RN07 (US002)**.
4. RN26 e RN27 (US005) têm texto idêntico (trim + case-insensitive). São tratadas em conjunto.
5. RN01 transcreve "First name is required" sem ponto final; o CE002 transcreve "First name is required." com ponto. Adota-se a forma do cenário (com ponto), igualmente para Last name, Email e Password.
6. US002 (RN09) não define o comportamento para termos com mais de 255 caracteres. O CT02.10 registra essa lacuna e usa como oráculo mínimo a ausência de erro no servidor.

### 0.3 Casos não executáveis no site público

| CT | Motivo |
|---|---|
| CT03.12 | Não há gift card virtual com estoque zerado no site público. |
| CT04.8 | Não há *Build your own computer* (nem componente) com estoque zerado no site público. |
| CT05.1 | Não há cupom nem código de gift card válido publicado para uso no site público. |

---

## 1. US001 — Cadastrar nova conta de cliente

### 1.1 Classes de equivalência

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT01.1, CT01.2, CT01.11, CT01.12, CT01.13, CT01.14 | Comprimento do First name (F) | CV1: 1 ≤ F ≤ 255 | CI1: F = 0 (vazio); CI2: F > 255 |
| CT01.1, CT01.3, CT01.11, CT01.12, CT01.13, CT01.15 | Comprimento do Last name (L) | CV2: 1 ≤ L ≤ 255 | CI3: L = 0 (vazio); CI4: L > 255 |
| CT01.1, CT01.11 | Conteúdo de First name / Last name | CV3: letras (inclusive acentuadas), números e caracteres especiais | — (RN02 não define caractere proibido) |
| CT01.1, CT01.4, CT01.6 | Formato do Email | CV4: `usuario@dominio.tld` (letras, números, ponto, hífen, underline, `+`) | CI5: vazio; CI6: formato inválido (ex.: `joao@.com`) |
| CT01.1, CT01.7 | Unicidade do Email (case-insensitive) | CV5: e-mail ainda não cadastrado | CI7: e-mail já cadastrado, inclusive com variação de maiúsculas/minúsculas |
| CT01.1, CT01.5, CT01.8, CT01.11, CT01.12, CT01.13, CT01.16 | Comprimento da Password (P) | CV6: 6 ≤ P ≤ 255 | CI8: P = 0 (vazio); CI9: 1 ≤ P ≤ 5; CI10: P > 255 |
| CT01.1, CT01.9, CT01.10 | Confirm password | CV7: idêntico à Password (comparação case-sensitive) | CI11: vazio; CI12: diferente da Password (inclusive só na caixa) |
| CT01.1, CT01.11 | Gender | CV8: informado (Male/Female); CV9: não informado (opcional) | — |

### 1.2 Análise de valor limite

| Caso de Teste | Condição de Entrada | V.I.-1 (inválido) | V.I. | V.I.+1 (válido) | V.S.-1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT01.2, CT01.11, CT01.1, CT01.12, CT01.13, CT01.14 | First name (nº de caracteres) | 0 (CT01.2) | 1 (CT01.11) | 2 (CT01.1) | 254 (CT01.12) | 255 (CT01.13) | 256 (CT01.14) |
| CT01.3, CT01.11, CT01.1, CT01.12, CT01.13, CT01.15 | Last name (nº de caracteres) | 0 (CT01.3) | 1 (CT01.11) | 2 (CT01.1) | 254 (CT01.12) | 255 (CT01.13) | 999 (CT01.15) — valor robusto acima de V.S.+1, citado na RN02 |
| CT01.8, CT01.11, CT01.1, CT01.12, CT01.13, CT01.16 | Password (nº de caracteres) | 5 (CT01.8) | 6 (CT01.11) | 7 (CT01.1) | 254 (CT01.12) | 255 (CT01.13) | 256 (CT01.16) |

Observações:
- First name e Last name seguem a mesma regra (RN02); a combinação dos valores de ambos os campos garante 0, 1, 2, 254, 255 e um valor acima de 255 para cada um.
- Segundo RN02/RN05, valores acima de 255 resultam em exceção não tratada no servidor (Erro HTTP 500). Esse comportamento é o oráculo documentado; se confirmado, deve ser registrado como incidente (ausência de validação amigável).

### 1.3 Grafo causa-efeito

Causas:
- C1: First name preenchido
- C2: Last name preenchido
- C3: Email preenchido
- C4: Email em formato válido
- C5: Email ainda não cadastrado (comparação case-insensitive)
- C6: Password preenchida
- C7: Password com 6 ou mais caracteres
- C8: Confirm password preenchido
- C9: Confirm password idêntico à Password (case-sensitive)
- C10: First name, Last name e Password com até 255 caracteres

Efeitos:
- E1: Conta criada, cliente autenticado e mensagem "Your registration completed"
- E2: "First name is required."
- E3: "Last name is required."
- E4: "Email is required."
- E5: "Wrong email"
- E6: "The specified email already exists"
- E7: "Password is required." (campo Password)
- E8: "The password should have at least 6 characters."
- E9: "Password is required." (campo Confirm password)
- E10: "The password and confirmation password do not match."
- E11: Exceção não tratada no servidor (Erro HTTP 500)

Restrições: C4 só é avaliada se C3 for verdadeira; C5 só é avaliada se C4 for verdadeira; C7 só se C6; C9 só se C8. Qualquer efeito E2 a E11 implica que nenhuma conta é criada (RN07 (US001)).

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

### 1.4 Tabela de decisão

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

---

## 2. US002 — Buscar produtos no catálogo

### 2.1 Classes de equivalência

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT02.1, CT02.2, CT02.3, CT02.4, CT02.5, CT02.6, CT02.8, CT02.9, CT02.10 | Comprimento útil do termo após trim (T) | CV1: 3 ≤ T ≤ 255 | CI1: campo vazio; CI2: apenas espaços; CI3: 1 ≤ T ≤ 2; CI4: T > 255 (comportamento não especificado) |
| CT02.1, CT02.4 | Espaços nas bordas do termo | CV2: sem espaços nas bordas; CV3: com espaços nas bordas (removidos pelo trim) | — |
| CT02.1, CT02.4 | Caixa do termo | CV4: minúsculas; CV5: maiúsculas (busca case-insensitive) | — |
| CT02.1, CT02.7 | Correspondência no título dos produtos | CV6: existe produto com o termo no título; CV7: termo válido sem correspondência ("No products were found that matched your criteria.") | — |
| CT02.1, CT02.4 | Perfil do usuário | CV8: visitante; CV9: cliente autenticado | — |

### 2.2 Análise de valor limite

| Caso de Teste | Condição de Entrada | V.I.-1 (inválido) | V.I. | V.I.+1 (válido) | V.S.-1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT02.2, CT02.3, CT02.4, CT02.8, CT02.9, CT02.10 | Termo de busca (nº de caracteres úteis) | 2 (CT02.2) | 3 (CT02.3) | 4 (CT02.4) | 254 (CT02.8) | 255 (CT02.9) | 256 (CT02.10) |
| CT02.5, CT02.6 | Termo vazio / apenas espaços (0 caracteres úteis) | 0 — vazio (CT02.5) e só espaços (CT02.6) | — | — | — | — | — |

### 2.3 Tabela de decisão (simples)

Causas: C1 = termo não vazio após trim; C2 = comprimento útil ≥ 3; C3 = comprimento útil ≤ 255; C4 = existe produto cujo título contém o termo.

| Regra | C1 | C2 | C3 | C4 | Ação | CT |
|---|---|---|---|---|---|---|
| R1 | F | - | - | - | Alerta "Please enter some search keyword"; consulta não é executada | CT02.5, CT02.6 |
| R2 | V | F | - | - | "Search term minimum length is 3 characters"; nenhum produto listado | CT02.2 |
| R3 | V | V | V | V | Rota /search com produtos em grade, ordenados por Position, 6 por página | CT02.1, CT02.3, CT02.4 |
| R4 | V | V | V | F | "No products were found that matched your criteria."; sem grade | CT02.7, CT02.8, CT02.9 |
| R5 | V | V | F | - | Não especificado; esperado no mínimo: sem erro no servidor | CT02.10 |

---

## 3. US003 — Adicionar gift card virtual ao carrinho

### 3.1 Classes de equivalência

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT03.1, CT03.3, CT03.7 | Recipient's Name | CV1: preenchido | CI1: vazio |
| CT03.1, CT03.4, CT03.7 | Recipient's Email | CV2: formato válido | CI2: vazio; CI3: formato inválido (ex.: `destinatario.com`) |
| CT03.1, CT03.5, CT03.7 | Your Name | CV3: preenchido | CI4: vazio |
| CT03.1, CT03.6, CT03.7 | Your Email | CV4: formato válido | CI5: vazio; CI6: formato inválido (ex.: `remetente@`) |
| CT03.1, CT03.2 | Message (opcional) | CV5: preenchida; CV6: vazia | — |
| CT03.1, CT03.2, CT03.8, CT03.9, CT03.10, CT03.11 | Qty | CV7: inteiro ≥ 1 | CI7: 0; CI8: negativo; CI9: decimal (ex.: 1.5); CI10: vazio |
| CT03.1, CT03.12 | Estoque do produto | CV8: com estoque | CI11: sem estoque (Out of stock) |

### 3.2 Análise de valor limite

| Caso de Teste | Condição de Entrada | V.I.-1 (inválido) | V.I. | V.I.+1 (válido) | V.S.-1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT03.8, CT03.1, CT03.2 | Qty | 0 (CT03.8) | 1 (CT03.1) | 2 (CT03.2) | — | — | — (sem limite superior especificado) |
| CT03.9, CT03.10, CT03.11 | Qty — valores especiais | -1 (CT03.9); 1.5 (CT03.10); vazio (CT03.11) | — | — | — | — | — |

### 3.3 Grafo causa-efeito

Causas:
- C1: Recipient's Name preenchido
- C2: Recipient's Email preenchido e em formato válido
- C3: Your Name preenchido
- C4: Your Email preenchido e em formato válido
- C5: Qty inteiro ≥ 1
- C6: Produto com estoque disponível

Efeitos:
- E1: Produto adicionado ao carrinho, contador incrementado e "The product has been added to your shopping cart"
- E2: "Enter valid recipient name"
- E3: "Enter valid recipient email"
- E4: "Enter valid sender name"
- E5: "Enter valid sender email"
- E6: "Quantity should be positive"
- E7: Indicador "Out of stock" e botão Add to cart desabilitado/oculto
- E8: Item não adicionado e contador do cabeçalho inalterado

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

### 3.4 Tabela de decisão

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

---

## 4. US004 — Configurar e adicionar computador personalizado ao carrinho

### 4.1 Classes de equivalência

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT04.1, CT04.2 | Atributos obrigatórios (Processor, RAM, HDD, OS) | CV1: opções padrão pré-selecionadas; CV2: opções alteradas pelo usuário | — (grupo sem seleção não é alcançável pela interface, RN19) |
| CT04.1, CT04.2 | Software (opcional) | CV3: nenhum item marcado; CV4: um ou mais itens marcados | — |
| CT04.1, CT04.2, CT04.3, CT04.4, CT04.5, CT04.6, CT04.7 | Qty | CV5: inteiro ≥ 1 | CI1: 0; CI2: inteiro negativo; CI3: decimal; CI4: não numérico; CI5: vazio |
| CT04.2 | Preço com variações pagas | CV6: preço-base 1200.00 somado aos acréscimos selecionados | — |
| CT04.1, CT04.8 | Estoque | CV7: In stock | CI6: Out of stock |

### 4.2 Análise de valor limite

| Caso de Teste | Condição de Entrada | V.I.-1 (inválido) | V.I. | V.I.+1 (válido) | V.S.-1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT04.3, CT04.1, CT04.2 | Qty | 0 (CT04.3) | 1 (CT04.1) | 2 (CT04.2) | — | — | — (sem limite superior especificado) |
| CT04.4, CT04.5, CT04.6, CT04.7 | Qty — valores especiais | -1 (CT04.4); 1.5 (CT04.5); `abc` (CT04.6); vazio (CT04.7) | — | — | — | — | — |

### 4.3 Tabela de decisão (simples)

Causas: C1 = atributos obrigatórios selecionados (sempre V pela pré-seleção da RN19); C2 = Qty inteiro ≥ 1; C3 = estoque disponível; C4 = algum item de Software marcado.

| Regra | C1 | C2 | C3 | C4 | Ação | CT |
|---|---|---|---|---|---|---|
| R1 | V | V | V | F | Adiciona ao carrinho, "The product has been added to your shopping cart" | CT04.1 |
| R2 | V | V | V | V | Adiciona com acréscimos de preço, mesma mensagem de sucesso | CT04.2 |
| R3 | V | F | V | - | "Quantity should be positive"; contador inalterado | CT04.3, CT04.4, CT04.5, CT04.6, CT04.7 |
| R4 | - | - | F | - | "Out of stock"; Add to cart desabilitado/oculto | CT04.8 |

---

## 5. US005 — Aplicar cupom de desconto ou código de gift card no carrinho

### 5.1 Classes de equivalência

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT05.2, CT05.6 | Itens no carrinho | CV1: ≥ 1 item | CI1: 0 itens (carrinho vazio) |
| CT05.1, CT05.2, CT05.4 | Código no bloco Discount Code | CV2: cupom cadastrado, ativo, não expirado e elegível (RN25), em qualquer caixa e com espaços nas bordas (RN26/RN27) | CI2: código inexistente (ex.: `INVALIDO123`); CI3: vazio ou só espaços |
| CT05.1, CT05.3, CT05.5 | Código no bloco Gift Cards | CV3: gift card cadastrado, ativo e com saldo (RN25) | CI4: código inexistente (ex.: `ABCDEFGH`); CI5: vazio ou só espaços |

Observação: pela RN28 os dois botões usam o mesmo componente de notificação de falha, por isso as variantes "vazio" e "só espaços" foram distribuídas entre os dois blocos (CT05.4 cupom vazio; CT05.5 gift card só com espaços).

### 5.2 Análise de valor limite

| Caso de Teste | Condição de Entrada | V.I.-1 (inválido) | V.I. | V.I.+1 (válido) | V.S.-1 (válido) | V.S. | V.S.+1 (inválido) |
|---|---|---|---|---|---|---|---|
| CT05.6, CT05.2 | Quantidade de itens no carrinho | 0 (CT05.6) | 1 (CT05.2 a CT05.5) | — | — | — | — (sem limite superior especificado) |
| CT05.4, CT05.5 | Comprimento útil do código após trim | 0 (CT05.4, CT05.5) | — | — | — | — | — (documento não define tamanho do código) |

### 5.3 Tabela de decisão (simples)

Causas: C1 = carrinho com ≥ 1 item; C2 = código preenchido após trim; C3 = código válido e aplicável (RN25).

| Regra | C1 | C2 | C3 | Ação | CT |
|---|---|---|---|---|---|
| R1 | F | - | - | "Your Shopping Cart is empty!"; blocos Discount Code e Gift Cards ocultos | CT05.6 |
| R2 | V | F | - | "The coupon code you entered couldn't be applied to your order"; totais inalterados | CT05.4, CT05.5 |
| R3 | V | V | F | "The coupon code you entered couldn't be applied to your order"; totais e itens inalterados | CT05.2, CT05.3 |
| R4 | V | V | V | Linha de desconto/gift card inserida, Total recalculado, notificação verde | CT05.1 |

---

## 6. US006 — Iniciar checkout com aceite dos Termos de Serviço e Billing Address

### 6.1 Classes de equivalência

| Caso de Teste | Condição de Entrada | Classes Válidas | Classes Inválidas |
|---|---|---|---|
| CT06.1, CT06.2 | Checkbox "I agree with the terms of service..." | CV1: marcado | CI1: desmarcado |
| CT06.2, CT06.3 | Perfil do usuário ao acionar Checkout | CV2: visitante (passa por /login e escolhe Checkout as Guest); CV3: autenticado (vai direto a /onepagecheckout) | — |
| CT06.4, CT06.5 | Campos obrigatórios do Billing Address (8 campos) | CV4: todos preenchidos | CI2: um ou mais em branco |
| CT06.4, CT06.6 | Email do Billing Address | CV5: formato válido | CI3: formato inválido (ex.: `usuario.com`) |

### 6.2 Análise de valor limite

Não aplicável de forma significativa: as entradas da US006 são booleanas (checkbox, autenticado ou não) ou de obrigatoriedade/formato, sem domínio numérico ordenado especificado no documento. A cobertura é feita por classes de equivalência e pela tabela de decisão.

### 6.3 Grafo causa-efeito

Causas:
- C1: Checkbox dos termos marcado
- C2: Usuário autenticado
- C3: Visitante seleciona Checkout as Guest em /login
- C4: Os 8 campos obrigatórios do Billing Address preenchidos
- C5: Email do Billing Address em formato válido

Efeitos:
- E1: Permanece em /cart e abre modal "Terms of service" com "Please accept the terms of service before the next step."
- E2: Redireciona para /login com as opções Checkout as Guest, Register e Returning Customer
- E3: Exibe /onepagecheckout no Passo 1 (Billing Address)
- E4: Billing Address pré-carregado com os dados do cliente
- E5: Salva os dados de cobrança e expande o Passo 2 (Shipping Address)
- E6: Mensagens de obrigatoriedade em vermelho e permanência no Passo 1
- E7: Mensagem "Wrong email" e permanência no Passo 1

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

### 6.4 Tabela de decisão

| Regra | C1 Termos | C2 Autenticado | C3 Guest | C4 8 campos | C5 Email válido | Ação | CT |
|---|---|---|---|---|---|---|---|
| R1 | F | - | - | - | - | E1: modal "Terms of service", permanece em /cart | CT06.1 |
| R2 | V | F | V | - | - | E2 → E3: /login, depois /onepagecheckout no Passo 1 | CT06.2 |
| R3 | V | V | - | - | - | E3 + E4: /onepagecheckout direto, Billing pré-carregado | CT06.3 |
| R4 | V | - | - | V | V | E5: salva cobrança e avança ao Passo 2 | CT06.4 |
| R5 | V | - | - | F | - | E6: mensagens de obrigatoriedade, permanece no Passo 1 | CT06.5 |
| R6 | V | - | - | V | F | E7: "Wrong email", permanece no Passo 1 | CT06.6 |

Nas regras R4 a R6, o acesso ao Passo 1 se dá por R2 (visitante) ou R3 (autenticado); por isso C2 e C3 são indiferentes.

---

## 7. Casos de teste

### US001 — Cadastro

#### CT01.1 — Cadastro com dados válidos (V.I.+1)
- **US:** US001 | **CE de origem:** CE001 | **RN de origem:** RN01, RN02, RN03, RN04, RN05, RN06
- **Classes/limites cobertos:** CV1, CV2, CV3, CV4, CV5, CV6, CV7, CV8; First/Last name = 2 caracteres (V.I.+1); Password = 7 caracteres (V.I.+1); regra R1
- **Objetivo:** Verificar se o sistema conclui o cadastro e autentica o cliente quando todos os campos são válidos.
- **Entradas:** Gender = Female; First name = `Lu`; Last name = `Sá`; Email = `vv+<timestamp>@teste.com`; Password = `Teste12`; Confirm password = `Teste12`
- **Passos:**
  1. Garantir que não há sessão autenticada (se houver, clicar em *Log out*).
  2. Acessar `https://demowebshop.tricentis.com/register`.
  3. Selecionar Gender = Female.
  4. Preencher First name com `Lu` e Last name com `Sá`.
  5. Preencher Email com `vv+<timestamp>@teste.com`.
  6. Preencher Password e Confirm password com `Teste12`.
  7. Clicar no botão *Register*.
- **Saída esperada:** Mensagem "Your registration completed" com botão para continuar; o cabeçalho passa a exibir o e-mail cadastrado e o link *Log out* (cliente autenticado).
- **Executável no site público?** Sim

#### CT01.2 — First name vazio
- **US:** US001 | **CE de origem:** CE002 | **RN de origem:** RN01, RN07 (US001)
- **Classes/limites cobertos:** CI1; First name = 0 caracteres (V.I.-1); regra R2
- **Objetivo:** Verificar se o cadastro é recusado quando o First name não é preenchido.
- **Entradas:** First name = (vazio); demais campos com os dados-base (Gender Male, Last name `Souza`, Email `vv+<timestamp>@teste.com`, Password/Confirm `Senha123`)
- **Passos:**
  1. Acessar `/register`.
  2. Preencher todos os campos com os dados-base, deixando First name vazio.
  3. Clicar em *Register*.
- **Saída esperada:** Cadastro não concluído; mensagem "First name is required." junto ao campo First name.
- **Executável no site público?** Sim

#### CT01.3 — Last name vazio
- **US:** US001 | **CE de origem:** CE003 | **RN de origem:** RN01, RN07 (US001)
- **Classes/limites cobertos:** CI3; Last name = 0 caracteres (V.I.-1); regra R3
- **Objetivo:** Verificar se o cadastro é recusado quando o Last name não é preenchido.
- **Entradas:** Last name = (vazio); demais campos com os dados-base
- **Passos:**
  1. Acessar `/register`.
  2. Preencher todos os campos com os dados-base, deixando Last name vazio.
  3. Clicar em *Register*.
- **Saída esperada:** Cadastro não concluído; mensagem "Last name is required." junto ao campo Last name.
- **Executável no site público?** Sim

#### CT01.4 — Email vazio
- **US:** US001 | **CE de origem:** CE004 | **RN de origem:** RN01, RN07 (US001)
- **Classes/limites cobertos:** CI5; regra R4
- **Objetivo:** Verificar se o cadastro é recusado quando o Email não é preenchido.
- **Entradas:** Email = (vazio); demais campos com os dados-base
- **Passos:**
  1. Acessar `/register`.
  2. Preencher todos os campos com os dados-base, deixando Email vazio.
  3. Clicar em *Register*.
- **Saída esperada:** Cadastro não concluído; mensagem "Email is required." junto ao campo Email.
- **Executável no site público?** Sim

#### CT01.5 — Password vazia
- **US:** US001 | **CE de origem:** CE005 | **RN de origem:** RN01, RN07 (US001)
- **Classes/limites cobertos:** CI8; regra R7
- **Objetivo:** Verificar se o cadastro é recusado quando a Password não é preenchida.
- **Entradas:** Password = (vazio); Confirm password = `Senha123`; demais campos com os dados-base
- **Passos:**
  1. Acessar `/register`.
  2. Preencher os demais campos com os dados-base, deixando Password vazia e Confirm password = `Senha123`.
  3. Clicar em *Register*.
- **Saída esperada:** Cadastro não concluído; mensagem "Password is required." junto ao campo Password.
- **Executável no site público?** Sim

#### CT01.6 — Email em formato inválido
- **US:** US001 | **CE de origem:** CE006 | **RN de origem:** RN03, RN07 (US001)
- **Classes/limites cobertos:** CI6; regra R5
- **Objetivo:** Verificar se o cadastro é recusado quando o Email não tem domínio válido após o @.
- **Entradas:** Email = `joao@.com`; demais campos com os dados-base
- **Passos:**
  1. Acessar `/register`.
  2. Preencher os demais campos com os dados-base e Email = `joao@.com`.
  3. Clicar em *Register*.
- **Saída esperada:** Cadastro não concluído; mensagem "Wrong email" junto ao campo Email.
- **Executável no site público?** Sim

#### CT01.7 — Email já cadastrado, informado em maiúsculas
- **US:** US001 | **CE de origem:** CE007 | **RN de origem:** RN04, RN07 (US001)
- **Classes/limites cobertos:** CI7 (variação de caixa); regra R6
- **Objetivo:** Verificar se o sistema bloqueia um e-mail já cadastrado mesmo quando informado com caixa diferente (case-insensitive).
- **Entradas:**
  - 1º cadastro: dados-base com Email = `vv+<timestamp>@teste.com` (ex.: `vv+20261119183000@teste.com`)
  - 2º cadastro: dados-base com Email = `VV+<TIMESTAMP>@TESTE.COM` (ex.: `VV+20261119183000@TESTE.COM`)
- **Passos:**
  1. Acessar `/register`.
  2. Preencher com os dados-base e Email = `vv+<timestamp>@teste.com`; anotar o e-mail usado.
  3. Clicar em *Register* e confirmar a mensagem "Your registration completed".
  4. Clicar em *Log out*.
  5. Acessar `/register` novamente.
  6. Preencher com os dados-base e Email = mesmo endereço em maiúsculas (ex.: `VV+20261119183000@TESTE.COM`).
  7. Clicar em *Register*.
- **Saída esperada:** No passo 3, "Your registration completed". No passo 7, cadastro não concluído e mensagem "The specified email already exists"; nenhuma segunda conta é criada.
- **Executável no site público?** Sim

#### CT01.8 — Password com 5 caracteres (V.I.-1)
- **US:** US001 | **CE de origem:** CE008 | **RN de origem:** RN05, RN07 (US001)
- **Classes/limites cobertos:** CI9; Password = 5 caracteres (V.I.-1); regra R8
- **Objetivo:** Verificar se o sistema recusa senha imediatamente abaixo do mínimo de 6 caracteres.
- **Entradas:** Password = `Abc12`; Confirm password = `Abc12`; demais campos com os dados-base
- **Passos:**
  1. Acessar `/register`.
  2. Preencher os demais campos com os dados-base.
  3. Preencher Password e Confirm password com `Abc12`.
  4. Clicar em *Register*.
- **Saída esperada:** Cadastro não concluído; mensagem "The password should have at least 6 characters." junto ao campo Password.
- **Executável no site público?** Sim

#### CT01.9 — Confirm password diferente apenas na caixa
- **US:** US001 | **CE de origem:** CE009 | **RN de origem:** RN06, RN07 (US001)
- **Classes/limites cobertos:** CI12; regra R10
- **Objetivo:** Verificar se a comparação entre Password e Confirm password é case-sensitive.
- **Entradas:** Password = `Senha123`; Confirm password = `senha123`; demais campos com os dados-base
- **Passos:**
  1. Acessar `/register`.
  2. Preencher os demais campos com os dados-base.
  3. Preencher Password com `Senha123` e Confirm password com `senha123`.
  4. Clicar em *Register*.
- **Saída esperada:** Cadastro não concluído; mensagem "The password and confirmation password do not match." junto ao campo Confirm password.
- **Executável no site público?** Sim

#### CT01.10 — Confirm password vazio
- **US:** US001 | **CE de origem:** CE010 (registrado como CE009 duplicado no documento) | **RN de origem:** RN01, RN06, RN07 (US001)
- **Classes/limites cobertos:** CI11; regra R9
- **Objetivo:** Verificar se o cadastro é recusado quando o Confirm password não é preenchido.
- **Entradas:** Password = `Senha123`; Confirm password = (vazio); demais campos com os dados-base
- **Passos:**
  1. Acessar `/register`.
  2. Preencher os demais campos com os dados-base e Password = `Senha123`, deixando Confirm password vazio.
  3. Clicar em *Register*.
- **Saída esperada:** Cadastro não concluído; mensagem "Password is required." junto ao campo Confirm password.
- **Executável no site público?** Sim

#### CT01.11 — Cadastro no limite inferior (V.I.), sem Gender
- **US:** US001 | **CE de origem:** CE001 | **RN de origem:** RN01, RN02, RN05
- **Classes/limites cobertos:** CV1, CV2, CV3 (número no nome), CV6, CV9; First/Last name = 1 caractere (V.I.); Password = 6 caracteres (V.I.); regra R1
- **Objetivo:** Verificar se o sistema aceita os menores valores válidos e o Gender não informado.
- **Entradas:** Gender = (nenhum); First name = `A`; Last name = `7`; Email = `vv+<timestamp>@teste.com`; Password = `abc123`; Confirm password = `abc123`
- **Passos:**
  1. Garantir que não há sessão autenticada.
  2. Acessar `/register`.
  3. Não selecionar Gender.
  4. Preencher First name = `A`, Last name = `7`, Email = `vv+<timestamp>@teste.com`.
  5. Preencher Password e Confirm password com `abc123`.
  6. Clicar em *Register*.
- **Saída esperada:** Mensagem "Your registration completed"; cliente autenticado.
- **Executável no site público?** Sim

#### CT01.12 — Cadastro com 254 caracteres (V.S.-1)
- **US:** US001 | **CE de origem:** CE001 | **RN de origem:** RN02, RN05
- **Classes/limites cobertos:** CV1, CV2, CV6; First name, Last name e Password = 254 caracteres (V.S.-1); regra R1
- **Objetivo:** Verificar se o sistema aceita valores imediatamente abaixo do limite máximo.
- **Entradas:** First name = `'a'.repeat(254)`; Last name = `'b'.repeat(254)`; Email = `vv+<timestamp>@teste.com`; Password = Confirm password = `'c'.repeat(254)`; Gender = Male
- **Passos:**
  1. Garantir que não há sessão autenticada.
  2. Gerar as cadeias no console do navegador (`'a'.repeat(254)`, `'b'.repeat(254)`, `'c'.repeat(254)`).
  3. Acessar `/register` e selecionar Gender = Male.
  4. Colar as cadeias em First name, Last name, Password e Confirm password; preencher Email.
  5. Clicar em *Register*.
- **Saída esperada:** Mensagem "Your registration completed"; cliente autenticado.
- **Executável no site público?** Sim

#### CT01.13 — Cadastro com 255 caracteres (V.S.)
- **US:** US001 | **CE de origem:** CE001 | **RN de origem:** RN02, RN05
- **Classes/limites cobertos:** CV1, CV2, CV6; First name, Last name e Password = 255 caracteres (V.S.); regra R1
- **Objetivo:** Verificar se o sistema aceita exatamente o limite máximo suportado.
- **Entradas:** First name = `'a'.repeat(255)`; Last name = `'b'.repeat(255)`; Email = `vv+<timestamp>@teste.com`; Password = Confirm password = `'c'.repeat(255)`; Gender = Male
- **Passos:**
  1. Garantir que não há sessão autenticada.
  2. Gerar as cadeias de 255 caracteres no console do navegador.
  3. Acessar `/register` e selecionar Gender = Male.
  4. Colar as cadeias em First name, Last name, Password e Confirm password; preencher Email.
  5. Clicar em *Register*.
- **Saída esperada:** Mensagem "Your registration completed"; cliente autenticado.
- **Executável no site público?** Sim

#### CT01.14 — First name com 256 caracteres (V.S.+1)
- **US:** US001 | **CE de origem:** CE001 (variação inválida) | **RN de origem:** RN02, RN07 (US001)
- **Classes/limites cobertos:** CI2; First name = 256 caracteres (V.S.+1); regra R11
- **Objetivo:** Verificar o comportamento ao ultrapassar em 1 caractere o limite do First name.
- **Entradas:** First name = `'a'.repeat(256)`; demais campos com os dados-base
- **Passos:**
  1. Gerar `'a'.repeat(256)` no console do navegador.
  2. Acessar `/register` e preencher os demais campos com os dados-base.
  3. Colar a cadeia em First name.
  4. Clicar em *Register*.
- **Saída esperada:** Conforme RN02, exceção não tratada no servidor (Erro HTTP 500); o cadastro não é concluído e nenhuma conta é criada.
- **Executável no site público?** Sim

#### CT01.15 — Last name com 999 caracteres (valor robusto da RN02)
- **US:** US001 | **CE de origem:** CE001 (variação inválida) | **RN de origem:** RN02, RN07 (US001)
- **Classes/limites cobertos:** CI4; Last name = 999 caracteres (acima de V.S.+1); regra R11
- **Objetivo:** Verificar o comportamento com o valor de exemplo citado na RN02 (999 caracteres).
- **Entradas:** Last name = `'b'.repeat(999)`; demais campos com os dados-base
- **Passos:**
  1. Gerar `'b'.repeat(999)` no console do navegador.
  2. Acessar `/register` e preencher os demais campos com os dados-base.
  3. Colar a cadeia em Last name.
  4. Clicar em *Register*.
- **Saída esperada:** Conforme RN02, exceção não tratada no servidor (Erro HTTP 500); o cadastro não é concluído e nenhuma conta é criada.
- **Executável no site público?** Sim

#### CT01.16 — Password com 256 caracteres (V.S.+1)
- **US:** US001 | **CE de origem:** CE001 (variação inválida) | **RN de origem:** RN05, RN07 (US001)
- **Classes/limites cobertos:** CI10; Password = 256 caracteres (V.S.+1); regra R11
- **Objetivo:** Verificar o comportamento ao ultrapassar em 1 caractere o limite da Password.
- **Entradas:** Password = Confirm password = `'c'.repeat(256)`; demais campos com os dados-base
- **Passos:**
  1. Gerar `'c'.repeat(256)` no console do navegador.
  2. Acessar `/register` e preencher os demais campos com os dados-base.
  3. Colar a cadeia em Password e em Confirm password.
  4. Clicar em *Register*.
- **Saída esperada:** Conforme RN05, exceção não tratada no servidor (Erro HTTP 500); o cadastro não é concluído e nenhuma conta é criada.
- **Executável no site público?** Sim

### US002 — Busca

#### CT02.1 — Busca válida por "computer" como visitante
- **US:** US002 | **CE de origem:** CE001 | **RN de origem:** RN10, RN12
- **Classes/limites cobertos:** CV1, CV2, CV4, CV6, CV8; regra R3
- **Objetivo:** Verificar se a busca com termo válido lista os produtos cujo título contém o termo, em grade, ordenados por Position e paginados a cada 6 itens.
- **Entradas:** Search store = `computer`
- **Passos:**
  1. Sem estar autenticado, acessar `https://demowebshop.tricentis.com/`.
  2. Digitar `computer` no campo *Search store* do cabeçalho.
  3. Clicar no botão *Search*.
- **Saída esperada:** Redirecionamento para `/search?q=computer`; listagem apenas com produtos cujo título contém "computer" sem distinção de caixa (ex.: *Build your own computer*); visualização em grade (Grid), ordenação "Position" e no máximo 6 itens por página.
- **Executável no site público?** Sim

#### CT02.2 — Termo com 2 caracteres (V.I.-1)
- **US:** US002 | **CE de origem:** CE002 | **RN de origem:** RN09
- **Classes/limites cobertos:** CI3; termo = 2 caracteres (V.I.-1); regra R2
- **Objetivo:** Verificar se o sistema recusa termo imediatamente abaixo do mínimo.
- **Entradas:** Search store = `ab`
- **Passos:**
  1. Acessar a página inicial.
  2. Digitar `ab` no campo *Search store*.
  3. Clicar em *Search*.
- **Saída esperada:** Nenhum produto listado; mensagem "Search term minimum length is 3 characters".
- **Executável no site público?** Sim

#### CT02.3 — Termo com 3 caracteres (V.I.)
- **US:** US002 | **CE de origem:** CE001 | **RN de origem:** RN09, RN10
- **Classes/limites cobertos:** CV1; termo = 3 caracteres (V.I.); regra R3
- **Objetivo:** Verificar se o sistema aceita e executa a busca com exatamente 3 caracteres.
- **Entradas:** Search store = `com`
- **Passos:**
  1. Acessar a página inicial.
  2. Digitar `com` no campo *Search store*.
  3. Clicar em *Search*.
- **Saída esperada:** Redirecionamento para `/search`; listagem em grade dos produtos cujo título contém "com" (ex.: *Computing and Internet*, *Build your own computer*), ordenados por Position, 6 por página.
- **Executável no site público?** Sim

#### CT02.4 — Termo com 4 caracteres úteis, maiúsculas e espaços nas bordas, autenticado (V.I.+1)
- **US:** US002 | **CE de origem:** CE001 | **RN de origem:** RN08, RN09, RN10, RN12
- **Classes/limites cobertos:** CV1, CV3, CV5, CV6, CV9; termo = 4 caracteres úteis (V.I.+1); regra R3
- **Objetivo:** Verificar, como cliente autenticado, se o sistema remove espaços das bordas e busca sem diferenciar caixa.
- **Entradas:** Search store = `"  COMP  "` (dois espaços antes e dois depois); conta: e-mail e senha criados no CT01.1 (ou novo cadastro com `vv+<timestamp>@teste.com` / `Teste12`)
- **Passos:**
  1. Acessar `https://demowebshop.tricentis.com/login` e autenticar com a conta do CT01.1 (ou cadastrar uma nova em `/register`).
  2. Digitar `  COMP  ` no campo *Search store*.
  3. Clicar em *Search*.
- **Saída esperada:** Busca executada com o termo "COMP" (sem espaços); listagem em grade dos produtos cujo título contém "comp" sem distinção de caixa (ex.: *Build your own computer*, *Computing and Internet*), ordenados por Position, 6 por página.
- **Executável no site público?** Sim

#### CT02.5 — Campo de busca vazio
- **US:** US002 | **CE de origem:** CE003 | **RN de origem:** RN07 (US002)
- **Classes/limites cobertos:** CI1; 0 caracteres; regra R1
- **Objetivo:** Verificar se o sistema impede a busca sem termo.
- **Entradas:** Search store = (vazio)
- **Passos:**
  1. Acessar a página inicial.
  2. Manter o campo *Search store* vazio.
  3. Clicar em *Search*.
- **Saída esperada:** A consulta não é executada; alerta de validação "Please enter some search keyword".
- **Executável no site público?** Sim

#### CT02.6 — Campo de busca apenas com espaços
- **US:** US002 | **CE de origem:** CE003 | **RN de origem:** RN07 (US002), RN08
- **Classes/limites cobertos:** CI2; 0 caracteres úteis após trim; regra R1
- **Objetivo:** Verificar se o sistema trata termo composto apenas por espaços como vazio.
- **Entradas:** Search store = `"     "` (5 espaços)
- **Passos:**
  1. Acessar a página inicial.
  2. Digitar 5 espaços no campo *Search store*.
  3. Clicar em *Search*.
- **Saída esperada:** A consulta não é executada; alerta de validação "Please enter some search keyword".
- **Executável no site público?** Sim

#### CT02.7 — Termo válido sem correspondência
- **US:** US002 | **CE de origem:** CE004 | **RN de origem:** RN10, RN11
- **Classes/limites cobertos:** CV1, CV7; regra R4
- **Objetivo:** Verificar a mensagem exibida quando nenhum título contém o termo.
- **Entradas:** Search store = `xyz999`
- **Passos:**
  1. Acessar a página inicial.
  2. Digitar `xyz999` no campo *Search store*.
  3. Clicar em *Search*.
- **Saída esperada:** Redirecionamento para `/search`; nenhuma grade de produtos; mensagem "No products were found that matched your criteria.".
- **Executável no site público?** Sim

#### CT02.8 — Termo com 254 caracteres (V.S.-1)
- **US:** US002 | **CE de origem:** CE004 | **RN de origem:** RN09, RN10, RN11
- **Classes/limites cobertos:** CV1, CV7; termo = 254 caracteres (V.S.-1); regra R4
- **Objetivo:** Verificar se o sistema processa termo imediatamente abaixo do limite máximo sem erro.
- **Entradas:** Search store = `'x'.repeat(254)`
- **Passos:**
  1. Gerar `'x'.repeat(254)` no console do navegador.
  2. Colar a cadeia no campo *Search store* e clicar em *Search* (alternativa: acessar `/search?q=` seguido da cadeia).
- **Saída esperada:** Consulta executada sem erro no servidor; nenhuma grade de produtos; mensagem "No products were found that matched your criteria.".
- **Executável no site público?** Sim

#### CT02.9 — Termo com 255 caracteres (V.S.)
- **US:** US002 | **CE de origem:** CE004 | **RN de origem:** RN09, RN10, RN11
- **Classes/limites cobertos:** CV1, CV7; termo = 255 caracteres (V.S.); regra R4
- **Objetivo:** Verificar se o sistema processa termo exatamente no limite máximo, sem truncamento nem erro.
- **Entradas:** Search store = `'x'.repeat(255)`
- **Passos:**
  1. Gerar `'x'.repeat(255)` no console do navegador.
  2. Colar a cadeia no campo *Search store* e clicar em *Search* (alternativa: `/search?q=` seguido da cadeia).
- **Saída esperada:** Consulta executada sem erro no servidor; nenhuma grade de produtos; mensagem "No products were found that matched your criteria.".
- **Executável no site público?** Sim

#### CT02.10 — Termo com 256 caracteres (V.S.+1)
- **US:** US002 | **CE de origem:** CE004 (variação acima do limite) | **RN de origem:** RN09
- **Classes/limites cobertos:** CI4; termo = 256 caracteres (V.S.+1); regra R5
- **Objetivo:** Verificar o comportamento acima do limite máximo, que não é especificado no documento.
- **Entradas:** Search store = `'x'.repeat(256)`
- **Passos:**
  1. Gerar `'x'.repeat(256)` no console do navegador.
  2. Colar a cadeia no campo *Search store* e clicar em *Search* (alternativa: `/search?q=` seguido da cadeia).
- **Saída esperada:** Oráculo mínimo (lacuna de requisito): nenhum erro no servidor (HTTP 500) e nenhuma grade de produtos exibida. Registrar o comportamento observado (recusa, truncamento ou mensagem "No products were found that matched your criteria.") como evidência da lacuna.
- **Executável no site público?** Sim

### US003 — Gift card virtual

Pré-condição comum aos CT03.x (exceto CT03.12): sessão de visitante (não autenticado), para que Your Name e Your Email comecem vazios; anotar o valor N do contador "Shopping cart (N)" antes de cada execução.

Dados válidos de referência: Recipient's Name = `Ana Lívia`; Recipient's Email = `destinatario@teste.com`; Your Name = `Gabriel`; Your Email = `remetente@teste.com`; Message = `Feliz aniversário!`; Qty = `1`.

#### CT03.1 — Gift card com todos os dados válidos e Message preenchida (V.I.)
- **US:** US003 | **CE de origem:** CE001 | **RN de origem:** RN13, RN15, RN16, RN17, RN18
- **Classes/limites cobertos:** CV1, CV2, CV3, CV4, CV5, CV7, CV8; Qty = 1 (V.I.); regra R1
- **Objetivo:** Verificar se o gift card é adicionado ao carrinho com os dados do presente quando todos os campos são válidos.
- **Entradas:** dados válidos de referência (Qty = 1)
- **Passos:**
  1. Acessar `https://demowebshop.tricentis.com/5-virtual-gift-card` e anotar N.
  2. Preencher Recipient's Name, Recipient's Email, Your Name, Your Email e Message com os dados de referência.
  3. Manter Qty = 1.
  4. Clicar em *Add to cart*.
  5. Acessar `/cart`.
- **Saída esperada:** Barra de notificação "The product has been added to your shopping cart"; contador passa para "Shopping cart (N+1)"; em `/cart`, o item exibe os dados de remetente e destinatário informados.
- **Executável no site público?** Sim

#### CT03.2 — Gift card com Message vazia e Qty 2 (V.I.+1)
- **US:** US003 | **CE de origem:** CE001 | **RN de origem:** RN15, RN16, RN17
- **Classes/limites cobertos:** CV1, CV2, CV3, CV4, CV6, CV7; Qty = 2 (V.I.+1); regra R1
- **Objetivo:** Verificar se o campo Message é opcional e se Qty maior que 1 é aceito.
- **Entradas:** dados válidos de referência, com Message = (vazio) e Qty = `2`
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os quatro campos obrigatórios com os dados de referência e deixar Message vazia.
  3. Alterar Qty para `2`.
  4. Clicar em *Add to cart*.
- **Saída esperada:** Barra de notificação "The product has been added to your shopping cart"; contador passa para "Shopping cart (N+2)".
- **Executável no site público?** Sim

#### CT03.3 — Recipient's Name vazio
- **US:** US003 | **CE de origem:** CE002 | **RN de origem:** RN13, RN14
- **Classes/limites cobertos:** CI1; regra R2
- **Objetivo:** Verificar se a ausência do nome do destinatário bloqueia a adição.
- **Entradas:** Recipient's Name = (vazio); demais campos com os dados de referência
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os demais campos com os dados de referência, deixando Recipient's Name vazio.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; mensagem "Enter valid recipient name" na barra superior; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.4 — Recipient's Email em formato inválido
- **US:** US003 | **CE de origem:** CE002 | **RN de origem:** RN13, RN14
- **Classes/limites cobertos:** CI3; regra R3
- **Objetivo:** Verificar se e-mail de destinatário sem @ bloqueia a adição.
- **Entradas:** Recipient's Email = `destinatario.com`; demais campos com os dados de referência
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os campos com os dados de referência e Recipient's Email = `destinatario.com`.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; mensagem "Enter valid recipient email" na barra superior; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.5 — Your Name vazio
- **US:** US003 | **CE de origem:** CE002 | **RN de origem:** RN13, RN14
- **Classes/limites cobertos:** CI4; regra R4
- **Objetivo:** Verificar se a ausência do nome do remetente bloqueia a adição.
- **Entradas:** Your Name = (vazio); demais campos com os dados de referência
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os demais campos com os dados de referência, deixando Your Name vazio.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; mensagem "Enter valid sender name" na barra superior; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.6 — Your Email em formato inválido
- **US:** US003 | **CE de origem:** CE002 | **RN de origem:** RN13, RN14
- **Classes/limites cobertos:** CI6; regra R5
- **Objetivo:** Verificar se e-mail de remetente sem domínio bloqueia a adição.
- **Entradas:** Your Email = `remetente@`; demais campos com os dados de referência
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os campos com os dados de referência e Your Email = `remetente@`.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; mensagem "Enter valid sender email" na barra superior; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.7 — Os quatro campos obrigatórios vazios
- **US:** US003 | **CE de origem:** CE002 | **RN de origem:** RN13, RN14, RN15
- **Classes/limites cobertos:** CI1, CI2, CI4, CI5; regra R6
- **Objetivo:** Verificar se o sistema exibe as quatro mensagens quando nenhum campo obrigatório é preenchido.
- **Entradas:** Recipient's Name, Recipient's Email, Your Name, Your Email e Message = (vazios); Qty = 1
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Não preencher nenhum campo de texto e manter Qty = 1.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; na barra superior, as mensagens "Enter valid recipient name", "Enter valid recipient email", "Enter valid sender name" e "Enter valid sender email"; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.8 — Qty igual a 0 (V.I.-1)
- **US:** US003 | **CE de origem:** CE003 | **RN de origem:** RN16
- **Classes/limites cobertos:** CI7; Qty = 0 (V.I.-1); regra R7
- **Objetivo:** Verificar se quantidade zero bloqueia a adição.
- **Entradas:** dados válidos de referência com Qty = `0`
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os quatro campos obrigatórios com os dados de referência.
  3. Alterar Qty para `0`.
  4. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; mensagem "Quantity should be positive"; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.9 — Qty negativa
- **US:** US003 | **CE de origem:** CE003 | **RN de origem:** RN16
- **Classes/limites cobertos:** CI8; Qty = -1; regra R7
- **Objetivo:** Verificar se quantidade negativa bloqueia a adição.
- **Entradas:** dados válidos de referência com Qty = `-1`
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os quatro campos obrigatórios com os dados de referência.
  3. Alterar Qty para `-1`.
  4. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; mensagem "Quantity should be positive"; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.10 — Qty decimal
- **US:** US003 | **CE de origem:** CE003 | **RN de origem:** RN16
- **Classes/limites cobertos:** CI9; Qty = 1.5; regra R7
- **Objetivo:** Verificar se quantidade decimal bloqueia a adição (critério de aceite da US003).
- **Entradas:** dados válidos de referência com Qty = `1.5`
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os quatro campos obrigatórios com os dados de referência.
  3. Alterar Qty para `1.5`.
  4. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; mensagem "Quantity should be positive"; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.11 — Qty vazia
- **US:** US003 | **CE de origem:** CE003 | **RN de origem:** RN16
- **Classes/limites cobertos:** CI10; Qty = vazio; regra R7
- **Objetivo:** Verificar se o campo Qty em branco bloqueia a adição.
- **Entradas:** dados válidos de referência com Qty = (vazio)
- **Passos:**
  1. Acessar `/5-virtual-gift-card` e anotar N.
  2. Preencher os quatro campos obrigatórios com os dados de referência.
  3. Apagar o conteúdo de Qty.
  4. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; mensagem "Quantity should be positive"; contador permanece em N.
- **Executável no site público?** Sim

#### CT03.12 — Gift card sem estoque
- **US:** US003 | **CE de origem:** CE004 | **RN de origem:** RN16, RN17
- **Classes/limites cobertos:** CI11; regra R8
- **Objetivo:** Verificar se um gift card virtual com estoque zerado não pode ser adicionado ao carrinho.
- **Entradas:** Produto Virtual Gift Card com estoque zerado
- **Passos:**
  1. Acessar a página de detalhes de um Virtual Gift Card com estoque zerado.
  2. Observar o indicador de disponibilidade e o botão *Add to cart*.
- **Saída esperada:** Indicador "Out of stock" exibido; botão *Add to cart* desabilitado ou oculto, impedindo a submissão; contador inalterado.
- **Executável no site público?** Não — não há gift card virtual com estoque zerado no site público (exigiria acesso administrativo para zerar o estoque).

### US004 — Build your own computer

#### CT04.1 — Configuração padrão, sem Software, Qty 1 (V.I.)
- **US:** US004 | **CE de origem:** CE001 | **RN de origem:** RN19, RN20, RN22, RN24
- **Classes/limites cobertos:** CV1, CV3, CV5, CV7; Qty = 1 (V.I.); regra R1
- **Objetivo:** Verificar se a página carrega com opções obrigatórias pré-selecionadas e se o produto é adicionado sem itens de Software.
- **Entradas:** Processor, RAM, HDD e OS = opções pré-selecionadas; Software = nenhum; Qty = `1`
- **Passos:**
  1. Acessar `https://demowebshop.tricentis.com/build-your-own-computer` e anotar N em "Shopping cart (N)".
  2. Verificar que Processor, RAM, HDD e OS já possuem uma opção selecionada e que o produto exibe *In stock* e *Free shipping*.
  3. Garantir que nenhum item de Software está marcado.
  4. Manter Qty = 1.
  5. Clicar em *Add to cart*.
  6. Acessar `/cart`.
- **Saída esperada:** Mensagem "The product has been added to your shopping cart"; contador passa para N+1; em `/cart`, o item *Build your own computer* lista os atributos padrão selecionados.
- **Executável no site público?** Sim

#### CT04.2 — Configuração alterada com Software e Qty 2 (V.I.+1)
- **US:** US004 | **CE de origem:** CE001 | **RN de origem:** RN19, RN20, RN21, RN22, RN24
- **Classes/limites cobertos:** CV2, CV4, CV5, CV6, CV7; Qty = 2 (V.I.+1); regra R2
- **Objetivo:** Verificar se o produto é adicionado com opções alteradas e múltiplos itens de Software, somando os acréscimos ao preço-base.
- **Entradas:** Processor = padrão; RAM = 8 GB [+60.00]; HDD = 400 GB [+100.00]; OS = Windows 10 [+60.00]; Software = Microsoft Office [+50.00], Acrobat Reader [+10.00] e Total Commander [+5.00]; Qty = `2`
- **Passos:**
  1. Acessar `/build-your-own-computer` e anotar N.
  2. Manter o Processor padrão; selecionar RAM 8 GB, HDD 400 GB e OS Windows 10.
  3. Marcar Microsoft Office, Acrobat Reader e Total Commander.
  4. Alterar Qty para `2`.
  5. Clicar em *Add to cart*.
  6. Acessar `/cart` e conferir preço unitário, quantidade e total do item.
- **Saída esperada:** Mensagem "The product has been added to your shopping cart"; contador passa para N+2; em `/cart`, o item lista as opções escolhidas; preço unitário = 1200.00 + 60.00 + 100.00 + 60.00 + 50.00 + 10.00 + 5.00 = 1485.00 (somar também o acréscimo exibido na opção de Processor, se houver); total do item = 2 × preço unitário; frete grátis respeitado.
- **Executável no site público?** Sim

#### CT04.3 — Qty igual a 0 (V.I.-1)
- **US:** US004 | **CE de origem:** CE002 | **RN de origem:** RN22
- **Classes/limites cobertos:** CI1; Qty = 0 (V.I.-1); regra R3
- **Objetivo:** Verificar se quantidade zero bloqueia a adição.
- **Entradas:** configuração padrão; Qty = `0`
- **Passos:**
  1. Acessar `/build-your-own-computer` e anotar N.
  2. Manter a configuração padrão e alterar Qty para `0`.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; contador permanece em N; mensagem "Quantity should be positive" no topo da tela.
- **Executável no site público?** Sim

#### CT04.4 — Qty negativa
- **US:** US004 | **CE de origem:** CE002 | **RN de origem:** RN22
- **Classes/limites cobertos:** CI2; Qty = -1; regra R3
- **Objetivo:** Verificar se quantidade negativa bloqueia a adição.
- **Entradas:** configuração padrão; Qty = `-1`
- **Passos:**
  1. Acessar `/build-your-own-computer` e anotar N.
  2. Manter a configuração padrão e alterar Qty para `-1`.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; contador permanece em N; mensagem "Quantity should be positive" no topo da tela.
- **Executável no site público?** Sim

#### CT04.5 — Qty decimal
- **US:** US004 | **CE de origem:** CE002 | **RN de origem:** RN22
- **Classes/limites cobertos:** CI3; Qty = 1.5; regra R3
- **Objetivo:** Verificar se quantidade decimal bloqueia a adição.
- **Entradas:** configuração padrão; Qty = `1.5`
- **Passos:**
  1. Acessar `/build-your-own-computer` e anotar N.
  2. Manter a configuração padrão e alterar Qty para `1.5`.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; contador permanece em N; mensagem "Quantity should be positive" no topo da tela.
- **Executável no site público?** Sim

#### CT04.6 — Qty não numérica
- **US:** US004 | **CE de origem:** CE002 | **RN de origem:** RN22
- **Classes/limites cobertos:** CI4; Qty = `abc`; regra R3
- **Objetivo:** Verificar se texto no campo Qty bloqueia a adição.
- **Entradas:** configuração padrão; Qty = `abc`
- **Passos:**
  1. Acessar `/build-your-own-computer` e anotar N.
  2. Manter a configuração padrão e alterar Qty para `abc`.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; contador permanece em N; mensagem "Quantity should be positive" no topo da tela.
- **Executável no site público?** Sim

#### CT04.7 — Qty vazia
- **US:** US004 | **CE de origem:** CE002 | **RN de origem:** RN22
- **Classes/limites cobertos:** CI5; Qty = vazio; regra R3
- **Objetivo:** Verificar se o campo Qty em branco bloqueia a adição.
- **Entradas:** configuração padrão; Qty = (vazio)
- **Passos:**
  1. Acessar `/build-your-own-computer` e anotar N.
  2. Manter a configuração padrão e apagar o conteúdo de Qty.
  3. Clicar em *Add to cart*.
- **Saída esperada:** Produto não adicionado; contador permanece em N; mensagem "Quantity should be positive" no topo da tela.
- **Executável no site público?** Sim

#### CT04.8 — Computador sem estoque
- **US:** US004 | **CE de origem:** CE003 | **RN de origem:** RN23
- **Classes/limites cobertos:** CI6; regra R4
- **Objetivo:** Verificar se o produto configurável com estoque zerado não pode ser adicionado.
- **Entradas:** *Build your own computer* (ou componente obrigatório) com saldo de estoque zerado
- **Passos:**
  1. Acessar `/build-your-own-computer` com o produto sem saldo de estoque.
  2. Observar o indicador de disponibilidade e o botão *Add to cart*.
- **Saída esperada:** Indicador "Out of stock" exibido; botão *Add to cart* desabilitado ou oculto, impedindo a adição ao carrinho.
- **Executável no site público?** Não — o produto está *In stock* no site público e não há como zerar o estoque sem acesso administrativo.

### US005 — Cupom e gift card no carrinho

Pré-condição comum aos CT05.1 a CT05.5: carrinho com 1 unidade do livro *Computing and Internet* (acessar `/computing-and-internet`, clicar em *Add to cart*, depois acessar `/cart`) e anotar Sub-Total, Shipping, Tax e Total.

#### CT05.1 — Código válido reduz o total do pedido
- **US:** US005 | **CE de origem:** CE001 | **RN de origem:** RN25, RN26, RN27, RN29
- **Classes/limites cobertos:** CV1, CV2, CV3; regra R4
- **Objetivo:** Verificar se um cupom ou gift card válido insere a linha de abatimento e recalcula o Total, inclusive com variação de caixa e espaços nas bordas.
- **Entradas:** Discount Code = `" 50off "` (equivalente a `50OFF`); Gift Cards = `GC-100-VALIDO`
- **Passos:**
  1. Com o carrinho da pré-condição em `/cart`, anotar os totais.
  2. Digitar ` 50off ` no campo "Enter your coupon here" e clicar em *Apply coupon*.
  3. Conferir o resumo de totais.
  4. Digitar `GC-100-VALIDO` no campo "Enter gift card code" e clicar em *Add gift card*.
  5. Conferir o resumo de totais.
- **Saída esperada:** Barra de notificação verde de sucesso; inserção da linha de desconto/gift card no resumo; Total recalculado como Sub-Total − Desconto/Crédito + Shipping + Tax; Sub-Total, Shipping e Tax inalterados.
- **Executável no site público?** Não — não há cupom nem código de gift card válido publicado no site público (os códigos `50OFF` e `GC-100-VALIDO` são exemplos do documento).

#### CT05.2 — Cupom inexistente
- **US:** US005 | **CE de origem:** CE002 | **RN de origem:** RN25, RN28, RN30
- **Classes/limites cobertos:** CV1, CI2; carrinho com 1 item (V.I.); regra R3
- **Objetivo:** Verificar se um cupom inexistente é recusado sem alterar valores nem itens do carrinho.
- **Entradas:** Discount Code = `INVALIDO123`
- **Passos:**
  1. Com o carrinho da pré-condição em `/cart`, anotar os totais.
  2. Digitar `INVALIDO123` em "Enter your coupon here".
  3. Clicar em *Apply coupon*.
- **Saída esperada:** Sub-Total, Shipping, Tax e Total inalterados; o livro permanece no carrinho com a mesma quantidade; mensagem "The coupon code you entered couldn't be applied to your order".
- **Executável no site público?** Sim

#### CT05.3 — Código de gift card inexistente
- **US:** US005 | **CE de origem:** CE002 | **RN de origem:** RN25, RN28, RN30
- **Classes/limites cobertos:** CV1, CI4; regra R3
- **Objetivo:** Verificar se um código de gift card inexistente é recusado sem alterar valores nem itens.
- **Entradas:** Gift Cards = `ABCDEFGH`
- **Passos:**
  1. Com o carrinho da pré-condição em `/cart`, anotar os totais.
  2. Digitar `ABCDEFGH` em "Enter gift card code".
  3. Clicar em *Add gift card*.
- **Saída esperada:** Sub-Total, Shipping, Tax e Total inalterados; o livro permanece no carrinho com a mesma quantidade; mensagem "The coupon code you entered couldn't be applied to your order".
- **Executável no site público?** Sim

#### CT05.4 — Cupom em branco
- **US:** US005 | **CE de origem:** CE003 | **RN de origem:** RN28, RN30
- **Classes/limites cobertos:** CI3 (vazio); comprimento útil = 0; regra R2
- **Objetivo:** Verificar se a submissão de cupom vazio é bloqueada.
- **Entradas:** Discount Code = (vazio)
- **Passos:**
  1. Com o carrinho da pré-condição em `/cart`, anotar os totais.
  2. Deixar "Enter your coupon here" vazio.
  3. Clicar em *Apply coupon*.
- **Saída esperada:** Resumo do pedido inalterado; mensagem "The coupon code you entered couldn't be applied to your order".
- **Executável no site público?** Sim

#### CT05.5 — Código de gift card apenas com espaços
- **US:** US005 | **CE de origem:** CE003 | **RN de origem:** RN26, RN27, RN28, RN30
- **Classes/limites cobertos:** CI5 (só espaços); comprimento útil = 0 após trim; regra R2
- **Objetivo:** Verificar se a submissão de gift card contendo apenas espaços é bloqueada.
- **Entradas:** Gift Cards = `"     "` (5 espaços)
- **Passos:**
  1. Com o carrinho da pré-condição em `/cart`, anotar os totais.
  2. Digitar 5 espaços em "Enter gift card code".
  3. Clicar em *Add gift card*.
- **Saída esperada:** Resumo do pedido inalterado; mensagem "The coupon code you entered couldn't be applied to your order".
- **Executável no site público?** Sim

#### CT05.6 — Carrinho vazio
- **US:** US005 | **CE de origem:** CE004 | **RN de origem:** RN31
- **Classes/limites cobertos:** CI1; 0 itens (V.I.-1); regra R1
- **Objetivo:** Verificar se os blocos de cupom e gift card ficam indisponíveis com o carrinho vazio.
- **Entradas:** carrinho com 0 itens
- **Passos:**
  1. Acessar `/cart`; se houver itens, marcar *Remove* em todos e clicar em *Update shopping cart* (ou usar uma nova sessão anônima).
  2. Com o carrinho vazio, acessar `https://demowebshop.tricentis.com/cart`.
- **Saída esperada:** Mensagem "Your Shopping Cart is empty!"; blocos Discount Code e Gift Cards ocultos, sem possibilidade de submeter códigos.
- **Executável no site público?** Sim

### US006 — Checkout

Pré-condição comum: carrinho com 1 unidade do livro *Computing and Internet* (`/computing-and-internet` → *Add to cart* → `/cart`).

Dados válidos de Billing Address: First name = `Maria`; Last name = `Souza`; Email = `vv+<timestamp>@teste.com`; Country = `Brazil`; City = `Fortaleza`; Address 1 = `Av. da Universidade, 2853`; Zip / postal code = `60020-181`; Phone number = `85999990000`.

#### CT06.1 — Checkout sem aceite dos termos
- **US:** US006 | **CE de origem:** CE004 | **RN de origem:** RN32
- **Classes/limites cobertos:** CI1; regra R1
- **Objetivo:** Verificar se o checkout é bloqueado quando o checkbox dos termos está desmarcado.
- **Entradas:** checkbox "I agree with the terms of service..." = desmarcado
- **Passos:**
  1. Com o carrinho da pré-condição, acessar `/cart`.
  2. Garantir que o checkbox "I agree with the terms of service and I adhere to them unconditionally" está desmarcado.
  3. Clicar em *Checkout*.
- **Saída esperada:** Permanece na rota `/cart`; abre janela modal com título "Terms of service" e mensagem "Please accept the terms of service before the next step.".
- **Executável no site público?** Sim

#### CT06.2 — Checkout como visitante (Checkout as Guest) com termos aceitos
- **US:** US006 | **CE de origem:** CE001 | **RN de origem:** RN32, RN33, RN34
- **Classes/limites cobertos:** CV1, CV2; regra R2
- **Objetivo:** Verificar se o visitante é levado a `/login` e, ao escolher Checkout as Guest, chega ao Passo 1 do `/onepagecheckout`.
- **Entradas:** sessão de visitante; checkbox dos termos = marcado
- **Passos:**
  1. Sem estar autenticado e com o carrinho da pré-condição, acessar `/cart`.
  2. Marcar o checkbox "I agree with the terms of service...".
  3. Clicar em *Checkout*.
  4. Verificar a página `/login` e as opções *Checkout as Guest*, *Register* e *Returning Customer*.
  5. Clicar em *Checkout as Guest*.
- **Saída esperada:** No passo 4, redirecionamento para `/login` com as três opções. No passo 5, redirecionamento para `/onepagecheckout`, com o Passo 1 (Billing Address) habilitado e a sequência de etapas Billing Address, Shipping Address, Shipping Method, Payment Method, Payment Information e Confirm Order.
- **Executável no site público?** Sim

#### CT06.3 — Checkout como cliente autenticado com termos aceitos
- **US:** US006 | **CE de origem:** CE002 | **RN de origem:** RN32, RN34
- **Classes/limites cobertos:** CV1, CV3; regra R3
- **Objetivo:** Verificar se o cliente autenticado vai direto para `/onepagecheckout` com o Billing pré-carregado.
- **Entradas:** nova conta: Gender Female, First name `Maria`, Last name `Souza`, Email `vv+<timestamp>@teste.com`, Password/Confirm `Senha123`; checkbox dos termos = marcado
- **Passos:**
  1. Acessar `/register`, cadastrar a conta com os dados acima e confirmar "Your registration completed".
  2. Acessar `/computing-and-internet` e clicar em *Add to cart*.
  3. Acessar `/cart` e marcar o checkbox "I agree with the terms of service...".
  4. Clicar em *Checkout*.
- **Saída esperada:** Redirecionamento direto para `/onepagecheckout` (sem passar por `/login`); Passo 1 (Billing Address) exibido com First name `Maria`, Last name `Souza` e Email da conta pré-carregados.
- **Executável no site público?** Sim

#### CT06.4 — Billing Address com dados válidos
- **US:** US006 | **CE de origem:** CE003 | **RN de origem:** RN34, RN35, RN36
- **Classes/limites cobertos:** CV4, CV5; regra R4
- **Objetivo:** Verificar se o preenchimento válido do Billing Address avança ao Passo 2 sem finalizar o pedido.
- **Entradas:** dados válidos de Billing Address
- **Passos:**
  1. Executar os passos 1 a 5 do CT06.2 (visitante em `/onepagecheckout`, Passo 1).
  2. Preencher First name, Last name, Email, Country (`Brazil`), City, Address 1, Zip / postal code e Phone number com os dados válidos.
  3. Clicar em *Continue* do bloco Billing Address.
- **Saída esperada:** Dados de cobrança salvos; Passo 1 colapsado e Passo 2 (Shipping Address) expandido; o pedido não é finalizado (sem redirecionamento para `/checkout/completed`).
- **Executável no site público?** Sim

#### CT06.5 — Billing Address com campos obrigatórios em branco
- **US:** US006 | **CE de origem:** CE005 | **RN de origem:** RN35
- **Classes/limites cobertos:** CI2; regra R5
- **Objetivo:** Verificar se a omissão dos campos obrigatórios retém o usuário no Passo 1 com as mensagens correspondentes.
- **Entradas:** todos os campos do Billing Address em branco; Country = "Select country"
- **Passos:**
  1. Executar os passos 1 a 5 do CT06.2.
  2. Manter todos os campos do Billing Address em branco.
  3. Clicar em *Continue* do bloco Billing Address.
- **Saída esperada:** Não avança para o Passo 2; mensagens em vermelho junto aos campos: "First name is required.", "Last name is required.", "Email is required.", "Country is required.", "City is required", "Street address is required", "Zip / postal code is required", "Phone is required".
- **Executável no site público?** Sim

#### CT06.6 — Billing Address com Email em formato inválido
- **US:** US006 | **CE de origem:** CE005 | **RN de origem:** RN35
- **Classes/limites cobertos:** CV4, CI3; regra R6
- **Objetivo:** Verificar se e-mail fora do formato padrão impede o avanço do Passo 1.
- **Entradas:** dados válidos de Billing Address, com Email = `usuario.com`
- **Passos:**
  1. Executar os passos 1 a 5 do CT06.2.
  2. Preencher todos os campos com os dados válidos, exceto Email = `usuario.com`.
  3. Clicar em *Continue* do bloco Billing Address.
- **Saída esperada:** Não avança para o Passo 2; mensagem "Wrong email" em vermelho junto ao campo Email.
- **Executável no site público?** Sim

---

## 8. Matriz de rastreabilidade

| CT | Título curto | US | CE | RN | Técnica de origem | Executável |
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
| CT01.12 | 254 caracteres (V.S.-1) | US001 | CE001 | RN02, RN05 | VL, CEF | Sim |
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
| CT03.9 | Qty -1 | US003 | CE003 | RN16 | CE, VL, CEF | Sim |
| CT03.10 | Qty 1.5 | US003 | CE003 | RN16 | CE, VL, CEF | Sim |
| CT03.11 | Qty vazia | US003 | CE003 | RN16 | CE, VL, CEF | Sim |
| CT03.12 | Gift card sem estoque | US003 | CE004 | RN16, RN17 | CE, CEF | Não |
| CT04.1 | Configuração padrão, Qty 1 | US004 | CE001 | RN19, RN20, RN22, RN24 | CE, VL, CEF | Sim |
| CT04.2 | Configuração alterada, Qty 2 | US004 | CE001 | RN19–RN22, RN24 | CE, VL, CEF | Sim |
| CT04.3 | Qty 0 | US004 | CE002 | RN22 | CE, VL, CEF | Sim |
| CT04.4 | Qty -1 | US004 | CE002 | RN22 | CE, VL, CEF | Sim |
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

### 8.1 Cobertura de cenários (CE) por CT

| US | CE | CTs |
|---|---|---|
| US001 | CE001 | CT01.1, CT01.11, CT01.12, CT01.13 (variações inválidas de limite: CT01.14, CT01.15, CT01.16) |
| US001 | CE002 | CT01.2 |
| US001 | CE003 | CT01.3 |
| US001 | CE004 | CT01.4 |
| US001 | CE005 | CT01.5 |
| US001 | CE006 | CT01.6 |
| US001 | CE007 | CT01.7 |
| US001 | CE008 | CT01.8 |
| US001 | CE009 | CT01.9 |
| US001 | CE010 | CT01.10 |
| US002 | CE001 | CT02.1, CT02.3, CT02.4 |
| US002 | CE002 | CT02.2 |
| US002 | CE003 | CT02.5, CT02.6 |
| US002 | CE004 | CT02.7, CT02.8, CT02.9, CT02.10 |
| US003 | CE001 | CT03.1, CT03.2 |
| US003 | CE002 | CT03.3, CT03.4, CT03.5, CT03.6, CT03.7 |
| US003 | CE003 | CT03.8, CT03.9, CT03.10, CT03.11 |
| US003 | CE004 | CT03.12 |
| US004 | CE001 | CT04.1, CT04.2 |
| US004 | CE002 | CT04.3, CT04.4, CT04.5, CT04.6, CT04.7 |
| US004 | CE003 | CT04.8 |
| US005 | CE001 | CT05.1 |
| US005 | CE002 | CT05.2, CT05.3 |
| US005 | CE003 | CT05.4, CT05.5 |
| US005 | CE004 | CT05.6 |
| US006 | CE001 | CT06.2 |
| US006 | CE002 | CT06.3 |
| US006 | CE003 | CT06.4 |
| US006 | CE004 | CT06.1 |
| US006 | CE005 | CT06.5, CT06.6 |

Total: 58 casos de teste (55 executáveis no site público e 3 não executáveis: CT03.12, CT04.8, CT05.1).
