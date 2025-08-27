import { Builder } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

let driver = null;

export async function getDriver() {
  if (!driver) {
    const options = new chrome.Options();
    
    options.addArguments('--disable-logging');
    options.addArguments('--disable-dev-shm-usage');
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-gpu');
    options.addArguments('--disable-web-security');
    options.addArguments('--disable-features=VizDisplayCompositor');
    options.addArguments('--disable-extensions');
    options.addArguments('--disable-plugins');
    options.addArguments('--disable-images');
    options.addArguments('--disable-javascript-harmony-shipping');
    options.addArguments('--disable-background-timer-throttling');
    options.addArguments('--disable-backgrounding-occluded-windows');
    options.addArguments('--disable-renderer-backgrounding');
    options.addArguments('--disable-features=TranslateUI');
    options.addArguments('--disable-ipc-flooding-protection');
    options.addArguments('--disable-default-apps');
    options.addArguments('--disable-sync');
    options.addArguments('--disable-translate');
    options.addArguments('--disable-component-update');
    options.addArguments('--disable-client-side-phishing-detection');
    

    const prefs = new chrome.Options();
    prefs.setLoggingPrefs({
      'browser': 'OFF',
      'driver': 'OFF',
      'performance': 'OFF'
    });

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();
      
    await driver.manage().window().maximize();

    await driver.manage().setTimeouts({
      implicit: 10000,
      pageLoad: 60000,
      script: 60000,
    });
  }
  return driver;
}

export async function quitDriver() {
  if (driver) {
    try {
      await driver.quit();
    } catch (error) {
      console.error("Error quitting driver:", error);
    } finally {
      driver = null;
    }
  }
}
