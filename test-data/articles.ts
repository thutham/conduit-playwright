import type { ArticleInput } from "../api/ArticlesApi";

export function newArticle(): ArticleInput {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    title: `API test ${id}`,
    description: "Created by Playwright",
    body: `Article body ${id}`,
    tagList: ["playwright"],
  };
}
