import { Page, expect } from '@playwright/test';
import { credentials, urls } from '../utils/testData';

export class LoginPage {
  constructor(private page: Page) {}

  private selectors = {
    signInDiv:     `//DIV[normalize-space() = "Sign In"]`,
    signInButton:  `//SPAN[normalize-space() = "SIGN IN"]`,
    usernameInput: `INPUT[id='username']`,
    passwordInput: `INPUT[id='password'][type='password']`,
    closeDialog:   `//button[@aria-label="Close dialog"]`,
  };

  async goto() {
    await this.page.goto(urls.home, { timeout: 20_000 });
  }

  async login(email = credentials.userEmail, password = credentials.userPassword) {
    await this.page.goto(urls.home, { timeout: 20_000 });
    await this.page.waitForSelector(this.selectors.signInDiv, { timeout: 30_000 });
    await this.page.fill(this.selectors.usernameInput, email);
    await this.page.fill(this.selectors.passwordInput, password);
    await this.page.click(this.selectors.signInButton);
    await this.page.waitForTimeout(5_000);
  }

  async loginWithStaging() {
    await this.login(credentials.stagingEmail, credentials.stagingPassword);
  }
}
