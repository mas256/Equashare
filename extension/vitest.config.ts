import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { sharedDependencyAliases, sharedTestEnv } from '../shared/viteShared';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: sharedDependencyAliases(__dirname),
  },
  // shared/ はパッケージのルート外にあるため、読み込みを明示的に許可する。
  server: {
    fs: { allow: [resolve(__dirname, '..')] },
  },
  test: {
    environment: 'jsdom',
    // shared/ のテストは desktop・extension の両方の依存関係で実行する。
    include: ['src/**/*.test.ts', '../shared/**/*.test.ts'],
    setupFiles: [resolve(__dirname, '../shared/test/setup.ts')],
    env: sharedTestEnv(__dirname),
  },
});
