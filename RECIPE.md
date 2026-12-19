# Ultimate Sidebar

Ultimate Sidebar is a Herdr layout for working across machines. Find a project by branch, load or listening port in Spaces, then look down to Agents to see who needs an answer. On the right, curved tabs show activity above a sheet of rounded terminal panes. Each pane names its program, terminal and folder. The workspace footer keeps the current machine and branch in view.

![Ultimate Sidebar](preview.png)

**What you see:**

The main window has no separate title bar. A 268 px sidebar sits to the left of the work area, with a 1 px divider between them. The top 46 px on both sides doubles as a window drag area. The layout follows your global theme. Choose One Half Dark for the colors below. All measurements are in pixels.

- **Palette.** The window and sidebar are charcoal #21252b, terminal paper is #282c34, machine bands and popovers are #2c313a, raised controls are #333842. Borders and selections use #3b3f4c. Text is #abb2bf, muted #7f848e, dim #5c6370. Focus is blue #61afef. Hover adds #ffffff14. A selected space or focused agent has a purple #c678dd33 background with 4 px corners. A selected agent child uses #c678dd26.
- **Top left.** Herdr’s own workspace controls and machine menu sit above two equal-height lists. Each gets at least 90 px. Both scroll independently under fixed headings, with a 1 px divider between lists. The resting 6 px scrollbar thumb has 2 px of air on either side between the row highlight and the right edge.
- **Spaces.** A 31 px heading with an 11.5 px label has sliders and a plus on the right. Below it, each machine gets a square-edged, full-width band. A 16 px monitor and tower identify Local, a tower identifies a remote. The icon is green #98c379 when connected, yellow #e5c07b while connecting, red #e86671 when unreachable, muted otherwise. The name is 13.5 px medium. Beside it there may be a coffee cup, trash count, connection message, warning, plus and fold arrow. The optional 6 px connection dot starts off.
- **Machine load.** On a second line in 11 px type, CPU has a 16-sample history, oldest left, with 3 px bars, 1 px gaps and a 14 px maximum height. MEM has a 36 × 6 rounded bar. Each has a right-aligned percentage. Both use normal text below 70%, yellow from 70% and red from 85%. Stale numbers go gray. Missing CPU reads as a dash and missing memory drops out. At 200–259 px sidebar width the charts become 3 × 14 vertical gauges. At 160–199 px only the labels and numbers remain.
- **Projects.** Rows have 8 px left and 10 px right margins, 8 px inner padding, 8 px gaps and 1 px vertical margins. A 30 px row has a 14 px folder in a 20 px slot, a 13 px name, a fold arrow if there are background terminals, dim 11.5 px Git details and a 16 px status slot. Linked worktrees follow the main checkout with a 13 px branch icon and 28 px row height. A line like “main ▸ origin *3 ✘1 ↑2 ↓1” gives branch, remote, changed files in yellow, conflicts in red, commits ahead in green and behind in red. Zero counts disappear. Long names and branches share the space left by the counts. Blue ports such as “:3000 | :8080” appear in a clipped 18 px line of 10.5 px text inside the same highlight.
- **Terminal trees.** Live terminals without panes sit under the space of their nearest ancestor with a pane, or under Unattached on their machine. Dim 1.5 px lines, rounded elbows and 13 px indentation per level connect the 26 px rows. Each has a 14 px icon, 12 px title, optional 11 px short ID and status.
- **Agents.** The 41 px heading shows “Agents” and the number with panes, even when folded. A clock or layers button indicates the sort. Group headings are 30 px high with 11 px medium labels. A 20 px program icon and a 16 px status slot flank two lines. The first shows a 13 px folder name or the pane’s custom name, a child arrow and an 11 px age. The second shows a 12 px monitor or server icon, machine, short ID and Git details in 11 px type. Unfocused idle names are muted. Child rows use the terminal tree style with 12.5 px names. An empty list explains when agents report their status.
- **Footer.** A 32 px strip with a top border shows a 16 px machine icon, Local or the remote IP or name, a branch icon and branch when available, and a gear. Labels are muted 11.5 px. A 5 px blue dot on the gear means a Herdr app update is ready.
- **Tabs.** At the top right, 35 px tabs sit along the bottom of the 46 px strip. The row normally starts 18 px in. A 14 px program icon precedes a 12.5 px label capped at 170 px, then zoom and activity indicators when applicable. The active label is medium weight with a close button. Its 9 px top corners and two 9 px outward curves at the bottom join the tab visually to the sheet. Inactive labels are muted. A plus follows the tabs. Files, Changes and platform window buttons sit at the far end.
- **Sheet.** Leave 8 px at the sides and bottom and 8 px between panes and beside the optional right panel. Each pane, even a lone one, has 10 px corners and a 1 px border, blue on focus. Terminal padding is 6 px vertically and 18 px horizontally. Files and Changes share one initially hidden 368 px panel.
- **Pane headers.** Across the top 32 px of each pane, use 10 px side padding and 8 px gaps. Show a 14 px program icon, 12 px medium name capped at 260 px, 11 px short terminal ID, dim working directory with home shortened to “~”, then activity and controls. The branch lives in the footer. A program can supply the header background. For a lone or zoomed pane, the active tab takes that color too, with whichever of black or white has more contrast.

