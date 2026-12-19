# Herdr Ultimate Sidebar

Herdr Ultimate Sidebar replaces the built-in Spaces and Agents panels with a sidebar that shows machine load, Git status, listening ports, and agent activity at a glance. Install either panel on its own or use both together.

![Herdr Ultimate Sidebar](preview.png)

## Install

Requires Herdr app 0.1.16 or newer. Run these commands from a clone of this repository or an extracted [GitHub Release](https://github.com/jwu/herdr-sidebar-mods/releases).

```sh
mkdir -p ~/.config/herdr-app/mods
cp -R mods/sidebar-spaces mods/sidebar-agents ~/.config/herdr-app/mods/
herdr-app do layout.clone '{"name":"main","as":"sidebar"}'
```

In `~/.config/herdr-app/layouts/sidebar.json`, replace the `spaces` block’s `content` with `{ "mod": "sidebar-spaces" }` and the `agents` block’s `content` with `{ "mod": "sidebar-agents" }`. Keep the sidebar block’s `"id": "sidebar"`.

On Herdr App 0.1.19 and later, cloning the current `main` gives you the native tab style, where the active tab joins the terminal surface. To bring that style to an older personal setup, clone the current `main` under a fresh name and make the same two substitutions. Keep the `sheet-tabs` block and the pane frame from the new layout so they share the same surface.

### Optional pane header

`pane-header` shows the program icon, pane name, short `hc` terminal ID, and working directory. On Herdr App 0.1.17 and later, names set with **Rename** take precedence. Click the ID to copy the full address, including the machine name for a remote terminal. For example, ask an agent to run `hc read t7 --lines 100` to see the pane’s recent output. A child terminal with a live parent also has a **Send back** button that parks the child.

```sh
mkdir -p ~/.config/herdr-app/mods
cp -R mods/pane-header ~/.config/herdr-app/mods/
```

In your personal layout, set `content.pane.header.content.mod` to `pane-header` on the block whose `content.tab` is `"active"`. On Herdr App 0.1.19 and later, keep or add `"program_background": true` inside `header` so the header follows the program’s background when Herdr provides one. If the block has no pane header, add this to its `content` object alongside `"tab": "active"`.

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

### Ready-to-use layout

The bundled `main-mine` layout requires Herdr App 0.1.19 or later. It follows your global theme and includes a custom tab bar and pane header, the native machine menu, and 8 px gaps between panes and around the work area. The footer shows the machine name or IP, Git branch, and a shortcut to Herdr Settings. In a narrow sidebar, hover over the machine icon for details.

Run these commands from the project or unpacked release directory to install all five mods, both layouts, and One Half Dark.

```sh
sh scripts/install.sh
herdr-app do layout.switch '{"name":"main-mine"}'
```

For a terminal-only view without a sidebar, switch to `terminals-one-half-dark`. It uses One Half Dark by default.

The installer updates the bundled mods and keeps any existing layout or theme with the same name. To try the updated bundled layout alongside yours, copy it to a fresh filename in `layouts/` and switch to that name. To use One Half Dark with an existing layout, copy the theme file and select `one-half-dark` in Herdr’s theme picker.

## Features

- **Spaces**
  - See CPU and memory usage for each local or remote machine.
  - See Git branches, upstreams, and worktree status next to each space.
  - Expand child terminals and see listening ports for each space.

  <img src="docs/spaces.webp" alt="Spaces panel showing machine load, Git branches, child terminals, and listening ports" width="340">

- **Agents**
  - See how many agents have panes in the Agents heading, and see status, working folder, and Git context in each row.
  - Sort and pin agents, and expand child sessions.
  - Mark an agent you looked at as unread to come back to it later.
  - See the number of blocked, finished, or unread agents on the macOS Dock badge.

  <img src="docs/agents.webp" alt="Agents panel showing agent rows, child sessions, and Git status" width="340">

## Usage

- Drag machine headers to reorder them. To make `Ctrl+1` through `Ctrl+9` follow the visible Spaces order, map them to `sidebar-spaces.pick1` through `sidebar-spaces.pick9` under `layout:sidebar` in `~/.config/herdr-app/keys.json`.
- Click a listening port to open it locally or copy its address if it’s on a remote machine.
- Click the sliders icon in the **Spaces** header to open Sidebar settings. If the current layout has **Agents** and no `sidebar-spaces` block, the sliders icon appears beside the Agents sort button.
- Click the coffee cup in the **Local** header to keep your Mac awake.
- On Herdr App 0.1.18 and later:
  - To jump to agents in the order the Agents panel lists them, bind keys to `agent.select:1`, `agent.select:2`, and so on in `keys.json`. Pinned agents come first.
  - Spaces adds **Sidebar settings** and **Keep this Mac awake (toggle)** to the command palette. Agents adds **Sort agents by priority** and **Group agents by space**.
  - The sidebar stops polling machines, ports, and Git while the window is minimized or hidden.
- A pane renamed with **Rename** shows its name in the Agents panel instead of its folder.
- Every 6 hours the sidebar asks GitHub's public releases API whether a newer release is out. Nothing about you is sent, and nothing is downloaded or installed. When there is one, a toast appears once and the Sidebar settings button shows a dot. **Updates** in Sidebar settings links the release and copies a line you can give your agent to update the mods. Turn off **Check for updates automatically** to stop automatic checks. You can still use **Check now**.
- Hover an idle agent and click the crossed-out eye to mark it unread. It moves to the **Unread** section and shows an unread dot in Agents, Spaces, and the pane header. Click the check on its row, or the double check on the Unread heading, to mark it read. A new turn always clears the mark. In Sidebar settings, **Clear unread when** chooses whether leaving the agent and coming back also clears it, and **Unread color** picks its color.
- In a large repository, two Git settings make the sidebar's change counts, and your own `git status`, much faster. Run them in the repository: `git config feature.manyFiles true` (a smaller index and a cache of untracked folders) and, on macOS or Windows, `git config core.fsmonitor true` (Git watches the files instead of checking each one). The sidebar uses the repository's own `core.fsmonitor` setting.
- To limit Git scanning for specific folders or large monorepos, set `sidebar.git.pathModes` in `~/.config/herdr-app/shared.json` as a map of path prefixes to `"off"` (no Git commands or folder watches), `"refs"` (branch, upstream, and ahead/behind only, without working-tree `git status`), or `"full"` (default). Prefix a path with `<machine>:` to match a single remote machine; the longest matching prefix wins:

  ```json
  "sidebar.git.pathModes": {
    "/srv/monorepo": "refs",
    "/srv/monorepo/packages/app": "full",
    "vps:/srv/archive": "off"
  }
  ```

## License

[Apache-2.0](LICENSE). Based on Herdr’s bundled Spaces, Agents, pane header, and tab bar mods. The tab bar adapts `sheet-tabs` from [Herdr App 0.1.20](https://github.com/herdrdev/herdr-app/tree/v0.1.20/defaults/mods/sheet-tabs). The bundled theme adapts [One Half](https://github.com/sonph/onehalf), which is [MIT licensed](themes/one-half.LICENSE.txt).
