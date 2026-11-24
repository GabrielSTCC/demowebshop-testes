import assert from "node:assert/strict";
import { criarDriver, emailUnico } from "../suporte/driver.js";
import { SearchPage } from "../paginas/SearchPage.js";
import { RegisterPage } from "../paginas/RegisterPage.js";

const ALERTA_VAZIO = "Please enter some search keyword";
const SEM_RESULTADO = "No products were found that matched your criteria.";

describe("US002 — Buscar produtos no catálogo", function () {
  let driver;
  let pagina;

  before(async function () {
    driver = await criarDriver();
    pagina = new SearchPage(driver);
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  beforeEach(async function () {
    await pagina.abrir();
  });

  async function verificarGrade(termo, esperados) {
    assert.match(await pagina.urlAtual(), /\/search\?q=/);
    assert.equal(await pagina.temGrade(), true);
    const titulos = await pagina.titulosProdutos();
    assert.ok(titulos.length > 0, "nenhum produto listado");
    for (const titulo of titulos) {
      assert.ok(titulo.toLowerCase().includes(termo.toLowerCase()), `"${titulo}" não contém "${termo}"`);
    }
    for (const esperado of esperados) {
      assert.ok(titulos.includes(esperado), `"${esperado}" não listado`);
    }
    assert.equal(await pagina.opcaoSelecionada("products-viewmode"), "Grid");
    assert.equal(await pagina.opcaoSelecionada("products-orderby"), "Position");
    assert.ok(titulos.length <= 6, `${titulos.length} itens na página (máximo 6)`);
    assert.equal(await pagina.opcaoSelecionada("products-pagesize"), "6", "paginação diferente de 6 por página");
  }

  async function verificarSemResultado() {
    assert.equal(await pagina.erroServidor(), false, "erro no servidor");
    assert.equal(await pagina.temGrade(), false);
    assert.equal(await pagina.mensagemResultado(), SEM_RESULTADO);
  }

  it("CT02.1 - busca válida por 'computer' como visitante", async function () {
    await pagina.buscar("computer");

    assert.match(await pagina.urlAtual(), /\/search\?q=computer/);
    await verificarGrade("computer", ["Build your own computer"]);
  });

  it("CT02.2 - termo com 2 caracteres (V.I.-1)", async function () {
    await pagina.buscar("ab");

    assert.equal(await pagina.temGrade(), false);
    assert.equal(await pagina.mensagemResultado(), "Search term minimum length is 3 characters");
  });

  it("CT02.3 - termo com 3 caracteres (V.I.)", async function () {
    await pagina.buscar("com");

    await verificarGrade("com", ["Computing and Internet", "Build your own computer"]);
  });

  it("CT02.4 - termo '  COMP  ' com espaços e maiúsculas, autenticado (V.I.+1)", async function () {
    const cadastro = new RegisterPage(driver);
    await cadastro.abrir();
    await cadastro.preencher({ gender: "F", firstName: "Lu", lastName: "Sá", email: emailUnico(), password: "Teste12", confirm: "Teste12" });
    await cadastro.registrar();
    assert.equal((await cadastro.contaLogada()).logado, true);

    await pagina.abrir();
    await pagina.buscar("  COMP  ");

    await verificarGrade("comp", ["Build your own computer", "Computing and Internet"]);
  });

  it("CT02.5 - campo de busca vazio", async function () {
    await pagina.buscar("");

    assert.equal(await pagina.textoAlerta(), ALERTA_VAZIO);
    assert.doesNotMatch(await pagina.urlAtual(), /\/search/);
  });

  it("CT02.6 - campo de busca apenas com espaços", async function () {
    await pagina.buscar("     ");

    assert.equal(await pagina.textoAlerta(), ALERTA_VAZIO);
    assert.doesNotMatch(await pagina.urlAtual(), /\/search/);
  });

  it("CT02.7 - termo válido sem correspondência", async function () {
    await pagina.buscar("xyz999");

    assert.match(await pagina.urlAtual(), /\/search/);
    await verificarSemResultado();
  });

  it("CT02.8 - termo com 254 caracteres (V.S.-1)", async function () {
    await pagina.buscar("x".repeat(254));

    await verificarSemResultado();
  });

  it("CT02.9 - termo com 255 caracteres (V.S.)", async function () {
    await pagina.buscar("x".repeat(255));

    await verificarSemResultado();
    assert.equal((await pagina.termoPesquisado()).length, 255, "termo truncado");
  });

  it("CT02.10 - termo com 256 caracteres (V.S.+1), oráculo mínimo", async function () {
    await pagina.buscar("x".repeat(256));

    assert.equal(await pagina.erroServidor(), false, "erro no servidor");
    assert.equal(await pagina.temGrade(), false);
    console.log(`      comportamento observado (CT02.10): "${await pagina.mensagemResultado()}"`);
  });
});
