import assert from "node:assert/strict";
import { criarDriver, emailUnico } from "../suporte/driver.js";
import { RegisterPage } from "../paginas/RegisterPage.js";

const SUCESSO = "Your registration completed";

function dadosBase(extra = {}) {
  return {
    gender: "M",
    firstName: "Maria",
    lastName: "Souza",
    email: emailUnico(),
    password: "Senha123",
    confirm: "Senha123",
    ...extra,
  };
}

describe("US001 — Cadastrar nova conta de cliente", function () {
  let driver;
  let pagina;

  before(async function () {
    driver = await criarDriver();
    pagina = new RegisterPage(driver);
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  beforeEach(async function () {
    await pagina.sair();
    await pagina.abrir();
  });

  async function registrarComSucesso(dados) {
    await pagina.preencher(dados);
    await pagina.registrar();

    assert.equal(await pagina.erroServidor(), false, "erro interno do servidor (HTTP 500) em vez de concluir o cadastro");
    assert.equal(await pagina.resultado(), SUCESSO);
    const sessao = await pagina.contaLogada();
    assert.equal(sessao.logado, true);
    assert.equal(sessao.conta, dados.email);
  }

  async function registrarComErroNoCampo(dados, campo, mensagem) {
    await pagina.preencher(dados);
    await pagina.registrar();

    assert.equal(await pagina.mensagemCampo(campo), mensagem);
    assert.equal(await pagina.resultado(), "");
  }

  async function registrarComErroServidor(dados) {
    await pagina.preencher(dados);
    await pagina.registrar();

    assert.notEqual(await pagina.resultado(), SUCESSO, "cadastro foi concluído (esperado HTTP 500)");
    assert.equal(await pagina.erroServidor(), true, "página de erro do servidor (HTTP 500) não exibida");
  }

  it("CT01.1 - cadastro com dados válidos (V.I.+1)", async function () {
    await registrarComSucesso(dadosBase({ gender: "F", firstName: "Lu", lastName: "Sá", password: "Teste12", confirm: "Teste12" }));
  });

  it("CT01.2 - First name vazio", async function () {
    await registrarComErroNoCampo(dadosBase({ firstName: "" }), "FirstName", "First name is required.");
  });

  it("CT01.3 - Last name vazio", async function () {
    await registrarComErroNoCampo(dadosBase({ lastName: "" }), "LastName", "Last name is required.");
  });

  it("CT01.4 - Email vazio", async function () {
    await registrarComErroNoCampo(dadosBase({ email: "" }), "Email", "Email is required.");
  });

  it("CT01.5 - Password vazia", async function () {
    await registrarComErroNoCampo(dadosBase({ password: "" }), "Password", "Password is required.");
  });

  it("CT01.6 - Email em formato inválido", async function () {
    await registrarComErroNoCampo(dadosBase({ email: "joao@.com" }), "Email", "Wrong email");
  });

  it("CT01.7 - Email já cadastrado, informado em maiúsculas", async function () {
    const dados = dadosBase();
    await registrarComSucesso(dados);

    await pagina.sair();
    await pagina.abrir();
    await pagina.preencher(dadosBase({ email: dados.email.toUpperCase() }));
    await pagina.registrar();

    assert.ok((await pagina.errosResumo()).includes("The specified email already exists"));
    assert.equal(await pagina.resultado(), "");
  });

  it("CT01.8 - Password com 5 caracteres (V.I.-1)", async function () {
    await registrarComErroNoCampo(
      dadosBase({ password: "Abc12", confirm: "Abc12" }),
      "Password",
      "The password should have at least 6 characters.",
    );
  });

  it("CT01.9 - Confirm password diferente apenas na caixa", async function () {
    await registrarComErroNoCampo(
      dadosBase({ confirm: "senha123" }),
      "ConfirmPassword",
      "The password and confirmation password do not match.",
    );
  });

  it("CT01.10 - Confirm password vazio", async function () {
    await registrarComErroNoCampo(dadosBase({ confirm: "" }), "ConfirmPassword", "Password is required.");
  });

  it("CT01.11 - cadastro no limite inferior (V.I.), sem Gender", async function () {
    await registrarComSucesso(dadosBase({ gender: null, firstName: "A", lastName: "7", password: "abc123", confirm: "abc123" }));
  });

  it("CT01.12 - cadastro com 254 caracteres (V.S.-1)", async function () {
    const senha = "c".repeat(254);
    await registrarComSucesso(dadosBase({ firstName: "a".repeat(254), lastName: "b".repeat(254), password: senha, confirm: senha }));
  });

  it("CT01.13 - cadastro com 255 caracteres (V.S.)", async function () {
    const senha = "c".repeat(255);
    await registrarComSucesso(dadosBase({ firstName: "a".repeat(255), lastName: "b".repeat(255), password: senha, confirm: senha }));
  });

  it("CT01.14 - First name com 256 caracteres (V.S.+1) gera HTTP 500", async function () {
    await registrarComErroServidor(dadosBase({ firstName: "a".repeat(256) }));
  });

  it("CT01.15 - Last name com 999 caracteres gera HTTP 500", async function () {
    await registrarComErroServidor(dadosBase({ lastName: "b".repeat(999) }));
  });

  it("CT01.16 - Password com 256 caracteres (V.S.+1) gera HTTP 500", async function () {
    const senha = "c".repeat(256);
    await registrarComErroServidor(dadosBase({ password: senha, confirm: senha }));
  });
});
