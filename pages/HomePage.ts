import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page, "/");
  }

  get signInLink(): Locator {
    return this.page.getByRole("link", { name: "Sign in" });
  }

  // Link with the signed-in user's name in the navbar
  accountMenu(username: string): Locator {
    return this.page.getByRole("link", { name: username });
  }
}
