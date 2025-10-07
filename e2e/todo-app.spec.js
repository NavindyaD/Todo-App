const { test, expect } = require('@playwright/test');

test.describe('Todo Application E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should display the application title', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Todo App');
  });

  test('should create a new task', async ({ page }) => {
    // Fill in the task form
    await page.fill('input[name="title"]', 'E2E Test Task');
    await page.fill('textarea[name="description"]', 'This is an E2E test task');
    
    // Submit the form
    await page.click('button[type="submit"]');
    
    // Wait for the task to appear in the list
    await expect(page.locator('.task-card')).toContainText('E2E Test Task');
    await expect(page.locator('.task-card')).toContainText('This is an E2E test task');
  });

  test('should mark a task as completed', async ({ page }) => {
    // First create a task
    await page.fill('input[name="title"]', 'Task to Complete');
    await page.fill('textarea[name="description"]', 'This task will be completed');
    await page.click('button[type="submit"]');
    
    // Wait for the task to appear
    await expect(page.locator('.task-card')).toContainText('Task to Complete');
    
    // Click the Done button
    await page.click('button:has-text("Done")');
    
    // The task should disappear from the list
    await expect(page.locator('.task-card')).not.toContainText('Task to Complete');
  });

  test('should delete a task', async ({ page }) => {
    // First create a task
    await page.fill('input[name="title"]', 'Task to Delete');
    await page.fill('textarea[name="description"]', 'This task will be deleted');
    await page.click('button[type="submit"]');
    
    // Wait for the task to appear
    await expect(page.locator('.task-card')).toContainText('Task to Delete');
    
    // Click the Delete button and confirm
    page.on('dialog', dialog => dialog.accept());
    await page.click('button:has-text("Delete")');
    
    // The task should disappear from the list
    await expect(page.locator('.task-card')).not.toContainText('Task to Delete');
  });

  test('should show empty state when no tasks', async ({ page }) => {
    // If there are existing tasks, complete or delete them first
    const taskCards = page.locator('.task-card');
    const count = await taskCards.count();
    
    for (let i = 0; i < count; i++) {
      await page.click('button:has-text("Done")');
    }
    
    // Should show empty state
    await expect(page.locator('.empty-state')).toContainText('All caught up!');
  });

  test('should validate required fields', async ({ page }) => {
    // Try to submit without title
    await page.click('button[type="submit"]');
    
    // Submit button should be disabled
    await expect(page.locator('button[type="submit"]')).toBeDisabled();
  });

  test('should handle form submission with only title', async ({ page }) => {
    // Fill only the title
    await page.fill('input[name="title"]', 'Task with no description');
    
    // Submit the form
    await page.click('button[type="submit"]');
    
    // Task should appear without description
    await expect(page.locator('.task-card')).toContainText('Task with no description');
  });

  test('should display task count correctly', async ({ page }) => {
    // Create multiple tasks
    const tasks = ['Task 1', 'Task 2', 'Task 3'];
    
    for (const taskTitle of tasks) {
      await page.fill('input[name="title"]', taskTitle);
      await page.click('button[type="submit"]');
      await page.waitForSelector('.task-card');
    }
    
    // Check task count
    await expect(page.locator('.tasks-count')).toContainText('3 tasks');
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check that the layout is responsive
    await expect(page.locator('.content-grid')).toBeVisible();
    
    // Create a task to test mobile functionality
    await page.fill('input[name="title"]', 'Mobile Test Task');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('.task-card')).toContainText('Mobile Test Task');
  });
});
