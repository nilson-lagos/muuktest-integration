/**
 * TC78983 - Data Pool Plan / Flex Plan (SIM in SUSPENDED status without usage)
 * Finds a Suspended SIM with Data Pool product, captures its ICCID dynamically,
 * provisions a Flex Plan on it, then verifies the Flex Plan value via JS snippet.
 */
import { test, expect } from '../../fixtures/auth.fixture';
import { SimsPage } from '../../pages/SimsPage';

test.describe('SIMs - Data Pool Plan / Flex Plan (SIM Suspended)', () => {
  test('TC78983 - should provision Flex Plan on Suspended SIM and verify via JS snippet', async ({ page, authenticatedPage }) => {
    const s = new SimsPage(page);

    // 1. Filter by Suspended status + Data Pool products (steps 8-16)
    await s.navigateTo();
    await s.filterByStatusAndDataPoolProducts('suspended');

    // 2. Open detail Eye Icon and click SIM details tab to capture ICCID (steps 17-18)
    await page.click(s.sel.detailEyeIcon);
    await page.waitForTimeout(500);
    await page.locator(s.sel.simDetailsTab).nth(1).click();

    // Capture ICCID dynamically (step 19)
    const searchSIM = await page
      .locator('//span[@class="text-principal-200 text-xl"]')
      .textContent();
    console.log('---------> SIMUsed: ' + searchSIM?.trim());

    // 3. Escape to close detail (step 21)
    await page.waitForTimeout(3_000);
    await page.keyboard.press('Escape');

    // 4. Filter by captured ICCID (steps 22-27)
    await page.click(s.sel.filtersButton);
    await page.click(s.sel.filterIccid);
    await page.click(s.sel.filterListMode);
    await page.fill(s.sel.iccidTextarea, searchSIM?.trim() || '');
    await page.click(s.sel.applyButton);
    await page.waitForTimeout(2_000);

    // 5. Select SIM and provision Flex Plan 100MB directly from list (steps 28-39)
    await s.selectFirstSim();
    await s.provision(s.sel.flexPlan100mb);

    // Wait for provisioning (3 × 20s = 60s)
    await page.waitForTimeout(20_000);
    await page.waitForTimeout(20_000);
    await page.waitForTimeout(20_000);

    // 6. Remove 3 filters, re-filter by ICCID (steps 45-53)
    await page.click(s.sel.removeFilter);
    await page.click(s.sel.removeFilter);
    await page.click(s.sel.removeFilter);
    await page.click(s.sel.filtersButton);
    await page.click(s.sel.filterIccid);
    await page.click(s.sel.filterListMode);
    await page.fill(s.sel.iccidTextarea, searchSIM?.trim() || '');
    await page.click(s.sel.applyButton);
    await page.waitForTimeout(2_000);

    // 7. Select SIM, open detail, go to Product tab (steps 54-61)
    await s.selectFirstSim();
    await page.click(s.sel.detailEyeIcon);
    await page.waitForTimeout(500);
    await page.locator(s.sel.simDetailsTab).nth(1).hover();
    await page.locator(s.sel.simDetailsTab).nth(1).click();
    await page.locator(`//SPAN[normalize-space() = "Product"]`).first().hover();
    await page.locator(`//SPAN[normalize-space() = "Product"]`).first().click();
    await page.waitForTimeout(6_000);

    // 8. JS snippet: verify Flex Plan input value (step 63)
    const flexPlanValue = await page.evaluate(() => {
      const input = [...document.querySelectorAll('input[matinput][disabled]')]
        .find((i: any) => i.value && i.value.includes('Flex Plan')) as HTMLInputElement | undefined;
      return input ? input.value.trim() : null;
    });

    console.log('---------> Flex plan value: ' + flexPlanValue);
    expect(flexPlanValue).toBe('100MB Flex Plan Zona 2.5 (02) (2 meses)');
  });
});
