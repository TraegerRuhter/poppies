import { defineConfig, configDefaults } from 'vitest/config';

export default defineConfig({
  test: {
    // Agent worktrees live under .claude/worktrees; e2e/ is Playwright's.
    exclude: [...configDefaults.exclude, '.claude/**', 'e2e/**'],
  },
});
