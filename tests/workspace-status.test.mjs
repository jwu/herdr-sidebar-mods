import test from "node:test";
import assert from "node:assert/strict";
import { loadMod, uiState } from "./load-mod.mjs";

test("footer keeps the last known address and shows the branch in compact mode", async () => {
  let width = 268;
  const machines = [
    { name: "dev", target: "ssh://user@[2001:db8::1]:22" },
    { name: "dev", target: "192.0.2.2", temporary: true },
  ];
  const { createInstance, context, herdr } = loadMod("sidebar-workspace-status", {
    checking: () => false,
    updates: () => ({}),
    layout: () => ({ children: [{ id: "sidebar", size: { px: width } }] }),
    spaces: () => [{ active: true, machine: "dev", branch: "feature" }],
    hc: async () => ({ code: 0, stdout: JSON.stringify({ machines }) }),
  });
  const footer = createInstance();
  footer.init({}, context);
  await context.flush();
  assert.equal(footer.machineIps.get("dev"), "2001:db8::1");
  assert.match(JSON.stringify(footer.render()), /feature/);

  herdr.hc = async () => ({ code: 1 });
  await context.tick();
  await context.flush();
  width = 120;
  const [icon, settings] = uiState(footer.render()).children;
  assert.match(JSON.stringify(uiState(icon).calls), /dev · 2001:db8::1 · feature/);
  assert.equal(uiState(settings).id, "footer-herdr-settings");
});
