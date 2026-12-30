import { test, expect } from "../../fixtures/api";

test.describe("Comments", () => {
  test(
    "should create comment successfully",
    { tag: "@smoke" },
    async ({ articlePage, createdArticle, commentsApi }) => {
      const body = `Comment at ${Date.now()}`;
      const slug = createdArticle.slug;
      await articlePage.openArticle(slug);
      await articlePage.addComment(body);

      await expect(
        articlePage.commentList.filter({ hasText: body }),
      ).toBeVisible();
      const response = await commentsApi.list(slug);
      expect(response.status()).toBe(200);
      const json = await response.json();
      const bodies = json.comments.map((c: { body: string }) => c.body);
      expect(bodies).toContain(body);
    },
  );
  test(
    "should show pre-created comment",
    { tag: "@smoke" },
    async ({ articlePage, createdComment }) => {
      await articlePage.openArticle(createdComment.articleSlug);
      await expect(
        articlePage.commentList.filter({ hasText: createdComment.body }),
      ).toBeVisible();
    },
  );
  test(
    "should delete pre-created comment successfully",
    { tag: "@smoke" },
    async ({ articlePage, createdComment, commentsApi }) => {
      await articlePage.openArticle(createdComment.articleSlug);
      await expect(
        articlePage.commentList.filter({ hasText: createdComment.body }),
      ).toBeVisible();

      await articlePage.deleteComment(createdComment.body);
      // verify in UI
      await expect(
        articlePage.commentList.filter({ hasText: createdComment.body }),
      ).not.toBeVisible();
      // verify in get api
      const json = await (
        await commentsApi.list(createdComment.articleSlug)
      ).json();
      const bodies = json.comments.map((c: { body: string }) => c.body);
      expect(bodies).not.toContain(createdComment.body);
    },
  );
  test("should show error when body is empty", async ({
    articlePage,
    createdArticle,
    commentsApi,
  }) => {
    const body = "";
    const slug = createdArticle.slug;
    await articlePage.openArticle(slug);
    await articlePage.addComment(body);

    await expect(articlePage.errorMessages).toHaveText("body can't be blank");
  });
});
