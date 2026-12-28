# 构建、体验与复核

本目录与同级 inputs、rubric 配合使用。Node.js 22，npm 10，支持 WebGL2 的 Chromium。初次安装需要能访问 npm、Playwright 的浏览器分发源以及本机可用的浏览器系统库。Linux 上可依据环境选择安装系统依赖。实测使用 macOS arm64、Node 22.22.3、npm 10.9.8，脚本允许 Node ≥22。根目录的一条命令 `node verify.mjs` 会按顺序完成安装、构建、实际启动两个服务、检查页面并跑全检。

单步执行时进入 reference 目录。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run preview
```

按终端输出打开 `http://127.0.0.1:4173/studio/drawers/`。仅监听本机，用 Ctrl+C 结束。可改用 `PORT=0 npm run preview` 自动分配可用端口。开发用 `npm run dev`（默认 5173），文件变更后等构建完成再刷新。dist 是静态产物，可整体挂在其他 HTTP 子路径。直接双击文件可能触发浏览器的模块或 JSON 访问限制。页面不需要外部资源、登录、生产数据或数据库。

## 操作

1. 开页观察第二层色卡和啮合读数。按住拉手向左下移动，再向右上推回。侧视时水平拖动。拖背景可以改变角度。画面右下角圆箭头只复位视角。
2. 点选可见抽屉或层位按钮，观察同一目标在各层的效果。滑条接受方向键，精确值可在输入框确认。超出 180 的目标保留显示，但机械限位冻结位置。
3. 在输入框把 112 改为 205 后按确认，读数为实际 180、啮合 60。切侧视可见位移尺寸。按“重置”恢复第二层、原视角、文件初值，清空临时选中。
4. 可在**另一份副本**改 inputs/case.json 的 x，重建并刷新预览。初始状态与重置状态一起变化。归档检查针对原始样例，改稿后的复核请用原包的独立回放，避免覆盖证据。

## 实现与检查接口

- [模型](src/model.js) 用 Three.js 0.170.0 建立三组活动节点，每组含本层滑轨、拉手、前板、内衬与物件。所有移动部件只继承本层的 Z 平移。固定外壳参与射线遮挡。正交侧视保留真实厚度和滑轨重叠段。
- [交互与相机](src/app.js) 维护单一有效状态，按视口投影拉动方向，取指针向量在该方向的分量计算位移。拖动时捕获指针；其他输入会取消旧拖动。模型同步更新后再绘制和定位标注，不排队播放延迟动画。
- 在控制台调用 `window.inspectDrawer()` 获取当前快照。x、actual、remaining 单位是毫米，layer 为从 0 开始的层号，selection 为本次点选的层号或 null。handle 是当前拉手中心相对视口的 CSS 像素坐标。model 依次包含各层节点 matrix、拉手 grip、右侧轨 rail 的列主序世界矩阵和局部顶点数组 vertices。camera 为视图变换，projection 为投影矩阵。数据在显示舍入前读出。
- [检查程序](../rubric/check.mjs) 与 [独立几何量测](../rubric/measure.mjs) 仅面向这份参考实现。评其他答案时，按 [是非表](../rubric/README.md) 读取等价证据，不强制同名变量或技术栈。
- `npm run replay` 只跑两种视口的六次输入文件复建。`npm run fault` 刻意复用旧数，预期退出 1。`npm run audit:files` 检查原始归档、证据、依赖和许可。各次截图与日志放在 reference/.checks/ 的 test、replay 或 fault 子目录，不覆盖 rubric/evidence/。
