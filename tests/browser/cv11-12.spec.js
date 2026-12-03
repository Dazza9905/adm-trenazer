import { test, expect } from "@playwright/test";

async function finishViaHints(page, maxClicks = 45) {
  for (let i = 0; i < maxClicks; i++) {
    const done = await page
      .locator('.feedback[data-complete="true"]')
      .isVisible()
      .catch(() => false);
    if (done) break;
    await page.locator("#hint").click();
  }
}

test("Cvičenie 10 Kritická cesta (CPM) funguje na desktope bez posúvania", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/cv10/kriticka-cesta-cpm/medium/12345678");

  await expect(page.locator("h1")).toHaveText("Kritická cesta (CPM)");
  await expect(page.locator(".graph-stage > svg.graph-svg")).toBeVisible();
  await expect(page.locator("#answer")).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflow).toBeLessThanOrEqual(2);

  await finishViaHints(page, 35);
  await expect(page.locator('.feedback[data-complete="true"]')).toBeVisible();
  await expect(page.locator('.feedback[data-complete="true"]')).toContainText(
    "OPT",
  );
});

test("Cvičenie 11 Kruskal, DFS a BFS prejdú do konca na desktope a mobile", async ({
  page,
}) => {
  // Kruskal on desktop
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/cv11/kruskalov-algoritmus/medium/12345678");
  await expect(page.locator("h1")).toHaveText("Kruskalov algoritmus");
  await finishViaHints(page, 25);
  await expect(page.locator('.feedback[data-complete="true"]')).toBeVisible();

  // DFS on desktop
  await page.goto("/cv11/prehladavanie-do-hlbky-dfs/medium/12345678");
  await expect(page.locator("h1")).toHaveText("Prehľadávanie do hĺbky (DFS)");
  await finishViaHints(page, 25);
  await expect(page.locator('.feedback[data-complete="true"]')).toBeVisible();

  // BFS on mobile 390x844 with zero page scroll
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/cv11/prehladavanie-do-sirky-bfs/easy/12345678");
  await expect(page.locator("h1")).toHaveText("Prehľadávanie do šírky (BFS)");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflow).toBeLessThanOrEqual(2);
  await finishViaHints(page, 20);
  await expect(page.locator('.feedback[data-complete="true"]')).toBeVisible();
});

test("DÚ 10 & 11 Maximálny tok a Bipartitné párovanie fungujú bez posúvania", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });

  // Max-Flow & Min-Cut
  await page.goto("/cv12/maximalny-tok-a-min-cut/medium/12345678");
  await expect(page.locator("h1")).toHaveText("Maximálny tok a Min-Cut");
  const overflowFlow = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflowFlow).toBeLessThanOrEqual(2);
  await finishViaHints(page, 50);
  await expect(page.locator('.feedback[data-complete="true"]')).toBeVisible();
  await expect(page.locator('.feedback[data-complete="true"]')).toContainText(
    "Min-Cut",
  );

  // Bipartite Matching
  await page.goto("/cv12/parovanie-v-bipartitnom-grafe/medium/12345678");
  await expect(page.locator("h1")).toHaveText("Párovanie v bipartitnom grafe");
  const overflowMatch = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflowMatch).toBeLessThanOrEqual(2);

  // Use hints to augment matching, then press #check
  for (let i = 0; i < 6; i++) {
    await page.locator("#hint").click();
  }
  await page.locator("#check").click();
  await expect(page.locator('.feedback[data-complete="true"]')).toBeVisible();
});
