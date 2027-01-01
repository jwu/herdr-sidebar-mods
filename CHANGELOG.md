# Changelog

Entries go under **Unreleased** as changes land. `scripts/release.sh` turns
that section into the release's notes. Releases up to 0.8.1 are listed on
[GitHub Releases](https://github.com/jwu/herdr-sidebar-mods/releases).

## Unreleased

## 0.24.0 - 2027-01-01

- Hover over a pane header and click the pencil to rename just that pane.
- The README now links to tutorials on setting up Herdr and reviewing code with multiple agents.
- The layout preview now says **Multi-Machine × Multi-Agent** to avoid suggesting a fixed number of machines or agents.
- The Herdr Gallery previews now show how Spaces groups projects by machine and how Agents tracks parent and child sessions alongside a Pi conversation.
- Ultimate Sidebar is now **Ultimate Multi-Agent Sidebar**. Your existing layout, settings and shortcuts keep working.

## 0.23.0 - 2026-12-20

- After the Herdr Gallery refreshes its index, search for “Multi Agent”, “Multi Space” or “Multi Machine” to find Ultimate Sidebar and its panels.
- In short windows, the settings dialog now scrolls so you can reach Updates and Done.
- Click **Star on** beside the GitHub logo in the settings header to open the repository or start a public issue from **Updates → Give feedback**.
- Copy an install prompt from either README to try the full layout or a single panel and learn how to switch back.
- Read the installation and configuration guide in Simplified Chinese from the README or a release archive.
- Download Ultimate Spaces or Ultimate Agents separately from the repository’s `packages` folder to use in your own layout.
- Preview the full `main-mine` window in the Gallery and see how its five mods fit together in the layout recipe.
- Shared GitHub links now show a preview of the sidebar with simulated data.
- Preview Spaces and Agents side by side in the README with a simulated setup of 32 agents across eight machines.
- View each README animation below its description without scrolling sideways.

## 0.22.1 - 2026-12-19

- The README now shows how to install the full layout and includes animated previews of Spaces and Agents with links to full videos.

## 0.22.0 - 2026-12-19

- See the current machine or IP and Git branch in the sidebar footer, and open Herdr Settings there.
- The bundled `main-mine` layout now follows your global theme. Choose `terminals-one-half-dark` for a terminal-only layout.
- Run `sh scripts/install.sh` to install the full bundle while keeping existing layouts and themes.

## 0.21.0 - 2026-12-11

- Spaces and Agents share one Git scan of a worktree instead of each running their own, also after Herdr restarts. When a scan of the changed files fails, the next try waits longer each time, up to 10 minutes, while the branch and sync details keep updating.
- Git change counts use the repository's own `core.fsmonitor` setting. The README lists two Git settings that make them much faster in large repositories.
- Turning off Git change counts skips working-tree scans while keeping branch and sync details up to date.
- Set `sidebar.git.pathModes` in `~/.config/herdr-app/shared.json` to choose `"off"`, `"refs"`, or `"full"` Git scanning per path prefix (optionally scoped by machine).

## 0.20.1 - 2026-12-07

- Pane headers in `main-mine` follow the rounded pane border without a square background showing through at the corners.
- The selected tab and its lower curves change color together on hover.
- Hovering over the first tab no longer leaves a notch above the pane’s top-left corner.

## 0.20.0 - 2026-12-05

- Pane headers show the working directory without the Git branch.

## 0.19.2 - 2026-12-04

- Sidebar Settings uses a sliders icon to distinguish it from Herdr Settings.

## 0.19.1 - 2026-12-04

- The Spaces and Agents scrollbars sit 2 pixels from the sidebar’s right edge, with a 2-pixel gap between the selection highlight and the resting scrollbar thumb.

## 0.19.0 - 2026-12-03

- The bundled layout now includes its One Half Dark theme and uses Herdr’s Paper theme in light mode. You can also install One Half Dark for an existing layout.

## 0.18.0 - 2026-12-03

- Install the bundled `main-mine` layout on Herdr App 0.1.19 or later to get the custom sidebar and pane header with native tabs, the machine menu, and 8 px pane gaps.

## 0.17.0 - 2026-12-03

- The Agents heading shows how many agents have panes, even when their groups are folded.
- Pane headers show the current Git branch and use the program name when the terminal reports its ID as the title. On Herdr App 0.1.19 and later, the header can share the program’s background with the active tab.
- The install guide shows how to keep Herdr 0.1.19’s native tab styling when switching to the custom sidebar.

## 0.16.1 - 2026-12-03

- In Agents, the child-agent expand and collapse button highlights on hover, like the Copy ID and Pin buttons.
- Expanding or collapsing a group or child-agent list no longer makes the Agents sidebar jump to the focused agent.

## 0.16.0 - 2026-12-01

- The sidebar now checks for updates every 6 hours.

## 0.15.0 - 2026-11-30

- In Spaces, CPU and memory usage both use the default text color below 70%, yellow from 70% to under 85%, and red at 85% and above.

## 0.14.2 - 2026-11-30

- The bottom of the expanded Spaces list uses the same gap as the rows above it.

## 0.14.1 - 2026-11-30

- In Spaces, the gap before the next machine header matches the gap above the first space row, whether the machine is expanded or folded.

## 0.14.0 - 2026-11-27

- In Agents, a root agent in Done shows a solid yellow dot while any of its live sub-agents is still working.
- The child count and expand arrow in Agents keep their colors when hovered.

## 0.13.1 - 2026-11-26

- Spaces shows a monitor and PC case icon for Local and a PC case icon for remote machines in both expanded and collapsed views.

## 0.13.0 - 2026-11-26

- Machine icons in Spaces show the connection status by color, including red for unreachable machines. The status dot is hidden by default. In Sidebar settings, **Machine status dot** offers **Off**, **First**, **After Icon**, and **Last** for the expanded machine header.
- Machine icons are 16 pixels and space folder icons are 14 pixels.

## 0.12.1 - 2026-11-26

- In the expanded Spaces sidebar, each machine’s connection status dot appears at the start of its header, before the machine icon.

## 0.12.0 - 2026-11-26

- Hover over a parent or child agent in Agents, or a child terminal in Spaces, to reveal a copy icon next to its terminal ID. Clicking it shows a brief **Copied** label at the top right of that sidebar. Local addresses copy as `id` and remote addresses as `machine/id`.

## 0.11.0 - 2026-11-25

- Top-level rows in Agents show the short terminal ID after the machine name, separated by a middle dot. Sidebar settings lets you show or hide parent and child terminal IDs independently.

## 0.10.0 - 2026-11-25

- Child terminal rows in Spaces and Agents show the short terminal ID next to the name, in the same color as Git branch names.

## 0.9.1 - 2026-11-25

- **Update check works.** In 0.9.0 GitHub refused every check, so no update was ever found. Sidebar settings now also says when a check fails and why.

## 0.9.0 - 2026-11-25

- **Update check.** Once a day the sidebar asks GitHub whether a newer release is out. A new version shows a toast once and a dot on the gear. **Updates** in Sidebar settings links the release and copies a line your agent can use to update the mods. Turn off **Check for updates daily** to stop the daily check.

