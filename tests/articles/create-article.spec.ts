import { title } from "node:process";
import { test, expect } from "../../fixtures/api";
import { newArticle } from "../../test-data/articles";
import { user } from "../../test-data/users";

test.describe("Article", () => {
  test(
    "should create article successfully",
    { tag: "@smoke" },
    async ({ editorPage, articlePage, articlesApi, articleCleanup, page }) => {
      const article = newArticle();
      await editorPage.open();
      await editorPage.publish(article);

      await expect(page).toHaveURL(/\/article\//);
      expect(articlePage.title).toHaveText(article.title);
      expect(articlePage.body).toHaveText(article.body);
      expect(articlePage.authorLink).toHaveText(user.username);
      await expect(articlePage.tags).toHaveText(article.tagList ?? []);

      const slug = await editorPage.getSlugFromUrl();
      const response = await articlesApi.get(slug);
      expect(response.status()).toBe(200);
      const getBody = await response.json();
      expect(getBody.article.title).toBe(article.title);
      expect(getBody.article.body).toBe(article.body);
      articleCleanup.push(slug);
    },
  );
  test("should show error when missing title successfully", async ({
    editorPage,
    page,
  }) => {
    const article = { ...newArticle(), title: "" };
    await editorPage.open();
    await editorPage.publish(article);

    await expect(page).toHaveURL(/\/editor/);
    await expect(editorPage.error).toHaveText("title can't be blank");
  });
});
