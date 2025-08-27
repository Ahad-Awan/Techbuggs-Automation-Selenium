import { By, until } from "selenium-webdriver";

export default class TrainingPage {
  constructor(driver) {
    this.driver = driver;
    this.DELAY = 700;
    this.registerBtnXpath = "//button[text()='Register Now']";
  }

  async scrollToRegisterNow() {
    const locator = By.xpath(this.registerBtnXpath);
    await this.driver.wait(until.elementLocated(locator), 15000);
    const btn = await this.driver.findElement(locator);
    await this.driver.executeScript(
      "arguments[0].scrollIntoView({behavior:'smooth', block:'center'})",
      btn
    );
    await this.driver.sleep(this.DELAY);
  }

  async clickRegisterNow() {
    const locator = By.xpath(this.registerBtnXpath);
    const btn = await this.driver.findElement(locator);
    await btn.click();
    await this.driver.sleep(this.DELAY);

    const handles = await this.driver.getAllWindowHandles();
    if (handles.length > 1) {
      await this.driver.switchTo().window(handles[1]);
      await this.driver.sleep(this.DELAY);
    }
  }
}
