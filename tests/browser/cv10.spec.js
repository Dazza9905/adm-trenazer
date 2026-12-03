import { test, expect } from "@playwright/test";

test("Cvičenie 10 Dijkstra krok po kroku funguje na desktope bez posúvania", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/cv10/dijkstrov-algoritmus/medium/12345678");

  await expect(page.locator("h1")).toHaveText("Dijkstrov algoritmus");
  await expect(page.locator(".dijkstra-table")).toBeVisible();
  await expect(page.locator(".graph-stage > svg.graph-svg")).toBeVisible();

  // Zero page overflow
  const overflow = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflow).toBeLessThanOrEqual(2);

  // Wrong initial pick (B instead of A) shows an error
  await page.locator('[data-v10="B"]').click();
  await expect(page.locator(".feedback.negative")).toBeVisible();

  // Pick A -> switches to relax phase with numeric keypad
  await page.locator('[data-v10="A"]').click();
  await expect(page.locator("#answer")).toBeVisible();

  // Undo returns to pick phase, Redo restores relax phase
  await page.locator("#back").click();
  await expect(page.locator('[data-v10="A"]')).toBeVisible();
  await page.locator("#forward").click();
  await expect(page.locator("#answer")).toBeVisible();

  // Graph/Matrix toggle works without overflowing header
  await page.locator("#v9-matrix").click();
  await expect(page.locator(".weight-matrix")).toBeVisible();
  await page.locator("#v9-matrix").click();
  await expect(page.locator(".graph-stage > svg.graph-svg")).toBeVisible();

  // Finish step-by-step using hints
  for (let i = 0; i < 30; i++) {
    const doneVisible = await page
      .locator('.feedback[data-complete="true"]')
      .isVisible()
      .catch(() => false);
    if (doneVisible) break;
    await page.locator("#hint").click();
  }
  await expect(page.locator('.feedback[data-complete="true"]')).toBeVisible();
});

test("mobilné zobrazenie 390x844 má korektné ikony a neprekrývajúcu sa maticu váh", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/cv9/semi-eulerizacia/easy/12345678");

  await expect(page.locator(".weight-matrix")).toBeVisible();
  await expect(page.locator("#v9-matrix")).toBeVisible();

  // Verify chevron SVG inside .notation and icon inside #v9-matrix are small (<= 24px), never blown up
  const iconSizes = await page.evaluate(() => {
    const chev = document.querySelector(".notation svg")?.getBoundingClientRect();
    const btnIcon = document.querySelector("#v9-matrix svg")?.getBoundingClientRect();
    const header = document.querySelector(".graph-card .panel-header")?.getBoundingClientRect();
    const matrix = document.querySelector(".weight-matrix table")?.getBoundingClientRect();
    return {
      chevW: chev?.width ?? 0,
      chevH: chev?.height ?? 0,
      btnIconW: btnIcon?.width ?? 0,
      btnIconH: btnIcon?.height ?? 0,
      headerBottom: header?.bottom ?? 0,
      matrixTop: matrix?.top ?? 0,
    };
  });

  expect(iconSizes.chevW).toBeGreaterThan(8);
  expect(iconSizes.chevW).toBeLessThanOrEqual(24);
  expect(iconSizes.chevH).toBeLessThanOrEqual(24);
  expect(iconSizes.btnIconW).toBeGreaterThan(8);
  expect(iconSizes.btnIconW).toBeLessThanOrEqual(24);
  expect(iconSizes.matrixTop).toBeGreaterThanOrEqual(iconSizes.headerBottom - 1);

  // Also check Dijkstra on mobile 390x844 has zero page overflow
  await page.goto("/cv10/dijkstrov-algoritmus/easy/12345678");
  await expect(page.locator(".dijkstra-table")).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflow).toBeLessThanOrEqual(2);
});

test("bočný panel a priblíženie grafu sa prepínajú a ukladajú v localStorage", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/cv10/dijkstrov-algoritmus/medium/12345678");

  // Desktop sidebar starts open, collapses on #menu click, and persists after reload
  await expect(page.locator(".layout")).not.toHaveClass(/sidebar-collapsed/);
  await page.locator("#menu").click();
  await expect(page.locator(".layout")).toHaveClass(/sidebar-collapsed/);

  // Graph zoom in/out/reset updates viewBox and persists in localStorage
  await expect(page.locator("#zoom-reset")).toHaveText("100%");
  await page.locator("#zoom-in").click();
  await page.locator("#zoom-in").click();
  await expect(page.locator("#zoom-reset")).toHaveText("130%");
  const zoomedVb = await page
    .locator(".graph-stage > svg.graph-svg")
    .getAttribute("viewBox");
  expect(zoomedVb).not.toBe("0.00 -35.00 480.00 485.00");

  // Reload preserves both collapsed sidebar and 130% zoom
  await page.reload();
  await expect(page.locator(".layout")).toHaveClass(/sidebar-collapsed/);
  await expect(page.locator("#zoom-reset")).toHaveText("130%");

  // Reset zoom and re-open sidebar
  await page.locator("#zoom-reset").click();
  await expect(page.locator("#zoom-reset")).toHaveText("100%");
  await page.locator("#menu").click();
  await expect(page.locator(".layout")).not.toHaveClass(/sidebar-collapsed/);
});
