# UI Design · 用日常语言和 Agent 一起做界面

[English](docs/README.en.md) · [给 Agent 的安装和协作指南](AGENTS.md) · [下载整套 ZIP](https://github.com/XiaoyangSu-Sam/ui_design/archive/refs/heads/main.zip)

> “这张卡片想让它能拖，别手指一抖就跑。拖起来再稍微有点分量。”

这句话里有两个可以分开试的效果。**防误拖**让卡片等手指挪开一点才动。**拖动轻重**改变卡片跟着手指走多远。至于松手以后停在原地、靠边还是换一张，得看你想完成的操作。

这套工作流把日常描述变成能比较的样本，再把选中的细节带到界面里。你可以只问一句术语，也可以让 Agent 做出整个页面并检查使用体验。

![离线图鉴实拍。同一张路线卡可以更换表面材质、配色、字体、画法和图标](docs/studio.jpg)

## 让 Agent 帮你安装

把下面这段发给有本地文件权限的 Agent。默认装到当前工具的个人技能目录，方便跨项目使用。

```text
请从 https://github.com/XiaoyangSu-Sam/ui_design 安装四个 UI 技能。
先读仓库根目录的 AGENTS.md，核对当前工具的个人技能目录和已安装版本。
只安装缺少的技能，保留同名项和现有项目规则。不要启动额外引擎。
完成后列出四个技能的状态和本机离线图鉴入口，用一句口语需求验证技能选择。
```

如果只想在一个项目里用，把“个人技能目录”改成“这个项目的技能目录”。没有本机写入权限的聊天助手可以阅读说明，安装需要在实际运行 Agent 的环境完成。

<details>
<summary><strong>自己装，或指定其他 Agent 的目录</strong></summary>

下载 ZIP 并解压，或运行下面两行。接下来的命令在仓库根目录执行。

```sh
git clone https://github.com/XiaoyangSu-Sam/ui_design.git
cd ui_design
```

安装器只用 Python 3.9+ 标准库。下面以 `python` 表示这个版本，也可以用 `python3` 或 Windows 的 `py -3`。

**Codex 个人安装**。第一行只预览，第二行安装。使用当前环境的 `$CODEX_HOME/skills`，未设置时使用 `~/.codex/skills`。

```sh
python install.py --codex
python install.py --codex --apply
```

**Claude Code 个人安装**。其他支持 [Agent Skills](https://agentskills.io/specification) 的工具可以把路径换成自己的技能根目录。

```sh
python install.py --target "~/.claude/skills"
python install.py --target "~/.claude/skills" --apply
```

**只装进一个项目**。把示例路径换成目标项目的绝对路径，例如支持项目级 `.agents/skills` 的工具可使用以下形式。

```sh
python install.py --target "/path/to/your-project/.agents/skills" --apply
```

不使用 Python 时，把 [skills](skills) 下的四个子目录分别复制到目标技能根目录。目录应形如 `<技能根目录>/ui-design-language/SKILL.md`，保留每个目录中的资源和参考文件。不要再套一层 `skills`。

**已经装过同名技能**。安装器保留已有项，遇到内容不同的版本会报告冲突，其他缺少的技能仍可安装。升级前先比较文件与本地定制。安装器不会替换旧版、修改项目规则、注册钩子或启动外部服务。

在目标工具的技能列表里核对下表的四个名字。若列表尚未更新，刷新技能或打开新会话。可参考 [Codex 技能说明](https://developers.openai.com/codex/skills/) 和 [Claude Code 技能说明](https://code.claude.com/docs/en/skills)。

</details>

## 四个技能怎样配合

通常直接描述任务即可。支持自动匹配的 Agent 可以按需选用技能。想确保某一步发生，就在需求里写清楚，或在 Codex 中用 `$技能名` 点名。不同工具的自动匹配策略会有差异。

| 你正在想什么 | 主要用到的技能 | 会得到什么 |
| --- | --- | --- |
| “这么多信息，第一眼应该看到什么？” | [ui-design-decisions](skills/ui-design-decisions/SKILL.md) | 确定信息顺序、分组、导航和操作位置 |
| “像旧画报那样有点颗粒，别显脏。” | [ui-design-language](skills/ui-design-language/SKILL.md) | 把感觉转成可试的材质、插画、字体或手势 |
| “就按选好的方案，把页面做出来。” | [frontend-design](skills/frontend-design/SKILL.md) | 沿用项目技术栈和设计系统，做出可操作界面 |
| “检查哪些地方容易点错，先只给意见。” | [impeccable](skills/impeccable/SKILL.md) | 根据界面和代码列出问题、严重程度与改进办法 |

**同一个项目可以这样推进**。假设你要做一个徒步路线列表。

1. **先定内容**　“人在山里，最怕看错路。帮我排一下路线卡上的内容，先别写代码。” Agent 应优先说明路线名称、方向和影响出发的封闭提醒，解释哪些内容可以展开再看。
2. **再选感觉**　“图想像老旅行票，字要清楚。换两种画法给我看。” 用相同的路线信息比较孔版套印和双色木刻，保留原来的布局。
3. **落地**　“选套印，只用在封面。按现有组件做出来，左右滑可以换路线，也保留按钮。” Agent 应把画法限定在封面，验证滑动、按钮和键盘能到达同一条路线。
4. **检查**　“用 `$impeccable` 检查窄屏和大字下会不会看漏封闭提醒，只报告。” 应说明实际检查过的状态和仍未验证的地方，保留项目文件不变。

已有定稿可以直接从实现开始。只想知道“拖到底还能扯一点叫什么”，答到**越界阻尼**就够了。

## 不安装也能试

下载并解压整个仓库，在浏览器打开 [skills/ui-design-language/assets/index.html](skills/ui-design-language/assets/index.html)。GitHub 文件页显示源码，交互需要在解压后的文件夹里打开。图鉴可离线运行，无需开发服务器或 API 密钥。

| 图鉴入口 | 适合试什么 |
| --- | --- |
| 风格试搭 | 选一套风格，点「留作对照」，单独换材质、配色或字体，再点「查看原样」 |
| 交互手感 | 试 10 种交互，包括防误拖、吸附、回弹、换张、排序和旋钮分档 |
| 口语词典 | 从 88 条中英文词条里搜“像纸”“有点劲儿”“不想要亮面”，跳到相近的演示 |
| 素材库 | 取用 6 幅 SVG 插画、32 个图标、8 套色板及 6 种材质样式 |

![转动旋钮体验连续和分档的差别。示例只模拟画面和运动](docs/dial.jpg)

选好以后，点右上角 **搭配说明**。只勾选喜欢的部分，补上“只改哪里、保留哪里”，再把文字贴给 Agent。页面不会把试选内容发送出去。旋钮演示的是画面和数值变化，真实阻力、振动和声音需另行设计。

## 怎样知道装对了

新开一个对话，试试这句。

> 卡片别一碰就跑，拖到头还能再扯一小截。给我看两个对应样本，不动项目。

理想的回答会区分**防误拖**与**越界回弹**，给出本机图鉴入口，并停在看样阶段。若工具没有自动匹配，试着在句首加 `$ui-design-language`。如果它不支持技能发现，可直接让它读取 [AGENTS.md](AGENTS.md) 中的工作流和相应的 `SKILL.md`。

## 来源和运行边界

两个 `ui-design-*` 技能包含[结构方法与出处](skills/ui-design-decisions/references/trade-offs.md)及[图鉴索引与参考](skills/ui-design-language/references/guide.md)。前端实现与评审采用适配过的 [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) 和 [Impeccable](https://github.com/pbakaus/impeccable/tree/skill-v4.10.0)。各组件的来源、修改与许可见 [来源说明](THIRD_PARTY.md)。

技能安装和离线图鉴都不启动 Impeccable 引擎。部分高级命令首次运行时可能下载可执行程序，使用前请查看[可选运行环境](skills/impeccable/reference/routing.md#local-setup)。
