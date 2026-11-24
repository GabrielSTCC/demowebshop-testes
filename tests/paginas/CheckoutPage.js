import { By, until } from "selenium-webdriver";
import { PaginaBase } from "./PaginaBase.js";

const CAMPOS = {
  firstName: "BillingNewAddress_FirstName",
  lastName: "BillingNewAddress_LastName",
  email: "BillingNewAddress_Email",
  city: "BillingNewAddress_City",
  address1: "BillingNewAddress_Address1",
  zip: "BillingNewAddress_ZipPostalCode",
  phone: "BillingNewAddress_PhoneNumber",
};

export class CheckoutPage extends PaginaBase {
  async opcoesLogin() {
    await this.driver.wait(until.elementLocated(By.css(".checkout-as-guest-button")), 10000);
    const titulos = await this.driver.findElements(By.css(".login-page .title strong"));
    const textos = [];
    for (const titulo of titulos) {
      textos.push((await titulo.getText()).trim());
    }
    const botoes = await this.driver.findElements(By.css(".login-page input.button-1"));
    for (const botao of botoes) {
      textos.push((await botao.getAttribute("value")).trim());
    }
    return textos;
  }

  async checkoutComoVisitante() {
    await this.driver.findElement(By.css(".checkout-as-guest-button")).click();
    await this.aguardarBilling();
  }

  async aguardarBilling() {
    await this.driver.wait(until.urlContains("/onepagecheckout"), 10000);
    const passo = await this.driver.wait(until.elementLocated(By.id("checkout-step-billing")), 10000);
    await this.driver.wait(until.elementIsVisible(passo), 10000);
  }

  async etapas() {
    const titulos = await this.driver.findElements(By.css("#checkout-steps .step-title h2"));
    const textos = [];
    for (const titulo of titulos) {
      textos.push((await titulo.getText()).trim());
    }
    return textos;
  }

  async passoVisivel(id) {
    const passos = await this.driver.findElements(By.id(id));
    return passos.length > 0 && passos[0].isDisplayed();
  }

  async valorCampo(chave) {
    return this.driver.findElement(By.id(CAMPOS[chave])).getAttribute("value");
  }

  async preencherBilling(dados) {
    for (const [chave, id] of Object.entries(CAMPOS)) {
      const campo = await this.driver.findElement(By.id(id));
      await campo.clear();
      if (dados[chave]) {
        await campo.sendKeys(dados[chave]);
      }
    }
    const pais = await this.driver.findElement(By.id("BillingNewAddress_CountryId"));
    await pais.findElement(By.xpath(`option[normalize-space()="${dados.country || "Select country"}"]`)).click();
  }

  async continuarBilling() {
    await this.driver.findElement(By.css("#billing-buttons-container .new-address-next-step-button")).click();
  }

  async aguardarShipping() {
    const passo = await this.driver.wait(until.elementLocated(By.id("checkout-step-shipping")), 10000);
    await this.driver.wait(until.elementIsVisible(passo), 15000);
  }

  // A validação do Billing volta por AJAX: aguarda mensagens nos campos, um alerta ou o Passo 2.
  async aguardarRespostaBilling() {
    let alerta = "";
    await this.driver
      .wait(async () => {
        try {
          const caixa = await this.driver.switchTo().alert();
          alerta = await caixa.getText();
          await caixa.accept();
          return true;
        } catch {
          // sem alerta
        }
        try {
          return (await this.mensagensBilling()).length > 0 || (await this.passoVisivel("checkout-step-shipping"));
        } catch {
          return false;
        }
      }, 15000)
      .catch(() => {});
    return alerta;
  }

  async mensagensBilling() {
    const spans = await this.driver.findElements(By.css("#checkout-step-billing span.field-validation-error"));
    const textos = [];
    for (const span of spans) {
      const texto = (await span.getText()).trim();
      if (texto) {
        textos.push(texto);
      }
    }
    return textos;
  }
}
