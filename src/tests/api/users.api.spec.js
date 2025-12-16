import { test, expect } from '@playwright/test';
import { apiClient } from '../../utils/apiClient';

test('GET /users – happy path', async () => {
  const response = await apiClient.get('/users');
  expect(response.status).toBe(200);
  expect(response.data.length).toBeGreaterThan(0);
});

test('GET invalid endpoint – negative case', async () => {
  try {
    await apiClient.get('/invalid-endpoint');
  } catch (error) {
    expect(error.response.status).toBe(404);
  }
});
