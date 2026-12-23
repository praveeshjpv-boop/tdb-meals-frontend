import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { resetMockApiConfig, resetMockDb } from '../api/mockApi';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.lang = 'en';
  resetMockApiConfig();
  resetMockDb();
});
