import { Page, expect } from '@playwright/test';

export class OrionEventsPage {
  constructor(private page: Page) {}

  private selectors = {
    // Navegación
    navOrionEvents: `//a[@href="/orionEvents"]`,

    // Date range
    dateRangeBox: `//div[@class="date-range-box"]`,
    firstOfMonth: `//mat-label[normalize-space()='Start time']/ancestor::div[contains(@class,'start')]  //button[.//div[normalize-space()='1']]`,
    today: `//mat-label[normalize-space()='Start time']/ancestor::div[contains(@class,'start')] //button[.//div[normalize-space()='12']]`,

    // Filtros
    filtersButton: `//SPAN[normalize-space() = "Filters"]`,
    applyButton: `//BUTTON[normalize-space() = "Apply"]`,

    // Filtros específicos
    filterAccountName: `//BUTTON[normalize-space() = "Account name"]`,
    filterEventType: `//BUTTON[normalize-space() = "Event type"]`,
    filterUserEmail: `//BUTTON[normalize-space() = "at User email"]`,
    filterIccid: `//BUTTON[normalize-space() = "ICCID"]`,

    // Opciones de filtro
    optionListMode: `//SPAN[normalize-space() = "List"]`,
    iccidTextarea: `div.filter-content-options.ng-star-inserted>textarea.custom-textarea-input.iccids-new-lines.ng-pristine.ng-valid.ng-touched`,

    // Tabla de resultados - headers
    colClientName: `//DIV[normalize-space() = "Client Name"]`,
    colEventType:  `//DIV[normalize-space() = "Event type"]`,
    colUsername:   `//DIV[normalize-space() = "Username"]`,
    colDate:       `//DIV[contains(text(), "Date")]`,
    colDescription:`//DIV[normalize-space() = "Description"]`,

    // Tabla de resultados - celdas (índices 1-5, el 0 es el header)
    cell1: `MAT-CELL[role='cell']`,  // index 1
    cell2: `MAT-CELL[role='cell']`,  // index 2
    cell3: `MAT-CELL[role='cell']`,  // index 3
    cell4: `MAT-CELL[role='cell']`,  // index 4
    cell5: `MAT-CELL[role='cell']`,  // index 5

    // Resultados sim_policies
    spanMuukTest:          `//SPAN[normalize-space() = "Muuk Test"]`,
    spanLimitConfiguration:`//SPAN[normalize-space() = "Limit Configuration"]`,
    spanUserEmail:         `//SPAN[normalize-space() = "antonio.lozano@muuklabs.com"]`,

    // Policy icon
    policyIcon: `//mat-icon[@data-mat-icon-name="limitPurple"]`,
    modifyPoliciesTitle: `//H1[normalize-space() = "Modify Policies"]`,
    applyPoliciesButton: `//SPAN[normalize-space() = "Apply"]`,

    // SIMs nav (usado en sim_policies para volver)
    navSims: `//SPAN[normalize-space() = "SIMs"]`,

    // SIM checkbox (primer SIM)
    firstSimCheckbox: `//span[@class="mat-checkbox-inner-container mat-checkbox-inner-container-no-side-margin"]`,
  };

  async navigateTo() {
    await this.page.click(this.selectors.navOrionEvents);
    await this.page.waitForTimeout(3_000);
  }

  async setDateRangeCurrentMonth() {
    await this.page.click(this.selectors.dateRangeBox);
    await this.page.click(this.selectors.firstOfMonth);
    await this.page.click(this.selectors.today);
    await this.page.waitForTimeout(1_000);
    await this.page.click('body', { position: { x: 0, y: 0 } });
  }

  async openFilters() {
    await this.page.click(this.selectors.filtersButton);
  }

  async applyFilter() {
    await this.page.click(this.selectors.applyButton);
  }

  async filterByAccountName(accountName = 'Muuk Test') {
    await this.openFilters();
    await this.page.click(this.selectors.filterAccountName);
    await this.page.click(`//P[normalize-space() = "${accountName}"]`);
    await this.applyFilter();
  }

  async filterByEventType(eventType = 'Sim Activation') {
    await this.openFilters();
    await this.page.click(this.selectors.filterEventType);
    await this.page.click(`//P[normalize-space() = "${eventType}"]`);
    await this.applyFilter();
  }

  async filterByUserEmail(email: string) {
    await this.openFilters();
    await this.page.click(this.selectors.filterUserEmail);
    await this.page.locator(`//P[normalize-space() = "${email}"]`).nth(1).click();
    await this.applyFilter();
  }

  async filterByIccid(iccid: string) {
    await this.openFilters();
    await this.page.click(this.selectors.filterIccid);
    await this.page.click(this.selectors.optionListMode);
    await this.page.fill(this.selectors.iccidTextarea, iccid);
    await this.applyFilter();
  }

  async assertTableColumnsVisible() {
    const cells = this.page.locator(`MAT-CELL[role='cell']`);
    await expect(cells.nth(1)).toBeVisible({ timeout: 15_000 });
    await expect(cells.nth(2)).toBeVisible({ timeout: 15_000 });
    await expect(cells.nth(3)).toBeVisible({ timeout: 15_000 });
    await expect(cells.nth(4)).toBeVisible({ timeout: 15_000 });
    await expect(cells.nth(5)).toBeVisible({ timeout: 15_000 });
  }

  async assertTableHeadersVisible() {
    await expect(this.page.locator(this.selectors.colClientName)).toBeVisible({ timeout: 15_000 });
    await expect(this.page.locator(this.selectors.colEventType)).toBeVisible({ timeout: 15_000 });
    await expect(this.page.locator(this.selectors.colUsername)).toBeVisible({ timeout: 15_000 });
    await expect(this.page.locator(this.selectors.colDate)).toBeVisible({ timeout: 15_000 });
    await expect(this.page.locator(this.selectors.colDescription)).toBeVisible({ timeout: 15_000 });
  }

  async assertSimPoliciesEventVisible() {
    await expect(this.page.locator(this.selectors.spanMuukTest)).toBeVisible({ timeout: 15_000 });
    await expect(this.page.locator(this.selectors.spanLimitConfiguration)).toBeVisible({ timeout: 15_000 });
    await expect(this.page.locator(this.selectors.spanUserEmail)).toBeVisible({ timeout: 15_000 });
  }
}