The alternative Terminals One Half Dark layout has no sidebar. It uses One Half Dark directly, 15 px type, a 38 px terminal bar and 38 px pane headers, 6 px outer padding, 8 px gaps and 12 px pane corners.

**How it behaves:**

Read activity from the sidebar, even across machines. The same marks appear on expanded space and agent rows where there is a status. A space with no status leaves its slot empty.

| State | What to look for |
| --- | --- |
| Needs you | A blocked agent has a red #e06c75 exclamation point in a translucent 14 px rounded square. The pane says “Needs you” in an 18 px badge. The tab has a 6 px red dot. Child terminal errors also use the blocked mark. |
| Done | A solid 7 px green #98c379 dot marks a reply. Tabs use 6 px. A focused agent that changes from Done to idle can keep its place in Done until you leave. |
| Partial done | In Agents, a root that has replied while any live descendant is working gets a solid 7 px yellow #e5c07b dot. It still counts as Done. |
| Unread | A manually marked conversation has a 7 px dot, red #e86671 by default, also visible in its pane header. A space shows it for a marked pane when the space is idle or has no other status. |
| Working | A yellow 12 px ring turns once every 900 ms in the lists, pane header and tab. |
| Idle | A hollow 7 px circle with a 1.5 px #5c6370 stroke in the sidebar. There is no idle mark in the pane header or tab. |

**Machines and spaces**

- Click a machine band to fold or unfold it. Local appears even on its own. Drag any band, including Local, onto another to save the machine order. A 4 px move starts a drag, dims the source and draws a 2 px blue line above or below the target. Dragging down lands after it, dragging up lands before it. Release outside the list to cancel.
- The heading plus starts a new space. A connected machine’s plus or its empty “New space there” row targets that machine. A loading machine shows “Loading…”. Click a space or empty space beside its ports to select it. Right-click the expanded row for Herdr’s space menu. Drag a row to reorder within the same machine. Linked worktrees regroup under the first matching main checkout. The list scrolls to follow selection without undoing a manual fold.
- Hover a port for its address. Click a local one to open localhost over HTTP in the browser. Click a remote one to copy its host and port and see a notification. Neither changes the selected space.
- On a Mac, click the empty Local cup to prevent display and idle sleep. The full yellow cup releases the hold when clicked. It stays available while active even if hidden in settings. A warning triangle opens connection help for a machine whose agents stop at logout. Copy the suggested login command when prompted. On a rebuilt machine, Connect replaces the saved machine entry and shows any error for retry.
- **The trash count is a delete button.** Clicking it removes finished terminal records and saved output on that machine immediately. A spinner replaces the bin during removal. A notification reports successes and failures.

**Agents and children**

