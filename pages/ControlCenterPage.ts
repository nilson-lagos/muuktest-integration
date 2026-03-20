import { Page, expect } from '@playwright/test';
import { SimsPage } from './SimsPage';

export class ControlCenterPage extends SimsPage {
  constructor(page: Page) {
    super(page);
  }

  private ccSel = {
    resetSimIcon:  `//mat-icon[@data-mat-icon-name="cancel-location"]`,
    purgeResult:   `//H2[normalize-space() = "Purge result"]`,
    closeButton:   `//BUTTON[@type='button'][normalize-space() = "Close"]`,
    processingAlert: `//DIV[@role='alert'][normalize-space() = "Your request is being processed. You will be notified when it completes."]`,
    confirmText:   `//DIV[normalize-space() = "Please confirm the quantity of SIMs affected"]`,
    confirmButton: `//BUTTON[@type='button'][normalize-space() = "Confirm"]`,
  };

  async resetSim() {
    await this.page.click(this.ccSel.resetSimIcon);
    await this.page.waitForSelector(this.ccSel.confirmText);
    await this.page.click(this.ccSel.confirmButton);
    await this.page.waitForSelector(this.ccSel.processingAlert, { timeout: 10_000 });
    await this.page.waitForSelector(this.ccSel.purgeResult, { timeout: 30_000 });
  }

  async closePurgeModal() {
    await this.page.click(this.ccSel.closeButton);
  }

  async provisionProduct(productSelector: string) {
    await this.provision(productSelector);
  }
}
