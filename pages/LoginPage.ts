import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page, "/login");
  }
  get emailField(): Locator {
    return this.page.getByPlaceholder("Email");
  }
  get passwordField(): Locator {
    return this.page.getByPlaceholder("Password");
  }
  get signinBtn(): Locator {
    return this.page.getByRole("button", { name: "Sign in" });
  }

  get error(): Locator {
    return this.page.locator(".error-messages");
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.signinBtn.click();
  }
  async accountMenu(username: string): Promise<Locator> {
    return this.page.getByRole("link", { name: username });
  }
}