- Click the sort icon for Priority or Grouped by space. Pinned comes first in both. Priority shows nonempty sections in the table’s order, with partial replies inside Done. Newer state changes come first within a rank. The age reads less than a minute, minutes, hours or days. Reading or marking a reply leaves its age intact. Grouped view uses space names and Unattached.
- Working or blocked children can move an agent parent up in Priority. A child’s Done or Unread belongs to that child. A plain terminal heading with no status of its own takes its children’s priority. A kept child stays in its tree and gets a separate top-level row only if pinned in expanded view. The macOS Dock badge counts blocked, done and unread agents before folding or promoting parents. Nested background children without their own list entries do not add to it.
- Click a group heading to fold it. Click a parent’s program icon or arrow to fold its descendants. Folded trees show the child count colored by the strongest state, in order Needs you, Done, Working, Unread, Idle. Folded space groups can show a summary mark. Navigating to a different agent reveals its group and tree. Folding the current one by hand leaves it folded until you navigate away and back.
- Click an attached agent to focus its pane. Hover a renamed row for its folder. Hover a top-level agent to replace its age with pin or unpin and, on idle rows, a crossed-out eye to mark unread. A check clears one mark. The double check on the Unread heading clears that section. By default leaving and returning reads a mark. Manual mode keeps it until marked read. A new turn or ended terminal clears it either way.
- In Spaces, click a space arrow or Unattached heading to fold its terminals. In either tree, click a background child to peek, or an attached agent child in Agents to focus it. Peeking at a finished reply makes that turn idle in both lists. Hover a row with IDs enabled to copy its full address, including any machine prefix. “Copied” appears for two seconds.
- **Keep as tab** opens a background terminal on its own machine. A standalone agent without a pane also opens this way when clicked. Use the active space there, otherwise an ancestor’s space or the first available space there. If none exists, show an error. **Send back** in a child’s pane header returns it to the background. **Close terminal** on a child row stops it.

**Window, tabs and keys**

- Use the native sidebar control to shrink to a rail or hide it according to Herdr’s sidebar setting. Below 160 px, machine icons and numbered space and agent rows replace the detailed lists. Spaces uses a large colored bullet for blocked, done or unread and a small middle dot otherwise. Agents retains its status marks and shows names on hover. The rail is normally 76 px on macOS and 44 px elsewhere. The » below Agents expands it. A hidden sidebar gets a restore button beside the tabs. Hover the footer icon in the rail for machine and branch. The footer gear opens Herdr Settings.
- Click a tab to select, double-click to rename, right-click for its menu, or drag onto another tab to take its position in the current space. The active tab’s cross closes it. Scroll the wheel over the strip to go back or forward one tab per notch. Smooth scrolling starts at 20 px, then 60 px per step, at most once per 100 ms. Keep the active tab in view as names change. A normal active tab and its bottom curves change color together on hover.
- The plus opens the new-tab menu. Files and Changes toggle the right panel or switch its contents. On first display honor the saved layout, then remember the panel or closed state per space when switching. As room runs out, drop panel labels, then panel buttons. Below 145 px of tab room, squeeze the active tab and omit its zoom, activity and close controls.
- Click a pane header to focus it or its short ID to copy the full address. Hover for split right, split down, zoom or restore, and close. Send back stays visible when the parent terminal is known.
- Bind Ctrl+1 through Ctrl+9 to pick the first nine visible spaces in sidebar order. Moving or folding machines changes the numbering. Agent selection shortcuts follow the order supplied by Agents, pins first. The command palette offers Sidebar settings, Keep this Mac awake (toggle), Sort agents by priority and Group agents by space.

**Sidebar settings**

Click the sliders beside Spaces, or beside the sort button when Agents is installed alone. The 510 px wide Ultimate Sidebar Settings dialog has a 17 px heading, four bordered sections with 34 px rows, a scrolling body in short windows and a blue Done button. Changes apply immediately. All switches start on.

- **General** puts status icons on the right by default or on the left. Toggle branch and remote, changes and conflicts, ahead and behind, parent IDs in Agents and child IDs in both trees separately.
- **Spaces** places the machine dot Off, First, After Icon or Last. Toggle load, listening ports, default expansion of child terminals and the keep-awake button.
- **Agents** chooses the sort, default child expansion, clearing unread when Viewed or Marked read, and unread red, yellow, blue #61afef or purple #c678dd.
- **Updates** checks GitHub for a newer release every six hours by default. A new version gets one notification and a red dot on the sliders until you click them. See both versions, open Release or use Copy for agent to copy update instructions. Otherwise see the current version and Check now, which works with automatic checks off. Failed checks can retry after an hour. Nothing installs automatically.

**Built from:**

Create `layouts/main-mine.json` with this node tree. Each line starts with the node ID. Blocks naming a mod use `content.mod`. Both top bars set `window_drag: true`.

