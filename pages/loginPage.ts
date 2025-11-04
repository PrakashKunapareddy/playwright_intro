import { Page } from 'playwright';
import assert from 'assert';
import { constXpaths} from '../XPaths/Xpaths.cnst'
export class LoginPage {
  constructor(private page: Page) {}

  flag = true;

  async goto() {
    const response = await this.page.goto(constXpaths.SouthWire_URL,{
      waitUntil: 'domcontentloaded',
    });

    await this.page.waitForSelector(constXpaths.Username, {
      timeout: 20000,
    });
  }

  async enterUsername(username: string) {
    if(username == "NA"){
      username = ""
      this.flag = false
    }
    const userInput = this.page.locator(constXpaths.Username);
    await userInput.isVisible();
    if (username.trim()) {
      await userInput.fill(username);
      const continueBtn = this.page.locator(constXpaths.ContinueButton);
      if (await continueBtn.isVisible()) {
        await continueBtn.click();
      }
      const invalidCred = this.page.locator(constXpaths.invalidUsername);
      console.log(await invalidCred.isVisible());
      if(await invalidCred.isVisible()){
        this.flag = false;
      }

    }
  }

  async enterPassword(password: string) {
    if(this.flag){
      if(password == "NA"){
        password = ""
        this.flag = false
      }
    const pwInput = this.page.locator(constXpaths.Password);
    await pwInput.isVisible();
    await pwInput.click();
    if (password.trim()) {
      await pwInput.fill(password);
    }
    const invalidCred = this.page.locator(constXpaths.invalidPassword);
      if(await invalidCred.isVisible()){
        this.flag = false;
      }
  }
  }

  async clickSignIn() {
    if(this.flag){
    const signInBtn = this.page.locator(constXpaths.signInButton);
    await signInBtn.waitFor({ timeout: 10000 });
    await signInBtn.click();
  }
  }

  async validateLogin(expected: string) {
    const invalidUN = this.page.locator(constXpaths.invalidUsername);
    const invalidPW = this.page.locator(constXpaths.invalidPassword);
    if(await invalidUN.isVisible()){
      const invalidUNText = await invalidUN.textContent();
        assert(
          invalidUNText?.trim() == expected,
          `Expected "${expected}", but got "${invalidUNText}"`
        );  
    }
    else if(await invalidPW.isVisible()){
      const invalidPWText = await invalidPW.textContent();
        assert(
          invalidPWText == expected,
          `Expected "${expected}", but got "${invalidPWText}"`
        ); 
    }
    else{
      await this.page.waitForLoadState('load');
      const url = this.page.url();
      assert(
        url.includes(expected),
        `Expected URL to contain "${expected}", but got "${url}"`
      );
    }    
  }
}


