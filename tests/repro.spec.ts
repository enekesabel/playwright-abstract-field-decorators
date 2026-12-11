import { test, expect } from '@playwright/test';
import { Home } from './base';

test('loads a class whose first field is abstract', () => {
  expect(new Home().title).toBe('hello');
});
