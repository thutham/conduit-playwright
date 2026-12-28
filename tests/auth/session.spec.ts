// tests/auth/session.spec.ts
import { test, expect } from "../../fixtures/pages";
import { user } from "../../test-data/users";

test.describe("Session", () => {
  test("should be signed in without logging in", async ({ homePage }) => {
    await homePage.open();

    await expect(homePage.accountMenu(user.username)).toBeVisible();
    await expect(homePage.signInLink).toBeHidden();
  });
  test("should sign out successfully", async ({ homePage, settingsPage }) => {
    await settingsPage.open();
    await settingsPage.logout();

    await expect(homePage.signInLink).toBeVisible();
    await expect(homePage.accountMenu(user.username)).toBeHidden();
  });
});
