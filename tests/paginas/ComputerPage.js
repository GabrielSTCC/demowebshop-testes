import { By, until } from "selenium-webdriver";
import { PaginaBase } from "./PaginaBase.js";

const PROCESSOR = "product_attribute_16_5_4";
const RAM = "product_attribute_16_6_5";
const HDD = "product_attribute_16_3_6";
const OS = "product_attribute_16_4_7";
const SOFTWARE = "product_attribute_16_8_8";

export class ComputerPage extends PaginaBase {
  async abrir() {
    await this.abrirRota("/build-your-own-computer");
    await this.driver.wait(until.elementLocated(By.id("add-to-cart-button-16")), 10000);
  }

  async opcaoSelecionada(nome) {
    const selecionadas = await this.driver.findElements(
      By.css(`select[name="${nome}"] option:checked, input[name="${nome}"]:checked`),
    );
    if (!selecionadas.length) {
      return "";
    }
    const el = selecionadas[0];
    if ((await el.getTagName()) === "option") {
      return (await el.getText()).trim();
    }
    const id = await el.getAttribute("id");
    return (await this.driver.findElement(By.css(`label[for="${id}"]`)).getText()).trim();
  }

  async atributosObrigatorios() {
    return {
      processor: await this.opcaoSelecionada(PROCESSOR),
      ram: await this.opcaoSelecionada(RAM),
      hdd: await this.opcaoSelecionada(HDD),
      os: await this.opcaoSelecionada(OS),
    };
  }

  async softwaresMarcados() {
    const marcados = await this.driver.findElements(By.css(`input[name="${SOFTWARE}"]:checked`));
    return marcados.length;
  }

  async desmarcarSoftwares() {
    for (const caixa of await this.driver.findElements(By.css(`input[name="${SOFTWARE}"]:checked`))) {
      await caixa.click();
    }
  }

  async selecionarPorRotulo(nome, rotulo) {
    const select = await this.driver.findElements(By.css(`select[name="${nome}"]`));
    if (select.length) {
      for (const opcao of await select[0].findElements(By.css("option"))) {
        if ((await opcao.getText()).includes(rotulo)) {
          await opcao.click();
          return;
        }
      }
      throw new Error(`Opção "${rotulo}" não encontrada em ${nome}`);
    }
    for (const input of await this.driver.findElements(By.css(`input[name="${nome}"]`))) {
      const id = await input.getAttribute("id");
      const texto = await this.driver.findElement(By.css(`label[for="${id}"]`)).getText();
      if (texto.includes(rotulo)) {
        if (!(await input.isSelected())) {
          await input.click();
        }
        return;
      }
    }
    throw new Error(`Opção "${rotulo}" não encontrada em ${nome}`);
  }

  async configurar({ ram, hdd, os, softwares = [] }) {
    if (ram) await this.selecionarPorRotulo(RAM, ram);
    if (hdd) await this.selecionarPorRotulo(HDD, hdd);
    if (os) await this.selecionarPorRotulo(OS, os);
    await this.desmarcarSoftwares();
    for (const software of softwares) {
      await this.selecionarPorRotulo(SOFTWARE, software);
    }
  }

  async disponibilidade() {
    return (await this.driver.findElement(By.css(".product-essential .stock .value")).getText()).trim();
  }

  async temFreteGratis() {
    return (await this.driver.findElements(By.css(".product-essential .free-shipping"))).length > 0;
  }

  async informarQuantidade(qty) {
    const campo = await this.driver.findElement(By.id("addtocart_16_EnteredQuantity"));
    await campo.clear();
    if (qty) {
      await campo.sendKeys(qty);
    }
  }

  async adicionarAoCarrinho() {
    await this.driver.findElement(By.id("add-to-cart-button-16")).click();
  }
}
