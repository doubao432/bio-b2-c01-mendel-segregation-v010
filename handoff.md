# 一对相对性状杂交与分离定律：交接

## 项目身份

- project_id：`bio-b2-c01-mendel-segregation`
- version：`0.1.0`
- task type：过程优先的 2D 交互模拟器
- contract port：`5202`，必须 `--strictPort`
- release repo：`bio-b2-c01-mendel-segregation-v010`
- release policy：`supervisor_serial_after_qa`
- 当前状态：`released`。总司令验收后分配唯一 release 通道，GitHub Pages、线上资源回读、线上真实浏览器 QA 与正式 release 固化均已完成。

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

## 关键证据

- 科学测试：`qa/reports/unit-tests.json`
- 浏览器 QA：`qa/reports/browser-qa.json`
- 性能：`qa/reports/performance.json`
- 静态发布审计：`qa/reports/release-audit.json`
- 视觉账本：`qa/fidelity-ledger.md`
- 关键截图：`qa/screenshots/`
- 线上发布 QA：`qa/reports/online-release-qa.json`
- 科学来源：`docs/scientific-3d/source-register.md`

## 可复现命令

```powershell
npm install
npm run qa
npm run preview
```

本地地址：`http://127.0.0.1:5202/`。

## 当前门禁结果

- 科学正确性：通过。
- 教学因果与预测门禁：通过。
- 交互与 trial identity：通过。
- 视觉忠实度：4.89/5，通过。
- 响应式、触控与可访问性：通过。
- 本地发布包：通过。
- 公开仓库/Pages/线上回读：通过；8 个关键资源 HTTP 200 且与 staging SHA256 一致。
- 线上浏览器核心流：通过；页面非空、控制台 0/0、预测门禁与固定种子 100 次抽样均正确。

## 后续维护

1. 冻结 0.1.0 的源码提交、Pages 提交、缓存键、正式 release 和线上地址。
2. 新需求从 0.1.0 分支为新语义版本，不覆盖本目录、`gh-pages` 稳定提交或缓存键。
3. 任何科学或交互修正先更新规格与 decision log，再执行全量自动测试、本地浏览器 QA、独立 staging 和线上复测。

## 残余风险

- 模型只适用于理想单基因完全显性情形，界面已明确限制，后续不可去掉。
- 固定种子的样本结果用于复现而非伪装理论必然值。
- 版本升级必须使用新缓存键、新 staging、新正式 release 与新线上构建证据；不得覆盖本稳定版本。
