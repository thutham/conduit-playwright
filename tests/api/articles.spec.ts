import { test, expect } from "../../fixtures/api";
import { newArticle } from "../../test-data/articles";
import { user } from "../../test-data/users";
import { API_URL } from "../../test-data/urls";

test.describe("Article API", () => {
  test("should create an article", async ({ articlesApi }) => {
    const article = newArticle();

    // Create
    const response = await articlesApi.create(article);
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.article).toMatchObject({
      ...article,
      author: { username: user.username },
    });

    // Clean up
    const deleteResponse = await articlesApi.delete(body.article.slug);
    expect(deleteResponse.ok()).toBe(true);
  });

  test("should return 422 when title is missing", async ({ articlesApi }) => {
    const article = { ...newArticle(), title: "" };
    const response = await articlesApi.create(article);
    expect(response.status()).toBe(422);
    const body = await response.json();
    expect(body.errors).toEqual({ title: ["can't be blank"] });
  });

  test("should get, update and delete an article", async ({ articlesApi }) => {
    // Create
    const article = newArticle();
    const response = await articlesApi.create(article);
    expect(response.status()).toBe(201);
    const slug = (await response.json()).article.slug;

    // Get
    const getResponse = await articlesApi.get(slug);
    expect(getResponse.status()).toBe(200);
    const getBody = await getResponse.json();
    expect(getBody.article.title).toBe(article.title);

    // Update
    const newBody = `Updated body ${Date.now()}`;
    const updateResponse = await articlesApi.update(slug, { body: newBody });
    expect(updateResponse.status()).toBe(200);
    const updateBody = await updateResponse.json();
    expect(updateBody.article.body).toBe(newBody);

    // Delete
    const deleteResponse = await articlesApi.delete(slug);
    expect(deleteResponse.ok()).toBe(true);

    // Deleted article is gone
    const getAgainResponse = await articlesApi.get(slug);
    expect(getAgainResponse.status()).toBe(404);
  });

  test("should return 401 when deleting without token", async ({
    articlesApi,
    request,
  }) => {
    // Create
    const article = newArticle();
    const response = await articlesApi.create(article);
    expect(response.status()).toBe(201);
    const slug = (await response.json()).article.slug;

    // Delete without Authorization header
    const deleteResponse = await request.delete(`${API_URL}/articles/${slug}`);
    expect(deleteResponse.status()).toBe(401);

    // Clean up: delete for real with the token
    const cleanupResponse = await articlesApi.delete(slug);
    expect(cleanupResponse.ok()).toBe(true);
  });
});