```text
root row (cloned_from main 0.1.14, chrome, divider 1 border)
  sidebar column (268 px, min 44, max 480, chrome, resizable false)
    brand block (46 px) workspace-chrome
    sidebar-lists column (divider 1 border)
      spaces block (weight 1, min 90) sidebar-spaces
      agents block (weight 1, min 90) sidebar-agents
    sidebar-footer block (32 px) sidebar-workspace-status
  work column (resizable false)
    tabs block (46 px) sheet-tabs-mine
    work-body row (resizable false, padding [0,8])
      sheet-left-margin row (0 px, hidden, empty)
      sheet row (chrome, gap 8)
        main block (chrome) content.tab = active
        panel column (background, hidden, 368 px, min 280, max 900, padding [1,0])
          panel-body stack (active files)
            files block files (props.bare = true)
            changes block changes (props.bare = true)
    work-bottom row (8 px, empty)
```

On `root` set `titlebar: "none"`, `traffic_lights: [12,16]`, `terminal_padding: [6,18]`. Leave `theme` unset. Give `main.content.pane` this frame (the path here refers to the block named `main`).

```json
{
  "gap": 8, "background": "background", "lone": true,
  "border": {"width": 1, "color": "border"},
  "focus": {"width": 1, "color": "accent"},
  "corners": {"radii": [10,10,10,10], "outside": "chrome"},
  "header": {"content": {"mod": "pane-header"}, "program_background": true, "height": 32}
}
```

In `layouts/terminals-one-half-dark.json` clone `terminals` 0.1.14 as a column with `tabs` using shipped `terminals-bar` and `main` using the active tab with shipped `terminals-pane`. Use the alternative dimensions above, `window_drag` on the bar, `titlebar: "none"`, `traffic_lights: [16,18]`, `theme: "one-half-dark"`, `font_size: 15`, `lone: true`, `radius: 12` and the same pane background, border and focus colors.

**Theme and art.** In `themes/one-half-dark.json` use the palette above for terminal and UI, cursor #dcdfe4, and the following ANSI array. In `colors`, alias canvas and input to chrome, popover to surface, selection and selected to border, ring to accent, solid to foreground, solid_foreground to chrome, accent_foreground to background, idle to dim and unknown to purple. Use #e5c07b for working, #e06c75 for blocked and #98c379 for done. Include the adapted One Half theme’s MIT notice in `themes/one-half.LICENSE.txt`.

```json
["#181a1f","#e86671","#98c379","#e5c07b","#61afef","#c678dd","#56b6c2","#abb2bf",
 "#5c6370","#e06c75","#98c379","#e5c07b","#61afef","#c678dd","#56b6c2","#abb2bf"]
```

Use `mods/<name>/mod.json` with `place: "none"` and a title, and `main.js` exporting a default `View` from `gpui-kit`. Build with `div`, `svg`, `image`, `gpui-base` flex rows and columns, `Button`, `ScrollHandle` and `Scrollbar`. Tint monochrome program SVGs and preserve full-color images. Draw meters, dots, rings, badges and tree lines with styled elements. Use the shipped `workspace-chrome` spinner, chevrons, folder, branch, terminal, monitor, server, plus, settings, sidebar, check, pin, pin-off, clock, layers and x SVGs. Reuse `pane` close and unzoom, `files/file.svg`, `changes/changes.svg` and `tabs/win-*.svg`.

- Both sidebar folders carry `copy.svg`, `keep.svg` and `sliders.svg`. Add `monitor-pc.svg`, `pc-case.svg`, `coffee.svg`, `coffee-full.svg`, `trash.svg` and `unplug.svg` to Spaces, `eye-off.svg` and `read-all.svg` to Agents.
- Give `pane-header` its own `split-right`, `split-down`, `zoom`, `unzoom`, `close` and `send-back` SVGs. In `sheet-tabs-mine`, draw `foot-left.svg` and `foot-right.svg` in a 9 × 9 view box using `currentColor` paths `M0 9A9 9 0 0 0 9 0V9Z` and `M0 0A9 9 0 0 0 9 9H0Z`.

