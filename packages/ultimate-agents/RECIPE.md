# Ultimate Agents

See who needs an answer across machines. In a multi-agent session, expand the parent to find a blocked child or spot the yellow dot when the parent has replied but a child is still working. Sort by priority, group by space or pin a conversation. Part of Ultimate Multi-Agent Sidebar (Multi Agent × Multi Space × Multi Machine).

![Ultimate Agents](preview.png)

**What you see:**

Follow the current theme. These colors are from One Half Dark. On charcoal #21252b, a fixed 41 px heading shows “Agents”, the number of agents with panes, a settings button and a clock or layers button for sorting. A 6 px scrollbar sits beside the list. Group headings are 30 px tall with 11 px medium labels.

- A 20 px program icon and a 16 px status slot flank two lines. The first shows the folder or custom pane name in 13 px type, a child arrow and an 11 px age. The second has a 12 px computer or server icon, machine, short terminal ID and Git details in 11 px type. Show branch, remote, changes, conflicts and ahead or behind counts. Omit zeros.
- Text is #abb2bf. Mute unfocused idle names to #7f848e. Highlight focus with #c678dd33 and 4 px corners, or #c678dd26 for a child. Connect 26 px child rows with dim 1.5 px lines and rounded elbows. Indent 13 px per level and use 12.5 px names. An empty list explains when agents report status.

**How it behaves:**

Click the sort button or use the command palette. Both sorts put pins first. Grouped by space uses space names and Unattached. Priority shows nonempty groups in this order, newest state changes first within each rank.

| Group | Mark |
| --- | --- |
| Needs you | Blocked agents and child errors show a red #e06c75 exclamation in a tinted 14 px rounded square. |
| Done | A solid 7 px green #98c379 dot turns yellow #e5c07b when the parent has replied but a descendant is still working. |
| Unread | A solid 7 px dot, red #e86671 by default. |
| Working | A 12 px yellow ring turns once every 900 ms. |
| Idle | A hollow 7 px circle with a 1.5 px #5c6370 stroke. |

- Working or blocked children can raise a parent’s priority. Done and unread stay with the child. A plain shell heading inherits its children’s priority. A focused reply can stay in Done until focus leaves. Reading or marking it preserves its age.
- Click a group heading to fold it, or a parent icon or arrow to fold its tree. Color the folded count by the strongest state, with Working ahead of Unread here. Navigating to another agent reveals it. Leave a manual fold intact until focus moves away and back.
- Click an attached agent to focus it. Hover a renamed row for its folder. Hover a top-level row to replace age with pin controls and, when idle, a crossed-out eye to mark unread. A check clears one mark and the double check clears the Unread group. By default leaving and returning reads a mark. Manual mode waits for the check. A new turn or terminal exit clears either kind.
- Click a background child to peek and read its reply. Hover to copy the full address, keep it as a tab or stop it. A standalone agent without a pane opens as a tab on its machine. A kept child remains in its tree and gets a separate expanded row only when pinned.
- Sliders change status placement, Git fields, IDs, sort, child expansion, unread color and clearing, and update checks immediately. The settings header links to the GitHub repository and Updates links to the new issue form. Below 160 px use numbered rows with status marks and names on hover. The bottom chevron expands the sidebar. Agent selection shortcuts follow the published order.

**Built from:**

Place a block with `content.mod` set to `sidebar-agents` in an existing sidebar column. Allow 268 px width and at least 90 px height. In `mods/sidebar-agents/mod.json` set `place` to `none`, title to `Agents` and register `sidebar-agents.sort-priority` and `sidebar-agents.sort-grouped` for `nextCommand()`.

- Export a `gpui-kit` View from `main.js` using `gpui-base` flex rows and ScrollHandle. Use `theme()`, `layout()`, `window()`, `shared()` and `setShared()`. The list takes no props. Use `openOverlay()` and `closeOverlay()` with `props().overlay` for a 200 × 140 px `sortMenu` popup and a 510 px wide `sidebarSettings` dialog in `settings.js`. Hide the sliders if the layout already contains `sidebar-spaces`.
- Join `agents()`, `panes()`, `terminals()`, `spaces()` and `focused()`. Include live reporting terminals outside existing panes and trees. Walk through intermediate shells. Prefer pane display status. Track turns by full address and turn ID, falling back to `status_ms`. Persist change times in local storage and refresh ages every 30 s. Count blocked, done and unread entries for the macOS Dock with `setBadge()` before folding or promoting parents. Clear on close.
- Publish `setAgentOrder()` with child addresses in place of plain shell headings. Use `run()` for `pane.focus`, `terminal.pin`, `terminal.peek`, `terminal.keep` with tab placement, `terminal.kill`, `space.select` and `layout.resize`. Prefer the active space on the terminal’s machine, then an ancestor’s space or the first there. Report an error if none exists.
- In `shared.js` run Git via `exec()` on the appropriate machine. Discover roots with `rev-parse`, read `--no-optional-locks status --porcelain=v2 --branch` and cache by worktree. Check due locations every 5 s, two at a time. Use shipped `workspace-chrome` icons for machines, terminals, sorting, pins, checks, arrows and spinner. Add copy, keep, sliders, eye-off and read-all SVGs. Tint monochrome program icons and preserve color images.

**Watch out:**

Use Herdr App 0.1.16+. Pane names need 0.1.17+, visibility and ordered `agent.select:1` shortcuts need 0.1.18+. Width detection and resizing expect a pixel-sized `sidebar` node. Some older agents and sessions inside tmux lack status. Skip side effects during `checking()`. In `update.js` check GitHub’s public `jwu/herdr-sidebar-mods` latest release every six hours by default. Send no workspace data. Support manual checks and disabling automatic checks. A red dot announces an update without installing it.

**Done when:**

- Pin an agent, change sorts and verify the first selection shortcut follows the pin. Fold its group and confirm the heading count stays fixed.
- Block a child, resume it and finish the parent first. Verify the parent’s yellow Done dot turns green when the child finishes. Peek at the child and check that its reply clears.
- Mark an idle agent unread. Leave and return in both clearing modes. Verify manual marks survive the return and clear on a new turn. Narrow the panel, hover a number and expand it again.
