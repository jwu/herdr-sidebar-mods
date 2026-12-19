// Gallery indexes real files under each package's mods/ directory.
// Keep the editor-only typings in the source tree.
import { copyFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';

for (const panel of ['spaces', 'agents']) {
  const source = new URL(`../mods/sidebar-${panel}/`, import.meta.url);
  const target = new URL(`../packages/ultimate-${panel}/mods/sidebar-${panel}/`, import.meta.url);
  const names = readdirSync(source).filter(name => name.endsWith('.js') || name.endsWith('.svg') || name === 'mod.json');
  mkdirSync(target, { recursive: true });
  for (const name of names) copyFileSync(new URL(name, source), new URL(name, target));
  for (const name of readdirSync(target)) {
    if (!names.includes(name) && /\.(js|svg)$/.test(name)) unlinkSync(new URL(name, target));
  }
}
