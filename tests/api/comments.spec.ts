import { test, expect } from "../../fixtures/api";
import { API_URL } from "../../test-data/urls";
import { newArticle } from "../../test-data/articles";

test.describe("Comments API", () => {
  test("should return 401 when call add comment api without token", async ({ request, articlesApi }) => {
    const body = `body_test ${Date.now()}`;
    const article = newArticle();
    const response = await articlesApi.create(article);
    expect(response.status()).toBe(201);

    const slug = (await response.json()).article.slug;

    const addResponse = await request.post(
      `${API_URL}/articles/${slug}/comments`,
      {
        data: { comment: { body: body } },
      },
    );
    expect(addResponse.status()).toBe(401);
  });
});
