# 2. Recursos

## 2.1 Ambiente de testes

O sistema sob teste é o **Demo Web Shop** (https://demowebshop.tricentis.com), loja pública mantida pela Tricentis sobre a plataforma nopCommerce (Tricentis, s.d.; nopCommerce, s.d.). Por ser um sistema de terceiros hospedado publicamente, **não foi necessário nem possível provisionar servidor próprio**: todos os testes foram executados contra o ambiente público, por meio da internet. Os recursos utilizados estão listados a seguir, com a finalidade e o nível de uso de cada um.

**Máquina M1 — estação de testes**

- **(M1) Sistema operacional Arch Linux (kernel 7.2.14-arch1-1).** Finalidade: hospedar o navegador da execução manual e a suíte automatizada. Nível de uso: execução manual e automatizada.
- **(M1) Navegador Chromium**, embutido no editor Cursor (Chromium/Electron). Finalidade: executar os casos de teste manualmente e capturar as evidências em `evidencias/manual/`. Nível de uso: execução manual dos 55 CTs executáveis.
- **(M1) Mozilla Firefox 159.0.1**, em modo *headless*. Finalidade: navegador controlado pelo Selenium na execução automatizada. Nível de uso: execução automatizada (o modo visível pode ser ativado com `npm run test:demo`).
- **(M1) Node.js v24.22.1.** Finalidade: ambiente de execução JavaScript da suíte automatizada. Nível de uso: construção e execução dos testes automáticos.
- **(M1) selenium-webdriver 4.53.0.** Finalidade: biblioteca de automação do navegador (W3C WebDriver). Nível de uso: construção e execução dos testes automáticos.
- **(M1) geckodriver**, obtido automaticamente pelo Selenium Manager. Finalidade: ponte entre o Selenium e o Firefox, sem instalação manual. Nível de uso: execução automatizada.
- **(M1) Mocha 11.8.0.** Finalidade: executor de testes; organiza os casos em `describe`/`it`, controla o *timeout* (60 s por teste) e gera o relatório de console. Nível de uso: execução automatizada.
- **(M1) Módulo `node:assert/strict`** (nativo do Node.js). Finalidade: verificar o resultado esperado de cada caso de teste. Nível de uso: construção dos testes automáticos.
- **(M1) Conexão com a internet.** Finalidade: acessar o sistema público. Nível de uso: todas as execuções. Sem conexão estável, as esperas explícitas da suíte podem expirar.

**Recursos externos e de apoio**

- **Sistema sob teste:** https://demowebshop.tricentis.com. Finalidade: objeto dos testes. Nível de uso: todas as atividades. Não há acesso administrativo, o que limita alguns cenários (ver seção 3.1).
- **Console do navegador (F12).** Finalidade: gerar cadeias longas com `'a'.repeat(N)` para os testes de valor limite (254, 255, 256 e 999 caracteres). Nível de uso: execução manual.
- **Repositório do projeto** (`demowebshop-testes`), com os casos de teste (`docs/casos-de-teste.md`), os Page Objects (`tests/paginas/`), as especificações (`tests/specs/`) e as evidências (`evidencias/`). Finalidade: versionar e compartilhar os artefatos. Nível de uso: todas as atividades.
- **Google Docs.** Finalidade: consolidar o relatório. Nível de uso: documentação.

## 2.2 Pessoas envolvidas

A distribuição de funções abaixo segue a divisão por *user story* adotada pela equipe. **[EDITÁVEL — a equipe deve confirmar a distribuição e o ambiente de cada integrante.]**

**Tabela 1: Pessoas envolvidas no projeto Demo Web Shop**

| Nome | Função no Projeto | Ambiente |
|---|---|---|
| Denise da Silva Santos (554038) | Analista de requisitos e testadora — US001 (Cadastro de cliente) | M1 |
| Naum Josafá Dieb da Silva (500183) | Analista de requisitos e testador — US002 (Busca de produtos) | M1 |
| Raquel Santos Silva (567100) | Analista de requisitos e testadora — US003 (Gift card virtual) | M1 |
| Ana Lívia Nascimento Ramos (540384) | Analista de requisitos e testadora — US004 (Computador personalizado) | M1 |
| Gabriel Santos Teixeira (515128) | Analista de requisitos e testador — US005 (Cupom/gift card) e US006 (Checkout); responsável pela suíte automatizada (Selenium) | M1 |

## 2.3 Responsabilidades

Todas as atividades de teste da segunda parte (derivação dos casos, execução manual, execução automatizada e consolidação do relatório) ocorreram em **19/11/2026**. A especificação das *user stories* pertence à Parte 1 e é citada apenas como atividade de origem. **[EDITÁVEL — ajustar se a equipe tiver distribuído as tarefas em outras datas.]**

**Tabela 2: Responsabilidades das pessoas envolvidas no projeto Demo Web Shop**

| Nome | Atividades | Cronograma |
|---|---|---|
| Denise da Silva Santos | Especificar US001 (Parte 1) | Parte 1 |
| | Preparar testes CT01.1 a CT01.16 (classes de equivalência, valor limite e grafo causa-efeito) | 19/11/2026 |
| | Testes manuais CT01.1 a CT01.16 | 19/11/2026 |
| | Acompanhar os testes automáticos CT01.1 a CT01.16 e registrar os incidentes INC-01 e INC-02 | 19/11/2026 |
| Naum Josafá Dieb da Silva | Especificar US002 (Parte 1) | Parte 1 |
| | Preparar testes CT02.1 a CT02.10 | 19/11/2026 |
| | Testes manuais CT02.1 a CT02.10 | 19/11/2026 |
| | Acompanhar os testes automáticos CT02.1 a CT02.10 e registrar os incidentes INC-03 e INC-04 | 19/11/2026 |
| Raquel Santos Silva | Especificar US003 (Parte 1) | Parte 1 |
| | Preparar testes CT03.1 a CT03.12 | 19/11/2026 |
| | Testes manuais CT03.1 a CT03.11 (CT03.12 bloqueado) | 19/11/2026 |
| | Acompanhar os testes automáticos CT03.1 a CT03.11 | 19/11/2026 |
| Ana Lívia Nascimento Ramos | Especificar US004 (Parte 1) | Parte 1 |
| | Preparar testes CT04.1 a CT04.8 | 19/11/2026 |
| | Testes manuais CT04.1 a CT04.7 (CT04.8 bloqueado) | 19/11/2026 |
| | Acompanhar os testes automáticos CT04.1 a CT04.7 e registrar o incidente INC-05 | 19/11/2026 |
| Gabriel Santos Teixeira | Especificar US005 e US006 (Parte 1) | Parte 1 |
| | Preparar testes CT05.1 a CT05.6 e CT06.1 a CT06.6 | 19/11/2026 |
| | Testes manuais CT05.2 a CT05.6 e CT06.1 a CT06.6 (CT05.1 bloqueado) | 19/11/2026 |
| | Construir a suíte automatizada (Page Objects e specs US001 a US006) | 19/11/2026 |
| | Testes automáticos CT01.1 a CT06.6 (58 casos: 55 executados e 3 pendentes) | 19/11/2026 |
| | Consolidar o Relatório Resumo de Teste | 19/11/2026 |
