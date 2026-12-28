import { expect, type APIRequestContext } from "@playwright/test";
import { API_URL } from "../test-data/urls";
import { user } from "../test-data/users";

export async function getToken(request: APIRequestContext): Promise<string> {
  const response = await request.post(`${API_URL}/users/login`, {
    data: { user: { email: user.email, password: user.password } },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  return body.user.token;
}
