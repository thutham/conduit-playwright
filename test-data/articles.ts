import type { ArticleInput } from "../api/ArticlesApi";

export function newArticle(): ArticleInput {
  const id = Date.now();
  return {
    title: `API test ${id}`,
    description: "Created by Playwright",
    body: `Article body ${id}`,
    tagList: ["playwright"],
  };
}
