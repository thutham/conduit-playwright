import { test as base, expect } from "./pages";
import { ArticlesApi, type ArticleInput } from "../api/ArticlesApi";
import { CommentsApi } from "../api/CommentsApi";
import { newArticle } from "../test-data/articles";
import { getToken } from "../api/auth";

export type CreatedArticle = ArticleInput & { slug: string };
export type CreatedComment = { id: number; body: string; articleSlug: string };

type Api = {
  articlesApi: ArticlesApi;
  articleCleanup: string[];
  createdArticle: CreatedArticle;
  commentsApi: CommentsApi;
  createdComment: CreatedComment;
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
  commentsApi: async ({ request }, use) => {
    const token = await getToken(request);
    await use(new CommentsApi(request, token));
  },
  createdComment: async ({ commentsApi, createdArticle }, use) => {
    const body = `body ${Date.now()}`;
    const response = await commentsApi.add(createdArticle.slug, body);
    expect(response.status()).toBe(200);
    const comment = (await response.json()).comment;
    await use({ id: comment.id, body, articleSlug: createdArticle.slug });
  },
});

export { expect };
