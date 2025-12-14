import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("should load homepage successfully", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Shahid Mehmood/);
  });

  test("should display hero section", async ({ page }) => {
    await page.goto("/");
    
    // Check for main heading
    const heading = page.getByRole("heading", { name: /shahid mehmood/i });
    await expect(heading).toBeVisible();
    
    // Check for CTA buttons
    const viewWorkButton = page.getByRole("link", { name: /view my work/i });
    const hireMeButton = page.getByRole("link", { name: /hire me/i });
    
    await expect(viewWorkButton).toBeVisible();
    await expect(hireMeButton).toBeVisible();
  });

  test("should navigate to projects page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /view my work/i }).click();
    await expect(page).toHaveURL(/.*projects/);
  });

  test("should navigate to contact page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /hire me/i }).click();
    await expect(page).toHaveURL(/.*contact/);
  });

  test("should display services section", async ({ page }) => {
    await page.goto("/");
    
    const servicesHeading = page.getByRole("heading", { name: /services/i });
    await expect(servicesHeading).toBeVisible();
    
    // Check for service cards
    await expect(page.getByText(/web development/i)).toBeVisible();
    await expect(page.getByText(/mobile apps/i)).toBeVisible();
  });

  test("should have working chat widget", async ({ page }) => {
    await page.goto("/");
    
    // Chat button should be visible
    const chatButton = page.getByRole("button", { name: /message/i });
    await expect(chatButton).toBeVisible();
    
    // Click to open chat
    await chatButton.click();
    
    // Chat window should open
    await expect(page.getByText(/chat with ai/i)).toBeVisible();
  });
});


