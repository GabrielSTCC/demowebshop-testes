import { By, until } from "selenium-webdriver";
import { urlBase } from "../suporte/driver.js";

export class PaginaBase {
  constructor(driver) {
    this.driver = driver;
  }

  async abrirRota(rota) {
    await this.driver.get(urlBase() + rota);
  }

  async sair() {
    await this.abrirRota("/logout");
  }

  async novaSessao() {
    await this.abrirRota("/");
    await this.driver.manage().deleteAllCookies();
  }

  async erroServidor() {
    const titulo = await this.titulo();
    const texto = await this.textoPagina();
    return /error/i.test(titulo) || /internal error occurred|server error|runtime error/i.test(texto);
  }

  async contadorCarrinho() {
    const texto = await this.driver.findElement(By.css(".header-links .cart-qty")).getText();
    return Number(texto.replace(/\D/g, ""));
  }

  async notificacao() {
    const barra = await this.driver.wait(until.elementLocated(By.css("#bar-notification")), 10000);
    await this.driver.wait(until.elementIsVisible(barra), 10000);
    const linhas = await barra.findElements(By.css("p.content"));
    const textos = [];
    for (const linha of linhas) {
      textos.push((await linha.getText()).trim());
    }
    return textos;
  }

  async textoPagina() {
    return this.driver.findElement(By.css("body")).getText();
  }

  async titulo() {
    return this.driver.getTitle();
  }

  async urlAtual() {
    return this.driver.getCurrentUrl();
  }
}
