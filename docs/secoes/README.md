# Seções da Parte 2 — ordem de colagem no Google Docs

Cole os arquivos no documento do trabalho (`docs/trabalho-original.txt`) **nesta ordem**, substituindo o template que começa em "ESSA PARTE SERÁ USADA NA SEGUNDA PARTE". A numeração de tabelas e figuras pressupõe essa ordem e continua a da Parte 1, que termina na Figura 5.

| Ordem | Arquivo | Seção no documento | Tabelas | Figuras |
|---|---|---|---|---|
| 0 | `00-correcoes-parte1.md` | Correções sugeridas à Parte 1 (ver nota abaixo) | Quadro A1 | — |
| 1 | `02-recursos.md` | 2. Recursos (2.1 Ambiente de testes, 2.2 Pessoas envolvidas, 2.3 Responsabilidades) | Tabelas 1 e 2 | — |
| 2 | `03-1-plano-caixa-preta.md` | 3. Relatório de Testes de Caixa Preta – 3.1 Plano de Teste | — | — |
| 3 | `03-2-a-3-4-tecnicas.md` | 3.2 Técnicas e casos de teste (inclui 3.2.1 Classe de Equivalência), 3.3 Valor limite, 3.4 Grafo causa-efeito | Quadro 1; Tabelas 3.1–3.6, 4.1–4.5, 5.1–5.6, 6.1–6.6 | Figuras 6–11 (Mermaid) |
| 4 | `03-5-registros-manuais.md` | 3.5 Registros dos Casos de Testes Manuais | Tabela 7 | Figuras 12–21 |
| 5 | `03-6-incidentes-manuais.md` | 3.6 Registro de Incidentes dos Testes Manuais | Tabelas 8.1–8.5 | Figuras 22–26 |
| 6 | `03-7-registros-automaticos.md` | 3.7 Registros dos Casos de Testes Automáticos | Tabela 11 | — |
| 7 | `03-8-incidentes-automaticos.md` | 3.8 Registro de Incidentes dos Testes Automáticos | Tabelas 12.1–12.7 | Figuras 27–38 |
| 8 | `03-9-finalizacao.md` | 3.9 Finalização (Relatório Resumo de Teste) | Relatório Resumo; Tabela 15 | — |
| 9 | `04-conclusoes.md` | 4. Conclusões (4.1 Resumo Geral; 4.2 Percepções individuais) | — | — |
| 10 | `05-referencias.md` | 5. Referências | — | — |

## Notas de colagem

- **Correções da Parte 1 (`00-correcoes-parte1.md`):** recomenda-se aplicar os itens A1 a A14 diretamente no texto da Parte 1 e colar o bloco B (regras contraditas pelos testes) como uma subseção ao final da Parte 1, antes de "2. Recursos". Se o professor preferir, o arquivo inteiro pode ir para um apêndice. A Parte 2 mantém a numeração original das RN, com os desambiguadores "RN07 (US001)" e "RN07 (US002)".
- **Numeração das seções:** o template repete números (por exemplo, "1.1 Técnica de Análise de Classe de Equivalência" dentro da 3.2, e "2. Conclusões" depois da seção 3). Aqui, adotou-se a sequência 2 → 3 → 4 (Conclusões) → 5 (Referências). A seção "Instruções Finais" do template é orientação do professor e não precisa ser preenchida.
- **Tabelas Markdown:** no Google Docs, use *Editar → Colar do Markdown* (ou ative "Ativar Markdown" em Ferramentas → Preferências) para converter as tabelas. As Tabelas 7 e 11 têm 9 colunas; considere usar orientação paisagem nessas páginas.
- **Imagens:** os caminhos `../../evidencias/...png` são relativos a esta pasta (`docs/secoes/`). No Google Docs, insira cada imagem manualmente (Inserir → Imagem → Fazer upload) a partir de `evidencias/manual/` ou `evidencias/auto/` e mantenha a legenda em itálico logo abaixo.
- **Grafos (Figuras 6–11):** estão em blocos Mermaid. Renderize-os em https://mermaid.live, exporte em PNG e insira como imagem.
- **Trechos marcados como editáveis:** a distribuição de pessoas por US (Tabelas 1, 2 e 7, e seção 3.1), o operador da suíte automatizada (seção 3.8) e as percepções individuais (seção 4.2, marcadas como **RASCUNHO**) devem ser revisados pela equipe antes da entrega. A coluna "Testador 3" das Tabelas 7 e 11 está como "A preencher".

## Fontes usadas

Todos os números e resultados vêm de: `docs/casos-de-teste.md`, `docs/execucao-manual.md`, `docs/execucao-automatica.md`, `evidencias/auto/resultado.txt`, `evidencias/manual/` e `evidencias/auto/` (capturas de tela) e o código em `tests/`.
