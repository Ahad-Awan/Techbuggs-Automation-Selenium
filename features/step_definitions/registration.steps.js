import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "chai";
import { By, until } from "selenium-webdriver";
import { getDriver } from "../../src/support/driver.js";
import HomePage from "../../src/pages/HomePage.js";
import TrainingPage from "../../src/pages/TrainingPage.js";
import RegistrationFormPage from "../../src/pages/RegistrationFormPage.js";

setDefaultTimeout(60 * 1000);

let driver, home, training, form;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

Given("I am on the Techbuggs website", async function () {
  try {
    driver = await getDriver();
    home = new HomePage(driver);
    training = new TrainingPage(driver);
    form = new RegistrationFormPage(driver);
    await home.open();
    await delay(1000);
  } catch (error) {
    console.error("Error opening Techbuggs website:", error);
    throw error;
  }
});

When("I navigate to the Training page", async function () {
  try {
    await home.clickTraining();
    await delay(1000);
  } catch (error) {
    console.error("Error navigating to Training page:", error);
    throw error;
  }
});

When("I scroll down to the Register Now button", async function () {
  try {
    await training.scrollToRegisterNow();
    await delay(1000);
  } catch (error) {
    console.error("Error scrolling to Register Now button:", error);
    throw error;
  }
});

When("I click Register Now", async function () {
  try {
    await training.clickRegisterNow();
    await delay(1000);
  } catch (error) {
    console.error("Error clicking Register Now:", error);
    throw error;
  }
});

Then("the registration form opens", async function () {
  try {
    await form.waitForForm();
    await delay(1000);
  } catch (error) {
    console.error("Error waiting for registration form:", error);
    throw error;
  }
});

When("I fill the form with valid details", async function () {
  try {
    await form.fill({
      fullName: "Test User",
      email: "testuser@example.com",
      phone: "03001234567",
      message: "I want to join the training. Thanks.",
    });
    await delay(1000);
  } catch (error) {
    console.error("Error filling form:", error);
    throw error;
  }
});

When("I agree to the terms", async function () {
  try {
    await form.clickConsent();
    await delay(1000);
  } catch (error) {
    console.error("Error agreeing to terms:", error);
    throw error;
  }
});

When("I submit the form", async function () {
  try {
    await form.submit();
    await delay(1000);
  } catch (error) {
    console.error("Error submitting form:", error);
    throw error;
  }
});

Then("I should see a submission confirmation", async function () {
  try {
    const confirmationXpath =
      "//*[contains(text(),'response has been recorded') or contains(text(),'Thank you') or contains(text(),'submitted')]";
    await driver.wait(until.elementLocated(By.xpath(confirmationXpath)), 15000);
    const el = await driver.findElement(By.xpath(confirmationXpath));
    const text = await el.getText();
    expect(text).to.be.a("string");
    await delay(1000);
  } catch (error) {
    console.error("Error checking submission confirmation:", error);
    throw error;
  }
});
