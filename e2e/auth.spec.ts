import { test, expect } from "@playwright/test";

test.describe("Authentication", () => {
  test("should display sign-in page", async ({ page }) => {
    await page.goto("/sign-in");
    await expect(page.getByRole("heading", { name: /welcome back/i })).toBeVisible();
  });

  test("should display sign-up page", async ({ page }) => {
    await page.goto("/sign-up");
    await expect(page.getByRole("heading", { name: /create account/i })).toBeVisible();
  });

  test("should navigate between sign-in and sign-up", async ({ page }) => {
    await page.goto("/sign-in");
    
    // Click sign up link
    await page.getByRole("link", { name: /sign up/i }).click();
    await expect(page).toHaveURL(/.*sign-up/);
    
    // Click sign in link
    await page.getByRole("link", { name: /sign in/i }).click();
    await expect(page).toHaveURL(/.*sign-in/);
  });

  test("should redirect to sign-in when accessing protected route", async ({ page }) => {
    await page.goto("/dashboard");
    
    // Should be redirected to sign-in
    await expect(page).toHaveURL(/.*sign-in/);
  });
});


