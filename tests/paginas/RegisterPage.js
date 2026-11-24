import { By, until } from "selenium-webdriver";
import { PaginaBase } from "./PaginaBase.js";

export class RegisterPage extends PaginaBase {
  async abrir() {
    await this.abrirRota("/register");
    await this.driver.wait(until.elementLocated(By.id("register-button")), 10000);
  }

  async preencher({ gender, firstName = "", lastName = "", email = "", password = "", confirm = "" }) {
    if (gender === "M") {
      await this.driver.findElement(By.id("gender-male")).click();
    } else if (gender === "F") {
      await this.driver.findElement(By.id("gender-female")).click();
    }
    await this.digitar("FirstName", firstName);
    await this.digitar("LastName", lastName);
    await this.digitar("Email", email);
    await this.digitar("Password", password);
    await this.digitar("ConfirmPassword", confirm);
  }

  async digitar(id, valor) {
    const campo = await this.driver.findElement(By.id(id));
    await campo.clear();
    if (valor) {
      await campo.sendKeys(valor);
    }
  }

  async registrar() {
    await this.driver.findElement(By.id("register-button")).click();
  }

  async mensagemCampo(id) {
    const spans = await this.driver.findElements(By.css(`span[data-valmsg-for="${id}"]`));
    return spans.length ? (await spans[0].getText()).trim() : "";
  }

  async resultado() {
    const itens = await this.driver.findElements(By.css(".registration-result-page .result"));
    return itens.length ? (await itens[0].getText()).trim() : "";
  }

  async errosResumo() {
    const itens = await this.driver.findElements(By.css(".validation-summary-errors li"));
    const textos = [];
    for (const item of itens) {
      textos.push((await item.getText()).trim());
    }
    return textos;
  }

  async contaLogada() {
    const contas = await this.driver.findElements(By.css(".header-links a.account"));
    const sair = await this.driver.findElements(By.css(".header-links a.ico-logout"));
    return { conta: contas.length ? await contas[0].getText() : "", logado: sair.length > 0 };
  }
}
