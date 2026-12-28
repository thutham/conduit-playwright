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
      const slug = await editorPage.getSlugFromUrl();
      articleCleanup.push(slug); // only a note: "delete after the test"

      await expect(articlePage.title).toHaveText(article.title);
      await expect(articlePage.body).toHaveText(article.body);
      await expect(articlePage.authorLink).toHaveText(user.username);
      await expect(articlePage.tags).toHaveText(article.tagList ?? []);

      const response = await articlesApi.get(slug); // article still exists here
      expect(response.status()).toBe(200);
      const getBody = await response.json();
      expect(getBody.article).toMatchObject({
        title: article.title,
        body: article.body,
      });
    },
  );
  test("should show error when missing title", async ({ editorPage, page }) => {
    const article = { ...newArticle(), title: "" };
    await editorPage.open();
    await editorPage.publish(article);

    await expect(editorPage.error).toHaveText("title can't be blank");
    await expect(page).toHaveURL(/\/editor/);
  });
});
