/**
 * TC78982 - Data Pool Plan / Flex Plan (SIM in ACTIVE status)
 * Finds an Active SIM with Data Pool product, captures its ICCID dynamically,
 * provisions a Flex Plan on it, and verifies the queued plan message is visible.
 */
import { test, expect } from '../../fixtures/auth.fixture';
import { SimsPage } from '../../pages/SimsPage';

test.describe('SIMs - Data Pool Plan / Flex Plan (SIM Active)', () => {
  test('TC78982 - should provision Flex Plan on Active SIM and verify it is queued for next month', async ({ page, authenticatedPage }) => {
    const s = new SimsPage(page);

    // 1. Filter by Active status + Data Pool products (steps 27-35)
    await s.navigateTo();
    await s.filterByStatusAndDataPoolProducts('active');

    // 2. Open first SIM detail and capture ICCID dynamically (steps 36-38)
    await page.click(s.sel.detailEyeIcon);
    await page.waitForTimeout(500);
    await page.locator(s.sel.simDetailsTab).nth(1).click();

    const searchSIM = await page
      .locator('//span[@class="text-principal-200 text-xl"]')
      .textContent();
    console.log('---------> SIMUsed: ' + searchSIM?.trim());

    // 3. Close detail and re-filter by captured ICCID (steps 40-47)
    await page.waitForTimeout(3_000);
    await page.keyboard.press('Escape');

    await page.click(s.sel.filtersButton);
    await page.click(s.sel.filterIccid);
    await page.click(s.sel.filterListMode);
    await page.fill(s.sel.iccidTextarea, searchSIM?.trim() || '');
    await page.click(s.sel.applyButton);
    await page.waitForTimeout(2_000);

    // 4. Select SIM and provision Flex Plan (steps 48-63)
    await s.selectFirstSim();
    await s.provision(s.sel.flexPlan10mb);

    // Wait for provisioning (3 × 20s = 60s)
    await page.waitForTimeout(20_000);
    await page.waitForTimeout(20_000);
    await page.waitForTimeout(20_000);

    // 5. Remove filter, re-filter by ICCID and verify queued plan message (steps 64-81)
    await page.click(s.sel.removeFilter);
    await page.click(s.sel.filtersButton);
    await page.click(s.sel.filterIccid);
    await page.click(s.sel.filterListMode);
    await page.fill(s.sel.iccidTextarea, searchSIM?.trim() || '');
    await page.click(s.sel.applyButton);
    await page.waitForTimeout(2_000);

    await s.selectFirstSim();
    await page.locator(`//SPAN[normalize-space() = "10MB Data Pool Zona 2.5 (01)"]`).first().hover();

    await page.click(s.sel.detailEyeIcon);
    await page.waitForTimeout(500);
    await page.locator(s.sel.simDetailsTab).nth(1).hover();
    await page.locator(s.sel.simDetailsTab).nth(1).click();
    await page.locator(`//SPAN[normalize-space() = "Product"]`).first().hover();
    await page.locator(`//SPAN[normalize-space() = "Product"]`).first().click();
    await page.waitForTimeout(3_000);

    // Final assertion (step 81): queued plan message must be visible
    await expect(
      page.locator(s.sel.queuedPlanMsg).nth(3)
    ).toBeVisible({ timeout: 15_000 });
  });
});