**Views and commands.** Import the following APIs from `herdr`. Read snapshots in `render`, schedule work with `cx.spawn` and `cx.timer`, redraw with `cx.notify`, and use `cx.write_to_clipboard` and `cx.open_url` for explicit user actions. Stop propagation on nested buttons. Use `theme()`, `layout()`, `window()`, `shared()` and `setShared()` for appearance and cross-view state. Use `run()` for commands, `notify()` for feedback and `openOverlay()` / `closeOverlay()` for dialogs and menus.

- `sidebar-spaces` and `sidebar-agents` take no layout props. When `props().sidebarSettings` is true, render `settings.js` instead of initializing the list. Close with `props().overlay`. Agents also handles `sortMenu: true` in a 200 × 140 popup. Both consume `nextCommand()` in a loop. Register `sidebar-spaces.settings`, `sidebar-spaces.keep-awake`, `sidebar-agents.sort-priority` and `sidebar-agents.sort-grouped` in the manifests’ `palette` arrays. Optional bindings in `keys.json` under `layout:sidebar` target `sidebar-spaces.pick1` through `sidebar-spaces.pick9`. Bind `agent.select:1` and subsequent numbers on Herdr 0.1.18+.
- Spaces joins `spaces()`, `machines()`, `panes()`, `terminals()` and `focused()`. Map tabs to spaces and terminals to panes, follow parent addresses with cycle protection and render live background trees depth first. Use the first pane with a working directory in each space, falling back to its original folder. Wait up to 1.5 s for a new space’s Git result. Group linked checkouts by machine and common Git directory. Apply `space.move` by ID and one-based index, simulating each move before calculating the next. Store `machines.order`, `machines.folded` and interrupted `machines.reconnecting` state in `localStorage`. Pick by visible row ID with `space.select`. Use `space.new` with no argument or `{machine: name}` (empty string for Local). Open the shipped `menu` popup with `{tab: "space", target: {id}}`, `machine-add` for the warning and `app.settings` with `{section: "machines"}` for login in the rail.
- Agents starts with `agents()` for the heading and pane rows. Merge live status-reporting terminals outside those panes and trees, then calculate `setBadge()` before grouping. Clear it on close. Build descendant lists through intermediate shells. Add plain terminal parents in expanded view where needed. Prefer a pane’s display status over its raw terminal status. Sort by `agents.sort`, then put pins first. In Priority break rank ties by descending time of state change then sequence. Persist `changed` by address in `localStorage`, treating done, idle and unread as one state for age. Refresh ages every 30 s. Use `terminal.pin` with `{terminal, pinned}` and read `herdr.pinned` labels for background agents. Publish the resulting order with `setAgentOrder()`, substituting listed child addresses for plain parent headings.
- `shared.js` supplies the tree, scrollbars, status marks, Git data and shared terminal actions. Use `pane.focus` with a pane or terminal, `terminal.peek`, `terminal.keep` with `place: "tab"`, and `terminal.kill`. Keep `sidebar.viewedTerminalTurns` and `sidebar.unread` by full address. Match `turn` falling back to `status_ms`, track whether focus has left each mark and preserve marks across an initially empty list. Prefer `focused().shown` over the underlying terminal. Share `sidebar.agents.unreadColor` and `sidebar.agents.unreadClear` with the settings view.
- `sidebar-workspace-status` needs no props. Read the active `spaces()` entry, falling back to the focused `panes()` branch. Parse literal IPv4 or IPv6 from saved machine targets, stripping SSH scheme, user and port where applicable. Refresh with `hc(["machine","ls","--json"])` at startup and every minute, skipping temporary entries. Keep prior addresses on failure. Use `updates()?.app?.ready` and `app.settings` for the gear.
- `sheet-tabs-mine` adapts shipped `sheet-tabs` 0.1.20 with no layout props. Use the active space’s tabs and first agent pane per tab, otherwise the first pane. Keep custom tab names. For unnamed or program-named agent tabs, prefer a cleaned live title unless it looks like a path, address, terminal ID or program name. Use `tab.select`, `tab.rename`, `tab.close`, `tab.move` with one-based index, `tab.prev` and `tab.next`. Open shipped `menu` with `{tab: "tab", target: {id, space}}` and `new-menu` for the plus. Support `window.minimize`, `window.maximize`, `window.close` when the platform supplies buttons. Account for `settings().zoom` and macOS traffic lights. Use `layout.select` on `panel-body` and `layout.show` / `layout.hide` on `panel`, filtering by shared `workspace.panels`. Store `panels` by space ID in `localStorage`. In `sidebar.js` use `layoutOptions().sidebar_button`, `layout.resize`, `layout.show` and `layout.hide`. Remember expanded widths by layout and show `sheet-left-margin` only while the sidebar is hidden. Omit the tab feet in compact mode.
- `pane-header` adapts shipped `pane` 0.1.18. Herdr supplies `{pane, terminal}`. Find the matching `panes()` entry by `props().pane`, then match its terminal and parent in `terminals()`. Prefer the custom pane name, then agent or shell program name, meaningful title, program name or “shell”. Shorten the folder with `home()`. Inspect the visible pane frame in `layout()` to avoid an extra divider with `program_background`. Use `pane.focus`, `pane.split` with direction `right` or `down`, `pane.zoom`, `pane.close` and `terminal.park` for Send back.

