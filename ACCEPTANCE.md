# 抽屉灯箱 · 逐项交接

|原始验收要求|复核操作与证据|
|---|---|
|1. 一道完整的「产品展示·Visual Coding 3D 场景·中等」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。|同一根目录的 [委托](brief/README.md)、[参数与图稿](inputs/README.md)、[参考实现](reference/README.md)和[是非表](rubric/README.md) 四项齐全。只发前两项目录即可出题。|
|2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。|包根执行 `node verify.mjs`，再进入 reference 执行 `npm run preview`。服务实测均 HTTP 200。详见 [操作及证据](ACCEPTANCE.md) 和 [两服务](rubric/evidence/services.log)。|
|3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。|[184 条实测](rubric/evidence/results.json)通过。双屏各三份独立重建啮合为 128 → 60 → 128 mm，滑轨网格复算最大误差 0。[回放](rubric/evidence/replay.log) · [旧读数反例](rubric/evidence/fault.log) · [缺证反例](rubric/evidence/missing.log)。|
|4. 附素材来源与授权说明（覆盖训练并允许改写）。|[逐文件授权](SOURCES.md)覆盖本单原创素材、代码、需求与证据。另附[上游许可](rubric/licenses/)及[归档清单](rubric/inventory.json)。|
|5. 属指定场景与题型，不与其他单重复。|[独立性核对](rubric/uniqueness.md)对照六项同类与相邻任务，无一可直接替换。可动滑轨在固定外壳内保留啮合，支持选层、拉动和正交测量。|

## 委托与参考实现对应

|原始需求|入口或操作|实现|判据与实测|
|---|---|---|---|
|R1 三层展台|打开初始页和标识|[局部节点、灯光、材质和几何](reference/src/model.js)|V1，初始第二层色卡、橙红前板、能力检测就绪|
|R2 拾取|点击可见拉手或层位按钮，点击侧板|[hit、update](reference/src/app.js)|F1 和 F6，层位一致，外壳之后没有误选|
|R3 操作|拖动与键盘|[指针捕获与滑条](reference/src/app.js)|F5、F7、Q2，第二层实际拉至桌面 180、窄屏 168，另一次键盘微调至 113|
|R4 相机|背景、正交、缩放和镜头复位|[draw、measure](reference/src/app.js)|V3、F4，投影误差 <10⁻⁶ CSS px，镜头复位保持 205|
|R5 布局|固定 1280×900、390×844|[媒体查询](reference/src/style.css)|V1，横向溢出 0，读数无互盖|
|R6 改值与复原|确认 205，恢复 112，重置两次|[输入和状态](reference/src/app.js)|V2、F2、F8、Q1、Q3，啮合 128、60、128，重置画布摘要一致|
|R7 错误|空值、非数字、越界、缺项、错型、无能力|[checkCase、fail](reference/src/app.js)|F3、F9，保留有效值或明确阻止启动|
|R8 可复验|解压后运行 [verify.mjs](verify.mjs)|[构建](reference/scripts/build.mjs) · [服务](reference/scripts/serve.mjs) · [量测](rubric/measure.mjs)|测试 184/184，独立回放 24/24，故障与缺证诊断均返回 1|

[逐步判据](rubric/README.md)列明“是”的条件及证据入口。[逐项记录](rubric/evidence/results.json)按 code、width 和 step 检索。图形后端与字体差异可能改变像素，模型帧比较仅在同一环境的同一轮内进行。
