import type { APIRequestContext, APIResponse } from "@playwright/test";
import { API_URL } from "../test-data/urls";

export interface ArticleInput {
  title: string;
  description: string;
  body: string;
  tagList?: string[];
}

export class ArticlesApi {
  constructor(
    private request: APIRequestContext,
    private token: string,
  ) {}

  private get authHeader() {
    return { Authorization: `Token ${this.token}` };
  }

  async create(article: ArticleInput): Promise<APIResponse> {
    return this.request.post(`${API_URL}/articles`, {
      headers: this.authHeader,
      data: { article },
    });
  }
  async get(slug: string): Promise<APIResponse> {
    return this.request.get(`${API_URL}/articles/${slug}`, {
      headers: this.authHeader,
    });
  }
  async update(
    slug: string,
    changes: Partial<ArticleInput>,
  ): Promise<APIResponse> {
    return this.request.put(`${API_URL}/articles/${slug}`, {
      headers: this.authHeader,
      data: { article: changes },
    });
  }
  async delete(slug: string): Promise<APIResponse> {
    return this.request.delete(`${API_URL}/articles/${slug}`, {
      headers: this.authHeader,
    });
  }
}