**Machine data and programs.** Run commands through Herdr’s `hc()` and `exec()` helpers. Pass the machine as `on` and use separate argument arrays for Git. Keep shell scripts in `probe.js` and `cup.js` inside Spaces.

- Every 15 s Spaces refreshes `hc machine ls --json` and `hc ls --all --json`. Recount when live terminals disappear. Before clearing trash, list again, verify the remote is connected, filter to finished records on that machine and call `hc rm <address> --json` for each. For `needs_login` offer `hc machine login <name>` to copy. Offer repair only for the unreachable “a different core answers there” case or a pending repair. Run `hc machine rm <name> --json`, then `hc machine add <target> --name <name> --json`, preserving `--via`, `--session` and `--temp` when present. Remember successful removal across retries.
- Poll on a 2 s timer with a 5 s minimum between starts per connected machine including Local. Allow one `sh -c` sample at a time per machine, 15 s timeout. Request only enabled sections and accept independently completed stats and port sections. On Linux use `uname`, `getconf`, `/proc/stat` counter deltas excluding idle and I/O wait from busy time, and `/proc/meminfo` total less available or free. On macOS use `sysctl` for cores and physical memory, sum `ps -A -o %cpu=` divided by cores, and count active, speculative, wired and compressed pages from `vm_stat`. Clamp to 0–100.
- For TCP listeners use `ss -ltnp`, falling back to `lsof -nP -a -u "$(id -u)" -iTCP -sTCP:LISTEN -Fpcn`. Use `awk`, `sort`, `head`, `tr` and `sed` to match up to 128 distinct listener PIDs through `/proc/<pid>/environ` or `ps -E -ww -o command=`. Return only the owner keys `HC_TERMINAL_ID` and `HERDR_WORKSPACE_ID` from the environment. Prefer a matching terminal, then workspace, always on the same machine. Drop unowned listeners. Deduplicate up to 32 ports per space and sort numerically.
- Probe `command -v caffeinate` locally. Start `caffeinate -d -i` in the background, adding `-w` with the Herdr process ID if found by following parents with `ps`. Store its PID in `appHome()/sidebar-spaces.caffeine.pid`. Use `fs/promises` to read and unlink it, `kill -0` and `ps` to verify it on reload and every 5 s while active, and `kill` to release it.
- Discover Git roots with separate `git rev-parse --path-format=absolute` calls for `--show-toplevel` and `--git-common-dir`. For a full scan parse `git --no-optional-locks status --porcelain=v2 --branch`. Count records `1`, `2`, `?` and `u` as dirty, `u` also as conflicts. For refs alone use `git symbolic-ref -q HEAD`, `git rev-parse --abbrev-ref --symbolic-full-name @{upstream}` and, with an upstream, `git rev-list --left-right --count HEAD...@{upstream}`. Never fetch the remote for these counts.
- Share `sidebar.git.v1` by machine and directory, keeping the newest 64 entries for up to 15 min. Coalesce concurrent reads by worktree, including after restoring cached roots from an earlier run. Limit Spaces to six concurrent locations and Agents to two, with 20 s per command. Refresh refs after 30 s, working trees after 60 s or 15 s for current agent locations. Spaces checks for changes every 250 ms, with periodic fallback for unfolded machines in an active window. Recheck on directory changes, finished commands or turns and machine return. Use `watchFolder()` on local common Git directories, ignoring fsmonitor and Watchman cookies. Watch events and live branch changes force refs. Agents checks due locations every 5 s. Keep previous data on transient failure and back off failed walks from 30 s through 1, 2, 4, 8 and at most 10 min while continuing refs.
- `update.js` shares `sidebar.updates` across both panels. Check on startup and test eligibility hourly while visible. Save the timestamp before the request. Use `fetch` on `https://api.github.com/repos/jwu/herdr-sidebar-mods/releases/latest` with `Accept: application/vnd.github+json` and `User-Agent: herdr-ultimate-sidebar/<VERSION>`. Compare three numeric components after an optional v, reject prerelease tags, and only accept release links under this GitHub repository. Track notified and seen versions separately. `sidebar.updates.check: false` disables automatic checks.

