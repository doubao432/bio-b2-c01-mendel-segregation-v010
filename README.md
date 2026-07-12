# 分离定律实验室

面向高中生物“孟德尔一对相对性状杂交实验与分离定律”的 2D 交互模拟器。它把亲本基因型、配子形成、随机受精、Punnett 方格、理论概率与有限样本观察放在同一条可检查的证据链中。

在线版本：https://doubao432.github.io/bio-b2-c01-mendel-segregation-v010/

## 本地运行

```powershell
npm install
npm run dev
```

固定地址：`http://127.0.0.1:5202/`。端口被占用时 Vite 会直接退出，不自动换端口。

## QA

```powershell
npm run qa
npm run stage
```

QA 证据位于 `qa/`，科学规格位于 `docs/scientific-3d/`。当前版本为 0.1.0。

## 科学边界

本模拟器只描述理想单基因完全显性模型，假设杂合体产生两类等概率配子且受精随机；不能用于解释共显性、不完全显性、连锁、多基因或环境显著参与的性状。
