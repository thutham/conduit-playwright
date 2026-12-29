import { test as base, expect } from "./pages";
import { ArticlesApi, type ArticleInput } from "../api/ArticlesApi";
import { newArticle } from "../test-data/articles";
import { getToken } from "../api/auth";

export type CreatedArticle = ArticleInput & { slug: string };
type Api = {
  articlesApi: ArticlesApi;
  articleCleanup: string[];
  createdArticle: CreatedArticle;
};

export const test = base.extend<Api>({
  articlesApi: async ({ request }, use) => {
    const token = await getToken(request);
    await use(new ArticlesApi(request, token));
  },
  createdArticle: async ({ articlesApi, articleCleanup }, use) => {
    const input = newArticle();
    const response = await articlesApi.create(input);
    expect(response.status()).toBe(201);
    const slug = (await response.json()).article.slug;
    articleCleanup.push(slug);
    await use({ ...input, slug });
  },
  articleCleanup: async ({ articlesApi }, use) => {
    const slugs: string[] = [];
    await use(slugs);
    for (const slug of slugs) {
      await articlesApi.delete(slug);
    }
  },
});

export { expect };
