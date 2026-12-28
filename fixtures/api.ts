import { test as base, expect } from "./pages"; // already has all page fixtures
import { ArticlesApi } from "../api/ArticlesApi";
import { getToken } from "../api/auth";

type Api = {
  articlesApi: ArticlesApi;
};

export const test = base.extend<Api>({
  articlesApi: async ({ request }, use) => {
    const token = await getToken(request);
    await use(new ArticlesApi(request, token));
  },
});

export { expect };
