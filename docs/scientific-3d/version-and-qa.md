# 一对相对性状杂交与分离定律：版本与 QA

## 稳定基线

| 版本 | 主要目标 | 源版本 | 本地输出 | 在线地址 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 0.1.0 | 首个可运行的分离定律 2D 交互模拟器 | 新项目 | `releases/bio-b2-c01-mendel-segregation/0.1.0/` | https://doubao432.github.io/bio-b2-c01-mendel-segregation-v010/ | 已发布 |

## 当前版本 0.1.0

- 实现层：React/Vite 2D 界面、九种亲本组合、动态 Punnett 方格、离散科学检查点与连续动画、预测门禁、固定种子随机抽样、基因型/表型统计、响应式布局。
- 科学范围：理想单基因完全显性模型；等概率配子、随机受精；不泛化到共显性、不完全显性、连锁、多基因或环境效应。
- 资源路线：过程优先的 DOM/SVG 2D 模拟器；未启用 Blender、混元、Tripo、Three.js 或第三方资产。
- 不修改：共享知识点源表、v3/v3.1 提示词库、中央控制面、其他项目和旧 `outputs/`。
- 回退：删除本项目 0.1.0 staging 即可回退，不影响共享资产。

## 自动测试矩阵

| test_id | 测试 | 预期 | 状态 | 证据 |
| --- | --- | --- | --- | --- |
| SCI-001 | AA/Aa/aa 配子分布 | 合法类型、概率和为 1 | 通过 | `qa/reports/unit-tests.json` |
| SCI-002 | 9 种亲本组合 | 基因型/表型概率和为 1 | 通过 | 同上 |
| SCI-003 | AA×aa | Aa=100% | 通过 | 同上 |
| SCI-004 | Aa×Aa | 1:2:1，完全显性 3:1 | 通过 | 同上 |
| SCI-005 | Punnett 聚合 | 单元格概率与理论汇总一致 | 通过 | 同上 |
| SCI-006 | 世代标签 | 仅明确预设称 F₁/F₂，自定义称后代 | 通过 | 同上 |
| STAT-001 | 固定种子复现 | 同配置同 seed 序列相同 | 通过 | 同上 |
| STAT-002 | trial identity | 双亲配子、基因型、表型一致 | 通过 | 同上 |
| STAT-003 | 批量计数 | 增量精确等于 N | 通过 | 同上 |
| PRED-001 | 比例归一化 | 接受等价比、拒绝错误比 | 通过 | 同上 |
| STATE-001 | 运行后复位 | 回到同一科学基线 | 通过 | 同上 |
| STATE-002 | 统计视图同源 | 切换视图不改 trial/rng/count | 通过 | Node test 输出，11/11 |
| MAN-001 | structure manifest | validator 错误=0、警告=0 | 通过 | `qa/reports/manifest-validation.json` |
| BUILD-001 | production build | exit 0、静态审计通过 | 通过 | `qa/reports/build.json`、`release-audit.json` |

## 真实浏览器回归矩阵

| 测试 | 1920×1080 | 1366×768 | 1024×768 平板 | 390×844 手机 | 本地结论 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 页面加载且主界面非空 | 通过 | 通过 | 通过 | 通过 | 通过 | `qa/screenshots/` |
| 控制台 error/warning | 0/0 | 0/0 | 0/0 | 0/0 | 通过 | `qa/reports/browser-qa.json` |
| 预测门禁与答案揭示 | 通过 | 布局等效 | 布局等效 | 对话框/操作可达 | 通过 | BQA-001 |
| 单次/批量受精 | 通过 | 通过 | 通过 | 通过 | 通过 | BQA-002/003 |
| 播放/暂停/逐步/时间轴 | 通过 | 通过 | 通过 | 通过 | 通过 | BQA-006 |
| 统计视图同源 | 通过 | 通过 | 通过 | 通过 | 通过 | BQA-007 |
| 无横向溢出 | 0 px | 0 px | 0 px | 0 px | 通过 | viewport 数据 |
| 最小按钮高度 | 44 px | 44 px | 44 px | 44 px | 通过 | 同上 |
| 键盘/焦点/aria-live | 通过 | 等效 | 等效 | 等效 | 通过 | 26 个按钮无未命名项、2 个 live region |
| 减少动画偏好 | 通过 | 等效 | 等效 | 等效 | 通过 | CSS `prefers-reduced-motion` 规则 |

## 视觉验收

- 概念图：`docs/design/concept-v0.1.0.png`（1672×941）。
- 最终桌面截图：`qa/screenshots/desktop-1920x1080-after-100.png`。
- 两张原图均已用 `view_image` 以 original detail 复核。
- 视觉忠实度平均分：**4.89/5**，门槛 4.0；详见 `qa/fidelity-ledger.md`。
- 主要忠实点：深蓝顶栏、三栏课堂工作台、A/a 绿金胶囊、亲本→配子→受精→统计路径、右侧理论/观察层级、底部教学控制台、冷灰白配色。
- 有意偏离：理论必须在预测后解锁；Punnett 方格随唯一配子类型动态变化；窄屏不固定底栏；科学限制与复现字段增加了文本密度。

