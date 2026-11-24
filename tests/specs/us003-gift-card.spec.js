import assert from "node:assert/strict";
import { criarDriver } from "../suporte/driver.js";
import { GiftCardPage } from "../paginas/GiftCardPage.js";
import { CartPage } from "../paginas/CartPage.js";

const SUCESSO = "The product has been added to your shopping cart";
const QTY_INVALIDA = "Quantity should be positive";

const VALIDOS = {
  recipientName: "Ana Lívia",
  recipientEmail: "destinatario@teste.com",
  senderName: "Gabriel",
  senderEmail: "remetente@teste.com",
  message: "Feliz aniversário!",
  qty: "1",
};

describe("US003 — Adicionar gift card virtual ao carrinho", function () {
  let driver;
  let pagina;

  before(async function () {
    driver = await criarDriver();
    pagina = new GiftCardPage(driver);
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  beforeEach(async function () {
    await pagina.abrir();
  });

  async function adicionar(dados) {
    const antes = await pagina.contadorCarrinho();
    await pagina.preencher({ ...VALIDOS, ...dados });
    await pagina.adicionarAoCarrinho();
    return { antes, mensagens: await pagina.notificacao() };
  }

  async function verificarRecusa(dados, ...esperadas) {
    const { antes, mensagens } = await adicionar(dados);

    for (const esperada of esperadas) {
      assert.ok(mensagens.includes(esperada), `"${esperada}" não exibida; obtido: ${JSON.stringify(mensagens)}`);
    }
    assert.equal(await pagina.contadorCarrinho(), antes, "contador do carrinho alterado");
  }

  it("CT03.1 - gift card com todos os dados válidos e Message preenchida (V.I.)", async function () {
    const { antes, mensagens } = await adicionar({});

    assert.deepEqual(mensagens, [SUCESSO]);
    assert.equal(await pagina.contadorCarrinho(), antes + 1);

    const carrinho = new CartPage(driver);
    await carrinho.abrir();
    const item = (await carrinho.itens()).find((i) => i.nome === "$5 Virtual Gift Card");
    assert.ok(item, "gift card não está no carrinho");
    for (const dado of [VALIDOS.recipientName, VALIDOS.recipientEmail, VALIDOS.senderName, VALIDOS.senderEmail]) {
      assert.ok(item.atributos.includes(dado), `"${dado}" ausente em: ${item.atributos}`);
    }
  });

  it("CT03.2 - gift card com Message vazia e Qty 2 (V.I.+1)", async function () {
    const { antes, mensagens } = await adicionar({ message: "", qty: "2" });

    assert.deepEqual(mensagens, [SUCESSO]);
    assert.equal(await pagina.contadorCarrinho(), antes + 2);
  });

  it("CT03.3 - Recipient's Name vazio", async function () {
    await verificarRecusa({ recipientName: "" }, "Enter valid recipient name");
  });

  it("CT03.4 - Recipient's Email em formato inválido", async function () {
    await verificarRecusa({ recipientEmail: "destinatario.com" }, "Enter valid recipient email");
  });

  it("CT03.5 - Your Name vazio", async function () {
    await verificarRecusa({ senderName: "" }, "Enter valid sender name");
  });

  it("CT03.6 - Your Email em formato inválido", async function () {
    await verificarRecusa({ senderEmail: "remetente@" }, "Enter valid sender email");
  });

  it("CT03.7 - os quatro campos obrigatórios vazios", async function () {
    await verificarRecusa(
      { recipientName: "", recipientEmail: "", senderName: "", senderEmail: "", message: "" },
      "Enter valid recipient name",
      "Enter valid recipient email",
      "Enter valid sender name",
      "Enter valid sender email",
    );
  });

  it("CT03.8 - Qty igual a 0 (V.I.-1)", async function () {
    await verificarRecusa({ qty: "0" }, QTY_INVALIDA);
  });

  it("CT03.9 - Qty negativa", async function () {
    await verificarRecusa({ qty: "-1" }, QTY_INVALIDA);
  });

  it("CT03.10 - Qty decimal", async function () {
    await verificarRecusa({ qty: "1.5" }, QTY_INVALIDA);
  });

  it("CT03.11 - Qty vazia", async function () {
    await verificarRecusa({ qty: "" }, QTY_INVALIDA);
  });

  it.skip("CT03.12 - gift card sem estoque (não executável: não há gift card virtual com estoque zerado no site público)");
});
