# 同一原则在不同场景的取舍

下面是虚构的设计推演。按当前问题选读，不需要把例子中的界面或功能移植到其他产品。

## 什么值得放在第一眼

**到馆取书和网上选书。** 两页都有书封、标题、分馆、楼层、索书号和书评。读者已经走到书架前，分馆、楼层和索书号应与书名放在一起，书评可后看。若读者在判断这本书是否适合孩子，年龄范围、内容简介和试读更重要。交换两种布局，看看读者会在哪一步被迫进入详情再返回。

**阅读和展示。** 市民打开「本周道路调整」，要先看影响哪一段路、哪天生效，再读原因。看摄影作品集时，作品可以占据主要空间，标题和作者仍要能对应到具体作品。两者都允许看完即走。若目标换成预约参观，开放时间、地点和预约条件就要出现在决定之前。

## 何时应该保留密度

**比较两个会场。** 同时看容纳人数、可用时段和是否有无障碍通道才能做选择。桌面把同一属性放在同一行。手机若容不下完整表格，可逐项上下排列两处的值，把会场名跟着数值保留。把每个会场各做一张折叠卡，会让用户记着上一个值去读下一个。若只查一处的地址，则直接显示地址和入口说明即可。

## 操作范围和任务深度

**播客播放器。** 换到节目库后，暂停当前音频仍有意义，可以常驻。「从这个列表移除」属于具体列表中的一集，应让人看得出它影响哪一集、哪个列表。播放速度可以就地调整。需要在多个片段间来回核对字幕时，让片段与编辑区彼此可见。若离开会丢未保存修改，在离开时说明后果，并让人选择留下。

**公开展览征集。** 一份申请可能刚保存在设备上、已送达或已获选。每次只展示有依据的状态。收到回执可显示「已收到，等待评选」，避免用「成功」同时概括提交和获选。若产品只支持在线提交，断网时不要承诺会自动补交。

## 多个设计建议互相矛盾时

让它们解决同一段任务，按产品约束、误操作后果和使用频率判断。例如在字幕编辑器里，逐句校对和一次性发布需要的反馈不同。

- 连续切换句子，保留上下文，立即显示当前句与对应时间。即使取消过渡动画也应看得出选中项。菜单在小屏上换成独立面板时，标题仍要能指明是哪一段字幕。
- 发布整部作品时，即使用户从某一句旁边打开菜单，也要让他看清影响的是全片。若只支持整部发布，就不能让一个复选框暗示能单独发布当前句。先确认实际影响范围，再决定是否需要中断编辑。
- 两套指南若只在动画曲线、固定尺寸或视觉样式上分歧，沿用现有产品与平台约定，把具体实现交给视觉设计。无需将每条建议同时做进界面。

## 建议如何验证

拿一条会改变答案的限制、一次中断和一个不同尺寸试走真实任务。能否在作决定前看见限制，回来时认出原对象，在另一个尺寸上继续同一件事？只验证与请求有关的风险。用简短的预期行为说明如何验证，没有实测时不报告通过率。

## 设计出处

下方链接供追溯。以上取舍和案例是对方法的应用，未将第三方的脚本、固定参数、视觉风格或执行流程设为前提。日常使用无需联网。

| 参考 | 本技能提取的判断 |
| --- | --- |
| Apple WWDC25《了解全新设计系统》 [6:16 结构](https://developer.apple.com/cn/videos/play/wwdc2025/356/?time=376)、[8:55 分组](https://developer.apple.com/cn/videos/play/wwdc2025/356/?time=535)、[10:32 常驻功能](https://developer.apple.com/cn/videos/play/wwdc2025/356/?time=632)、[13:34 连贯性](https://developer.apple.com/cn/videos/play/wwdc2025/356/?time=814) | 交互与来源的关系、分组和布局、常驻与局部操作的界限、不同空间下的任务延续 |
| [Impeccable · Operate](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/reference/operate.md) 与 [Distill](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/reference/distill.md) | 依据当前页面用途调整优先级，精简时仍保留必要复杂度 |
| [Taste Skill · Dashboard / Interaction](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md#build) | 视线先落到任务内容，让依据靠近结论、控件靠近结果 |
| [Hallmark · App screens](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/references/flow.md#app-screens) | 根据任务选择信息密度，按区域考虑无数据、等待和失败 |
| [UI UX Pro Max · Quick reference](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/references/quick-reference.md) | 检查操作反馈、纠错、无障碍和触摸路径 |
| [Emil Design Engineering](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md) | 根据操作频率判断动效是否有用，保留触发来源和反馈 |
