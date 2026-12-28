import { test, expect } from "@playwright/test";
import { API_URL } from "../../test-data/urls";
import { user } from "../../test-data/users";

test.describe("Auth API", () => {
  test("should return a token for valid credentials", async ({ request }) => {
    const response = await request.post(`${API_URL}/users/login`, {
      data: { user: { email: user.email, password: user.password } },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.user.email).toBe(user.email);
    expect(body.user.username).toBe(user.username);
    expect(typeof body.user.token).toBe("string");
    expect(body.user.token).not.toBe("");
  });
  test("should return error when wrong password", async ({ request }) => {
    const response = await request.post(`${API_URL}/users/login`, {
      data: { user: { email: user.email, password: "wrong-password" } },
    });

    expect(response.status()).toBe(403);
    const body = await response.json();
    expect(body.errors).toEqual({ "email or password": ["is invalid"] });
  });
});
