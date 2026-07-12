# 一对相对性状杂交与分离定律：交接

## 项目身份

- project_id：`bio-b2-c01-mendel-segregation`
- version：`0.1.0`
- task type：过程优先的 2D 交互模拟器
- contract port：`5202`，必须 `--strictPort`
- release repo：`bio-b2-c01-mendel-segregation-v010`
- release policy：`supervisor_serial_after_qa`
- 当前状态：本地 QA 完成，staging 待最后一次同步审计；随后释放 browserqa 并申请 release 通道。

## 已完成

- 科学规格、来源登记、13 项结构语义、交互状态机、版本与 QA 门禁全部落盘。
- 可运行 React/Vite 应用已完成，核心科学运算与 UI 解耦。
- 自动测试 11/11；manifest validator 错误=0、警告=0；`npm run qa` exit 0。
- Codex in-app Browser 完成四档视口和 8 条关键交互流；控制台 error/warning=0/0。
- 5 张关键截图、视觉忠实度账本、性能、浏览器、构建、静态审计机器报告完整。
- `dist/` 包含相对路径、版本文件、结构清单、manifest、favicon、Service Worker 与 `.nojekyll`。

## 关键证据

- 科学测试：`qa/reports/unit-tests.json`
- 浏览器 QA：`qa/reports/browser-qa.json`
- 性能：`qa/reports/performance.json`
- 静态发布审计：`qa/reports/release-audit.json`
- 视觉账本：`qa/fidelity-ledger.md`
- 关键截图：`qa/screenshots/`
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
- 公开仓库/Pages/线上回读：尚未执行，必须先获得 release 通道。

## 下一步（有 release 通道后）

1. 在本项目目录初始化独立 Git 仓库并提交 0.1.0 源码与 QA 证据。
2. 创建公开仓库 `bio-b2-c01-mendel-segregation-v010`，推送 `main`。
3. 从审计后的 staging 发布 `gh-pages`，启用 GitHub Pages。
4. 回读线上 HTML、JS、CSS、JSON、manifest、favicon、`sw.js` 和结构清单，全部要求 HTTP 200。
5. 再次申请 browserqa，真实浏览器验证线上核心交互和控制台。
6. 线上门禁通过后才写 `releases/bio-b2-c01-mendel-segregation/0.1.0/`，更新状态为 `released`。

## 残余风险

- 模型只适用于理想单基因完全显性情形，界面已明确限制，后续不可去掉。
- 固定种子的样本结果用于复现而非伪装理论必然值。
- 版本升级必须使用新缓存键、新 staging、新正式 release 与新线上构建证据；不得覆盖本稳定版本。
