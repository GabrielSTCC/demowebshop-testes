import { By, until } from "selenium-webdriver";
import { PaginaBase } from "./PaginaBase.js";

export class SearchPage extends PaginaBase {
  async abrir() {
    await this.abrirRota("/");
    await this.driver.wait(until.elementLocated(By.id("small-searchterms")), 10000);
  }

  async buscar(termo) {
    const campo = await this.driver.findElement(By.id("small-searchterms"));
    if (termo) {
      await campo.click();
      await campo.clear();
      await campo.sendKeys(termo);
    }
    await this.driver.findElement(By.css(".search-box-button")).click();
  }

  async textoAlerta() {
    try {
      await this.driver.wait(until.alertIsPresent(), 3000);
    } catch {
      return "";
    }
    const alerta = await this.driver.switchTo().alert();
    const texto = await alerta.getText();
    await alerta.accept();
    return texto;
  }

  async temGrade() {
    return (await this.driver.findElements(By.css(".search-results .product-grid"))).length > 0;
  }

  async titulosProdutos() {
    const itens = await this.driver.findElements(By.css(".search-results .product-item .product-title a"));
    const textos = [];
    for (const item of itens) {
      textos.push((await item.getText()).trim());
    }
    return textos;
  }

  async mensagemResultado() {
    const itens = await this.driver.findElements(By.css(".search-results strong.result, .search-results strong.warning"));
    return itens.length ? (await itens[0].getText()).trim() : "";
  }

  async opcaoSelecionada(id) {
    const opcoes = await this.driver.findElements(By.css(`#${id} option:checked`));
    return opcoes.length ? (await opcoes[0].getText()).trim() : "";
  }

  async termoPesquisado() {
    const campos = await this.driver.findElements(By.id("Q"));
    return campos.length ? campos[0].getAttribute("value") : "";
  }
}
