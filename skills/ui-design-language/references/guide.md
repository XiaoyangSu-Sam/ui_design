# UI 设计语言 · 看样与取材

直接打开 [图鉴](../assets/index.html)。Windows 上可用 Chrome 或 Edge 打开。保留本技能目录结构，页面用普通本地脚本和相对路径加载。无需开发服务器、外部字体、API 密钥或安装其他技能。

## 选择方式

- **风格试搭**　上方选项一次换一整套。想只换一处，就在局部选项改材质、配色、字体、画法或图标。「留作对照」记住当前画面，再改一项，点「查看原样」来回比较。收藏、路线仅用于本地测试。不同设备的内置字体、模糊和动效可能有差异。
- **交互手感**　试着在同一个区域慢拖、快甩、拖到边界，再放手。也提供替代操作。「防误拖」只改变拖动开始的时机，「拖动轻重」全程按一半比例移动，「越界回弹」在虚线外增加阻力。「旋钮分档」能看滚花与倒角，也能比较连续和分档。图鉴用位移和动画示意手感，不能产生真实摩擦。阻力或速度需要在最终设备上校准。
- **口语词典**　输入「像纸」「拖一下」或标准术语。搜索只查本地词条和别名，长句可拆成关键词。词条的样本入口指向相近的演示，词典覆盖的概念比互动样本多。
- **素材库**　保存 SVG 插画、图标、全部配色 JSON 或材质 CSS。图标可切轮廓和实心。导出的搭配 CSS 与表面样式配套，按文件注释使用。浏览器若直接打开素材，可另存为。
- **搭配说明**　仅勾选想借用的材质、配色、字体、插画、图标或手感，补一句「只改哪里、保留哪里」，复制或保存给后续设计使用。无自动提交或跨项目记忆。刷新前先保存需要的选择。

## 给 Agent 的定位方式

从安装目录解析 `assets/index.html` 的绝对路径，不要指到当前业务仓库。直接打开浏览器时可用以下片段。宿主若不支持本地锚点，请写出中文路径，例如「交互手感 → 越界回弹」。只把用户实际确认的样本名当作约束。

| 片段 | 可用标识 |
| --- | --- |
| #style= | outdoor 复古旅行、quiet 安静克制、editorial 杂志编辑、machine 精密工业、pop 活泼撞色、digital 深色科技 |
| #material= | glass 磨砂玻璃、paper 颗粒纸张、metal 拉丝金属、matte 哑光、clay 软陶、gloss 亮面 |
| #type= | sans 无衬线、serif 宋体衬线、mono 等宽数字 |
| #palette= | pine 松林绿、marine 海蓝、slate 灰蓝、orchid 兰紫、amber 琥珀、cherry 樱桃红、graphite 石墨黑、moss 苔绿 |
| #art= | riso 孔版套印、line 钢笔线描、flat 扁平色块、night 渐变星夜、woodcut 双色木刻、isometric 等距立体 |
| #icons= | outline 轮廓、solid 实心 |
| #gesture= | free 随手放、threshold 防误拖、gain 拖动轻重、dial 旋钮分档、snap 贴边吸附、spring 弹回原位、swipe 横滑换张、reorder 拖拽排序、rubber 越界回弹、inertia 惯性滑行 |
| #words、#assets | 查词、取素材 |

可以给出配好的链接，按顺序先设对照、再选整套、最后覆盖局部。下面是同一份 `assets/index.html` 后面的片段。

- `#ref=outdoor&palette=slate` 以复古旅行为原样，只换灰蓝色板。按「查看原样」可来回对比。
- `#style=quiet&art=riso&type=serif` 保留安静克制的底子，换孔版套印和宋体衬线。只把明确要求的维度写入后续需求。图鉴的占位内容、图标和底色不自动沿用到项目。
- `#gesture=dial&turn=stepped` 直接从分档开始。`turn=continuous` 选择连续调节。也可在风格参数后加 `&gesture=swipe` 先看手感，再点「风格试搭」回到搭配。
- `#q=有点劲儿` 查相关词条。遇到空格、& 等符号用 URL 编码。浏览器地址用于打开示例，后续手动调整请用「搭配说明」分享。

[词库](lexicon.js)每行依次为分类、中文、英文、白话例句、识别线索、别名、可定位的样本。优先按需检索相近的几行。一句话可能有几个意思，别名用于召回候选。若找不到完全一致的样本，点明相近处和缺的部分。

## 冲突时怎样配合

- 「像仪器，但层级不要动」可以只换数字、按键表面与反馈。现有导航和功能不重排。
- 「高级点，顺便想想第一眼要放什么」先把决定任务成败的信息交给 UI 设计决策。把“高级”具体到字形、配色和材质后交给视觉实现。复核重点是这种外观会不会把应当先看的东西压下去。
- 「像第二张的质感，但别照搬」先对齐“第二张”指哪个可见样本。没有对应图就不虚构图里细节。保留用户明确排除的项。
- 「会动」与「能用」分别验证。若示例只是表达手感，不声称产品已经实现相关操作。

## 素材与方法来源

本地 SVG、图标、色板和表面样式为本次制作，可作为项目起点编辑。下列外部项目仅供查阅，图鉴不拉取第三方资产或执行第三方技能。若另行引用其图像、字体、代码或标志，按具体来源核对使用条件。

- [Web Design Vocabulary](https://github.com/softaverse/skills/blob/main/skills/web-design-vocabulary/SKILL.md) 和 [Emil 的动效词汇](https://github.com/emilkowalski/skills/blob/main/skills/animation-vocabulary/SKILL.md) 提供从口语反查术语的思路。[手势指南](https://github.com/emilkowalski/skills/blob/main/skills/gestures/SKILL.md)用于区分拖动与释放。
- [花叔设计样张](https://github.com/alchaincyf/huashu-design/blob/master/references/design-styles.md)和 [WD-UI 色板](https://github.com/itxd/wd-ui/blob/main/skills/wd-ui/references/palettes.md)用于研究如何组织风格候选。[MengTo 的材质](https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/skeuomorphic-ui/SKILL.md)与[插画目录](https://github.com/MengTo/Skills/tree/main/agent-skills/illustration)供扩展画法。
- 需要其他风格时，可查 [Kitbitz 可编辑插画](https://github.com/CaptExcellent/kits-library-assets)、[Better Icons](https://github.com/better-auth/better-icons) 和 [Oil Icon](https://github.com/oil-oil/oil-icon)。这些是可选来源，不属于本地包。

## 维护图鉴

日常看样、下载无需运行脚本。若维护者修改了 `assets/art/*.svg` 或 `assets/surfaces.css`，请在技能目录用 Python 运行 `python scripts/build_downloads.py`，更新离线下载内容。可运行 `python scripts/build_downloads.py --check` 比对下载内容与源文件。插画用独立的 `img` 引用。多幅图放进同一份内联 SVG 前，检查滤镜、渐变等 ID 的唯一性。
