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
});
