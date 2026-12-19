import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

test("the full installer preserves existing themes and layouts on reinstall", {
  skip: process.platform === "win32",
}, t => {
  const home = mkdtempSync(join(tmpdir(), "herdr test "));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const install = () => execFileSync("sh", [fileURLToPath(new URL("../scripts/install.sh", import.meta.url))], {
    cwd: home, env: { ...process.env, HERDR_APP_HOME: home },
  });
  const read = path => readFileSync(join(home, path), "utf8");
  install();
  for (const name of ["sidebar-spaces", "sidebar-agents", "sidebar-workspace-status", "pane-header", "sheet-tabs-mine"]) {
    assert.ok(read(`mods/${name}/main.js`));
  }
  const layout = JSON.parse(read("layouts/main-mine.json"));
  assert.equal(layout.theme, undefined);
  assert.match(JSON.stringify(layout), /"mod":"sidebar-workspace-status"/);
  const terminals = JSON.parse(read("layouts/terminals-one-half-dark.json"));
  assert.equal(terminals.theme, "one-half-dark");
  const files = ["layouts/main-mine.json", "layouts/terminals-one-half-dark.json", "themes/one-half-dark.json"];
  for (const file of files) {
    JSON.parse(read(file));
    writeFileSync(join(home, file), "custom");
  }
  install();
  for (const file of files) assert.equal(read(file), "custom");
});
