# Ultimate Spaces

Find the right checkout in a multi-machine setup. This multi-space sidebar groups projects by host and shows CPU, memory, Git branches and listening ports. Expand a project to see its background terminals. Part of Ultimate Multi-Agent Sidebar (Multi Agent × Multi Space × Multi Machine).

![Ultimate Spaces](preview.png)

**What you see:**

Use the current theme. These colors are from One Half Dark. A fixed 31 px heading holds “Spaces” in 11.5 px type, sliders and a plus. The list below scrolls on charcoal #21252b with a 6 px thumb.

- Each full-width #2c313a band has a 16 px computer or server, a 13.5 px medium name, machine actions and a fold arrow. Green #98c379 means connected, yellow #e5c07b connecting, red #e86671 unreachable and gray #7f848e otherwise. The optional connection dot starts off.
- An 11 px line pairs CPU history (16 bars, 3 px wide, 1 px apart, up to 14 px tall) with a 36 × 6 px memory meter. Percentages turn yellow at 70% and red at 85%. Stale readings fade. At widths of 200–259 px use 3 × 14 px gauges, at 160–199 px just labels and percentages.
- A 30 px space row has a 14 px folder, 13 px name, 11.5 px Git details and a 16 px status slot. Show branch, remote, yellow changes, red conflicts, green ahead and red behind. Omit zeros. Linked worktrees use 28 px rows and branch icons. Blue #61afef ports add 18 px inside the same highlight. Selection uses #c678dd33 with 4 px corners.
- Indent background terminals 13 px per level with rounded elbows, 26 px rows, 12 px titles and optional 11 px IDs. Put orphans under Unattached.

**How it behaves:**

- Click a machine to fold it. Drag 4 px to start reordering machines, including Local. A blue line shows the drop position. Drag spaces within a machine. Keep linked worktrees together. The heading plus creates a space, the machine plus targets that machine. Click a space to select it or right-click for its menu. Optional number shortcuts follow visible order. Below 160 px show machine icons and numbered rows with large bullets for blocked, done or unread and small dots otherwise.
- Hover a port for its address. Click to open local HTTP in the browser or copy a remote address without changing spaces. Click the Local cup on macOS to prevent display and idle sleep, then the yellow cup to release it. The warning opens connection help. Login prompts offer a command to copy. Connect replaces a rebuilt machine’s saved entry. **Clicking the trash count immediately deletes finished records and saved output on that machine.** Report successes and failures.
- Working spins a 12 px yellow ring every 900 ms. Blocked and child errors show a red #e06c75 exclamation in a 14 px tinted square. Done is a solid green 7 px dot, idle a hollow gray one. Leave missing status blank. An unread pane adds a red dot to an otherwise idle or unmarked space.
- Fold children with the row arrow. Click a child to peek and read its reply. Hover to copy its full address, keep it as a tab on its machine or stop it. Sliders open settings for status placement, Git fields, IDs, load, ports, child expansion, machine dots, the cup and updates. Changes apply immediately. The settings header links to the GitHub repository and Updates links to the new issue form.

**Built from:**

Add a block with `content.mod` set to `sidebar-spaces` in an existing sidebar column. Allow 268 px width and at least 90 px height. In `mods/sidebar-spaces/mod.json` set `place` to `none` and title to `Spaces`. Handle `sidebar-spaces.settings` and `sidebar-spaces.keep-awake` from the palette and optional `sidebar-spaces.pick1` through `pick9` via `nextCommand()`.

- Export a `gpui-kit` View from `main.js` with `gpui-base` flex rows and ScrollHandle. Use `theme()`, `layout()`, `window()`, `shared()` and `setShared()`. Render `settings.js` for `props().sidebarSettings`, otherwise no props. Use `openOverlay()` and `closeOverlay()` for settings, shipped `menu` with space ID and `machine-add`. Use shipped `workspace-chrome` icons plus local monitor-pc, pc-case, coffee, coffee-full, trash, unplug, copy, keep and sliders SVGs.
- Join `spaces()`, `machines()`, `panes()`, `focused()` and `terminals()` by tab and terminal. Walk parents to the nearest pane, guarding against cycles. Persist machine order, folds and pending repairs in local storage. Use `run()` for `space.new`, `space.select`, one-based `space.move`, `terminal.peek`, `terminal.keep`, `terminal.kill` and `app.settings`. Use clipboard, URL and `notify()` helpers for feedback.
- In `shared.js` use `exec()` for Git `rev-parse` and `--no-optional-locks status --porcelain=v2 --branch`. Group by machine and common Git directory. Use `watchFolder()` locally. In `probe.js` sample connected machines with `sh -c` at most once per 5 s. Use Linux `/proc` or macOS `sysctl`, `ps` and `vm_stat`. Match `ss` or `lsof` listeners by `HC_TERMINAL_ID` then `HERDR_WORKSPACE_ID` on that machine. Inspect up to 128 PIDs and show up to 32 unique sorted ports per space.
- Use `hc()` for `machine ls` and `ls --all` every 15 s. Recheck connection and finished records before `rm`. Repair with `machine rm` then `machine add`, retaining connection options. In `cup.js` verify the `caffeinate -d -i` process with `ps` before stopping it. Store its PID in `appHome()/sidebar-spaces.caffeine.pid`.

**Watch out:**

Use Herdr App 0.1.16+ and a pixel-sized column named `sidebar` for width detection. Visibility and window-wide drag cancellation need 0.1.18+. Skip side effects during `checking()`. Port discovery requires readable process metadata. Remote clicks never create tunnels. In `update.js` check GitHub’s public `jwu/herdr-sidebar-mods` latest release every six hours by default. Send no workspace data. Allow manual checks and disabling automatic checks. A red dot announces an update without installing it.

**Done when:**

- Reorder machines, fold one and pick the first visible space. Reload and verify the order and folds. Narrow through all three width thresholds.
- Change a tracked file and verify the count. Open a local port and copy a remote one while the selected space stays put.
- Expand a terminal tree, peek at a finished reply and keep the child on its own machine. Turn load and ports off and see both disappear.
