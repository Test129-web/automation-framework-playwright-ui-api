import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import data from '../../../data/loginData.json';

test('Login success with valid credentials', async ({ page }) => {
  const login = new LoginPage(page);
  await page.goto('/login');
  await login.login(data.valid.username, data.valid.password);
  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});

test('Login failure with invalid credentials', async ({ page }) => {
  const login = new LoginPage(page);
  await page.goto('/login');
  await login.login(data.invalid.username, data.invalid.password);
  await expect(page.locator('#flash')).toContainText('Your username is invalid!');
});
