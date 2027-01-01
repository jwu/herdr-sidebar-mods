// A pane's header, for layouts that frame their panes:
//   { "tab": "active", "pane": { "header": { "content": { "mod": "pane-header" } } } }
// Shows the program icon, pane name or terminal title, terminal ID, folder, and agent status.
// Buttons rename, split, zoom, close, or send a child terminal back to its parent.
// Props from the app: { pane, terminal }. Click the header to focus the pane.

import { View, div, svg, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { panes, props, run, theme, home, layout, terminals, shared } from "herdr";

// Marked unread in the Agents sidebar (sidebar.unread there): a resting agent
// shows a dot in the unread color until the sidebar clears the mark. The core keeps saying
// done after you look, so the mark's turn tells a new turn apart.
// The color the sidebar's settings chose for unread (sidebar.agents.unreadColor).
const UNREAD_COLORS = { red: "ansi1", yellow: "ansi3", blue: "ansi4", purple: "ansi5" };
const unreadColor = t => t[UNREAD_COLORS[shared("sidebar.agents.unreadColor")] ?? "ansi1"] ?? t.blocked;

const unreadMarked = (status, term) => {
  const marks = shared("sidebar.unread");
  const mark = term && marks && typeof marks === "object" ? marks[term.address] : null;
  return Boolean(mark) && (status === "idle" || status === "done") &&
    (term.turn ?? term.status_ms ?? null) === (mark.turn ?? null);
};

// Match the first visible tab frame, including the active child of a stack.
function paneFrame(node) {
  if (!node || node.hidden) return null;
  if (node.content?.tab && node.content.pane) return node.content.pane;
  let children = node.children ?? [];
  if (node.type === "stack") {
    const visible = children.filter(child => !child.hidden);
    children = [visible.find(child => child.id === node.active) ?? visible[0]];
  }
  for (const child of children) {
    const frame = paneFrame(child);
    if (frame) return frame;
  }
  return null;
}

function icon(p, size, color) {
  if (!p?.icon) return null;
  return p.tint ? svg(p.icon).size(size).flex_none().text_color(color) : image(p.icon).w(size).h(size).flex_none();
}

function folder(cwd) {
  if (!cwd) return "";
  const h = home();
  return cwd === h ? "~" : cwd.startsWith(h + "/") ? "~" + cwd.slice(h.length) : cwd;
}

// Herdr paints the program background behind the header. Match the contrast used by its tabs.
function programInk(background) {
  const rgb = [1, 3, 5].map(i => parseInt(background.slice(i, i + 2), 16));
  const linear = rgb.map(channel => {
    const srgb = channel / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  const light = 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  const ink = (light + 0.05) / 0.05 >= 1.05 / (light + 0.05) ? 0 : 255;
  const mix = weight => "#" + rgb.map(channel =>
    Math.round(channel + (ink - channel) * weight).toString(16).padStart(2, "0")
  ).join("");
  return { foreground: mix(1), dim: mix(0.78), hover: mix(0.12) };
}

export default class Pane extends View {
  init() { this.hovered = false; }

  me() {
    return panes().find((p) => p.pane === props()?.pane);
  }

  button(t, id, icon, command, args) {
    return div()
      .id(id)
      .p(3)
      .rounded(4)
      .text_color(t.dim)
      .hover((s) => s.bg(t.hover).text_color(t.foreground))
      .on_click((_e, cx) => {
        cx.stop_propagation();
        run(command, args);
      })
      .child(svg(`mods/pane-header/${icon}.svg`).size(14));
  }

  render() {
    const p = this.me();
    if (!p) return div();
    const base = theme();
    const background = p.program_background;
    const t = background ? { ...base, ...programInk(background) } : base;
    const title = p.title && p.title !== p.terminal && !/^t\d+$/.test(p.title) ? p.title : null;
    const name = p.name || ((p.program?.agent || p.program?.shell) && p.program.name) || title || p.program?.name || "shell";
    const pic = icon(p.program, 14, t.dim);
    const pane = p.pane;
    const all = p.terminal ? terminals() : [];
    const term = all.find(t => t.address === p.terminal);
    const st = unreadMarked(p.status, term) ? "unread" : p.status;
    const parent = term?.parent && all.find(t => t.address === term.parent);
    const header = paneFrame(layout())?.header;
    const bottom = header?.position === "bottom";
    const divider = !background && !header?.program_background;
    return h_flex()
      .id(`pane-head-${pane}`)
      .size_full()
      .px(10)
      .gap(8)
      .items_center()
      .when(!background, el => el.bg(t.background))
      .when(divider, el => el.border_color(t.border)
        .when(bottom, e => e.border_t(1))
        .when(!bottom, e => e.border_b(1)))
      .text_size(12)
      .on_hover((hovered, cx) => { this.hovered = hovered; cx.notify(); })
      .on_click(() => run("pane.focus", { pane }))
      .when(Boolean(pic), (el) => el.child(pic))
      .child(div().flex_none().truncate().max_w(260).font_medium().text_color(t.foreground).child(name))
      .when(Boolean(p.terminal), el => el.child(div().id(`ph-terminal-${pane}`)
        .flex_none().px(4).rounded(4).text_size(11).text_color(t.dim).cursor_pointer()
        .hover(s => s.bg(t.hover).text_color(t.foreground))
        .tooltip(`Copy terminal address: ${p.terminal}`)
        .on_click((_e, cx) => {
          cx.stop_propagation();
          cx.write_to_clipboard(p.terminal);
        })
        .child(p.terminal.split("/").at(-1))))
      .child(div().flex_1().truncate().text_color(t.dim).child(folder(p.cwd)))
      .when(st === "working", el => el.child(svg("mods/workspace-chrome/spinner.svg").size(12).flex_none().text_color(t.working).spin(900)))
      .when(st === "blocked", el => el.child(div().flex_none().px(6).h(18).flex().items_center().rounded(5).bg(t.blocked + "26").text_size(10.5).font_semibold().text_color(t.blocked).child("Needs you")))
      .when(st === "done", el => el.child(div().size(7).flex_none().rounded(4).bg(t.done)))
      .when(st === "unread", el => el.child(div().size(7).flex_none().rounded(4).bg(unreadColor(t))))
      .when(this.hovered, el => el
        .child(this.button(t, `ph-rename-${pane}`, "pencil", "pane.rename", { pane })
          .cursor_pointer().tooltip("Rename pane"))
        .child(this.button(t, `ph-r-${pane}`, "split-right", "pane.split", { direction: "right", pane }))
        .child(this.button(t, `ph-d-${pane}`, "split-down", "pane.split", { direction: "down", pane }))
        .child(this.button(t, `ph-z-${pane}`, p.zoomed ? "unzoom" : "zoom", "pane.zoom", { pane }))
        .child(this.button(t, `ph-x-${pane}`, "close", "pane.close", { pane })))
      .when(Boolean(parent), el => el.child(div().id(`ph-back-${pane}`)
        .flex_none().p(3).rounded(4).text_color(t.dim)
        .hover(s => s.bg(t.hover).text_color(t.foreground))
        .tooltip(`Send back to ${parent.name || parent.address}`)
        .on_click((_e, cx) => {
          cx.stop_propagation();
          run("terminal.park", { terminal: term.address });
        })
        .child(svg("mods/pane-header/send-back.svg").size(14))));
  }
}
