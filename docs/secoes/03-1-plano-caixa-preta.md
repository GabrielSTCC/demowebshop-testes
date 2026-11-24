# 3. Relatório de Testes de Caixa Preta

## 3.1 Plano de Teste de Caixa Preta

### Objetivo e escopo

O plano cobre o teste funcional (caixa preta) das seis *user stories* especificadas na Parte 1 (US001 a US006) do Demo Web Shop. Os casos de teste foram derivados exclusivamente da especificação — cenários (CE), regras de negócio (RN) e critérios de aceite —, sem acesso ao código-fonte do sistema, o que caracteriza o teste de caixa preta (ISO/IEC/IEEE, 2022). Foram aplicadas três técnicas: particionamento em classes de equivalência, análise de valor limite e grafo causa-efeito com tabela de decisão (seção 3.2). No total, foram definidos **58 casos de teste (CT01.1 a CT06.6)**, executados de duas formas: manualmente no navegador (seções 3.5 e 3.6) e de forma automatizada com Selenium WebDriver (seções 3.7 e 3.8).

### Pessoas envolvidas e responsabilidades

Cada integrante é responsável pela *user story* que especificou na Parte 1: deriva os casos de teste, executa-os manualmente (Testador 1 nas Tabelas 7 e 11) e registra os incidentes encontrados. A execução automatizada (Testador 2) é feita pela suíte Selenium para todas as US. A coluna Testador 3 fica reservada a uma eventual reexecução. **[EDITÁVEL — distribuição sugerida.]**

| Integrante | Responsabilidade |
|---|---|
| Denise da Silva Santos | Derivação, execução manual e registro de incidentes da US001 |
| Naum Josafá Dieb da Silva | Derivação, execução manual e registro de incidentes da US002 |
| Raquel Santos Silva | Derivação, execução manual e registro de incidentes da US003 |
| Ana Lívia Nascimento Ramos | Derivação, execução manual e registro de incidentes da US004 |
| Gabriel Santos Teixeira | Derivação, execução manual e registro de incidentes da US005 e da US006; construção e execução da suíte automatizada |

### Funcionalidades atribuídas a cada pessoa

| Integrante | US | Funcionalidade | Casos de teste | Executáveis | Bloqueados |
|---|---|---|---|---|---|
| Denise da Silva Santos | US001 | Cadastrar nova conta de cliente | CT01.1 a CT01.16 (16) | 16 | 0 |
| Naum Josafá Dieb da Silva | US002 | Buscar produtos no catálogo | CT02.1 a CT02.10 (10) | 10 | 0 |
| Raquel Santos Silva | US003 | Adicionar gift card virtual ao carrinho | CT03.1 a CT03.12 (12) | 11 | 1 (CT03.12) |
| Ana Lívia Nascimento Ramos | US004 | Configurar e adicionar computador personalizado ao carrinho | CT04.1 a CT04.8 (8) | 7 | 1 (CT04.8) |
| Gabriel Santos Teixeira | US005 | Aplicar cupom de desconto ou código de gift card | CT05.1 a CT05.6 (6) | 5 | 1 (CT05.1) |
| Gabriel Santos Teixeira | US006 | Iniciar checkout com aceite dos termos e Billing Address | CT06.1 a CT06.6 (6) | 6 | 0 |
| **Total** | | | **58** | **55** | **3** |

### Equipamentos e softwares utilizados

Os itens estão detalhados na seção 2.1. Em resumo:

| Tipo | Item | Uso |
|---|---|---|
| Equipamento | Máquina M1 com Arch Linux (kernel 7.2.14) | Execução manual e automatizada |
| Navegador (manual) | Chromium (navegador embutido do Cursor) | Execução manual e captura das evidências |
| Navegador (automático) | Mozilla Firefox 159.0.1 (*headless*) | Execução automatizada |
| Automação | Node.js v24.22.1, selenium-webdriver 4.53.0, geckodriver (via Selenium Manager), Mocha 11.8.0 | Construção e execução da suíte |
| Sistema sob teste | https://demowebshop.tricentis.com | Ambiente público, sem servidor próprio |

### Cronograma aplicado

Todas as atividades ocorreram em **19/11/2026** (horário de Brasília, UTC-3).

| Atividade | Período |
|---|---|
| Derivação dos casos de teste (técnicas da seção 3.2) e matriz de rastreabilidade | 19/11/2026, até ~18:42 |
| Execução manual dos 55 CTs executáveis | 19/11/2026, ~18:43 a ~18:58 |
| Execução automatizada final da suíte (58 CTs: 55 executados e 3 pendentes) | 19/11/2026, iniciada às 18:55:48, duração de ~2 min |
| Análise das divergências, registro de incidentes e consolidação do relatório | 19/11/2026 |

### Local de realização dos testes

Os testes foram realizados **de forma remota**: a estação de testes acessou o sistema público pela internet. Não houve laboratório nem servidor de homologação, pois o sistema pertence a terceiros (Tricentis).

### Observações durante a realização das atividades

1. **Limitações do site público.** Três casos não puderam ser executados e foram registrados como **Bloqueados** (manual) ou **Pendentes** (automático):
   - **CT03.12** e **CT04.8** exigem um produto com **estoque zerado**. Todos os gift cards virtuais e o *Build your own computer* estão *In stock*, e zerar o estoque exige acesso administrativo.
   - **CT05.1** exige um **cupom ou código de gift card válido**. Não há código válido publicado no site; os exemplos da Parte 1 (`50OFF`, `GC-100-VALIDO`) são fictícios.
2. **Contas reais criadas no sistema.** Os casos de cadastro (CT01.1, CT01.7, CT01.11 a CT01.16, CT02.4 e CT06.3) criam contas reais no ambiente público. Para evitar colisões entre execuções, usou-se o padrão de e-mail único `vv+<timestamp>@teste.com` (por exemplo, `vv+20261119184325@teste.com` no CT01.1 manual). Na execução manual, a conta do CT01.1 foi reaproveitada no CT02.4.
3. **Cadeias longas.** As entradas de 254, 255, 256 e 999 caracteres foram geradas com `'a'.repeat(N)`: no console do navegador, na execução manual, e diretamente no código, na automática.
4. **Estado compartilhado.** Por ser público e compartilhado, o site mantém estado entre sessões (carrinho e endereços associados à conta). No CT06.3 manual, o endereço de um *guest checkout* anterior foi associado à conta nova; ele foi removido em `/customer/addresses` e o caso foi repetido. A própria exclusão gerou a página de erro `/errorpage.htm?aspxerrorpath=/customer/addressdelete/<id>`, embora o endereço tenha sido removido. Na suíte automatizada, cada arquivo de especificação abre uma instância nova do Firefox (perfil limpo) e, na US006, os *cookies* são apagados antes de cada teste para isolar o carrinho.
5. **Dependência de rede.** Como o sistema é remoto, a suíte usa esperas explícitas (até 10–15 s) e *timeout* de 60 s por teste. As respostas assíncronas (AJAX) do checkout exigiram ajuste na espera do script (ver seção 3.8, incidente SCR-01).
6. **Oráculo para requisito omisso.** A US002 não define o comportamento para termos com mais de 255 caracteres. O CT02.10 usou como oráculo mínimo a ausência de erro no servidor e registrou o comportamento observado.
