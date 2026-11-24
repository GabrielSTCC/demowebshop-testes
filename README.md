# demowebshop-testes

Testes de caixa preta automatizados (Selenium WebDriver + Firefox, Mocha) para o [Demo Web Shop](https://demowebshop.tricentis.com).

Os casos estão em `docs/casos-de-teste.md`. O relatório da execução automática está em `docs/execucao-automatica.md`. As seções coladas no Google Docs estão em `docs/secoes/`.

## Requisitos

- Node.js 20+ (testado com 24)
- Firefox instalado (o geckodriver é baixado automaticamente pelo Selenium Manager)
- Conexão com a internet (o sistema sob teste é o site público da Tricentis)

## Como clonar e rodar

```bash
git clone https://github.com/GabrielSTCC/demowebshop-testes.git
cd demowebshop-testes
npm install
npm test            # Firefox headless
npm run test:demo   # Firefox visível
```

Para gravar a saída local e comparar com a referência:

```bash
npx mocha 2>&1 | tee evidencias/auto/resultado-local.txt
```

Compare com `evidencias/auto/resultado.txt`.

- Cada teste executado salva uma captura em `evidencias/auto/<ID do CT>.png`.
- `BASE_URL` muda o endereço do sistema (padrão `https://demowebshop.tricentis.com`).

## Resultado de referência (19/11/2026)

Execução registrada em `evidencias/auto/resultado.txt`:

| Indicador | Valor |
|---|---|
| Passing | **46** |
| Failing | **9** |
| Pending (`it.skip`) | **3** (CT03.12, CT04.8, CT05.1) |

Os 9 casos que falharam na referência (se o Demo Web Shop não mudar) são:

- **US001:** CT01.12, CT01.13, CT01.14, CT01.16 (limites de tamanho no cadastro)
- **US002:** CT02.1, CT02.3, CT02.4 (paginação 8 ≠ 6), CT02.6 (busca só com espaços)
- **US004:** CT04.1 (HDD sem opção pré-selecionada)

Detalhes: `docs/execucao-automatica.md` e as seções 3.7–3.8 em `docs/secoes/`.

### O que pode variar na sua máquina

O SUT é um site público. Rede lenta, mudança no catálogo ou alteração no comportamento da loja podem mudar 1–2 casos. Se o sistema permanecer como em 19/11/2026, o resultado deve ficar **igual ou muito próximo** de 46 / 9 / 3.

## Estrutura

```
tests/
  suporte/driver.js   # criação do driver Firefox + hook global de evidências
  paginas/            # Page Objects (sem asserts)
  specs/              # us001..us006, um it() por caso de teste
docs/
  casos-de-teste.md
  execucao-manual.md
  execucao-automatica.md
  secoes/             # texto da Parte 2 do trabalho
  guia-equipe.pdf     # guia interno da equipe (não entra na entrega)
evidencias/
  auto/               # capturas e resultado.txt de referência
  manual/             # capturas da execução manual
```
