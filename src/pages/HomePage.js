import { By, until } from "selenium-webdriver";

export default class HomePage {
  constructor(driver) {
    this.driver = driver;
    this.url = "https://techbuggs-website.vercel.app/";
    this.DELAY = 700;
  }

  async open() {
    await this.driver.get(this.url);
    await this.driver.sleep(this.DELAY);
  }

  async clickTraining() {
    const locator = By.xpath("//a[@href='/training-courses']");
    await this.driver.wait(until.elementLocated(locator), 10000);
    const el = await this.driver.findElement(locator);
    await this.driver.executeScript(
      "arguments[0].scrollIntoView({block:'center'})",
      el
    );
    await this.driver.sleep(this.DELAY);
    await el.click();
    await this.driver.sleep(this.DELAY);
  }
}
