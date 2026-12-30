import { test, expect } from "../../fixtures/api";
import { newArticle } from "../../test-data/articles";
import { user } from "../../test-data/users";
import { API_URL } from "../../test-data/urls";

test.describe("Comments API", () => {
  test("should create an article", async ({ request }) => {
    const slug = `title ${Date.now}`;
    const body = `body_test ${Date.now}`;
    const addResponse = await request.post(
      `${API_URL}/articles/${slug}/comments`,
      {
        data: { comment: { body: body } },
      },
    );
    expect(addResponse.status()).toBe(401);
  });
});
