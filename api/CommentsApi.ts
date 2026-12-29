import type { APIRequestContext, APIResponse } from "@playwright/test";
import { API_URL } from "../test-data/urls";

export class CommentsApi {
  constructor(
    private request: APIRequestContext,
    private token: string,
  ) {}

  private get authHeader() {
    return { Authorization: `Token ${this.token}` };
  }
  async add(slug: string, body: string): Promise<APIResponse> {
    return this.request.post(`${API_URL}/articles/${slug}/comments`, {
      headers: this.authHeader,
      data: { comment: { body: body } },
    });
  }
  async list(slug: string): Promise<APIResponse> {
    return this.request.get(`${API_URL}/articles/${slug}/comments`, {
      headers: this.authHeader,
    });
  }
  async delete(slug: string, id: string): Promise<APIResponse> {
    return this.request.delete(`${API_URL}/articles/${slug}/comments/${id}`, {
      headers: this.authHeader,
    });
  }
}
