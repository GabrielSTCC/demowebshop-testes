import assert from "node:assert/strict";
import { criarDriver } from "../suporte/driver.js";
import { CartPage } from "../paginas/CartPage.js";

const NAO_APLICADO = "The coupon code you entered couldn't be applied to your order";

describe("US005 — Aplicar cupom de desconto ou código de gift card no carrinho", function () {
  let driver;
  let pagina;

  before(async function () {
    driver = await criarDriver();
    pagina = new CartPage(driver);
    await pagina.adicionarLivro();
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  beforeEach(async function () {
    await pagina.abrir();
  });

  async function verificarRecusa(aplicar, codigo, mensagemDoBloco) {
    const totaisAntes = await pagina.totais();
    const itensAntes = await pagina.itens();

    await aplicar(codigo);

    assert.equal(await mensagemDoBloco(), NAO_APLICADO);
    assert.deepEqual(await pagina.totais(), totaisAntes);
    assert.deepEqual(await pagina.itens(), itensAntes);
  }

  it.skip("CT05.1 - código válido reduz o total (não executável: não há cupom nem gift card válido publicado no site público)");

  it("CT05.2 - cupom inexistente", async function () {
    await verificarRecusa((c) => pagina.aplicarCupom(c), "INVALIDO123", () => pagina.mensagemCupom());
  });

  it("CT05.3 - código de gift card inexistente", async function () {
    await verificarRecusa((c) => pagina.aplicarGiftCard(c), "ABCDEFGH", () => pagina.mensagemGiftCard());
  });

  it("CT05.4 - cupom em branco", async function () {
    await verificarRecusa((c) => pagina.aplicarCupom(c), "", () => pagina.mensagemCupom());
  });

  it("CT05.5 - código de gift card apenas com espaços", async function () {
    await verificarRecusa((c) => pagina.aplicarGiftCard(c), "     ", () => pagina.mensagemGiftCard());
  });

  it("CT05.6 - carrinho vazio", async function () {
    await pagina.esvaziar();
    await pagina.abrir();

    assert.equal(await pagina.mensagemCarrinho(), "Your Shopping Cart is empty!");
    assert.equal(await pagina.blocosDeCodigoVisiveis(), false);
  });
});
