import { test, expect } from "../../fixtures/pages";
import { user } from "../../test-data/users";

// Login tests must start signed out
test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });
  test(
    "should login successfully",
    { tag: "@smoke" },
    async ({ loginPage, homePage }) => {
      await loginPage.login(user.email, user.password);

      await expect(homePage.signInLink).toBeHidden();
      await expect(homePage.accountMenu(user.username)).toBeVisible();
    },
  );
  test("should show error with wrong password", async ({ loginPage }) => {
    await loginPage.login(user.email, "wrong");
    await expect(loginPage.error).toHaveText("email or password is invalid");
  });
  test("should not sign in with empty email", async ({ loginPage }) => {
    await loginPage.passwordField.fill(user.password);
    await expect(loginPage.signinBtn).toBeDisabled();
  });
});
