# Herdr Ultimate Multi-Agent Sidebar

**English** · [简体中文](README.zh-CN.md)

Run [Herdr](https://herdr.dev/) across multiple machines? Use **Spaces** to find the right checkout by host, branch and port. Use **Agents** to see which session needs an answer, even when it’s a child working in the background.

[Watch two Pi agents review a change in the Agents panel](https://jwu.github.io/en/pi-herdr/). [我的 Herdr 配置](https://jwu.github.io/setup/herdr/)

**Try the full layout** · [Herdr App](https://herdr.dev/) 0.1.19+ · [Just one panel](#install) · [Manual install](#ready-to-use-layout)

On the machine running Herdr App, paste this into your coding agent.

```text
Read ~/.config/herdr-app/AGENTS.md and add this layout without overwriting my files:
https://github.com/jwu/herdr-sidebar-mods/tree/main
Note my current layout and check the mods.
Switch to the new layout and give me the command to switch back.
```

[![Ultimate Multi-Agent Sidebar showing 32 agents across 8 machines with simulated data. Open the full panel view.](docs/sidebar-wide.png)](docs/sidebar-full.png)

[See all eight machines](docs/sidebar-full.png) · [See the full Herdr window](https://jwu.github.io/public/herdr/workspace.webp)

The demo uses simulated data and shows both panels side by side for comparison. The bundled layout puts Spaces above Agents. You can also [add either panel to your own layout](#add-panels-to-your-own-layout).

[Spaces](#spaces) · [Agents](#agents) · [Sidebar settings](#sidebar-settings) · [Large repositories](#large-repositories)

## Install

In the [Herdr Gallery](https://herdr.dev/gallery/), search for `jwu` under **Layouts** for **Ultimate Multi-Agent Sidebar**, or under [**Mods**](https://herdr.dev/gallery/?type=mods) for either panel. To try just one panel in a copy of your layout, send your agent one of the prompts below. Both panels work with Herdr App 0.1.16+.

**[Ultimate Spaces](https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-spaces)** · Find a project by machine, branch and port.

```text
Read ~/.config/herdr-app/AGENTS.md and add this mod to a copy of my layout:
https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-spaces
Keep my files intact, check the mod, switch to the copy and tell me how to switch back.
```

**[Ultimate Agents](https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-agents)** · See who needs a reply and which child tasks are still running.

```text
Read ~/.config/herdr-app/AGENTS.md and add this mod to a copy of my layout:
https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-agents
Keep my files intact, check the mod, switch to the copy and tell me how to switch back.
```

**Switch back** · Before trying a layout, run `herdr-app status` and note the `layout` value. If it was `main`, use the command below. For a custom layout, replace `main` with the name you noted.

```sh
herdr-app do layout.switch '{"name":"main"}'
```

### Ready-to-use layout

Note your current layout with `herdr-app status` before installing. **The script updates all five mods in place.** Back up any local edits to them first. Existing layouts and themes are preserved. Switching back leaves the updated mods in place.

For the full sidebar, tab bar, pane headers and workspace footer, use **Herdr App 0.1.19 or later**. Download and extract the [latest release](https://github.com/jwu/herdr-sidebar-mods/releases/latest) or clone this repository. From the extracted directory or repository root, run:

```sh
sh scripts/install.sh &&
herdr-app do layout.switch '{"name":"main-mine"}'
```

The installer adds any missing layouts and the One Half Dark theme. To try a newer bundled layout alongside your own, copy the bundled JSON file into `~/.config/herdr-app/layouts/` under a new name and switch to that name.

- `main-mine` follows your global theme. Choose `one-half-dark` in Herdr’s theme picker to match the screenshot. The layout keeps the native machine menu and leaves an 8 px gap between panes and around the work area.
- `terminals-one-half-dark` hides the sidebar and uses One Half Dark by default.

Prefer your existing layout? [Install just the sidebar panels](#add-panels-to-your-own-layout) or [add the pane header](#optional-pane-header).

## Features

These animations show the sidebar up close. Click an animation to watch the full window in action. The agent examples use Pi with the One Half Dark theme.

### Spaces

Each machine has its own list of workspaces. If you run the same project on two machines, check the machine name, branch, and port before opening a terminal. Expand a workspace to inspect its terminals and their children.

#### Machine load and connection status

The connection dot is green when connected, yellow while connecting, and red when unreachable. The CPU graph and memory bar turn yellow at 70% and red at 85%. On macOS, click the coffee cup beside **Local** to prevent idle sleep.

[<img src="docs/demos/machine.gif" alt="Connection indicator, CPU history, and memory bar" width="480">](https://jwu.github.io/public/herdr/machine.mp4)

#### Git status

In `main ▸ origin`, `main` is the branch and `origin` is the remote. `*3` means three changed files. `↑2 ↓1` means two commits ahead of the upstream and one behind. A red cross counts files with merge conflicts.

[<img src="docs/demos/git.gif" alt="Branch two commits ahead and one behind its upstream" width="480">](https://jwu.github.io/public/herdr/git.mp4)

#### Listening ports

Start a preview server and its port appears under the workspace on the next refresh. Click a local port to open it in your browser. Click a remote port to copy the host and port.

[<img src="docs/demos/port.gif" alt="Port 4018 appears under Blog when the preview server starts" width="480">](https://jwu.github.io/public/herdr/port.mp4)

#### Drag to reorder machines and workspaces

The [sidebar shortcuts](#keyboard-shortcuts) follow the visible order, so dragging `editor` from second to first changes its shortcut from `Ctrl+2` to `Ctrl+1`.

[<img src="docs/demos/reorder.gif" alt="Drag build-box above Local, select editor with Ctrl+2, then drag editor above docs and select it with Ctrl+1" width="480">](https://jwu.github.io/public/herdr/reorder.mp4)

### Agents

Click the sort button to switch between **Priority** and **Grouped by space**. Pinned agents stay at the top. Click a row to jump to its pane. A name set with **Rename** takes the place of the working folder. The heading counts agents with panes. On macOS, the Dock badge counts agents in **Needs you**, **Done**, and **Unread**.

#### Track child agents

In **Priority** view, a child that needs attention can move its parent up the list. Expand the parent to see which child is waiting.

[<img src="docs/demos/agents.gif" alt="A parent shows a yellow dot while its child is working, then both turn green" width="480">](https://jwu.github.io/public/herdr/agents.mp4)

| Section | What to look for |
| --- | --- |
| **Needs you** | A red exclamation mark flags a question or approval request. |
| **Done** | A green dot means the agent has replied. A **solid yellow dot** means the parent has replied and a child is still working. |
| **Unread** | A reply you marked for later. You can choose the dot color in settings. |
| **Working** | A **spinning yellow ring** marks an agent that is still running. |
| **Idle** | An empty circle marks an agent waiting for the next message. |

#### Mark and pin conversations

Hover over a top-level row to pin it. On an idle agent, click the crossed-out eye to mark the conversation unread. The mark appears in Agents, Spaces, and the pane header. Click the check on one row or the double check on the **Unread** heading to clear it. A new turn always clears the mark.

[<img src="docs/demos/agent-hover.gif" alt="Mark a conversation unread, mark it read, then pin and unpin it" width="480">](https://jwu.github.io/public/herdr/agent-hover.mp4)

With terminal IDs visible, hover over a parent or child to copy its address. For a background child, **Keep as tab** opens a tab you can inspect. Use **Send back** in the pane header to return it to the background. The child keeps running under its parent. **Close terminal** stops the child and adds a finished terminal record to the machine’s trash.

### Tabs and pane headers

<img src="https://jwu.github.io/public/herdr/tabs.webp" alt="Tests is working and Docs has a reply, even with the sidebar hidden" width="520">

With the sidebar hidden, `sheet-tabs-mine` still shows activity on each tab. Drag a tab left or right and release it on another tab to reorder it within the current workspace. For example, drag **Docs** onto **Tests** to put **Docs** second. The tab bar also remembers the **Files** or **Changes** panel for each workspace.

![Pane header with a custom name, terminal ID, working directory, and preview port](https://jwu.github.io/public/herdr/addresses.webp)

Click the short ID in `pane-header` to copy the full terminal address, including the machine name for a remote session. For example, run `hc read t1 --lines 100` to inspect recent output from the preview server above. On Herdr App 0.1.17 or later, a name set with **Rename** takes precedence over the program name.

The [workspace footer](https://jwu.github.io/public/herdr/footer.webp) shows the current machine or IP address and Git branch. Hover over the machine icon in a narrow sidebar for details. The gear opens Herdr’s global settings.

## Usage

### Sidebar settings

Click the sliders beside **Spaces**. If your layout only has **Agents**, look beside its sort button.

<a href="https://jwu.github.io/public/herdr/settings-entry.webp"><img src="https://jwu.github.io/public/herdr/settings-entry.webp" alt="Sliders button next to Spaces" width="68.7%"></a> <a href="docs/sidebar-settings.png"><img src="docs/sidebar-settings.png" alt="General, Spaces, Agents, and Updates settings" width="30%"></a>

- **General** controls status icons, Git information, and terminal IDs.
- **Spaces** controls machine load, listening ports, and the macOS coffee cup.
- **Agents** controls sorting, child expansion, and unread color. **Clear unread when** determines whether returning to an agent clears its mark.
- **Updates** checks GitHub’s public releases API every six hours. A newer release triggers a one-time notification and a dot on the settings button. Open **Updates** for the release link and instructions you can copy to an agent. The check sends no workspace data and installs nothing. Disable **Check for updates automatically** to use **Check now** on demand. **Give feedback** opens a new public issue for you to review and submit.

Click **Star on** next to the GitHub logo in the settings header to open the repository.

### Keyboard shortcuts

Map `Ctrl+1` through `Ctrl+9` to `sidebar-spaces.pick1` through `sidebar-spaces.pick9` under `layout:sidebar` in `~/.config/herdr-app/keys.json`. The shortcuts follow the visible order even after you drag a machine to a new position.

On Herdr App 0.1.18 or later, bind `agent.select:1`, `agent.select:2`, and so on to follow the Agents list, including pinned agents. Spaces adds **Sidebar settings** and **Keep this Mac awake (toggle)** to the command palette. Agents adds **Sort agents by priority** and **Group agents by space**.

### Large repositories

On Herdr App 0.1.18 or later, the sidebar pauses machine, port, and Git polling while the window is hidden or minimized.

To skip working-tree scans but keep branch and sync information, add `sidebar.git.pathModes` to `~/.config/herdr-app/shared.json`. The longest matching path prefix wins. Prefix a path with a machine name to limit the rule to that machine.

```json
{
  "sidebar.git.pathModes": {
    "/srv/monorepo": "refs",
    "/srv/monorepo/packages/app": "full",
    "vps:/srv/archive": "off"
  }
}
```

Here, `refs` reads the branch, upstream, and ahead/behind counts. The nested `app` directory uses `full`, the default, which includes working-tree changes. On `vps`, `off` disables Git commands and folder watches for the archive.

To speed up change counts and `git status`, try `git config feature.manyFiles true` in the repository. It enables a smaller index and an untracked directory cache. On macOS or Windows, `git config core.fsmonitor true` lets Git watch for file changes. The sidebar respects the repository’s `core.fsmonitor` setting.

## Manual installation

### Add panels to your own layout

For a single panel, give your agent the [Ultimate Spaces](https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-spaces) or [Ultimate Agents](https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-agents) folder and ask it to add the panel to a copy of your layout. Each folder includes the mod, its recipe and a preview.

The two sidebar panels require **Herdr App 0.1.16 or later**. Run these commands from a clone or an extracted release. To install just one panel, omit the other mod from the copy command and leave its layout block unchanged.

```sh
mkdir -p ~/.config/herdr-app/mods
cp -R mods/sidebar-spaces mods/sidebar-agents ~/.config/herdr-app/mods/
herdr-app do layout.clone '{"name":"main","as":"sidebar"}'
```

In `~/.config/herdr-app/layouts/sidebar.json`, replace the `spaces` block’s `content` with `{ "mod": "sidebar-spaces" }` and the `agents` block’s `content` with `{ "mod": "sidebar-agents" }`. Keep the sidebar block’s `"id": "sidebar"`.

Activate the edited layout:

```sh
herdr-app do layout.switch '{"name":"sidebar"}'
```

On Herdr App 0.1.19 or later, the active tab in the default `main` layout joins the terminal surface. To get that style in an older setup, clone the current `main` under a fresh name, make the same substitutions, and keep its `sheet-tabs` block and pane frame.

### Optional pane header

To add [terminal IDs and child controls](#tabs-and-pane-headers) to an existing layout, copy the mod from a clone or extracted release.

```sh
mkdir -p ~/.config/herdr-app/mods
cp -R mods/pane-header ~/.config/herdr-app/mods/
```

In your personal layout, set `content.pane.header.content.mod` to `pane-header` on the block whose `content.tab` is `"active"`. On Herdr App 0.1.19 and later, keep or add `"program_background": true` inside `header` so the header follows the program’s background when Herdr provides one. If the block has no pane header, add the following entry alongside `"tab": "active"`.

```json
"pane": {
  "header": {
    "content": { "mod": "pane-header" },
    "reveal": "always",
    "height": 30,
    "position": "top"
  }
}
```

## License

[Apache-2.0](LICENSE). Based on Herdr’s bundled Spaces, Agents, pane header, and tab bar mods. The tab bar adapts `sheet-tabs` from [Herdr App 0.1.20](https://github.com/herdrdev/herdr-app/tree/v0.1.20/defaults/mods/sheet-tabs). The bundled theme adapts [One Half](https://github.com/sonph/onehalf), which is [MIT licensed](themes/one-half.LICENSE.txt).
