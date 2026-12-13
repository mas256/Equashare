import { resolve } from 'path';

// shared/ のモジュールは desktop/ と extension/ の両方からビルドされるが、shared/ 自身には
// node_modules が無い。そのまま bare import ('mathjax-full/...' 等) を書くと、Vite は
// importer (shared/ 配下) から上位ディレクトリを辿って解決しようとして失敗する。
// ここで、ビルドしているパッケージ (packageDir) の node_modules へ明示的に向ける。
const SHARED_DEPENDENCIES = ['mathjax-full', 'opentype.js'];

export function sharedDependencyAliases(packageDir: string) {
  return SHARED_DEPENDENCIES.map((name) => ({
    find: new RegExp(`^${name.replace(/\./g, '\\.')}(?=/|$)`),
    replacement: resolve(packageDir, 'node_modules', name),
  }));
}

// テストの fetch モック (shared/test/setup.ts) がフォントを読む場所。
export function sharedTestEnv(packageDir: string) {
  return { EQUASHARE_FONTS_DIR: resolve(packageDir, 'public/fonts') };
}
