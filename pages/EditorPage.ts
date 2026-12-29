import type { Locator, Page } from "@playwright/test";
import type { ArticleInput } from "../api/ArticlesApi";
import { BasePage } from "./BasePage";

export class EditorPage extends BasePage {
  constructor(page: Page) {
    super(page, "/editor");
  }

  get titleInput(): Locator {
    return this.page.getByPlaceholder("Article Title");
  }
  get descriptionInput(): Locator {
    return this.page.getByPlaceholder("What's this article about?");
  }
  get bodyInput(): Locator {
    return this.page.getByPlaceholder("Write your article (in markdown)");
  }
  get tagInput(): Locator {
    return this.page.getByPlaceholder("Enter tags");
  }
  get publishBtn(): Locator {
    return this.page.getByRole("button", { name: "Publish Article" });
  }
  get error(): Locator {
    return this.page.locator(".error-messages");
  }

  async publish(article: ArticleInput): Promise<void> {
    await this.titleInput.fill(article.title);
    await this.descriptionInput.fill(article.description);
    await this.bodyInput.fill(article.body);
    // Tags are added one by one: type a tag, press Enter
    for (const tag of article.tagList ?? []) {
      await this.tagInput.fill(tag);
      await this.tagInput.press("Enter");
    }
    await this.publishBtn.click();
  }

  // Wait for the article page, then read the slug from its URL
  async getSlugFromUrl(): Promise<string> {
    await this.page.waitForURL(/\/article\//);
    return this.page.url().split("/article/")[1];
  }
  async update(changes: Partial<ArticleInput>): Promise<void> {
    if (changes.title !== undefined) await this.titleInput.fill(changes.title);
    if (changes.description !== undefined)
      await this.descriptionInput.fill(changes.description);
    if (changes.body !== undefined) await this.bodyInput.fill(changes.body);
    await this.publishBtn.click();
  }
}
