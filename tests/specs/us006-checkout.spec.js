import assert from "node:assert/strict";
import { criarDriver, emailUnico } from "../suporte/driver.js";
import { CartPage } from "../paginas/CartPage.js";
import { CheckoutPage } from "../paginas/CheckoutPage.js";
import { RegisterPage } from "../paginas/RegisterPage.js";

const ETAPAS = ["Billing address", "Shipping address", "Shipping method", "Payment method", "Payment information", "Confirm order"];

function billingValido(extra = {}) {
  return {
    firstName: "Maria",
    lastName: "Souza",
    email: emailUnico(),
    country: "Brazil",
    city: "Fortaleza",
    address1: "Av. da Universidade, 2853",
    zip: "60020-181",
    phone: "85999990000",
    ...extra,
  };
}

describe("US006 — Iniciar checkout com aceite dos Termos de Serviço e Billing Address", function () {
  let driver;
  let carrinho;
  let checkout;

  before(async function () {
    driver = await criarDriver();
    carrinho = new CartPage(driver);
    checkout = new CheckoutPage(driver);
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  async function prepararCarrinho() {
    await carrinho.adicionarLivro();
    await carrinho.abrir();
  }

  async function chegarAoBillingComoVisitante() {
    await prepararCarrinho();
    await carrinho.aceitarTermos();
    await carrinho.checkout();
    await checkout.checkoutComoVisitante();
  }

  beforeEach(async function () {
    await carrinho.novaSessao();
  });

  it("CT06.1 - checkout sem aceite dos termos", async function () {
    await prepararCarrinho();
    await carrinho.aceitarTermos(false);
    await carrinho.checkout();

    const modal = await carrinho.modalTermos();
    assert.equal(modal.titulo, "Terms of service");
    assert.equal(modal.mensagem, "Please accept the terms of service before the next step.");
    assert.match(await carrinho.urlAtual(), /\/cart$/);
  });

  it("CT06.2 - checkout como visitante (Checkout as Guest) com termos aceitos", async function () {
    await prepararCarrinho();
    await carrinho.aceitarTermos();
    await carrinho.checkout();

    assert.match(await checkout.urlAtual(), /\/login/);
    const opcoes = await checkout.opcoesLogin();
    for (const opcao of ["Checkout as Guest", "Register", "Returning Customer"]) {
      assert.ok(opcoes.includes(opcao), `opção "${opcao}" ausente; obtido: ${JSON.stringify(opcoes)}`);
    }

    await checkout.checkoutComoVisitante();
    assert.match(await checkout.urlAtual(), /\/onepagecheckout/);
    assert.equal(await checkout.passoVisivel("checkout-step-billing"), true);
    assert.deepEqual((await checkout.etapas()).map((e) => e.toLowerCase()), ETAPAS.map((e) => e.toLowerCase()));
  });

  it("CT06.3 - checkout como cliente autenticado com termos aceitos", async function () {
    const email = emailUnico();
    const cadastro = new RegisterPage(driver);
    await cadastro.abrir();
    await cadastro.preencher({ gender: "F", firstName: "Maria", lastName: "Souza", email, password: "Senha123", confirm: "Senha123" });
    await cadastro.registrar();
    assert.equal(await cadastro.resultado(), "Your registration completed");

    await prepararCarrinho();
    await carrinho.aceitarTermos();
    await carrinho.checkout();

    await checkout.aguardarBilling();
    assert.doesNotMatch(await checkout.urlAtual(), /\/login/);
    assert.equal(await checkout.valorCampo("firstName"), "Maria");
    assert.equal(await checkout.valorCampo("lastName"), "Souza");
    assert.equal(await checkout.valorCampo("email"), email);
  });

  it("CT06.4 - Billing Address com dados válidos", async function () {
    await chegarAoBillingComoVisitante();
    await checkout.preencherBilling(billingValido());
    await checkout.continuarBilling();

    await checkout.aguardarShipping();
    assert.equal(await checkout.passoVisivel("checkout-step-billing"), false);
    assert.doesNotMatch(await checkout.urlAtual(), /\/checkout\/completed/);
  });

  it("CT06.5 - Billing Address com campos obrigatórios em branco", async function () {
    await chegarAoBillingComoVisitante();
    await checkout.preencherBilling({});
    await checkout.continuarBilling();
    const alerta = await checkout.aguardarRespostaBilling();

    assert.deepEqual(
      await checkout.mensagensBilling(),
      [
      "First name is required.",
      "Last name is required.",
      "Email is required.",
      "Country is required.",
      "City is required",
      "Street address is required",
        "Zip / postal code is required",
        "Phone is required",
      ],
      `mensagens não exibidas junto aos campos; alerta exibido: ${JSON.stringify(alerta)}`,
    );
    assert.equal(await checkout.passoVisivel("checkout-step-billing"), true);
    assert.equal(await checkout.passoVisivel("checkout-step-shipping"), false);
  });

  it("CT06.6 - Billing Address com Email em formato inválido", async function () {
    await chegarAoBillingComoVisitante();
    await checkout.preencherBilling(billingValido({ email: "usuario.com" }));
    await checkout.continuarBilling();
    const alerta = await checkout.aguardarRespostaBilling();

    assert.deepEqual(
      await checkout.mensagensBilling(),
      ["Wrong email"],
      `mensagem não exibida junto ao campo; alerta exibido: ${JSON.stringify(alerta)}`,
    );
    assert.equal(await checkout.passoVisivel("checkout-step-billing"), true);
    assert.equal(await checkout.passoVisivel("checkout-step-shipping"), false);
  });
});
