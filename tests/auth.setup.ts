import {
  test as setup,
  expect,
  type APIRequestContext,
} from "@playwright/test";
import { AUTH_FILE } from "../test-data/auth";
import { API_URL } from "../test-data/urls";
import { user } from "../test-data/users";

async function loginApi(request: APIRequestContext): Promise<string> {
  const response = await request.post(`${API_URL}/users/login`, {
    data: { user: { email: user.email, password: user.password } },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  return body.user.token;
}

setup("authenticate via API", async ({ page, request }) => {
  const token = await loginApi(request);

  await page.goto("/"); // localStorage belongs to a site, so open the site first
  await page.evaluate((t) => localStorage.setItem("jwtToken", t), token);
  await page.context().storageState({ path: AUTH_FILE });
});
