import { test as setup } from "@playwright/test";
import { AUTH_FILE } from "../test-data/auth";
import { getToken } from "../api/auth";

setup("authenticate via API", async ({ page, request }) => {
  const token = await getToken(request);

  await page.goto("/"); // localStorage belongs to a site, so open the site first
  await page.evaluate((t) => localStorage.setItem("jwtToken", t), token);
  await page.context().storageState({ path: AUTH_FILE });
});
