# Herdr Ultimate Multi-Agent Sidebar

[English](README.md) · **简体中文**

在多台机器上同时跑着一批编程 Agent，怎么找到刚才改代码的那个终端？在 [Herdr 桌面版](https://herdr.dev/) 里，用 **Spaces** 按机器、分支和端口找项目，用 **Agents** 看谁在等你回答。后台子任务需要确认时，展开父会话就能找到它。

[我的 Herdr 配置](https://jwu.github.io/setup/herdr/)里有侧栏操作演示。[多 Agent 工作流](https://jwu.github.io/wiki/pi-herdr/)演示了如何在侧栏里跟踪两轮代码审查。

**试用完整布局** · [Herdr App](https://herdr.dev/) 0.1.19+ · [只装一个面板](#安装) · [手动安装](#使用完整布局)

在运行 Herdr App 的机器上，把下面这段话复制给编程 Agent：

```text
请先读 ~/.config/herdr-app/AGENTS.md，添加下面的布局，保留原文件。
https://github.com/jwu/herdr-sidebar-mods/tree/main
记下当前布局名，检查各个 Mod，切换到新布局，并告诉我切回原布局的命令。
```

[![8 台机器上的 32 个 Agent，使用模拟数据。点击查看两个面板的全图。](docs/sidebar-wide.png)](docs/sidebar-full.png)

[查看全部 8 台机器](docs/sidebar-full.png) · [查看完整窗口](https://jwu.github.io/public/herdr/workspace.webp)

为了方便对照，演示图用模拟数据把两个面板并排放在一起。随附的布局里，Spaces 在上，Agents 在下。两个面板也可以单独使用。

[Spaces](#spaces) · [Agents](#agents) · [侧栏设置](#侧栏设置) · [快捷键](#快捷键) · [大仓库](#大仓库)

## 安装

在 [Herdr Gallery](https://herdr.dev/gallery/) 搜索 `jwu`，**Layouts** 下能找到完整布局 **Ultimate Multi-Agent Sidebar**，[**Mods**](https://herdr.dev/gallery/?type=mods) 下能找到两个独立面板。只想试一个面板，可以把下面对应的指令发给 Agent。两个面板都支持 Herdr App 0.1.16 及以上版本。

**[Ultimate Spaces](https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-spaces)** · 按机器、分支和端口区分同名项目。

```text
请先读 ~/.config/herdr-app/AGENTS.md，复制当前布局，只在副本里添加这个面板：
https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-spaces
保留原文件，检查 Mod 后切换到副本，并告诉我如何切回原布局。
```

**[Ultimate Agents](https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-agents)** · 看谁在等你回复，哪些子任务还在跑。

```text
请先读 ~/.config/herdr-app/AGENTS.md，复制当前布局，只在副本里添加这个面板：
https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-agents
保留原文件，检查 Mod 后切换到副本，并告诉我如何切回原布局。
```

**切回原布局** · 试用前运行 `herdr-app status`，记下 `layout` 的值。假设原布局叫 `main`，用下面的命令切回。自定义布局请把 `main` 换成记下的名字。

```sh
herdr-app do layout.switch '{"name":"main"}'
```

### 使用完整布局

先运行 `herdr-app status` 记下当前布局名。**手动安装会更新五个同名 Mod**，如果改过这些 Mod，请先备份。已有的同名布局和主题会保留。切回原布局不会撤销 Mod 更新。

需要 **Herdr App 0.1.19 或更新版本**。下载并解压[最新版本](https://github.com/jwu/herdr-sidebar-mods/releases/latest)，或克隆本仓库。在解压目录或仓库根目录运行：

```sh
sh scripts/install.sh &&
herdr-app do layout.switch '{"name":"main-mine"}'
```

脚本会补齐缺少的布局和 One Half Dark 主题。第二条命令切换到 `main-mine`。

- `main-mine` 包含两个侧栏面板、标签栏、窗格标题和工作区状态栏。保留原生机器菜单，窗格之间和工作区四周留出 8 像素间距。布局沿用全局主题，在 Herdr 的主题选择器里选 `one-half-dark` 就能用上截图里的配色。
- `terminals-one-half-dark` 隐藏侧栏，默认使用 One Half Dark 主题。

如果你改过旧版布局，又想试新版，可以把随附的布局 JSON 换个文件名，放进 `~/.config/herdr-app/layouts/`，再切换到新名字。也可以保留现有布局，[手动添加面板或窗格标题](#手动安装)。

## Spaces

第一张图里有两个 `console`。本机的 `feat/search` 分支在端口 `3000` 上预览，`edge-lab` 的 `main` 分支用的是 `4173`。先找机器，再看分支和端口，就知道该打开哪个预览。点机器名旁的箭头可以收起整组工作区。展开有后台终端的工作区，还能看到挂在它下面的子任务。

下面的动图展示侧栏细节，点击可看完整窗口的录像。演示使用 Pi 和 One Half Dark 主题。

### 连接状态与机器负载

机器图标变绿表示已连接，黄色表示正在连接，红色表示无法连接。CPU 曲线能区分短时峰值和持续高负载。CPU 和内存占用达到 70% 时变黄，达到 85% 时变红。断线时读数消失，重连后恢复。

在 macOS 上，点击 **Local** 旁边的咖啡杯可以防止电脑因闲置而休眠。再点一次恢复原设置。合上笔记本盖子仍会休眠。

[<img src="docs/demos/machine.gif" alt="远程机器断线和重连时的 CPU 曲线、内存和连接状态" width="480">](https://jwu.github.io/public/herdr/machine.mp4)

### Git 状态

项目名右边的 `main ▸ origin` 表示当前在 `main` 分支，上游分支位于 `origin`。`*3` 表示有 3 个文件的改动尚未提交。`↑2 ↓1` 表示本地有 2 个提交还没推送，上游有 1 个提交还没合进来。遇到合并冲突，红叉旁会显示冲突文件数。

[<img src="docs/demos/git.gif" alt="对照 git status 查看分支、改动文件数、提交差异和合并冲突" width="480">](https://jwu.github.io/public/herdr/git.mp4)

### 监听端口

启动预览服务后，端口号会在下一次刷新时出现在工作区下方。关闭服务后端口号随之消失。点击本机端口会打开浏览器。远程机器上的 `localhost` 指向它自己，所以点击远程端口会复制主机名和端口号。

[<img src="docs/demos/port.gif" alt="启动和停止 Blog 预览服务，观察端口 4018" width="480">](https://jwu.github.io/public/herdr/port.mp4)

### 拖动机器和工作区排序

把常用的机器拖到最上面，也可以在同一台机器内调整工作区顺序。配好[侧栏快捷键](#快捷键)后，把 `editor` 从第二位拖到第一位，切换到它的按键就从 `Ctrl+2` 变成了 `Ctrl+1`。

[<img src="docs/demos/reorder.gif" alt="拖动 build-box 和 editor，按新顺序切换工作区" width="480">](https://jwu.github.io/public/herdr/reorder.mp4)

## Agents

点击排序按钮，选 **Priority** 查看所有机器上谁最需要你，或选 **Grouped by space** 把同一工作区的会话放在一起。置顶会话始终排在前面。点击会话跳到对应窗格。多个会话共用同一目录时，可以用 **Rename** 设置一个容易区分的名字，代替列表里的目录名。

标题旁的数字统计有窗格的 Agent。macOS 的 Dock 角标统计 **Needs you**、**Done** 和 **Unread** 三组的总数。

### 主 Agent 回复了，子任务也都结束了吗？

在 Priority 视图里，子任务需要你确认时，父会话也能跟着往前排。展开父会话就能看到具体是谁在等。看下面的 `scout`，它还在工作时，父会话已经回复，所以父会话旁边是黄色实心点。等它也完成，两个点才一起变绿。

[<img src="docs/demos/agents.gif" alt="子任务仍在工作时父会话显示黄点，完成后一起变绿" width="480">](https://jwu.github.io/public/herdr/agents.mp4)

| 分组 | 含义 |
| --- | --- |
| **Needs you** | 红色感叹号。有问题需要回答，或有操作等待确认。 |
| **Done** | 绿点表示已回复。**黄色实心点**表示父会话已回复，还有子任务在工作。 |
| **Unread** | 手动标记、准备稍后处理的回复。颜色可调。 |
| **Working** | **旋转的黄色圆环**表示正在工作。 |
| **Idle** | 空心圈表示正在等下一条消息。 |

### 未读、置顶和后台子任务

把鼠标移到主会话上，点图钉可以置顶。会话空闲时，点划了斜线的眼睛可以标成未读。标记会同时出现在 Agents、Spaces 和窗格标题上。点对勾清掉一条，点 Unread 标题上的双对勾清掉整组。发出下一条消息也会清除标记。

[<img src="docs/demos/agent-hover.gif" alt="标记未读、恢复已读、置顶和取消置顶" width="480">](https://jwu.github.io/public/herdr/agent-hover.mp4)

开启终端编号后，鼠标移到父会话或子任务上可以复制终端地址。要看后台子任务的输出，可以用这三个操作：

- **Keep as tab** 把子终端放进独立标签页。
- **Send back** 在窗格标题栏里收起子终端。进程继续运行，展开父会话还能找到它。
- **Close terminal** 会结束子进程，机器的回收站里会多一条已结束的终端记录。

## 标签栏、窗格标题和状态栏

<img src="https://jwu.github.io/public/herdr/tabs.webp" alt="Tests 还在运行，Docs 已经回复" width="520">

收起侧栏后，`sheet-tabs-mine` 仍会显示每个标签页的状态。把 **Docs** 拖到 **Tests** 上松手，Docs 就排到了第二位。**Files** 和 **Changes** 的打开状态按工作区分别保存，切回原来的项目时可以继续看刚才的文件列表或改动。

![窗格标题显示自定义名称、终端编号和工作目录，侧栏显示预览端口](https://jwu.github.io/public/herdr/addresses.webp)

点击 `pane-header` 里的短编号就能复制完整地址，远程终端的地址还带机器名。比如，运行 `hc read t1 --lines 100` 可以查看图中预览服务最近的 100 行输出。Herdr App 0.1.17 起，**Rename** 设置的名字会优先于程序名显示。

[工作区状态栏](https://jwu.github.io/public/herdr/footer.webp)显示当前机器名或 IP 地址和 Git 分支。侧栏较窄时，把鼠标移到机器图标上查看详情。齿轮打开 Herdr 的全局设置。

## 侧栏设置

点击 **Spaces** 右边的滑杆按钮。如果只装了 **Agents**，入口就在排序按钮旁边。

<a href="https://jwu.github.io/public/herdr/settings-entry.webp"><img src="https://jwu.github.io/public/herdr/settings-entry.webp" alt="Spaces 右侧的设置入口" width="68.7%"></a> <a href="docs/sidebar-settings.png"><img src="docs/sidebar-settings.png" alt="侧栏的四组设置" width="30%"></a>

- **General** 调整状态图标的位置，开关 Git 信息和终端编号。
- **Spaces** 开关机器负载、监听端口和 macOS 咖啡杯按钮。
- **Agents** 调整排序、子任务默认展开方式和未读颜色。**Clear unread when** 选 **Viewed**，离开再回来就算读过。选 **Marked read**，可以保留到手动清除或开始下一轮对话。
- **Updates** 默认每 6 小时检查一次 GitHub 公开发布信息。发现新版本时会通知一次，设置按钮上也会出现一个点。打开 Updates 可查看发布链接，或复制更新说明给 Agent。检查过程不会发送工作区数据或自动安装。关闭自动检查后，可以点 **Check now** 手动检查。**Give feedback** 打开 GitHub 公开 Issue 的填写页面，由你确认后提交。

点击设置窗口右上角带 GitHub 图标的 **Star on** 按钮，可前往仓库主页标星。

## 快捷键

要让快捷键跟着侧栏的可见顺序走，把下面的绑定合并到 `~/.config/herdr-app/keys.json`。使用其他布局时，把 `main-mine` 换成对应的布局名。

```json
{
  "layout:main-mine": {
    "ctrl-1": "sidebar-spaces.pick1",
    "ctrl-2": "sidebar-spaces.pick2"
  }
}
```

可以按相同方式一直配到 `Ctrl+9`。拖动机器后，Herdr Core 中的工作区顺序可能和侧栏不同。`sidebar-spaces.pick2` 始终选择眼前第二个可见工作区。

在 Herdr App 0.1.18 或更新版本中，给 `agent.select:1`、`agent.select:2` 等命令绑定按键，就可以按 Agents 列表顺序切换，包括置顶会话。命令面板里也可以打开侧栏设置、切换 Mac 保持唤醒、按优先级排序或按工作区分组。

## 大仓库

Spaces 和 Agents 共用 Git 查询结果。Herdr App 0.1.18 起，窗口隐藏或最小化时，侧栏会暂停轮询机器负载、端口和 Git 状态。

想保留分支和同步信息，又不想扫描整个工作区，可以把下面的配置合并到 `~/.config/herdr-app/shared.json`：

```json
{
  "sidebar.git.pathModes": {
    "/srv/monorepo": "refs",
    "/srv/monorepo/packages/app": "full",
    "vps:/srv/archive": "off"
  }
}
```

路径前缀最长的规则优先。上例中，`refs` 只读分支、上游和提交差异。嵌套的 `app` 目录用默认的 `full`，还会统计工作区改动。`off` 关闭 Git 命令和目录监听，前面的 `vps:` 让它只对这台机器的归档目录生效。

也可以在仓库里运行 `git config feature.manyFiles true`，让 Git 使用更紧凑的索引和未跟踪文件缓存。在 macOS 或 Windows 上，可以试试 `git config core.fsmonitor true`。侧栏会沿用仓库的 `core.fsmonitor` 设置。

## 手动安装

### 把面板加到自己的布局

需要 **Herdr App 0.1.16 或更新版本**。可以让 Agent 阅读 [Ultimate Spaces](https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-spaces) 或 [Ultimate Agents](https://github.com/jwu/herdr-sidebar-mods/tree/main/packages/ultimate-agents) 目录，把面板加到现有布局的副本里。每个目录都有独立的插件、说明和预览图。

也可以从仓库根目录或解压目录手动安装。下面以复制默认 `main` 布局为例。只装一个面板时，从 `cp` 命令中去掉另一个目录，并保留它原有的布局配置。

```sh
mkdir -p ~/.config/herdr-app/mods
cp -R mods/sidebar-spaces mods/sidebar-agents ~/.config/herdr-app/mods/
herdr-app do layout.clone '{"name":"main","as":"sidebar"}'
```

编辑 `~/.config/herdr-app/layouts/sidebar.json`，把 `spaces` 块的 `content` 换成 `{ "mod": "sidebar-spaces" }`，把 `agents` 块的 `content` 换成 `{ "mod": "sidebar-agents" }`。保留外层侧栏的 `"id": "sidebar"`。切换到新布局：

```sh
herdr-app do layout.switch '{"name":"sidebar"}'
```

从 Herdr App 0.1.19 开始，默认 `main` 布局的当前标签页与终端背景连成一体。想在旧配置上使用这个样式，可以把新版 `main` 克隆成一个新名字，只替换上面的面板，保留原有的 `sheet-tabs` 和窗格边框。

### 单独添加窗格标题

从仓库根目录或解压目录复制插件：

```sh
mkdir -p ~/.config/herdr-app/mods
cp -R mods/pane-header ~/.config/herdr-app/mods/
```

在自己的布局中找到 `content.tab` 为 `"active"` 的块，把 `content.pane.header.content.mod` 设为 `pane-header`。如果原来没有窗格标题，可在 `"tab": "active"` 旁边加入下面的 `pane` 字段。以下示例适用于 Herdr App 0.1.19 或更新版本，`program_background` 让标题沿用程序提供的背景色。

```json
{
  "pane": {
    "header": {
      "content": { "mod": "pane-header" },
      "reveal": "always",
      "height": 30,
      "position": "top",
      "program_background": true
    }
  }
}
```

## 许可证

本项目采用 [Apache-2.0](LICENSE)，基于 Herdr 随附的 Spaces、Agents、窗格标题和标签栏插件。标签栏改自 [Herdr App 0.1.20 的 sheet-tabs](https://github.com/herdrdev/herdr-app/tree/v0.1.20/defaults/mods/sheet-tabs)。随附的主题改自 [One Half](https://github.com/sonph/onehalf)，遵循 [MIT 许可证](themes/one-half.LICENSE.txt)。
