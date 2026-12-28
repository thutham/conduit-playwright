import { test as base, expect } from "./pages";
import { ArticlesApi } from "../api/ArticlesApi";
import { getToken } from "../api/auth";

type Api = {
  articlesApi: ArticlesApi;
  articleCleanup: string[];
};

export const test = base.extend<Api>({
  articlesApi: async ({ request }, use) => {
    const token = await getToken(request);
    await use(new ArticlesApi(request, token));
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
