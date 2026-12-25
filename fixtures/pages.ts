import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";

/**
 * Fixtures: a test just names what it needs in its parameters, e.g.
 *   test("...", async ({ loginPage, inventoryPage }) => { ... })
 * Playwright creates NEW objects for every test (a clean browser per test).
 *
 * When you add a new page object (e.g. CartPage), register it here.
 */
type Pages = {
  loginPage: LoginPage;
  homePage: HomePage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export { expect };
