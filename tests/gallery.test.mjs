import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

for (const panel of ['spaces', 'agents']) {
  test(`Gallery ${panel} matches the installable mod`, () => {
    const source = new URL(`../mods/sidebar-${panel}/`, import.meta.url);
    const pkg = new URL(`../packages/ultimate-${panel}/`, import.meta.url);
    const target = new URL(`mods/sidebar-${panel}/`, pkg);
    const runtime = dir => readdirSync(dir).filter(name => !['gpui-kit.d.ts', 'jsconfig.json', '.DS_Store'].includes(name)).sort();
    const hint = 'Run node scripts/gallery.mjs and commit the generated files';
    assert.deepEqual(runtime(target), runtime(source), hint);
    for (const name of runtime(source)) {
      assert.ok(readFileSync(new URL(name, source)).equals(readFileSync(new URL(name, target))), `${name}: ${hint}`);
    }
    const recipe = readFileSync(new URL('RECIPE.md', pkg), 'utf8');
    assert.ok(Buffer.byteLength(recipe) < 65536);
    assert.match(recipe, /^# Ultimate (Spaces|Agents)\n/);
    assert.match(recipe, /!\[.+?\]\(preview\.png\)/);
    assert.equal(readFileSync(new URL('preview.png', pkg)).readUInt32BE(), 0x89504e47);
  });
}
