import { expect, test } from "@playwright/test";

const email = process.env.ADMIN_EMAIL ?? "admin@jadoo.co";
const password = process.env.ADMIN_PASSWORD ?? "Admin12345!";
const suffix = Date.now().toString(36);
const slug = `test-pkg-${suffix}`;
const title = `Test Lisbon ${suffix}`;

test.describe.serial("admin dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login?next=/admin");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  });

  test("dashboard and lists load", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    for (const [link, heading] of [
      ["Bookings", "Bookings"],
      ["Destinations", "Destinations"],
      ["Packages", "Packages"],
      ["Users", "Users"],
    ]) {
      await page.getByRole("navigation", { name: "Admin" }).getByRole("link", { name: link }).click();
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    }
  });

  test("create, edit and delete a package", async ({ page }) => {
    await page.goto("/admin/packages/new");
    await page.getByRole("button", { name: "Create package" }).click();
    await expect(page.getByText("Check the highlighted fields.")).toBeVisible();

    await page.getByLabel("Title").fill(title);
    await page.getByLabel("URL slug").fill(slug);
    await page.getByLabel("Price per traveller (USD)").fill("999");
    await page.getByLabel("Departure dates").fill("2027-10-01\n2027-11-05");
    await page.getByLabel("Description").fill("A short test package created by the automated admin test.");
    await page.getByLabel("What's included").fill("2 nights hotel;Breakfast");
    await page.getByRole("button", { name: "Create package" }).click();
    await expect(page).toHaveURL(/\/admin\/packages\?saved=1/);
    await expect(page.getByRole("link", { name: title, exact: true })).toBeVisible();

    await page.getByRole("link", { name: `Edit ${title}` }).click();
    await page.getByLabel("Price per traveller (USD)").fill("1099");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByRole("row", { name: new RegExp(title) })).toContainText("$1,099");

    await page.getByRole("button", { name: `Delete ${title}` }).click();
    await page.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(page.getByText("Package deleted.")).toBeVisible();
  });

  test("change a booking status", async ({ page }) => {
    await page.goto("/admin/bookings");
    const select = page.locator("select[id^=status-]").first();
    test.skip((await select.count()) === 0, "no bookings yet");
    await select.selectOption("confirmed");
    await expect(page.locator("tbody tr").first()).toContainText("Confirmed");
  });

  test("set a temporary password that the user can log in with", async ({ page, browser }) => {
    await page.goto("/admin/users");
    const row = page.locator("tbody tr").filter({ has: page.getByRole("button", { name: /Set a temporary password/ }) }).first();
    const email = (await row.locator("td").nth(1).innerText()).trim();
    await row.getByRole("button", { name: /Set a temporary password/ }).click();
    const sameRow = page.locator("tbody tr").filter({ hasText: email });
    const temp = (await sameRow.locator("code").innerText()).trim();
    expect(temp).toMatch(/^Jd-/);

    const guest = await browser.newPage();
    await guest.goto("/login");
    await guest.getByLabel("Email").fill(email);
    await guest.getByLabel("Password", { exact: true }).fill(temp);
    await guest.getByRole("button", { name: "Login" }).click();
    await expect(guest).toHaveURL(/\/profile/);
    await guest.close();
  });
});
