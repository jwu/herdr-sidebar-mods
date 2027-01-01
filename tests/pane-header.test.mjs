import assert from "node:assert/strict";
import test from "node:test";
import { loadMod, uiState } from "./load-mod.mjs";

test("the hover pencil opens Rename for its own pane without focusing it", () => {
  const commands = [];
  const { createInstance } = loadMod("pane-header", {
    panes: () => [{ pane: "p1", focused: true }, { pane: "p2" }],
    props: () => ({ pane: "p2" }),
    run: (command, args) => commands.push([command, args.pane, args.name]),
  });
  const view = createInstance();
  view.init();
  const pencil = () => uiState(view.render()).children.map(uiState)
    .find(child => child?.id === "ph-rename-p2");
  const hover = uiState(view.render()).handlers.on_hover;
  assert.equal(pencil(), undefined);
  hover(true, { notify() {} });
  let stopped = false;
  pencil().handlers.on_click({}, { stop_propagation() { stopped = true; } });
  assert.ok(stopped);
  assert.deepEqual(commands, [["pane.rename", "p2", undefined]]);
  hover(false, { notify() {} });
  assert.equal(pencil(), undefined);
});

test("the pane title prefers a custom name and falls back after it is cleared", () => {
  const pane = {
    pane: "p1",
    name: "Review",
    program: { agent: true, name: "Pi" },
    title: "Terminal title",
  };
  const { createInstance } = loadMod("pane-header", {
    panes: () => [pane],
    props: () => ({ pane: pane.pane }),
  });
  const view = createInstance();
  view.init();

  const title = () => uiState(uiState(view.render()).children[0]).children[0];
  assert.equal(title(), "Review");

  pane.name = null;
  assert.equal(title(), "Pi");

  delete pane.name;
  assert.equal(title(), "Pi");
});

test("the pane header shows the folder alone and lets Herdr paint a program background", () => {
  const pane = { pane: "p1", terminal: "t1", cwd: "/home/me/project", branch: "main" };
  const header = { position: "bottom" };
  const { createInstance, herdr } = loadMod("pane-header", {
    panes: () => [pane],
    props: () => ({ pane: pane.pane }),
    home: () => "/home/me",
    layout: () => ({ content: { tab: "active", pane: { header } } }),
  });
  const view = createInstance();
  view.init();

  const legacy = uiState(view.render());
  assert.ok(legacy.calls.some(([method, value]) => method === "bg" && value === herdr.theme().background));
  assert.ok(legacy.calls.some(([method]) => method === "border_t"));
  assert.ok(legacy.children.some(child => uiState(child)?.children.includes("~/project")));

  header.program_background = true;
  const normal = uiState(view.render());
  assert.ok(normal.calls.some(([method]) => method === "bg"));
  assert.ok(!normal.calls.some(([method]) => method === "border_t"));

  for (const [background, foreground] of [["#ffffff", "#000000"], ["#000000", "#ffffff"]]) {
    pane.program_background = background;
    const themed = uiState(view.render());
    assert.ok(!themed.calls.some(([method]) => method === "bg"));
    assert.ok(themed.children.some(child => uiState(child)?.calls.some(
      ([method, value]) => method === "text_color" && value === foreground,
    )));
  }
});

test("the pane header shows an agent marked unread until its next turn", () => {
  const pane = { pane: "p1", terminal: "t1", status: "done", program: { agent: true, name: "Pi" }, title: "Pi" };
  const term = { address: "t1", state: "live", status: "done", turn: 1 };
  const marks = { t1: { left: true, turn: 1 } };
  const { createInstance, herdr } = loadMod("pane-header", {
    panes: () => [pane],
    props: () => ({ pane: pane.pane }),
    terminals: () => [term],
    shared: key => key === "sidebar.unread" ? marks : undefined,
  });
  const view = createInstance();
  view.init();
  const dots = () => {
    const out = [];
    const walk = n => { const s = uiState(n); if (!s) return; out.push(...s.calls.filter(([m]) => m === "bg").map(([, c]) => c)); s.children.forEach(walk); };
    walk(view.render());
    return out;
  };
  assert.ok(dots().includes(herdr.theme().ansi1));
  term.turn++;
  assert.ok(!dots().includes(herdr.theme().ansi1));
  assert.ok(dots().includes(herdr.theme().done));
});

test("the pane header uses the unread color chosen in sidebar settings", () => {
  const pane = { pane: "p1", terminal: "t1", status: "done", program: { agent: true, name: "Pi" }, title: "Pi" };
  const term = { address: "t1", state: "live", status: "done", turn: 1 };
  const values = { "sidebar.unread": { t1: { left: true, turn: 1 } }, "sidebar.agents.unreadColor": "purple" };
  const { createInstance, herdr } = loadMod("pane-header", {
    panes: () => [pane],
    props: () => ({ pane: pane.pane }),
    terminals: () => [term],
    shared: key => values[key],
  });
  const view = createInstance();
  view.init();
  const colors = [];
  const walk = n => { const s = uiState(n); if (!s) return; colors.push(...s.calls.filter(([m]) => m === "bg").map(([, c]) => c)); s.children.forEach(walk); };
  walk(view.render());
  assert.ok(colors.includes(herdr.theme().ansi5));
});
