import { writeFile, mkdir } from "node:fs/promises";
import { Builder } from "selenium-webdriver";
import firefox from "selenium-webdriver/firefox.js";

const BASE_URL = process.env.BASE_URL || "https://demowebshop.tricentis.com";
const HEADED = process.env.HEADED === "1";
const PASTA_EVIDENCIAS = "evidencias/auto";

let driverAtual = null;

export function urlBase() {
  return BASE_URL;
}

export function emailUnico() {
  return `vv+${Date.now()}@teste.com`;
}

export async function criarDriver() {
  const options = new firefox.Options();
  if (!HEADED) {
    options.addArguments("-headless");
  }
  options.addArguments("--width=1366", "--height=900");

  driverAtual = await new Builder().forBrowser("firefox").setFirefoxOptions(options).build();
  return driverAtual;
}

// Hook global (carregado via .mocharc.cjs): evidência de todo teste executado, passando ou falhando.
export const mochaHooks = {
  async afterEach() {
    const id = this.currentTest?.title.match(/^(CT\d+\.\d+)/)?.[1];
    if (!id || !driverAtual) {
      return;
    }
    try {
      try {
        await driverAtual.switchTo().alert().accept();
      } catch {
        // sem alerta aberto
      }
      await mkdir(PASTA_EVIDENCIAS, { recursive: true });
      await writeFile(`${PASTA_EVIDENCIAS}/${id}.png`, await driverAtual.takeScreenshot(), "base64");
    } catch (erro) {
      console.warn(`Não foi possível salvar a evidência de ${id}: ${erro.message}`);
    }
  },
};
