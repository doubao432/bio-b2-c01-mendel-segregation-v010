# 一对相对性状杂交与分离定律：项目更新日志

## 0.1.0 — 2026-07-13

### 新增

- 冻结 project brief、science spec、source register、13 项结构清单、interaction spec、decision log 与版本/QA 规范。
- 新建 React/Vite 2D 交互模拟器，支持 AA、Aa、aa 九种亲本组合及 P→F₁、F₁ 自交→F₂、自定义三类配置。
- 实现随唯一配子类型变化的 Punnett 方格，避免把相同配子误画成不同类型。
- 实现“亲本→形成配子→随机受精→统计”四阶段状态机，同一 trial identity 贯穿动画与计数。
- 实现先预测后揭示理论、固定 seed、样本量、单次/批量运行、基因型/表型统计与最近 trial 证据。
- 新增 1920、1366、1024、390 四档响应式布局、44 px 触控门槛、键盘焦点、aria-live 和减少动画偏好。
- 使用 GPT Image 2 生成课堂工具概念图，并以 React 原生 UI 落地；未将图片中文字或视觉模型当作科学事实源。

### 验证

- 科学与状态机自动测试 11/11 通过；结构清单校验错误=0、警告=0。
- 真实浏览器完成预测门禁、100 次固定种子抽样、暂停/继续同步、动态方格、统计视图和科学说明对话框验证。
- 四档视口无横向溢出，控制台 error/warning 为 0/0。
- 本地核心可见 17.9 ms、首次可交互 46.2 ms；静态包 269,797 B。
- 视觉忠实度 4.89/5，关键截图和逐项账本已落盘。

### 发布状态

- `dist/` 与 staging 均已审计通过，staging 为 10 个文件、13 项结构、0 error/0 warning。
- 总司令验收通过并分配唯一 release 通道后，已发布独立仓库与 GitHub Pages：`https://doubao432.github.io/bio-b2-c01-mendel-segregation-v010/`。
- 在线 8 个关键资源 HTTP 200 且 SHA256 与 staging 一致；Pages 版本 0.1.0、结构数 13、缓存键正确。
- 在线真实浏览器复测页面非空、控制台 0/0；预测 `1:2:1 / 3:1` 正确解锁，固定种子 100 次结果为 23/50/27。
- 正式包已冻结到 `releases/bio-b2-c01-mendel-segregation/0.1.0/`，附线上 QA、发布元数据和审计报告。

### 本地运行与安全收尾

- 新增可直接双击的 `分离定律_离线交互程序.html`，内联 CSS、JavaScript 与图标，外部脚本/样式引用为 0。
- 新增 `启动程序.cmd`、`停止程序.cmd`、`运行说明.md` 与项目内 Python 启停器；固定绑定 `127.0.0.1:5202`，不下载、不隐藏运行、不自动换端口。
- 删除旧 `serve-local.ps1` / `stop-local.ps1`，不要求用户添加杀毒白名单。
- 自动化 QA 使用 `--no-open` 和 Codex 内部浏览器，不再打开外部 Chrome；测试页、临时服务器、PID 与资源锁均已清理。
- `qa/runtime-delivery.json` 为 `valid=true`；停止器的 PID+命令行归属门禁为 true。
- 用户已冻结 0.1.0；项目状态登记为 `released / do_not_rebuild / grandfathered`，新课堂单屏门禁不追溯重做既有界面。
