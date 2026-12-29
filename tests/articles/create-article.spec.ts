import { test, expect } from "../../fixtures/api";
import { newArticle } from "../../test-data/articles";
import { user } from "../../test-data/users";

test.describe("Article", () => {
  test(
    "should create article successfully",
    { tag: "@smoke" },
    async ({ editorPage, articlePage, articlesApi, articleCleanup }) => {
      const article = newArticle();
      await editorPage.open();
      await editorPage.publish(article);
      const slug = await editorPage.getSlugFromUrl();
      articleCleanup.push(slug); //delete after the test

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
  test("should update article body", async ({
    createdArticle,
    articlePage,
    editorPage,
    articlesApi,
  }) => {
    const newBody = `Updated body ${Date.now()}`;

    await articlePage.openArticle(createdArticle.slug);
    await articlePage.edit();
    await expect(editorPage.titleInput).toHaveValue(createdArticle.title); // form loaded
    await editorPage.update({ body: newBody });

    // UI shows the new body
    await expect(articlePage.body).toHaveText(newBody);

    // API confirms it was saved
    const response = await articlesApi.get(createdArticle.slug);
    const body = await response.json();
    expect(body.article.body).toBe(newBody);
  });
  test("should update article title", async ({
    createdArticle,
    articlePage,
    editorPage,
    articlesApi,
    articleCleanup,
  }) => {
    const newTitle = `Updated title ${Date.now()}`;

    await articlePage.openArticle(createdArticle.slug);
    await articlePage.edit();
    await expect(editorPage.titleInput).toHaveValue(createdArticle.title); // form loaded
    await editorPage.update({ title: newTitle });

    // UI shows the new body
    const newSlug = await editorPage.getSlugFromUrl();
    articleCleanup.push(newSlug);
    await expect(articlePage.title).toHaveText(newTitle);

    // API confirms it was saved
    const response = await articlesApi.get(newSlug);
    const body = await response.json();
    expect(body.article.title).toBe(newTitle);
  });
  test("should delete article", async ({
    createdArticle,
    articlePage,
    articlesApi,
    page,
  }) => {
    await articlePage.openArticle(createdArticle.slug);
    await articlePage.delete();

    await expect(page).toHaveURL("/");
    const response = await articlesApi.get(createdArticle.slug);
    expect(response.status()).toBe(404);
  });
});
