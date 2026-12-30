import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ArticlePage extends BasePage {
  constructor(page: Page) {
    super(page, "/article");
  }

  // article getter
  get title(): Locator {
    return this.page.locator("h1");
  }
  get content(): Locator {
    return this.page.locator(".article-content");
  }
  get body(): Locator {
    return this.content.locator("p");
  }
  get tags(): Locator {
    return this.content.locator(".tag-list li");
  }
  get authorLink(): Locator {
    return this.page.locator(".article-meta .author").first();
  }
  get editLink(): Locator {
    return this.page.getByRole("link", { name: "Edit Article" }).first();
  }
  get deleteBtn(): Locator {
    return this.page.getByRole("button", { name: "Delete Article" }).first();
  }
  // comment getter
  get commentInput(): Locator {
    return this.page.getByPlaceholder("Write a comment...");
  }
  get postCommentBtn(): Locator {
    return this.page.getByRole("button", { name: "Post Comment" });
  }
  get commentList(): Locator {
    return this.page.locator(".card-text");
  }
  get errorMessages(): Locator {
    return this.page.locator(".error-messages");
  }
  // article actions
  async openArticle(slug: string): Promise<void> {
    await this.page.goto(`/article/${slug}`);
  }
  async edit(): Promise<void> {
    await this.editLink.click();
  }
  async delete(): Promise<void> {
    await this.deleteBtn.click();
  }
  // comment
  async addComment(body: string): Promise<void> {
    await this.commentInput.fill(body);
    await this.postCommentBtn.click();
  }
  async deleteComment(body: string): Promise<void> {
    await this.page
      .locator(".card")
      .filter({ hasText: body })
      .locator(".ion-trash-a")
      .click();
  }
}
