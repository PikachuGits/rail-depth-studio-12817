# 抽屉灯箱 · 三层设计工具箱

一件中等难度的三维产品展示编程题。拉开色卡层，再将拖动目标从 112 改为 205 mm。黑色拉手和整副托盘会停在 180 mm，右侧显示余下 60 mm 的啮合。切到侧视，可以沿尺寸线复核；重置后啮合恢复到 128 mm。

![叠物 D–03 色卡层](rubric/evidence/1280-base.png)

## 本机启动

Node.js 22、npm 和可用的 WebGL2 Chromium。初次安装需访问 npm 和 Playwright 浏览器分发源。本机端口可用即可。

```sh
node verify.mjs
cd reference
npm run preview
```

打开终端打印的地址，结束时按 Ctrl+C。运行期不依赖外站服务。完整安装、开发、输入替换和调试接口见 [构建与复核](reference/README.md)。材料按一道题组织。**答题者只领取 brief 与 inputs**。根文档、reference 与 rubric 留作判定使用。参数专为教学演示设计，不能作为生产图纸。

## 验收路径

|原始验收要求|复核操作与证据|
|---|---|
|1. 一道完整的「产品展示·Visual Coding 3D 场景·中等」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。|同一根目录的 [委托](brief/README.md)、[参数与图稿](inputs/README.md)、[参考实现](reference/README.md)和[是非表](rubric/README.md) 四项齐全。只发前两项目录即可出题。|
|2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。|包根执行 `node verify.mjs`，再进入 reference 执行 `npm run preview`。服务实测均 HTTP 200。详见 [操作及证据](ACCEPTANCE.md) 和 [两服务](rubric/evidence/services.log)。|
|3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。|[184 条实测](rubric/evidence/results.json)通过。双屏各三份独立重建啮合为 128 → 60 → 128 mm，滑轨网格复算最大误差 0。[回放](rubric/evidence/replay.log) · [旧读数反例](rubric/evidence/fault.log) · [缺证反例](rubric/evidence/missing.log)。|
|4. 附素材来源与授权说明（覆盖训练并允许改写）。|[逐文件授权](SOURCES.md)覆盖本单原创素材、代码、需求与证据。另附[上游许可](rubric/licenses/)及[归档清单](rubric/inventory.json)。|
|5. 属指定场景与题型，不与其他单重复。|[独立性核对](rubric/uniqueness.md)对照六项同类与相邻任务，无一可直接替换。可动滑轨在固定外壳内保留啮合，支持选层、拉动和正交测量。|

## 从原始委托找到证据

|委托项|输入与操作|复核|
|---|---|---|
|R1 三维展台|[结构稿](inputs/construction.svg)、[标识](inputs/mark.svg)和开页模型|[桌面](rubric/evidence/1280-base.png)|
|R2 拾取|[层名与物件](inputs/case.json)，点可见拉手，再点遮挡外板|[拾取后](rubric/evidence/390-plate.png)|
|R3 行程|拖动拉手和键盘微调|[直接拖动](rubric/evidence/1280-drag.png) · [键盘](rubric/evidence/390-slider.png)|
|R4 相机|拖背景，切右侧投影，放大再恢复|[正交](rubric/evidence/1280-side.png) · [复位](rubric/evidence/1280-home.png)|
|R5 双屏|[桌面](inputs/desktop.svg)、[窄屏](inputs/mobile.svg)标注|[窄屏实测](rubric/evidence/390-base.png)|
|R6 确认与重置|改 x 至 205，再重置两次|[超限](rubric/evidence/390-205.png) · [二次重置](rubric/evidence/390-reset2.png)|
|R7 失败反馈|输入留空或模拟 WebGL2 缺失|[空值](rubric/evidence/390-bad0.png) · [无图形能力](rubric/evidence/390-gl.png)|
|R8 构建与量测|锁定依赖，运行输入副本|[几何量测](rubric/measure.mjs) · [实测记录](rubric/evidence/results.json)|
