import { Page, expect } from '@playwright/test';

export class SimsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  readonly sel = {
    navSims: `//SPAN[normalize-space() = "SIMs"]`,

    // Filtro ICCID
    filtersButton:  `//SPAN[normalize-space() = "Filters"]`,
    filterIccid:    `//BUTTON[normalize-space() = "ICCID"]`,
    filterListMode: `//SPAN[normalize-space() = "List"]`,
    iccidTextarea:  `div.filter-content-options.ng-star-inserted>textarea.custom-textarea-input.iccids-new-lines.ng-pristine.ng-valid.ng-touched`,
    applyButton:    `//BUTTON[normalize-space() = "Apply"]`,

    // Filtro Status + Product Name
    filterSimsStatus:     `//BUTTON[normalize-space() = "ionicons-v5-m SIMs Status"]`,
    statusActive:         `//P[normalize-space() = "Active"]`,
    statusSuspended:      `//P[normalize-space() = "Suspended"]`,
    filterProductName:    `//BUTTON[normalize-space() = "Product Name"]`,
    productSearchInput:   `//INPUT[@placeholder='Search By Product Name']`,
    product20mbDataPool:  `//P[normalize-space() = "20MB Data Pool Zona 1 (02)"]`,
    product10mbDataPool:  `//P[normalize-space() = "10MB Data Pool Zona 2.5 (01)"]`,
    product120mbDataPool: `//P[normalize-space() = "120MB Data Pool Zona 1 (03)"]`,

    // Selección SIMs
    firstSimCheckbox: `//span[@class="mat-checkbox-inner-container mat-checkbox-inner-container-no-side-margin"]`,
    removeFilter:     `span.orion-badge.ng-star-inserted>span.orion-badge__close-icon`,

    // Acciones
    detailEyeIcon:  `//mat-icon[@data-mat-icon-name="detailEye"]`,
    provisionIcon:  `//mat-icon[@data-mat-icon-name="provition"]`,
    closeToast:     `//mat-icon[contains(.,"close")]`,

    // SIM Detail
    simDetailsTab: `//DIV[normalize-space() = "SIM details"]`,
    productTab:    `//SPAN[normalize-space() = "Product"]`,

    // Modal provisioning
    selectAccountLabel:  `//SPAN[normalize-space() = "Select an account"]`,
    accountSearchInput:  `INPUT[type='text'][placeholder='Select or type to search']`,
    muukTestOption:      `//DIV[normalize-space() = "Muuk Test"]`,
    selectProductLabel:  `//SPAN[normalize-space() = "Select the product to be assigned"]`,
    assignButton:        `//BUTTON[@type='submit'][normalize-space() = "Assign"]`,
    confirmText:         `//DIV[normalize-space() = "Please confirm the quantity of SIMs affected"]`,
    confirmButton:       `//BUTTON[@type='button'][normalize-space() = "Confirm"]`,
    processingToast:     `//DIV[normalize-space() = "Your request is being processed. You will be notified when it completes."] | //div[@id="toast-container"]//div`,

    // Productos en modal
    flexPlan10mb:  `//DIV[normalize-space() = "10MB Flex Plan Zona 1 (01) (1 meses)"]`,
    flexPlan100mb: `//DIV[normalize-space() = "100MB Flex Plan Zona 2.5 (02) (2 meses)"] | //DIV[normalize-space() = "10MB Flex Plan Zona 1 (01) (1 meses)"]`,
    dataPool10mb:  `//DIV[normalize-space() = "10MB Data Pool Zona 2.5 (01)"]`,
    fixedPlan3mb:  `//DIV[normalize-space() = "3MB Fixed Plan Zone 4"]`,
    payAsYouGo:    `//DIV[normalize-space() = "Pay As You Go Zone 1"]`,

    // Validaciones
    queuedPlanMsg: `//DIV[normalize-space() = "The product 10MB Flex Plan Zona 1 (01) (1 meses) will be established in this SIM the next month."]`,
  };

  async navigateTo() {
    await this.page.locator(this.sel.navSims).nth(1).click();
    await this.page.waitForTimeout(2_000);
  }

  async filterByIccid(iccid: string) {
    await this.page.click(this.sel.filtersButton);
    await this.page.click(this.sel.filterIccid);
    await this.page.click(this.sel.filterListMode);
    await this.page.fill(this.sel.iccidTextarea, iccid);
    await this.page.click(this.sel.applyButton);
    await this.page.waitForTimeout(2_000);
  }

  async filterByStatusAndDataPoolProducts(status: 'active' | 'suspended') {
    await this.page.click(this.sel.filtersButton);
    await this.page.click(this.sel.filterSimsStatus);
    await this.page.click(status === 'active' ? this.sel.statusActive : this.sel.statusSuspended);
    await this.page.click(this.sel.filterProductName);
    await this.page.fill(this.sel.productSearchInput, 'Data Pool');
    await this.page.waitForTimeout(500);
    await this.page.click(this.sel.product20mbDataPool);
    await this.page.click(this.sel.product10mbDataPool);
    await this.page.click(this.sel.product120mbDataPool);
    await this.page.click(this.sel.applyButton);
    await this.page.waitForTimeout(2_000);
  }

  async selectFirstSim() {
    await this.page.locator(this.sel.firstSimCheckbox).nth(1).click();
  }

  async selectAllSims() {
    await this.page.locator(this.sel.firstSimCheckbox).nth(0).click();
  }

  async removeFilter(times = 1) {
    for (let i = 0; i < times; i++) {
      await this.page.click(this.sel.removeFilter);
      await this.page.waitForTimeout(300);
    }
  }

  async openSimDetail() {
    await this.page.click(this.sel.detailEyeIcon);
    await this.page.waitForTimeout(500);
    await this.page.locator(this.sel.simDetailsTab).nth(1).click();
  }

  async goToProductTab() {
    await this.page.click(this.sel.productTab);
    await this.page.waitForTimeout(3_000);
  }

  async provision(productSelector: string) {
    await this.page.click(this.sel.provisionIcon);
    await this.page.waitForSelector(this.sel.selectAccountLabel);
    await this.page.click(this.sel.accountSearchInput);
    await this.page.locator(this.sel.muukTestOption).nth(3).click();
    await this.page.locator(this.sel.accountSearchInput).nth(1).click();
    await this.page.click(productSelector);
    await this.page.click(this.sel.assignButton);
    await this.page.waitForSelector(this.sel.confirmText);
    await this.page.click(this.sel.confirmButton);
    await this.page.waitForSelector(this.sel.processingToast, { timeout: 10_000 });
  }

  async waitForProvisioning(ms = 60_000) {
    await this.page.waitForTimeout(ms);
  }
}
