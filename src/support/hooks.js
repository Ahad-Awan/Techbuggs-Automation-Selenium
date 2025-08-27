import {
  BeforeAll,
  AfterAll,
  Before,
  After,
  setDefaultTimeout,
} from "@cucumber/cucumber";
import { getDriver, quitDriver } from "./driver.js";

setDefaultTimeout(300 * 1000);

BeforeAll(async () => {
  const driver = await getDriver();
  await driver.manage().window().maximize();
});

Before(async function () {
  this.timeout = 60000;
});

After(async function () {
  // Clear cookies and local storage after each scenario
  try {
    const driver = await getDriver();
    await driver.manage().deleteAllCookies();
    await driver.executeScript("window.localStorage.clear();");
    await driver.executeScript("window.sessionStorage.clear();");
  } catch (error) {
    console.error("Error cleaning up after scenario:", error);
  }
});

AfterAll(async () => {
  await quitDriver();
});
