import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SettingsPage extends BasePage {
  constructor(page: Page) {
    super(page, "/settings");
  }
  get logoutBtn(): Locator {
    return this.page.getByRole("button", { name: "Or click here to logout." });
  }
  async logout(): Promise<void> {
    await this.logoutBtn.click();
  }
}
