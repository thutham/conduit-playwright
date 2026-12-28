import { test, expect } from "../../fixtures/api";
import { newArticle } from "../../test-data/articles";
import { user } from "../../test-data/users";
import { API_URL } from "../../test-data/urls";

test.describe("Article API", () => {
  test("should create article successfully", async ({ articlesApi }) => {
    const article = newArticle();

    //create
    const response = await articlesApi.create(article);
    expect(response.status()).toBe(201);
    const body = await response.json();
    const responseArticle = body.article;
    expect(body.article).toMatchObject({
      ...article,
      author: { username: user.username },
    });
    const slug = responseArticle.slug;

    //delete
    const deleteResponse = await articlesApi.delete(slug);
    expect(deleteResponse.ok()).toBe(true);
  });
  test("should return error when missing title", async ({ articlesApi }) => {
    const article = { ...newArticle(), title: "" };
    const response = await articlesApi.create(article);
    expect(response.status()).toEqual(422);
    const body = await response.json();
    expect(body.errors).toEqual({ title: ["can't be blank"] });
  });
  test("should get,update,delete successfully", async ({ articlesApi }) => {
    // Create
    const article = newArticle();
    const response = await articlesApi.create(article);
    expect(response.status()).toBe(201);

    const body = await response.json();
    const responseArticle = body.article;
    const slug = responseArticle.slug;

    //get
    const getResponse = await articlesApi.get(slug);
    expect(getResponse.status()).toBe(200);
    const responseBody = await getResponse.json();
    const actualTite = responseBody.article.title;
    expect(actualTite).toEqual(article.title);

    //delete
    const deleteResponse = await articlesApi.delete(slug);
    expect(deleteResponse.ok()).toBe(true);

    const callGetAgain = await articlesApi.get(slug);
    expect(callGetAgain.status()).toBe(404);
  });

  test("should error when delete missing token", async ({
    articlesApi,
    request,
  }) => {
    // Create
    const article = newArticle();
    const response = await articlesApi.create(article);
    expect(response.status()).toBe(201);

    const body = await response.json();
    const responseArticle = body.article;
    const slug = responseArticle.slug;

    //delete
    const deleteResponse = await request.delete(
      `${API_URL}/articles/${slug}`,
      {},
    );
    expect(deleteResponse.status()).toBe(401);
  });
});
