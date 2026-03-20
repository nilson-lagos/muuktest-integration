/**
 * TC79243 - 1st of the month - Data Pool Plan / Flex Plan (Queued plan validation)
 * Validates that the Flex Plan queued by TC79244 was activated on the 1st of the month.
 * Uses a JS snippet to verify the plan input value inside SIM details.
 * DEPENDENCY: must run on the 1st of each month after TC79244 has been executed.
 */
import { test, expect } from '../../fixtures/auth.fixture';
import { SimsPage } from '../../pages/SimsPage';
import { sims } from '../../utils/testData';

test.describe('SIMs - 1st of Month: Validate Queued Plan', () => {
  test('TC79243 - queued Flex Plan should be activated on the 1st of the month', async ({ page, authenticatedPage }) => {
    test.skip(true, 'Run only on the 1st of each month after TC79244 has been executed');

    const s = new SimsPage(page);

    // 1. Navigate to SIMs and filter by monthly ICCID
    await s.navigateTo();
    await s.filterByIccid(sims.monthly);

    // 2. Select first SIM
    await s.selectFirstSim();

    // 3. Hover over the current plan span (should now show Flex Plan, not Data Pool)
    await page.locator(
      `//SPAN[normalize-space() = " 10MB Flex Plan Zona 1 (01) (1 meses)"] | //SPAN[contains(text(),"10MB Data Pool Zona")]`
    ).first().hover();

    // 4. Open SIM detail
    await page.click(s.sel.detailEyeIcon);
    await page.waitForTimeout(500);
    await page.locator(s.sel.simDetailsTab).nth(1).hover();
    await page.locator(s.sel.simDetailsTab).nth(1).click();

    // 5. Hover and click on the Product label
    await page.locator(`//SPAN[normalize-space() = "Product"]`).first().hover();
    await page.locator(`//SPAN[normalize-space() = "Product"]`).first().click();
    await page.waitForTimeout(3_000);

    // 6. JS snippet: verify the Flex Plan input has the correct value
    const flexPlanValue = await page.evaluate(() => {
      const flexPlanInput = [...document.querySelectorAll('input[matinput][disabled]')]
        .find((i: any) => i.value && i.value.includes('Flex Plan')) as HTMLInputElement | undefined;
      if (!flexPlanInput) return null;
      return flexPlanInput.value.trim();
    });

    expect(flexPlanValue).toBe('10MB Flex Plan Zona 1 (01) (1 meses)');
  });
});