## 性能基线

| 指标 | 门槛 | 当前值 | 结论 |
| --- | ---: | ---: | --- |
| production 总字节 | < 1.5 MB | 269,797 B | 通过 |
| 核心可见时间（本地） | < 1500 ms | 17.9 ms | 通过 |
| 首次可交互时间（本地） | < 2000 ms | 46.2 ms | 通过 |
| JS 控制台 error/warning | 0 | 0/0 | 通过 |
| 横向溢出像素 | 0 | 0 | 通过 |
| DOM/SVG/Canvas/WebGL | 记录 | 366/14/0/0 | 已记录 |

性能数据见 `qa/reports/performance.json`。本地计时用于回归基线，不等同于公网真实用户性能。

## 线上发布验收

- 独立仓库：https://github.com/doubao432/bio-b2-c01-mendel-segregation-v010
- GitHub Pages：https://doubao432.github.io/bio-b2-c01-mendel-segregation-v010/
- 源码提交：`a4c0cf4aebd4cdc7371a60fbf8fe228da2343ac9`
- Pages 提交：`e6f935bd4b9e3231d3cc0f7768a95756c7f27e4b`
- Pages 构建状态：`built`。
- `index.html`、CSS、JS、`version.json`、`app.webmanifest`、`favicon.svg`、`sw.js`、`structure-manifest.json` 均为 HTTP 200，且 SHA256 与 staging 一致。
- 在线版本为 `0.1.0`，缓存键为 `bio-b2-c01-mendel-segregation-v0.1.0-20260713a`，结构数为 13。
- 真实浏览器：页面标题正确、主界面非空、无框架错误覆盖层、console error/warning=0/0。
- 在线核心流：输入 `1:2:1 / 3:1` 后预测吻合并解锁；固定种子 20260713 运行 100 次得到 `AA=23、Aa=50、aa=27`，累计 100。
- 在线桌面 1366×768 无横向溢出；移动 390×844 无横向溢出，24 个可见按钮最小高度 44 px。
- 证据：`qa/reports/online-release-qa.json` 与 `qa/screenshots/online-*.png`。

## 本地可运行程序门禁追补

- `dist/index.html` 与全部相对运行资产存在；统一 HTTP 冒烟返回 200，首页与 dist 完全一致。
- `分离定律_离线交互程序.html` 为 256,038 B，自包含 CSS/JavaScript/图标，外部脚本与样式引用均为 0。
- 用户一键入口为 `启动程序.cmd` / `停止程序.cmd`；实现只使用可见 Python 服务器，绑定 `127.0.0.1:5202`，无下载、隐藏后台或自动换端口。
- 停止器同时验证 `.runtime/server.pid` 与进程命令行中的本项目 `serve_local.py`，不终止归属不明的进程。
- 自动化 QA 使用 `python tools/serve_local.py --no-open` 与 Codex 内部浏览器，禁止污染用户外部 Chrome；结束时关闭测试页、停止服务器并清理 PID。
- `qa/runtime-delivery.json`：`valid=true`；补充证据：`qa/reports/runtime-browser-qa.json`。
- 项目按控制面登记为 `do_not_rebuild / grandfather_existing_ui`，新课堂单屏门禁不追溯重构已完成的 0.1.0。

## staging 门禁

- [x] `dist/` 使用相对路径，适配 GitHub Pages 子路径。
- [x] Service Worker cache：`bio-b2-c01-mendel-segregation-v0.1.0-20260713a`。
- [x] 独立 staging：`release-staging/bio-b2-c01-mendel-segregation/0.1.0/`。
- [x] staging 不含 `node_modules`、设计概念图和浏览器会话。
- [x] 本地 HTTP 使用端口 5202 与 `--strictPort`。
- [x] 已获得 browserqa 通道并完成真实浏览器测试。
- [x] 机器可读 QA、5 张关键截图、项目 changelog 与 handoff 已生成。
- [x] 获得唯一 release 通道后写正式 `releases/` 并使用独立公开仓库。
- [x] 公开发布后回读 HTML、JS、CSS、JSON、`sw.js` 并用真实浏览器复测。

## 残余风险

- 这是理想单基因完全显性模型，不能据此解释真实复杂性状。
- 100 次固定种子抽样得到 23:50:27，是随机样本，不应被误称为必然等于 25:50:25。
- Service Worker 更新依赖 cache key；后续版本必须生成新的独立 key 和发布目录。
- 当前 0.1.0 已冻结；任何后续修订必须使用新版本、缓存键、staging、正式 release 和线上构建，不覆盖本版。
