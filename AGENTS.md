# AGENTS.md：给接手这个仓库的 AI（Codex 等）

这是陈田华（Tia）的个人网站，纯静态 HTML，用 GitHub Pages 从 `main` 发布，推到 main 后 1–2 分钟上线。
先读 `README.md` 了解文件结构和每个页面的规矩。本文件只写**必须遵守的底线和工作流程**。

## 工作流程（必须）

1. **不要直接推送 `main` 或 `staging`。** 每个任务从 `staging` 开一个新分支，命名 `codex/<简短描述>`，改完开 Pull Request，**目标分支选 `staging`**。
2. 提交前在本地运行 `python3 scripts/gate.py`，必须显示「Gate 通过 ✓」。PR 上的 `gate` 检查也必须是绿色。
3. 一次 PR 只做一件事，改动尽量小。PR 描述用中文写清楚：改了哪些文件、为什么、怎么验证的。
4. 由 Tia 审核并合并。合并进 `staging` 后约 1–2 分钟，可以在测试站 https://tiachen-design.github.io/staging/ 看到；确认没问题后，再由 Tia 把 `staging` 合并到 `main`，正式站才更新。不要自己合并。
5. 目前 Claude 也在同一个仓库里工作。只改任务里点名的文件，不顺手重排、重写或格式化别的文件，避免冲突。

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
- 已写完正文的页面（目录里第 5 个字段为 true，如 `color.html` `typography.html` `structured-thinking.html` `prologue.html` `still-needed.html` `those-years.html`）不要整页重写。
- 文风：冷淡、专业、朴实，带一点自嘲式的幽默，不浮夸、不喊口号。观点只写 Tia 说过的，没说过的留灰色「待补」（`class="tbd"`）。
- 不用 01、02 这类序号。

## 语言

页面内容、提交信息、PR 描述都用中文。

## Review guidelines

- 违反上面任何一条底线，按 P0 处理。
- 页面上出现错别字、事实与 README 不符，按 P1 处理。
