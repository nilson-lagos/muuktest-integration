/**
 * TC79244 - Set Monthly SIM - Data Pool Plan / Flex Plan (SIM in ACTIVE status)
 * Finds an Active SIM with Data Pool product, captures its ICCID dynamically,
 * provisions a Flex Plan, and verifies the queued plan message is visible.
 * This test runs any day of the month - it verifies the plan is QUEUED, not active.
 */
import { test, expect } from '../../fixtures/auth.fixture';
import { SimsPage } from '../../pages/SimsPage';

test.describe('SIMs - Set Monthly SIM (SIM Active)', () => {
  test('TC79244 - should provision Flex Plan on Active SIM and verify it is queued for next month', async ({ page, authenticatedPage }) => {
    const s = new SimsPage(page);

    // 1. Filter by Active status + Data Pool products (steps 8-16)
    await s.navigateTo();
    await s.filterByStatusAndDataPoolProducts('active');

    // 2. Open detail to capture ICCID dynamically (steps 17-19)
    await page.click(s.sel.detailEyeIcon);
    await page.waitForTimeout(500);
    await page.locator(s.sel.simDetailsTab).nth(1).click();

    const searchSIM = await page
      .locator('//span[@class="text-principal-200 text-xl"]')
      .textContent();
    console.log('---------> SIMUsed: ' + searchSIM?.trim());

    // 3. Escape to close detail (step 22)
    await page.waitForTimeout(3_000);
    await page.keyboard.press('Escape');

    // 4. Re-filter by captured ICCID (steps 23-28)
    await page.click(s.sel.filtersButton);
    await page.click(s.sel.filterIccid);
    await page.click(s.sel.filterListMode);
    await page.fill(s.sel.iccidTextarea, searchSIM?.trim() || '');
    await page.click(s.sel.applyButton);
    await page.waitForTimeout(2_000);

    // 5. Select SIM and provision Flex Plan 10MB directly from list (steps 29-39)
    await s.selectFirstSim();
    await s.provision(s.sel.flexPlan10mb);

    // Verify processing toast (step 41)
    await expect(
      page.locator(s.sel.processingToast).first()
    ).toBeVisible({ timeout: 10_000 });

    // Wait for provisioning (3 × 20s = 60s)
    await page.waitForTimeout(20_000);
    await page.waitForTimeout(20_000);
    await page.waitForTimeout(20_000);

    // 6. Remove filter, re-filter by ICCID (steps 45-51)
    await page.click(s.sel.removeFilter);
    await page.click(s.sel.filtersButton);
    await page.click(s.sel.filterIccid);
    await page.click(s.sel.filterListMode);
    await page.fill(s.sel.iccidTextarea, searchSIM?.trim() || '');
    await page.click(s.sel.applyButton);
    await page.waitForTimeout(2_000);

    // 7. Select SIM, hover current product span (steps 52-54)
    await s.selectFirstSim();
    await page.locator(`//SPAN[normalize-space() = "10MB Data Pool Zona 2.5 (01)"]`).first().hover();

    // 8. Open detail, go to SIM details tab, hover Product label (steps 55-60)
    await page.click(s.sel.detailEyeIcon);
    await page.waitForTimeout(500);
    await page.locator(s.sel.simDetailsTab).nth(1).hover();
    await page.locator(s.sel.simDetailsTab).nth(1).click();
    await page.locator(`//SPAN[normalize-space() = "Product"]`).first().hover();
    await page.locator(`//SPAN[normalize-space() = "Product"]`).first().click();
    await page.waitForTimeout(3_000);

    // 9. Final assertion (step 62): queued plan message must be visible
    await expect(
      page.locator(s.sel.queuedPlanMsg).nth(3)
    ).toBeVisible({ timeout: 15_000 });
  });
});
