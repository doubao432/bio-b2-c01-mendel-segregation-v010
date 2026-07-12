# v0.1.0 发布记录

## 发布身份

- project_id：`bio-b2-c01-mendel-segregation`
- version：`0.1.0`
- 仓库：https://github.com/doubao432/bio-b2-c01-mendel-segregation-v010
- 在线地址：https://doubao432.github.io/bio-b2-c01-mendel-segregation-v010/
- 源码提交：`a4c0cf4aebd4cdc7371a60fbf8fe228da2343ac9`
- Pages 提交：`e6f935bd4b9e3231d3cc0f7768a95756c7f27e4b`
- 正式本地包：`releases/bio-b2-c01-mendel-segregation/0.1.0/`

## 发布包边界

Pages 分支只包含 9 个运行载荷：`.nojekyll`、HTML、CSS、JS、web manifest、favicon、版本 JSON、结构清单和 Service Worker。`staging-metadata.json` 与本地审计文件含本机绝对路径，因此不进入公开分支；它们只保存在 staging、项目 QA 和正式本地 release 中。该边界不会改变任何运行载荷，公开文件 SHA256 与 staging 完全一致。

## 资源回读

上线后逐项请求 `index.html`、CSS、JS、`version.json`、`app.webmanifest`、`favicon.svg`、`sw.js` 和 `structure-manifest.json`：8 项均返回 HTTP 200，Content-Type 合理，SHA256 与 staging 一致。线上版本为 0.1.0，结构数为 13，缓存键为 `bio-b2-c01-mendel-segregation-v0.1.0-20260713a`。

## 真实浏览器复测

使用 Codex 应用内浏览器打开正式地址。页面标题为“分离定律实验室”，主界面 DOM 非空，无 Vite/框架错误覆盖层，控制台 error/warning 为 0/0。桌面 1366×768 首屏无横向溢出；移动 390×844 无横向溢出，24 个可见按钮最小高度 44 px。

核心交互按 `Aa × Aa` 的 F₁ 自交→F₂ 路径执行：输入基因型预测 `1:2:1`、表型预测 `3:1`，两项均显示“预测吻合”并解锁实验；固定种子 20260713 运行 100 次，线上观察结果为 `AA=23、Aa=50、aa=27`，累计样本 100，最近后代保留 12 条，阶段进入“统计验证”。该结果与本地已冻结回归证据一致。

## 证据与结论

- 线上机器报告：`qa/reports/online-release-qa.json`
- 线上截图：`qa/screenshots/online-desktop-1366x768.png`、`online-desktop-after-100.png`、`online-desktop-after-100-stats.png`、`online-mobile-390x844.png`
- 正式包审计：`releases/bio-b2-c01-mendel-segregation/0.1.0/release-package-audit.json`
- 结论：v0.1.0 的科学、交互、视觉、静态资源与在线发布门禁全部通过，可以冻结为稳定版本。
