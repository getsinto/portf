import { test, expect } from "@playwright/test";

test.describe("Contact Form", () => {
  test("should submit the contact form successfully", async ({ page }) => {
    await page.goto("/contact");

    await page.fill('input[id="name"]', "Test User");
    await page.fill('input[id="email"]', "test@example.com");
    await page.fill('input[id="subject"]', "Test Subject");
    await page.fill('textarea[id="message"]', "Test message");

    await page.click('button[type="submit"]');

    await expect(page.getByText("Message Sent!")).toBeVisible();
  });
});
