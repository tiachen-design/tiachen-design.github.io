# AGENTS.md：给接手这个仓库的 AI（Codex 等）

这是陈田华（Tia）的个人网站，纯静态 HTML，用 GitHub Pages 发布（`main` 是正式站，`staging` 是测试站 `/staging/`），推到 main 后 1–2 分钟上线。
先读 `README.md` 了解文件结构和每个页面的规矩。本文件只写**必须遵守的底线和工作流程**。

## 工作流程（必须）

1. **不要直接推送 `main`。** 改动先进 `staging`：可以从 `staging` 开分支（命名 `codex/<简短描述>`）提 PR 再自己合并，也可以直接推到 `staging`。
2. 提交前在本地运行 `python3 scripts/gate.py`，必须显示「Gate 通过 ✓」。PR 上的 `gate` 检查也必须通过。
3. 一次只做一件事，改动尽量小。PR 或提交说明用中文写清楚：改了哪些文件、为什么。
4. 合并进 `staging` 后约 1–2 分钟，在测试站 https://tiachen-design.github.io/staging/ 查看，并告诉 Tia 去看。**发正式（`staging` 快进到 `main`）必须先得到 Tia 明确确认。**
5. 目前 Claude 也在同一个仓库里工作。只改任务里点名的文件，不顺手重排、重写或格式化；推送被拒时先 rebase。每次改动在 `docs/changelog.md` 顶部加一行。

## 三条线，互不引用（Gate 会检查）

| 线 | 文件 | 底线 |
|---|---|---|
| 作品集与简历（实名） | 根目录 `*.html`（除 coach.html） | 不链接 `coach.html`，不链接 `notes/` |
| 求职辅导页（匿名） | `coach.html` | 不出现真名「陈田华」和具体公司名；不链接作品集和 notes |
| 笔记（实名，暂不公开） | `notes/` | 只链接 notes 内部；不出现公司名、辅导和学员内容 |

## 其他底线

- 全站不让搜索引擎收录：`robots.txt` 保留 `Disallow: /`，每个页面保留 `<meta name="robots" content="noindex,nofollow">`。
- 公开页面不写手机号、微信号。辅导页的微信二维码是本人同意过的，保留。
- 学员一律匿名。
- notes 里不放任何公司的真实 Token、截图、数据或组件库代码；开源设计系统要从零用通用示例做。
- **不删除文件，除非任务明确要求删除。**
- 不编造事实。名字、数字以 Tia 给的原始资料为准；不确定就写「待补」或「待核对」。

## notes 的写法

- 章节目录在 `notes/notes.js` 顶部的 `window.NOTES`，侧栏和上下篇自动生成。新页面要加进目录，并带 noindex。
- 已写完正文的页面（目录里第 5 个字段为 true，如 `color.html` `typography.html` `structured-thinking.html` `prologue.html` `still-needed.html` `those-years.html` `resources.html`）不要整页重写。
- 正式站公开哪些页面看 `notes.js` 里的 `PUB`，改它要先问 Tia。英文只给已公开、已定稿的页面同步。
- 文风：冷淡、专业、朴实，带一点自嘲式的幽默，不浮夸、不喊口号。观点只写 Tia 说过的，没说过的留灰色「待补」（`class="tbd"`）。
- 不用 01、02 这类序号。

## 语言

页面内容、提交信息、PR 描述都用中文。

## Review guidelines

- 违反上面任何一条底线，按 P0 处理。
- 页面上出现错别字、事实与 README 不符，按 P1 处理。
