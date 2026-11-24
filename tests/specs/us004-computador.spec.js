import assert from "node:assert/strict";
import { criarDriver } from "../suporte/driver.js";
import { ComputerPage } from "../paginas/ComputerPage.js";
import { CartPage } from "../paginas/CartPage.js";

const SUCESSO = "The product has been added to your shopping cart";
const QTY_INVALIDA = "Quantity should be positive";

function acrescimo(rotulo) {
  return Number(rotulo.match(/\[\+([\d.]+)\]/)?.[1] || 0);
}

describe("US004 — Configurar e adicionar computador personalizado ao carrinho", function () {
  let driver;
  let pagina;

  before(async function () {
    driver = await criarDriver();
    pagina = new ComputerPage(driver);
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  beforeEach(async function () {
    await pagina.abrir();
  });

  async function verificarRecusaQty(qty) {
    const antes = await pagina.contadorCarrinho();
    await pagina.informarQuantidade(qty);
    await pagina.adicionarAoCarrinho();

    const mensagens = await pagina.notificacao();
    assert.ok(mensagens.includes(QTY_INVALIDA), `"${QTY_INVALIDA}" não exibida; obtido: ${JSON.stringify(mensagens)}`);
    assert.equal(await pagina.contadorCarrinho(), antes, "contador do carrinho alterado");
  }

  it("CT04.1 - configuração padrão, sem Software, Qty 1 (V.I.)", async function () {
    const antes = await pagina.contadorCarrinho();
    const atributos = await pagina.atributosObrigatorios();
    for (const [nome, valor] of Object.entries(atributos)) {
      assert.notEqual(valor, "", `atributo obrigatório ${nome.toUpperCase()} sem opção pré-selecionada`);
    }
    assert.equal(await pagina.disponibilidade(), "In stock");
    assert.equal(await pagina.temFreteGratis(), true);

    await pagina.desmarcarSoftwares();
    await pagina.informarQuantidade("1");
    await pagina.adicionarAoCarrinho();

    assert.deepEqual(await pagina.notificacao(), [SUCESSO]);
    assert.equal(await pagina.contadorCarrinho(), antes + 1);

    const carrinho = new CartPage(driver);
    await carrinho.abrir();
    const item = (await carrinho.itens()).find((i) => i.nome === "Build your own computer");
    assert.ok(item, "computador não está no carrinho");
    for (const valor of Object.values(atributos)) {
      assert.ok(item.atributos.includes(valor.replace(/\s*\[.*\]/, "")), `"${valor}" ausente em: ${item.atributos}`);
    }
  });

  it("CT04.2 - configuração alterada com Software e Qty 2 (V.I.+1)", async function () {
    const antes = await pagina.contadorCarrinho();
    const processor = (await pagina.atributosObrigatorios()).processor;
    await pagina.configurar({
      ram: "8GB",
      hdd: "400 GB",
      os: "Windows 10",
      softwares: ["Microsoft Office", "Acrobat Reader", "Total Commander"],
    });
    await pagina.informarQuantidade("2");
    await pagina.adicionarAoCarrinho();

    assert.deepEqual(await pagina.notificacao(), [SUCESSO]);
    assert.equal(await pagina.contadorCarrinho(), antes + 2);

    const unitarioEsperado = 1200 + acrescimo(processor) + 60 + 100 + 60 + 50 + 10 + 5;
    const carrinho = new CartPage(driver);
    await carrinho.abrir();
    const item = (await carrinho.itens()).find((i) => i.atributos.includes("Windows 10"));
    assert.ok(item, "computador configurado não está no carrinho");
    for (const opcao of ["8GB", "400 GB", "Windows 10", "Microsoft Office", "Acrobat Reader", "Total Commander"]) {
      assert.ok(item.atributos.includes(opcao), `"${opcao}" ausente em: ${item.atributos}`);
    }
    assert.equal(item.quantidade, "2");
    assert.equal(item.precoUnitario, unitarioEsperado.toFixed(2));
    assert.equal(item.subtotal, (2 * unitarioEsperado).toFixed(2));
    assert.match((await carrinho.totais()).Shipping, /^0\.00/, "frete grátis não respeitado");
  });

  it("CT04.3 - Qty igual a 0 (V.I.-1)", async function () {
    await verificarRecusaQty("0");
  });

  it("CT04.4 - Qty negativa", async function () {
    await verificarRecusaQty("-1");
  });

  it("CT04.5 - Qty decimal", async function () {
    await verificarRecusaQty("1.5");
  });

  it("CT04.6 - Qty não numérica", async function () {
    await verificarRecusaQty("abc");
  });

  it("CT04.7 - Qty vazia", async function () {
    await verificarRecusaQty("");
  });

  it.skip("CT04.8 - computador sem estoque (não executável: produto está In stock e não há como zerar o estoque sem acesso administrativo)");
});
