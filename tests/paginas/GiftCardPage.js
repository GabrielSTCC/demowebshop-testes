import { By, until } from "selenium-webdriver";
import { PaginaBase } from "./PaginaBase.js";

export class GiftCardPage extends PaginaBase {
  async abrir() {
    await this.abrirRota("/5-virtual-gift-card");
    await this.driver.wait(until.elementLocated(By.id("add-to-cart-button-1")), 10000);
  }

  async preencher({ recipientName = "", recipientEmail = "", senderName = "", senderEmail = "", message = "", qty = "1" }) {
    await this.digitar("giftcard_1_RecipientName", recipientName);
    await this.digitar("giftcard_1_RecipientEmail", recipientEmail);
    await this.digitar("giftcard_1_SenderName", senderName);
    await this.digitar("giftcard_1_SenderEmail", senderEmail);
    await this.digitar("giftcard_1_Message", message);
    await this.digitar("addtocart_1_EnteredQuantity", qty);
  }

  async digitar(id, valor) {
    const campo = await this.driver.findElement(By.id(id));
    await campo.clear();
    if (valor) {
      await campo.sendKeys(valor);
    }
  }

  async adicionarAoCarrinho() {
    await this.driver.findElement(By.id("add-to-cart-button-1")).click();
  }
}
