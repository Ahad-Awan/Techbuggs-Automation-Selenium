import { By, until } from "selenium-webdriver";

export default class RegistrationFormPage {
  constructor(driver) {
    this.driver = driver;
    this.DELAY = 1000;

    this.nameXpath = "//input[@aria-labelledby='i1 i4']";
    this.emailXpath = "//input[@aria-labelledby='i6 i9']";
    this.phoneXpath = "//input[@aria-labelledby='i11 i14']";
    this.consentXpath = "//label[@for='i24']";
    this.msgXpath = "//textarea[@aria-label='Your answer']";
    this.submitXpath = "//span[contains(text(),'Submit')]";
  }

  async waitForForm() {
    await this.driver.wait(
      until.elementLocated(By.xpath(this.nameXpath)),
      15000
    );
    await this.driver.sleep(this.DELAY);
  }

  async typeInto(xpath, text) {
    await this.driver.wait(until.elementLocated(By.xpath(xpath)), 10000);

    const el = await this.driver.findElement(By.xpath(xpath));

    await this.driver.wait(until.elementIsVisible(el), 10000);

    await this.driver.executeScript(
      "arguments[0].scrollIntoView({block:'center'})",
      el
    );

    await this.driver.sleep(500);

    try {
      await el.clear();
    } catch (error) {
      console.log("Could not clear element, continuing without clearing");
    }

    for (let i = 0; i < text.length; i++) {
      await el.sendKeys(text[i]);
      await this.driver.sleep(50);
    }

    await this.driver.sleep(this.DELAY);
  }

  async fill({ fullName, email, phone, message }) {
    try {
      await Promise.all([
        this.typeInto(this.nameXpath, fullName),
        this.driver.sleep(500),
      ]);

      await Promise.all([
        this.typeInto(this.emailXpath, email),
        this.driver.sleep(500),
      ]);

      await Promise.all([
        this.typeInto(this.phoneXpath, phone),
        this.driver.sleep(500),
      ]);

      await this.clickConsent();

      await Promise.all([
        this.typeInto(this.msgXpath, message),
        this.driver.sleep(500),
      ]);

      return Promise.resolve();
    } catch (error) {
      console.error("Error filling form:", error.message);
      throw error;
    }
  }

  async clickConsent() {
    try {
      const label = await this.driver.findElement(By.xpath(this.consentXpath));

      await this.driver.wait(until.elementIsVisible(label), 10000);

      await this.driver.executeScript(
        "arguments[0].scrollIntoView({block:'center'})",
        label
      );

      await this.driver.sleep(500);

      await label.click();

      await this.driver.sleep(this.DELAY);

      return Promise.resolve();
    } catch (error) {
      console.error("Error clicking consent checkbox:", error.message);
      throw error;
    }
  }

  async submit() {
    try {
      await this.driver.wait(
        until.elementLocated(By.xpath(this.submitXpath)),
        10000
      );

      const submit = await this.driver.findElement(By.xpath(this.submitXpath));

      await this.driver.wait(until.elementIsVisible(submit), 10000);

      const isDisplayed = await submit.isDisplayed();
      const isEnabled = await submit.isEnabled();

      const buttonText = await submit.getText();
      const tagName = await submit.getTagName();

      await this.driver.executeScript(
        "arguments[0].scrollIntoView({block:'center'})",
        submit
      );

      await this.driver.sleep(500);

      await submit.click();

      await this.driver.sleep(this.DELAY);

      return Promise.resolve();
    } catch (error) {
      console.error("Error in submit method:", error.message);
      throw error;
    }
  }
}
