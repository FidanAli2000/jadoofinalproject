import { expect, test, type Page } from "@playwright/test";

const unique = Date.now().toString(36);
const user = { name: "Test Traveller", email: `traveller-${unique}@example.com`, password: "Travel2027!" };

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("Download the React DevTools")) errors.push(m.text());
  });
  return errors;
}

test.describe.serial("traveller journey", () => {
  test("landing page renders every design section without errors", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Travel, enjoy");
    for (const h of ["We Offer Best Services", "Top Destinations", "Book your next trip", "What people say"]) {
      await expect(page.getByRole("heading", { name: new RegExp(h, "i") })).toBeVisible();
    }
    await expect(page.getByRole("link", { name: /Rome, Italy/ })).toBeVisible();
    await page.getByRole("button", { name: "Next review" }).click();
    await expect(page.locator("figure blockquote:visible")).toContainText("Full Europe");
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Hotels" }).click();
    await expect(page).toHaveURL(/category=hotel-stays/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Hotel Stays");
    expect(errors).toEqual([]);
  });

  test("subscribe form validates and stores the email", async ({ page }) => {
    await page.goto("/");
    const input = page.getByLabel("Email address");
    await input.fill("not-an-email");
    await page.getByRole("button", { name: "Subscribe" }).click();
    await expect(page.getByText("Enter a valid email address")).toBeVisible();
    await input.fill(`news-${unique}@example.com`);
    await page.getByRole("button", { name: "Subscribe" }).click();
    await expect(page.getByText("You're subscribed")).toBeVisible();
  });

  test("search validates input and filters results", async ({ page }) => {
    await page.goto("/destinations");
    await page.getByLabel("Travellers").fill("50");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.getByText("Up to 10 travellers")).toBeVisible();

    await page.getByLabel("Travellers").fill("2");
    await page.getByRole("combobox", { name: "Destination" }).fill("London");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/q=London/);
    const results = page.locator("#results-title + p");
    await expect(results).toContainText("2 trips");
    await expect(page.getByRole("link", { name: "London & the Cotswolds" })).toBeVisible();
  });

  test("register, book a trip, see it in history and cancel it", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/packages/rome-classic-10-days");
    await page.getByRole("link", { name: "Sign up" }).last().click();
    await expect(page).toHaveURL(/register\?next=/);

    await page.getByRole("button", { name: "Sign up" }).last().click();
    await expect(page.getByText("Enter your full name")).toBeVisible();

    await page.getByLabel("Full name").fill(user.name);
    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password", { exact: true }).fill(user.password);
    await page.getByLabel("Confirm password").fill(user.password);
    await page.getByRole("button", { name: "Sign up" }).last().click();
    await expect(page).toHaveURL(/\/packages\/rome-classic-10-days/);

    await page.getByLabel("Travellers").fill("2");
    await page.getByLabel("Phone number").fill("+994 50 123 45 67");
    await expect(page.getByText("$10,840")).toBeVisible();
    await page.getByRole("button", { name: "Reserve seats" }).click();

    await expect(page).toHaveURL(/\/bookings\/[\w-]+\?created=1/);
    await expect(page.getByText("Your seats are reserved")).toBeVisible();
    await expect(page.getByText("Pending confirmation")).toBeVisible();
    await expect(page.getByText("$10,840").first()).toBeVisible();

    await page.goto("/bookings");
    await expect(page.getByRole("heading", { name: "Classic Rome & Vatican" })).toBeVisible();

    await page.getByRole("link", { name: /Classic Rome & Vatican/ }).click();
    await page.getByRole("button", { name: "Cancel booking" }).click();
    await page.getByRole("button", { name: "Yes, cancel" }).click();
    await expect(page.getByText("Cancelled", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("favorites persist for the signed-in user", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password", { exact: true }).fill(user.password);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/\/profile/);

    await page.goto("/destinations/london-uk");
    await page.getByRole("button", { name: "Add London, UK to favorites" }).click();
    await expect(page.getByRole("button", { name: "Remove London, UK from favorites" })).toBeVisible();

    await page.goto("/favorites");
    await expect(page.getByRole("heading", { name: "London, UK" })).toBeVisible();
    await page.getByRole("button", { name: "Remove London, UK from favorites" }).click();
    await expect(page.getByText("Save places you love")).toBeVisible();
  });

  test("guests are sent to login for protected pages and admin is blocked for users", async ({ page }) => {
    await page.goto("/bookings");
    await expect(page).toHaveURL(/\/login\?next=%2Fbookings/);

    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password", { exact: true }).fill(user.password);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/\/bookings/);

    await page.goto("/admin");
    await expect(page).toHaveURL("/");
  });

  test("account menu, logout and logging back in work", async ({ page }) => {
    await page.goto("/login");
    const password = page.getByLabel("Password", { exact: true });
    await password.fill(user.password);
    await expect(password).toHaveAttribute("type", "password");
    await page.getByRole("button", { name: "Show password" }).click();
    await expect(password).toHaveAttribute("type", "text");
    await expect(password).toHaveValue(user.password);
    await page.getByRole("button", { name: "Hide password" }).click();
    await expect(password).toHaveAttribute("type", "password");

    await page.getByLabel("Email").fill(user.email);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/\/profile/);
    await expect(page.getByRole("heading", { name: "My profile" })).toBeVisible();
    await expect(page.getByRole("heading", { name: user.name })).toBeVisible();

    await page.goto("/");
    const accountButton = page.getByRole("button", { name: `Account menu for ${user.name}` });
    await expect(accountButton).toBeVisible();
    await accountButton.click();
    await expect(page.getByRole("menu")).toContainText(user.email);
    await page.getByRole("menuitem", { name: "Log out" }).click();
    await expect(page.getByRole("link", { name: "Login" })).toBeVisible();

    await page.goto("/login");
    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password", { exact: true }).fill(user.password);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/\/profile/);
    await page.getByRole("button", { name: "Upload profile photo" }).isVisible();
  });

  test("profile photo can be uploaded and removed", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password", { exact: true }).fill(user.password);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/\/profile/);
    await page.locator('input[type="file"]').setInputFiles("public/images/avatar.png");
    await expect(page.getByText("Profile photo updated")).toBeVisible();
    await page.reload();
    await expect(page.locator("header img[src^='data:image/jpeg']").first()).toBeVisible();
    await page.getByRole("button", { name: "Remove profile photo" }).click();
    await expect(page.getByText("Profile photo removed")).toBeVisible();
  });

  test("wrong password shows an error", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password", { exact: true }).fill("WrongPass123");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByText("Email or password is incorrect.")).toBeVisible();
  });

  test("unknown pages return the 404 page", async ({ page }) => {
    const res = await page.goto("/destinations/atlantis");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "This page flew away" })).toBeVisible();
  });
});
