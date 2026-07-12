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
- 总司令停止发布指令到达前，公开源码仓库 `main` 已首次推送：`https://github.com/doubao432/bio-b2-c01-mendel-segregation-v010`。
- 已释放 `browserqa` 和 `release`；未创建 `gh-pages`、未启用 Pages、未写正式 `releases/`，等待总司令验收和后续协调。
