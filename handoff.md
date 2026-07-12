# 一对相对性状杂交与分离定律：交接

## 项目身份

- project_id：`bio-b2-c01-mendel-segregation`
- version：`0.1.0`
- task type：过程优先的 2D 交互模拟器
- contract port：`5202`，必须 `--strictPort`
- release repo：`bio-b2-c01-mendel-segregation-v010`
- release policy：`supervisor_serial_after_qa`
- 当前状态：`released / do_not_rebuild / grandfathered`。0.1.0 与线上地址冻结；新增运行交付只做本地安全入口，不重构既有课堂界面。新希沃单屏门禁按控制面 `grandfather_existing_ui` 豁免，不追溯要求重做。

## 已完成

- 科学规格、来源登记、13 项结构语义、交互状态机、版本与 QA 门禁全部落盘。
- 可运行 React/Vite 应用已完成，核心科学运算与 UI 解耦。
- 自动测试 11/11；manifest validator 错误=0、警告=0；`npm run qa` exit 0。
- Codex in-app Browser 完成四档视口和 8 条关键交互流；控制台 error/warning=0/0。
- 5 张关键截图、视觉忠实度账本、性能、浏览器、构建、静态审计机器报告完整。
- `dist/` 包含相对路径、版本文件、结构清单、manifest、favicon、Service Worker 与 `.nojekyll`。
- 源码仓库：`https://github.com/doubao432/bio-b2-c01-mendel-segregation-v010`。
- 在线地址：`https://doubao432.github.io/bio-b2-c01-mendel-segregation-v010/`。
- 正式本地包：`releases/bio-b2-c01-mendel-segregation/0.1.0/`。
- 直接双击离线入口：`分离定律_离线交互程序.html`。
- 一键 HTTP 入口：`启动程序.cmd`；停止：`停止程序.cmd`；固定地址：`http://127.0.0.1:5202/`。
- 安全启动实现：`tools/serve_local.py` / `tools/stop_local.py`；旧 `serve-local.ps1` / `stop-local.ps1` 已删除。

## 关键证据

- 科学测试：`qa/reports/unit-tests.json`
- 浏览器 QA：`qa/reports/browser-qa.json`
- 性能：`qa/reports/performance.json`
- 静态发布审计：`qa/reports/release-audit.json`
- 视觉账本：`qa/fidelity-ledger.md`
- 关键截图：`qa/screenshots/`
- 线上发布 QA：`qa/reports/online-release-qa.json`
- 运行交付硬门禁：`qa/runtime-delivery.json`（`valid=true`）
- 本地运行浏览器与安全证据：`qa/reports/runtime-browser-qa.json`
- 科学来源：`docs/scientific-3d/source-register.md`

## 可复现命令

```powershell
npm install
npm run qa
npm run preview
```

本地地址：`http://127.0.0.1:5202/`。

用户无需执行 npm 命令：可直接双击离线 HTML，或双击 `启动程序.cmd`。自动化 QA 禁止调用会打开系统浏览器的用户启动路径，只能使用 `python tools/serve_local.py --no-open` 与 Codex 内部浏览器；完成后必须关闭测试页、停止服务器并清理 PID。

## 当前门禁结果

- 科学正确性：通过。
- 教学因果与预测门禁：通过。
- 交互与 trial identity：通过。
- 视觉忠实度：4.89/5，通过。
- 响应式、触控与可访问性：通过。
- 本地发布包：通过。
- 公开仓库/Pages/线上回读：通过；8 个关键资源 HTTP 200 且与 staging SHA256 一致。
- 线上浏览器核心流：通过；页面非空、控制台 0/0、预测门禁与固定种子 100 次抽样均正确。
- 本地运行交付：通过；`dist/index.html`、Python 启停脚本、运行说明和真正自包含离线 HTML 齐全，5202 HTTP 冒烟与内部浏览器主交互通过。
- 启停安全：通过；只绑定回环地址，无隐藏/下载行为，停止器要求 PID+命令行归属双重确认。
- 课堂单屏新门禁：按 `do_not_rebuild / grandfather_existing_ui` 豁免，不重做既有 0.1.0。

## 后续维护

1. 冻结 0.1.0 的源码提交、Pages 提交、缓存键、正式 release 和线上地址。
2. 不对现有 0.1.0 做课堂界面重构或功能追加；若用户未来明确开启新版本，再从冻结基线另行分支。
3. 任何科学或交互修正先更新规格与 decision log，再执行全量自动测试、本地浏览器 QA、独立 staging 和线上复测。

## 残余风险

- 模型只适用于理想单基因完全显性情形，界面已明确限制，后续不可去掉。
- 固定种子的样本结果用于复现而非伪装理论必然值。
- 版本升级必须使用新缓存键、新 staging、新正式 release 与新线上构建证据；不得覆盖本稳定版本。
