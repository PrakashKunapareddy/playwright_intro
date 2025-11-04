import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/loginPage';
import { chromium } from 'playwright';
import { World } from '../support/world';

let loginPage: LoginPage;

Given('launch the browser', async function (this: World) {
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  loginPage = new LoginPage(this.page);
});

Given('navigate to the login page', { timeout: 30000 }, async () => {
  await loginPage.goto();
});

Given('enter username {string} and password {string}', { timeout: 30000 }, async (username: string, password: string) => {
  console.log(`Entered username: "${username}", password: "${password}"`);
  await loginPage.enterUsername(username);
  await loginPage.enterPassword(password);
});

When('click the sign in button', { timeout: 30000 }, async () => {
  await loginPage.clickSignIn();
});

Then('should validate {string}', { timeout: 30000 }, async function (this: World, expected: string) {
  await loginPage.validateLogin(expected);
  await this.browser?.close();
});