**Watch out:**

- Use Herdr App 0.1.19+ for the layout or 0.1.16+ for the two list panels alone. Pane rename support starts in 0.1.17. Window-wide drag cancellation, agent order shortcuts and the visibility signal for suspending machine, port and Git polling need 0.1.18+. The footer has its own minute timer. Older agents and agents inside tmux may report no status.
- Keep `shared.js`, `settings.js` and `update.js` byte-identical in `mods/sidebar-spaces/` and `mods/sidebar-agents/` so either list can run alone. Skip external work and state writes during `checking()`. The footer reuses the Spaces machine SVGs. Preserve the layout IDs, especially `sidebar` as a direct child of `root`, `sheet-left-margin`, `panel` and `panel-body`.
- The only direct network request made by the mods is the GitHub release check. It sends no token or workspace data. Herdr runs `exec()` programs locally or on configured machines. Port discovery needs a POSIX shell, readable process metadata and one of the listener tools. A browser link always uses `http://localhost:<port>/` locally. Remote port clicks copy text without opening a tunnel. The cup has no lid override. If the Herdr PID cannot be found, the hold lacks `-w`.
- In `~/.config/herdr-app/shared.json`, `sidebar.git.pathModes` maps directory prefixes to `full` (default), `refs` (skip worktree counts) or `off` (skip Git and its watches). For example, `{"sidebar.git.pathModes":{"/srv/repo":"refs","/srv/repo/app":"full","vps:/srv/archive":"off"}}`. Longest normalized path prefix wins, machine scope breaks ties. Turning off change counts also skips worktree walks. Respect the repo’s `core.fsmonitor`.
- Install under `${HERDR_APP_HOME:-$HOME/.config/herdr-app}`. This repo’s `sh scripts/install.sh` copies all five mod folders and adds only missing layouts and themes. An existing layout of the same name survives, so check which file you are viewing. Activate with `herdr-app do layout.switch '{"name":"main-mine"}'` and select One Half Dark separately.
- For this checkout run `node --test tests/*.test.mjs` and `herdr-app check mods/<name>` for each of the five custom mods. Keep `preview.png` beside `RECIPE.md`.

**Done when:**

- The full layout opens with the native machine menu, two independently scrolling lists, a working footer, curved tabs and framed panes. Changing the global theme recolors them. The terminal-only layout opens with One Half Dark and no sidebar.
- Resize through 260, 200 and 160 px. Charts give way to gauges, numbers and then a rail. Hide and restore the sidebar. Tabs clear the window controls and the sheet keeps its margins. Split and zoom a pane, copy a remote address and check that the footer gear opens Herdr Settings.
- Drag a machine and a space, fold a machine and use a bound number key. It selects the corresponding visible row. A linked checkout follows its main space. A known changed file, conflict and upstream difference appear with the right counts. A local preview port opens in the browser and a remote one copies without switching spaces.
- Run a parent and child through working, blocked, parent replied while child runs, and both replied. Check spinner, exclamation, solid yellow and green in turn. Peek, keep and send back the child. Verify the heading count, folded child count, pin order and both sorts. Mark an idle agent unread and test both clearing modes and a new turn.
- Reorder and rename tabs. Switch between two spaces with different right panels and recover each choice. Confirm the settings sliders affect both lists, the two update dots have distinct meanings and a repeated check for the same newer sidebar version produces only one alert. The automated tests and all five mod checks pass.
