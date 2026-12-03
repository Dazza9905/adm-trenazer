import { test, expect } from "@playwright/test";

test("Malé písomky (ÁNO/NIE): bodovanie +1/-1/0, badge Originál vs AI a teoretický rozklad chyby", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/#pisomky/test04");

  await expect(page.locator("h1")).toHaveText("Malý test 04 (16 otázok)");
  await expect(page.locator('[data-source-badge="exam"]')).toBeVisible();

  // Zero page overflow
  const overflow = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflow).toBeLessThanOrEqual(2);

  // Answer first question; if wrong, theory breakdown expands automatically; if right, we can also test skip on next
  await page.locator('[data-quiz-choice="true"]').click();
  const feedback = page.locator("[data-quiz-feedback]");
  await expect(feedback).toBeVisible();
  const status = await feedback.getAttribute("data-quiz-feedback");
  if (status === "ok") {
    await expect(page.locator("[data-quiz-score]")).toContainText("+1");
  } else {
    await expect(page.locator("[data-quiz-score]")).toContainText("-1");
    await expect(page.locator('[data-theory-breakdown="open"]')).toBeVisible();
  }

  // Advance and skip question #2 (score must not change)
  const scoreBeforeSkip = await page.locator("[data-quiz-score]").textContent();
  await page.locator("#quiz-next").click();
  await page.locator('[data-quiz-choice="skip"]').click();
  await expect(page.locator('[data-quiz-feedback="skip"]')).toBeVisible();
  await expect(page.locator('[data-theory-breakdown="open"]')).toBeVisible();
  await expect(page.locator("[data-quiz-score]")).toHaveText(scoreBeforeSkip);

  // Switch to Infinite mode and filter AI variations
  await page.locator('[data-quiz-mode="infinite"]').click();
  await expect(page.locator("h1")).toHaveText("Nekonečný režim (ÁNO/NIE)");
  await page.locator('[data-source-filter="ai"]').click();
  await expect(page.locator('[data-source-badge="ai"]')).toBeVisible();
});

test("Podčiarknuté pojmy otvoria popover a prelinkujú sa do priečinka Teória a pojmy", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/#pisomky/bank");

  // Find an underlined term in the question bank and click it
  const firstTerm = page.locator(".quiz-body .glossary-term").first();
  await expect(firstTerm).toBeVisible();
  await firstTerm.click();

  // Popover opens with concise theory and related links
  const modal = page.locator(".term-modal-card");
  await expect(modal).toBeVisible();
  const relatedChip = modal.locator(".term-chip").first();
  await expect(relatedChip).toBeVisible();
  await relatedChip.click();

  // Jump from popover directly into dedicated Theory view
  await modal.getByRole("button", { name: /Otvoriť v Teórii/i }).click();
  await expect(page.locator("h1")).toHaveText("Teória a pojmy");
  const initialTerm = await page
    .locator("[data-active-term]")
    .getAttribute("data-active-term");

  // Click a related term card inside Theory view (linky medzi sebou)
  const relatedCard = page.locator("[data-related-term]").first();
  const targetTerm = await relatedCard.getAttribute("data-related-term");
  await relatedCard.click();
  await expect(page.locator("[data-active-term]")).toHaveAttribute(
    "data-active-term",
    targetTerm,
  );
  expect(targetTerm).not.toBe(initialTerm);

  // Zero page overflow in Theory view on desktop and mobile
  const overflowDesktop = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflowDesktop).toBeLessThanOrEqual(2);

  await page.setViewportSize({ width: 390, height: 844 });
  const overflowMobile = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(overflowMobile).toBeLessThanOrEqual(2);

  // Clicking a graph module from Theory returns cleanly to the graph trainer
  await page.locator("#menu").click();
  await page.locator('[data-module="dijkstra10"]').click();
  await expect(page.locator("h1")).toHaveText("Dijkstrov algoritmus");
  await expect(page.locator(".graph-stage > svg.graph-svg")).toBeVisible();
});
