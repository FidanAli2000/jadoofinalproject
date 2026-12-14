import { expect, test } from "@playwright/test";

for (const path of ["/", "/destinations", "/destinations/rome-italy", "/packages/trip-to-greece", "/login"]) {
  test(`no horizontal overflow on ${path}`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("mobile menu opens and navigates", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Destinations" }).click();
  await expect(page).toHaveURL(/\/destinations/);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
});
