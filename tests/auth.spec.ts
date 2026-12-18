
import { test, expect } from "@playwright/test";

test("redirects unauthenticated users to login", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveURL(/\/login$/);
});

test("login page displays email and password fields", async ({ page }) => {
  await page.goto("/login");

  await expect(page.getByPlaceholder(/email/i)).toBeVisible();
  await expect(page.getByPlaceholder(/password/i)).toBeVisible();
});


test("login page displays the login button", async ({ page }) => {
  await page.goto("/login");

  await expect(
    page.getByRole("button", { name: /login|sign in/i })
  ).toBeVisible();
});


test("switches from login to signup form", async ({ page }) => {
  await page.goto("/login");

  await page.getByRole("button", { name: "Sign Up" }).click();

  await expect(
    page.getByRole("heading", { name: "Create Account" })
  ).toBeVisible();

  await expect(
    page.getByRole("button", { name: "Sign Up" })
  ).toBeVisible();
});





test("login page displays the signup option", async ({ page }) => {
  await page.goto("/login");

  await expect(
    page.getByText("Don't have an account?")
  ).toBeVisible();
});



test("allows an existing user to log in", async ({ page }) => {
  const email = process.env.PLAYWRIGHT_TEST_EMAIL;
  const password = process.env.PLAYWRIGHT_TEST_PASSWORD;

  if (!email || !password) {
    test.skip(true, "Test credentials are not configured.");
    return;
  }

  await page.goto("/login");

  await page.getByPlaceholder("Email address").fill(email);
  await page.getByPlaceholder("Password").fill(password);

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("http://localhost:3000/");
  await expect(
    page.getByRole("heading", { name: "Dashboard" })
  ).toBeVisible();
});





test("allows a logged-in user to log out", async ({ page }) => {
  const email = process.env.PLAYWRIGHT_TEST_EMAIL;
  const password = process.env.PLAYWRIGHT_TEST_PASSWORD;

  if (!email || !password) {
    test.skip(true, "Test credentials are not configured.");
    return;
  }

  // Log in first
  await page.goto("/login");
  await page.getByPlaceholder("Email address").fill(email);
  await page.getByPlaceholder("Password").fill(password);
  await page.getByRole("button", { name: "Login" }).click();

  // Wait for dashboard
  await expect(page).toHaveURL("http://localhost:3000/");

  // Click Logout
  await page.getByRole("button", { name: "Logout" }).click();

  // Check confirmation popup
  await expect(
    page.getByText("Confirm Logout")
  ).toBeVisible();

  // Confirm logout
  await page.getByRole("button", { name: "Confirm" }).click();

  // Verify redirection to login
  await expect(page).toHaveURL(/\/login$/);
});


