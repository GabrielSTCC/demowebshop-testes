import { By, until } from "selenium-webdriver";
import { PaginaBase } from "./PaginaBase.js";

export class CartPage extends PaginaBase {
  async adicionarLivro() {
    await this.abrirRota("/computing-and-internet");
    await this.driver.wait(until.elementLocated(By.id("add-to-cart-button-13")), 10000);
    await this.driver.findElement(By.id("add-to-cart-button-13")).click();
    await this.notificacao();
  }

  async abrir() {
    await this.abrirRota("/cart");
    await this.driver.wait(until.elementLocated(By.css(".order-summary-content")), 10000);
  }

  async esvaziar() {
    await this.abrir();
    const caixas = await this.driver.findElements(By.css('input[name="removefromcart"]'));
    if (!caixas.length) {
      return;
    }
    for (const caixa of caixas) {
      await caixa.click();
    }
    await this.driver.findElement(By.css('input[name="updatecart"]')).click();
    await this.driver.wait(until.elementLocated(By.css(".order-summary-content")), 10000);
  }

  async itens() {
    const linhas = await this.driver.findElements(By.css(".cart-item-row"));
    const itens = [];
    for (const linha of linhas) {
      const atributos = await linha.findElements(By.css(".attributes"));
      itens.push({
        nome: (await linha.findElement(By.css(".product-name")).getText()).trim(),
        atributos: atributos.length ? (await atributos[0].getText()).trim() : "",
        precoUnitario: (await linha.findElement(By.css(".product-unit-price")).getText()).trim(),
        quantidade: await linha.findElement(By.css("input.qty-input")).getAttribute("value"),
        subtotal: (await linha.findElement(By.css(".product-subtotal")).getText()).trim(),
      });
    }
    return itens;
  }

  async totais() {
    const linhas = await this.driver.findElements(By.css("table.cart-total tr"));
    const totais = {};
    for (const linha of linhas) {
      const rotulo = (await linha.findElement(By.css(".cart-total-left")).getText()).replace(":", "").trim();
      totais[rotulo] = (await linha.findElement(By.css(".cart-total-right")).getText()).trim();
    }
    return totais;
  }

  async aplicarCupom(codigo) {
    await this.digitarEEnviar("input.discount-coupon-code", codigo, 'input[name="applydiscountcouponcode"]');
  }

  async aplicarGiftCard(codigo) {
    await this.digitarEEnviar("input.gift-card-coupon-code", codigo, 'input[name="applygiftcardcouponcode"]');
  }

  async digitarEEnviar(seletorCampo, codigo, seletorBotao) {
    const campo = await this.driver.findElement(By.css(seletorCampo));
    await campo.clear();
    if (codigo) {
      await campo.sendKeys(codigo);
    }
    await this.driver.findElement(By.css(seletorBotao)).click();
    await this.driver.wait(until.elementLocated(By.css(".order-summary-content")), 10000);
  }

  async mensagemCupom() {
    return this.mensagemDoBloco(".coupon-box");
  }

  async mensagemGiftCard() {
    return this.mensagemDoBloco(".giftcard-box");
  }

  async mensagemDoBloco(bloco) {
    const mensagens = await this.driver.findElements(By.css(`${bloco} .message`));
    return mensagens.length ? (await mensagens[0].getText()).trim() : "";
  }

  async blocosDeCodigoVisiveis() {
    const blocos = await this.driver.findElements(By.css(".coupon-box, .giftcard-box"));
    for (const bloco of blocos) {
      if (await bloco.isDisplayed()) {
        return true;
      }
    }
    return false;
  }

  async mensagemCarrinho() {
    return (await this.driver.findElement(By.css(".order-summary-content")).getText()).trim();
  }

  async aceitarTermos(marcar = true) {
    const caixa = await this.driver.findElement(By.id("termsofservice"));
    if ((await caixa.isSelected()) !== marcar) {
      await caixa.click();
    }
  }

  async checkout() {
    await this.driver.findElement(By.id("checkout")).click();
  }

  async modalTermos() {
    const caixa = await this.driver.wait(until.elementLocated(By.id("terms-of-service-warning-box")), 5000);
    await this.driver.wait(until.elementIsVisible(caixa), 5000);
    const dialogo = await caixa.findElement(By.xpath("ancestor::div[contains(@class,'ui-dialog')]"));
    return {
      titulo: (await dialogo.findElement(By.css(".ui-dialog-title")).getText()).trim(),
      mensagem: (await caixa.getText()).trim(),
    };
  }
}
